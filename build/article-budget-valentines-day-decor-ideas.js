// Body content for "18 Valentine's Day Decor Ideas on a Budget That Look Expensive". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "budget-valentines-day-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "budget-valentines-day-decor-ideas-products";

const PHOTOS = {
 "vbud-01": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1040824163889080260/",
  "label": "Hang Felt Hearts and Lights on a Window Curtain",
  "alt": "Sheer curtain at a window with red felt hearts and strands of warm fairy lights"
 },
 "hero": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1040824163889080260/",
  "label": "Hang Felt Hearts and Lights on a Window Curtain",
  "alt": "Sheer curtain at a window with red felt hearts and strands of warm fairy lights"
 },
 "vbud-02": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/1149121661216454471/",
  "label": "String a Heart Garland Above the Window",
  "alt": "Garland of pink felt hearts strung above a window sill with jars of flowers and fairy lights"
 },
 "vbud-03": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/158048268168335530/",
  "label": "Hang Honeycomb Hearts by the Windows",
  "alt": "Pink and red paper honeycomb hearts hanging at different heights beside bright windows"
 },
 "vbud-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/322922235805670007/",
  "label": "Clip Love Notes on String Lights",
  "alt": "Bedroom wall with handwritten notes and small hearts clipped to string lights above a bed"
 },
 "vbud-05": {
  "w": 1284,
  "h": 1646,
  "pin": "https://www.pinterest.com/pin/8373949304117711/",
  "label": "Layer Heart Pillows and a Throw",
  "alt": "Cream sofa with red and white heart pillows and a pink knit throw in front of a fire"
 },
 "vbud-06": {
  "w": 575,
  "h": 766,
  "pin": "https://www.pinterest.com/pin/4606197361474035328/",
  "label": "Fill a Basket with Heart-Print Throws",
  "alt": "Wicker basket holding folded pink and red heart-print throws beside a fireplace"
 },
 "vbud-07": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1095289571911990796/",
  "label": "Drape a Canopy with Lights and Garland",
  "alt": "Bedroom with a sheer canopy, a floral garland, string lights, and candles around a bed with burgundy bedding"
 },
 "vbud-08": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4594727252740600960/",
  "label": "Paint a Mason Jar Vase",
  "alt": "Pink mason jar with a white heart holding eucalyptus on a red gingham table runner"
 },
 "vbud-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4601130815786429760/",
  "label": "Top Each Plate with a Felt Heart",
  "alt": "Table set for two with a pink napkin topped with a red felt heart on each plate and a rose centerpiece"
 },
 "vbud-10": {
  "w": 736,
  "h": 1046,
  "pin": "https://www.pinterest.com/pin/699395017177103493/",
  "label": "Style a Tray with LOVE Blocks",
  "alt": "Round wooden tray with red LOVE letter blocks, a candle, a hot cocoa mug, and a small lit house"
 },
 "vbud-11": {
  "w": 500,
  "h": 751,
  "pin": "https://www.pinterest.com/pin/844493676379892/",
  "label": "Put Grocery Store Roses in Gold Baskets",
  "alt": "Tall arrangements of red and pink roses in gold baskets on a table with wine glasses"
 },
 "vbud-12": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4608167715694016576/",
  "label": "Display Single Roses in Glass Bottles",
  "alt": "Three red roses in clear glass bottles on lace doilies on a coffee table by a fireplace"
 },
 "vbud-13": {
  "w": 1040,
  "h": 1384,
  "pin": "https://www.pinterest.com/pin/245024035973635310/",
  "label": "Arrange Heart Picks in a White Vase",
  "alt": "White vase with a bouquet of pink and red paper heart picks on a wooden coffee table"
 },
 "vbud-14": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/670543832062457416/",
  "label": "Light Frosted Jars with Lavender",
  "alt": "Frosted mason jars tied with twine, holding lavender, baby's breath, and glowing tea lights"
 },
 "vbud-15": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/93801604735821930/",
  "label": "Fill Heart Ornaments with Petals",
  "alt": "Clear heart-shaped ornaments filled with red petals with red bows, in warm string lights on a floor"
 },
 "vbud-16": {
  "w": 600,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/4594727245006643584/",
  "label": "Wrap Cone Trees in Yarn",
  "alt": "Two white yarn-wrapped cone trees decorated with pink and red felt hearts and pom-poms"
 },
 "vbud-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/603130575143271034/",
  "label": "Hang a Mini Garland on the Kitchen Cabinets",
  "alt": "Small red, white, and pink heart garland hanging across white kitchen cabinets above a hearts dish towel"
 },
 "vbud-18": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/105623553757841594/",
  "label": "Dress the Entry Table",
  "alt": "Console table with a heart-shaped wreath of roses, jars of tulips, a sign, and red rain boots by the door"
 }
};

