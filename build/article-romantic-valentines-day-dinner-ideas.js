// Body content for "19 Romantic Valentine's Day Dinner Ideas to Cook at Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "romantic-valentines-day-dinner-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "romantic-valentines-day-dinner-ideas-products";

const PHOTOS = {
 "vdinner-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/897905244478676671/",
  "label": "Sear Filet Medallions with Roasted Tomatoes",
  "alt": "Plate with a seared steak medallion, asparagus, and roasted tomatoes on a candlelit table"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/897905244478676671/",
  "label": "Sear Filet Medallions with Roasted Tomatoes",
  "alt": "Plate with a seared steak medallion, asparagus, and roasted tomatoes on a candlelit table"
 },
 "vdinner-02": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908072811/",
  "label": "Pan-Sear Steak with Roasted Potatoes",
  "alt": "Marble table with a plate of steak, roasted potatoes, and asparagus, beside red velvet napkins and candles"
 },
 "vdinner-03": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/368661919518633728/",
  "label": "Grill Steak with a Strawberry Arugula Salad",
  "alt": "Plate of grilled steak with a salad of arugula, strawberries, and roasted vegetables beside a glass of red wine"
 },
 "vdinner-04": {
  "w": 768,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/294774738130258253/",
  "label": "Slice Steak with Cherry Red Wine Sauce",
  "alt": "Sliced medium-rare steak on a plate with a dark cherry and red wine sauce and a sprig of rosemary"
 },
 "vdinner-05": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/634655772538615656/",
  "label": "Top Mushroom Ravioli with Steak",
  "alt": "Dark plate of mushroom ravioli in a creamy sauce topped with sliced steak and Parmesan"
 },
 "vdinner-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/897905244478457346/",
  "label": "Make Creamy Garlic Chicken",
  "alt": "Plate of chicken breast in a creamy garlic sauce with mashed potatoes, asparagus, and roasted tomatoes"
 },
 "vdinner-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/208010077668968866/",
  "label": "Serve Herb Chicken over Parmesan Risotto",
  "alt": "Plates of golden herb chicken on a bed of creamy risotto with a glass of white wine and candles"
 },
 "vdinner-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/336925615894538778/",
  "label": "Bake Chicken Parmesan over Spaghetti",
  "alt": "Plate of breaded chicken topped with marinara and melted mozzarella beside spaghetti, with wine and a candle"
 },
 "vdinner-09": {
  "w": 960,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/208643395233524535/",
  "label": "Skillet a Lemon Caper Chicken Piccata",
  "alt": "Skillet of chicken cutlets in a lemon and caper butter sauce with lemon slices and sun-dried tomatoes"
 },
 "vdinner-10": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/206743439140201458/",
  "label": "Pour Mushroom Marsala over Chicken",
  "alt": "Plate of chicken in a mushroom Marsala sauce with mashed potatoes and asparagus"
 },
 "vdinner-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/206743439140103744/",
  "label": "Crust Salmon with Herbs",
  "alt": "Salmon fillet with herb crust on a bed of quinoa with asparagus and a lemon wedge, with candles behind"
 },
 "vdinner-12": {
  "w": 1133,
  "h": 1719,
  "pin": "https://www.pinterest.com/pin/938648747344128929/",
  "label": "Sear Salmon on Creamed Spinach",
  "alt": "Seared salmon fillet on creamed spinach with mushrooms and a white wine cream sauce"
 },
 "vdinner-13": {
  "w": 736,
  "h": 890,
  "pin": "https://www.pinterest.com/pin/22869910605168656/",
  "label": "Toss Garlic Butter Shrimp with Fettuccine",
  "alt": "Plate of seared garlic butter shrimp beside fettuccine with Parmesan and parsley"
 },
 "vdinner-14": {
  "w": 704,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/300544975157006204/",
  "label": "Pair Creamy Shrimp Pasta with Steak",
  "alt": "Table with a bowl of creamy shrimp pasta, a seared steak with potatoes, and small desserts, with flowers and candles"
 },
 "vdinner-15": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/224687468906216798/",
  "label": "Eat Creamy Pasta by the Couch",
  "alt": "Cozy living room table with two plates of creamy pasta, candles, a vase of red roses, and a string of lights"
 },
 "vdinner-16": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/339318153205029866/",
  "label": "Stir a Mushroom Risotto",
  "alt": "Black bowl of creamy mushroom risotto with thyme beside a glass of white wine"
 },
 "vdinner-17": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/906349493767452223/",
  "label": "Simmer Penne in Spicy Tomato Sauce",
  "alt": "Black bowl of penne in tomato sauce with basil next to a glass of red wine and a candle"
 },
 "vdinner-18": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/489344315783910673/",
  "label": "Shape Heart-Shaped Ravioli with Sage",
  "alt": "Black plate of heart-shaped ravioli with sage leaves in butter beside a candle and a napkin"
 },
 "vdinner-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/678495500160776496/",
  "label": "Bake Pasta with Garlic Bread",
  "alt": "White baking dish of baked pasta with melted cheese, a side of garlic bread, a salad, and a glass of red wine"
 }
};

