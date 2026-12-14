// Body content for "19 Valentine's Flower Gift Box Ideas That Say More Than a Bouquet". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-flower-gift-box-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-flower-gift-box-ideas-products";

const PHOTOS = {
 "vflower-01": {
  "w": 686,
  "h": 766,
  "pin": "https://www.pinterest.com/pin/6262886975655128/",
  "label": "Split a Heart Box Between Flowers and Macarons",
  "alt": "Cream heart-shaped box filled with pink roses, carnations, and pink macarons"
 },
 "hero": {
  "w": 686,
  "h": 766,
  "pin": "https://www.pinterest.com/pin/6262886975655128/",
  "label": "Split a Heart Box Between Flowers and Macarons",
  "alt": "Cream heart-shaped box filled with pink roses, carnations, and pink macarons"
 },
 "vflower-02": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/755408537540530135/",
  "label": "Pack Preserved Roses in a Heart Box",
  "alt": "Hand holding a black heart-shaped box packed with pale pink preserved roses and a pink ribbon"
 },
 "vflower-03": {
  "w": 675,
  "h": 730,
  "pin": "https://www.pinterest.com/pin/140806233763401/",
  "label": "Add Donuts to a Heart Box",
  "alt": "White heart-shaped box with pink roses, carnations, and glazed donuts under a pink ribbon"
 },
 "vflower-04": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/7459155629111024/",
  "label": "Combine Tulips and Chocolate Strawberries",
  "alt": "White gift box with pink tulips above compartments of chocolate-covered strawberries"
 },
 "vflower-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/729442470942294131/",
  "label": "Use a Drawer Box with Roses Above",
  "alt": "White drawer box with pink roses on top and chocolate-dipped strawberries with raspberries in the drawer"
 },
 "vflower-06": {
  "w": 1290,
  "h": 1944,
  "pin": "https://www.pinterest.com/pin/187603140724604102/",
  "label": "Shape a Heart of Red Roses",
  "alt": "Heart-shaped arrangement of red roses above a drawer of chocolate-covered strawberries"
 },
 "vflower-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1086915691360637346/",
  "label": "Pair Red Roses with a Box of Chocolates",
  "alt": "Black box of assorted chocolates with red roses, eucalyptus, and a red ribbon"
 },
 "vflower-08": {
  "w": 816,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/61009769947798497/",
  "label": "Crown a Chocolate Box with Blush Roses",
  "alt": "Open pink box of assorted chocolates beside a cluster of blush roses and a tied ribbon"
 },
 "vflower-09": {
  "w": 1080,
  "h": 1832,
  "pin": "https://www.pinterest.com/pin/697846904799015519/",
  "label": "Fill a Round Box with Roses and Truffles",
  "alt": "Pink round box with blush roses above chocolate truffles dusted and drizzled"
 },
 "vflower-10": {
  "w": 1152,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1127096244289735627/",
  "label": "Build a Hat Box Bouquet in Blush and Cream",
  "alt": "Pink round hat box topped with blush, white, and pink roses with dried gypsophila"
 },
 "vflower-11": {
  "w": 736,
  "h": 876,
  "pin": "https://www.pinterest.com/pin/909234612251739262/",
  "label": "Hide a Jewelry Case in a Ring of Roses",
  "alt": "Pink round box ringed with pink roses and a small jewelry box in the center under a pink ribbon"
 },
 "vflower-12": {
  "w": 1224,
  "h": 1632,
  "pin": "https://www.pinterest.com/pin/523191681733203930/",
  "label": "Give a Soap Flower Bouquet in a Velvet Box",
  "alt": "Round pink velvet box holding a bouquet of soap roses in cream, blush, and pink"
 },
 "vflower-13": {
  "w": 1200,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/12736811442483163/",
  "label": "Stack Two Levels in a Round Box",
  "alt": "Pink two-layer round box with white roses above and chocolate-covered strawberries in the lower tier"
 },
 "vflower-14": {
  "w": 736,
  "h": 805,
  "pin": "https://www.pinterest.com/pin/255227503880139350/",
  "label": "Add a Candle and Chocolates to Roses",
  "alt": "Cream gift box with red roses, a lit candle, a pink heart, and a heart-shaped chocolate box"
 },
 "vflower-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/993325261582933774/",
  "label": "Wrap the Box and a Teddy in an Organza Bag",
  "alt": "Kraft box of red roses and a teddy bear wrapped in an organza bag tied with a red ribbon"
 },
 "vflower-16": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/1112318807996526515/",
  "label": "Frame Jewelry with Dried Flowers",
  "alt": "Burgundy box with a gold necklace, earrings, and dried flowers in deep red and white"
 },
 "vflower-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/931260029216802617/",
  "label": "Fill One Tray with Bouquet, Mug and Candle",
  "alt": "Pink gift box with a wrapped bouquet, floral mug, truffles, candle, and folded linen"
 },
 "vflower-18": {
  "w": 236,
  "h": 303,
  "pin": "https://www.pinterest.com/pin/289919294781448580/",
  "label": "Pack a Gift Box for Mom",
  "alt": "Open pink gift box with white roses, a printed mug, a card, and pink wrapped sweets"
 },
 "vflower-19": {
  "w": 736,
  "h": 926,
  "pin": "https://www.pinterest.com/pin/588001295142198916/",
  "label": "Keep It Minimal with a Mini Bouquet",
  "alt": "Gray gift box with a small red dried-flower bouquet, a heart-covered cake, and a gold note card"
 }
};

