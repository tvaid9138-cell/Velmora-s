// VELMORA server: website, product API and admin. Needs Node 22.13+, no packages.
const http = require("node:http"), fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");
const ROOT = __dirname, DATA = process.env.DATA_DIR || path.join(ROOT, "data"), UPLOADS = path.join(DATA, "uploads");
fs.mkdirSync(UPLOADS, { recursive: true });
const db = new DatabaseSync(path.join(DATA, "velmora.db"));
db.exec(`CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS admins(username TEXT PRIMARY KEY, salt TEXT, hash TEXT);
  CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value INTEGER);`);

if (!db.prepare("SELECT 1 FROM meta WHERE key='version'").get()) {
  const add = db.prepare("INSERT INTO products VALUES(?,?)");
  for (const p of JSON.parse(fs.readFileSync(path.join(ROOT, "seed.json"), "utf8"))) add.run(p.id, JSON.stringify(p));
  db.prepare("INSERT INTO meta VALUES('version',1)").run();
}
const hashOf = (password, salt) => crypto.scryptSync(password, salt, 64).toString("hex");
const setPassword = password => {
  if (password.length < 10) throw new Error("Admin password needs at least 10 characters.");
  const salt = crypto.randomBytes(16).toString("hex");
  db.prepare("INSERT OR REPLACE INTO admins VALUES('admin',?,?)").run(salt, hashOf(password, salt));
};
if (process.argv[2] === "set-password") { setPassword(process.argv[3] || ""); console.log("Password updated. Restart the server."); process.exit(); }
if (!db.prepare("SELECT 1 FROM admins").get()) {
  const password = process.env.ADMIN_PASSWORD || crypto.randomBytes(9).toString("base64url");
  setPassword(password);
  if (!process.env.ADMIN_PASSWORD) console.log(`\nAdmin login (shown once)\n  username: admin\n  password: ${password}\n`);
}

const version = () => db.prepare("SELECT value FROM meta WHERE key='version'").get().value;
const bump = () => db.prepare("UPDATE meta SET value=value+1 WHERE key='version'").run();
const all = () => db.prepare("SELECT data FROM products ORDER BY rowid").all().map(r => JSON.parse(r.data));
const sessions = new Map(), attempts = new Map();
const fail = (status, message) => Object.assign(new Error(message), { status });
const send = (res, status, body, type = "application/json", extra = {}) => {
  res.writeHead(status, { "Content-Type": type, "X-Content-Type-Options": "nosniff", "X-Frame-Options": "SAMEORIGIN", "Cache-Control": "no-store", ...extra });
  res.end(type === "application/json" ? JSON.stringify(body) : body);
};
const readJSON = req => new Promise((ok, bad) => {
  if (!/^application\/json/.test(req.headers["content-type"] || "")) return bad(fail(415, "JSON only."));
  let size = 0; const parts = [];
  req.on("data", c => { size += c.length; if (size > 5e6) { bad(fail(413, "Upload is too large.")); req.destroy(); } else parts.push(c); });
  req.on("end", () => { try { ok(JSON.parse(Buffer.concat(parts))); } catch { bad(fail(400, "Invalid data.")); } });
});
const token = req => /(?:^|; )admin=([a-f0-9]{64})/.exec(req.headers.cookie || "")?.[1];
const signedIn = req => (sessions.get(token(req)) || 0) > Date.now();
const cookie = (value, age) => `admin=${value}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;

function clean(input, old) {
  const text = (v, max, label, required = true) => {
    v = String(v ?? "").trim();
    if ((required && !v) || v.length > max || /[<>"`\\]/.test(v)) throw fail(400, `Check the ${label} (no < > " characters, up to ${max}).`);
    return v;
  };
  const price = Number(input.price);
  if (!Number.isInteger(price) || price < 1 || price > 1000000) throw fail(400, "Price must be a whole number of rupees.");
  const section = ["Men", "Women", "Kids"].find(s => s === input.section);
  if (!section) throw fail(400, "Choose Men, Women or Kids.");
  const list = v => [...new Set(String(v || "").split(",").map(x => x.trim()).filter(Boolean))].map(x => text(x, 40, "list values"));
  const footwear = !!input.footwear;
  const tags = [section, ...list(input.categories).filter(t => !["Men", "Women", "Kids", "Footwear"].includes(t)), ...(footwear ? ["Footwear"] : [])];
  const sizes = list(input.sizes);
  if (!sizes.length) throw fail(400, "Add at least one size.");
  let image = old?.image || "";
  if (input.imageData) {
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(input.imageData), bytes = m && Buffer.from(m[1], "base64");
    if (!bytes || bytes.length > 3e6 || bytes[0] !== 0xff || bytes[1] !== 0xd8) throw fail(400, "Upload a JPG, PNG or WebP photo.");
    const name = crypto.randomUUID() + ".jpg";
    fs.writeFileSync(path.join(UPLOADS, name), bytes);
    image = "uploads/" + name;
  }
  if (!old && !image) throw fail(400, "Add a product photo.");
  return { name: text(input.name, 80, "name"), price, tags, desc: text(input.desc, 300, "description"), sizes,
    age: footwear ? "" : section === "Kids" ? "2–11 years" : "12 years and above",
    colour: text(input.colour, 30, "colour", false), shoeType: footwear ? text(input.shoeType, 30, "footwear type") : "", image };
}
const removeUpload = image => { if (image?.startsWith("uploads/")) fs.rm(path.join(UPLOADS, path.basename(image)), () => {}); };

