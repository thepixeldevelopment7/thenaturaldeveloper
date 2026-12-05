/* The Natural Developer — template catalogue.
   Add a template: copy one object in TEMPLATES, give it a new id, pick its cat/sub, change the brand + content.
   Every template opens as a full live demo at preview.html?t=<id>.
   All businesses below are fictional demo brands. */

window.CATEGORIES = [
  { id:"food",      name:"Food & Drink",          em:"☕", subs:["Café","Restaurant","Bakery","Food Truck","Bar & Pub","Sweets & Desserts","Catering"] },
  { id:"health",    name:"Health & Clinics",      em:"🩺", subs:["Medical Clinic","Psychologist","Dentist","Physio & Chiro","Pharmacy"] },
  { id:"beauty",    name:"Beauty & Self-care",    em:"💇", subs:["Hair Salon","Barber","Nail Studio","Day Spa","Makeup Artist"] },
  { id:"fitness",   name:"Fitness & Sport",       em:"🏋️", subs:["Gym","Yoga & Pilates","Personal Trainer","Martial Arts"] },
  { id:"shop",      name:"Shops & Online Stores", em:"🛍️", subs:["Fashion","Online Store","Florist","Jewellery","Grocery"] },
  { id:"property",  name:"Property & Trades",     em:"🏡", subs:["Real Estate","Builder","Cleaning","Plumber & Electrician","Interior Design"] },
  { id:"stay",      name:"Hotels & Travel",       em:"🏨", subs:["Hotel","Holiday Rental","Travel Agency","Tours"] },
  { id:"pro",       name:"Professional Services", em:"💼", subs:["Lawyer","Accountant","Consultant","Photographer","Agency"] },
  { id:"edu",       name:"Education",             em:"🎓", subs:["Tutor","School & Academy","Online Course","Driving School"] },
  { id:"events",    name:"Events & Weddings",     em:"💐", subs:["Wedding Planner","Venue","DJ & Entertainment"] },
  { id:"auto",      name:"Automotive",            em:"🚗", subs:["Mechanic","Car Detailing","Car Dealer"] },
  { id:"pets",      name:"Pets",                  em:"🐾", subs:["Vet","Pet Grooming"] },
  { id:"apps",      name:"Apps",                  em:"📱", subs:["Mobile App","Booking App","Delivery App"] },
  { id:"software",  name:"Software & SaaS",       em:"💻", subs:["SaaS Dashboard","CRM","Inventory System"] }
];

