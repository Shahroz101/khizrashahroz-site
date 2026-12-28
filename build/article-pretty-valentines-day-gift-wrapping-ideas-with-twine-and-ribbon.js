// Body content for "11 Pretty Ways to Wrap a Valentine's Gift With Paper, Twine and Ribbon". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "pretty-valentines-day-gift-wrapping-ideas-with-twine-and-ribbon";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "pretty-valentines-day-gift-wrapping-ideas-with-twine-and-ribbon-products";

const PHOTOS = {
 "vwrap2-01": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4593038423933928768/",
  "label": "Wrap in Burgundy XOXO Paper",
  "alt": "Burgundy gift box wrapped in XOXO paper with a satin ribbon bow and a heart-shaped tag"
 },
 "hero": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4593038423933928768/",
  "label": "Wrap in Burgundy XOXO Paper",
  "alt": "Burgundy gift box wrapped in XOXO paper with a satin ribbon bow and a heart-shaped tag"
 },
 "vwrap2-02": {
  "w": 678,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/760686193284223286/",
  "label": "Mix Mini Hearts in Red and White",
  "alt": "Gifts wrapped in red and white heart-print papers tied with twine and decorated with wooden hearts"
 },
 "vwrap2-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/871305859186453419/",
  "label": "Choose Vintage Pink Floral Paper",
  "alt": "Gift box wrapped in pink and red patterned paper with a wide pink satin ribbon and heart tag"
 },
 "vwrap2-04": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4591631001845295168/",
  "label": "Tie Kraft Paper with Dried Flowers",
  "alt": "Gift wrapped in kraft paper with hearts, tied with red and white twine and a bunch of dried flowers"
 },
 "vwrap2-05": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/533535887077167701/",
  "label": "Pair Typography Paper with a Wide Ribbon",
  "alt": "Two stacked gifts wrapped in red and white love-print paper with wide red ribbons"
 },
 "vwrap2-06": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4591631001845295168/",
  "label": "Paint Hearts on Kraft",
  "alt": "Cream wrapping paper painted with pink, red, and gold hearts, tied with twine and a For You tag"
 },
 "vwrap2-07": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4604578857347333440/",
  "label": "Wrap in Burlap, Lace and Wood",
  "alt": "Gift wrapped in burlap with lace trim, twine, wooden heart cut-outs, and a kraft tag"
 },
 "vwrap2-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1080723241854978884/",
  "label": "Stack Red and Cream Boxes",
  "alt": "Two stacked gift boxes, one red and one cream, with satin bows on a pink satin background"
 },
 "vwrap2-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4603382626241381440/",
  "label": "Wrap in Satin with a Brooch",
  "alt": "Gift wrapped in ivory satin fabric with a bow and a silver heart-shaped brooch"
 },
 "vwrap2-10": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911494994281/",
  "label": "Style Boxes with Roses and Chocolates",
  "alt": "Red and pink wrapped gifts with ribbons, fresh roses, heart tags, and chocolates on a table"
 },
 "vwrap2-11": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/255579347604709973/",
  "label": "Tie a Lace Ribbon on a Blush Box",
  "alt": "Pink gift box wrapped in lace ribbon and topped with a satin bow on a white bed"
 }
};

