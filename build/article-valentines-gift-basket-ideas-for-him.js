// Body content for "15 Valentine's Gift Basket Ideas for Him He'll Actually Use". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-gift-basket-ideas-for-him";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-gift-basket-ideas-for-him-products";

const PHOTOS = {
 "vbhim-01": {
  "w": 3059,
  "h": 4096,
  "pin": "https://www.pinterest.com/pin/963770389042815855/",
  "label": "Pack Cologne, a Tumbler and Earbuds",
  "alt": "Woven basket with tissue holding a bottle of cologne, an insulated tumbler, and wireless earbuds"
 },
 "hero": {
  "w": 3059,
  "h": 4096,
  "pin": "https://www.pinterest.com/pin/963770389042815855/",
  "label": "Pack Cologne, a Tumbler and Earbuds",
  "alt": "Woven basket with tissue holding a bottle of cologne, an insulated tumbler, and wireless earbuds"
 },
 "vbhim-02": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/30188259997845348/",
  "label": "Build a Beard Care Kit",
  "alt": "Tray with beard oils, a face wash, a cedar balm, and a pair of gray wool socks"
 },
 "vbhim-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/528610075034660293/",
  "label": "Fill a Grooming Box",
  "alt": "Black box with a wooden comb, beard balm tin, oil bottle, brush, and scissors beside a gift box"
 },
 "vbhim-04": {
  "w": 650,
  "h": 866,
  "pin": "https://www.pinterest.com/pin/525443481555828704/",
  "label": "Treat the Man Who Never Treats Himself",
  "alt": "Wicker basket with cleanser, moisturizer, body wash, a towel, bath salts, and a gray sleep mask"
 },
 "vbhim-05": {
  "w": 2000,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/310818811803772613/",
  "label": "Pack a Candle, Soap and a Card",
  "alt": "Kraft box with a candle, bar soap, beard balm, and a card reading happy valentine's day"
 },
 "vbhim-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1032942866216097698/",
  "label": "Slip Cologne and a Card in a Woven Basket",
  "alt": "Small woven basket with a bottle of cologne, folded socks, and a heart-drawn card tied with red ribbon"
 },
 "vbhim-07": {
  "w": 4096,
  "h": 4096,
  "pin": "https://www.pinterest.com/pin/963770389044094294/",
  "label": "Wrap Up Slippers, a Tumbler and a Plaid Blanket",
  "alt": "Basket holding black slippers, a green plaid fleece blanket, a tumbler, a candy bar, and a red heart"
 },
 "vbhim-08": {
  "w": 2176,
  "h": 3264,
  "pin": "https://www.pinterest.com/pin/983544006156606949/",
  "label": "Build a Coffee Lover's Basket",
  "alt": "Wicker basket with bags of coffee, a travel mug, chocolate, and a hand-lettered tag beside a plaid scarf"
 },
 "vbhim-09": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/453245150021197316/",
  "label": "Pack a Weekend Basket",
  "alt": "Gray rope basket with black slides, a cap, socks, grooming products, and snacks on a blue sofa"
 },
 "vbhim-10": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/910641987186485019/",
  "label": "Pack a Basket for the Man Who Travels",
  "alt": "Woven basket holding headphones, a black leather wallet, a grooming bottle, and a red gift bow"
 },
 "vbhim-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/954481714797993463/",
  "label": "Pair a Wallet and Watch",
  "alt": "Black basket with red beads holding a leather wallet, a wristwatch, cologne, and a gift card"
 },
 "vbhim-12": {
  "w": 473,
  "h": 844,
  "pin": "https://www.pinterest.com/pin/545428204893077772/",
  "label": "Fill a Basket with Gourmet Chocolate",
  "alt": "Wicker basket filled with chocolate truffles, bars, and coffee chocolates tied with a gold ribbon"
 },
 "vbhim-13": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/910641987186485019/",
  "label": "Plan a Date Night Basket",
  "alt": "Small basket with a heart-shaped pizza, wine, a candle, chocolate, and a love note"
 },
 "vbhim-14": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/910641987186485019/",
  "label": "Combine Roses, Wine and a Heart Box",
  "alt": "Brown basket with red roses, a bottle of red wine with a heart label, and a red heart box"
 },
 "vbhim-15": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/301178293853231759/",
  "label": "Add a Funny Basket with Snacks",
  "alt": "Gray rope basket with a plush monkey holding a heart, snacks, a framed photo strip, and skincare"
 }
};