const PRODUCTS = {
 "vflower-01": [
  {
   "asin": "B0CQG1JHPX",
   "title": "BBJ WRAPS Luxury Heart Shaped Flower Box with Lid Florist Double",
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
 "vflower-02": [
  {
   "asin": "B0DRJBWP5M",
   "title": "Otuo 16 Preserved Roses in Heart-Shaped Box, Flowers for Delivery Prime Last up 2 Years",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H7XHNYLC",
   "title": "8 Rolls Pink Satin Ribbon, 3/8 Inch 80 Yards, 2 Light Pink Materials",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-03": [
  {
   "asin": "B085L1C7G2",
   "title": "WENPACK Empty Heart Shaped Gift Box Strawberry Packaging (Pink)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GGRC3B1M",
   "title": "woric 80 Sheets Pink Tissue Paper, Tissue Paper for Bouquets 20\" x 14\"",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-04": [
  {
   "asin": "B08383HFJL",
   "title": "Gretel Baking 20-Ct Kraft Treat Boxes, 5x3.5x1.57in, Window & Dividers",
   "w": 500,
   "h": 375
  },
  {
   "asin": "B0C73DNLCP",
   "title": "2 Pack Heart Silicone Molds Non-Stick Food Grade Silicone Molds",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-05": [
  {
   "asin": "B0FR9HN62V",
   "title": "Segbeauty 4.7x3.9x2'' Small Drawer Black Gift Box",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F8VGMXGY",
   "title": "Rose Silicone Mold, 2 Pack Rose Chocolate Mold 20 Cavity",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-06": [
  {
   "asin": "B0G2GRJSWB",
   "title": "Qutawua Preserved Roses Heart Shape Box Forever Flowers(Red 16 Roses)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01AO47KWW",
   "title": "A Gift Inside 9 Chocolate Covered Strawberries Gift Box - Fresh",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-07": [
  {
   "asin": "B0GY16KCMS",
   "title": "Fannie May Chocolate Duet Heart Box 2.7oz",
   "w": 500,
   "h": 412
  },
  {
   "asin": "B087LWMBHK",
   "title": "Tifuly 12pcs Red Roses Artificial Flowers,Realistic Long Stem Fake",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-08": [
  {
   "asin": "B0HL9NBZL5",
   "title": "Belgian Pralines Assorted Chocolate Gift Box, Milk and White, 16 Pieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FCFNW8D9",
   "title": "LILUYTO 12Pcs Realistic Fake Light Pink Roses Faux Flowers with Long Stems",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-09": [
  {
   "asin": "B0CF9MLQZN",
   "title": "Flower Boxes for Arrangements Nesting Round Gift Boxes with Clear",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H3QS4B2V",
   "title": "Lindt LINDOR Assorted Dark Chocolate Candy Truffles, 12.7 oz. Bag (Pack of 2)",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-10": [
  {
   "asin": "B0GQH6D9TX",
   "title": "Gift Wrap Co. Nested Gift Box 2-Piece Set Round Designer Boxes with Lids",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GG8NKTF3",
   "title": "Cyrabota 16 Hot Pink Preserved Eternal Roses Gift Box for Women",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-11": [
  {
   "asin": "B0CSW7KBYQ",
   "title": "Etercycle Velvet Jewelry Ring Box, 1 Slot Hexagon Premium Display Holder",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FS6SFNJG",
   "title": "Jutieuo Pink Satin Ribbon 1 Inch x 100 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-12": [
  {
   "asin": "B0H2DK55DF",
   "title": "Soap Flower Box With Rose And Carnation, Soap Bouquet In Gift Box, Pink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B085DFHFQX",
   "title": "UNIKPACKAGING Premium Quality Round Velvet Flower Box",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-13": [
  {
   "asin": "B097D93VPZ",
   "title": "Zonon Valentine‘s Day Heart Shaped Gift Boxes for Flowers Chocolate",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H8D2RY9P",
   "title": "100 Pcs Pink Fake Roses Artificial Flowers Bulk Fake Flowers Wedding Decor",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-14": [
  {
   "asin": "B0G2RT7WPG",
   "title": "Jaywayang 10\" Large Valentine Gift Box with Lid and Ribbon",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GZ5JYC7Y",
   "title": "Lindt LINDOR Milk Chocolate Candy Truffles Valentines Heart Gift Box, 3 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-15": [
  {
   "asin": "B078XJFGKP",
   "title": "Large Sheer Organza Fabric Bags, Basket Size, 2 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CFHCK62F",
   "title": "Teddy Bear Stuffed Animal, 12 Inch Plush Toy",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-16": [
  {
   "asin": "B07G8XLHTY",
   "title": "EVEVIC Rose Flower Necklace and Stud Earrings Set for Women,18K Gold Plated",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BWN3YRFG",
   "title": "MIHUAGE Dried Flower 40PCS Daisy Bouquet 100% Natural Chrysanthemum",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-17": [
  {
   "asin": "B0BCJ8CHX1",
   "title": "Topadorn Ceramic Coffee Mug with Lid, 17oz Floral Travel Mug with Handle",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FJFD43Z5",
   "title": "Waxcanpy Scented Candles for Women, Soy Candles for Home Scented",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-18": [
  {
   "asin": "B0DZ5GC5Y2",
   "title": "burton+BURTON Mom Coffee Mug - 16oz Single Flower Bloom Ceramic Cup",
   "w": 500,
   "h": 441
  },
  {
   "asin": "B0DWN38XVY",
   "title": "LFBOX Pink Gift Box with Ribbon Magnetic Lids 1 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "vflower-19": [
  {
   "asin": "B0DK8DHFKC",
   "title": "PATIKIL Mini Dried Flower Bouquet 10Pcs Rose Natural Wildflower with Stem",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DWN2ZBV3",
   "title": "LFBOX White Gift Box with Ribbon Magnetic Lids 5 Pack",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Split a Heart Box Between Flowers and Macarons",
  "paras": [
   "<p>A heart box splits neatly into two halves.</p>",
   "<p>A cream heart-shaped box holds pink roses, carnations and macarons here.</p>",
   "<p>Put the macarons in a lined section so the flowers can't stain them.</p>"
  ],
  "key": "vflower-01"
 },
 {
  "n": 2,
  "title": "Pack Preserved Roses in a Heart Box",
  "paras": [
   "<p><strong>Preserved roses last for months, not days.</strong></p>",
   "<p>A hand holds a black heart-shaped box packed with pale pink preserved roses and a ribbon here.</p>",
   "<p>Choose preserved roses so the gift lasts long after the day.</p>"
  ],
  "key": "vflower-02"
 },
 {
  "n": 3,
  "title": "Add Donuts to a Heart Box",
  "paras": [
   "<p>Donuts make a heart box unexpected.</p>",
   "<p>A white heart box holds pink roses, carnations and glazed donuts under a ribbon here.</p>",
   "<p>Use a food-safe liner and keep the donuts in a sleeve.</p>"
  ],
  "key": "vflower-03"
 },
 {
  "n": 4,
  "title": "Combine Tulips and Chocolate Strawberries",
  "paras": [
   "<p>Two layers let you keep fresh and sweet apart.</p>",
   "<p>A white box has pink tulips above compartments of chocolate-covered strawberries here. Tulips drink a lot, so use a water tube.</p>"
  ],
  "key": "vflower-04"
 },
 {
  "n": 5,
  "title": "Use a Drawer Box with Roses Above",
  "paras": [
   "<p>A drawer box gives the flowers a stage.</p>",
   "<p>A white drawer box holds pink roses on top and chocolate-dipped strawberries below here. Slide the drawer out slowly so the roses don't shift.</p>"
  ],
  "key": "vflower-05"
 },
 {
  "n": 6,
  "title": "Shape a Heart of Red Roses",
  "paras": [
   "<p><strong>Red roses in a heart say it plainly.</strong></p>",
   "<p>A heart of red roses sits above a drawer of chocolate-covered berries here.</p>",
   "<p>Pack the roses tightly so the shape holds.</p>"
  ],
  "key": "vflower-06"
 },
 {
  "n": 7,
  "title": "Pair Red Roses with a Box of Chocolates",
  "paras": [
   "<p>Chocolates and roses make an easy pair.</p>",
   "<p>A black box of chocolates sits with red roses, eucalyptus and a red ribbon here.</p>",
   "<p>Choose a sturdy box and add eucalyptus for green.</p>"
  ],
  "key": "vflower-07"
 },
 {
  "n": 8,
  "title": "Crown a Chocolate Box with Blush Roses",
  "paras": [
   "<p>A cluster of roses turns a candy box into a gift.</p>",
   "<p>An open pink box of chocolates sits beside blush roses and a tied ribbon here.</p>",
   "<p>Wrap the stems in damp paper towel and foil for water.</p>"
  ],
  "key": "vflower-08"
 },
 {
  "n": 9,
  "title": "Fill a Round Box with Roses and Truffles",
  "paras": [
   "<p>A round box feels softer than a square one.</p>",
   "<p>A pink round box has blush roses above truffles dusted and drizzled here.</p>",
   "<p>Keep the truffles in a separate tray.</p>"
  ],
  "key": "vflower-09"
 },
 {
  "n": 10,
  "title": "Build a Hat Box Bouquet in Blush and Cream",
  "paras": [
   "<p>A hat box is a classic gift for the flower lover. A pink round box is topped with blush, white and pink roses and dried baby's breath here.</p>",
   "<p><strong>Quick tip:</strong> Use floral foam to hold the stems in place.</p>"
  ],
  "key": "vflower-10"
 },
 {
  "n": 11,
  "title": "Hide a Jewelry Case in a Ring of Roses",
  "paras": [
   "<p>A surprise inside makes a bouquet a proposal.</p>",
   "<p>A pink round box is ringed with pink roses and holds a small jewelry box in the center under a ribbon here.</p>",
   "<p>Choose a jewelry case that fits the center and tie the ribbon over it.</p>"
  ],
  "key": "vflower-11"
 },
 {
  "n": 12,
  "title": "Give a Soap Flower Bouquet in a Velvet Box",
  "paras": [
   "<p><strong>Soap roses don't wilt and smell sweet.</strong></p>",
   "<p>A round pink velvet box holds soap roses in cream, blush and pink here.</p>",
   "<p>Soap flowers last for months and add a scent.</p>"
  ],
  "key": "vflower-12"
 },
 {
  "n": 13,
  "title": "Stack Two Levels in a Round Box",
  "paras": [
   "<p>A two-level box opens like a reveal.</p>",
   "<p>A pink two-layer box has white roses above and chocolate strawberries in the lower layer here.</p>",
   "<p>Use a firm divider so the top layer stays level.</p>"
  ],
  "key": "vflower-13"
 },
 {
  "n": 14,
  "title": "Add a Candle and Chocolates to Roses",
  "paras": [
   "<p>A candle gives the gift a second life.</p>",
   "<p>A cream gift box holds red roses, a lit candle, a pink heart and a heart-shaped chocolate box here. Choose a candle that fits the box and light it only for photos.</p>"
  ],
  "key": "vflower-14"
 },
 {
  "n": 15,
  "title": "Wrap the Box and a Teddy in an Organza Bag",
  "paras": [
   "<p>A bag over the box feels like wrapping.</p>",
   "<p>A kraft box of red roses and a teddy bear is wrapped in an organza bag with a red ribbon here. Tie the organza loosely so the roses show through.</p>"
  ],
  "key": "vflower-15"
 },
 {
  "n": 16,
  "title": "Frame Jewelry with Dried Flowers",
  "paras": [
   "<p><strong>Dried flowers show off jewelry like a frame.</strong></p>",
   "<p>A burgundy box holds a gold necklace and earrings with dried flowers in deep red and white here.</p>",
   "<p>Choose dried flowers so nothing leaks onto the jewelry.</p>"
  ],
  "key": "vflower-16"
 },
 {
  "n": 17,
  "title": "Fill One Tray with Bouquet, Mug and Candle",
  "paras": [
   "<p>A tray makes a full gift in a single box.</p>",
   "<p>A pink gift box holds a wrapped bouquet, a floral mug, truffles, a candle and folded linen here.</p>",
   "<p>Place the mug first and fit the other items around it.</p>"
  ],
  "key": "vflower-17"
 },
 {
  "n": 18,
  "title": "Pack a Gift Box for Mom",
  "paras": [
   "<p>A flower box is a thoughtful gift for a mom.</p>",
   "<p>An open pink gift box holds white roses, a printed mug, a card and pink wrapped sweets here.</p>",
   "<p>Write a personal note in the card and choose a mug with her name.</p>"
  ],
  "key": "vflower-18"
 },
 {
  "n": 19,
  "title": "Keep It Minimal with a Mini Bouquet",
  "paras": [
   "<p>A small gift can still feel special.</p>",
   "<p>A gray gift box holds a small red dried-flower bouquet, a heart-covered cake and a gold note here.</p>",
   "<p>Choose a neutral box and one accent color.</p>"
  ],
  "key": "vflower-19"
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
<p>A flower box is a bouquet that arrives ready to display, with a little extra tucked inside.</p>
<p>It's also easier to carry, easier to place and easier to personalize than loose stems.</p>
<p>These 19 ideas cover heart boxes, round boxes, chocolate pairings and full gift sets, with the care tips that keep the flowers fresh.</p>
${photo("hero")}

<h2>Five Rules for a Flower Box That Lasts</h2>
<p><strong>Choose the right flowers.</strong> Roses, carnations and preserved blooms hold up best in boxes.</p>
<p><strong>Hydrate fresh stems.</strong> Use floral foam or water tubes inside the box.</p>
<p><strong>Keep sweets separate.</strong> Use a liner or a divider between flowers and food.</p>
<p><strong>Match the color to the box.</strong> Blush on cream, red on black, white on pink.</p>
<p><strong>Add one personal piece.</strong> A note, a candle or a small gift finishes it.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Flower Box Mistakes (and Fixes)</h2>
<p><strong>Leaving flowers without water.</strong> Use foam or tubes so they last more than a day.</p>
<p><strong>Mixing food and flowers directly.</strong> Wrap sweets or use a lined compartment.</p>
<p><strong>Choosing a flimsy box.</strong> Use a sturdy base that holds its shape.</p>
<p><strong>Over-stuffing.</strong> Leave breathing room so petals don't crush.</p>
<p>Pick the box first, then choose flowers and one small gift that suits her. The personal detail is what turns a nice box into a keepsake.</p>
`;

module.exports = { body };