/* palettes: bg, surface, ink, accent, accent2, dark */
const P = {
  espresso: ["#f6efe6","#fffaf3","#2a1d16","#b8743a","#e8c9a0","#2a1d16"],
  olive:    ["#f4f1e8","#fffdf6","#22261c","#6b7a3a","#d8c78f","#1e2418"],
  bordeaux: ["#f7f1ee","#fffaf8","#2b1416","#8c2f39","#e3b5a4","#2b1416"],
  butter:   ["#fff8ec","#ffffff","#3a2618","#e08a3c","#f6d38a","#3a2618"],
  truck:    ["#fff6e8","#ffffff","#1b1b1b","#ff5a36","#ffd23f","#1b1b1b"],
  pub:      ["#f1ece2","#faf7f1","#1d1a16","#a8692a","#d9b26a","#14110e"],
  candy:    ["#fff2f5","#ffffff","#3a1f2b","#e05c8a","#ffc6d6","#3a1f2b"],
  clinic:   ["#f2f7f9","#ffffff","#10293a","#1f7a9c","#bfe3ee","#0f2433"],
  calm:     ["#f5f3ef","#ffffff","#24302b","#5f8a76","#cfe0d4","#1f2b26"],
  dental:   ["#f3f8fb","#ffffff","#0e2a3f","#2f8fd8","#cde8fb","#0d2235"],
  physio:   ["#f1f7f4","#ffffff","#11281f","#14946b","#bfe9d6","#0f241b"],
  pharma:   ["#f3f8f5","#ffffff","#0f2a22","#1f9d6c","#c9f0de","#0f2a22"],
  blush:    ["#fbf3f0","#ffffff","#2d1f1c","#b5654f","#efcfc2","#2d1f1c"],
  barber:   ["#efebe5","#f8f6f2","#151515","#b08d57","#d8c3a0","#111111"],
  nail:     ["#fbf2f7","#ffffff","#2f1d29","#c2528b","#f3c7de","#2f1d29"],
  spa:      ["#f3f2ec","#fdfcf8","#26302a","#7d9a84","#dfe7da","#202a24"],
  mua:      ["#f8f1ee","#ffffff","#271a1a","#9e5b4f","#ead0c6","#271a1a"],
  gym:      ["#111315","#1a1d20","#f2f2f2","#d4ff3a","#2a2f34","#0a0b0c"],
  yoga:     ["#f6f2ea","#fffdf8","#2b2a24","#b07a52","#e9dccb","#2b2a24"],
  pt:       ["#f3f4f6","#ffffff","#121417","#ff4d2e","#ffd3c9","#121417"],
  dojo:     ["#f4f1ec","#ffffff","#1a1a1a","#c0392b","#f0c9c4","#111111"],
  fashion:  ["#f5f3f0","#ffffff","#111111","#111111","#e7e2da","#111111"],
  store:    ["#f6f7fb","#ffffff","#1a1d29","#4f5bd5","#d9dcf7","#1a1d29"],
  florist:  ["#f8f3f1","#ffffff","#2b2224","#c2697a","#efd2d6","#2b2224"],
  jewel:    ["#f4f1ea","#fffdf8","#1c1a17","#a8864a","#e6d8b8","#141210"],
  grocer:   ["#f3f7ee","#ffffff","#1d2a16","#4f9a2f","#d6ecc6","#1d2a16"],
  estate:   ["#f4f5f2","#ffffff","#18211d","#1f5c45","#d4e2d9","#14201b"],
  build:    ["#f4f3f0","#ffffff","#1c1c1c","#f2a20c","#ffe3a6","#161616"],
  clean:    ["#f1f8fb","#ffffff","#10303d","#17a2b8","#c8eef4","#10303d"],
  trade:    ["#f3f6fa","#ffffff","#13223a","#ff7a1a","#ffd7b8","#13223a"],
  interior: ["#f3efe9","#fcfaf6","#2a2622","#8a6f55","#e4d7c6","#22201d"],
  hotel:    ["#f3f0ea","#fffdf9","#1f241f","#8a7652","#e6dcc6","#171b17"],
  rental:   ["#eef6f6","#ffffff","#13302f","#2a9d8f","#c7ebe6","#13302f"],
  travel:   ["#eef5fb","#ffffff","#0f2236","#ff7e5f","#ffd9cc","#0f2236"],
  tours:    ["#f4f6ee","#ffffff","#1d2618","#6a8f3c","#dbe8c6","#1d2618"],
  law:      ["#f2f1ee","#ffffff","#121a26","#8a6d3b","#e3d6bd","#0e1520"],
  acct:     ["#f2f6f5","#ffffff","#13262a","#2c7a7b","#cfe8e8","#13262a"],
  consult:  ["#f4f4f7","#ffffff","#16172a","#5b5bd6","#dcdcf7","#16172a"],
  photo:    ["#efede9","#faf9f6","#141414","#141414","#dcd8d0","#0e0e0e"],
  agency:   ["#f6f5ff","#ffffff","#151332","#7c5cff","#e2dbff","#151332"],
  tutor:    ["#fff8ee","#ffffff","#222034","#f08a24","#ffe0bd","#222034"],
  school:   ["#f1f5fb","#ffffff","#13213d","#2b5cd6","#d6e2fb","#13213d"],
  course:   ["#f5f3ff","#ffffff","#1b1640","#6d4aff","#e1d9ff","#1b1640"],
  drive:    ["#f2f7f2","#ffffff","#142414","#2e9e44","#cdeed3","#142414"],
  wedding:  ["#f8f4ef","#fffdfa","#2c2420","#b08a6e","#ecdfd3","#2c2420"],
  venue:    ["#f1efe9","#fbfaf6","#1f1d1a","#7a6a4f","#e2dac9","#181613"],
  dj:       ["#0f0d1a","#1a1730","#f3f0ff","#ff3fa4","#2b2650","#08070f"],
  mech:     ["#f2f3f4","#ffffff","#16191d","#e63946","#f8cdd1","#121417"],
  detail:   ["#0e1116","#171b22","#eef2f7","#3fb6ff","#22303f","#090b0f"],
  dealer:   ["#f3f4f6","#ffffff","#141821","#1d4ed8","#d6e0fb","#141821"],
  vet:      ["#f1f8f6","#ffffff","#12302a","#2a9d8f","#c6ece6","#12302a"],
  groom:    ["#fff6f0","#ffffff","#2e1f18","#ef7d57","#ffd8c9","#2e1f18"],
  app:      ["#f5f4ff","#ffffff","#16133a","#6c4cff","#e3dcff","#16133a"],
  bookapp:  ["#f0faf6","#ffffff","#0f2e25","#12b886","#c3f0e0","#0f2e25"],
  delivery: ["#fff5ef","#ffffff","#2a1610","#ff6b2c","#ffd9c7","#2a1610"],
  saas:     ["#f5f7fb","#ffffff","#101828","#3b6cf6","#dbe5fe","#0b1220"],
  crm:      ["#f6f5fb","#ffffff","#15122b","#8b5cf6","#e6dcfe","#15122b"],
  inv:      ["#f3f7f6","#ffffff","#0f2420","#0f9d7a","#c8efe3","#0f2420"]
};

