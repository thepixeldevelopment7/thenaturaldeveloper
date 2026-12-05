/* ============================================================
   THE NATURAL DEVELOPER — SITE SETTINGS
   Change prices, deposit, contact details and payment links HERE.
   Every page reads from this one block.
   ============================================================ */
window.CONFIG = {
  brand: "The Natural Developer",
  tagline: "Websites, apps & software",
  email: "hello@thenaturaldeveloper.com",   // domain not bought yet: change if needed
  whatsapp: "",                             // e.g. "61400000000" (country code, no +). Empty = WhatsApp button hidden
  instagram: "",                            // e.g. "thenaturaldeveloper". Empty = hidden
  linkedin: "",                             // full URL. Empty = hidden
  currency: "USD",
  depositPercent: 50,
  deliveryDays: "7–14",
  packages: [
    { id:"starter",  name:"Starter",      price:399,  for:"A clean one-page site for a new or small business.",
      ticks:["1-page website from any template","Mobile-friendly & fast","Contact form, map & hours","Basic Google SEO setup","1 round of changes"] },
    { id:"business", name:"Business",     price:899,  for:"The full website most businesses need.", popular:true,
      ticks:["Up to 5 pages","Menu, services or price list","Online booking or enquiry form","Google SEO + Business Profile help","Gallery & reviews section","3 rounds of changes"] },
    { id:"shop",     name:"Online Shop",  price:1499, for:"Sell products online with a real checkout.",
      ticks:["Everything in Business","Up to 50 products","Cart & secure checkout","Card, Apple Pay & Google Pay","Order emails & stock basics","Training video for your team"] },
    { id:"custom",   name:"App / Software", price:null, for:"Mobile apps, booking systems, dashboards & custom tools.",
      ticks:["iOS / Android app or web app","Booking, CRM, inventory, dashboards","Design + build + launch","Admin panel for your team","Milestone payments"] }
  ],
  addons: [
    ["Logo design", "$149"], ["Extra page", "$99"], ["Copywriting (per page)", "$69"],
    ["QR code menu", "$69"], ["Google Business Profile setup", "$79"], ["Rush delivery (72 hours)", "+$199"],
    ["Care plan: hosting, updates & edits", "$29/mo"]
  ],
  // Stripe Payment Links for the deposit, one per package. Paste them here once your Stripe account is set up.
  stripeLinks: { starter:"", business:"", shop:"", custom:"" }
};

/* ---------- shared header + footer ---------- */
(function(){
  const C = window.CONFIG;
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const pages = [["index.html","Home"],["templates.html","Designs"],["pricing.html","Pricing"],["about.html","About"],["contact.html","Contact"]];
  const head = document.getElementById("site-head");
  if (head) head.outerHTML = `
  <header class="site-head" id="sitehead"><div class="wrap nav">
    <a class="brand" href="index.html" aria-label="${C.brand} home"><img src="assets/img/logo.svg" alt=""><span><b>${C.brand}</b><small>${C.tagline}</small></span></a>
    <ul class="menu" id="menu">${pages.map(([h,n])=>`<li><a href="${h}"${here===h?' aria-current="page"':""}>${n}</a></li>`).join("")}<li class="m-only"><a href="order.html"${here==="order.html"?' aria-current="page"':""}>Order now</a></li></ul>
    <div class="nav-cta"><a class="btn btn-ghost btn-sm" href="templates.html">Browse designs</a><a class="btn btn-primary btn-sm" href="order.html">Order now</a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button></div>
  </div></header>`;

  const socials = [
    C.instagram && `<li><a href="https://instagram.com/${C.instagram}" target="_blank" rel="noopener">Instagram</a></li>`,
    C.linkedin && `<li><a href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>`,
    C.whatsapp && `<li><a href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>`
  ].filter(Boolean).join("");
  const foot = document.getElementById("site-foot");
  if (foot) foot.outerHTML = `
  <footer class="site-foot"><div class="wrap">
    <div class="foot-grid">
      <div><a class="brand" href="index.html"><img src="assets/img/logo.svg" alt=""><span><b>${C.brand}</b><small>${C.tagline}</small></span></a>
        <p style="color:#a9bdb1;margin-top:18px;max-width:340px">Beautiful, fast websites for small businesses around the world. See your design before you pay.</p></div>
      <div><h4>Designs</h4><ul>${CATEGORIES_SHORT()}</ul></div>
      <div><h4>Company</h4><ul><li><a href="pricing.html">Pricing</a></li><li><a href="about.html">About</a></li><li><a href="about.html#faq">FAQ</a></li><li><a href="order.html">Order</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:${C.email}">${C.email}</a></li>${socials}<li><a href="contact.html">Contact form</a></li></ul></div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${C.brand}. All rights reserved.</span><span><a href="terms.html">Terms</a> · <a href="privacy.html">Privacy</a> · <a href="terms.html#refunds">Refund policy</a></span></div>
  </div></footer>
  ${C.whatsapp?`<a class="float-chat" href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" fill="#fff"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.6 5.7 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/></svg></a>`:""}`;

  function CATEGORIES_SHORT(){
    const cats = (window.CATEGORIES||[]).slice(0,6);
    return cats.map(c=>`<li><a href="templates.html?cat=${c.id}">${c.name}</a></li>`).join("") + `<li><a href="templates.html">All designs →</a></li>`;
  }

  const sh = document.getElementById("sitehead");
  const onScroll = () => sh && sh.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, {passive:true}); onScroll();
  const burger = document.getElementById("burger"), menu = document.getElementById("menu");
  burger && burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.1});
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  } else document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));

  /* lazy-load + scale template thumbnails (iframes of preview.html?embed=1) */
  window.fitThumbs = function(root){
    const frames = (root||document).querySelectorAll("iframe[data-src]");
    const fit = f => { const box = f.parentElement, w = +(f.dataset.w || 1280); f.style.width = w + "px"; f.style.transform = `scale(${box.clientWidth / w})`; };
    const io2 = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.src = x.target.dataset.src; x.target.removeAttribute("data-src"); io2.unobserve(x.target); } }), {rootMargin:"300px"}) : null;
    frames.forEach(f => { fit(f); io2 ? io2.observe(f) : (f.src = f.dataset.src); });
    addEventListener("resize", () => (root||document).querySelectorAll(".thumb iframe,.frame iframe").forEach(fit));
  };
  window.money = n => n == null ? "Custom quote" : "$" + Number(n).toLocaleString("en-US");
})();