const PRODUCTS = {
 "vbud-01": [
  {
   "asin": "B0FBVTJRHN",
   "title": "JMEXSUSS 200 LED Curtain Lights Battery Operated & USB Plug in, Warm White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CNRHTF27",
   "title": "Valentines Day Decorations - Red Felt Heart Garland Hanging String",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-02": [
  {
   "asin": "B0821ZYMVC",
   "title": "Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B076ZTFGGC",
   "title": "Command Small Clear Wire Hooks, 10 Hooks, 12 Strips",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-03": [
  {
   "asin": "B0HJ7LZB46",
   "title": "12 Pcs Valentine's Day Honeycomb Heart Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08KZPHDPY",
   "title": "Clear Fishing Wire",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-04": [
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00JGUHFKS",
   "title": "LWR CRAFTS Wooden Mini Clothespins 100 Per Pack 1\" 2.5cm (Jacobean)",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-05": [
  {
   "asin": "B09MVJ8LMM",
   "title": "AVOIN colorlife Valentine's Day Hugs and Kisses Love You More Throw Pillow Covers",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DY76NZZP",
   "title": "Soft Chunky Knit Throw Blanket for Couch, Cozy Warm Knitted Blankets",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-06": [
  {
   "asin": "B0HGLCPQZF",
   "title": "BEDELITE Pink Heart Throw Blanket 50\"x60\", Valentines Gift for Women",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G6TDXP72",
   "title": "HOBASKET 75L Large Woven Blanket Basket, Collapsible Laundry Basket Hamper",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-07": [
  {
   "asin": "B0B3544GYM",
   "title": "OWENIE White Sheer Curtains 84 inches Long 2 Panels Set for Living Room",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D266SGW",
   "title": "Vinkor Flameless Candles Battery Operated Candles Real Wax Pillar LED",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-08": [
  {
   "asin": "B07LFPD44S",
   "title": "Krylon ColorMaxx 12 Oz. Gloss Spray Paint + Primer, Mambo Pink - 1 Each",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08TH9BHCM",
   "title": "ShinyBeauty Buffalo Check Table Cover - 13''x72'' Red & White Cotton",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-09": [
  {
   "asin": "B0DM8Y6X68",
   "title": "BOUBONI 20 Pcs Red Felt Fabric Sheet 8\" x 12\" Assorted Color Felt",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08SB7KL1Z",
   "title": "PLOYMONO Pink Cloth Napkins - 8 Pack 17\" x 17\" Washable Polyester Napkins",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-10": [
  {
   "asin": "B0CT957L7R",
   "title": "PINXIURY 13.8 Inch Round Wooden Decorative Serving Tray for Coffee Table and Home Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DJ5K5178",
   "title": "LLPMutu Love Sign Wooden Blocks Freestanding Love Letter Table Top",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-11": [
  {
   "asin": "B01MRN3VLG",
   "title": "DOKOT Seagrass Plant Basket with Handles, 7 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F9YG8D8H",
   "title": "Auihiay 60Pcs Red Roses Artificial Flowers, Faux Roses, Velvet Silk",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-12": [
  {
   "asin": "B09LRPQ817",
   "title": "Lyellfe Set of 12 Glass Bud Vase for Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D7ZWCHK4",
   "title": "6Pcs Cotton Lace Doilies Vintage Crochet Doilies 6 to 8 Inch Round",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-13": [
  {
   "asin": "B0FQVR368H",
   "title": "Kanxinr Valentines Day Decorations Valentine's Day Gifts 24 Pack Pink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09BLDCG64",
   "title": "Ceramic White Small Vase",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-14": [
  {
   "asin": "B0009XCKBA",
   "title": "Rust-Oleum Frosted Glass Spray Paint",
   "w": 169,
   "h": 500
  },
  {
   "asin": "B07K7RF81J",
   "title": "Nancia 100PACK Flameless LED Tea Lights Candles Battery-Powered",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-15": [
  {
   "asin": "B08F9NG19H",
   "title": "VKshop 4500 Pack Red Rose Petals,Artificial Roses Flower Petals",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B06XG2DPFC",
   "title": "CODE FLORIST 2200 PCS Dark-Red Silk Rose Petals for Romantic",
   "w": 500,
   "h": 500
  }
 ],
 "vbud-16": [
  {
   "asin": "B004BPR9L8",
   "title": "FloraCraft FloraFōM 2 Piece Cone 2.75 Inch x 6 Inch Green",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H877C5B6",
   "title": "9 Pack Jumbo Chunky Yarn for Hand Knitting - Chunky Chenille Yarn",
   "w": 480,
   "h": 500
  }
 ],
 "vbud-17": [
  {
   "asin": "B0DM8H3R1G",
   "title": "Valentines Day Decorations Kitchen Towels,2Pcs Red 24*15.7In",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CSX38CKD",
   "title": "Hearts Felt Love Banner - Valentine's Day Red, Pink & White Mini Garland - 9 Feet",
   "w": 736,
   "h": 736
  }
 ],
 "vbud-18": [
  {
   "asin": "B0779B6NWJ",
   "title": "Sumind 2 Pack 12 Inches Valentine's Day Heart Shaped Wire Wreath Frame",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FH6XSJGD",
   "title": "SHUERIET Fuchsia Artificial Tulips, 20 Pcs PU Real Touch Faux Flowers",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang Felt Hearts and Lights on a Window Curtain",
  "paras": [
   "<p>A sheer curtain is the cheapest canvas for decor.</p>",
   "<p>Red felt hearts and warm fairy lights hang on a sheer window curtain here.</p>",
   "<p>Clip hearts onto the light strands with mini clothespins.</p>"
  ],
  "key": "vbud-01"
 },
 {
  "n": 2,
  "title": "String a Heart Garland Above the Window",
  "paras": [
   "<p><strong>A garland across the frame makes the window the focal point.</strong></p>",
   "<p>Pink felt hearts hang above a sill with jars of flowers and fairy lights here.</p>",
   "<p>Use thread at the same length and tape the ends behind the frame.</p>"
  ],
  "key": "vbud-02"
 },
 {
  "n": 3,
  "title": "Hang Honeycomb Hearts by the Windows",
  "paras": [
   "<p>Honeycomb paper looks sculptural for a few dollars.</p>",
   "<p>Pink and red paper honeycomb hearts hang at different heights beside bright windows here.</p>",
   "<p>Hang at three heights so they look like they're floating.</p>"
  ],
  "key": "vbud-03"
 },
 {
  "n": 4,
  "title": "Clip Love Notes on String Lights",
  "paras": [
   "<p>A wall of notes is decor and a gift in one.</p>",
   "<p>Handwritten notes and small hearts are clipped to string lights above a bed here. Write the notes ahead and clip with mini pins.</p>"
  ],
  "key": "vbud-04"
 },
 {
  "n": 5,
  "title": "Layer Heart Pillows and a Throw",
  "paras": [
   "<p>Pillows are the quickest way to change a sofa.</p>",
   "<p>A cream sofa has red and white heart pillows and a pink knit throw in front of a fire here. Use two heart pillows and one solid so it doesn't feel busy.</p>"
  ],
  "key": "vbud-05"
 },
 {
  "n": 6,
  "title": "Fill a Basket with Heart-Print Throws",
  "paras": [
   "<p><strong>A basket of throws is decor and function.</strong></p>",
   "<p>A wicker basket holds folded pink and red heart-print throws beside a fireplace here.</p>",
   "<p>Fold throws with the pattern showing on top.</p>"
  ],
  "key": "vbud-06"
 },
 {
  "n": 7,
  "title": "Drape a Canopy with Lights and Garland",
  "paras": [
   "<p>A sheer canopy makes a bed feel special.</p>",
   "<p>A sheer canopy, a floral garland, string lights and candles surround a bed with burgundy bedding here.</p>",
   "<p>Use a curtain rod above the bed and layer lights behind the fabric.</p>"
  ],
  "key": "vbud-07"
 },
 {
  "n": 8,
  "title": "Paint a Mason Jar Vase",
  "paras": [
   "<p>A painted jar is a cheap vase with character.</p>",
   "<p>A pink mason jar with a white heart holds eucalyptus on a red gingham runner here.</p>",
   "<p>Paint the jar with chalk paint and add the heart with a stencil.</p>"
  ],
  "key": "vbud-08"
 },
 {
  "n": 9,
  "title": "Top Each Plate with a Felt Heart",
  "paras": [
   "<p>A napkin detail makes a table look styled.</p>",
   "<p>A table set for two has a pink napkin topped with a red felt heart on each plate and a rose centerpiece here.</p>",
   "<p>Cut hearts from felt and glue a small stem to the napkin.</p>"
  ],
  "key": "vbud-09"
 },
 {
  "n": 10,
  "title": "Style a Tray with LOVE Blocks",
  "paras": [
   "<p>A tray lets you decorate a coffee table in one move. A round wooden tray holds red LOVE blocks, a candle, a hot cocoa mug and a small lit house here.</p>",
   "<p><strong>Quick tip:</strong> Use a tray to corral small items so they look intentional.</p>"
  ],
  "key": "vbud-10"
 },
 {
  "n": 11,
  "title": "Put Grocery Store Roses in Gold Baskets",
  "paras": [
   "<p>Grocery roses look rich in the right container.</p>",
   "<p>Tall arrangements of red and pink roses sit in gold baskets on a table with wine glasses here.</p>",
   "<p>Trim the stems and line the basket with a glass or plastic liner.</p>"
  ],
  "key": "vbud-11"
 },
 {
  "n": 12,
  "title": "Display Single Roses in Glass Bottles",
  "paras": [
   "<p><strong>One rose per bottle looks deliberate.</strong></p>",
   "<p>Three red roses stand in clear glass bottles on lace doilies on a coffee table by a fireplace here.</p>",
   "<p>Group bottles in threes and vary the heights.</p>"
  ],
  "key": "vbud-12"
 },
 {
  "n": 13,
  "title": "Arrange Heart Picks in a White Vase",
  "paras": [
   "<p>Paper picks give a bouquet that doesn't wilt.</p>",
   "<p>A white vase holds a bouquet of pink and red paper heart picks on a coffee table here.</p>",
   "<p>Mix picks with faux stems for fullness.</p>"
  ],
  "key": "vbud-13"
 },
 {
  "n": 14,
  "title": "Light Frosted Jars with Lavender",
  "paras": [
   "<p>Frosted jars glow softly.</p>",
   "<p>Frosted mason jars tied with twine hold lavender, baby's breath and tea lights here. Use an LED tea light inside and tie twine around the neck.</p>"
  ],
  "key": "vbud-14"
 },
 {
  "n": 15,
  "title": "Fill Heart Ornaments with Petals",
  "paras": [
   "<p>Clear ornaments hold petals like a keepsake.</p>",
   "<p>Clear heart-shaped ornaments filled with red petals and red bows sit in warm string lights on a floor here. Fill each with petals and hang them in a group.</p>"
  ],
  "key": "vbud-15"
 },
 {
  "n": 16,
  "title": "Wrap Cone Trees in Yarn",
  "paras": [
   "<p><strong>Yarn cone trees are a kid-friendly craft.</strong></p>",
   "<p>Two white yarn-wrapped cone trees are decorated with pink and red felt hearts and pom-poms here.</p>",
   "<p>Wrap yarn around a paper cone and glue the end.</p>"
  ],
  "key": "vbud-16"
 },
 {
  "n": 17,
  "title": "Hang a Mini Garland on the Kitchen Cabinets",
  "paras": [
   "<p>A small garland is enough for a kitchen.</p>",
   "<p>A small heart garland in red, white and pink hangs across white cabinets above a hearts dish towel here.</p>",
   "<p>Use removable tape so the cabinet finish stays safe.</p>"
  ],
  "key": "vbud-17"
 },
 {
  "n": 18,
  "title": "Dress the Entry Table",
  "paras": [
   "<p>The entry is the first thing guests see.</p>",
   "<p>A console holds a heart wreath of roses, jars of tulips, a sign and red rain boots by the door here.</p>",
   "<p>Hang a heart wreath above the table and add a jar of tulips.</p>"
  ],
  "key": "vbud-18"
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
<p>Valentine's decor looks expensive when it's repeated, lit and kept to a short palette, not when it costs a lot.</p>
<p>Felt, paper, jars and grocery store roses do most of the work.</p>
<p>These 18 ideas cover windows, fireplaces, tables and entries, with the cheap trick behind each one.</p>
${photo("hero")}

<h2>Five Rules for Budget Decor That Looks Expensive</h2>
<p><strong>Limit the colors.</strong> Red, pink and cream look planned; more looks cluttered.</p>
<p><strong>Repeat one shape.</strong> Hearts in three places beat ten different ideas.</p>
<p><strong>Add warm light.</strong> Fairy lights and candles lift cheap materials.</p>
<p><strong>Buy one real thing.</strong> Fresh roses make paper and felt feel richer.</p>
<p><strong>Group items in threes.</strong> Odd numbers look styled.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Budget Decor Mistakes (and Fixes)</h2>
<p><strong>Buying many small things.</strong> Spend on a few pieces you can reuse.</p>
<p><strong>Skipping lights.</strong> Add a string of fairy lights to every cluster.</p>
<p><strong>Using shiny plastic.</strong> Choose felt, paper and glass for a soft look.</p>
<p><strong>Decorating every room.</strong> Focus on the window, the table and the entry.</p>
<p>Start with a window and a table, add warm light, and stop when it feels finished. Restraint is what makes inexpensive decor look expensive.</p>
`;

module.exports = { body };
