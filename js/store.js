// Store layout: header search, category strip, price stores, product rails, mobile bar
(() => {
  const q = new URLSearchParams(location.search);
  const el = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };

  // Search bar with live suggestions, on every page
  const header = document.querySelector("header"), logo = header.querySelector(".logo");
  const form = el(`<form class="sitesearch" action="products.html" role="search">
    <input name="q" type="search" autocomplete="off" aria-label="Search clothes and footwear" placeholder="Search kurti, blazer, gown, shoes">
    <button class="btn">Search</button><div class="suggest" hidden></div></form>`);
  const row = el(`<div class="searchrow"></div>`);
  logo.before(row); row.append(logo, form);
  const input = form.querySelector("input"), list = form.querySelector(".suggest");
  input.value = q.get("q") || "";
  input.addEventListener("input", () => {
    const found = input.value.trim() ? products.filter(p => matches(p, input.value)).slice(0, 6) : [];
    list.innerHTML = found.map(p => `<a href="product.html?id=${p.id}"><img src="${pic(p.id, "cards")}" alt="" width="40" height="52"><span>${p.name}</span><b>₹${p.price}</b></a>`).join("");
    list.hidden = !found.length;
  });
  document.addEventListener("click", e => { if (!form.contains(e.target)) list.hidden = true; });
  form.addEventListener("keydown", e => { if (e.key === "Escape") list.hidden = true; });

  // Shop page: apply the searched words and price limit
  const box = document.querySelector("#catalogue");
  if (box && (q.get("q") || q.get("max"))) {
    document.querySelector("#kind").value = "all";
    document.querySelector("#search").value = q.get("q") || "";
    showProducts();
    document.querySelector("main h1").textContent = q.get("q") ? `Results for “${q.get("q")}”` : `Styles under ₹${Number(q.get("max"))}`;
  }

  // Recently viewed
  let seen = read("seen", []).filter(find);
  if (document.querySelector("#product")) {
    const id = find(q.get("id")) ? q.get("id") : products[0].id;
    seen = [id, ...seen.filter(x => x !== id)].slice(0, 8);
    write("seen", seen);
  }

  const rail = (title, ids, href) => ids.length ? `<section class="rail"><div class="railhead"><h2>${title}</h2>${href ? `<a href="${href}">View all</a>` : ""}</div><div class="picks">${ids.slice(0, 20).map(tile).join("")}</div></section>` : "";
  const ids = test => products.filter(test).map(p => p.id);
  const main = document.querySelector("main"), hero = document.querySelector(".hero");

  if (hero) {
    const cats = [["Men", "men-blazer", "category=Men"], ["Women", "women-pink-gown", "category=Women"], ["Kids", "kids-tulle", "category=Kids"],
      ["Ethnic", "women-yellow-patiala", "category=" + encodeURIComponent("Dresses & Ethnic")], ["Winter", "women-black-coat", "category=Winter"], ["Shirts", "men-plaid", "category=" + encodeURIComponent("T-Shirts & Shirts")]];
    main.prepend(el(`<div class="circles">${cats.map(([t, id, u]) => `<a href="products.html?${u}"><img src="${pic(id, "category")}" alt="" width="90" height="90">${t}</a>`).join("")}<a href="footwear.html"><img src="${pic("m-sneaker", "category")}" alt="" width="90" height="90">Footwear</a></div>`));
    const help = [["contact.html", "Order help", "Message us on WhatsApp"], ["size-guide.html", "Size guide", "Find your fit"], ["tracking.html", "Track order", "Check your order"], ["returns.html", "Returns", "Read the policy"]];
    hero.after(el(`<div class="help">${help.map(([h, t, s]) => `<a href="${h}"><strong>${t}</strong><span>${s}</span></a>`).join("")}</div>`));
    main.querySelector(".help").after(el(`<div>
      <section><h2>Shop by price</h2><div class="prices">${[999, 1999, 2999, 3999].map(n => `<a href="products.html?max=${n}">Under <b>₹${n}</b></a>`).join("")}</div></section>
      ${rail("Ethnic wear and dresses", ids(p => p.tags.includes("Dresses & Ethnic")), "products.html?category=" + encodeURIComponent("Dresses & Ethnic"))}
      ${rail("New for women", ids(p => p.tags[0] === "Women").slice(-20), "products.html?category=Women")}
      ${rail("Men’s picks", ids(p => p.tags[0] === "Men" && !isShoe(p) && !p.tags.includes("Accessory")), "products.html?category=Men")}
      ${rail("Kids’ store", ids(p => p.tags[0] === "Kids" && !isShoe(p)).reverse(), "products.html?category=Kids")}
      ${rail("Recently viewed", seen)}</div>`));
  } else if (document.querySelector("#product")) {
    const now = find(q.get("id")) || products[0];
    main.append(el(`<div>${rail("Similar products", ids(p => p.id !== now.id && p.tags[0] === now.tags[0] && isShoe(p) === isShoe(now)))}${rail("Recently viewed", seen.slice(1))}</div>`));
  }

  // App-style bottom bar on phones
  document.body.append(el(`<div class="bottombar"><a href="index.html">Home</a><a href="products.html">Shop</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Bag</a><a href="account.html">Account</a></div>`));

  // Shop page: type buttons and "Load more"
  if (box) {
    const select = document.querySelector("#category");
    Object.keys(types).forEach(t => { if (![...select.options].some(o => o.value === t)) select.add(new Option(t, t)); });
    const chips = el(`<div class="chips">${["All", ...Object.keys(types)].map(t => `<button type="button" data-type="${t}">${t}</button>`).join("")}</div>`);
    const more = el(`<button type="button" class="btn loadmore">Load more</button>`);
    box.before(chips); box.after(more);
    let limit = 24;
    const page = () => {
      let n = 0;
      box.querySelectorAll(".card").forEach(c => c.classList.toggle("later", !c.classList.contains("off") && ++n > limit));
      box.querySelectorAll(".grid").forEach(g => g.hidden = g.previousElementSibling.hidden = !g.querySelector(".card:not(.off):not(.later)"));
      more.hidden = n <= limit;
    };
    more.onclick = () => { limit += 24; page(); };
    chips.onclick = e => {
      const t = e.target.dataset.type;
      if (!t) return;
      select.value = t === "All" ? [...select.options][0].value : t;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    };
    document.querySelectorAll(".filters input, .filters select").forEach(f => f.addEventListener("input", () => { limit = 24; setTimeout(page); }));
    new MutationObserver(() => setTimeout(page)).observe(box, { childList: true });
    const wanted = q.get("category");
    if (wanted && [...select.options].some(o => o.value === wanted)) { select.value = wanted; showProducts(); }
    setTimeout(page);
  }

  // Product page: honest help where details are not listed yet
  const info = document.querySelector("#product");
  if (info) info.after(el(`<p class="ask"><a class="btn" href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent("I want to know the fabric, fit and stock of: " + (find(q.get("id")) || products[0]).name)}">Ask about fabric, fit and stock</a> <a href="size-guide.html">Size guide</a> · <a href="returns.html">Returns</a></p>`));

  // Keep bag and wishlist counts visible in the phone bar
  [["#cartCount", "cart.html"], ["#wishCount", "wishlist.html"]].forEach(([id, href]) => {
    const source = document.querySelector(id), link = document.querySelector(`.bottombar a[href="${href}"]`), label = link.textContent;
    const show = () => link.textContent = `${label} (${source.textContent})`;
    if (source) { show(); new MutationObserver(show).observe(source, { childList: true }); }
  });
})();
