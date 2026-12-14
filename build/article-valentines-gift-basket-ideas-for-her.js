// Body content for "15 Valentine's Gift Basket Ideas for Her That Feel Personal". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-gift-basket-ideas-for-her";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-gift-basket-ideas-for-her-products";

const PHOTOS = {
 "vbher-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1101833865140275870/",
  "label": "Build a Spa Basket in Rose and Blush",
  "alt": "Pink basket with rose bath gel, lotion, soap, a loofah, and folded towels tied with a bow"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1101833865140275870/",
  "label": "Build a Spa Basket in Rose and Blush",
  "alt": "Pink basket with rose bath gel, lotion, soap, a loofah, and folded towels tied with a bow"
 },
 "vbher-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1032942866215880639/",
  "label": "Fill a Wicker Basket with Bath Bombs and Petals",
  "alt": "Wicker basket with pink bath bombs, rose bath salts, dried petals, and a wooden spoon under a satin ribbon"
 },
 "vbher-03": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4607815874393161344/",
  "label": "Pair a Robe and Bath Set in a Crate",
  "alt": "Wooden crate holding a red plush robe, a bottle of bath oil, a soap, and a red gift tube"
 },
 "vbher-04": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4599090122717080704/",
  "label": "Pack a Skincare Basket",
  "alt": "Woven basket of cleansers, serums, moisturizer, face masks, a gray eye mask, and a rolled towel"
 },
 "vbher-05": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4610067649036304000/",
  "label": "Fill a Nail Polish Caddy",
  "alt": "Small wicker basket on a vanity holding red and pink nail polishes, files, and a glass organizer"
 },
 "vbher-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592968021190432832/",
  "label": "Pour a Sweet Treat Basket with Champagne",
  "alt": "Woven basket with a bottle of rosé, chocolate truffles, a teddy bear, and a pink gift box"
 },
 "vbher-07": {
  "w": 736,
  "h": 960,
  "pin": "https://www.pinterest.com/pin/643803709279537732/",
  "label": "Build a Cozy Night Basket",
  "alt": "Pink basket filled with a pink insulated tumbler, fuzzy slippers, a candle, a teddy bear, and a sleep mask"
 },
 "vbher-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/666743919880553930/",
  "label": "Style a Box with a Mug, Bear and Lights",
  "alt": "Gift box with a heart mug, a teddy bear, a pink bow, and chocolates lit by warm string lights"
 },
 "vbher-09": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4591842126356387904/",
  "label": "Tie a Pink Basket with Satin Bows",
  "alt": "Pink woven basket tied with satin bows holding a candle, a card, and heart-shaped chocolates"
 },
 "vbher-10": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4602819680082367808/",
  "label": "Assemble a Tea Basket",
  "alt": "Small basket of tea sachets and heart-printed face masks beside a teapot, a cup, and a notebook"
 },
 "vbher-11": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/1093248878326706336/",
  "label": "Make a Bouquet from Jewelry",
  "alt": "Pink wrapped bouquet of roses and baby's breath tucked with necklaces, earrings, watches, and a card"
 },
 "vbher-12": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/842173199115224011/",
  "label": "Make a Pancake Breakfast Basket",
  "alt": "Basket with maple syrup, two mugs, a plate of pancakes with strawberries and bananas, and a card"
 },
 "vbher-13": {
  "w": 900,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/1011832241309372882/",
  "label": "Pack a Pancake Mix Basket with Jam",
  "alt": "Basket with a bag of pancake mix, a jar of strawberry jam, a heart mug, and a folded linen napkin"
 },
 "vbher-14": {
  "w": 736,
  "h": 761,
  "pin": "https://www.pinterest.com/pin/1149825348649137709/",
  "label": "Serve Breakfast in Bed with Roses",
  "alt": "Wooden tray on a bed with waffles, berries, coffee, juice, and a bouquet of pink roses"
 },
 "vbher-15": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4592193990561155392/",
  "label": "Fill a Basket with Cookies, Macarons and Strawberries",
  "alt": "Wicker basket with chocolate truffles, heart cookies, macarons, strawberries, and a printed card"
 }
};