const PRODUCTS = {
 "vwrap2-01": [
  {
   "asin": "B0CSDKRRRG",
   "title": "HUIHUANG Burgundy Satin Wired Ribbon 1-1/2 inch Continuous 10 Yards",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYNNM4T8",
   "title": "Lsnisni 100 Pcs Kraft Gift Tags with String 2.4\" x 2.6\", Paper Heart Tag",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap2-02": [
  {
   "asin": "B0CM9DLXPR",
   "title": "BEISHIDA 12 Sheet Valentine's Day Wrapping Paper 2 Styles Red&White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FY2SXN8K",
   "title": "100Pcs Wood Hearts",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap2-03": [
  {
   "asin": "B0DXL1SC6G",
   "title": "RUSPEPA 20 Sheets Pink Flower Wrapping Paper, Valentines Day Bouquet Wrap",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GDZGBPHT",
   "title": "WRAPAHOLIC 20 Sheets Pink Flower Wrapping Paper - 22.4 x 22.4 inch",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap2-04": [
  {
   "asin": "B07KKP6D3Z",
   "title": "Large Brown Kraft Paper Roll - 36\" x 1200\" (100 ft) - Made in USA - Ideal for Gift Wrapping",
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
 "vwrap2-05": [
  {
   "asin": "B0FP4VL8LX",
   "title": "RUSPEPA 20 Sheets Red Flower Wrapping Paper, White Hearts and Love Lettering Design",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CZKZTKTR",
   "title": "MEEDEE Red Grosgrain Ribbon 3 Inch Grosgrain Hair Ribbons 10 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap2-06": [
  {
   "asin": "B0BKG2C8L8",
   "title": "Shuttle Art 30 Colors Metallic Acrylic Paint",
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
 "vwrap2-07": [
  {
   "asin": "B0FPB49JZZ",
   "title": "KEPYDRMTF Natural Burlap Fabric Roll",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GT5VKQ7N",
   "title": "LYXMYGS 30-Yard Lace Trim Ribbon, White Lace Ribbon",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap2-08": [
  {
   "asin": "B0CQZTF1NP",
   "title": "Jetec 6 Pack New Year Gift Boxes, Nested Wrapping Box with Lid, Red",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09TJM66MB",
   "title": "Ribbli Double Faced Ivory Satin Ribbon,3/8” x Continuous 25 Yards,Use",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap2-09": [
  {
   "asin": "B0D7RVTVHX",
   "title": "Satin Fabric by The Yard ，60 Inch Wide ，Soft Charmeuse Silk Satin",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08XPHWF7R",
   "title": "EUDAIMIA Brooch Pins Heart Silver Cute Lapel Hijab Brooches for Women Fashion Jewelry Gift",
   "w": 375,
   "h": 500
  }
 ],
 "vwrap2-10": [
  {
   "asin": "B0B1YTNZ45",
   "title": "Pink Gift Box 10\" x 6\" x 3\", Magnetic Closure Lid Gift Boxes for Presents",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FR98FPJP",
   "title": "Dozen Roses 40cm, 1 EA",
   "w": 414,
   "h": 500
  }
 ],
 "vwrap2-11": [
  {
   "asin": "B0H6X7CLV3",
   "title": "Pink Lace Ribbon Vintage Lace Trim",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GWCYJ8QJ",
   "title": "Daieeparty Ruffled Lace Trim 2-Layer Organza & Lace Ribbon 6Yard Long",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Wrap in Burgundy XOXO Paper",
  "paras": [
   "<p>Deep red paper with a bold print feels rich.</p>",
   "<p>A burgundy box wrapped in XOXO paper has a satin bow and a heart-shaped tag here.</p>",
   "<p>Use a satin ribbon in a lighter shade for contrast.</p>"
  ],
  "key": "vwrap2-01"
 },
 {
  "n": 2,
  "title": "Mix Mini Hearts in Red and White",
  "paras": [
   "<p><strong>A set of small-print papers makes gifts look coordinated.</strong></p>",
   "<p>Gifts are wrapped in red and white heart papers tied with twine and wooden hearts here.</p>",
   "<p>Use the same twine on every gift so the set matches.</p>"
  ],
  "key": "vwrap2-02"
 },
 {
  "n": 3,
  "title": "Choose Vintage Pink Floral Paper",
  "paras": [
   "<p>Floral paper makes a gift feel like a keepsake.</p>",
   "<p>A box wrapped in pink and red patterned paper has a wide pink satin ribbon and a heart tag here.</p>",
   "<p>Choose a ribbon at least an inch wide to balance the print.</p>"
  ],
  "key": "vwrap2-03"
 },
 {
  "n": 4,
  "title": "Tie Kraft Paper with Dried Flowers",
  "paras": [
   "<p>Kraft is the easiest paper to dress up.</p>",
   "<p>A gift in kraft with hearts is tied with red and white twine and a bunch of dried flowers here. Wind the twine twice and tuck the flowers under the knot.</p>"
  ],
  "key": "vwrap2-04"
 },
 {
  "n": 5,
  "title": "Pair Typography Paper with a Wide Ribbon",
  "paras": [
   "<p>Text paper makes a bold gift.</p>",
   "<p>Two stacked gifts are wrapped in red and white love-print paper with wide red ribbons here. Stack different sizes and tie each ribbon the same way.</p>"
  ],
  "key": "vwrap2-05"
 },
 {
  "n": 6,
  "title": "Paint Hearts on Kraft",
  "paras": [
   "<p><strong>Hand-painted hearts mean no two gifts look the same.</strong></p>",
   "<p>Cream paper is painted with pink, red and gold hearts and tied with twine and a For You tag here.</p>",
   "<p>Dab paint with a sponge or finger for easy hearts.</p>"
  ],
  "key": "vwrap2-06"
 },
 {
  "n": 7,
  "title": "Wrap in Burlap, Lace and Wood",
  "paras": [
   "<p>Natural textures give a gift a cozy look.</p>",
   "<p>A gift in burlap has lace trim, twine, wooden hearts and a kraft tag here.</p>",
   "<p>Cut burlap with fabric scissors and glue the edge so it doesn't fray.</p>"
  ],
  "key": "vwrap2-07"
 },
 {
  "n": 8,
  "title": "Stack Red and Cream Boxes",
  "paras": [
   "<p>Two boxes stacked look like a set.</p>",
   "<p>Two gift boxes, red and cream, are stacked with satin bows on a pink satin background here.</p>",
   "<p>Tie each box with a ribbon in the opposite color.</p>"
  ],
  "key": "vwrap2-08"
 },
 {
  "n": 9,
  "title": "Wrap in Satin with a Brooch",
  "paras": [
   "<p>A brooch turns wrapping into part of the gift.</p>",
   "<p>A gift in ivory satin has a bow and a silver heart-shaped brooch here.</p>",
   "<p>Use a safety pin on the back of the brooch so it stays in place.</p>"
  ],
  "key": "vwrap2-09"
 },
 {
  "n": 10,
  "title": "Style Boxes with Roses and Chocolates",
  "paras": [
   "<p>Add flowers and sweets next to your gifts. Red and pink wrapped gifts sit with ribbons, fresh roses, heart tags and chocolates on a table here.</p>",
   "<p><strong>Quick tip:</strong> Group the gifts in odd numbers and put a bloom on top.</p>"
  ],
  "key": "vwrap2-10"
 },
 {
  "n": 11,
  "title": "Tie a Lace Ribbon on a Blush Box",
  "paras": [
   "<p>Lace ribbon looks delicate and expensive.</p>",
   "<p>A pink gift box is wrapped in lace ribbon with a satin bow on a white bed here.</p>",
   "<p>Layer lace over satin for depth.</p>"
  ],
  "key": "vwrap2-11"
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
<p>Good wrapping tells someone the gift mattered before they open it.</p>
<p>Paper, twine and ribbon are all you need for a wrapped gift that looks bought.</p>
<p>These 11 ideas cover patterned paper, kraft, burlap, lace and satin, with the technique behind each look.</p>
${photo("hero")}

<h2>Five Rules for Wrapping a Valentine's Gift</h2>
<p><strong>Cut the paper to fit.</strong> Leave about two inches of overlap on each side.</p>
<p><strong>Fold clean edges.</strong> A crisp crease makes cheap paper look better.</p>
<p><strong>Pick one focal detail.</strong> A bow, a tag or a flower is enough.</p>
<p><strong>Repeat two colors.</strong> Paper, ribbon and tag should come from the same small palette.</p>
<p><strong>Use double-sided tape.</strong> It hides the seam.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Gift Wrapping Mistakes (and Fixes)</h2>
<p><strong>Using too much paper.</strong> Trim the extra so the folds stay flat.</p>
<p><strong>Tying a loose ribbon.</strong> Pull the ribbon tight before you tie the bow.</p>
<p><strong>Visible tape.</strong> Fold the edge under and tape inside.</p>
<p><strong>Mixing too many patterns.</strong> Use one pattern and solid ribbon.</p>
<p>Choose one paper, one ribbon and one detail, and keep the folds neat. The clean edges are what make it look professional.</p>
`;

module.exports = { body };
