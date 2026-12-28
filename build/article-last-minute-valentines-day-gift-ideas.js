// Body content for "9 Last-Minute Valentine's Day Gift Ideas You Can Put Together Today". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "last-minute-valentines-day-gift-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "last-minute-valentines-day-gift-ideas-products";

const PHOTOS = {
 "vlast-01": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/1103452346285225633/",
  "label": "Pack a Mini Gift Basket",
  "alt": "Wicker basket with a red ribbon holding a bottle of pink sparkling wine, a box of chocolates, a candle, a teddy bear, and roses"
 },
 "hero": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/1103452346285225633/",
  "label": "Pack a Mini Gift Basket",
  "alt": "Wicker basket with a red ribbon holding a bottle of pink sparkling wine, a box of chocolates, a candle, a teddy bear, and roses"
 },
 "vlast-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/654359020909321756/",
  "label": "Pick Up a Heart Cake in a Pink Box",
  "alt": "Pink bakery box with a window showing a heart-shaped white cake with pink roses and a satin ribbon"
 },
 "vlast-03": {
  "w": 236,
  "h": 422,
  "pin": "https://www.pinterest.com/pin/4593319887240802624/",
  "label": "Give a Box of Assorted Chocolates",
  "alt": "Black box of assorted chocolates in heart shapes and bars, wrapped in burgundy tissue and tied with a bow"
 },
 "vlast-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1097119159277783003/",
  "label": "Wrap a Candle Gift Set",
  "alt": "Gift box with two glass candles lit beside it on a wooden table with roses by a window"
 },
 "vlast-05": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/885801820512941851/",
  "label": "Send Love Letters in Kraft Envelopes",
  "alt": "Kraft paper envelopes tied with red and white twine and decorated with small paper hearts"
 },
 "vlast-06": {
  "w": 832,
  "h": 1368,
  "pin": "https://www.pinterest.com/pin/315603886409270177/",
  "label": "Serve Heart Pancakes on a Tray",
  "alt": "Round tray on a white bed with heart-shaped pancakes, strawberries, syrup, and a handwritten Valentine's note"
 },
 "vlast-07": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1111615120558167244/",
  "label": "Make a Book of Love Coupons",
  "alt": "Stack of pastel coupon cards tied with twine beside printed photos, markers, and scissors"
 },
 "vlast-08": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/482166703878551548/",
  "label": "Write 52 Reasons I Love You",
  "alt": "Box of rolled notes labeled with reasons, beside photos, envelopes, a wax seal, and a small notebook"
 },
 "vlast-09": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/1110278114410557371/",
  "label": "Tuck Notes into a Dried Flower Bouquet",
  "alt": "Bouquet of dried flowers and pampas grass with tiny love notes and photos tucked among the stems"
 }
};

