const $ = s => document.querySelector(s), form = $("#product"), f = form.elements;
let items = [], editing = null;
const say = t => $("#msg").textContent = t;
const view = inside => { $("#login").hidden = inside; $("#panel").hidden = $("#logout").hidden = !inside; };
async function call(url, method = "GET", body) {
  const res = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (res.status === 401 && !url.endsWith("login")) view(false);
  if (!res.ok) throw new Error(data.error);
  return data;
}
const run = async work => { try { await work(); } catch (e) { say(e.message); } };
const src = p => p.image ? (p.image.startsWith("http") ? p.image : "/" + p.image) : `/images/category/${p.id}.jpg`;

function draw() {
  const q = $("#find").value.toLowerCase(), shown = items.filter(p => (p.name + p.tags).toLowerCase().includes(q));
  $("#count").textContent = `${shown.length} of ${items.length} products`;
  $("#list").replaceChildren(...shown.reverse().map(p => {
    const row = document.createElement("div"), img = new Image(), text = document.createElement("span");
    row.className = "row"; img.src = src(p); img.alt = ""; img.loading = "lazy";
    text.textContent = `${p.name} · ₹${p.price} · ${p.tags.join(", ")}`;
    const button = (label, act) => Object.assign(document.createElement("button"), { type: "button", textContent: label, onclick: act });
    const del = button("Delete", () => {
      if (del.textContent === "Delete") return del.textContent = "Confirm delete";
      run(async () => { await call("/api/admin/products/" + p.id, "DELETE"); say("Deleted: " + p.name); if (editing === p.id) reset(); await load(); });
    });
    row.append(img, text, button("Edit", () => edit(p)), del);
    return row;
  }));
}
const load = async () => { items = await call("/api/products"); draw(); };
function reset() { form.reset(); editing = null; $("#formTitle").textContent = "Add product"; }
function edit(p) {
  reset(); editing = p.id; $("#formTitle").textContent = "Edit: " + p.name;
  f.name.value = p.name; f.price.value = p.price; f.section.value = p.tags[0]; f.desc.value = p.desc; f.colour.value = p.colour;
  f.categories.value = p.tags.slice(1).filter(t => t !== "Footwear").join(", "); f.sizes.value = p.sizes.join(", ");
  f.footwear.checked = p.tags.includes("Footwear"); f.shoeType.value = p.shoeType;
  form.scrollIntoView();
}
// Resize in the browser and send as JPG
async function photo(file) {
  const img = await createImageBitmap(file), k = Math.min(1, 900 / img.width, 1200 / img.height), c = document.createElement("canvas");
  c.width = img.width * k; c.height = img.height * k;
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", .85);
}
form.onsubmit = e => {
  e.preventDefault();
  run(async () => {
    say("Saving…");
    const body = Object.fromEntries(["name", "price", "section", "categories", "sizes", "colour", "shoeType", "desc"].map(k => [k, f[k].value]));
    body.footwear = f.footwear.checked;
    if (f.photo.files[0]) body.imageData = await photo(f.photo.files[0]);
    await call("/api/admin/products" + (editing ? "/" + editing : ""), editing ? "PUT" : "POST", body);
    say("Saved. The shop is updated."); reset(); await load();
  });
};
$("#cancel").onclick = reset;
$("#find").oninput = draw;
$("#login").onsubmit = e => {
  e.preventDefault();
  run(async () => { const l = e.target.elements; await call("/api/admin/login", "POST", { username: l.username.value, password: l.password.value }); e.target.reset(); say(""); view(true); await load(); });
};
$("#logout").onclick = () => run(async () => { await call("/api/admin/logout", "POST"); view(false); say("Logged out."); });
call("/api/admin/me").then(() => { view(true); return load(); }).catch(() => view(false));
