// Login, signup, profile dashboard (Firebase Authentication + Firestore)
(async () => {
  const $ = s => document.querySelector(s), page = location.pathname.split("/").pop() || "index.html";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const q = new URLSearchParams(location.search);
  const next = /^[a-z-]+\.html(#\w+)?$/.test(q.get("next") || "") ? q.get("next") : "account.html";
  const say = (text, ok) => { const m = $("#authMsg"); if (m) { m.textContent = text; m.className = ok ? "ok" : "bad"; } };

  // Profile icon and dropdown
  $('.actions a[href="account.html"]')?.remove();
  $(".searchrow").insertAdjacentHTML("beforeend", `<div class="profile"><button type="button" aria-label="Profile" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg></button><div class="pmenu" hidden></div></div>`);
  const btn = $(".profile > button"), drop = $(".pmenu");
  const menu = user => drop.innerHTML = user
    ? `<a href="account.html#profile">My Profile</a><a href="account.html#orders">My Orders</a><a href="account.html#wishlist">Wishlist</a><button type="button" data-out>Logout</button>`
    : `<a href="login.html">Login</a><a href="signup.html">Sign Up</a>`;
  menu(null);
  btn.onclick = () => { drop.hidden = !drop.hidden; btn.setAttribute("aria-expanded", !drop.hidden); };
  document.addEventListener("click", e => { if (!e.target.closest(".profile")) drop.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") drop.hidden = true; });

  // Show / hide password
  document.addEventListener("click", e => {
    if (!e.target.matches(".eye")) return;
    const i = e.target.previousElementSibling;
    i.type = i.type === "password" ? "text" : "password";
    e.target.textContent = i.type === "password" ? "Show" : "Hide";
  });

  const off = why => {
    say(why);
    document.querySelectorAll("form[data-auth]").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); say(why); }));
    const g = $("#google"); if (g) g.onclick = () => say(why);
    if (page === "account.html") $("#dash").innerHTML = `<h1>My account</h1><p>${why}</p><p><a class="btn" href="login.html">Go to login</a></p>`;
  };
  if (!FIREBASE_CONFIG.apiKey) return off("Login isn’t set up yet. Add your Firebase keys to js/firebase-config.js (see SETUP.md).");
  if (!window.firebase) try {
    for (const part of ["app", "auth", "firestore"]) await new Promise((ok, bad) => {
      const s = document.createElement("script");
      s.src = `https://www.gstatic.com/firebasejs/10.12.2/firebase-${part}-compat.js`;
      s.onload = ok; s.onerror = bad; document.head.append(s);
    });
  } catch { return off("Couldn’t reach the login service. Check your internet connection."); }

  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth(), db = firebase.firestore();
  const userRef = uid => db.collection("users").doc(uid);
  let user = null, data = {}, busy = false;

  const errors = { "auth/invalid-credential": "Wrong email/mobile or password.", "auth/wrong-password": "Wrong password.", "auth/user-not-found": "No account found.", "auth/email-already-in-use": "This email already has an account.", "auth/weak-password": "Choose a stronger password.", "auth/too-many-requests": "Too many attempts. Try again later.", "auth/popup-closed-by-user": "Google sign-in was closed.", "auth/network-request-failed": "Network problem. Try again." };
  const run = async work => {
    busy = true; say("Please wait…", true);
    try { await work(); } catch (err) { say(errors[err.code] || err.message); }
    busy = false;
  };
  const onSubmit = (sel, fn) => $(sel)?.addEventListener("submit", e => { e.preventDefault(); run(() => fn(e.target.elements, e.target)); });
  const need = (test, text) => { if (!test) throw new Error(text); };
  const isPhone = v => /^[6-9]\d{9}$/.test(v), strong = v => v.length >= 8 && /[a-z]/i.test(v) && /\d/.test(v);
  const persist = remember => auth.setPersistence(remember ? "local" : "session");

  onSubmit("#login", async f => {
    let email = f.id.value.trim();
    need(email && f.password.value, "Enter your email or mobile number and password.");
    if (isPhone(email)) {
      const found = await db.collection("phones").doc(email).get();
      need(found.exists, "Wrong email/mobile or password.");
      email = found.data().email;
    }
    await persist(f.remember.checked);
    await auth.signInWithEmailAndPassword(email, f.password.value);
    location.href = next;
  });
  $("#forgot")?.addEventListener("click", () => run(async () => {
    const email = $("#login").elements.id.value.trim();
    need(/^\S+@\S+\.\S+$/.test(email), "Type your email address above, then press Forgot password.");
    await auth.sendPasswordResetEmail(email);
    say("If that email has an account, a reset link is on its way.", true);
  }));
  onSubmit("#signup", async f => {
    const name = f.name.value.trim(), email = f.email.value.trim(), phone = f.phone.value.trim();
    need(name.length >= 2, "Enter your full name.");
    need(/^\S+@\S+\.\S+$/.test(email), "Enter a valid email address.");
    need(isPhone(phone), "Enter a valid 10-digit mobile number.");
    need(strong(f.password.value), "Password needs 8+ characters with letters and numbers.");
    need(f.password.value === f.confirm.value, "Passwords don’t match.");
    need(f.terms.checked, "Please accept the Terms & Conditions.");
    need(!(await db.collection("phones").doc(phone).get()).exists, "This mobile number is already registered.");
    const { user: u } = await auth.createUserWithEmailAndPassword(email, f.password.value);
    await userRef(u.uid).set({ name, email, phone, gender: f.gender.value, addresses: [], wish: [] });
    await db.collection("phones").doc(phone).set({ uid: u.uid, email });
    say("Account created. Opening your profile…", true);
    location.href = next;
  });
  if ($("#google")) $("#google").onclick = () => run(async () => {
    await persist($("#login")?.elements.remember.checked ?? true);
    const { user: u } = await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
    if (!(await userRef(u.uid).get()).exists) await userRef(u.uid).set({ name: u.displayName || "", email: u.email, phone: "", gender: "", addresses: [], wish: [] });
    location.href = next;
  });

  // Logout clears private details from this browser
  const clear = () => ["wish", "wishOwner", "orders", "me"].forEach(k => localStorage.removeItem(k));
  document.addEventListener("click", async e => {
    if (!e.target.matches("[data-out]")) return;
    await auth.signOut(); clear(); location.href = "index.html";
  });

  // Wishlist follows the account
  let synced = "";
  const syncWish = () => {
    if (user && JSON.stringify(wish) !== synced) { synced = JSON.stringify(wish); userRef(user.uid).set({ wish }, { merge: true }); }
  };
  document.addEventListener("click", () => setTimeout(syncWish));

  // Save a successful checkout to the account
  const form = $("#checkout");
  let count = read("orders", []).length;
  form?.addEventListener("submit", () => {
    const all = read("orders", []);
    if (all.length === count) return;
    count = all.length;
    if (!user) return;
    const o = all[all.length - 1];
    userRef(user.uid).collection("orders").doc(o.id).set({ total: o.total, created: Date.now(), status: "Processing", items: cart.map(i => ({ id: i.id, name: find(i.id).name, size: i.size, qty: i.qty, price: find(i.id).price })) });
  });

  async function dashboard() {
    const orders = (await userRef(user.uid).collection("orders").orderBy("created", "desc").get()).docs.map(d => ({ id: d.id, ...d.data() }));
    const orderCard = o => {
      const steps = ["Processing", "Shipped", "Delivered"], at = steps.indexOf(o.status);
      return `<article class="pcard"><p><strong>Order ${esc(o.id)}</strong> · ${new Date(o.created).toLocaleDateString("en-IN")} <span class="status ${esc(o.status)}">${esc(o.status)}</span></p>
        ${o.items.map(i => `<p class="line">${find(i.id) ? `<img src="${pic(i.id, "category")}" alt="" width="56" height="72">` : ""}<span>${esc(i.name)} (${esc(i.size)}) × ${esc(i.qty)}</span><b>₹${esc(i.price * i.qty)}</b></p>`).join("")}
        <p><strong>Total ₹${esc(o.total)}</strong></p>
        <details><summary>Track order</summary>${at < 0 ? "<p>This order was cancelled.</p>" : `<ol class="track">${steps.map((s, n) => `<li class="${n <= at ? "done" : ""}">${s}</li>`).join("")}</ol>`}</details>
        ${o.status === "Processing" ? `<button type="button" data-cancel="${esc(o.id)}">Cancel order</button>` : ""}</article>`;
    };
    const current = orders.filter(o => o.status === "Processing" || o.status === "Shipped"), past = orders.filter(o => !current.includes(o));
    const list = (items, none) => items.map(orderCard).join("") || `<p>${none}</p>`;
    const field = (label, name, value, extra = "") => `<label>${label}<input name="${name}" value="${esc(value)}" ${extra}></label>`;
    const google = !user.providerData.some(p => p.providerId === "password");
    const tabs = { profile: "Profile", orders: "My Orders", history: "Order History", wishlist: "Wishlist", addresses: "Saved Addresses", manage: "Manage Account" };
    $("#dash").innerHTML = `<div class="who"><label class="avatar">${data.photo ? `<img src="${esc(data.photo)}" alt="Profile photo">` : esc((data.name || "V")[0])}<input id="photo" type="file" accept="image/*" hidden><small>Change photo</small></label>
      <div><h1>${esc(data.name)}</h1><p>${esc(data.email)}<br>${esc(data.phone || "No mobile number yet")}</p></div><button type="button" class="btn" data-out>Logout</button></div>
      <div class="tabs">${Object.entries(tabs).map(([k, t]) => `<a href="#${k}">${t}</a>`).join("")}</div><p id="authMsg" role="status"></p>
      <section id="t-profile"><form id="edit" class="pcard"><h2>Edit profile</h2>${field("Full name", "name", data.name)}${field("Email", "email", data.email, "readonly")}${field("Mobile number", "phone", data.phone, 'inputmode="numeric"')}
        <label>Gender<select name="gender">${["", "Female", "Male", "Other"].map(g => `<option value="${g}" ${g === data.gender ? "selected" : ""}>${g || "Prefer not to say"}</option>`).join("")}</select></label><button class="btn">Save changes</button></form></section>
      <section id="t-orders">${list(current, "No active orders.")}</section>
      <section id="t-history">${list(past, "No delivered or cancelled orders yet.")}</section>
      <section id="t-wishlist"><div id="wishPage" class="grid"></div></section>
      <section id="t-addresses">${(data.addresses || []).map((a, n) => `<div class="pcard">${n ? "" : "<strong>Default</strong>"}<p>${esc(a.address)} - ${esc(a.pin)}</p>${n ? `<button type="button" data-default="${n}">Make default</button> ` : ""}<button type="button" data-remove="${n}">Delete</button></div>`).join("")}
        <form id="addr" class="pcard"><h2>Add address</h2><label>Address<textarea name="address"></textarea></label>${field("PIN code", "pin", "", 'inputmode="numeric"')}<button class="btn">Save address</button></form></section>
      <section id="t-manage">${google ? '<p class="pcard">You sign in with Google, so your password is managed by Google.</p>' : `<form id="pass" class="pcard"><h2>Change password</h2>${field("Current password", "old", "", 'type="password"')}${field("New password", "fresh", "", 'type="password"')}<button class="btn">Change password</button></form>`}
        <div class="pcard"><h2>Delete account</h2><p>This permanently removes your profile and saved orders.</p><button type="button" id="remove">Delete my account</button></div></section>`;
    showDrawer(); show();

    const update = async changes => { await userRef(user.uid).set(changes, { merge: true }); Object.assign(data, changes); await dashboard(); say("Saved.", true); };
    onSubmit("#edit", async f => {
      const name = f.name.value.trim(), phone = f.phone.value.trim();
      need(name.length >= 2, "Enter your full name.");
      need(!phone || isPhone(phone), "Enter a valid 10-digit mobile number.");
      if (phone !== data.phone) {
        if (phone) {
          const ref = db.collection("phones").doc(phone);
          need(!(await ref.get()).exists, "This mobile number is already registered.");
          await ref.set({ uid: user.uid, email: user.email });
        }
        if (data.phone) await db.collection("phones").doc(data.phone).delete();
      }
      await update({ name, phone, gender: f.gender.value });
    });
    onSubmit("#addr", async f => {
      const address = f.address.value.trim(), pin = f.pin.value.trim();
      need(address.length >= 10, "Enter your full address.");
      need(/^\d{6}$/.test(pin), "Enter a 6-digit PIN code.");
      await update({ addresses: [...(data.addresses || []), { address, pin }] });
    });
    const reauth = password => user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(user.email, password));
    onSubmit("#pass", async (f, el) => {
      need(strong(f.fresh.value), "New password needs 8+ characters with letters and numbers.");
      await reauth(f.old.value);
      await user.updatePassword(f.fresh.value);
      el.reset(); say("Password changed.", true);
    });
    $("#remove").onclick = () => {
      const b = $("#remove");
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Press again to delete permanently"; return; }
      run(async () => {
        if (google) await user.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());
        else { need($("#pass").elements.old.value, "Type your current password above first."); await reauth($("#pass").elements.old.value); }
        for (const o of orders) await userRef(user.uid).collection("orders").doc(o.id).delete();
        if (data.phone) await db.collection("phones").doc(data.phone).delete();
        await userRef(user.uid).delete(); await user.delete(); clear(); location.href = "index.html";
      });
    };
    $("#photo").onchange = e => run(async () => {
      const file = e.target.files[0];
      need(file && file.type.startsWith("image/") && file.size < 8e6, "Choose an image under 8 MB.");
      const img = await createImageBitmap(file), c = document.createElement("canvas"), side = Math.min(img.width, img.height);
      c.width = c.height = 240;
      c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 240, 240);
      await update({ photo: c.toDataURL("image/jpeg", .8) });
    });
    $("#dash").onclick = e => {
      const { cancel, remove, default: def } = e.target.dataset, a = [...(data.addresses || [])];
      if (cancel) run(async () => { await userRef(user.uid).collection("orders").doc(cancel).update({ status: "Cancelled" }); await dashboard(); say("Order cancelled. Please also message us on WhatsApp.", true); });
      else if (remove !== undefined) { a.splice(remove, 1); run(() => update({ addresses: a })); }
      else if (def !== undefined) { a.unshift(...a.splice(def, 1)); run(() => update({ addresses: a })); }
    };
  }
  function show() {
    const sections = [...document.querySelectorAll("#dash section")];
    const want = sections.some(s => s.id === "t-" + location.hash.slice(1)) ? location.hash.slice(1) : "profile";
    sections.forEach(s => s.hidden = s.id !== "t-" + want);
    document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.hash === "#" + want));
  }
  addEventListener("hashchange", show);

  auth.onAuthStateChanged(async u => {
    user = u; menu(u);
    if (!u) { if (page === "account.html") location.replace("login.html?next=account.html" + location.hash); return; }
    if ((page === "login.html" || page === "signup.html")) { if (!busy) location.replace(next); return; }
    try {
      data = (await userRef(u.uid).get()).data() || { name: u.displayName || "", email: u.email, phone: "", addresses: [], wish: [] };
      const saved = (data.wish || []).filter(find);
      // First visit after login: keep anything wishlisted as a guest
      wish = localStorage.getItem("wishOwner") === u.uid ? saved : [...new Set([...saved, ...wish])];
      localStorage.setItem("wishOwner", u.uid); save(); showDrawer();
      synced = JSON.stringify(saved); syncWish();
      if (form) {
        const a = (data.addresses || [])[0] || {};
        for (const [k, v] of Object.entries({ name: data.name, phone: data.phone, address: a.address, pin: a.pin })) if (v) form.elements[k].value = v;
      }
      if (page === "account.html") await dashboard();
    } catch (err) { say("Couldn’t load your account: " + err.message); if (page === "account.html") $("#dash").textContent = "Couldn’t load your account. Please refresh."; }
  });
})();
