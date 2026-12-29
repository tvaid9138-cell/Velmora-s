// Step 3: hamburger menu, category-only dropdowns, colour, offers and gallery.

// Men, Women, Kids: show categories only (no product pictures)
document.querySelectorAll("nav .item").forEach(item => {
  const g = item.querySelector("a").textContent, panel = item.querySelector(".panel");
  if (!["Men","Women","Kids"].includes(g)) return;
  panel.querySelectorAll(":scope > div:not(.cats)").forEach(d => d.remove());
  panel.querySelector(".cats").insertAdjacentHTML("afterbegin", `<a href="products.html?category=${g}">All ${g}’s clothing</a>`);
});

// Hamburger menu
const nav = document.querySelector(".navrow nav");
const moved = ["Footwear","New Arrivals","Trending","Best Sellers","Offers","Accessories","About Us"];
[...nav.children].forEach(el => {
  const link = el.matches("a") ? el : el.querySelector("a");
  if (link && moved.includes(link.textContent)) el.remove();
});
const drop = (title, inner) => `<details><summary>${title}</summary><div>${inner}</div></details>`;
const links = list => list.map(([href, text]) => `<a href="${href}">${text}</a>`).join("");
const shoeMenu = ["Men","Women","Kids"].map(g => drop(g, links(
  [...new Set(products.filter(p => isShoe(p) && p.tags[0] === g).map(p => shoeType[p.id]))]
    .map(t => [`footwear.html?g=${g}&type=${encodeURIComponent(t)}`, t])))).join("");
const menu = document.createElement("div");
menu.className = "burger-menu"; menu.id = "burgerMenu"; menu.hidden = true;
menu.innerHTML = drop("Footwear", links([["footwear.html","All footwear"]]) + shoeMenu)
  + links([["products.html?view=new","New Arrivals"],["products.html?view=trending","Trending"],["products.html?view=best","Best Sellers"],["offers.html","Offers"],["accessories.html","Accessories"]])
  + drop("About Us", links([["about.html","Our story"],["collections.html","Collections"],["size-guide.html","Size Guide"],["faq.html","FAQ"]]));
const burger = document.createElement("button");
burger.className = "burger"; burger.textContent = "☰";
burger.setAttribute("aria-label", "More menu"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-controls", "burgerMenu");
const openMenu = open => { menu.hidden = !open; burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => openMenu(menu.hidden));
document.addEventListener("click", e => { if (!menu.contains(e.target) && e.target !== burger) openMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") openMenu(false); });
document.querySelector(".navrow").prepend(burger);
document.querySelector(".navrow").append(menu);

// Colour of each shoe, as pictured
const shoeColour = { "m-sneaker":"Brown", "m-formal":"Brown", "m-loafer":"Brown", "m-sport":"Green and black", "m-sandal":"Black and brown", "m-casual":"Orange",
  "w-heel":"Silver", "w-flat":"Orange brown", "w-sandal":"Pink", "w-sneaker":"Pastel", "w-wedge":"Maroon", "w-slipper":"White", "w-boot":"Brown", "w-casual":"Maroon",
  "k-sneaker":"Multicolour", "k-sandal":"Pink", "k-slipper":"Blue", "k-casual":"Pink and blue", "k-boot":"Brown", "k-flip":"Pink and white" };

// ADD REAL DATA ONLY. Example: "m-loafer": { mrp: 2999, rating: 4.5, reviews: 12 }
const realInfo = {};

const decorate = () => document.querySelectorAll(".card:not([data-done])").forEach(c => {
  const id = c.querySelector("[data-add], [data-wish]")?.dataset;
  const key = id && (id.add || id.wish);
  if (!key) return;
  c.dataset.done = "1";
  const info = realInfo[key] || {}, p = find(key), price = c.querySelector("strong").parentElement;
  if (shoeColour[key]) price.insertAdjacentHTML("afterend", `<p>Colour: ${shoeColour[key]}</p>`);
  if (info.mrp > p.price) price.insertAdjacentHTML("beforeend", ` <s>₹${info.mrp}</s> ${Math.round((1 - p.price / info.mrp) * 100)}% off`);
  if (info.rating) price.insertAdjacentHTML("afterend", `<p>★ ${info.rating} (${info.reviews} reviews)</p>`);
});
new MutationObserver(decorate).observe(document.querySelector("main"), { childList: true, subtree: true });
decorate();

// Product page gallery: full view and close-up
const main = document.querySelector("#product .card > a");
if (main) {
  const photo = main.querySelector("img");
  main.insertAdjacentHTML("afterend", `<div class="gallery">${["Full view","Close-up"].map((t, n) =>
    `<button data-view="${n}" aria-pressed="${!n}"><img src="${photo.getAttribute("src")}" alt="${photo.alt}, ${t.toLowerCase()}" class="${n ? "near" : ""}"></button>`).join("")}</div>`);
  const buttons = main.parentElement.querySelectorAll("[data-view]");
  buttons.forEach(b => b.addEventListener("click", () => {
    main.classList.toggle("near", b.dataset.view === "1");
    buttons.forEach(x => x.setAttribute("aria-pressed", x === b));
  }));
}
