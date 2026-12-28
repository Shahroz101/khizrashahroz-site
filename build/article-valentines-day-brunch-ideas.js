// Body content for "15 Valentine's Day Brunch Ideas to Make at Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-brunch-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-brunch-ideas-products";

const PHOTOS = {
 "vbrunch-01": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/659355201738313247/",
  "label": "Plate Heart Pancakes with Strawberries",
  "alt": "Plate of heart-shaped pancakes topped with strawberries, beside croissants, eggs, fruit, and juice"
 },
 "hero": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/659355201738313247/",
  "label": "Plate Heart Pancakes with Strawberries",
  "alt": "Plate of heart-shaped pancakes topped with strawberries, beside croissants, eggs, fruit, and juice"
 },
 "vbrunch-02": {
  "w": 750,
  "h": 1116,
  "pin": "https://www.pinterest.com/pin/1111404014327214059/",
  "label": "Frost Pink Pancakes on a Set Table",
  "alt": "Wooden table with a vase of flowers, a plate of pancakes with strawberries, and pink cookies"
 },
 "vbrunch-03": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/281545414202359272/",
  "label": "Pair Heart Pancakes with Pink Mimosas",
  "alt": "Pink tablecloth with heart pancakes, strawberries, rose bouquets, and two pink drinks with strawberries"
 },
 "vbrunch-04": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/955396508467082418/",
  "label": "Serve Pastries, Waffles and a Strawberry Shake",
  "alt": "Marble table with a stack of pancakes, a pink shake, heart pastries, a savory toast plate, and roses"
 },
 "vbrunch-05": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/999517711114060151/",
  "label": "Top Strawberry Waffles with Whipped Cream",
  "alt": "Brunch table with a stack of pink pancakes, a waffle topped with cream and strawberries, coffee, and roses"
 },
 "vbrunch-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/487725834664692246/",
  "label": "Pour Sparkling Wine with Waffles by the Window",
  "alt": "Table by a window with plates of golden waffles, champagne flutes, and a vase of white flowers"
 },
 "vbrunch-07": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/974747913097167411/",
  "label": "Top Avocado Toast with Hearts",
  "alt": "Tray with a latte with heart art, cinnamon rolls, and avocado toast with heart-shaped eggs, beside roses"
 },
 "vbrunch-08": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/609252655880909730/",
  "label": "Fry Heart-Shaped Eggs on Avocado Toast",
  "alt": "Plate of toast topped with avocado and heart-shaped fried eggs beside a cappuccino and a pastry"
 },
 "vbrunch-09": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/766808274091932579/",
  "label": "Plate a Pastry and Egg Tray for Two",
  "alt": "Wooden tray with croissants, muffins, a latte with heart art, avocado toast with heart eggs, and red roses"
 },
 "vbrunch-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/21181060744273078/",
  "label": "Serve Pancakes, Bacon and Eggs in Bed",
  "alt": "Breakfast tray on a bed with pancakes, berries, bacon, scrambled eggs, croissants, and orange juice"
 },
 "vbrunch-11": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/1125968743411679/",
  "label": "Lay a Valentine Breakfast Board",
  "alt": "Large board with pancakes, waffles, eggs, croissants, and berries on a kitchen island with a vase of roses"
 },
 "vbrunch-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/263179171970382375/",
  "label": "Style a Pink Brunch Grazing Board",
  "alt": "Wooden tray with sugared strawberries, macarons, raspberries, pink candy, honey, and cheese"
 },
 "vbrunch-13": {
  "w": 1696,
  "h": 2528,
  "pin": "https://www.pinterest.com/pin/937382109959084537/",
  "label": "Set a Red and White Brunch Table",
  "alt": "Brunch table with a red and white striped placemat, a teapot, eggs, fruit, and a pink card"
 },
 "vbrunch-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1134203487444357021/",
  "label": "Serve Prosecco, Pancakes and Croissants in Bed",
  "alt": "Tray on a bed with a bottle of prosecco, two flutes, pancakes, croissants, strawberries, and flowers"
 },
 "vbrunch-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/311452130504073611/",
  "label": "Set a Mimosa Table by Candlelight",
  "alt": "Low wooden table with two glasses of mimosas, candles, strawberries, and a plate of savory pastries"
 }
};

