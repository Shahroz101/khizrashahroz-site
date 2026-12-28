// Body content for "17 Valentine's Day Surprise Decor Ideas to Set Up Before They Get Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-surprise-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-surprise-decor-ideas-products";

const PHOTOS = {
 "vsurp-01": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/420875527699115962/",
  "label": "Hang a Canopy Bed with Floating Balloons",
  "alt": "White canopy bed hung with fairy lights, clear balloons floating near the ceiling, candles and rose petals on the floor"
 },
 "hero": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/420875527699115962/",
  "label": "Hang a Canopy Bed with Floating Balloons",
  "alt": "White canopy bed hung with fairy lights, clear balloons floating near the ceiling, candles and rose petals on the floor"
 },
 "vsurp-02": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/763923155588131931/",
  "label": "Lay a Petal and Candle Path",
  "alt": "Wooden floor strewn with red rose petals and lit tea light candles leading toward a bed"
 },
 "vsurp-03": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/635500197466478228/",
  "label": "Serve Heart Pancakes on a Tray",
  "alt": "Wooden tray on a white bed with a plate of heart-shaped pancakes, two mugs of coffee, and a single red rose"
 },
 "vsurp-04": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4605634396420526656/",
  "label": "Lead with a Trail of Love Notes",
  "alt": "Trail of colorful handwritten notes on a rug leading to a gold gift box with a red bow near a fireplace"
 },
 "vsurp-05": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/173388654401583745/",
  "label": "Line a Hallway with Roses and Candles",
  "alt": "Hallway lined with candles and vases of red roses with a carpet of rose petals leading to a door"
 },
 "vsurp-06": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/571605377726176530/",
  "label": "Light Up the Stairs",
  "alt": "Staircase with candles on each step and rose petals scattered on the treads, with red hearts on the railing"
 },
 "vsurp-07": {
  "w": 1429,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/278167714481592585/",
  "label": "Decorate the Porch with Heart Balloons",
  "alt": "Wooden porch with string lights, large heart balloons, gift boxes, and lanterns"
 },
 "vsurp-08": {
  "w": 736,
  "h": 1165,
  "pin": "https://www.pinterest.com/pin/205336064258504009/",
  "label": "Fill a Window with Hearts and Bears",
  "alt": "Window display with a curtain of lights, hanging hearts, teddy bears, red flowers, and wrapped gifts"
 },
 "vsurp-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/135600638777571897/",
  "label": "Set Up a Candlelit Dinner Nook",
  "alt": "Small dining nook with sheer curtains lit with fairy lights, red hearts, a round table set for two, and candles on the floor"
 },
 "vsurp-10": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/999517711114546263/",
  "label": "Serve Heart Pasta by Candlelight",
  "alt": "Dark wood table with a vase of red roses, pink taper candles, wine, and plates of pasta shaped like hearts"
 },
 "vsurp-11": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1038220520372514744/",
  "label": "Pin a Wall of Heart Notes Over the Table",
  "alt": "Wall with rows of pink heart notes and photos clipped on twine above a table set with pink plates and flowers"
 },
 "vsurp-12": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4609012106592534144/",
  "label": "Set a Dessert Table with a LOVE Banner",
  "alt": "White table with a LOVE banner, a stand of pink cupcakes, heart cookies, and chocolates"
 },
 "vsurp-13": {
  "w": 942,
  "h": 1672,
  "pin": "https://www.pinterest.com/pin/1111896595538466452/",
  "label": "Wrap a Balcony in Red String Lights",
  "alt": "Balcony wrapped in red string lights with a small table, two chairs, red pillows, and a glowing heart sign"
 },
 "vsurp-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/821203313355378074/",
  "label": "Hang an Egg Chair on the Balcony",
  "alt": "Balcony with a hanging egg chair, red poufs, candles, trailing roses, and city lights"
 },
 "vsurp-15": {
  "w": 735,
  "h": 664,
  "pin": "https://www.pinterest.com/pin/273453008620931872/",
  "label": "Create a Backyard Lounge Under String Lights",
  "alt": "Backyard seating area with a sofa, floor cushions, a low table, string lights, lanterns, and a neon heart on a wood wall"
 },
 "vsurp-16": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/804737027210954607/",
  "label": "Lay a Picnic on the Lawn with Balloons",
  "alt": "Red and white checkered blanket on a lawn with heart-shaped pillows, a picnic basket, and a bunch of heart balloons"
 },
 "vsurp-17": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/475411304435233316/",
  "label": "Load a Truck with Hearts",
  "alt": "Vintage red pickup truck with a bed full of red and pink heart pillows and balloons and a heart garland"
 }
};