const PRODUCTS = {
 "vbher-01": [
  {
   "asin": "B0FNC94XCB",
   "title": "35 Pcs Gift for Women, Rose Bath and Body Gift Basket, Facial Skin Care Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00RW5VDUC",
   "title": "Wickerwise Small Rectangular Woodchip Picnic Baskets with Double Folding Handles",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-02": [
  {
   "asin": "B0CZ6X2KD8",
   "title": "Rose Bath Bombs Gift Set for Women, 6 Pack with Whole Dried Rose",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07TMMZTV3",
   "title": "Rose Bath Salts 46 Oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-03": [
  {
   "asin": "B07GSSDR6B",
   "title": "HEARTNICE Womens Hooded Fleece Robe, Soft Plush Bathrobe for Womens",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08G1MLBH9",
   "title": "Bath Bombs Gift Set for Women",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-04": [
  {
   "asin": "B07FPJHPX1",
   "title": "Celavi Korean Face Mask Sheet Set, Facial Spa Masks for Women, 12 Pack",
   "w": 333,
   "h": 500
  },
  {
   "asin": "B0F66QNZ3C",
   "title": "Wicker Shopping Basket with Handles",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-05": [
  {
   "asin": "B0F2N5J834",
   "title": "GELLEN Dark Red Nail Polish Set Fall Winter, No Light Needed, HEMA Free",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CF28XMSY",
   "title": "MORGLES Nail File and Buffer Blocks with Nail Care Kit",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-06": [
  {
   "asin": "B0GZ5JYC7Y",
   "title": "Lindt LINDOR Milk Chocolate Candy Truffles Valentines Heart Gift Box, 3 oz.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B1H8BWJZ",
   "title": "suepcuddly 20\" Posed Teddy Bear Stuffed Animal Cute Plush Toy for Girl Kids (Pink)",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-07": [
  {
   "asin": "B0CP9YB3Q4",
   "title": "STANLEY Quencher H2.0 Tumbler with Handle and Straw 30 oz",
   "w": 232,
   "h": 500
  },
  {
   "asin": "B09319MZJN",
   "title": "Fuzzy Cloud Socks for Women, Cozy Stocking Stuffers & Self Care Gifts",
   "w": 400,
   "h": 500
  }
 ],
 "vbher-08": [
  {
   "asin": "B0FXWSVM3B",
   "title": "Wopgrty 4Pcs Valentines Coffee Mug Set, Valentines Day Heart Ceramic Mug Couples",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G59NBR6X",
   "title": "Red Heart Shaped Mug, 15.5 oz Ceramic Coffee Mug with Spoon, Box and Card",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-09": [
  {
   "asin": "B0FJFD43Z5",
   "title": "Waxcanpy Scented Candles for Women, Soy Candles for Home Scented",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F4KP36RF",
   "title": "YGDZ Pink Bows, Satin Self Adhesive Pink Ribbon Bows for Crafts",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-10": [
  {
   "asin": "B0764JLLZG",
   "title": "Harney & Sons Assorted Tea Bag Sampler Bundle 42 Count With Honey",
   "w": 500,
   "h": 333
  },
  {
   "asin": "B0CYGT3CR4",
   "title": "KONEUK 14 Pack Sheet Face Masks Skincare, Hydrating Face Masks for Dry Skin",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-11": [
  {
   "asin": "B0CRKTWVZS",
   "title": "NEWITIN 69 Pcs Gold Jewelry Set for Women Hypoallergenic Bohemian Jewelry",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FDQ1M1ZR",
   "title": "DEWJDFSC 20 Sheets Flower Bouquet Wrapping Paper Floral Korean Black",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-12": [
  {
   "asin": "B082XHXVM9",
   "title": "North Mountain Supply 12 oz Glass Maple Syrup Bottles, 12 Count",
   "w": 500,
   "h": 249
  },
  {
   "asin": "B07MJWF21X",
   "title": "DOWAN Coffee Mugs, 15 oz Mug Set of 2",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-13": [
  {
   "asin": "B00C2M3J3E",
   "title": "Stonewall Kitchen Breakfast Gifts (Breakfast Grab & Go Gift Set)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00YYREYK2",
   "title": "Bonne Maman Strawberry Preserve Mini Jars - 30 PCS x 1 OZ - Kosher Jam",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-14": [
  {
   "asin": "B0DN6HH7TQ",
   "title": "Fibogollo 2 Pack Bamboo Bed Tray Table with Folding Legs,Breakfast",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HCW1Y19P",
   "title": "LUXEEASE Dried Flowers Bouquet for Vase, 67 Stems 15.7-17in Pink Wedding",
   "w": 500,
   "h": 500
  }
 ],
 "vbher-15": [
  {
   "asin": "B00WGP640M",
   "title": "Macaron - Assortment Gift Box of 12 French Macaron Bites®, Gourmet Macaroon",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DPFNTWW6",
   "title": "HappyPicnic Picnic Basket Set for 2, Durable Wicker with Cutlery Kit",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Build a Spa Basket in Rose and Blush",
  "paras": [
   "<p>A spa basket is the classic for a reason.</p>",
   "<p>A pink basket holds rose bath gel, lotion, soap, a loofah and folded towels tied with a bow here.</p>",
   "<p>Stick to one scent family so everything blends together.</p>"
  ],
  "key": "vbher-01"
 },
 {
  "n": 2,
  "title": "Fill a Wicker Basket with Bath Bombs and Petals",
  "paras": [
   "<p><strong>Bath bombs turn a basket into an evening.</strong></p>",
   "<p>A wicker basket holds pink bath bombs, rose salts, dried petals and a wooden spoon here.</p>",
   "<p>Add a tea light so she can set the mood.</p>"
  ],
  "key": "vbher-02"
 },
 {
  "n": 3,
  "title": "Pair a Robe and Bath Set in a Crate",
  "paras": [
   "<p>A robe is the item she won't buy for herself.</p>",
   "<p>A wooden crate holds a red plush robe, bath oil, soap and a gift tube here.</p>",
   "<p>Roll the robe so the other items sit on top.</p>"
  ],
  "key": "vbher-03"
 },
 {
  "n": 4,
  "title": "Pack a Skincare Basket",
  "paras": [
   "<p>Skincare is a gift she'll use daily.</p>",
   "<p>A woven basket holds cleansers, serums, moisturizer, face masks, a gray eye mask and a rolled towel here. Choose products for her skin type and add sheet masks for a treat.</p>"
  ],
  "key": "vbher-04"
 },
 {
  "n": 5,
  "title": "Fill a Nail Polish Caddy",
  "paras": [
   "<p>A mini caddy is a gift for the polish lover.</p>",
   "<p>A small wicker basket on a vanity holds red and pink nail polishes, files and a glass organizer here. Choose seasonal shades and add a file and cuticle oil.</p>"
  ],
  "key": "vbher-05"
 },
 {
  "n": 6,
  "title": "Pour a Sweet Treat Basket with Champagne",
  "paras": [
   "<p><strong>Bubbles and chocolate make a quick celebration.</strong></p>",
   "<p>A woven basket holds a bottle of rosé, chocolate truffles, a teddy bear and a pink gift box here.</p>",
   "<p>Choose a half bottle if you want a smaller basket.</p>"
  ],
  "key": "vbher-06"
 },
 {
  "n": 7,
  "title": "Build a Cozy Night Basket",
  "paras": [
   "<p>A cozy basket gives her a night off.</p>",
   "<p>A pink basket holds an insulated tumbler, fuzzy slippers, a candle, a teddy bear and treats here.</p>",
   "<p>Add a movie or a book to turn it into a plan.</p>"
  ],
  "key": "vbher-07"
 },
 {
  "n": 8,
  "title": "Style a Box with a Mug, Bear and Lights",
  "paras": [
   "<p>Lights make a gift box feel like a surprise.</p>",
   "<p>A box holds a heart mug, a teddy bear, a pink bow and chocolates under warm string lights here.</p>",
   "<p>Tuck a battery string light into the tissue to glow when opened.</p>"
  ],
  "key": "vbher-08"
 },
 {
  "n": 9,
  "title": "Tie a Pink Basket with Satin Bows",
  "paras": [
   "<p>Ribbons are what make a basket feel finished.</p>",
   "<p>A pink woven basket is tied with satin bows and holds a candle, a card and heart chocolates here.</p>",
   "<p>Use a wide satin ribbon in two shades for contrast.</p>"
  ],
  "key": "vbher-09"
 },
 {
  "n": 10,
  "title": "Assemble a Tea Basket",
  "paras": [
   "<p>A tea basket is a quiet evening gift. A small basket holds tea sachets and heart-printed face masks by a teapot, a cup and a notebook here.</p>",
   "<p><strong>Quick tip:</strong> Include honey and a mug and choose loose tea in a pretty tin.</p>"
  ],
  "key": "vbher-10"
 },
 {
  "n": 11,
  "title": "Make a Bouquet from Jewelry",
  "paras": [
   "<p>A jewelry bouquet is a showpiece.</p>",
   "<p>A pink wrapped bouquet of roses and baby's breath is tucked with necklaces, earrings and watches here.</p>",
   "<p>Choose pieces she'll wear and attach them with floral wire.</p>"
  ],
  "key": "vbher-11"
 },
 {
  "n": 12,
  "title": "Make a Pancake Breakfast Basket",
  "paras": [
   "<p><strong>Breakfast is a gift of time.</strong></p>",
   "<p>A basket holds maple syrup, two mugs, pancakes with strawberries and bananas and a card here.</p>",
   "<p>Pack a mix, syrup and berries so she can cook together.</p>"
  ],
  "key": "vbher-12"
 },
 {
  "n": 13,
  "title": "Pack a Pancake Mix Basket with Jam",
  "paras": [
   "<p>A pantry basket is useful and easy to make.</p>",
   "<p>A basket holds a bag of pancake mix, strawberry jam, a heart mug and a linen napkin here.</p>",
   "<p>Choose a small-batch jam and a mug she'll keep.</p>"
  ],
  "key": "vbher-13"
 },
 {
  "n": 14,
  "title": "Serve Breakfast in Bed with Roses",
  "paras": [
   "<p>A tray is the whole gift in one.</p>",
   "<p>A wooden tray on a bed holds waffles, berries, coffee, juice and a bouquet of pink roses here. Prepare the tray the night before and add a handwritten note.</p>"
  ],
  "key": "vbher-14"
 },
 {
  "n": 15,
  "title": "Fill a Basket with Cookies, Macarons and Strawberries",
  "paras": [
   "<p>A sweet basket is a sure win.</p>",
   "<p>A wicker basket holds chocolate truffles, heart cookies, macarons, strawberries and a printed card here. Keep the basket cool and add the strawberries at the last minute.</p>"
  ],
  "key": "vbher-15"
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
<p>A good gift basket looks like you paid attention, not like you grabbed a pre-made set.</p>
<p>The trick is choosing a theme she already loves and filling the basket with a few really good things.</p>
<p>These 15 ideas cover spa, skincare, cozy nights, tea and breakfast, with tips on what to pack and how to style it.</p>
${photo("hero")}

<h2>Five Rules for a Basket She Will Love</h2>
<p><strong>Choose one theme.</strong> Spa, tea, breakfast or movie night each give the basket a focus.</p>
<p><strong>Include one splurge.</strong> A good candle or robe lifts the whole basket.</p>
<p><strong>Match her tastes.</strong> Think of her scents, colors and favorite treats.</p>
<p><strong>Dress it in layers.</strong> Tissue, shredded paper and a ribbon make it feel like a gift.</p>
<p><strong>Add a handwritten note.</strong> It's the thing she will keep.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Gift Basket Mistakes (and Fixes)</h2>
<p><strong>Buying too many small things.</strong> Choose fewer, better items.</p>
<p><strong>Ignoring her allergies or tastes.</strong> Check skincare, scents and snacks first.</p>
<p><strong>Forgetting the base.</strong> Use a sturdy basket or box that she can keep.</p>
<p><strong>Leaving everything loose.</strong> Tuck items with tissue so nothing shifts.</p>
<p>Build the basket around something she does for herself. When it fits her routine, the gift feels like it was made just for her.</p>
`;

module.exports = { body };