/* font pairs: [heading, body] */
const F = {
  classic:["Fraunces","Inter"], playfair:["Playfair Display","Lato"], dm:["DM Serif Display","DM Sans"],
  grotesk:["Space Grotesk","Inter"], cormorant:["Cormorant Garamond","Montserrat"], poppins:["Poppins","Poppins"],
  outfit:["Outfit","Outfit"], baskerville:["Libre Baskerville","Source Sans 3"], syne:["Syne","Inter"], bebas:["Bebas Neue","Inter"]
};

const T = (o) => Object.assign({ layout:"split", font:F.classic, round:"soft", kind:o.cat }, o);

window.TEMPLATES = [
/* ---------- FOOD ---------- */
T({ id:"cafe-ember", cat:"food", sub:"Café", name:"Ember & Oat", tagline:"Slow coffee, warm bakes, good mornings.", desc:"Cosy specialty café with menu, hours and table booking.", pal:P.espresso, font:F.classic, art:"cup",
  items:[["Flat White","Double shot, silky milk","4.80"],["Oat Latte","House blend with oat","5.20"],["Cardamom Bun","Baked fresh at 6am","5.50"],["Smashed Avo","Sourdough, feta, chilli","16.00"],["Iced Matcha","Ceremonial grade","6.50"],["Banana Bread","Toasted, honey butter","6.00"]] }),
T({ id:"cafe-mono", cat:"food", sub:"Café", name:"Mono Coffee Bar", tagline:"One origin. One focus. Every cup.", desc:"Minimal, modern coffee bar with a bold type layout.", pal:P.olive, font:F.grotesk, layout:"editorial", round:"sharp", art:"cup",
  items:[["Espresso","Ethiopia Guji, washed","3.80"],["Batch Brew","Rotating single origin","4.50"],["Cortado","Equal parts","4.60"],["Cold Brew","18-hour steep","5.80"]] }),
T({ id:"resto-vine", cat:"food", sub:"Restaurant", name:"La Vigna", tagline:"Handmade pasta & wood-fired dinners.", desc:"Elegant restaurant with menu, gallery and reservations.", pal:P.bordeaux, font:F.playfair, layout:"full", art:"plate",
  items:[["Burrata","Heirloom tomato, basil oil","19"],["Tagliatelle Ragù","Slow-cooked beef & pork","32"],["Cacio e Pepe","Pecorino, black pepper","28"],["Branzino","Whole roasted, lemon","42"],["Tiramisù","Mascarpone, espresso","14"]] }),
T({ id:"resto-spice", cat:"food", sub:"Restaurant", name:"Saffron House", tagline:"Modern Indian kitchen, family recipes.", desc:"Warm, colourful restaurant site with online ordering.", pal:P.butter, font:F.dm, layout:"center", art:"plate",
  items:[["Butter Chicken","Tomato, fenugreek, cream","24"],["Paneer Tikka","Charred, mint chutney","19"],["Lamb Biryani","Dum-cooked, raita","28"],["Garlic Naan","From the tandoor","5"]] }),
T({ id:"bakery-crumb", cat:"food", sub:"Bakery", name:"Crumb & Co.", tagline:"Sourdough baked before sunrise.", desc:"Artisan bakery with daily bakes and pre-orders.", pal:P.butter, font:F.baskerville, art:"bread",
  items:[["Country Sourdough","48-hour ferment","9.50"],["Croissant","French butter, 27 layers","5.00"],["Pain au Chocolat","Dark chocolate","5.50"],["Seeded Rye","Danish style","10.00"]] }),
T({ id:"truck-blaze", cat:"food", sub:"Food Truck", name:"Blaze Tacos", tagline:"Find the truck. Grab the taco.", desc:"Loud, fun food-truck site with this week's locations.", pal:P.truck, font:F.bebas, layout:"center", round:"round", art:"truck",
  items:[["Birria Taco","Slow beef, consommé","7"],["Fish Taco","Beer batter, slaw","7"],["Elote","Street corn, chilli","6"],["Horchata","Cinnamon rice milk","5"]] }),
T({ id:"pub-oak", cat:"food", sub:"Bar & Pub", name:"The Oak Room", tagline:"Local taps, live music, Sunday roasts.", desc:"Pub site with taps list, events and bookings.", pal:P.pub, font:F.playfair, layout:"full", art:"glass",
  items:[["House Lager","Brewed 4km away","9"],["Pale Ale","Citrus, pine","10"],["Sunday Roast","Beef, Yorkshire pud","29"],["Fish & Chips","Beer-battered","26"]] }),
T({ id:"sweets-sugar", cat:"food", sub:"Sweets & Desserts", name:"Sugar Petal", tagline:"Celebration cakes & sweet boxes.", desc:"Dessert shop with gallery, flavours and order form.", pal:P.candy, font:F.dm, round:"round", art:"cake",
  items:[["Signature Cake","Strawberry & vanilla, 8\"","85"],["Macaron Box","12 flavours","32"],["Cupcake Dozen","Choose 3 flavours","48"],["Mithai Box","Kaju katli, ladoo, barfi","36"]] }),
T({ id:"cater-table", cat:"food", sub:"Catering", name:"Long Table Catering", tagline:"Seasonal food for every occasion.", desc:"Catering site with packages and quote request.", pal:P.olive, font:F.cormorant, layout:"editorial", art:"plate",
  items:[["Grazing Table","Per guest, min. 20","28"],["Canapé Package","6 pieces per guest","34"],["Banquet Dinner","3 courses, shared","68"]] }),

/* ---------- HEALTH ---------- */
T({ id:"clinic-care", cat:"health", sub:"Medical Clinic", name:"Harbour Family Clinic", tagline:"Same-day GP appointments for the whole family.", desc:"GP clinic with doctors, services and online booking.", pal:P.clinic, font:F.outfit, art:"cross",
  items:[["General Consult","15 min appointment","Bulk-billed*"],["Skin Check","Full-body mole check","From $90"],["Kids' Health","Vaccines & check-ups","Bulk-billed*"],["Telehealth","Phone or video","From $45"]] }),
T({ id:"psych-mind", cat:"health", sub:"Psychologist", name:"Stillwater Psychology", tagline:"A calm space to feel heard and understood.", desc:"Gentle therapy site with session types and booking.", pal:P.calm, font:F.cormorant, layout:"editorial", art:"leaf",
  items:[["Individual Therapy","50 min · in-person or online","$220"],["NDIS Sessions","Plan & self-managed","NDIS rate"],["Couples Therapy","80 min","$320"],["Assessment & Reports","Written report included","Quote"]] }),
T({ id:"dental-bright", cat:"health", sub:"Dentist", name:"Bright Smile Dental", tagline:"Gentle dentistry. Brighter smiles.", desc:"Dental practice with treatments, team and booking.", pal:P.dental, font:F.poppins, layout:"center", round:"round", art:"tooth",
  items:[["Check-up & Clean","Exam, scale, polish","$199"],["Teeth Whitening","In-chair, 1 visit","$650"],["Invisalign","Free consult","From $4,900"],["Emergency","Same-day appointments","Call"]] }),
T({ id:"physio-move", cat:"health", sub:"Physio & Chiro", name:"Motion Physio", tagline:"Move better. Recover faster.", desc:"Physio clinic with treatments and online booking.", pal:P.physio, font:F.grotesk, art:"run",
  items:[["Initial Assessment","45 min","$110"],["Follow-up","30 min","$90"],["Sports Massage","60 min","$120"],["Clinical Pilates","Small group","$40"]] }),
T({ id:"pharma-well", cat:"health", sub:"Pharmacy", name:"Wellside Pharmacy", tagline:"Your local pharmacy, open 7 days.", desc:"Pharmacy with services, scripts and click & collect.", pal:P.pharma, font:F.outfit, art:"cross",
  items:[["Script Refills","Order online, collect","—"],["Flu Vaccine","Walk-ins welcome","$25"],["Blood Pressure Check","Free","Free"],["Webster Packs","Weekly packs","$8"]] }),

/* ---------- BEAUTY ---------- */
T({ id:"salon-luxe", cat:"beauty", sub:"Hair Salon", name:"Maison Rosé", tagline:"Colour, cuts & care by master stylists.", desc:"Elegant salon with price list, team and booking.", pal:P.blush, font:F.playfair, art:"scissors",
  items:[["Women's Cut & Style","With senior stylist","$95"],["Balayage","Toner included","$280"],["Blow Dry","Wash & style","$60"],["Keratin Smooth","Up to 3 months","$320"]] }),
T({ id:"barber-steel", cat:"beauty", sub:"Barber", name:"Steel & Strop", tagline:"Classic cuts. Hot towel shaves.", desc:"Bold barber site with services and walk-in times.", pal:P.barber, font:F.bebas, layout:"full", round:"sharp", art:"scissors",
  items:[["Skin Fade","Clippers & scissors","$45"],["Cut & Beard","Full service","$60"],["Hot Towel Shave","Straight razor","$50"],["Kids' Cut","Under 12","$30"]] }),
T({ id:"nail-gloss", cat:"beauty", sub:"Nail Studio", name:"Gloss Nail Bar", tagline:"Nails that make you smile.", desc:"Playful nail studio with gallery and booking.", pal:P.nail, font:F.outfit, layout:"center", round:"round", art:"sparkle",
  items:[["Gel Manicure","Shape, cuticles, gel","$55"],["BIAB Overlay","Builder gel","$70"],["Nail Art","Per nail","From $5"],["Pedicure Spa","60 min","$75"]] }),
T({ id:"spa-serene", cat:"beauty", sub:"Day Spa", name:"Serene Day Spa", tagline:"Breathe out. You're here now.", desc:"Calm spa with treatments, packages and gift cards.", pal:P.spa, font:F.cormorant, layout:"editorial", art:"leaf",
  items:[["Relaxation Massage","60 min","$130"],["Signature Facial","75 min","$160"],["Spa Day Package","3 hours","$340"],["Gift Card","Any amount","—"]] }),
T({ id:"mua-glow", cat:"beauty", sub:"Makeup Artist", name:"Glow by Ana", tagline:"Bridal & event makeup that lasts.", desc:"Portfolio-led makeup site with packages and enquiry.", pal:P.mua, font:F.dm, art:"sparkle",
  items:[["Bridal Makeup","Trial included","$450"],["Event Makeup","Lashes included","$160"],["Hair Styling","Updo or waves","$120"]] }),

/* ---------- FITNESS ---------- */
T({ id:"gym-forge", cat:"fitness", sub:"Gym", name:"FORGE Gym", tagline:"Train hard. Open 24/7.", desc:"High-energy gym with classes, memberships and free trial.", pal:P.gym, font:F.bebas, layout:"full", round:"sharp", art:"dumbbell",
  items:[["Flex","Month to month","$24/wk"],["Unlimited","All classes","$34/wk"],["Pay As You Go","Single visit","$20"]] }),
T({ id:"yoga-still", cat:"fitness", sub:"Yoga & Pilates", name:"Still Point Studio", tagline:"Yoga & reformer pilates for every body.", desc:"Soft studio site with timetable and class passes.", pal:P.yoga, font:F.cormorant, layout:"editorial", art:"leaf",
  items:[["Intro Week","Unlimited 7 days","$39"],["10-Class Pass","Valid 3 months","$220"],["Unlimited Monthly","Auto-renew","$189"]] }),
T({ id:"pt-pulse", cat:"fitness", sub:"Personal Trainer", name:"Pulse PT", tagline:"Coaching that actually fits your life.", desc:"Personal trainer with programs, results and booking.", pal:P.pt, font:F.grotesk, art:"run",
  items:[["1:1 Session","60 min","$90"],["8-Week Program","2 sessions/week","$1,200"],["Online Coaching","App + check-ins","$59/wk"]] }),
T({ id:"dojo-ronin", cat:"fitness", sub:"Martial Arts", name:"Ronin Dojo", tagline:"Discipline. Confidence. Community.", desc:"Martial arts club with classes for kids & adults.", pal:P.dojo, font:F.bebas, layout:"center", round:"sharp", art:"dumbbell",
  items:[["Kids Karate","Ages 5–12","$25/class"],["Adult BJJ","All levels","$30/class"],["Unlimited","All classes","$45/wk"]] }),

/* ---------- SHOPS ---------- */
T({ id:"fashion-noir", cat:"shop", sub:"Fashion", name:"NOIR Atelier", tagline:"Quiet luxury. Made to last.", desc:"Editorial fashion store with lookbook and cart.", pal:P.fashion, font:F.syne, layout:"editorial", round:"sharp", art:"hanger",
  items:[["Wool Overcoat","Charcoal","420"],["Silk Shirt","Ivory","180"],["Tailored Trouser","Black","210"],["Leather Tote","Cognac","350"]] }),
T({ id:"store-cart", cat:"shop", sub:"Online Store", name:"Nook Home", tagline:"Small things that make home feel good.", desc:"Clean online store with products, cart and checkout.", pal:P.store, font:F.outfit, round:"round", art:"bag",
  items:[["Linen Throw","Sage green","89"],["Stoneware Mug Set","Set of 4","64"],["Soy Candle","Fig & cedar","38"],["Woven Basket","Large","72"]] }),
T({ id:"florist-bloom", cat:"shop", sub:"Florist", name:"Petal & Stem", tagline:"Same-day flowers, arranged with love.", desc:"Florist with bouquets, delivery areas and ordering.", pal:P.florist, font:F.playfair, art:"flower",
  items:[["Seasonal Bouquet","Florist's choice","75"],["Rose Box","12 red roses","110"],["Dried Posy","Lasts months","55"],["Wedding Flowers","Consultation","Quote"]] }),
T({ id:"jewel-aurum", cat:"shop", sub:"Jewellery", name:"Aurum Fine Jewellery", tagline:"Pieces to keep forever.", desc:"Luxury jewellery store with collections and enquiries.", pal:P.jewel, font:F.cormorant, layout:"full", art:"ring",
  items:[["Solitaire Ring","18k gold, 1ct","4,800"],["Pearl Drops","Freshwater","320"],["Tennis Bracelet","Lab diamonds","2,100"]] }),
T({ id:"grocer-fresh", cat:"shop", sub:"Grocery", name:"Greenbasket Grocer", tagline:"Fresh local produce, delivered.", desc:"Grocery store with weekly boxes and delivery.", pal:P.grocer, font:F.poppins, layout:"center", round:"round", art:"bag",
  items:[["Veggie Box","Feeds 2, weekly","45"],["Fruit Box","Seasonal mix","38"],["Free-range Eggs","Dozen","9"],["Sourdough Loaf","Local bakery","8"]] }),

/* ---------- PROPERTY & TRADES ---------- */
T({ id:"estate-key", cat:"property", sub:"Real Estate", name:"Keystone Realty", tagline:"Find the place you'll call home.", desc:"Real estate agency with listings, search and agents.", pal:P.estate, font:F.dm, art:"house",
  items:[["3 bed · 2 bath","Palm Beach","$1,250,000"],["2 bed · 1 bath","Burleigh Heads","$780,000"],["4 bed · 3 bath","Robina","$1,640,000"]] }),
T({ id:"build-frame", cat:"property", sub:"Builder", name:"Frameworks Building", tagline:"Custom homes & renovations, built right.", desc:"Builder site with projects, process and quotes.", pal:P.build, font:F.grotesk, layout:"full", round:"sharp", art:"house",
  items:[["New Homes","Design & construct","Quote"],["Renovations","Kitchens, bathrooms","Quote"],["Extensions","Second storey & more","Quote"]] }),
T({ id:"clean-spark", cat:"property", sub:"Cleaning", name:"Sparkle Clean Co.", tagline:"Spotless homes, happy weekends.", desc:"Cleaning service with instant pricing and booking.", pal:P.clean, font:F.poppins, layout:"center", round:"round", art:"sparkle",
  items:[["Regular Clean","2 bed home","$140"],["Deep Clean","Top to bottom","$290"],["End of Lease","Bond-back guarantee","$380"]] }),
T({ id:"trade-volt", cat:"property", sub:"Plumber & Electrician", name:"Volt & Valve", tagline:"Licensed. On time. Fixed right.", desc:"Trade services with call-out, areas and quotes.", pal:P.trade, font:F.outfit, art:"wrench",
  items:[["Call-out","Within 2 hours","$99"],["Hot Water","Repair or replace","Quote"],["Switchboard Upgrade","Safety certified","Quote"]] }),
T({ id:"interior-hue", cat:"property", sub:"Interior Design", name:"Hue Interiors", tagline:"Spaces that feel like you.", desc:"Portfolio-first interior design studio.", pal:P.interior, font:F.cormorant, layout:"editorial", art:"lamp",
  items:[["Design Consult","2 hours on site","$350"],["Full Room Design","Concept to styling","From $2,500"],["Styling for Sale","Furniture hire","Quote"]] }),

/* ---------- STAY & TRAVEL ---------- */
T({ id:"hotel-dune", cat:"stay", sub:"Hotel", name:"The Dune Hotel", tagline:"Ocean-front rooms, slow mornings.", desc:"Boutique hotel with rooms, amenities and booking.", pal:P.hotel, font:F.playfair, layout:"full", art:"bed",
  items:[["Garden Room","Queen bed","$240/night"],["Ocean Suite","King bed, balcony","$420/night"],["Penthouse","2 bedrooms","$890/night"]] }),
T({ id:"rental-cove", cat:"stay", sub:"Holiday Rental", name:"Cove House", tagline:"Your beach house, booked direct.", desc:"Holiday rental with gallery, calendar and direct booking.", pal:P.rental, font:F.dm, round:"round", art:"house",
  items:[["Weeknight","Sleeps 6","$320/night"],["Weekend","2-night minimum","$390/night"],["Week Stay","Save 15%","$1,900"]] }),
T({ id:"travel-wander", cat:"stay", sub:"Travel Agency", name:"Wander Lane Travel", tagline:"Trips planned around you.", desc:"Travel agency with packages and enquiry form.", pal:P.travel, font:F.poppins, layout:"center", art:"plane",
  items:[["Bali Escape","7 nights","From $1,490"],["Japan Explorer","12 nights","From $3,900"],["Europe Highlights","16 nights","From $5,200"]] }),
T({ id:"tours-trail", cat:"stay", sub:"Tours", name:"Ridgeline Tours", tagline:"Small-group day trips into the wild.", desc:"Tour company with experiences and online booking.", pal:P.tours, font:F.grotesk, art:"mountain",
  items:[["Rainforest Walk","Half day","$89"],["Waterfall Day Trip","Lunch included","$159"],["Sunset Kayak","2 hours","$75"]] }),

/* ---------- PROFESSIONAL ---------- */
T({ id:"law-crest", cat:"pro", sub:"Lawyer", name:"Crest Legal", tagline:"Clear advice. Strong representation.", desc:"Law firm with practice areas and consultation booking.", pal:P.law, font:F.baskerville, layout:"full", round:"sharp", art:"scale",
  items:[["Family Law","Separation, parenting","Consult"],["Property & Conveyancing","Buy or sell","Fixed fee"],["Wills & Estates","Wills from","$590"]] }),
T({ id:"acct-ledger", cat:"pro", sub:"Accountant", name:"Ledger & Leaf", tagline:"Tax, bookkeeping and peace of mind.", desc:"Accounting firm with services and pricing.", pal:P.acct, font:F.dm, art:"chart",
  items:[["Individual Tax Return","Lodged fast","$180"],["Business BAS","Quarterly","$350"],["Bookkeeping","Monthly","From $290"]] }),
T({ id:"consult-north", cat:"pro", sub:"Consultant", name:"Northbound Advisory", tagline:"Strategy that turns into results.", desc:"Consulting firm with services, case studies and booking.", pal:P.consult, font:F.grotesk, layout:"editorial", art:"chart",
  items:[["Strategy Sprint","2 weeks","Quote"],["Growth Audit","Report + roadmap","Quote"],["Advisory Retainer","Monthly","Quote"]] }),
T({ id:"photo-frame", cat:"pro", sub:"Photographer", name:"Lena Hart Photo", tagline:"Honest, timeless photographs.", desc:"Photographer portfolio with galleries and packages.", pal:P.photo, font:F.syne, layout:"editorial", round:"sharp", art:"camera",
  items:[["Portrait Session","1 hour, 20 images","$390"],["Wedding Day","8 hours","$3,400"],["Brand Shoot","Half day","$1,200"]] }),
T({ id:"agency-loop", cat:"pro", sub:"Agency", name:"Loop Studio", tagline:"Brands, websites & content that move people.", desc:"Creative agency with work, services and contact.", pal:P.agency, font:F.syne, layout:"center", art:"sparkle",
  items:[["Brand Identity","Logo to guidelines","From $4k"],["Website Design","Design + build","From $6k"],["Social Content","Monthly","From $1.5k"]] }),

/* ---------- EDUCATION ---------- */
T({ id:"tutor-bright", cat:"edu", sub:"Tutor", name:"BrightPath Tutoring", tagline:"Confidence in maths, English & science.", desc:"Tutoring with subjects, packages and booking.", pal:P.tutor, font:F.poppins, round:"round", art:"book",
  items:[["1:1 Tutoring","60 min","$70"],["Small Group","Max 4 students","$40"],["Exam Prep","6-week course","$380"]] }),
T({ id:"school-oak", cat:"edu", sub:"School & Academy", name:"Oakridge Academy", tagline:"Where curious minds grow.", desc:"School site with programs, events and enrolments.", pal:P.school, font:F.baskerville, layout:"full", art:"book",
  items:[["Early Years","Ages 3–5","Enrol"],["Primary","Years 1–6","Enrol"],["After-school Clubs","Coding, art, music","From $15"]] }),
T({ id:"course-skill", cat:"edu", sub:"Online Course", name:"SkillForge", tagline:"Learn a new skill in 30 days.", desc:"Course sales page with curriculum and checkout.", pal:P.course, font:F.outfit, layout:"center", round:"round", art:"play",
  items:[["Starter","Core lessons","$49"],["Pro","Lessons + projects","$129"],["Mentor","Pro + 1:1 calls","$299"]] }),
T({ id:"drive-go", cat:"edu", sub:"Driving School", name:"GreenLight Driving", tagline:"Pass your test with confidence.", desc:"Driving school with lesson packs and booking.", pal:P.drive, font:F.poppins, art:"car",
  items:[["Single Lesson","60 min","$75"],["5-Lesson Pack","Save $25","$350"],["Test Package","Lesson + car hire","$190"]] }),

/* ---------- EVENTS ---------- */
T({ id:"wed-ever", cat:"events", sub:"Wedding Planner", name:"Ever After Events", tagline:"Weddings planned beautifully, stress-free.", desc:"Wedding planner with packages, gallery and enquiry.", pal:P.wedding, font:F.cormorant, layout:"editorial", art:"ring",
  items:[["Day Coordination","On the day","$1,800"],["Partial Planning","From 3 months out","$4,500"],["Full Planning","Start to finish","$8,900"]] }),
T({ id:"venue-hall", cat:"events", sub:"Venue", name:"The Glasshouse", tagline:"A light-filled venue for your big day.", desc:"Event venue with spaces, capacity and tours.", pal:P.venue, font:F.playfair, layout:"full", art:"glass",
  items:[["Ceremony","Up to 150 guests","From $3,000"],["Reception","Up to 220 guests","From $9,000"],["Corporate","Day hire","From $2,500"]] }),
T({ id:"dj-pulse", cat:"events", sub:"DJ & Entertainment", name:"DJ Nova", tagline:"Your night, your soundtrack.", desc:"Night-mode DJ site with mixes, packages and booking.", pal:P.dj, font:F.syne, layout:"center", round:"round", art:"music",
  items:[["Party Set","4 hours","$900"],["Wedding Package","Ceremony to last dance","$1,800"],["Club Night","Per hour","$250"]] }),

/* ---------- AUTO ---------- */
T({ id:"mech-torque", cat:"auto", sub:"Mechanic", name:"Torque Auto Care", tagline:"Honest servicing. Done today.", desc:"Mechanic with service prices and online booking.", pal:P.mech, font:F.grotesk, art:"wrench",
  items:[["Logbook Service","Keeps warranty","From $249"],["Brakes","Pads & rotors","From $320"],["Tyres","Fitted & balanced","From $120"]] }),
T({ id:"detail-gloss", cat:"auto", sub:"Car Detailing", name:"Mirror Detailing", tagline:"Showroom shine, at your door.", desc:"Dark, glossy detailing site with packages and booking.", pal:P.detail, font:F.bebas, layout:"full", round:"sharp", art:"car",
  items:[["Express Wash","45 min","$79"],["Full Detail","Inside & out","$289"],["Ceramic Coating","5-year protection","$990"]] }),
T({ id:"dealer-drive", cat:"auto", sub:"Car Dealer", name:"Coastline Motors", tagline:"Quality used cars you can trust.", desc:"Car yard with stock listings and finance enquiry.", pal:P.dealer, font:F.outfit, art:"car",
  items:[["2021 Toyota RAV4","42,000 km","$38,990"],["2020 Mazda CX-5","51,000 km","$31,500"],["2022 Tesla Model 3","28,000 km","$44,900"]] }),

/* ---------- PETS ---------- */
T({ id:"vet-paws", cat:"pets", sub:"Vet", name:"Paws & Claws Vet", tagline:"Caring for pets like family.", desc:"Vet clinic with services, team and booking.", pal:P.vet, font:F.poppins, round:"round", art:"paw",
  items:[["Consultation","Dogs & cats","$85"],["Vaccinations","Annual","$110"],["Desexing","Day surgery","From $290"]] }),
T({ id:"groom-fluff", cat:"pets", sub:"Pet Grooming", name:"Fluff & Puff", tagline:"Happy dogs, fresh cuts.", desc:"Fun pet grooming site with prices and booking.", pal:P.groom, font:F.outfit, layout:"center", round:"round", art:"paw",
  items:[["Small Dog Groom","Wash, cut, nails","$70"],["Large Dog Groom","Wash, cut, nails","$110"],["Bath & Brush","Quick freshen up","$45"]] }),

/* ---------- APPS ---------- */
T({ id:"app-habit", cat:"apps", sub:"Mobile App", name:"Habitly", tagline:"Build habits that stick, one day at a time.", desc:"App landing page with features, screens and downloads.", pal:P.app, font:F.outfit, layout:"split", round:"round", kind:"apps", art:"phone",
  items:[["Free","Core habits & streaks","$0"],["Plus","Unlimited + insights","$4.99/mo"],["Family","Up to 5 people","$8.99/mo"]] }),
T({ id:"app-book", cat:"apps", sub:"Booking App", name:"Slotty", tagline:"Bookings, reminders and payments in one app.", desc:"Booking app for salons, clinics and studios.", pal:P.bookapp, font:F.poppins, layout:"center", round:"round", kind:"apps", art:"phone",
  items:[["Solo","1 staff member","$19/mo"],["Team","Up to 10 staff","$49/mo"],["Business","Unlimited","$99/mo"]] }),
T({ id:"app-deliver", cat:"apps", sub:"Delivery App", name:"Dashly", tagline:"Local food & groceries in 30 minutes.", desc:"Delivery app with ordering flow and driver sign-up.", pal:P.delivery, font:F.grotesk, kind:"apps", art:"phone",
  items:[["Customers","Order in 3 taps","Free"],["Restaurants","Get more orders","15% fee"],["Drivers","Flexible hours","Earn"]] }),

/* ---------- SOFTWARE ---------- */
T({ id:"saas-metric", cat:"software", sub:"SaaS Dashboard", name:"Metricly", tagline:"All your business numbers in one dashboard.", desc:"SaaS site with live dashboard preview and plans.", pal:P.saas, font:F.grotesk, kind:"software", art:"chart",
  items:[["Starter","1 workspace","$29/mo"],["Growth","5 workspaces","$79/mo"],["Scale","Unlimited + SSO","$199/mo"]] }),
T({ id:"crm-orbit", cat:"software", sub:"CRM", name:"Orbit CRM", tagline:"Never lose track of a customer again.", desc:"CRM product site with pipeline view and pricing.", pal:P.crm, font:F.outfit, layout:"center", kind:"software", art:"chart",
  items:[["Basic","2 users","$15/user"],["Pro","Automations","$35/user"],["Enterprise","Custom","Talk to us"]] }),
T({ id:"inv-stock", cat:"software", sub:"Inventory System", name:"Stockroom", tagline:"Know exactly what's on your shelves.", desc:"Inventory software for shops and warehouses.", pal:P.inv, font:F.dm, kind:"software", art:"chart",
  items:[["Shop","1 location","$39/mo"],["Multi-store","Up to 5","$99/mo"],["Warehouse","Barcode + API","$249/mo"]] })
];
