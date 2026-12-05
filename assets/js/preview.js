/* The Natural Developer — live preview engine.
   preview.html?t=<template id>          full demo with the demo bar
   preview.html?t=<template id>&embed=1  no demo bar (used for gallery thumbnails + phone view) */
(function(){
  const qs = new URLSearchParams(location.search);
  const embed = qs.get("embed") === "1";
  const tpl = TEMPLATES.find(t => t.id === qs.get("t")) || TEMPLATES[0];
  const site = document.getElementById("site");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  /* ---------- icons (64x64 line art) ---------- */
  const I = {
    cup:'<path d="M12 24h34v12a17 17 0 0 1-34 0z"/><path d="M46 28h4a6 6 0 0 1 0 12h-5"/><path d="M8 58h46"/><path d="M22 8c-3 4 3 6 0 10M30 8c-3 4 3 6 0 10M38 8c-3 4 3 6 0 10"/>',
    plate:'<circle cx="32" cy="34" r="20"/><circle cx="32" cy="34" r="12"/><path d="M6 14v14a4 4 0 0 0 8 0V14M10 28v28M56 14c-5 3-6 10-6 16h6v26"/>',
    bread:'<path d="M10 30c0-10 10-16 22-16s22 6 22 16c0 4-3 6-6 6v16H16V36c-3 0-6-2-6-6z"/><path d="M24 24l4 6M32 22l4 6M40 24l4 6"/>',
    truck:'<path d="M4 18h34v28H4zM38 28h12l8 10v8H38z"/><circle cx="16" cy="48" r="5"/><circle cx="48" cy="48" r="5"/><path d="M10 26h14"/>',
    glass:'<path d="M16 8h32l-4 22a12 12 0 0 1-24 0z"/><path d="M32 42v14M22 58h20M18 18h28"/>',
    cake:'<path d="M10 34h44v20H10zM14 22h36v12H14z"/><path d="M10 44c6 4 10-4 16 0s10-4 16 0 8-2 12 0"/><path d="M32 8v8M24 12v8M40 12v8"/>',
    cross:'<rect x="8" y="8" width="48" height="48" rx="12"/><path d="M32 20v24M20 32h24"/>',
    leaf:'<path d="M12 52C10 26 26 10 54 10c0 28-16 44-42 42z"/><path d="M12 52 38 26"/>',
    tooth:'<path d="M18 10c6 0 9 3 14 3s8-3 14-3c8 0 10 8 9 16-1 9-4 12-6 22-1 6-3 8-6 8-4 0-4-12-11-12s-7 12-11 12c-3 0-5-2-6-8-2-10-5-13-6-22-1-8 1-16 9-16z"/>',
    run:'<circle cx="40" cy="10" r="5"/><path d="M26 22l12-4 6 10 10 4M36 18l-6 16 10 8v16M30 34l-8 10H12"/>',
    scissors:'<circle cx="16" cy="46" r="8"/><circle cx="16" cy="18" r="8"/><path d="M22 40 56 12M22 24l34 28"/>',
    sparkle:'<path d="M28 6c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z"/><path d="M48 38c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"/>',
    dumbbell:'<path d="M20 32h24M8 24v16M14 18v28M50 18v28M56 24v16"/>',
    hanger:'<path d="M32 18a6 6 0 1 1 6-6c0 4-6 5-6 10v2L6 44a3 3 0 0 0 2 6h48a3 3 0 0 0 2-6L32 24"/>',
    bag:'<path d="M10 22h44l-4 34H14z"/><path d="M22 28V18a10 10 0 0 1 20 0v10"/>',
    flower:'<circle cx="32" cy="22" r="6"/><path d="M32 16c0-8 10-8 10 0-8 0-10 0-10 0zM38 22c8 0 8 10 0 10 0-8 0-10 0-10zM32 28c0 8-10 8-10 0 8 0 10 0 10 0zM26 22c-8 0-8-10 0-10 0 8 0 10 0 10z"/><path d="M32 28v30M32 46c-8 0-12-6-12-10 8 0 12 4 12 10zM32 50c8 0 12-6 12-10-8 0-12 4-12 10z"/>',
    ring:'<circle cx="32" cy="40" r="16"/><path d="M24 14h16l4 6-12 10-12-10z"/>',
    house:'<path d="M6 30 32 8l26 22"/><path d="M12 26v30h40V26"/><path d="M26 56V40h12v16"/>',
    wrench:'<path d="M40 8a14 14 0 0 0-12 19L8 47a6 6 0 0 0 9 9l20-20A14 14 0 0 0 56 24l-9 3-6-6 3-9a14 14 0 0 0-4-4z"/>',
    lamp:'<path d="M20 8h24l8 22H12z"/><path d="M32 30v20M20 56h24"/>',
    bed:'<path d="M6 48V16M6 36h52v12M58 48v8M6 48v8"/><rect x="12" y="24" width="14" height="10" rx="4"/><path d="M30 34v-8h20a8 8 0 0 1 8 8"/>',
    plane:'<path d="M6 36 58 12 44 56 34 40z"/><path d="M34 40 58 12"/>',
    mountain:'<path d="M4 54 24 20l10 16 8-10 18 28z"/><path d="M20 27l4 4 4-4"/><circle cx="48" cy="14" r="5"/>',
    scale:'<path d="M32 8v48M18 56h28M10 16h44"/><path d="M10 16 4 34a6 6 0 0 0 12 0zM54 16l-6 18a6 6 0 0 0 12 0z"/>',
    chart:'<path d="M8 8v48h48"/><path d="M16 44l12-14 10 8 16-20"/><circle cx="54" cy="18" r="3"/>',
    camera:'<rect x="6" y="18" width="52" height="36" rx="6"/><circle cx="32" cy="36" r="10"/><path d="M22 18l4-8h12l4 8"/>',
    book:'<path d="M32 14c-8-6-18-6-26-4v40c8-2 18-2 26 4 8-6 18-6 26-4V10c-8-2-18-2-26 4z"/><path d="M32 14v40"/>',
    play:'<rect x="6" y="10" width="52" height="38" rx="6"/><path d="M27 21v16l13-8z"/><path d="M20 56h24"/>',
    car:'<path d="M6 40v-8l6-12h40l6 12v8H6z"/><circle cx="18" cy="42" r="6"/><circle cx="46" cy="42" r="6"/><path d="M12 32h40"/>',
    music:'<path d="M24 46V12l30-6v34"/><circle cx="16" cy="46" r="8"/><circle cx="46" cy="40" r="8"/>',
    paw:'<ellipse cx="32" cy="42" rx="12" ry="10"/><circle cx="16" cy="28" r="5"/><circle cx="26" cy="18" r="5"/><circle cx="38" cy="18" r="5"/><circle cx="48" cy="28" r="5"/>',
    phone:'<rect x="18" y="4" width="28" height="56" rx="6"/><path d="M28 52h8"/>',
    check:'<path d="M12 34l12 12 28-28"/>', clock:'<circle cx="32" cy="32" r="24"/><path d="M32 18v14l10 6"/>',
    pin:'<path d="M32 58S12 38 12 26a20 20 0 0 1 40 0c0 12-20 32-20 32z"/><circle cx="32" cy="26" r="7"/>',
    heart:'<path d="M32 54S8 40 8 22a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 18-24 32-24 32z"/>',
    star:'<path d="M32 6l8 17 18 2-14 12 4 19-16-9-16 9 4-19L6 25l18-2z"/>',
    shield:'<path d="M32 6 8 14v16c0 14 10 24 24 28 14-4 24-14 24-28V14z"/><path d="M22 32l7 7 13-14"/>',
    bolt:'<path d="M36 4 12 36h18l-4 24 24-32H32z"/>', cartI:'<path d="M4 8h8l6 34h34l6-24H16"/><circle cx="24" cy="52" r="4"/><circle cx="48" cy="52" r="4"/>'
  };
  const svg = (k, sw) => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="${sw||3}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]||I.star}</svg>`;

  /* ---------- per-kind content ---------- */
  const K = {
    food:{ nav:["Menu","About","Visit"], main:"menu", mainKick:"Menu", mainTitle:"Made fresh, every day", act:"Book a table", actKick:"Reservations", actTitle:"Save your spot", actLabel:"Guests", actOpts:["2 guests","3 guests","4 guests","5+ guests"],
      feats:[["leaf","Fresh & local","Seasonal ingredients from growers we know by name."],["heart","Made with care","Everything prepared in-house, from scratch."],["clock","Open early","Coffee from 7am, kitchen until late."]],
      quotes:["Our new favourite spot. The food is honestly incredible.","Friendly team, great atmosphere and the best coffee around.","We come every weekend. Never disappointed."] },
    health:{ nav:["Services","Our team","Book"], main:"services", mainKick:"Services", mainTitle:"Care that fits around you", act:"Book appointment", actKick:"Online booking", actTitle:"Book in under a minute", actLabel:"Service", useItemsAsOpts:true,
      feats:[["shield","Qualified & registered","Experienced, fully registered practitioners."],["clock","Easy online booking","Choose a time that suits you, 24/7."],["heart","Gentle approach","We listen first and explain every step."]],
      quotes:["I felt listened to from the very first appointment.","Booking online was so easy, and the team is wonderful.","Professional, kind and always on time."] },
    beauty:{ nav:["Services","Gallery","Book"], main:"services", mainKick:"Price list", mainTitle:"Treat yourself", act:"Book now", actKick:"Online booking", actTitle:"Pick your time", actLabel:"Treatment", useItemsAsOpts:true,
      feats:[["sparkle","Expert hands","Senior artists trained in the latest techniques."],["leaf","Premium products","Cruelty-free, salon-grade products only."],["clock","Book 24/7","Instant confirmation and reminders."]],
      quotes:["Best experience I've had. I left feeling amazing.","They listened to exactly what I wanted. Obsessed!","Relaxing, beautiful space and a lovely team."] },
    fitness:{ nav:["Classes","Memberships","Join"], main:"plans", mainKick:"Memberships", mainTitle:"Find your fit", act:"Book a free trial", actKick:"Free trial", actTitle:"Try your first session free", actLabel:"Session", actOpts:["Free trial class","Gym tour","Chat with a coach"],
      feats:[["bolt","Results that last","Programs built by qualified coaches."],["heart","Welcoming community","Every level welcome, no judgement."],["clock","Flexible times","Early mornings to late nights."]],
      quotes:["I've never stuck with training this long. The coaches are amazing.","Great energy, clean space and classes for every level.","Stronger, fitter and actually enjoying it."] },
    shop:{ nav:["Shop","About","Delivery"], main:"products", mainKick:"Shop", mainTitle:"New arrivals", act:"Get in touch", actKick:"Questions?", actTitle:"We're here to help", actLabel:"Topic", actOpts:["Order question","Delivery","Returns","Something else"], cart:true,
      feats:[["bolt","Fast delivery","Dispatched in 24 hours, tracked to your door."],["shield","Secure checkout","Card, Apple Pay & Google Pay."],["heart","Easy returns","30-day returns, no questions asked."]],
      quotes:["Beautiful quality and it arrived the next day.","Gorgeous packaging, I'll definitely order again.","Exactly like the photos. Love it!"] },
    property:{ nav:["Services","Projects","Contact"], main:"services", mainKick:"What we do", mainTitle:"Done properly, the first time", act:"Get a free quote", actKick:"Free quote", actTitle:"Tell us about your job", actLabel:"Service", useItemsAsOpts:true,
      feats:[["shield","Licensed & insured","Fully licensed with workmanship guarantee."],["clock","On time","We turn up when we say we will."],["star","5-star service","Clear quotes, no surprises."]],
      quotes:["Clear quote, quick job and spotless finish.","Professional from start to finish. Highly recommend.","They went above and beyond for us."] },
    stay:{ nav:["Rooms","Experience","Book"], main:"products", mainKick:"Stay", mainTitle:"Choose your stay", act:"Check availability", actKick:"Book direct", actTitle:"Best rates when you book direct", actLabel:"Option", useItemsAsOpts:true,
      feats:[["star","Best price direct","No booking fees when you book with us."],["heart","Thoughtful touches","Local treats and late check-out on request."],["pin","Perfect location","Steps from the beach, cafés and trails."]],
      quotes:["Absolutely stunning. We're already planning our next trip.","Every detail was perfect. Such a relaxing stay.","Booking direct was easy and the team was lovely."] },
    pro:{ nav:["Services","About","Contact"], main:"services", mainKick:"Services", mainTitle:"How we can help", act:"Book a consultation", actKick:"Consultation", actTitle:"Let's talk about your goals", actLabel:"Service", useItemsAsOpts:true,
      feats:[["shield","Trusted experts","Years of experience and real results."],["chart","Clear pricing","Upfront quotes before we start."],["clock","Fast response","We reply within one business day."]],
      quotes:["Clear, honest advice. Made a complicated process simple.","Responsive, professional and great results.","I wish I'd found them sooner."] },
    edu:{ nav:["Programs","About","Enrol"], main:"plans", mainKick:"Programs", mainTitle:"Learn with confidence", act:"Book a free trial lesson", actKick:"Get started", actTitle:"Book a free first session", actLabel:"Program", useItemsAsOpts:true,
      feats:[["book","Expert teachers","Qualified, friendly and patient."],["chart","Real progress","Regular updates on how you're going."],["clock","Flexible times","After school, weekends and online."]],
      quotes:["My confidence has gone through the roof.","Patient, encouraging and genuinely caring teachers.","The best decision we made this year."] },
    events:{ nav:["Packages","Gallery","Enquire"], main:"plans", mainKick:"Packages", mainTitle:"Celebrate beautifully", act:"Check your date", actKick:"Enquire", actTitle:"Is your date available?", actLabel:"Package", useItemsAsOpts:true,
      feats:[["heart","Every detail","We handle it all so you can enjoy the day."],["star","Trusted suppliers","A team we've worked with for years."],["sparkle","Unforgettable","Moments your guests will talk about."]],
      quotes:["They made our day absolutely perfect.","Calm, organised and so much fun to work with.","Every guest is still talking about it!"] },
    auto:{ nav:["Services","Why us","Book"], main:"services", mainKick:"Services", mainTitle:"Keep your car at its best", act:"Book a service", actKick:"Online booking", actTitle:"Book your car in", actLabel:"Service", useItemsAsOpts:true,
      feats:[["shield","Qualified technicians","Quality parts and warranty-safe servicing."],["clock","Same-day service","Most jobs done while you wait."],["star","Honest pricing","We call you before any extra work."]],
      quotes:["Honest, fast and fair prices. Finally a mechanic I trust.","My car looks brand new. Amazing work.","Easy booking and great communication."] },
    pets:{ nav:["Services","Team","Book"], main:"services", mainKick:"Services", mainTitle:"Happy, healthy pets", act:"Book a visit", actKick:"Online booking", actTitle:"Book your pet in", actLabel:"Service", useItemsAsOpts:true,
      feats:[["heart","Gentle care","Calm, fear-free handling for every pet."],["shield","Experienced team","Qualified and passionate about animals."],["clock","Easy booking","Pick a time online in seconds."]],
      quotes:["Our dog actually loves going there!","So caring and gentle with our nervous cat.","Friendly team and great advice every time."] },
    apps:{ nav:["Features","Pricing","Download"], main:"plans", mainKick:"Pricing", mainTitle:"Simple plans, cancel anytime", act:"Get early access", actKick:"Join", actTitle:"Get the app", actLabel:"I'm interested in", useItemsAsOpts:true,
      feats:[["bolt","Lightning fast","Opens in under a second, works offline."],["shield","Private by design","Your data stays yours."],["star","Loved by users","Clean, simple and genuinely useful."]],
      quotes:["The cleanest app I've used in years.","It does exactly what I need, nothing more.","Changed my daily routine. Highly recommend."] },
    software:{ nav:["Product","Pricing","Contact"], main:"plans", mainKick:"Pricing", mainTitle:"Plans that grow with you", act:"Book a demo", actKick:"See it live", actTitle:"Book a 20-minute demo", actLabel:"Plan", useItemsAsOpts:true,
      feats:[["chart","Real-time insights","Live numbers, beautiful reports."],["bolt","Set up in minutes","Connect your tools in a few clicks."],["shield","Secure & reliable","Encrypted, backed up, always on."]],
      quotes:["We replaced three tools with this one.","Our whole team adopted it in a week.","The reports alone are worth it."] }
  };
  const kind = K[tpl.kind] || K.food;
  // real estate, dealers and rentals show listings as product cards
  const listingSubs = ["Real Estate","Car Dealer"];
  const mainType = listingSubs.includes(tpl.sub) ? "products" : kind.main;
  if (listingSubs.includes(tpl.sub)) { kind.mainKick="Listings"; kind.mainTitle="Featured listings"; }

  /* ---------- theme ---------- */
  const [bg, surface, ink, accent, accent2, dark] = tpl.pal;
  const lum = h => { const n=parseInt(h.slice(1),16), c=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}); return .2126*c[0]+.7152*c[1]+.0722*c[2]; };
  const darkMode = lum(bg) < .2;
  const onAccent = lum(accent) > .45 ? "#111111" : "#ffffff";
  const darkBg = darkMode ? surface : dark;
  const vars = {
    "--bg":bg, "--surface":surface, "--ink":ink, "--accent":accent, "--accent2":accent2,
    "--dark":darkBg, "--onDark":darkMode?ink:"#ffffff", "--onDark2":darkMode?"rgba(242,242,242,.7)":"rgba(255,255,255,.72)",
    "--ink2": `color-mix(in srgb, ${ink} 72%, ${bg})`, "--line": `color-mix(in srgb, ${ink} 13%, ${bg})`,
    "--onAccent":onAccent, "--fh":`"${tpl.font[0]}"`, "--fb":`"${tpl.font[1]}"`,
    "--rad": tpl.round==="sharp"?"4px":tpl.round==="round"?"28px":"18px",
    "--radb": tpl.round==="sharp"?"2px":tpl.round==="round"?"999px":"12px"
  };
  Object.entries(vars).forEach(([k,v]) => site.style.setProperty(k,v));
  site.classList.add("f-" + tpl.font[0].split(" ")[0].toLowerCase());
  if (embed) document.body.classList.add("embed");
  document.body.style.background = bg;

  const fams = [...new Set(tpl.font)].map(f => "family=" + f.replace(/ /g,"+") + ":wght@400;500;600;700").join("&");
  const fl = document.createElement("link"); fl.rel="stylesheet"; fl.href="https://fonts.googleapis.com/css2?" + fams + "&display=swap"; document.head.appendChild(fl);
  document.title = tpl.name + " · " + tpl.sub + " template · The Natural Developer";

  /* ---------- section builders ---------- */
  const initials = tpl.name.replace(/[^A-Za-z ]/g,"").split(" ").filter(Boolean).map(w=>w[0]).slice(0,2).join("").toUpperCase();
  const ids = ["main","about","act"];
  const nav = () => `
    <header class="nav ${tpl.layout==="full"?"on-dark":""}"><div class="w">
      <a class="logo" href="#top"><i>${esc(initials)}</i>${esc(tpl.name)}</a>
      <ul class="links" id="links">${kind.nav.map((n,i)=>`<li><a href="#${ids[i]}">${esc(n)}</a></li>`).join("")}</ul>
      <div class="nav-r">
        ${kind.cart?`<button class="cart-btn" id="cartBtn" aria-label="Open cart">${svg("cartI",4)}<b id="cartN">0</b></button>`:""}
        <a class="b b1 b-sm" href="#act">${esc(kind.act)}</a>
        <button class="hamb" id="hamb" aria-label="Menu"><span></span><span></span><span></span></button>
      </div></div></header>`;

  const art = () => {
    if (tpl.kind==="apps") return `<div class="phone"><div class="notch"></div><div class="scr">
        <div class="hi">Good morning 👋</div><small>Today's progress</small>
        <div class="ring"><b>72%</b></div>
        ${["Morning walk","Drink water","Read 10 pages","Plan tomorrow"].map((x,i)=>`<div class="li ${i<2?"ok":""}"><i></i>${x}</div>`).join("")}
      </div></div>`;
    if (tpl.kind==="software") return dash();
    return `<div class="art"><div class="blob"></div><div class="disc"></div><div class="dots"></div>
      <div class="ico">${svg(tpl.art,2.2)}</div>
      <div class="pill"><i></i>${tpl.kind==="food"?"Open now":tpl.kind==="shop"?"Free shipping":tpl.kind==="stay"?"Book direct":"Book online"}</div>
      <div class="card2"><small>${esc(tpl.items[0][0])}</small><b>${/^\d/.test(tpl.items[0][2])?"$":""}${esc(tpl.items[0][2])}</b></div></div>`;
  };

  const dash = () => `<div class="dash"><div class="side"><b>${esc(tpl.name)}</b><span class="on">Overview</span><span>Customers</span><span>Reports</span><span>Settings</span></div>
    <div class="main"><div class="kpis"><div class="kpi">Revenue<b>$48.2k</b><em>+12%</em></div><div class="kpi">Orders<b>1,284</b><em>+8%</em></div><div class="kpi">Customers<b>3,910</b><em>+5%</em></div></div>
    <div class="chart"><svg viewBox="0 0 400 140" preserveAspectRatio="none"><path d="M0 120 L40 100 L80 108 L120 80 L160 86 L200 60 L240 70 L280 44 L320 50 L360 26 L400 30" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><path d="M0 120 L40 100 L80 108 L120 80 L160 86 L200 60 L240 70 L280 44 L320 50 L360 26 L400 30 V140 H0Z" fill="${accent}" opacity=".12"/></svg></div>
    <div class="chart"><div class="bars">${[40,62,48,80,56,90,70,96].map(h=>`<i style="height:${h}%"></i>`).join("")}</div></div></div></div>`;

  const ctas = () => `<div class="hero-ctas"><a class="b b1" href="#act">${esc(kind.act)}</a><a class="b b2" href="#main">${esc(kind.nav[0])}</a></div>`;
  const meta = () => tpl.kind==="apps"
    ? `<div class="stores"><a class="store" href="#act">${svg("phone",4).replace('<svg','<svg width="22" height="22"')}<span>Download on the<b>App Store</b></span></a><a class="store" href="#act">${svg("play",4).replace('<svg','<svg width="22" height="22"')}<span>Get it on<b>Google Play</b></span></a></div>`
    : `<div class="hero-meta"><div><b>4.9★</b>Sample rating</div><div><b>${tpl.kind==="food"?"7 days":"24/7"}</b>${tpl.kind==="food"?"Open every week":"Online booking"}</div><div><b>${esc(tpl.items.length)}+</b>${esc(kind.mainKick)}</div></div>`;

  const hero = () => {
    const kick = `<span class="kick">${esc(tpl.sub)}</span>`;
    if (tpl.layout==="editorial") return `<section class="hero editorial" id="top"><div class="w">
        ${kick}<div class="ed-row"><h1>${esc(tpl.tagline)}</h1><div><p class="lead">${esc(tpl.desc)} Welcome to ${esc(tpl.name)}.</p>${ctas()}</div></div>
        <div class="strip"><div class="tile">${svg(tpl.art,2)}<span>${esc(tpl.items[0][0])}</span></div><div class="tile t2">${svg(tpl.art,2)}</div><div class="tile t3">${svg(tpl.art,2)}</div></div>
      </div></section>`;
    return `<section class="hero ${tpl.layout}" id="top"><div class="w">
        <div>${kick}<h1>${esc(tpl.tagline)}</h1><p class="lead">${esc(tpl.desc)} Welcome to ${esc(tpl.name)}.</p>${ctas()}${meta()}</div>
        ${art()}
      </div></section>`;
  };

  const feats = () => `<section class="s s-alt" id="about"><div class="w">
      <div class="head c reveal"><span class="kick">Why ${esc(tpl.name)}</span><h2>${tpl.kind==="apps"||tpl.kind==="software"?"Everything you need, nothing you don't":"More than just a "+esc(tpl.sub.toLowerCase())}</h2></div>
      <div class="feats">${kind.feats.map(f=>`<div class="feat reveal"><div class="fi">${svg(f[0],4)}</div><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></div>`).join("")}</div>
    </div></section>`;

  const mainBlock = () => {
    let inner = "";
    if (mainType==="menu") inner = `<div class="menu-grid">${tpl.items.map(i=>`<div class="mi reveal"><div><b>${esc(i[0])}</b><small>${esc(i[1])}</small></div><span class="pr">$${esc(i[2])}</span></div>`).join("")}</div>`;
    else if (mainType==="services") inner = `<div class="svc">${tpl.items.map(i=>`<div class="sv reveal"><b>${esc(i[0])}</b><small>${esc(i[1])}</small><span class="pr">${esc(i[2])}</span></div>`).join("")}</div>`;
    else if (mainType==="products") inner = `<div class="prods">${tpl.items.map((i,n)=>`<div class="pd reveal"><div class="tile ${["","t3","t2"][n%3]}">${svg(tpl.art,2)}</div><div class="pb"><b>${esc(i[0])}</b><small>${esc(i[1])}</small><div class="row"><span class="pr">${/^\d/.test(i[2])?"$":""}${esc(i[2])}</span>${kind.cart?`<button class="b b1 b-sm" data-add="${n}">Add to cart</button>`:`<a class="b b2 b-sm" href="#act">Enquire</a>`}</div></div></div>`).join("")}</div>`;
    else inner = `<div class="plans">${tpl.items.map((i,n)=>`<div class="pl reveal ${n===1?"hot":""}"><span class="kick">${esc(i[0])}</span><span class="pr">${esc(i[2])}</span><small>${esc(i[1])}</small><ul><li>Friendly support</li><li>${n===0?"Great place to start":n===1?"Most popular choice":"Everything included"}</li><li>Cancel anytime</li></ul><a class="b ${n===1?"b1":"b2"}" href="#act">Choose ${esc(i[0])}</a></div>`).join("")}</div>`;
    return `<section class="s" id="main"><div class="w"><div class="head reveal"><span class="kick">${esc(kind.mainKick)}</span><h2>${esc(kind.mainTitle)}</h2></div>${inner}</div></section>`;
  };

  const days = () => { const out=[], d=new Date(); for(let i=1;i<=7;i++){ const x=new Date(d); x.setDate(d.getDate()+i); out.push(x);} return out; };
  const action = () => {
    const opts = kind.useItemsAsOpts ? tpl.items.map(i=>i[0]) : kind.actOpts;
    return `<section class="s s-alt" id="act"><div class="w book">
      <div class="reveal"><span class="kick">${esc(kind.actKick)}</span><h2>${esc(kind.actTitle)}</h2>
        <p>Choose an option, pick a day and time, and you'll get an instant confirmation by email and SMS.</p>
        <div class="feats" style="grid-template-columns:1fr;gap:12px;margin-top:24px">${["Instant confirmation","Free cancellation up to 24h before","Reminder the day before"].map(x=>`<div style="display:flex;gap:10px;align-items:center"><span class="fi" style="width:30px;height:30px;margin:0;border-radius:50%;background:var(--accent2);display:grid;place-items:center">${svg("check",6).replace('<svg','<svg width="14" height="14"')}</span>${x}</div>`).join("")}</div>
      </div>
      <form class="bw reveal" id="bookForm">
        <label for="opt">${esc(kind.actLabel)}</label><select id="opt">${opts.map(o=>`<option>${esc(o)}</option>`).join("")}</select>
        <label>Day</label><div class="dates">${days().map((x,i)=>`<button type="button" aria-pressed="${i===0}">${x.toLocaleDateString("en",{weekday:"short"})}<b>${x.getDate()}</b></button>`).join("")}</div>
        <label>Time</label><div class="times">${["9:00","10:30","12:00","2:00","3:30","5:00"].map((t,i)=>`<button type="button" aria-pressed="${i===1}">${t}</button>`).join("")}</div>
        <label for="nm">Your name</label><input id="nm" placeholder="Full name" autocomplete="name">
        <button class="b b1" type="submit">${esc(kind.act)}</button>
        <div class="done" id="done" role="status">✓ This is a demo, so nothing was sent. On your real site this books instantly.</div>
      </form></div></section>`;
  };

  const quotes = () => `<section class="s s-dark"><div class="w"><div class="head c reveal"><span class="kick">Reviews</span><h2>Loved by our customers</h2></div>
    <div class="quotes">${kind.quotes.map(q=>`<div class="q reveal"><div class="stars">★★★★★</div><p>“${esc(q)}”</p><small>Sample review</small></div>`).join("")}</div></div></section>`;

  const info = () => `<section class="s"><div class="w info">
      <div class="reveal"><span class="kick">Visit us</span><h2>Find ${esc(tpl.name)}</h2>
        <ul class="hours"><li><span>Monday – Friday</span><b>${tpl.kind==="food"?"7:00 – 16:00":"9:00 – 17:30"}</b></li><li><span>Saturday</span><b>${tpl.kind==="food"?"7:30 – 15:00":"9:00 – 13:00"}</b></li><li><span>Sunday</span><b>${tpl.kind==="food"?"8:00 – 14:00":"Closed"}</b></li></ul>
        <p>12 Example Street, Your City<br>hello@yourbusiness.com · 0400 000 000</p>
        <a class="b b1" href="#act">${esc(kind.act)}</a></div>
      <div class="map reveal" aria-label="Map placeholder"><span class="pin"></span></div>
    </div></section>`;

  const cta = () => `<section class="s" style="padding-top:0"><div class="w"><div class="cta reveal"><h2>${tpl.kind==="apps"?"Ready to get started?":"Ready when you are."}</h2><a class="b" href="#act">${esc(kind.act)}</a></div></div></section>`;

  const foot = () => `<footer class="foot"><div class="w"><div class="fg">
      <div><a class="logo" href="#top"><i>${esc(initials)}</i>${esc(tpl.name)}</a><p style="margin-top:14px;max-width:340px">${esc(tpl.tagline)}</p></div>
      <div><h4>Explore</h4><ul>${kind.nav.map((n,i)=>`<li><a href="#${ids[i]}">${esc(n)}</a></li>`).join("")}</ul></div>
      <div><h4>Follow</h4><ul><li><a href="#top">Instagram</a></li><li><a href="#top">Facebook</a></li><li><a href="#top">Google reviews</a></li></ul></div>
    </div><div class="fb"><span>© ${new Date().getFullYear()} ${esc(tpl.name)}. Demo website.</span><span>Website by The Natural Developer</span></div></div></footer>`;

  const drawer = () => kind.cart ? `<aside class="drawer" id="drawer" aria-label="Cart"><button class="x" id="cartX" aria-label="Close cart">×</button><h3>Your cart</h3><ul id="cartList"><li><span>Your cart is empty</span></li></ul><div class="tot"><span>Total</span><span id="cartTot">$0</span></div><button class="b b1" id="checkout">Checkout</button><div class="done" id="cdone">✓ Demo checkout. Your real store takes card, Apple Pay & Google Pay.</div></aside>` : "";

  site.innerHTML = nav() + hero() + feats() + mainBlock() + action() + quotes() + info() + cta() + foot() + drawer();

  /* ---------- behaviour ---------- */
  const $ = s => site.querySelector(s);
  $("#hamb") && $("#hamb").addEventListener("click", () => $("#links").classList.toggle("open"));
  site.querySelectorAll(".dates,.times").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x===b));
  }));
  $("#bookForm").addEventListener("submit", e => { e.preventDefault(); $("#done").classList.add("show"); });
  if (kind.cart) {
    const cart = [];
    const render = () => {
      $("#cartN").textContent = cart.length;
      $("#cartList").innerHTML = cart.length ? cart.map(i=>`<li><span>${esc(i[0])}</span><b>$${esc(i[2])}</b></li>`).join("") : "<li><span>Your cart is empty</span></li>";
      $("#cartTot").textContent = "$" + cart.reduce((s,i)=>s+(parseFloat(String(i[2]).replace(/,/g,""))||0),0).toLocaleString();
    };
    site.addEventListener("click", e => { const b=e.target.closest("[data-add]"); if(!b) return; cart.push(tpl.items[+b.dataset.add]); render(); b.textContent="Added ✓"; setTimeout(()=>b.textContent="Add to cart",1200); });
    $("#cartBtn").addEventListener("click", () => $("#drawer").classList.add("open"));
    $("#cartX").addEventListener("click", () => $("#drawer").classList.remove("open"));
    $("#checkout").addEventListener("click", () => $("#cdone").classList.add("show"));
  }
  if (!embed && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.12});
    site.querySelectorAll(".reveal").forEach(el => io.observe(el));
  } else site.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));

  /* ---------- demo bar ---------- */
  if (!embed) {
    const bar = document.getElementById("demobar"); bar.hidden = false;
    document.getElementById("db-name").textContent = tpl.name + " (" + tpl.sub + ")";
    document.getElementById("db-choose").href = "order.html?t=" + encodeURIComponent(tpl.id);
    const stage = document.getElementById("stage");
    bar.querySelectorAll(".db-size button").forEach(b => b.addEventListener("click", () => {
      bar.querySelectorAll(".db-size button").forEach(x => x.setAttribute("aria-pressed", x===b));
      if (b.dataset.w === "100%") { stage.classList.remove("phone"); stage.innerHTML = ""; stage.appendChild(site); }
      else { stage.classList.add("phone"); stage.innerHTML = `<iframe title="Phone preview" src="preview.html?t=${encodeURIComponent(tpl.id)}&embed=1"></iframe>`; }
    }));
  }
})();
