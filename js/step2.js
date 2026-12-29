// Step 2 features. Loaded after script.js and extras.js.
const make = (tag, html, cls = "") => { const el = document.createElement(tag); el.className = cls; el.innerHTML = html; return el; };
const params = new URLSearchParams(location.search);
const clothes = products.filter(p => !isShoe(p));

// Footwear types (only types that have a product)
const shoeType = { "m-casual":"Casual Shoes", "k-flip":"Flip-Flops", "m-sneaker":"Sneakers", "m-formal":"Formal Shoes", "m-loafer":"Loafers", "m-sport":"Sports Shoes", "m-sandal":"Sandals", "m-slipper":"Slippers", "m-flip":"Flip-Flops", "m-boot":"Boots",
  "w-heel":"Heels", "w-flat":"Flats", "w-sandal":"Sandals", "w-sneaker":"Sneakers", "w-wedge":"Wedges", "w-slipper":"Slippers", "w-boot":"Boots", "w-casual":"Casual Shoes",
  "k-school":"School Shoes", "k-sneaker":"Sneakers", "k-sport":"Sports Shoes", "k-sandal":"Sandals", "k-slipper":"Slippers", "k-casual":"Casual Shoes", "k-boot":"Boots" };
for (const p of window.CATALOG || []) if (p.shoeType) shoeType[p.id] = p.shoeType;

// Category links inside the Men, Women and Kids menus
document.querySelectorAll("nav .item").forEach(item => {
  const g = item.querySelector("a").textContent;
  if (!["Men","Women","Kids"].includes(g)) return;
  const cats = [...new Set(clothes.filter(p => p.tags[0] === g).flatMap(p => p.tags.slice(1)))];
  const shoes = [...new Set(products.filter(p => isShoe(p) && p.tags[0] === g).map(p => shoeType[p.id]))];
  item.querySelector(".panel").prepend(make("div",
    `<h3>Clothing</h3>${cats.map(c => `<a href="products.html?category=${g}&cat=${encodeURIComponent(c)}">${c}</a>`).join("")}
     <h3>Footwear</h3>${shoes.map(t => `<a href="footwear.html?g=${g}&type=${encodeURIComponent(t)}">${t}</a>`).join("")}`, "cats"));
});

// Footwear page: show one gender and type
if (document.querySelector("#footwear") && params.get("type")) {
  const g = params.get("g"), t = params.get("type");
  const list = products.filter(p => p.tags[0] === g && shoeType[p.id] === t);
  document.querySelector("#footwear").innerHTML = `<p><a href="footwear.html">All footwear</a></p><h2 id="list"></h2><div class="grid">${list.map(card).join("")}</div>`;
  document.querySelector("#list").textContent = `${g} / ${t}`;
}

// Shop page: trending view, colour filter, category links, search suggestions
if (document.querySelector("#catalogue")) {
  picks.trending = ["men-plaid","women-pink-gown","kids-tulle","women-olive-set"].filter(id => products.some(p => p.id === id)); // SAMPLE
  const colours = { "men-blazer":"Blue", "women-pink-gown":"Pink", "kids-denim":"Blue", "women-red-kurti":"Red", "men-plaid":"Red", "women-olive-set":"Green", "kids-striped":"Multicolour",
    "women-yellow-patiala":"Yellow", "men-linen":"Cream", "women-grey-gown":"Grey", "women-black-coat":"Black", "women-pink-patiala":"Pink", "kids-sharara":"Peach", "kids-tulle":"Pink" };
  const box = document.querySelector("#catalogue"), search = document.querySelector("#search");
  document.querySelector(".filters").insertAdjacentHTML("beforeend",
    `<label>Colour <select id="colour"><option value="">Any colour</option>${Object.keys(colourWords).sort().map(c => `<option>${c}</option>`).join("")}</select></label>`);
  document.body.append(make("datalist", clothes.map(p => `<option value="${p.name}">`).join("")));
  document.body.lastElementChild.id = "names";
  search.setAttribute("list", "names");
  const filter = () => {
    const colour = document.querySelector("#colour").value, cat = params.get("cat");
    box.querySelectorAll(".card").forEach(c => {
      const p = find(c.querySelector("[data-add]").dataset.add);
      c.classList.toggle("off", (colour && !String(p.colour || (typeof shoeColour !== "undefined" && shoeColour[p.id]) || "").includes(colour)) || (cat && !p.tags.includes(cat)));
    });
    box.querySelectorAll(".grid").forEach(g => g.hidden = g.previousElementSibling.hidden = !g.querySelector(".card:not([hidden]):not(.off)"));
  };
  document.querySelectorAll(".filters input, .filters select").forEach(el => el.addEventListener("input", filter));
  new MutationObserver(filter).observe(box, { childList: true });
  showProducts(); filter();
}

// Cart: save for later
if (document.querySelector("#cartPage")) {
  const page = document.querySelector("#cartPage"), shelf = make("div", "");
  page.after(shelf);
  let later = read("later", []).filter(i => find(i.id));
  const showLater = () => shelf.innerHTML = later.length ? "<h2>Saved for later</h2>" + later.map((i, n) =>
    `<p class="row">${find(i.id).name} (${i.size}) × ${i.qty} <button data-back="${n}">Move to bag</button></p>`).join("") : "";
  const addButtons = () => page.querySelectorAll('[data-step="1"]').forEach(b => b.insertAdjacentHTML("afterend", `<button data-later="${b.dataset.qty}">Save for later</button>`));
  new MutationObserver(addButtons).observe(page, { childList: true });
  document.addEventListener("click", e => {
    const d = e.target.closest("button")?.dataset;
    if (!d || (d.later === undefined && d.back === undefined)) return;
    if (d.later !== undefined) later.push(...cart.splice(d.later, 1));
    else {
      const [item] = later.splice(d.back, 1);
      const same = cart.find(i => i.id === item.id && i.size === item.size);
      same ? same.qty += item.qty : cart.push(item);
    }
    write("later", later); save(); showDrawer(); showLater();
  });
  addButtons(); showLater();
}

// Home page slider, using the existing photos
const hero = document.querySelector(".hero");
if (hero && document.querySelector("#homeShoes")) {
  const slides = [["men-look","Men’s styles","products.html?category=Men"], ["women-pink-gown","Women’s occasion wear","products.html?category=Women"], ["kids-tulle","Kids’ party wear","products.html?category=Kids"]];
  const slider = make("section", slides.map(([id, title, href]) => `<div class="slide"><img src="images/products/${id}.jpg" alt="${title}"><div><h2>${title}</h2><a class="btn" href="${href}">Shop Now</a></div></div>`).join("")
    + '<button data-slide="-1" aria-label="Previous slide">‹</button><button data-slide="1" aria-label="Next slide">›</button>', "slider");
  hero.after(slider);
  let at = 0;
  const show = step => { at = (at + step + slides.length) % slides.length; slider.querySelectorAll(".slide").forEach((s, n) => s.hidden = n !== at); };
  slider.querySelectorAll("[data-slide]").forEach(b => b.onclick = () => show(Number(b.dataset.slide)));
  show(0);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!slider.matches(":hover, :focus-within")) show(1); }, 5000);
}