async function api(req, res, url) {
  const { method } = req;
  if (url === "/api/products" && method === "GET") return send(res, 200, all());
  if (url === "/api/version" && method === "GET") return send(res, 200, { version: version() });
  // Writes must come from this site
  if (method !== "GET" && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) throw fail(403, "Blocked.");
  if (url === "/api/admin/login" && method === "POST") {
    const ip = req.socket.remoteAddress, a = attempts.get(ip);
    const tries = a && a.until > Date.now() ? a : { count: 0, until: Date.now() + 9e5 };
    if (tries.count >= 5) throw fail(429, "Too many attempts. Wait 15 minutes.");
    const { username, password } = await readJSON(req);
    const row = db.prepare("SELECT * FROM admins WHERE username=?").get(String(username));
    const given = Buffer.from(hashOf(String(password), row?.salt || "none"), "hex");
    if (!row || !crypto.timingSafeEqual(given, Buffer.from(row.hash, "hex"))) { tries.count++; attempts.set(ip, tries); throw fail(401, "Wrong username or password."); }
    attempts.delete(ip);
    const t = crypto.randomBytes(32).toString("hex");
    sessions.set(t, Date.now() + 288e5);
    return send(res, 200, { ok: true }, "application/json", { "Set-Cookie": cookie(t, 28800) });
  }
  if (!url.startsWith("/api/admin/")) throw fail(404, "Not found.");
  if (!signedIn(req)) throw fail(401, "Please log in.");
  if (url === "/api/admin/me") return send(res, 200, { ok: true });
  if (url === "/api/admin/logout" && method === "POST") { sessions.delete(token(req)); return send(res, 200, { ok: true }, "application/json", { "Set-Cookie": cookie("", 0) }); }
  if (url === "/api/admin/products" && method === "POST") {
    const p = { id: "p-" + crypto.randomBytes(5).toString("hex"), ...clean(await readJSON(req)) };
    db.prepare("INSERT INTO products VALUES(?,?)").run(p.id, JSON.stringify(p)); bump();
    return send(res, 201, p);
  }
  const id = /^\/api\/admin\/products\/([\w-]+)$/.exec(url)?.[1];
  const row = id && db.prepare("SELECT data FROM products WHERE id=?").get(id);
  if (!row) throw fail(404, "Product not found.");
  const old = JSON.parse(row.data);
  if (method === "PUT") {
    const p = { id, ...clean(await readJSON(req), old) };
    db.prepare("UPDATE products SET data=? WHERE id=?").run(JSON.stringify(p), id); bump();
    if (p.image !== old.image) removeUpload(old.image);
    return send(res, 200, p);
  }
  if (method === "DELETE") {
    if (all().length < 2) throw fail(400, "Keep at least one product.");
    db.prepare("DELETE FROM products WHERE id=?").run(id); bump(); removeUpload(old.image);
    return send(res, 200, { ok: true });
  }
  throw fail(405, "Not allowed.");
}

// Loaded by every page: current catalogue, plus a refresh when the admin changes something
const catalogue = () => `window.CATALOG=${JSON.stringify(all())};
(()=>{const v=${version()};setInterval(async()=>{if(document.hidden||/checkout|login|signup|account/.test(location.pathname)||document.querySelector("dialog[open],input:focus,textarea:focus,select:focus"))return;
try{if((await (await fetch("/api/version")).json()).version!==v)location.reload()}catch{}},4000)})();`;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".txt": "text/plain", ".xml": "application/xml" };

http.createServer(async (req, res) => {
  try {
    let url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (url.startsWith("/api/")) return await api(req, res, url);
    if (url === "/js/catalog.js") return send(res, 200, catalogue(), TYPES[".js"]);
    if (url === "/admin") return send(res, 302, "", "text/plain", { Location: "/admin/" });
    if (url.endsWith("/")) url += "index.html";
    // Only public files are served: the database, seed and server code never are
    const upload = url.startsWith("/uploads/");
    if (!upload && !/^\/((css|js|images|admin)\/.+|[\w-]+\.html|robots\.txt|sitemap\.xml)$/.test(url)) throw fail(404, "Not found.");
    const base = upload ? UPLOADS : ROOT, file = path.join(base, upload ? path.basename(url) : url);
    const type = TYPES[path.extname(file)];
    if (!file.startsWith(base + path.sep) || !type || url.includes("..") || !fs.existsSync(file)) throw fail(404, "Not found.");
    send(res, 200, fs.readFileSync(file), type);
  } catch (err) {
    if (!err.status) console.error(err);
    if (!res.headersSent) send(res, err.status || 500, { error: err.status ? err.message : "Server error." });
  }
}).listen(process.env.PORT || 8000, () => console.log(`Shop:  http://localhost:${process.env.PORT || 8000}\nAdmin: http://localhost:${process.env.PORT || 8000}/admin`));
