/* Shared card builders: template cards + pricing cards */
window.tplCard = function(t){
  if (!t) return "";
  const e = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  return `<article class="tpl reveal in" data-cat="${t.cat}" data-sub="${e(t.sub)}">
    <a class="thumb" href="preview.html?t=${t.id}" aria-label="Live preview of ${e(t.name)}">
      <iframe tabindex="-1" title="" loading="lazy" data-src="preview.html?t=${t.id}&embed=1"></iframe>
      <span class="tag">${e(t.sub)}</span></a>
    <div class="body"><h3>${e(t.name)}</h3><p>${e(t.desc)}</p>
      <div class="acts"><a class="btn btn-ghost btn-sm" href="preview.html?t=${t.id}">Live preview</a><a class="btn btn-primary btn-sm" href="order.html?t=${t.id}">Choose</a></div></div>
  </article>`;
};

window.planCards = function(pkgs){
  const dep = CONFIG.depositPercent;
  return pkgs.map(p => `<div class="plan reveal in ${p.popular?"pop":""}">
    ${p.popular?'<span class="badge">Most popular</span>':""}
    <h3>${p.name}</h3><p class="for">${p.for}</p>
    <div class="price">${p.price==null?"Custom":money(p.price)} ${p.price==null?"":'<small>one-off</small>'}</div>
    <p class="price-note">${p.price==null?"Quote after a free call · milestone payments":`${dep}% deposit (${money(Math.round(p.price*dep/100))}) to start`}</p>
    <ul class="ticks">${p.ticks.map(x=>`<li>${x}</li>`).join("")}</ul>
    <a class="btn ${p.popular?"btn-primary":"btn-ghost"}" href="${p.id==="custom"?"contact.html?topic=app":"order.html?p="+p.id}">${p.id==="custom"?"Get a quote":"Choose "+p.name}</a>
  </div>`).join("");
};