const PRODUCTS = {
 "vbrunch-01": [
  {
   "asin": "B0000DDVWK",
   "title": "Norpro Nonstick Heart Pancake/Egg Rings, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01GCNV0FW",
   "title": "Mrs. Butterworth's Complete Buttermilk Pancake and Waffle Mix, 32 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-02": [
  {
   "asin": "B0G4W8C4MP",
   "title": "sykexonm 2PCS Pancake Batter Dispenser Bottle for Mixing and Pouring",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BGMGN7H4",
   "title": "Kate Naturals Organic Beet Root Powder for Smoothies, Baking & Juice, 8oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-03": [
  {
   "asin": "B0GW9LBN58",
   "title": "MyGift Pink Champagne Flutes Set of 4",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0014WYXTC",
   "title": "IZZE Sparkling Juice Beverage Blend, Grapefruit, No Sugar Added, 8.4 FL OZ, 24 Cans",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-04": [
  {
   "asin": "B000Q7KAYI",
   "title": "Pepperidge Farm Puff Pastry Sheets Frozen, 17.3 Oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0005Z69GY",
   "title": "Polaner Preserves, Strawberry, 32 Ounce",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-05": [
  {
   "asin": "B072ZNQC2R",
   "title": "Chefman Rotating Belgian Waffle Maker, 180° Flip Iron w/ Non-Stick Plates",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H9SSW1LL",
   "title": "Original Dairy Whipped Topping",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-06": [
  {
   "asin": "B005LJYMPE",
   "title": "Euro Cuisine WM520 Heart Shaped Iron Waffle Maker - Eco-Friendly PTFE",
   "w": 500,
   "h": 394
  },
  {
   "asin": "B078JLQJJR",
   "title": "JoyJolt Champagne Glasses Layla Collection, Set of 4",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-07": [
  {
   "asin": "B09N1CBKXM",
   "title": "Heart Cookie Cutter Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DK54P9JS",
   "title": "Garneck Avocado Shaped Ceramic Plate Green Small Dish for Food Serving",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-08": [
  {
   "asin": "B001ULC93Y",
   "title": "Norpro - 999R Norpro Silicone Heart Pancake/Egg Rings, 2 Pieces, One Size, Red",
   "w": 500,
   "h": 333
  },
  {
   "asin": "B0DS8Y8RY4",
   "title": "CAROTE 10 inch Non Stick Black Frying Pan Skillet, PFOA-Free",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-09": [
  {
   "asin": "B0FCM34W2J",
   "title": "Fibogollo Bamboo Set of 2 Serving Tray with Handles,Decorative Trays",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07QYKJQ1V",
   "title": "Sweese 8 Ounce Porcelain Stackable Cappuccino Cups with Saucers",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-10": [
  {
   "asin": "B08J8DFPRF",
   "title": "GoodCook Nonstick Carbon Steel Baking Pan & Raised Wire Rack, 15x10.5-Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BTRW29LM",
   "title": "Artmeer FSC 100% Bamboo Bed Tray with Folding Legs, Medium, Natural",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-11": [
  {
   "asin": "B0CC8WFLGF",
   "title": "Kikcoin 24”×18” Extra Large Bamboo Cutting Boards for kitchen, 3XL, Natural",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B005HI55CS",
   "title": "Hidden Springs Maple Organic Vermont Maple Syrup, Grade A Dark Robust (Formerly Grade B)",
   "w": 375,
   "h": 500
  }
 ],
 "vbrunch-12": [
  {
   "asin": "B0BYTF2X6R",
   "title": "GIVAMEIHF 16oz Glass Honey Jar with Wooden Dipper and Lid",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B099RG6H29",
   "title": "Assorted French Macarons, 12 Pack",
   "w": 500,
   "h": 375
  }
 ],
 "vbrunch-13": [
  {
   "asin": "B0H345CT7P",
   "title": "Folkulture Valentine Placemats Set of 4, Table Decorations - (13x19 Inch)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0757LCCD1",
   "title": "Sweese Teapots for Tea, 27 oz Porcelain Tea pot with Removable Stainless Steel Infuser",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-14": [
  {
   "asin": "B0DN6HH7TQ",
   "title": "Fibogollo 2 Pack Bamboo Bed Tray Table with Folding Legs,Breakfast",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G81BFG8B",
   "title": "OBTANIM Clear Acrylic Ice Buckets Large Champagne Drink Cooler",
   "w": 500,
   "h": 500
  }
 ],
 "vbrunch-15": [
  {
   "asin": "B099RDK2ZV",
   "title": "Set of 2 Glass Carafe with Lids, 1 Liter Water Pitcher Carafe for Mimosa Bar, Brunch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HHCXJBS4",
   "title": "DUMOS Coffee Tables with Storage, Lifting Top for Living Room",
   "w": 500,
   "h": 484
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Plate Heart Pancakes with Strawberries",
  "paras": [
   "<p>Heart pancakes are the brunch headliner.</p>",
   "<p>A plate of heart pancakes has strawberries beside croissants and eggs here.</p>",
   "<p>Use a heart mold or squeeze bottle.</p>"
  ],
  "key": "vbrunch-01"
 },
 {
  "n": 2,
  "title": "Frost Pink Pancakes on a Set Table",
  "paras": [
   "<p><strong>A set table makes pancakes feel like a meal.</strong></p>",
   "<p>A wooden table has a vase of flowers and a plate of pancakes with strawberries here.</p>",
   "<p>Frost with pink buttercream or glaze.</p>"
  ],
  "key": "vbrunch-02"
 },
 {
  "n": 3,
  "title": "Pair Heart Pancakes with Pink Mimosas",
  "paras": [
   "<p>A pink tablecloth sets the mood.</p>",
   "<p>A pink tablecloth holds heart pancakes, strawberries, rose bouquets and two pink drinks here.</p>",
   "<p>Add a splash of cranberry to the mimosa.</p>"
  ],
  "key": "vbrunch-03"
 },
 {
  "n": 4,
  "title": "Serve Pastries, Waffles and a Strawberry Shake",
  "paras": [
   "<p>Variety makes a brunch feel generous.</p>",
   "<p>A marble table has a stack of pancakes, a pink shake, heart pastries and a savory tart here. Bring in one item from a bakery.</p>"
  ],
  "key": "vbrunch-04"
 },
 {
  "n": 5,
  "title": "Top Strawberry Waffles with Whipped Cream",
  "paras": [
   "<p>Waffles make the table look full.</p>",
   "<p>A brunch table has a stack of pink pancakes and a waffle topped with cream and strawberries here. Keep waffles warm in the oven.</p>"
  ],
  "key": "vbrunch-05"
 },
 {
  "n": 6,
  "title": "Pour Sparkling Wine with Waffles by the Window",
  "paras": [
   "<p><strong>Window light is the best backdrop.</strong></p>",
   "<p>A table by a window has plates of golden waffles, champagne flutes and a vase of flowers here.</p>",
   "<p>Chill the sparkling wine and serve in flutes.</p>"
  ],
  "key": "vbrunch-06"
 },
 {
  "n": 7,
  "title": "Top Avocado Toast with Hearts",
  "paras": [
   "<p>Avocado toast gets a Valentine's twist.</p>",
   "<p>A tray has a latte with heart art, cinnamon rolls and avocado toast with heart-shaped radish here.</p>",
   "<p>Use a small heart cutter on radish or tomato.</p>"
  ],
  "key": "vbrunch-07"
 },
 {
  "n": 8,
  "title": "Fry Heart-Shaped Eggs on Avocado Toast",
  "paras": [
   "<p>Heart-shaped eggs are easy with a mold.</p>",
   "<p>A plate of toast has avocado and heart-shaped fried eggs beside a cappuccino here.</p>",
   "<p>Use a silicone heart mold in the pan.</p>"
  ],
  "key": "vbrunch-08"
 },
 {
  "n": 9,
  "title": "Plate a Pastry and Egg Tray for Two",
  "paras": [
   "<p>A tray for two is the simplest brunch.</p>",
   "<p>A wooden tray has croissants, muffins, a latte with heart art and avocado toast here.</p>",
   "<p>Make everything one-handed.</p>"
  ],
  "key": "vbrunch-09"
 },
 {
  "n": 10,
  "title": "Serve Pancakes, Bacon and Eggs in Bed",
  "paras": [
   "<p>Breakfast in bed is a classic. A breakfast tray on a bed has pancakes, berries, bacon, scrambled eggs and croissants here.</p>",
   "<p><strong>Quick tip:</strong> Use a tray with legs.</p>"
  ],
  "key": "vbrunch-10"
 },
 {
  "n": 11,
  "title": "Lay a Valentine Breakfast Board",
  "paras": [
   "<p>A board is a breakfast table in one piece.</p>",
   "<p>A large board has pancakes, waffles, eggs, croissants and berries on a kitchen island here.</p>",
   "<p>Group each food in its own area.</p>"
  ],
  "key": "vbrunch-11"
 },
 {
  "n": 12,
  "title": "Style a Pink Brunch Grazing Board",
  "paras": [
   "<p><strong>A sweet board is a dessert brunch.</strong></p>",
   "<p>A wooden tray has sugared strawberries, macarons, raspberries, pink candy and honey here.</p>",
   "<p>Mix soft and crunchy items.</p>"
  ],
  "key": "vbrunch-12"
 },
 {
  "n": 13,
  "title": "Set a Red and White Brunch Table",
  "paras": [
   "<p>Red and white feels classic.</p>",
   "<p>A brunch table has a red and white striped placemat, a teapot, eggs and fruit here.</p>",
   "<p>Use striped placemats and white plates.</p>"
  ],
  "key": "vbrunch-13"
 },
 {
  "n": 14,
  "title": "Serve Prosecco, Pancakes and Croissants in Bed",
  "paras": [
   "<p>A bed brunch is a treat.</p>",
   "<p>A tray on a bed has a bottle of prosecco, two flutes, pancakes, croissants and strawberries here. Chill the prosecco beforehand.</p>"
  ],
  "key": "vbrunch-14"
 },
 {
  "n": 15,
  "title": "Set a Mimosa Table by Candlelight",
  "paras": [
   "<p>Mimosas by candlelight feel elegant.</p>",
   "<p>A low wooden table has two glasses of mimosas, candles, strawberries and a plate of pastries here. Use LED candles near cushions.</p>"
  ],
  "key": "vbrunch-15"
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
<p>Brunch is the lowest-pressure Valentine's meal, and it looks great on a table full of pink.</p>
<p>Pick one hot dish, one pastry and a drink.</p>
<p>These 15 ideas cover pancakes, waffles, toasts, boards and drinks, with the setup tips for each.</p>
${photo("hero")}

<h2>Five Rules for a Valentine's Brunch at Home</h2>
<p><strong>Choose one hero dish.</strong> Pancakes, waffles or eggs.</p>
<p><strong>Add a pastry.</strong> Croissants or muffins bought from a bakery save time.</p>
<p><strong>Plan a drink.</strong> Mimosas, coffee or a strawberry shake.</p>
<p><strong>Decorate the table.</strong> Flowers, napkins and one candle.</p>
<p><strong>Prep ahead.</strong> Cut fruit and mix batter the night before.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Brunch Mistakes (and Fixes)</h2>
<p><strong>Cooking too much.</strong> Choose one hot item.</p>
<p><strong>Serving cold coffee.</strong> Warm mugs first.</p>
<p><strong>Forgetting the table.</strong> Set it the night before.</p>
<p><strong>Overfilling the table.</strong> Leave space for plates.</p>
<p>Pick a hero dish, set a pretty table and pour something bubbly. Brunch is an easy way to have a relaxed Valentine's.</p>
`;

module.exports = { body };