const PRODUCTS = {
 "vsurp-01": [
  {
   "asin": "B0BM7KJ56G",
   "title": "Linentalks Sheer Canopy Bed Curtains for King, Queen, Full and Twin Bed",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYFWHQ23",
   "title": "Bezente Clear Balloons Latex Round Helium Party Balloons 100 Pack 12 inch",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-02": [
  {
   "asin": "B07K7RF81J",
   "title": "Nancia 100PACK Flameless LED Tea Lights Candles Battery-Powered",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GQ2WBP4M",
   "title": "Sukh 12oz Dried Rose Petals - Red Pink Flower Petals for Soap Candle Crafts",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-03": [
  {
   "asin": "B0000DDVWK",
   "title": "Norpro Nonstick Heart Pancake/Egg Rings, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DN6HH7TQ",
   "title": "Fibogollo 2 Pack Bamboo Bed Tray Table with Folding Legs,Breakfast",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-04": [
  {
   "asin": "B0G7F1Q8DV",
   "title": "60 Blank Note Cards And Envelopes, DIY Love Notes Valentines Day Gifts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FNR6HG3L",
   "title": "Rinrda Extra Large Gift Box 15x12x10 Inches,Red Gift Boxes with Lids.",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-05": [
  {
   "asin": "B07D266SGW",
   "title": "Vinkor Flameless Candles Battery Operated Candles Real Wax Pillar LED",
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
 "vsurp-06": [
  {
   "asin": "B08R8KCSD4",
   "title": "Homemory 2\"x2\" Real Wax Flameless LED Votive Candles, 6H Timer, 6 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0821ZYMVC",
   "title": "Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-07": [
  {
   "asin": "B0DN6PVN94",
   "title": "36 Inch Big Heart Balloon 2 Pcs Valentine’s Day Love Heart Foil",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B019SKYJ2C",
   "title": "Bright Zeal 2-Pack 13.5\" Vintage Candle Lantern with LED Pillar Candle (Black",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-08": [
  {
   "asin": "B08YZ3W48D",
   "title": "Dazzle Bright Window Curtain String Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CL6V66VJ",
   "title": "Civaner Valentine Teddy Bear Stuffed Animal Gift with Rose, 11.8\", Red",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-09": [
  {
   "asin": "B0FG2MFDQZ",
   "title": "SISELBA Spring Tension Curtain Rod 32-76 inch, White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08RCNKQ7W",
   "title": "2 Pack Spring Tension Curtain Rod Adjustable 28-43 Inches，5/8\"",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-10": [
  {
   "asin": "B097F6X26F",
   "title": "Hyoola Tall Taper Candles - 10 Inch Light Pink Unscented Dripless",
   "w": 430,
   "h": 500
  },
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-11": [
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYY2V5PT",
   "title": "200 Pieces Hearts Cutouts Paper Heart Shapes 4 Inch Red Pink Heart",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-12": [
  {
   "asin": "B0DKNRNM9Q",
   "title": "BEISHIDA 116 PCS A-Z DIY Letter Custom Banner Kit Birthday Party Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0149BLJ1E",
   "title": "Jusalpha Large 4 Tier Acrylic Cupcake Stand,Round Cake Stand for Party",
   "w": 421,
   "h": 500
  }
 ],
 "vsurp-13": [
  {
   "asin": "B0DK8DKTYZ",
   "title": "Valentines Day Decorations 3 Embroidered Valentine Heart Throw Pillows",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FSS64VG4",
   "title": "Valentines Day Decorations 2 Pack Teddy Fleece Valentines Heart Pillows",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-14": [
  {
   "asin": "B0D17RWKQ7",
   "title": "Poofieotto Ottoman Foot Rest Pouf, Couch Pouf Foot Rest,Wine Red, 20x12Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HHF24KD4",
   "title": "Poofieotto Fluffy Square Pouf Ottoman - Plush Furry Boneless Ottoman",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-15": [
  {
   "asin": "B08LMYTWS6",
   "title": "100ft 2-Pack Outdoor String Lights, G40 LED Globe Waterproof Patio Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0888KJYTK",
   "title": "Bright Zeal 2-Pack 14\" Decorative Candle Lantern Black Outdoor",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-16": [
  {
   "asin": "B0F5QC926Q",
   "title": "Genovega Waterproof Picnic Blanket Beach Outdoor Camping Mat Rug",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FFH6DF7D",
   "title": "Wucidici Burgundy Heart Throw Pillow, Decorative Faux Fur Pillows for Bed",
   "w": 500,
   "h": 500
  }
 ],
 "vsurp-17": [
  {
   "asin": "B0FWJMPQPP",
   "title": "Whaline 11.5 Ft Felt Banner Pink Red White Heart Hanging Garland",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DK8DC5RG",
   "title": "Valentines Day Decorations 3 Plush Ribbed Valentines Heart Throw Pillows",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang a Canopy Bed with Floating Balloons",
  "paras": [
   "<p>A canopy and balloons make the bed the main event.</p>",
   "<p>A white canopy bed has fairy lights, clear balloons floating near the ceiling, candles and rose petals here.</p>",
   "<p>Use helium balloons with ribbon tied to the ceiling.</p>"
  ],
  "key": "vsurp-01"
 },
 {
  "n": 2,
  "title": "Lay a Petal and Candle Path",
  "paras": [
   "<p><strong>A path tells them where to go.</strong></p>",
   "<p>A wooden floor is strewn with red rose petals and lit tea lights leading toward a bed here.</p>",
   "<p>Use LED tea lights and space petals evenly.</p>"
  ],
  "key": "vsurp-02"
 },
 {
  "n": 3,
  "title": "Serve Heart Pancakes on a Tray",
  "paras": [
   "<p>Breakfast in bed is the easiest surprise.</p>",
   "<p>A tray on a white bed holds heart pancakes, two mugs of coffee and a single rose here.</p>",
   "<p>Use a heart mold and keep pancakes warm in a low oven.</p>"
  ],
  "key": "vsurp-03"
 },
 {
  "n": 4,
  "title": "Lead with a Trail of Love Notes",
  "paras": [
   "<p>A trail of notes turns a gift into a game.</p>",
   "<p>Colorful handwritten notes on a rug lead to a gold gift box with a red bow near a fireplace here. Number the notes so they're read in order.</p>"
  ],
  "key": "vsurp-04"
 },
 {
  "n": 5,
  "title": "Line a Hallway with Roses and Candles",
  "paras": [
   "<p>A hallway is the perfect runway.</p>",
   "<p>A hallway is lined with candles and vases of red roses on a carpet of rose petals leading to a door here. Use LED candles along the baseboard.</p>"
  ],
  "key": "vsurp-05"
 },
 {
  "n": 6,
  "title": "Light Up the Stairs",
  "paras": [
   "<p><strong>Stairs add height to a surprise.</strong></p>",
   "<p>A staircase has candles on each step and rose petals scattered on the treads with red hearts on the wall here.</p>",
   "<p>Keep petals to the edges so the steps stay safe.</p>"
  ],
  "key": "vsurp-06"
 },
 {
  "n": 7,
  "title": "Decorate the Porch with Heart Balloons",
  "paras": [
   "<p>A porch surprise greets them at the door.</p>",
   "<p>A wooden porch has string lights, large heart balloons, gift boxes and lanterns here.</p>",
   "<p>Anchor balloons with weights so they stay put.</p>"
  ],
  "key": "vsurp-07"
 },
 {
  "n": 8,
  "title": "Fill a Window with Hearts and Bears",
  "paras": [
   "<p>A window display can be seen from outside.</p>",
   "<p>A window has a curtain of lights, hanging hearts, teddy bears, red flowers and wrapped gifts here.</p>",
   "<p>Place the bears on the sill and hang hearts at eye level.</p>"
  ],
  "key": "vsurp-08"
 },
 {
  "n": 9,
  "title": "Set Up a Candlelit Dinner Nook",
  "paras": [
   "<p>A small nook is the most intimate setting.</p>",
   "<p>A small dining nook has sheer curtains lit with fairy lights, red hearts and a round table set for two here.</p>",
   "<p>Use a round table for two and keep decorations low.</p>"
  ],
  "key": "vsurp-09"
 },
 {
  "n": 10,
  "title": "Serve Heart Pasta by Candlelight",
  "paras": [
   "<p>A heart-shaped pasta dinner is easy to make. A dark wood table has red roses, pink tapers, wine and plates of heart-shaped pasta here.</p>",
   "<p><strong>Quick tip:</strong> Cook the pasta just before they arrive.</p>"
  ],
  "key": "vsurp-10"
 },
 {
  "n": 11,
  "title": "Pin a Wall of Heart Notes Over the Table",
  "paras": [
   "<p>A wall of notes gives the table a backdrop.</p>",
   "<p>Rows of pink heart notes and photos clip on twine above a table set with pink plates here.</p>",
   "<p>Clip each note to twine and hang above the table.</p>"
  ],
  "key": "vsurp-11"
 },
 {
  "n": 12,
  "title": "Set a Dessert Table with a LOVE Banner",
  "paras": [
   "<p><strong>A dessert table is a surprise they can eat.</strong></p>",
   "<p>A white table has a LOVE banner, a stand of pink cupcakes, heart cookies and chocolates here.</p>",
   "<p>Use a tiered stand to keep desserts neat.</p>"
  ],
  "key": "vsurp-12"
 },
 {
  "n": 13,
  "title": "Wrap a Balcony in Red String Lights",
  "paras": [
   "<p>A balcony can turn into a private corner.</p>",
   "<p>A balcony is wrapped in red string lights with a small table, two chairs, red pillows and a glowing heart here.</p>",
   "<p>Use waterproof string lights outside.</p>"
  ],
  "key": "vsurp-13"
 },
 {
  "n": 14,
  "title": "Hang an Egg Chair on the Balcony",
  "paras": [
   "<p>A hanging chair makes a lounge anywhere.</p>",
   "<p>A balcony has a hanging egg chair, red poufs, candles, trailing roses and city lights here. Use LED candles outside and a blanket for warmth.</p>"
  ],
  "key": "vsurp-14"
 },
 {
  "n": 15,
  "title": "Create a Backyard Lounge Under String Lights",
  "paras": [
   "<p>A backyard lounge feels like a private lounge.</p>",
   "<p>A backyard seating area has a sofa, floor cushions, a low table, string lights, lanterns and a neon sign here. Add outdoor blankets for cold evenings.</p>"
  ],
  "key": "vsurp-15"
 },
 {
  "n": 16,
  "title": "Lay a Picnic on the Lawn with Balloons",
  "paras": [
   "<p><strong>A lawn picnic is a classic.</strong></p>",
   "<p>A red and white checkered blanket on a lawn has heart pillows, a basket and a bunch of balloons here.</p>",
   "<p>Weigh the blanket corners and tie balloons to the basket.</p>"
  ],
  "key": "vsurp-16"
 },
 {
  "n": 17,
  "title": "Load a Truck with Hearts",
  "paras": [
   "<p>A truck bed makes a photo-ready surprise.</p>",
   "<p>A vintage red pickup truck bed is full of red and pink heart pillows and balloons with a heart garland here.</p>",
   "<p>Layer pillows in the bed and tie balloons to the rails.</p>"
  ],
  "key": "vsurp-17"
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
<p>A surprise works when the setup is ready before they walk in and the first thing they see is a path.</p>
<p>Petals, candles and a few balloons do more than a pile of decor.</p>
<p>These 17 ideas cover bedrooms, hallways, stairs, porches, dinners and outdoor spaces, with the timing and safety tips for each.</p>
${photo("hero")}

<h2>Five Rules for a Valentine's Surprise Setup</h2>
<p><strong>Plan the route.</strong> Decide what they see first, second and last.</p>
<p><strong>Use LED candles.</strong> They glow without a flame and can be set early.</p>
<p><strong>Set up in order.</strong> Do the farthest spot first so you don't walk through the finished part.</p>
<p><strong>Keep food for last.</strong> Plate warm dishes just before they arrive.</p>
<p><strong>Leave a note.</strong> A single card at the end ties the whole thing together.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Surprise Setup Mistakes (and Fixes)</h2>
<p><strong>Starting too late.</strong> Give yourself a full hour.</p>
<p><strong>Using real flames unattended.</strong> Switch to LED candles.</p>
<p><strong>Slippery petals on stairs.</strong> Use a few petals, not a carpet, on steps.</p>
<p><strong>Forgetting the weather.</strong> Plan an indoor backup for outdoor setups.</p>
<p>Pick one place, build one path and finish with a note. The surprise is in the care you took to plan it.</p>
`;

module.exports = { body };
