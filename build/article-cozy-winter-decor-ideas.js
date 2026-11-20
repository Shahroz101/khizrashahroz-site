// Body content for "22 Cozy Winter Decor Ideas That Make Your Home Feel Warmer". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "cozy-winter-decor-ideas";
const PRODUCT_DIR = "cozy-winter-decor-ideas-products";

const PHOTOS = {
 "winter-01": {
  "w": 400,
  "h": 400,
  "pin": "https://www.pinterest.com/pin/4605423294131828288/",
  "label": "Swap One Overhead Light for a Lamp",
  "alt": "Woven table lamp on a round side table beside a cream sofa"
 },
 "winter-02": {
  "w": 736,
  "h": 1349,
  "pin": "https://www.pinterest.com/pin/4591490318673033280/",
  "label": "Use a Flameless Candle near Knits",
  "alt": "Glass flameless candle beside folded knit blankets"
 },
 "winter-03": {
  "w": 1184,
  "h": 2096,
  "pin": "https://www.pinterest.com/pin/868702215649334822/",
  "label": "Light a Dark Corner with a Floor Lamp",
  "alt": "Floor lamp and pillows in a cozy living room corner"
 },
 "winter-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/884605551830535049/",
  "label": "Run String Lights along the Shelves",
  "alt": "Shelves wrapped with warm string lights beside a cream sofa"
 },
 "winter-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/884605551830256631/",
  "label": "Layer Small Lights in One Corner",
  "alt": "Armchair with a knit throw, floor lamp and string lights"
 },
 "winter-06": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1137792293395102771/",
  "label": "Seat the Room toward the Fireplace",
  "alt": "Living room with a fireplace, cream sofas and a wood coffee table"
 },
 "winter-07": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/1094163672043869047/",
  "label": "Choose a Round Coffee Table",
  "alt": "Round stone coffee table with a candle and vase in a neutral living room"
 },
 "winter-08": {
  "w": 575,
  "h": 759,
  "pin": "https://www.pinterest.com/pin/4606338070107828800/",
  "label": "Drape the Mantel in Greenery and Lights",
  "alt": "Mantel with a leafy garland and fairy lights above a fireplace"
 },
 "winter-09": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1131529475162211421/",
  "label": "Keep a Small Mantel Simple",
  "alt": "Small white fireplace with pumpkins, a frame and a candle on the mantel"
 },
 "winter-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/96334879529642225/",
  "label": "Stack Pillows in One Palette",
  "alt": "Sofa with boucle, velvet and striped pillows and a chunky knit throw"
 },
 "winter-11": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4598597559629020224/",
  "label": "Layer a Shag Rug over Jute",
  "alt": "Shaggy cream rug layered over a jute rug under a wood coffee table"
 },
 "winter-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/302444931252174166/",
  "label": "Warm a Gray Sofa with Jewel Tones",
  "alt": "Gray sofa with plaid, green and floral pillows and a knit throw"
 },
 "winter-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1093811828282427659/",
  "label": "Pair Rust with Plaid",
  "alt": "Cream sofa with rust throw, plaid pillow and a mug on a wood table"
 },
 "winter-14": {
  "w": 687,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4597401234301843520/",
  "label": "Hang Winter Landscape Art",
  "alt": "Shiplap wall with winter landscape art above a sofa and a lantern"
 },
 "winter-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1138073768372547058/",
  "label": "Give Everyone a Window Chair",
  "alt": "Boucle armchair with a throw beside a window and a lamp"
 },
 "winter-16": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/7248049397356545/",
  "label": "Make the Bed Chocolate and Cream",
  "alt": "Bed with cream bedding, brown pillows and a boucle bench"
 },
 "winter-17": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/985231165973128/",
  "label": "Hang Lined Linen Curtains",
  "alt": "Linen curtains tied back beside a window and a lamp"
 },
 "winter-18": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4597049415855899712/",
  "label": "Give Each Shelf a Job",
  "alt": "Wood bookshelf with books, a lamp, candles and baskets"
 },
 "winter-19": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1152851204656830158/",
  "label": "Stack Plants on a Tiered Stand",
  "alt": "Tiered bamboo plant stand with pothos and ferns beside an armchair"
 },
 "winter-20": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/739716307592957791/",
  "label": "Fill a Bowl with Pinecones",
  "alt": "Wooden bowl of pinecones and frosted greenery on a table"
 },
 "winter-21": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/48554502230049667/",
  "label": "Gather Small Things on a Tray",
  "alt": "Round wooden tray with a candle, a small house and a cocoa mug"
 },
 "winter-22": {
  "w": 1289,
  "h": 1904,
  "pin": "https://www.pinterest.com/pin/104779128829064898/",
  "label": "Fill a Big Basket in a Bare Corner",
  "alt": "Wicker basket with pine, ornaments, a snowman and a knit throw"
 },
 "hero": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1137792293395102771/",
  "label": "Seat the Room toward the Fireplace",
  "alt": "Living room with a fireplace, cream sofas and a wood coffee table"
 }
};

