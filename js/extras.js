// Extra features. Loaded after script.js and reuses its products and cart.
const toast = text => {
  const t = document.createElement("div");
  t.className = "toast"; t.setAttribute("role", "status"); t.textContent = text;
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
};
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b?.dataset.add) toast("Added to your bag");
  if (b?.dataset.wish) toast(wish.includes(b.dataset.wish) ? "Saved to wishlist" : "Removed from wishlist");
});

// Back to top button
const top_ = document.createElement("button");
top_.className = "totop"; top_.textContent = "↑"; top_.hidden = true;
top_.setAttribute("aria-label", "Back to top");
top_.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
document.body.append(top_);
addEventListener("scroll", () => top_.hidden = scrollY < 500);

// Price filter on the Shop page
if (document.querySelector("#catalogue")) {
  const box = document.querySelector("#catalogue");
  document.querySelector(".filters").insertAdjacentHTML("beforeend",
    '<label>Price <select id="price"><option value="">Any price</option><option value="0-1500">Under ₹1500</option><option value="1500-3000">₹1500 to ₹2999</option><option value="3000-999999">₹3000 and above</option></select></label>');
  const price = document.querySelector("#price");
  const apply = () => {
    const [low, high] = (price.value || "0-999999").split("-").map(Number);
    box.querySelectorAll(".card").forEach(c => {
      const p = find(c.querySelector("[data-add]").dataset.add);
      c.hidden = p.price < low || p.price >= high;
    });
    box.querySelectorAll(".grid").forEach(g => g.hidden = g.previousElementSibling.hidden = !g.querySelector(".card:not([hidden])"));
    let none = document.querySelector("#noPrice");
    if (!none) { box.insertAdjacentHTML("afterend", '<p id="noPrice">No products in this price range.</p>'); none = document.querySelector("#noPrice"); }
    none.hidden = !box.querySelector(".card") || !!box.querySelector(".card:not([hidden])");
  };
  price.addEventListener("input", apply);
  new MutationObserver(apply).observe(box, { childList: true });
  apply();
}

// Recently viewed, saved in this browser
let seen = read("seen", []).filter(find);
const viewed = id => seen.filter(x => x !== id).slice(0, 4);
const showSeen = (ids) => {
  if (ids.length) document.querySelector("main").insertAdjacentHTML("beforeend",
    `<section><h2>Recently viewed</h2><div class="grid">${ids.map(x => card(find(x)).replaceAll('id="size-', 'id="seen-')).join("")}</div></section>`);
};

// Product page: breadcrumbs, quantity and Buy Now
if (document.querySelector("#product")) {
  const p = find(new URLSearchParams(location.search).get("id")) || products[0];
  const page = isShoe(p) ? "footwear.html" : "products.html";
  document.querySelector("#product").insertAdjacentHTML("afterbegin",
    `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="${page}">${isShoe(p) ? "Footwear" : "Shop"}</a> / <span>${p.name}</span></nav>`);
  document.querySelector("#product .card").insertAdjacentHTML("beforeend",
    '<label>Quantity <input id="qty" type="number" min="1" max="10" value="1"></label><button class="btn" id="buy">Buy Now</button><p><a href="size-guide.html">Size guide</a></p>');
  const quantity = () => Math.min(10, Math.max(1, parseInt(document.querySelector("#qty").value) || 1));
  const addChosen = () => {
    const size = document.querySelector("#size-" + p.id).value;
    const item = cart.find(i => i.id === p.id && i.size === size);
    item ? item.qty += quantity() : cart.push({ id: p.id, size, qty: quantity() });
    save(); showDrawer();
  };
  // Replace the one-at-a-time add on this page with a quantity-aware one
  const add = document.querySelector("#product [data-add]");
  add.removeAttribute("data-add");
  add.addEventListener("click", () => { addChosen(); toast("Added to your bag"); });
  document.querySelector("#buy").addEventListener("click", () => { addChosen(); location.href = "checkout.html"; });
  showSeen(viewed(p.id));
  write("seen", [p.id, ...viewed(p.id)]);
}
if (document.querySelector("#homeShoes")) showSeen(seen.slice(0, 4));