const PRODUCTS = {
 "vdinner-01": [
  {
   "asin": "B00006JSUA",
   "title": "Lodge Pre-Seasoned Cast Iron Skillet, PFAS-Free, 10.25 Inches",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FBHCWGKT",
   "title": "Dan-O’s Outlaw Butter Steak Seasoning",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-02": [
  {
   "asin": "B0GVM8N2CK",
   "title": "Meat Thermometer Digital, 1-2 Sec Instant Read, Stocking Stuffers for Men",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DZK4RR7G",
   "title": "McCormick Grill Mates Montreal Steak Seasoning, 28 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-03": [
  {
   "asin": "B0B3NFTX9K",
   "title": "Colavita Balsamic Balsamic Glaze Pack of 1 (8.5 Fluid Ounce) Plastic Bottle",
   "w": 271,
   "h": 500
  },
  {
   "asin": "B0000CF66W",
   "title": "Lodge Square Cast Iron Grill Pan, PFAS-Free, 10.5 Inches",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-04": [
  {
   "asin": "B08Z5QXBK1",
   "title": "Herbaila Dried Cherries Tart Cherry, 1lb. Montmorency Tart Cherries",
   "w": 346,
   "h": 500
  },
  {
   "asin": "B004NQ70BE",
   "title": "Iberia Red Cooking Wine 25.4 fl. oz., Exclusively for Cooking",
   "w": 124,
   "h": 500
  }
 ],
 "vdinner-05": [
  {
   "asin": "B01NCJC2XR",
   "title": "Rana Meal Giovanni Mushroom Ravioli, 10 Oz",
   "w": 500,
   "h": 458
  },
  {
   "asin": "B0026PSK8G",
   "title": "Belgioioso, Parmesan, Grated, 5 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-06": [
  {
   "asin": "B09QMFY1QC",
   "title": "KITEXPERT Meat Tenderizer Hammer with Comfortable-Grip Handle",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08NWCQLBL",
   "title": "Amazon Grocery, Grated Parmesan Cheese Shaker, 8 Oz",
   "w": 212,
   "h": 500
  }
 ],
 "vdinner-07": [
  {
   "asin": "B00112UBOG",
   "title": "RiceSelect Arborio Rice, Premium Rice for Italian Risotto",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000R2Z2GS",
   "title": "SWANSON S Natural Goodness Lower Sodium Chicken Broth, 32 oz Carton",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-08": [
  {
   "asin": "B0FH4CCH3W",
   "title": "2 PCS Grid Wire Baking Cooling Racks, 10\" x 15\", Silver",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BTQQ3VZ4",
   "title": "Amazon Grocery, Marinara Pasta Sauce, 23 Oz",
   "w": 243,
   "h": 500
  }
 ],
 "vdinner-09": [
  {
   "asin": "B074H61RBF",
   "title": "365 by Whole Foods Market, Organic Nonpareil Capers, 2 Ounce",
   "w": 221,
   "h": 500
  },
  {
   "asin": "B0CK9HJ7S2",
   "title": "Elite Gourmet 24 oz Electric Citrus Juicer, 40W, BPA-Free, Pulp Control",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-10": [
  {
   "asin": "B001SAVL4K",
   "title": "Kedem Gourmet Marsala Cooking Wine, 375ml, Certified Kosher",
   "w": 122,
   "h": 500
  },
  {
   "asin": "B07XW1BZRB",
   "title": "Amazon Grocery, Whole Baby Bella Mushrooms, 8 Oz",
   "w": 500,
   "h": 438
  }
 ],
 "vdinner-11": [
  {
   "asin": "B074H5LYGT",
   "title": "365 by Whole Foods Market, Panko Bread Crumbs, 8 Ounce",
   "w": 258,
   "h": 500
  },
  {
   "asin": "B000RK4BFI",
   "title": "Grey Poupon Mustard, Dijon, 10 oz. Squeeze Bottle",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-12": [
  {
   "asin": "B01E8NH1OW",
   "title": "KSENDALO Fish Spatula for Nonstick Cookware, Egg Flipper Turner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G838GZ6G",
   "title": "Birds Eye Steakhouse Creamed Spinach, Frozen Vegetables, 12 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-13": [
  {
   "asin": "B000RUNRHQ",
   "title": "Barilla Fettuccine Pasta, 16 oz. Box - Non-GMO",
   "w": 500,
   "h": 144
  },
  {
   "asin": "B0DS9FFZD4",
   "title": "McCormick® Grill Mates® Garlic Butter Seasoning, 10.5 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-14": [
  {
   "asin": "B0FH7NNRX2",
   "title": "RAGÚ Classic Alfredo Sauce, Creamy Pasta Sauce, 21.5 Oz (Pack of 6)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07X8TQ8PD",
   "title": "Wine Decanter Built-in Aerator, 750ml Red Wine Decanter Carafe with Aerator",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-15": [
  {
   "asin": "B07NP7HWZ2",
   "title": "Y YHY Pasta Bowls Set of 6",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HHCXJBS4",
   "title": "DUMOS Coffee Tables with Storage, Lifting Top for Living Room",
   "w": 500,
   "h": 484
  }
 ],
 "vdinner-16": [
  {
   "asin": "B0082DF4E4",
   "title": "RiceSelect Organic Arborio Rice, Premium Rice for Italian Risotto",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DT6TJ57S",
   "title": "Gourmanity Dried Porcini Mushrooms for Cooking, Extra Grade, Non-GMO, 3 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vdinner-17": [
  {
   "asin": "B000RUP0JE",
   "title": "Barilla Penne Pasta, Non-GMO Kosher Pasta, 16oz.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FKMXJH42",
   "title": "Crushed Red Pepper Flakes 4 LB Bulk Jar (64 Oz) - All Natural, Pure",
   "w": 354,
   "h": 500
  }
 ],
 "vdinner-18": [
  {
   "asin": "B0D98WG86V",
   "title": "Fante’s Ravioli Maker Stamp With Wooden Handle, Fluted Heart Shape, For Homemade Pasta",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B097F394FH",
   "title": "Amazon Grocery, Organic Sage, 0.5 Oz",
   "w": 218,
   "h": 500
  }
 ],
 "vdinner-19": [
  {
   "asin": "B08R7D4CCM",
   "title": "DOWAN Casserole Dish, 9x13 Ceramic Baking Dish, Large Lasagna Pan Deep for Oven",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B004VPHPWG",
   "title": "Marzetti Company New York Texas Garlic Toast, 11.25 oz (Frozen)",
   "w": 500,
   "h": 292
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Sear Filet Medallions with Roasted Tomatoes",
  "paras": [
   "<p>Filet is the classic Valentine's steak.</p>",
   "<p>A plate holds a seared steak medallion, asparagus and roasted tomatoes on a candlelit table here.</p>",
   "<p>Sear in a hot pan and rest the meat for five minutes.</p>"
  ],
  "key": "vdinner-01"
 },
 {
  "n": 2,
  "title": "Pan-Sear Steak with Roasted Potatoes",
  "paras": [
   "<p><strong>A pan sear gives a steakhouse crust.</strong></p>",
   "<p>A marble table has a plate of steak, roasted potatoes and asparagus beside red velvet napkins here.</p>",
   "<p>Roast potatoes first and sear the steak at the end.</p>"
  ],
  "key": "vdinner-02"
 },
 {
  "n": 3,
  "title": "Grill Steak with a Strawberry Arugula Salad",
  "paras": [
   "<p>Strawberries make a salad feel romantic.</p>",
   "<p>A plate has grilled steak with a salad of arugula, strawberries and roasted vegetables here.</p>",
   "<p>Dress the salad lightly with balsamic.</p>"
  ],
  "key": "vdinner-03"
 },
 {
  "n": 4,
  "title": "Slice Steak with Cherry Red Wine Sauce",
  "paras": [
   "<p>A pan sauce turns steak into a restaurant dish.</p>",
   "<p>Sliced medium-rare steak sits with a dark cherry and red wine sauce and a sprig of rosemary here. Deglaze the pan with wine and reduce with cherries.</p>"
  ],
  "key": "vdinner-04"
 },
 {
  "n": 5,
  "title": "Top Mushroom Ravioli with Steak",
  "paras": [
   "<p>Ravioli and steak is a hearty pairing.</p>",
   "<p>Mushroom ravioli in a creamy sauce is topped with sliced steak and Parmesan here. Use store-bought ravioli and make the sauce yourself.</p>"
  ],
  "key": "vdinner-05"
 },
 {
  "n": 6,
  "title": "Make Creamy Garlic Chicken",
  "paras": [
   "<p><strong>Creamy chicken is comforting and easy.</strong></p>",
   "<p>A plate has chicken in a creamy garlic sauce with mashed potatoes and roasted vegetables here.</p>",
   "<p>Sear the chicken, then simmer it in the sauce.</p>"
  ],
  "key": "vdinner-06"
 },
 {
  "n": 7,
  "title": "Serve Herb Chicken over Parmesan Risotto",
  "paras": [
   "<p>Risotto makes chicken feel special.</p>",
   "<p>Golden herb chicken sits on creamy risotto with a glass of white wine and candles here.</p>",
   "<p>Stir risotto often and add stock a ladle at a time.</p>"
  ],
  "key": "vdinner-07"
 },
 {
  "n": 8,
  "title": "Bake Chicken Parmesan over Spaghetti",
  "paras": [
   "<p>A classic that always works.</p>",
   "<p>Breaded chicken is topped with marinara and mozzarella beside spaghetti here.</p>",
   "<p>Bread the chicken ahead and bake until the cheese bubbles.</p>"
  ],
  "key": "vdinner-08"
 },
 {
  "n": 9,
  "title": "Skillet a Lemon Caper Chicken Piccata",
  "paras": [
   "<p>Piccata is bright and fast.</p>",
   "<p>A skillet of chicken cutlets sits in a lemon and caper butter sauce with lemon slices here.</p>",
   "<p>Pound the chicken thin so it cooks quickly.</p>"
  ],
  "key": "vdinner-09"
 },
 {
  "n": 10,
  "title": "Pour Mushroom Marsala over Chicken",
  "paras": [
   "<p>Marsala is a rich, earthy sauce. A plate has chicken in a mushroom Marsala sauce with mashed potatoes and asparagus here.</p>",
   "<p><strong>Quick tip:</strong> Cook the mushrooms until they are deep brown.</p>"
  ],
  "key": "vdinner-10"
 },
 {
  "n": 11,
  "title": "Crust Salmon with Herbs",
  "paras": [
   "<p>Salmon is quick and impressive.</p>",
   "<p>A salmon fillet with an herb crust sits on quinoa with asparagus and a lemon wedge here.</p>",
   "<p>Bake at high heat for about twelve minutes.</p>"
  ],
  "key": "vdinner-11"
 },
 {
  "n": 12,
  "title": "Sear Salmon on Creamed Spinach",
  "paras": [
   "<p><strong>Creamed spinach adds richness.</strong></p>",
   "<p>A seared salmon fillet sits on creamed spinach with mushrooms and a white wine cream sauce here.</p>",
   "<p>Sear the salmon skin side down first.</p>"
  ],
  "key": "vdinner-12"
 },
 {
  "n": 13,
  "title": "Toss Garlic Butter Shrimp with Fettuccine",
  "paras": [
   "<p>Shrimp cooks in minutes.</p>",
   "<p>A plate has seared garlic butter shrimp beside fettuccine with Parmesan and parsley here.</p>",
   "<p>Cook shrimp for two minutes per side and finish in the sauce.</p>"
  ],
  "key": "vdinner-13"
 },
 {
  "n": 14,
  "title": "Pair Creamy Shrimp Pasta with Steak",
  "paras": [
   "<p>Surf and turf at home.</p>",
   "<p>A table has a bowl of creamy shrimp pasta, a seared steak with potatoes and small desserts here. Cook the steak first and rest it while you make the pasta.</p>"
  ],
  "key": "vdinner-14"
 },
 {
  "n": 15,
  "title": "Eat Creamy Pasta by the Couch",
  "paras": [
   "<p>A couch dinner keeps it casual.</p>",
   "<p>A living room table has two plates of creamy pasta, candles, a vase of red roses and a sofa here. Use a tray and a candle for a cozy setup.</p>"
  ],
  "key": "vdinner-15"
 },
 {
  "n": 16,
  "title": "Stir a Mushroom Risotto",
  "paras": [
   "<p><strong>Risotto is a patient dish.</strong></p>",
   "<p>A black bowl holds creamy mushroom risotto with thyme beside a glass of white wine here.</p>",
   "<p>Add stock slowly and stir until creamy.</p>"
  ],
  "key": "vdinner-16"
 },
 {
  "n": 17,
  "title": "Simmer Penne in Spicy Tomato Sauce",
  "paras": [
   "<p>Penne arrabbiata is simple and bold.</p>",
   "<p>A black bowl holds penne in tomato sauce with basil beside a glass of red wine and a candle here.</p>",
   "<p>Add red pepper flakes to taste.</p>"
  ],
  "key": "vdinner-17"
 },
 {
  "n": 18,
  "title": "Shape Heart-Shaped Ravioli with Sage",
  "paras": [
   "<p>Heart ravioli is the ultimate Valentine's pasta.</p>",
   "<p>A black plate has heart-shaped ravioli with sage leaves in butter beside a candle and napkin here.</p>",
   "<p>Cut ravioli with a heart cutter and brown the butter for sage.</p>"
  ],
  "key": "vdinner-18"
 },
 {
  "n": 19,
  "title": "Bake Pasta with Garlic Bread",
  "paras": [
   "<p>Baked pasta is a make-ahead dinner.</p>",
   "<p>A white baking dish holds baked pasta with melted cheese, garlic bread and a salad here.</p>",
   "<p>Assemble the pasta ahead and bake while you set the table.</p>"
  ],
  "key": "vdinner-19"
 }
];

function productGrid(key) {
  const products = PRODUCTS[key] || [];
  if (!products.length) return "";
  const cards = products
    .map(
      (item) => `<div class="product-card">
        ${picture({ dir: PRODUCT_DIR, src: item.asin, alt: esc(item.title), w: item.w, h: item.h, className: "product-photo" })}
        <p class="product-title">${esc(item.title)}</p>
        <a class="shop-cta shop-cta-sm" href="${amazonLink(item.asin)}" target="_blank" rel="nofollow sponsored noopener">Shop on Amazon</a>
      </div>`
    )
    .join("\n      ");
  return `<div class="product-grid">
      ${cards}
    </div>`;
}

function photo(key) {
  const p = PHOTOS[key];
  return `<figure>
      ${picture({ dir: PHOTO_DIR, src: key, alt: esc(p.alt), w: p.w, h: p.h, className: "article-photo" })}
      <figcaption>Photo via <a href="${p.pin}" target="_blank" rel="nofollow noopener">Pinterest &mdash; ${esc(p.label)}</a></figcaption>
    </figure>
    ${productGrid(key)}`;
}

function ideaBlock(idea) {
  return `<h2>${idea.n}. ${idea.title}</h2>
${idea.paras.map((t) => (t.startsWith("<") ? t : `<p>${t}</p>`)).join("\n")}
${photo(idea.key)}`;
}

const body = `
<p>A good dinner at home needs one dish done well, not a long menu.</p>
<p>Pick something you can cook confidently and plate beautifully.</p>
<p>These 19 ideas cover steak, chicken, seafood and pasta, with the cooking tips and timing for each.</p>
${photo("hero")}

<h2>Five Rules for a Romantic Dinner at Home</h2>
<p><strong>Cook what you know.</strong> A confident dish tastes better than an ambitious one.</p>
<p><strong>Prep ahead.</strong> Chop and measure before the evening.</p>
<p><strong>Plan the timing.</strong> Work backward from when you want to eat.</p>
<p><strong>Plate with care.</strong> A clean plate and a garnish do a lot.</p>
<p><strong>Set the mood.</strong> Candles, music and an empty sink.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Dinner Mistakes (and Fixes)</h2>
<p><strong>Trying a new recipe.</strong> Practice a dish first.</p>
<p><strong>Skipping the rest.</strong> Let meat rest five minutes before slicing.</p>
<p><strong>Overcooking pasta.</strong> Pull it a minute early and finish in the sauce.</p>
<p><strong>Forgetting a side.</strong> Add something green to every plate.</p>
<p>Choose a dish you have cooked before, prep it ahead and light a candle. A simple meal made with care is the romantic part.</p>
`;

module.exports = { body };