const PRODUCTS = {
 "vlast-01": [
  {
   "asin": "B0922JTTRF",
   "title": "Dicunoy Wicker Basket with Handle, Picnic Baskets with Liner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08VJJQDPT",
   "title": "Whitman's Valentines Sampler Heart, 10.3 Ounce",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-02": [
  {
   "asin": "B0C4SY2J89",
   "title": "KPOSIYA 65 PCS 8x6x2.5 Inch Cookie Boxes with Window Pink Bakery",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D98143KJ",
   "title": "AOTASO 10 Inch Heart Shaped Cake Pans Silicone for Baking, 2 Pcs",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-03": [
  {
   "asin": "B0CP4DV4RY",
   "title": "Chocolate Gift Basket",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B081PKCGGT",
   "title": "PMLAND 100 Sheets Burgundy Wine Color Tissue Wrapping Paper Bulk 20 x",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-04": [
  {
   "asin": "B0H3V5S6WC",
   "title": "Scented Candles Gift Set for Women, 9 Pack Small Soy Candles 90 Burn Hours",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00HDPI97Q",
   "title": "MegaDeal 200 Pack 11\" Long Wooden Matches (5-Packs of 40)",
   "w": 500,
   "h": 390
  }
 ],
 "vlast-05": [
  {
   "asin": "B0791LT1RS",
   "title": "100 Pack Mini Kraft Envelopes, 4\" x 2.7\", Small Gift Card & notes envelopes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B06X9MZSNH",
   "title": "Red and White Cotton Twine String - 656 Feet, Ideal for Crafts, Gift Wrapping, Party",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-06": [
  {
   "asin": "B0000DDVWK",
   "title": "Norpro Nonstick Heart Pancake/Egg Rings, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DB8K2R6F",
   "title": "Mahasu Tray Acacia Wood Round Serving Tray with Iron Handles",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-07": [
  {
   "asin": "B09LCV4PZQ",
   "title": "20 Pcs Love Coupons for Him or Her, Valentines Romantic Couples Vouchers",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DQ4MR1YG",
   "title": "100 Sheets Pastel Cardstock Thick Paper",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-08": [
  {
   "asin": "B09NK8DDGM",
   "title": "LONMAIX Walnut Wood Box for Crafts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C66W7JDZ",
   "title": "Mr. Pen- Kraft Mini Note Cards, 3.5”x2”, 100 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "vlast-09": [
  {
   "asin": "B0DK7CNW67",
   "title": "200PCS Dried Flower Bouquet",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYFNJ1S3",
   "title": "250 PCS U-Shaped Floral Pins, 1.7 Inch Galvanize Steel Greening Pins",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Pack a Mini Gift Basket",
  "paras": [
   "<p>A mini basket is the fastest complete gift.</p>",
   "<p>A wicker basket with a red ribbon holds pink sparkling wine, a box of chocolates, a candle and a teddy bear here.</p>",
   "<p>Buy the pieces at one store and group them with tissue.</p>"
  ],
  "key": "vlast-01"
 },
 {
  "n": 2,
  "title": "Pick Up a Heart Cake in a Pink Box",
  "paras": [
   "<p><strong>A bakery cake saves hours.</strong></p>",
   "<p>A pink bakery box with a window shows a heart-shaped white cake with pink roses and a satin ribbon here.</p>",
   "<p>Order ahead and add your own ribbon.</p>"
  ],
  "key": "vlast-02"
 },
 {
  "n": 3,
  "title": "Give a Box of Assorted Chocolates",
  "paras": [
   "<p>Good chocolate always works.</p>",
   "<p>A black box of assorted heart and bar chocolates is wrapped in burgundy tissue and tied with a bow here.</p>",
   "<p>Add tissue and a bow to make it look wrapped.</p>"
  ],
  "key": "vlast-03"
 },
 {
  "n": 4,
  "title": "Wrap a Candle Gift Set",
  "paras": [
   "<p>Candles are an easy gift with a cozy feeling.</p>",
   "<p>A gift box with two glass candles sits on a wooden table with roses by a window here. Pair two scents and tie them with ribbon.</p>"
  ],
  "key": "vlast-04"
 },
 {
  "n": 5,
  "title": "Send Love Letters in Kraft Envelopes",
  "paras": [
   "<p>A handwritten letter is the gift people keep.</p>",
   "<p>Kraft envelopes tied with red and white twine have small paper hearts here. Write one short note per envelope and open one each day.</p>"
  ],
  "key": "vlast-05"
 },
 {
  "n": 6,
  "title": "Serve Heart Pancakes on a Tray",
  "paras": [
   "<p><strong>Breakfast in bed is a gift of time.</strong></p>",
   "<p>A round tray holds heart-shaped pancakes, strawberries, syrup and a handwritten note here.</p>",
   "<p>Use a heart mold or cookie cutter for the pancakes.</p>"
  ],
  "key": "vlast-06"
 },
 {
  "n": 7,
  "title": "Make a Book of Love Coupons",
  "paras": [
   "<p>Coupons turn a gift into a promise.</p>",
   "<p>A stack of pastel coupon cards is tied with twine beside printed photos and markers here.</p>",
   "<p>Write coupons for things that cost time, like a massage or a night out.</p>"
  ],
  "key": "vlast-07"
 },
 {
  "n": 8,
  "title": "Write 52 Reasons I Love You",
  "paras": [
   "<p>A list is the most personal gift you can make.</p>",
   "<p>A box of rolled notes labeled with reasons sits beside photos, envelopes and a wax seal here.</p>",
   "<p>Aim for a short reason per note, one for each week.</p>"
  ],
  "key": "vlast-08"
 },
 {
  "n": 9,
  "title": "Tuck Notes into a Dried Flower Bouquet",
  "paras": [
   "<p>Dried flowers last, and a note makes them personal.</p>",
   "<p>A bouquet of dried flowers and pampas grass has tiny love notes and photos tucked among the stems here.</p>",
   "<p>Use a small clip to attach each note.</p>"
  ],
  "key": "vlast-09"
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
<p>You don't need a week to give a gift that feels thought out.</p>
<p>These ideas can be made or bought in a day, and each one carries a personal note.</p>
<p>These 9 ideas cover baskets, sweets, handwritten gifts and flowers, with the shortcut for each.</p>
${photo("hero")}

<h2>Five Rules for Last-Minute Gifts</h2>
<p><strong>Add something handwritten.</strong> A note turns a quick gift into a thoughtful one.</p>
<p><strong>Choose one theme.</strong> Sweets, flowers or memories each give the gift a focus.</p>
<p><strong>Shop in one stop.</strong> A grocery store has chocolate, flowers and wine.</p>
<p><strong>Wrap it well.</strong> Tissue, ribbon and a tag cost a few dollars.</p>
<p><strong>Set aside an hour.</strong> Writing notes takes longer than shopping.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Last-Minute Gift Mistakes (and Fixes)</h2>
<p><strong>Buying something generic.</strong> Add one detail that's about them.</p>
<p><strong>Skipping the wrapping.</strong> A ribbon and tag make it look planned.</p>
<p><strong>Waiting until the last hour for flowers.</strong> Order or pick them up in the morning.</p>
<p><strong>Forgetting the card.</strong> Write it before you wrap.</p>
<p>Pick the idea closest to something they love, and write the note first. Everything else can come together around it.</p>
`;

module.exports = { body };