const PRODUCTS = {
 "winter-01": [],
 "winter-02": [],
 "winter-03": [],
 "winter-04": [],
 "winter-05": [],
 "winter-06": [],
 "winter-07": [],
 "winter-08": [],
 "winter-09": [],
 "winter-10": [],
 "winter-11": [],
 "winter-12": [],
 "winter-13": [],
 "winter-14": [],
 "winter-15": [],
 "winter-16": [],
 "winter-17": [],
 "winter-18": [],
 "winter-19": [],
 "winter-20": [],
 "winter-21": [],
 "winter-22": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Swap One Overhead Light for a Lamp",
  "paras": [
   "One lamp changes a room's mood at once.",
   "A woven lamp with a linen shade glows on this round side table beside a cream sofa.",
   "The amber light is warmer than cool bulbs can manage.",
   "Choose a 2700K bulb and keep the shade near shoulder height when seated."
  ],
  "key": "winter-01"
 },
 {
  "n": 2,
  "title": "Use a Flameless Candle near Knits",
  "paras": [
   "<p><strong>Real candles and blankets do not mix.</strong> A glass flameless candle sits by folded knit blankets here.</p>",
   "Choose one with a warm flicker and a timer.",
   "Set it for six hours so it comes on at dusk."
  ],
  "key": "winter-02"
 },
 {
  "n": 3,
  "title": "Light a Dark Corner with a Floor Lamp",
  "paras": [
   "Dark corners shrink a room in winter.",
   "A floor lamp and pillows fill this living room corner.",
   "<ul><li>Aim the lamp toward the wall to bounce light and widen the space.</li><li>Place it about 6 inches from the arm of the sofa, so you can read by it.</li></ul>"
  ],
  "key": "winter-03"
 },
 {
  "n": 4,
  "title": "Run String Lights along the Shelves",
  "paras": [
   "Fairy lights do not have to wait for December.",
   "Warm string lights follow the shelves beside this cream sofa.",
   "Tuck a warm-white strand along the shelf edge and it looks like a built-in glow. Choose a plug-in set with a timer and hide the cord behind the books."
  ],
  "key": "winter-04"
 },
 {
  "n": 5,
  "title": "Layer Small Lights in One Corner",
  "paras": [
   "Cozy comes from several small lights, not one big one.",
   "An armchair, a knit throw, a floor lamp and string lights share this corner.",
   "<p><strong>Quick tip:</strong> Combine a floor lamp, a shelf strand and a candle.</p>",
   "Keep them all at the same color temperature or the corner will look patchy."
  ],
  "key": "winter-05"
 },
 {
  "n": 6,
  "title": "Seat the Room toward the Fireplace",
  "paras": [
   "A fireplace anchors the room, so seat people toward it. Cream sofas surround a fireplace and wood coffee table here.",
   "Arrange sofas in an L within about 8 feet of the hearth.",
   "Keep the mantel to a frame, a candle and a plant. Heat and clutter do not mix."
  ],
  "key": "winter-06"
 },
 {
  "n": 7,
  "title": "Choose a Round Coffee Table",
  "paras": [
   "Round tables are the kindest shape for small rooms.",
   "A round stone coffee table with a candle and vase sits in this neutral living room. There are no corners to bump and people can pass easily.",
   "Style with a candle, a vase and books, and leave half the top open."
  ],
  "key": "winter-07"
 },
 {
  "n": 8,
  "title": "Drape the Mantel in Greenery and Lights",
  "paras": [
   "A garland and a string of lights make a plain mantel the focal point.",
   "A leafy garland and fairy lights run across this mantel.",
   "<ul><li>Faux eucalyptus or ivy stays fresh all season.</li><li>Use battery lights if the fireplace is in use, and hang the garland with removable hooks.</li></ul>"
  ],
  "key": "winter-08"
 },
 {
  "n": 9,
  "title": "Keep a Small Mantel Simple",
  "paras": [
   "<p><strong>A small fireplace does not need much on top.</strong> A framed print, a candle and two white pumpkins are enough here.</p>",
   "<ul><li>Lean the art instead of hanging it.</li><li>That way you can swap it with the season.</li></ul>"
  ],
  "key": "winter-09"
 },
 {
  "n": 10,
  "title": "Stack Pillows in One Palette",
  "paras": [
   "Four pillows beat six. Boucle, velvet and striped pillows and a chunky throw dress this sofa.",
   "Mix three textures in one color family. Vary the sizes: two 20-inch squares and a 12 by 20 lumbar look intentional."
  ],
  "key": "winter-10"
 },
 {
  "n": 11,
  "title": "Layer a Shag Rug over Jute",
  "paras": [
   "Layered rugs add warmth to bare floors.",
   "A shaggy cream rug sits over a jute one under this wood coffee table.",
   "Use a non-slip pad under the base rug.",
   "Keep the top rug at least 18 inches inside the edges of the base."
  ],
  "key": "winter-11"
 },
 {
  "n": 12,
  "title": "Warm a Gray Sofa with Jewel Tones",
  "paras": [
   "<p><strong>A gray sofa gets warmer with deep colors.</strong> Plaid, green and floral pillows and a knit throw dress this sofa.</p>",
   "Burgundy, forest green and navy look rich against gray in winter.",
   "Mix one pattern, one solid and one plaid, and keep the blanket neutral."
  ],
  "key": "winter-12"
 },
 {
  "n": 13,
  "title": "Pair Rust with Plaid",
  "paras": [
   "Rust and cream stay warm long after the holidays.",
   "A rust throw, a plaid pillow and a mug on a wood table dress this cream sofa.",
   "<ul><li>Add one plaid pillow and a chunky throw.</li><li>Put a tray with a mug and a candle on the coffee table.</li></ul>"
  ],
  "key": "winter-13"
 },
 {
  "n": 14,
  "title": "Hang Winter Landscape Art",
  "paras": [
   "Snow and trees suit the season without saying Christmas.",
   "Three frames of winter landscape art hang above this sofa, with a lantern nearby.",
   "Group three frames in matching wood for a cabin feel. Finish with a large lantern holding a battery candle."
  ],
  "key": "winter-14"
 },
 {
  "n": 15,
  "title": "Give Everyone a Window Chair",
  "paras": [
   "Every winter room needs a seat you actually want to sit in.",
   "A boucle armchair with a throw sits beside a window and a lamp here.",
   "<p><strong>Quick tip:</strong> Place it next to a window for daytime light and a lamp for evening.</p>",
   "Add a small side table about 16 inches wide for a mug and a book."
  ],
  "key": "winter-15"
 },
 {
  "n": 16,
  "title": "Make the Bed Chocolate and Cream",
  "paras": [
   "Dark brown on cream is richer than white on white. Cream bedding, brown pillows and a boucle bench dress this bed.",
   "Use three brown pillows and fold one chunky throw at the foot.",
   "A bench at the end adds a place to sit and a spot for a candle tray."
  ],
  "key": "winter-16"
 },
 {
  "n": 17,
  "title": "Hang Lined Linen Curtains",
  "paras": [
   "Curtains do real work in winter.",
   "Linen curtains are tied back beside a window and a lamp here. Lined linen blocks drafts and holds in heat while keeping the room bright.",
   "Hang the rod 4 to 6 inches above the window and let the panels reach the floor."
  ],
  "key": "winter-17"
 },
 {
  "n": 18,
  "title": "Give Each Shelf a Job",
  "paras": [
   "Bookshelves look best when every shelf has a different job.",
   "Books, a lamp, candles and baskets fill this wood bookshelf.",
   "<ul><li>Try books on top, a lamp in the middle and baskets below.</li><li>Add a family photo and leave a few inches empty on each shelf.</li></ul>"
  ],
  "key": "winter-18"
 },
 {
  "n": 19,
  "title": "Stack Plants on a Tiered Stand",
  "paras": [
   "<p><strong>Plants earn their space in winter, when there is less green outside.</strong> A bamboo stand with pothos and ferns sits beside this armchair.</p>",
   "<ul><li>A three-tier stand holds several in the footprint of one.</li><li>Keep it near a window and turn the pots a quarter turn each week.</li></ul>"
  ],
  "key": "winter-19"
 },
 {
  "n": 20,
  "title": "Fill a Bowl with Pinecones",
  "paras": [
   "Pinecones are free and look good until spring. A wooden bowl of pinecones and frosted greenery sits on this table.",
   "Bake them at 200°F for 45 minutes to remove insects and open the scales. Mix them with frosted faux pine for a table that needs no upkeep."
  ],
  "key": "winter-20"
 },
 {
  "n": 21,
  "title": "Gather Small Things on a Tray",
  "paras": [
   "A tray makes small things read as one piece.",
   "A candle, a small house and a cocoa mug share this round wooden tray.",
   "Keep the items under 10 inches tall.",
   "Combine one light source, one piece of greenery and one cozy object."
  ],
  "key": "winter-21"
 },
 {
  "n": 22,
  "title": "Fill a Big Basket in a Bare Corner",
  "paras": [
   "<p><strong>A big basket is the easiest way to decorate a bare corner.</strong> This wicker basket holds pine, ornaments, a snowman and a knit throw.</p>",
   "Fill it with pine stems and a throw so it looks full.",
   "Use a plastic pot liner inside to hold the stems upright."
  ],
  "key": "winter-22"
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
<p>A cozy winter home is built on light, texture and warm color, not on more things.</p>
<p>Start with lamps and candles, then add softness with throws, rugs and pillows, and finish with a few natural pieces.</p>
<p>Here are 22 ideas for living rooms, bedrooms and shelves, with the sizes and safety tips that make them work.</p>
${photo("hero")}

<h2>Five Rules for a Cozy Winter Home</h2>
<p><strong>Light low and warm.</strong> Use lamps with 2700K bulbs instead of one overhead light.</p>
<p><strong>Layer three textures.</strong> Boucle, knit and linen make a room feel soft.</p>
<p><strong>Stay in one color family.</strong> Cream, rust and deep green read warm together.</p>
<p><strong>Use flameless candles near fabric.</strong> You get the glow without the risk.</p>
<p><strong>Keep surfaces half open.</strong> Cozy still needs room to breathe.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Winter Decor Mistakes (and Fixes)</h2>
<p><strong>Relying on one bright light.</strong> Use several small lamps at the same color temperature.</p>
<p><strong>Piling on pillows.</strong> Four beat six.</p>
<p><strong>Placing real candles by blankets.</strong> Choose flameless candles on a timer.</p>
<p><strong>Ignoring the floor.</strong> A layered rug warms the whole room.</p>
<p>Start with the light, then add one layer of softness at a time. A room with warm lamps and one good throw already feels warmer.</p>
`;

module.exports = { body };
