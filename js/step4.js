// New Arrivals, Trending, Best Sellers, Offers and Accessories: shown only inside the hamburger menu.
const burgerBox = document.querySelector("#burgerMenu");
const moveOut = ["New Arrivals","Trending","Best Sellers","Offers","Accessories"];
burgerBox.querySelectorAll(":scope > a").forEach(a => { if (moveOut.includes(a.textContent)) a.remove(); });
const tile = id => {
  const p = find(id);
  return `<a href="product.html?id=${id}"><img src="${pic(id, "category")}" alt="${p.name}" width="300" height="300" loading="lazy"><span>${p.name}</span><small>₹${p.price}</small></a>`;
};
// SAMPLE picks: change the ids to choose what each section shows
const sections = [
  ["New Arrivals", ["women-grey-gown","men-linen","w-sneaker","k-sneaker"]],
  ["Trending", ["men-plaid","women-pink-gown","kids-tulle","m-sport"]],
  ["Best Sellers", ["men-blazer","women-yellow-patiala","m-loafer","w-heel"]],
  ["Offers", products.filter(p => p.price < 1000 && !p.tags.includes("Accessory")).slice(0, 4).map(p => p.id), "Budget picks under ₹1000. No discounts are running now."],
  ["Accessories", products.filter(p => p.tags.includes("Accessory")).map(p => p.id)]
];
burgerBox.lastElementChild.insertAdjacentHTML("beforebegin", sections.map(([title, ids, note]) =>
  `<details><summary>${title}</summary><div>${note ? `<p>${note}</p>` : ""}<div class="picks">${ids.filter(find).map(tile).join("")}</div></div></details>`).join(""));
document.querySelector("#kind")?.addEventListener("input", () => showProducts());
