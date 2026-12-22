/* ------------------------------------------------------------------
   RISHAM.IN — CATALOGUE
   Saare product types (categories) aur suits yahin se aate hain.

   NAYA SUIT JODNA:
   1. Photo ko assets/images/<category>/ folder mein daalein.
   2. Neeche "products" list mein ek naya block copy-paste karke badlein.
   3. Photo mein model ka chehra upar ki taraf ho to best dikhta hai.
      Agar card mein chehra kat raha ho to sabse neeche "focus" mein
      us photo ke liye "x% y%" likh dein (0% = upar, 100% = neeche).
------------------------------------------------------------------- */
window.CATALOG = {

  /* ---------- PRODUCT TYPES ---------- */
  categories: [
    {
      id: "punjabi",
      name: "Punjabi Suits",
      short: "Punjabi",
      origin: "Punjab",
      tagline: "Patiala pleats, dupattas full of colour",
      desc: "The heart of Punjab — voluminous Patiala salwars, crisp kameez and dupattas that carry a whole mela of colour.",
      cover: "punjabi/heer-1.jpg",
      tile: "punjabi/laali-2.jpg"
    },
    {
      id: "pakistani",
      name: "Pakistani Suits",
      short: "Pakistani",
      origin: "Lahore · Karachi",
      tagline: "Long kameez, sweeping dupattas",
      desc: "Straight-cut long kameez, slim trousers and dupattas that sweep the floor — the quiet elegance of lawn, chiffon and velvet.",
      cover: "pakistani/noor-2.jpg",
      tile: "pakistani/neelam-1.jpg"
    },
    {
      id: "lucknowi",
      name: "Lucknowi Chikankari",
      short: "Lucknowi",
      origin: "Lucknow",
      tagline: "Shadow-work embroidery, soft as mulmul",
      desc: "Delicate chikankari from the lanes of Lucknow — fine thread embroidery on breathable georgette, mulmul and cotton.",
      cover: "lucknowi/chandni-2.jpg",
      tile: "lucknowi/zeenat-2.jpg"
    },
    {
      id: "sharara",
      name: "Sharara & Gharara",
      short: "Sharara",
      origin: "Awadh · Hyderabad",
      tagline: "Flared, festive, made to twirl",
      desc: "Nawabi flares for sangeet, mehndi and Eid — short kurtis paired with sweeping shararas and ghararas.",
      cover: "sharara/rani-2.jpg",
      tile: "sharara/hariyali-1.jpg"
    },
    {
      id: "anarkali",
      name: "Anarkali Suits",
      short: "Anarkali",
      origin: "Mughal courts",
      tagline: "Floor-sweeping kalis, a royal flare",
      desc: "Named after a legend of the Mughal court — a fitted bodice, flowing kalis and a flare that turns every entrance into an occasion.",
      cover: "anarkali/shahi-1.jpg",
      tile: "anarkali/marjaan-1.jpg"
    },
    {
      id: "jaipuri",
      name: "Jaipuri Cotton Prints",
      short: "Jaipuri",
      origin: "Jaipur · Sanganer",
      tagline: "Hand-block prints, everyday ease",
      desc: "Block prints from Jaipur and Sanganer on soft, breathable cotton — easy suits for every single day.",
      cover: "jaipuri/bagicha-1.jpg",
      tile: "jaipuri/slate-1.jpg"
    }
  ],

  /* ---------- SUITS ---------- */
  products: [

    /* ===== PUNJABI ===== */
    {
      id: "sarson-patiala", code: "PJ-01", cat: "punjabi",
      name: "Sarson Patiala Suit",
      price: 2199, mrp: 2799, badge: "Bestseller",
      colour: "Mustard yellow",
      fabric: "Cotton silk",
      work: "Solid kameez with a printed dupatta",
      includes: "Kameez, Patiala salwar & dupatta",
      desc: "The colour of mustard fields in bloom. A clean-cut kameez over a full Patiala salwar, finished with a dupatta that loves the wind.",
      images: ["punjabi/sarson-1.jpg"]
    },
    {
      id: "reshmi-patiala", code: "PJ-02", cat: "punjabi",
      name: "Reshmi Patiala Suit",
      price: 2899, mrp: 3499,
      colour: "Dove grey",
      fabric: "Chanderi silk blend",
      work: "Tone-on-tone thread embroidery",
      includes: "Kameez, Patiala salwar & dupatta",
      desc: "Soft dove grey with a gentle sheen. Understated embroidery and generous pleats make this one a forever piece.",
      images: ["punjabi/reshmi-1.jpg"]
    },
    {
      id: "laali-cotton", code: "PJ-03", cat: "punjabi",
      name: "Laali Cotton Suit",
      price: 1699, mrp: 2099,
      colour: "Sindoori red",
      fabric: "Pure cotton",
      work: "Embroidered yoke, floral printed dupatta",
      includes: "Kameez, salwar & printed dupatta",
      desc: "An everyday red that never feels everyday. Breathable cotton, a neatly embroidered yoke and a floral dupatta to finish.",
      images: ["punjabi/laali-1.jpg", "punjabi/laali-2.jpg", "punjabi/laali-3.jpg"]
    },
    {
      id: "gulabo-gota", code: "PJ-04", cat: "punjabi",
      name: "Gulabo Gota Suit",
      price: 2499, mrp: 2999, badge: "New",
      colour: "Rose pink",
      fabric: "Cotton silk",
      work: "Gota patti borders",
      includes: "Kameez, salwar & dupatta",
      desc: "Rose pink trimmed with gota that catches the light. Made for family functions, festivals and long afternoons outdoors.",
      images: ["punjabi/gulabo-1.jpg", "punjabi/gulabo-2.jpg"]
    },
    {
      id: "heer-patiala", code: "PJ-05", cat: "punjabi",
      name: "Heer Printed Patiala Suit",
      price: 2399, mrp: 2999,
      colour: "Teal floral",
      fabric: "Pure cotton",
      work: "Floral print with an embroidered neckline",
      includes: "Kameez, Patiala salwar & printed dupatta",
      desc: "A garden of florals on deep teal, with a Patiala salwar that moves the way a Punjabi suit should.",
      images: ["punjabi/heer-1.jpg"]
    },

    /* ===== PAKISTANI ===== */
    {
      id: "gulnaar-lawn", code: "PK-01", cat: "pakistani",
      name: "Gulnaar Lawn Suit",
      price: 2799, mrp: 3499, badge: "Bestseller",
      colour: "Magenta with pista green",
      fabric: "Lawn cotton",
      work: "Embroidered front panel and daaman",
      includes: "Long kameez, trousers & embroidered dupatta",
      desc: "Vivid magenta softened by a pista dupatta. Embroidery runs down the front panel and settles into a rich border at the hem.",
      images: ["pakistani/gulnaar-1.jpg", "pakistani/gulnaar-2.jpg"]
    },
    {
      id: "neelam-embroidered", code: "PK-02", cat: "pakistani",
      name: "Neelam Embroidered Suit",
      price: 3199, mrp: 3999,
      colour: "Sapphire blue with beige",
      fabric: "Cotton satin",
      work: "White thread embroidery, woven shawl",
      includes: "Long kameez, trousers & shawl dupatta",
      desc: "Deep sapphire with crisp white embroidery and a beige shawl dupatta — polished enough for dinner, easy enough for all day.",
      images: ["pakistani/neelam-1.jpg"]
    },
    {
      id: "surkh-chiffon", code: "PK-03", cat: "pakistani",
      name: "Surkh Chiffon Suit",
      price: 3499, mrp: 4299, badge: "Festive",
      colour: "Deep red",
      fabric: "Chiffon",
      work: "All-over embroidery with lace finish",
      includes: "Long kameez, trousers & chiffon dupatta",
      desc: "Rich red chiffon, embroidered from shoulder to hem. A festive favourite that photographs beautifully.",
      images: ["pakistani/surkh-1.jpg"]
    },
    {
      id: "siyah-velvet", code: "PK-04", cat: "pakistani",
      name: "Siyah Velvet Suit",
      price: 4499, mrp: 5499, badge: "Winter",
      colour: "Black",
      fabric: "Velvet with a net dupatta",
      work: "Silver zari and thread embroidery",
      includes: "Velvet kameez, trousers & net dupatta",
      desc: "Black velvet lit with silver embroidery. Warm, weighty and made for winter weddings.",
      images: ["pakistani/siyah-1.jpg"]
    },
    {
      id: "noor-lawn", code: "PK-05", cat: "pakistani",
      name: "Noor Embroidered Lawn Suit",
      price: 2899, mrp: 3499,
      colour: "Beige with rani pink",
      fabric: "Lawn cotton",
      work: "Pink resham embroidery",
      includes: "Long kameez, trousers & dupatta",
      desc: "Warm beige with rani-pink embroidery and a matching dupatta — a soft, graceful suit that goes everywhere.",
      images: ["pakistani/noor-1.jpg", "pakistani/noor-2.jpg"]
    },
    {
      id: "zard-organza", code: "PK-06", cat: "pakistani",
      name: "Zard Organza Dupatta Suit",
      price: 2999, mrp: 3699,
      colour: "Mustard with ivory",
      fabric: "Cotton silk with an organza dupatta",
      work: "Gold lace, striped organza dupatta",
      includes: "Kameez, trousers & organza dupatta",
      desc: "Mustard meets ivory. The striped organza dupatta with its scalloped gold edge does all the talking.",
      images: ["pakistani/zard-1.jpg"]
    },
    {
      id: "aaru-chiffon", code: "PK-07", cat: "pakistani",
      name: "Aaru Chiffon Suit",
      price: 3299, mrp: 3999,
      colour: "Peach",
      fabric: "Chiffon",
      work: "Self embroidery with an embellished hem",
      includes: "Long kameez, trousers & chiffon dupatta",
      desc: "Barely-there peach with tone-on-tone embroidery. Light, floaty and lovely for day functions.",
      images: ["pakistani/aaru-1.jpg"]
    },

    /* ===== LUCKNOWI ===== */
    {
      id: "zeenat-chikankari", code: "LK-01", cat: "lucknowi",
      name: "Zeenat Chikankari Kurta Set",
      price: 2499, mrp: 3199, badge: "Bestseller",
      colour: "Maroon",
      fabric: "Georgette",
      work: "White chikankari embroidery",
      includes: "Kurta & matching bottom",
      desc: "Deep maroon georgette covered in white chikankari. Sheer sleeves, a generous cut and embroidery you will want to look at up close.",
      images: ["lucknowi/zeenat-1.jpg", "lucknowi/zeenat-2.jpg", "lucknowi/zeenat-3.jpg"]
    },
    {
      id: "chandni-chikankari", code: "LK-02", cat: "lucknowi",
      name: "Chandni Chikankari Suit",
      price: 2299, mrp: 2899,
      colour: "Ivory with mint",
      fabric: "Cotton mulmul",
      work: "All-over chikankari jaal",
      includes: "Kurta, sharara-style bottom & mint dupatta",
      desc: "Moonlight ivory with an all-over jaal and a whisper of mint. Cool, light and effortless in the heat.",
      images: ["lucknowi/chandni-1.jpg", "lucknowi/chandni-2.jpg"]
    },
    {
      id: "aasmani-chikankari", code: "LK-03", cat: "lucknowi",
      name: "Aasmani Chikankari Suit",
      price: 3199, mrp: 3899, badge: "New",
      colour: "Sky blue",
      fabric: "Georgette",
      work: "White thread embroidery",
      includes: "Kurta, trousers & dupatta",
      desc: "Sky blue with white embroidery — the classic Lucknowi pairing, cut straight and finished with a sheer dupatta.",
      images: ["lucknowi/aasmani-1.jpg"]
    },
    {
      id: "kesar-chikankari", code: "LK-04", cat: "lucknowi",
      name: "Kesar Chikankari Suit",
      price: 3199, mrp: 3899,
      colour: "Soft yellow",
      fabric: "Organza",
      work: "Tone-on-tone embroidery, embroidered hem",
      includes: "Kurta, trousers & dupatta",
      desc: "A soft saffron yellow that glows in daylight. Perfect for haldi mornings and summer lunches.",
      images: ["lucknowi/kesar-1.jpg"]
    },
    {
      id: "pista-chikankari", code: "LK-05", cat: "lucknowi",
      name: "Pista Chikankari Suit",
      price: 3499, mrp: 4299,
      colour: "Pista green",
      fabric: "Chiffon",
      work: "Self embroidery with scalloped sleeves",
      includes: "Kurta, trousers & embroidered dupatta",
      desc: "Cool pista green with delicate self embroidery and a dupatta light enough to drape any way you like.",
      images: ["lucknowi/pista-1.jpg"]
    },

    /* ===== SHARARA & GHARARA ===== */
    {
      id: "rani-sharara", code: "SH-01", cat: "sharara",
      name: "Rani Sharara Set",
      price: 3999, mrp: 4999, badge: "Bestseller",
      colour: "Rani pink",
      fabric: "Georgette with an organza dupatta",
      work: "Zari border, hand-painted floral dupatta",
      includes: "Kurti, sharara & organza dupatta",
      desc: "Unapologetic rani pink. A heavy zari border on the kurti, a full sharara and a dupatta painted with roses.",
      images: ["sharara/rani-1.jpg", "sharara/rani-2.jpg", "sharara/rani-3.jpg"]
    },
    {
      id: "hariyali-sharara", code: "SH-02", cat: "sharara",
      name: "Hariyali Sharara Set",
      price: 3499, mrp: 4299,
      colour: "Emerald green",
      fabric: "Cotton silk",
      work: "Multicolour embroidered kurti",
      includes: "Embroidered kurti, sharara & dupatta",
      desc: "Emerald green with a kurti embroidered in every festive colour. Made for mehndi nights and teeyan.",
      images: ["sharara/hariyali-1.jpg", "sharara/hariyali-2.jpg"]
    },
    {
      id: "haldi-sharara", code: "SH-03", cat: "sharara",
      name: "Haldi Sharara Set",
      price: 2799, mrp: 3499, badge: "New",
      colour: "Haldi yellow",
      fabric: "Georgette",
      work: "Sequin butis with gota lace",
      includes: "Kurti, sharara & dupatta",
      desc: "Sunshine yellow scattered with tiny sequins. Light on the shoulders, big on joy.",
      images: ["sharara/haldi-1.jpg"]
    },
    {
      id: "jamuni-sharara", code: "SH-04", cat: "sharara",
      name: "Jamuni Sharara Suit",
      price: 3299, mrp: 3999,
      colour: "Lilac",
      fabric: "Lawn cotton",
      work: "Embroidered panel, flared pants",
      includes: "Kameez, flared sharara pants & shawl dupatta",
      desc: "Soft lilac with embroidered panels and flared pants — a gentler, everyday take on the sharara.",
      images: ["sharara/jamuni-1.jpg", "sharara/jamuni-2.jpg"]
    },
    {
      id: "pudina-sharara", code: "SH-05", cat: "sharara",
      name: "Pudina Sharara Set",
      price: 3699, mrp: 4499,
      colour: "Mint",
      fabric: "Georgette",
      work: "All-over thread embroidery",
      includes: "Sleeveless kurta, tiered sharara & dupatta",
      desc: "Fresh mint from head to toe. A sleeveless embroidered kurta over a tiered sharara that swishes with every step.",
      images: ["sharara/pudina-1.jpg"]
    },

    /* ===== ANARKALI ===== */
    {
      id: "marjaan-anarkali", code: "AN-01", cat: "anarkali",
      name: "Marjaan Anarkali",
      price: 3499, mrp: 4299, badge: "Bestseller",
      colour: "Coral pink",
      fabric: "Cotton silk",
      work: "Embroidered yoke and waistband",
      includes: "Anarkali & dupatta",
      desc: "Coral pink with a hand-finished yoke and a flare that opens like a flower when you turn.",
      images: ["anarkali/marjaan-1.jpg"]
    },
    {
      id: "panna-anarkali", code: "AN-02", cat: "anarkali",
      name: "Panna Brocade Anarkali",
      price: 5499, mrp: 6999, badge: "Festive",
      colour: "Emerald green & gold",
      fabric: "Banarasi brocade",
      work: "Woven zari motifs",
      includes: "Anarkali & dupatta",
      desc: "Emerald and gold brocade, woven with motifs from collar to hem. A statement piece for weddings and big festive nights.",
      images: ["anarkali/panna-1.jpg"]
    },
    {
      id: "bagh-anarkali", code: "AN-03", cat: "anarkali",
      name: "Bagh Printed Anarkali",
      price: 2699, mrp: 3299,
      colour: "Cream with pink florals",
      fabric: "Pure cotton",
      work: "Floral print with a contrast border",
      includes: "Anarkali & dupatta",
      desc: "A whole garden on soft cream cotton. Wide, airy and as comfortable as it is pretty.",
      images: ["anarkali/bagh-1.jpg"]
    },
    {
      id: "mehfil-anarkali", code: "AN-04", cat: "anarkali",
      name: "Mehfil Jacket Anarkali",
      price: 5999, mrp: 7499,
      colour: "Mauve grey",
      fabric: "Silk blend",
      work: "Zari and resham embroidery",
      includes: "Jacket-style anarkali, lehenga skirt & dupatta",
      desc: "A long embroidered jacket over a flared skirt in smoky mauve. Dressed up, grown up and impossible to ignore.",
      images: ["anarkali/mehfil-1.jpg"]
    },
    {
      id: "mehndi-anarkali", code: "AN-05", cat: "anarkali",
      name: "Mehndi Silk Anarkali",
      price: 3999, mrp: 4999,
      colour: "Mehndi green",
      fabric: "Silk blend",
      work: "Embroidered bodice",
      includes: "Anarkali & dupatta",
      desc: "Mehndi green silk with a richly worked bodice and metres of flare below.",
      images: ["anarkali/mehndi-1.jpg"]
    },
    {
      id: "safed-anarkali", code: "AN-06", cat: "anarkali",
      name: "Safed Anarkali with Leheriya Dupatta",
      price: 2999, mrp: 3699, badge: "New",
      colour: "White with rani pink",
      fabric: "Cotton",
      work: "Leheriya dupatta with gota edging",
      includes: "Anarkali, churidar & leheriya dupatta",
      desc: "Pure white, lifted by a rani-pink leheriya dupatta. Simple, striking and summer-perfect.",
      images: ["anarkali/safed-1.jpg"]
    },
    {
      id: "shahi-anarkali", code: "AN-07", cat: "anarkali",
      name: "Shahi Velvet Anarkali",
      price: 5499, mrp: 6799, badge: "Winter",
      colour: "Royal blue",
      fabric: "Velvet",
      work: "Silver zardozi embroidery",
      includes: "Anarkali & dupatta",
      desc: "Royal blue velvet with silver zardozi on the yoke, cuffs and hem. Winter wedding royalty.",
      images: ["anarkali/shahi-1.jpg"]
    },

    /* ===== JAIPURI ===== */
    {
      id: "neel-bagru", code: "JP-01", cat: "jaipuri",
      name: "Neel Bagru Suit",
      price: 1799, mrp: 2299, badge: "Bestseller",
      colour: "Indigo blue",
      fabric: "Pure cotton",
      work: "Block print with a printed dupatta",
      includes: "Kurta, palazzo & printed dupatta",
      desc: "Indigo block print with a contrast yoke and a soft printed dupatta. The suit you will reach for every week.",
      images: ["jaipuri/neel-1.jpg", "jaipuri/neel-2.jpg", "jaipuri/neel-3.jpg"]
    },
    {
      id: "phool-coord", code: "JP-02", cat: "jaipuri",
      name: "Phool Co-ord Set",
      price: 1899, mrp: 2399, badge: "New",
      colour: "Coral pink",
      fabric: "Cotton",
      work: "White floral print",
      includes: "Short kurta & matching pants",
      sizes: ["S", "M", "L", "XL", "XXL"],
      desc: "A breezy coral co-ord with oversized white florals. Throw it on, add jhumkas, done.",
      images: ["jaipuri/phool-1.jpg"]
    },
    {
      id: "slate-floral", code: "JP-03", cat: "jaipuri",
      name: "Slate Floral Kurta Set",
      price: 1599, mrp: 1999,
      colour: "Slate grey",
      fabric: "Cotton",
      work: "All-over floral print with lace detail",
      includes: "Kurta & pants",
      desc: "Cool slate grey with a fine floral print and lace-trimmed sleeves. Smart enough for work, soft enough for home.",
      images: ["jaipuri/slate-1.jpg"]
    },
    {
      id: "gudiya-cotton", code: "JP-04", cat: "jaipuri",
      name: "Gudiya Cotton Suit",
      price: 1499, mrp: 1899,
      colour: "Baby pink",
      fabric: "Pure cotton",
      work: "White block print",
      includes: "Kurta, pants & dupatta",
      desc: "Baby pink with a delicate white print. Light, sweet and made for long summer days.",
      images: ["jaipuri/gudiya-1.jpg"]
    },
    {
      id: "bagicha-angrakha", code: "JP-05", cat: "jaipuri",
      name: "Bagicha Angrakha Set",
      price: 2299, mrp: 2899,
      colour: "Bottle green",
      fabric: "Pure cotton with a kota doria dupatta",
      work: "Block print, angrakha tie-up with tassels",
      includes: "Angrakha kurta, printed palazzo & dupatta",
      desc: "A wrap-style angrakha in bottle-green block print, tied with red tassels and paired with matching palazzos.",
      images: ["jaipuri/bagicha-1.jpg"]
    }
  ],

  /* ---------- PHOTO FOCUS (optional) ----------
     Card mein photo ka kaunsa hissa dikhe: "x% y%".
     y: 0% = photo ka upar wala hissa, 100% = neeche wala.
     Jis photo ka naam yahan nahi hai, uske liye "50% 10%" maana jaata hai. */
  focus: {
    "punjabi/heer-1.jpg": "50% 0%",
    "punjabi/sarson-1.jpg": "60% 40%",
    "punjabi/reshmi-1.jpg": "50% 100%",
    "punjabi/laali-1.jpg": "50% 20%",
    "punjabi/laali-2.jpg": "50% 40%",
    "punjabi/laali-3.jpg": "50% 40%",
    "punjabi/gulabo-1.jpg": "65% 40%",
    "punjabi/gulabo-2.jpg": "50% 100%",

    "pakistani/noor-1.jpg": "50% 0%",
    "pakistani/noor-2.jpg": "45% 20%",
    "pakistani/gulnaar-1.jpg": "57% 20%",
    "pakistani/gulnaar-2.jpg": "45% 0%",
    "pakistani/neelam-1.jpg": "45% 0%",
    "pakistani/surkh-1.jpg": "50% 0%",
    "pakistani/siyah-1.jpg": "42% 20%",
    "pakistani/zard-1.jpg": "37% 0%",
    "pakistani/aaru-1.jpg": "45% 0%",

    "lucknowi/chandni-1.jpg": "35% 0%",
    "lucknowi/chandni-2.jpg": "45% 0%",
    "lucknowi/zeenat-1.jpg": "62% 30%",
    "lucknowi/zeenat-2.jpg": "45% 20%",
    "lucknowi/zeenat-3.jpg": "62% 30%",
    "lucknowi/aasmani-1.jpg": "45% 20%",
    "lucknowi/kesar-1.jpg": "48% 10%",
    "lucknowi/pista-1.jpg": "58% 20%",

    "sharara/rani-1.jpg": "42% 0%",
    "sharara/rani-2.jpg": "45% 20%",
    "sharara/rani-3.jpg": "42% 20%",
    "sharara/hariyali-1.jpg": "45% 10%",
    "sharara/hariyali-2.jpg": "50% 60%",
    "sharara/haldi-1.jpg": "50% 38%",
    "sharara/jamuni-1.jpg": "47% 10%",
    "sharara/jamuni-2.jpg": "50% 50%",
    "sharara/pudina-1.jpg": "48% 0%",

    "anarkali/shahi-1.jpg": "50% 0%",
    "anarkali/marjaan-1.jpg": "48% 0%",
    "anarkali/panna-1.jpg": "45% 0%",
    "anarkali/bagh-1.jpg": "50% 0%",
    "anarkali/mehfil-1.jpg": "35% 0%",
    "anarkali/mehndi-1.jpg": "50% 0%",
    "anarkali/safed-1.jpg": "50% 10%",

    "jaipuri/bagicha-1.jpg": "50% 0%",
    "jaipuri/neel-1.jpg": "42% 40%",
    "jaipuri/neel-2.jpg": "45% 40%",
    "jaipuri/neel-3.jpg": "40% 100%",
    "jaipuri/phool-1.jpg": "45% 0%",
    "jaipuri/slate-1.jpg": "60% 0%",
    "jaipuri/gudiya-1.jpg": "35% 70%"
  }
};
