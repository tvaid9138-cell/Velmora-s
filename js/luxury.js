// Editorial extras: wordmark, menu links, seasonal banners, quick view, footer
(() => {
  // Add your profile links here; empty ones stay hidden
  const SOCIAL = { Instagram: "", Facebook: "", Pinterest: "" };
  const $ = s => document.querySelector(s);

  const logo = $("header .logo");
  const mark = `<img src="images/logo/velmora-logo-clear.png" alt="VELMORA: Wear Your Style">`;
  if (logo) { logo.classList.remove("wordmark"); logo.innerHTML = mark; }

  const nav = $(".navrow nav");
  [["Footwear", "footwear.html"], ["About", "about.html"], ["Services", "services.html"]].forEach(([t, h]) => {
    if (nav && ![...nav.querySelectorAll("a")].some(a => a.textContent.trim().startsWith(t))) nav.insertAdjacentHTML("beforeend", `<a href="${h}">${t}</a>`);
  });

  if ($(".hero")) {
    const seasons = [["The Winter Edit", "women-black-coat", "category=Winter"], ["Festive Occasion", "women-rose-gown", "category=" + encodeURIComponent("Dresses & Ethnic")], ["The Little Ones", "kids-green-lace-frock", "category=Kids"]].filter(s => find(s[1]));
    $(".help")?.insertAdjacentHTML("afterend", `<section><h2>Seasonal collections</h2><div class="seasons">${seasons.map(([t, id, u]) => `<a href="products.html?${u}"><img src="${pic(id, "products")}" alt="${t}" loading="lazy"><span>${t}</span></a>`).join("")}</div></section>`);
  }

  // Quick view
  const box = document.createElement("dialog");
  box.id = "quick";
  document.body.prepend(box);
  const addButtons = () => document.querySelectorAll(".card").forEach(c => {
    if (c.querySelector(".quick")) return;
    const add = c.querySelector("[data-add]");
    if (add) c.insertAdjacentHTML("beforeend", `<button type="button" class="quick" data-quick="${add.dataset.add}">Quick view</button>`);
  });
  addButtons();
  new MutationObserver(addButtons).observe($("main"), { childList: true, subtree: true });
  const close = () => { box.close(); box.innerHTML = ""; };
  document.addEventListener("click", e => {
    const id = e.target.dataset.quick;
    if (id) {
      const p = find(id);
      box.innerHTML = `<div class="in"><img src="${pic(id, "products")}" alt="${p.name}"><div><h2>${p.name}</h2><p>${p.desc}</p><p><strong>₹${p.price}</strong></p>
        <p><label>Size <select id="size-${id}">${p.sizes.map(s => `<option>${s}</option>`).join("")}</select></label></p>
        <p><button class="btn" data-add="${id}">Add to bag</button></p><p><a href="product.html?id=${id}">View full details</a></p><button type="button" data-close>Close</button></div></div>`;
      box.showModal();
    } else if (e.target.matches("[data-close]") || e.target === box) close();
    else if (box.open && e.target.closest("[data-add]")) setTimeout(close);
  });
  box.addEventListener("close", () => box.innerHTML = "");

  // Footer: newsletter and social links
  const social = [...Object.entries(SOCIAL).filter(s => s[1]), ["WhatsApp", `https://wa.me/${SHOP.whatsapp}`], ["Email", `mailto:${SHOP.email}`]];
  $("footer")?.insertAdjacentHTML("afterbegin", `<a class="footlogo" href="index.html">${mark}</a><h3 style="color:var(--paper)">Join the VELMORA letter</h3>
    <form class="news"><input type="email" required placeholder="Your email address" aria-label="Email address"><button class="btn">Subscribe</button></form><p class="newsmsg" role="status"></p>
    <p class="social">${social.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</p>`);
  $(".news")?.addEventListener("submit", async e => {
    e.preventDefault();
    const email = e.target.querySelector("input").value.trim(), msg = $(".newsmsg");
    try {
      if (window.firebase?.apps?.length) {
        await firebase.firestore().collection("subscribers").add({ email, created: Date.now() });
        msg.textContent = "Thank you. You’re on the list.";
      } else {
        location.href = `mailto:${SHOP.email}?subject=Newsletter&body=${encodeURIComponent("Please subscribe " + email)}`;
        msg.textContent = "Send the email that just opened to complete your subscription.";
      }
      e.target.reset();
    } catch { msg.textContent = "Couldn’t subscribe just now. Please try again."; }
  });
})();
