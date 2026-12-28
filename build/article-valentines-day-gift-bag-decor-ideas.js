// Body content for "11 Valentine's Day Gift Bag Ideas You Can Decorate at Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-gift-bag-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-gift-bag-decor-ideas-products";

const PHOTOS = {
 "vgbag-01": {
  "w": 756,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/4607323269673538368/",
  "label": "Run a Mini Heart Garland Across the Bag",
  "alt": "White paper bag decorated with a string of red and pink paper hearts on twine, with craft supplies beside it"
 },
 "hero": {
  "w": 756,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/4607323269673538368/",
  "label": "Run a Mini Heart Garland Across the Bag",
  "alt": "White paper bag decorated with a string of red and pink paper hearts on twine, with craft supplies beside it"
 },
 "vgbag-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/674343744253770159/",
  "label": "Stack 3D Paper Hearts",
  "alt": "Kraft paper bag with a vertical line of small pink and white folded paper hearts down the front"
 },
 "vgbag-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4598316080991975744/",
  "label": "Layer a Doily Heart on Kraft",
  "alt": "Kraft bag with a pink paper doily circle, layered red hearts, and a patterned paper band at the top"
 },
 "vgbag-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4598316068107073856/",
  "label": "Add Texture with Smaller Hearts",
  "alt": "White bag with a heart made from textured pink paper and burgundy paper hearts, with a patterned top border"
 },
 "vgbag-05": {
  "w": 1224,
  "h": 1632,
  "pin": "https://www.pinterest.com/pin/635218722476718236/",
  "label": "Tie Heart Tags on Blush Bags",
  "alt": "Three pale pink paper bags with small red heart stickers and blank pink tags tied to the handles, next to red roses"
 },
 "vgbag-06": {
  "w": 756,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/4607323261083603776/",
  "label": "Wrap a Yarn Heart Charm",
  "alt": "White bag with a heart made of red and white yarn tied to the handle, beside skeins of yarn and scissors"
 },
 "vgbag-07": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/142215300730773669/",
  "label": "Tie White Bags with Velvet Bows",
  "alt": "Row of plain white gift bags each tied with a large red velvet ribbon bow"
 },
 "vgbag-08": {
  "w": 756,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/4607323239608767296/",
  "label": "Draw a Chalkboard Heart",
  "alt": "Kraft bag with a black chalkboard heart decorated with doodles and XOXO, tied with a pink ribbon"
 },
 "vgbag-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/949767008930093605/",
  "label": "Tuck in Dried Flowers and Paper Leaves",
  "alt": "Kraft bag decorated with a spray of dried flowers, eucalyptus leaves, and small pink roses"
 },
 "vgbag-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/140806234835687/",
  "label": "Pair Satin Bows with Baby's Breath",
  "alt": "Ivory gift bags each with a satin bow and a bunch of white flowers and baby's breath tucked inside"
 },
 "vgbag-11": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4595360600709847104/",
  "label": "Set a Table of Be Mine Favor Bags",
  "alt": "Table of small red and pink gift bags filled with candy and stuffed animals, with heart tags and candles"
 }
};