const PRODUCTS = {
 "vbhim-01": [
  {
   "asin": "B0CJ43ZW4K",
   "title": "Dior Sauvage Perfume for Men",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CP9YB3Q4",
   "title": "STANLEY Quencher H2.0 Tumbler with Handle and Straw 30 oz",
   "w": 232,
   "h": 500
  }
 ],
 "vbhim-02": [
  {
   "asin": "B0DCDWLST7",
   "title": "Every Man Jack Essential Beard Care Kit for Men, Sandalwood Teak, Gift Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B74B454V",
   "title": "Heatuff Mens Warm Wool Socks Thermal Winter Thick Crew Pattern Socks Cold Weather 5 Pairs",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-03": [
  {
   "asin": "B06X3ZL2CV",
   "title": "Viking Revolution Beard Comb and Beard Brush Set with Velvet Pouch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B009NNFB0O",
   "title": "Honest Amish Beard Balm for Men - Natural Leave-In Beard Conditioner, 2 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-04": [
  {
   "asin": "B07YPX9N6X",
   "title": "The Ordinary The Daily Set, Daily Skincare Routine with Squalane Cleanser",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08817H6HS",
   "title": "BeeVines 100% Mulberry Silk Sleep Mask, Light Blocking Eye Masks (2 Packs)",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-05": [
  {
   "asin": "B0DLN1G7G6",
   "title": "Teakwood & Mahogany Candle",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FQ68GWTC",
   "title": "Every Man Jack Body Bar Soap for Men, Winter Scents Variety Pack, 5oz (4pk)",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-06": [
  {
   "asin": "B000P22TIY",
   "title": "Nautica Voyage Eau de Toilette, Men's Fragrance, 3.3 fl oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CNBV6CCP",
   "title": "Sherr 120 Pack Happy Valentine's Day Greeting Blank Card with Envelope Bulk",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-07": [
  {
   "asin": "B0CLGK9159",
   "title": "VeraCosy Men's Durable Slippers Memory Foam Matt Black,11-12 US",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00NA83RYU",
   "title": "Eddie Bauer - Sherpa Reverse Throw Blanket for Bed or Couch, 50 x 60",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-08": [
  {
   "asin": "B09GZV5CJR",
   "title": "Atlas Coffee Club World of Coffee Gourmet Gift Set, Ground, 4-Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F7K6G16L",
   "title": "STANLEY Everyday Camp Mug, 24 oz, Hammertone Green",
   "w": 421,
   "h": 500
  }
 ],
 "vbhim-09": [
  {
   "asin": "B091ZFYP7F",
   "title": "adidas Adult Adilette Shower Core Black/Core Black/Core Black 10",
   "w": 346,
   "h": 500
  },
  {
   "asin": "B00B354UUC",
   "title": "Carhartt Men's Canvas Cap, Carhartt Brown, One Size",
   "w": 466,
   "h": 500
  }
 ],
 "vbhim-10": [
  {
   "asin": "B0C3HCD34R",
   "title": "Soundcore by Anker Q20i Hybrid Active Noise Cancelling Headphones, Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CDNT3PH2",
   "title": "MANSCAPED® Shears 3.0, 5-Piece Precision Men’s Nail Grooming Travel Kit",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-11": [
  {
   "asin": "B01MG0ORBL",
   "title": "Timberland Men's RFID Blocking Wallet",
   "w": 500,
   "h": 433
  },
  {
   "asin": "B06ZYXZNXY",
   "title": "BUREI Ultra Thin Minimalist Men Watches, Leather or Stainless Steel Mesh Band",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-12": [
  {
   "asin": "B0BLT96N9P",
   "title": "Gourmet Chocolate Assortment",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CQTP84TB",
   "title": "Household Essentials Woven Market Basket, Handwoven Willow Weave",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-13": [
  {
   "asin": "B0D98143KJ",
   "title": "AOTASO 10 Inch Heart Shaped Cake Pans Silicone for Baking, 2 Pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FM8PP45T",
   "title": "3 Pack Red Flameless Candle Set",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-14": [
  {
   "asin": "B091GYGRZR",
   "title": "Moocoo Electric Wine Opener with Charging Base",
   "w": 500,
   "h": 427
  },
  {
   "asin": "B0GZ5JYC7Y",
   "title": "Lindt LINDOR Milk Chocolate Candy Truffles Valentines Heart Gift Box, 3 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vbhim-15": [
  {
   "asin": "B0DBLQLVVL",
   "title": "GUND Cozys Collection Monkey Stuffed Animal 10-Inch Plush Toy, Ages 0+",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0788NC1NW",
   "title": "SONGMICS 12-Pack 4 x 6 Collage Picture Frames with Glass Front",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Pack Cologne, a Tumbler and Earbuds",
  "paras": [
   "<p>Three daily-use items make a basket he'll reach for.</p>",
   "<p>A woven basket with tissue holds a bottle of cologne, an insulated tumbler and wireless earbuds here.</p>",
   "<p>Wrap each in tissue so the shapes stay visible.</p>"
  ],
  "key": "vbhim-01"
 },
 {
  "n": 2,
  "title": "Build a Beard Care Kit",
  "paras": [
   "<p><strong>A beard kit is a useful gift for any man with a beard.</strong></p>",
   "<p>A tray holds beard oils, a face wash, a cedar balm and gray wool socks here.</p>",
   "<p>Add one cozy item like socks to soften the grooming theme.</p>"
  ],
  "key": "vbhim-02"
 },
 {
  "n": 3,
  "title": "Fill a Grooming Box",
  "paras": [
   "<p>A black box with tools looks sharp and professional.</p>",
   "<p>A box holds a wooden comb, a beard balm tin, oil, a brush and scissors beside a gift tag here.</p>",
   "<p>Choose a matte box and tie it with a red ribbon.</p>"
  ],
  "key": "vbhim-03"
 },
 {
  "n": 4,
  "title": "Treat the Man Who Never Treats Himself",
  "paras": [
   "<p>A self-care basket gives permission to relax.</p>",
   "<p>A wicker basket holds cleanser, moisturizer, body wash, a towel, bath salts and a gray sleep mask here. Pick unscented or lightly scented products to keep it practical.</p>"
  ],
  "key": "vbhim-04"
 },
 {
  "n": 5,
  "title": "Pack a Candle, Soap and a Card",
  "paras": [
   "<p>A small kraft box is a quiet, no-fuss gift.</p>",
   "<p>A box holds a candle, bar soap, beard balm and a happy Valentine's Day card here. Choose a woodsy candle and a heavy bar soap that smells fresh.</p>"
  ],
  "key": "vbhim-05"
 },
 {
  "n": 6,
  "title": "Slip Cologne and a Card in a Woven Basket",
  "paras": [
   "<p><strong>A small basket is great for a short list.</strong></p>",
   "<p>A little woven basket holds a bottle of cologne, folded socks and a heart-drawn card tied with ribbon here.</p>",
   "<p>Choose a scent he already wears or one that matches his usual style.</p>"
  ],
  "key": "vbhim-06"
 },
 {
  "n": 7,
  "title": "Wrap Up Slippers, a Tumbler and a Plaid Blanket",
  "paras": [
   "<p>A cozy basket is a gift for the homebody.</p>",
   "<p>A basket holds black slippers, a green plaid fleece, a tumbler, a candy bar and a card here.</p>",
   "<p>Roll the blanket and tuck the slippers inside so the basket stays tidy.</p>"
  ],
  "key": "vbhim-07"
 },
 {
  "n": 8,
  "title": "Build a Coffee Lover's Basket",
  "paras": [
   "<p>Coffee is the safest theme for a daily drinker.</p>",
   "<p>A wicker basket holds bags of coffee, a travel mug, chocolate and a hand-lettered tag here.</p>",
   "<p>Choose two different roasts and a mug that fits a car cup holder.</p>"
  ],
  "key": "vbhim-08"
 },
 {
  "n": 9,
  "title": "Pack a Weekend Basket",
  "paras": [
   "<p>A weekend basket is built around slides and snacks.</p>",
   "<p>A gray rope basket holds black slides, a cap, socks, grooming products and snacks on blue here.</p>",
   "<p>Choose neutral colors so everything goes together.</p>"
  ],
  "key": "vbhim-09"
 },
 {
  "n": 10,
  "title": "Pack a Basket for the Man Who Travels",
  "paras": [
   "<p>Travel gifts are the ones that get used. A woven basket holds headphones, a black leather wallet, a grooming bottle and a red gift card here.</p>",
   "<p><strong>Quick tip:</strong> Add a travel-size grooming set and a packing cube.</p>"
  ],
  "key": "vbhim-10"
 },
 {
  "n": 11,
  "title": "Pair a Wallet and Watch",
  "paras": [
   "<p>A classic pair makes the basket a keepsake.</p>",
   "<p>A black basket with red beads holds a leather wallet, a watch, cologne and a gift card here.</p>",
   "<p>Choose one of each and engrave the watch back if you can.</p>"
  ],
  "key": "vbhim-11"
 },
 {
  "n": 12,
  "title": "Fill a Basket with Gourmet Chocolate",
  "paras": [
   "<p><strong>Good chocolate is a safe gift for any palate.</strong></p>",
   "<p>A wicker basket holds truffles, bars and coffee chocolates tied with a gold ribbon here.</p>",
   "<p>Choose dark and milk options, and keep it cool until the day.</p>"
  ],
  "key": "vbhim-12"
 },
 {
  "n": 13,
  "title": "Plan a Date Night Basket",
  "paras": [
   "<p>A date-night basket is an invitation as much as a gift.</p>",
   "<p>A small basket holds a heart-shaped pizza, wine, a candle, chocolate and a love note here.</p>",
   "<p>Include everything for the night so he doesn't have to plan anything.</p>"
  ],
  "key": "vbhim-13"
 },
 {
  "n": 14,
  "title": "Combine Roses, Wine and a Heart Box",
  "paras": [
   "<p>A romantic basket doesn't need to be feminine.</p>",
   "<p>A brown basket holds red roses, a bottle of red wine with a heart label and a red heart box here. Pick a dark wine and wrap the roses in kraft paper.</p>"
  ],
  "key": "vbhim-14"
 },
 {
  "n": 15,
  "title": "Add a Funny Basket with Snacks",
  "paras": [
   "<p>A funny basket is the one that makes him laugh.</p>",
   "<p>A gray rope basket holds a plush monkey with a heart, snacks, a framed photo strip and socks here. Pick a joke that's personal and add a photo from a night out.</p>"
  ],
  "key": "vbhim-15"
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
<p>Most men don't want a basket of fluff; they want something they'll use before February is over.</p>
<p>The best baskets are built around one habit he already has and filled with the upgraded versions.</p>
<p>These 15 ideas cover grooming, cozy nights, coffee, travel and sweets, with tips on what to pack.</p>
${photo("hero")}

<h2>Five Rules for a Basket He Will Use</h2>
<p><strong>Start with his routine.</strong> Coffee, shaving, commuting or gaming each point to a theme.</p>
<p><strong>Choose three useful things.</strong> Add one treat and one handwritten note.</p>
<p><strong>Pick scents carefully.</strong> Go for woody or fresh, not floral.</p>
<p><strong>Use a sturdy container.</strong> A woven basket, crate or box that he can keep.</p>
<p><strong>Keep the look simple.</strong> Dark neutrals and one red accent read masculine.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Gift Basket Mistakes for Him (and Fixes)</h2>
<p><strong>Filling it with novelty items.</strong> Choose things he'll use weekly.</p>
<p><strong>Guessing sizes.</strong> Avoid clothing sizes unless you know them; socks and caps are safe.</p>
<p><strong>Packing it too tight.</strong> Leave room so each item shows.</p>
<p><strong>Skipping the note.</strong> A short handwritten card makes it personal.</p>
<p>Think about one thing he does every day and build the basket around it. That detail is what makes a gift feel chosen, not bought.</p>
`;

module.exports = { body };