const PRODUCTS = {
 "vgbag-01": [
  {
   "asin": "B08GG1P4Y3",
   "title": "bagmad 100Pcs Pack 8x4.75x10 inch Medium White Kraft Paper Bags with Handles Bulk",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-02": [
  {
   "asin": "B0D73G3QHS",
   "title": "vanhel Kraft Gift Paper Bags with Handles,120pack Multiple 3 Assorted Sizes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G6ZS6J7L",
   "title": "25 Sheets 5 Pink Colors Cardstock 250gsm/92lb Construction Paper 8.5\"x11\"",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-03": [
  {
   "asin": "B07Y46RDX5",
   "title": "Juvale Paper Doilies for Tea Party Decorations - 12-Inch Round, White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CLL15JR3",
   "title": "Whaline 24 Sheets Valentine's Day Pattern Paper Boho Scrapbook",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-04": [
  {
   "asin": "B08GCNH9WT",
   "title": "bagmad 50 Pack 8x4.75x10 inch Medium White Kraft Paper Bags with Handles Bulk, Gift Bags",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D4MMMZKG",
   "title": "Pink Champagne—12x12 Textured Cardstock",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-05": [
  {
   "asin": "B0CHDNYMXQ",
   "title": "Toovip 100 Pack 8x4.75x10 Inch Medium Light Pink Kraft Paper Bags with Handles Bulk",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FG7DC2QX",
   "title": "Heart Stickers, Valentines Stickers for Kids",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-06": [
  {
   "asin": "B0BTXS2JP3",
   "title": "Premier Home Cotton Yarn 6-Pack Bundle with Bella's Crafts Stitch Markers (Red White Blue)",
   "w": 495,
   "h": 500
  },
  {
   "asin": "B0DMNXQ6YZ",
   "title": "30Pcs Valentine‘s Hainging Heart Wreath Paper Heart Craft Wreaths",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-07": [
  {
   "asin": "B09HC8HT7V",
   "title": "Oikss 100 Pack 5.25x3.25x8.25 Inch Small White Kraft Paper Bags",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DRRS4XZW",
   "title": "SUNCOLOR 25 Pack Medium White Kraft Paper Gift Bags with Handles, Bulk",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-08": [
  {
   "asin": "B09X1K1KNJ",
   "title": "10 Sheets Heart Shaped Chalkboard Labels Erasable Black Sticker",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C1QJ2ZW1",
   "title": "Bandle B. Chalk Markers - 4 White, Erasable, Non-Toxic, Water-Based, Reversible Tips",
   "w": 400,
   "h": 500
  }
 ],
 "vgbag-09": [
  {
   "asin": "B0HF7RTX3T",
   "title": "Lufantasi Dried Pampas Grass Decor,104PCS Boho Dried Flowers for Vase",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BCK98LLG",
   "title": "PerkHomy Natural Jute Twine 600 Feet Long Twine String for Crafts",
   "w": 500,
   "h": 500
  }
 ],
 "vgbag-10": [
  {
   "asin": "B0G5WK2FCY",
   "title": "2300+ Dried Baby's Breath Flowers 17\" Gypsophila Stems for Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DZ6FH52D",
   "title": "3500+ Mini Pink Dried Baby Breath Flowers, 70pcs Gypsophila Bouquet for DIY",
   "w": 720,
   "h": 720
  }
 ],
 "vgbag-11": [
  {
   "asin": "B0DKJLGFQL",
   "title": "Riccioofy Valentines Gift Bags - 24 PCS Valentines Treat Bags",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D4VWV39X",
   "title": "M&M’S, SNICKERS, SKITTLES & STARBURST Fun Size Variety Pack",
   "w": 381,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Run a Mini Heart Garland Across the Bag",
  "paras": [
   "<p>String small paper hearts on twine and tape the ends to the sides of a white bag.</p>",
   "<p>A white bag carries a string of red and pink paper hearts with craft supplies beside it here.</p>",
   "<p>Cut the hearts in three shades and pin them on with mini clothespins.</p>"
  ],
  "key": "vgbag-01"
 },
 {
  "n": 2,
  "title": "Stack 3D Paper Hearts",
  "paras": [
   "<p><strong>Folded hearts give a flat bag some depth.</strong></p>",
   "<p>A kraft bag has a vertical line of small pink and white folded paper hearts down the front here.</p>",
   "<p>Fold each heart from a square and glue them in an even line.</p>"
  ],
  "key": "vgbag-02"
 },
 {
  "n": 3,
  "title": "Layer a Doily Heart on Kraft",
  "paras": [
   "<p>A doily adds lace without sewing.</p>",
   "<p>A kraft bag has a pink doily circle, layered red hearts and a patterned paper band at the top here.</p>",
   "<p>Glue the doily first and layer hearts on top, smallest last.</p>"
  ],
  "key": "vgbag-03"
 },
 {
  "n": 4,
  "title": "Add Texture with Smaller Hearts",
  "paras": [
   "<p>Textured paper makes a simple heart look rich.</p>",
   "<p>A white bag has a heart of textured pink paper with burgundy hearts and a patterned top border here. Choose heavy paper so the heart doesn't wrinkle.</p>"
  ],
  "key": "vgbag-04"
 },
 {
  "n": 5,
  "title": "Tie Heart Tags on Blush Bags",
  "paras": [
   "<p>Plain bags with tags are the quickest set to make.</p>",
   "<p>Three pale pink bags have small red heart stickers and pink tags tied to the handles here. Write each name on the tag before you tie it on.</p>"
  ],
  "key": "vgbag-05"
 },
 {
  "n": 6,
  "title": "Wrap a Yarn Heart Charm",
  "paras": [
   "<p><strong>A yarn heart works as decor and a keepsake.</strong></p>",
   "<p>A white bag has a heart of red and white yarn tied to the handle beside skeins and scissors here.</p>",
   "<p>Wrap yarn around a cardboard heart and tie it with the same yarn.</p>"
  ],
  "key": "vgbag-06"
 },
 {
  "n": 7,
  "title": "Tie White Bags with Velvet Bows",
  "paras": [
   "<p>A big bow does all the work on a plain white bag.</p>",
   "<p>A row of white gift bags are each tied with a large red velvet bow here.</p>",
   "<p>Use wired ribbon so the bow holds its shape.</p>"
  ],
  "key": "vgbag-07"
 },
 {
  "n": 8,
  "title": "Draw a Chalkboard Heart",
  "paras": [
   "<p>Chalkboard paper lets you write something new on each bag.</p>",
   "<p>A kraft bag has a black chalkboard heart with doodles and XOXO, tied with pink ribbon here.</p>",
   "<p>Stick the heart on and use a white paint pen for sharp lines.</p>"
  ],
  "key": "vgbag-08"
 },
 {
  "n": 9,
  "title": "Tuck in Dried Flowers and Paper Leaves",
  "paras": [
   "<p>Dried flowers give a bag a natural look.</p>",
   "<p>A kraft bag has a spray of dried flowers, eucalyptus leaves and small pink roses here.</p>",
   "<p>Glue the stems at the handle so the flowers point down the bag.</p>"
  ],
  "key": "vgbag-09"
 },
 {
  "n": 10,
  "title": "Pair Satin Bows with Baby's Breath",
  "paras": [
   "<p>Cream and white feels bridal and elegant. Ivory gift bags each have a satin bow and baby's breath tucked inside here.</p>",
   "<p><strong>Quick tip:</strong> Tuck baby's breath behind the bow and keep the stems short.</p>"
  ],
  "key": "vgbag-10"
 },
 {
  "n": 11,
  "title": "Set a Table of Be Mine Favor Bags",
  "paras": [
   "<p>Small bags make good party and classroom favors.</p>",
   "<p>A table of small red and pink bags is filled with candy and stuffed animals with heart tags and candles here.</p>",
   "<p>Fill each bag with the same candy and use matching tags.</p>"
  ],
  "key": "vgbag-11"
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
<p>A plain paper bag becomes a Valentine's gift in about ten minutes.</p>
<p>You only need a bag, one decoration and a tag.</p>
<p>These 11 ideas cover paper hearts, ribbon, yarn and flowers, with the supplies and one tip for each.</p>
${photo("hero")}

<h2>Five Rules for Gift Bags That Look Finished</h2>
<p><strong>Start with a sturdy bag.</strong> Flat or twisted handles hold their shape and are easier to decorate.</p>
<p><strong>Choose one decoration.</strong> Hearts, ribbon or a tag is enough; two looks planned.</p>
<p><strong>Add tissue paper.</strong> Two sheets make the bag look full and hide the contents.</p>
<p><strong>Write a tag.</strong> A handwritten name makes it personal.</p>
<p><strong>Make a batch.</strong> Cut all the pieces first, then glue; it's faster and they match.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Gift Bag Mistakes (and Fixes)</h2>
<p><strong>Using thin bags.</strong> Choose a heavy paper bag so glue doesn't warp it.</p>
<p><strong>Overloading with glue.</strong> Use dots of craft glue or double-sided tape.</p>
<p><strong>Forgetting the weight.</strong> Heavy gifts need a bag with a reinforced base.</p>
<p><strong>Decorating one side only.</strong> Keep the back plain so the bag stands flat.</p>
<p>Pick one look and make three. A small set of matching bags always looks better than one fancy bag.</p>
`;

module.exports = { body };
