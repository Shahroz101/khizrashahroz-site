// Body content for "27 White Christmas Decor Ideas That Feel Warm, Not Cold". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "white-christmas-decor-ideas";
const PRODUCT_DIR = "white-christmas-decor-ideas-products";

const PHOTOS = {
 "white-03": {
  "w": 1170,
  "h": 1748,
  "pin": "https://www.pinterest.com/pin/1102959765025091061/",
  "label": "Let a Flocked Tree Carry the Palette",
  "alt": "Flocked tree with champagne ornaments, snowflakes and ribbon"
 },
 "white-01": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/4597330899917427776/",
  "label": "Vary the Finish on White Ornaments",
  "alt": "White and clear glass ornaments with pearl and etched textures on a green tree"
 },
 "white-02": {
  "w": 768,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/579697783330549886/",
  "label": "Pour White Ribbon Down the Tree",
  "alt": "Christmas tree with white ribbon bows and white ornaments"
 },
 "white-25": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1040401951454398492/",
  "label": "Give the Bedroom a Slim White Tree",
  "alt": "Bedroom with a flocked tree, fur throw and gold pillows"
 },
 "white-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4606267706307926912/",
  "label": "Build a Low, Long Mantel Centerpiece",
  "alt": "Mantel arrangement with a white poinsettia, silver ornaments and pillar candles"
 },
 "white-05": {
  "w": 720,
  "h": 1080,
  "pin": "https://www.pinterest.com/pin/4433299629111028/",
  "label": "Let Glitter Stockings Do the Decorating",
  "alt": "Silver glitter stockings hung along a white mantel"
 },
 "white-06": {
  "w": 600,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/6544361953843423/",
  "label": "Choose Linen Stockings with Gold Names",
  "alt": "Linen stockings with gold embroidered names under a greenery garland"
 },
 "white-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/727401777341973497/",
  "label": "Group Nutcrackers in Odd Numbers",
  "alt": "Wooden nutcrackers beneath a flocked wreath on a white mantel"
 },
 "white-08": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/310959549297416507/",
  "label": "Drape a Feather Garland Across a Console",
  "alt": "Fluffy white garland draped over a console with candle holders and trees"
 },
 "white-09": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1067142074220446482/",
  "label": "Bank Snow Under a Ceramic Village",
  "alt": "White ceramic houses with lights on a console covered in faux snow"
 },
 "white-10": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/952229914959626054/",
  "label": "Put Frosted Branches in a Mercury Glass Vase",
  "alt": "Frosted branches with lights in a silver glass vase"
 },
 "white-14": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/16818198601869372/",
  "label": "Hang Light Ornaments from White Branches",
  "alt": "Tall glass vase of white branches with lights and hanging ornaments"
 },
 "white-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1122170432193780842/",
  "label": "Contain the Coffee Table on a Round Tray",
  "alt": "Round tray with cream trees, candle and stacked books on a coffee table"
 },
 "white-12": {
  "w": 720,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/105975397478921448/",
  "label": "Pair Candlesticks with a Reindeer Duo",
  "alt": "White reindeer, candlesticks and pine on a knit table runner"
 },
 "white-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/129408189282828403/",
  "label": "Repeat Tall, Narrow Shapes",
  "alt": "White nutcrackers with bottle brush trees on a wooden sideboard"
 },
 "white-15": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/573505333888494289/",
  "label": "Anchor Banister Garland Every Foot",
  "alt": "Frosted silver garland on a white staircase railing"
 },
 "white-16": {
  "w": 1638,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/205054589278188467/",
  "label": "Loop Paper Stars onto Greenery",
  "alt": "White paper star lanterns hanging from a greenery garland on stairs"
 },
 "white-17": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/101190322857834865/",
  "label": "Hang Swags, Not a Long Garland",
  "alt": "Swags of frosted greenery and silver ornaments on a staircase"
 },
 "white-18": {
  "w": 768,
  "h": 1364,
  "pin": "https://www.pinterest.com/pin/4591068061349525568/",
  "label": "Size the Wreath to the Door",
  "alt": "Frosted wreath with silver ornaments and white antlers on a wood door"
 },
 "white-19": {
  "w": 696,
  "h": 1114,
  "pin": "https://www.pinterest.com/pin/92464598594612317/",
  "label": "Hang a Lantern at Eye Level",
  "alt": "White lantern with a Merry Christmas message on a wooden post in the snow"
 },
 "white-20": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/259660734761314907/",
  "label": "Build a Cotton-Snow Village on the Windowsill",
  "alt": "Windowsill with cotton snow, small houses and trees"
 },
 "white-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/840906561716949104/",
  "label": "Light the Yard with Branch Trees",
  "alt": "Two lit branch trees in front of a white house with snow"
 },
 "white-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/134545107615178372/",
  "label": "Let Hurricane Candles Lead on a White Table",
  "alt": "White table runner with greenery and glass hurricane candles"
 },
 "white-23": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/279293614388941606/",
  "label": "Make a Silver Table with Tall Candlesticks",
  "alt": "Silver set table with tall glass candlesticks and a silver garland"
 },
 "white-24": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/366128644726527293/",
  "label": "Make One White Gingerbread House the Centerpiece",
  "alt": "White gingerbread house with silver trees on a table"
 },
 "white-26": {
  "w": 1600,
  "h": 2399,
  "pin": "https://www.pinterest.com/pin/120330621286976372/",
  "label": "Wrap Gifts in One Neutral Palette",
  "alt": "Gifts wrapped in kraft, white and grey papers with snowflake and bell accents"
 },
 "white-27": {
  "w": 1040,
  "h": 1384,
  "pin": "https://www.pinterest.com/pin/727120302379814230/",
  "label": "Vary Only the Details on Ivory Gifts",
  "alt": "Ivory gifts with satin bows, dried twig sprigs and small ornaments"
 },
 "hero": {
  "w": 1170,
  "h": 1748,
  "pin": "https://www.pinterest.com/pin/1102959765025091061/",
  "label": "Let a Flocked Tree Carry the Palette",
  "alt": "Flocked tree with champagne ornaments, snowflakes and ribbon"
 }
};

const PRODUCTS = {
 "white-03": [],
 "white-01": [],
 "white-02": [],
 "white-25": [],
 "white-04": [],
 "white-05": [],
 "white-06": [],
 "white-07": [],
 "white-08": [],
 "white-09": [],
 "white-10": [],
 "white-14": [],
 "white-11": [],
 "white-12": [],
 "white-13": [],
 "white-15": [],
 "white-16": [],
 "white-17": [],
 "white-18": [],
 "white-19": [],
 "white-20": [],
 "white-21": [],
 "white-22": [],
 "white-23": [],
 "white-24": [],
 "white-26": [],
 "white-27": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Let a Flocked Tree Carry the Palette",
  "paras": [
   "When the tree is already white, your ornaments only need to stay in the same quiet family.",
   "Champagne baubles, silver snowflakes and sheer ribbon sit on this flocked tree, and the oversized pieces give it scale.",
   "Flocking sheds, so slide a washable mat under the stand and clean up with a brush attachment.",
   "Warm white LEDs matter here. Cool ones turn the snowy branches slightly blue."
  ],
  "key": "white-03"
 },
 {
  "n": 2,
  "title": "Vary the Finish on White Ornaments",
  "paras": [
   "<p><strong>White ornaments vanish on green branches unless the surfaces differ.</strong> This tree mixes pearl-beaded, etched and clear glass baubles in one size range, so the set looks chosen and not random.</p>",
   "Put the biggest ones close to the trunk and the smallest toward the tips for depth.",
   "Go shatterproof if pets or kids can reach the lower branches."
  ],
  "key": "white-01"
 },
 {
  "n": 3,
  "title": "Pour White Ribbon Down the Tree",
  "paras": [
   "Ribbon is the cheapest way to make a tree look styled.",
   "Loops of wide white ribbon run from the top to the base here, with big bows and white ornaments filling the gaps.",
   "<ul><li>Wired ribbon about two and a half inches wide holds its shape. A seven-foot tree takes roughly ten yards.</li><li>Pin each loop with floral wire and add the bows last, once the flow is set.</li></ul>"
  ],
  "key": "white-02"
 },
 {
  "n": 4,
  "title": "Give the Bedroom a Slim White Tree",
  "paras": [
   "A small tree beside the bed changes the whole room without taking floor space.",
   "This bedroom pairs a flocked tree with a fur throw and gold pillows, so the white feels layered and not stark.",
   "A pre-lit tree around six feet tall is slim enough for most corners. Plug the lights into a timer so they switch off at night, and keep the throw soft for texture."
  ],
  "key": "white-25"
 },
 {
  "n": 5,
  "title": "Build a Low, Long Mantel Centerpiece",
  "paras": [
   "On a mantel, stretch the arrangement sideways and keep it low.",
   "A large white poinsettia anchors the middle here, flanked by silver ornaments, pinecones and pillar candles.",
   "<p><strong>Quick tip:</strong> Floral foam keeps the stems upright and hides under the ornaments.</p>",
   "Flocked branches are flammable, so choose flameless candles anywhere near them."
  ],
  "key": "white-04"
 },
 {
  "n": 6,
  "title": "Let Glitter Stockings Do the Decorating",
  "paras": [
   "When the stockings sparkle, the garland should stay quiet. Silver glitter stockings hang along a white mantel here, with a frosted garland and only a few ornaments to support them.",
   "Check the weight rating on stocking holders. A filled stocking can reach four or five pounds.",
   "A thin mantel needs a holder that grips, not one that just hooks over the edge."
  ],
  "key": "white-05"
 },
 {
  "n": 7,
  "title": "Choose Linen Stockings with Gold Names",
  "paras": [
   "Natural linen looks less craft-store than glitter and ages better.",
   "These linen stockings carry gold embroidered names and hang beneath a greenery garland, which gives the white a dark anchor. Steam them on low before hanging, because linen creases in the box.",
   "Clip each one to the mantel with its own holder so the weight spreads out."
  ],
  "key": "white-06"
 },
 {
  "n": 8,
  "title": "Group Nutcrackers in Odd Numbers",
  "paras": [
   "Odd numbers and mixed heights make a collection look gathered.",
   "Wooden nutcrackers stand beneath a flocked wreath on this white mantel, and their natural wood warms up all that snow.",
   "<ul><li>Run a flocked garland behind them and let both ends hang.</li><li>Use removable hooks to hold the garland so the paint stays clean.</li></ul>"
  ],
  "key": "white-07"
 },
 {
  "n": 9,
  "title": "Drape a Feather Garland Across a Console",
  "paras": [
   "<p><strong>Fluff is what flat white decor is missing.</strong> A soft white garland spills over this console with candle holders and small trees beside it.</p>",
   "<ul><li>Let one end fall lower than the other so it looks relaxed.</li><li>Tuck the ends behind a vase, and a silver votive nearby will bounce the light around.</li></ul>"
  ],
  "key": "white-08"
 },
 {
  "n": 10,
  "title": "Bank Snow Under a Ceramic Village",
  "paras": [
   "Quilt batting makes an inexpensive snow drift. White ceramic houses glow on a console covered in faux snow here, with trees tucked between them.",
   "Pull the batting into long mounds, set the houses in, and add bottle brush trees for height. Batting burns, so use LED lights inside the houses and never a real flame."
  ],
  "key": "white-09"
 },
 {
  "n": 11,
  "title": "Put Frosted Branches in a Mercury Glass Vase",
  "paras": [
   "Branches give you height for almost no money.",
   "Frosted stems with tiny lights rise from a silver glass vase here, and the metallic finish picks up every sparkle.",
   "Cut the branches 24 to 36 inches and spray them white.",
   "Weigh down the vase with sand or pebbles so tall stems cannot tip it."
  ],
  "key": "white-10"
 },
 {
  "n": 12,
  "title": "Hang Light Ornaments from White Branches",
  "paras": [
   "<p><strong>Hanging ornaments turn a vase of sticks into a mini tree.</strong> A tall glass vase holds white branches wrapped in lights, with small ornaments dangling from clear line.</p>",
   "Keep the baubles under two inches so the twigs do not bend.",
   "Hide the battery pack inside the vase, behind a few ornaments."
  ],
  "key": "white-14"
 },
 {
  "n": 13,
  "title": "Contain the Coffee Table on a Round Tray",
  "paras": [
   "A tray pulls a scattered table into one picture.",
   "Cream trees sit on stacked books with a single candle in a round tray here, and the view across the table stays open.",
   "<ul><li>Two or three books give height. Keep the groupings to odd numbers.</li><li>Add one candle and one piece of greenery, and stop there.</li></ul>"
  ],
  "key": "white-11"
 },
 {
  "n": 14,
  "title": "Pair Candlesticks with a Reindeer Duo",
  "paras": [
   "Different candle heights plus one animal pair make a mantel-quality vignette on a table.",
   "Wooden candlesticks, white reindeer and pine sprigs sit on a knit runner here.",
   "Figures around eight to ten inches fit a standard coffee table. Keep real flames a foot or more from the pine, or switch to flameless pillars."
  ],
  "key": "white-12"
 },
 {
  "n": 15,
  "title": "Repeat Tall, Narrow Shapes",
  "paras": [
   "Matching silhouettes make mixed pieces read as one collection.",
   "White nutcrackers and bottle brush trees stand together on this sideboard, with a single gold tree adding warmth.",
   "<p><strong>Quick tip:</strong> Slip a battery fairy-light strand underneath for glow.</p>",
   "Set it all on a runner so the wood stays scratch-free."
  ],
  "key": "white-13"
 },
 {
  "n": 16,
  "title": "Anchor Banister Garland Every Foot",
  "paras": [
   "A garland on a railing will sag unless it is fastened. Frosted silver garland follows the white rail on these stairs, and the silver-blue tint keeps things cool without feeling cold.",
   "Wire or zip-tie it every 12 to 18 inches and fluff it afterward.",
   "Buy it a little longer than the rail, because draping uses up length."
  ],
  "key": "white-15"
 },
 {
  "n": 17,
  "title": "Loop Paper Stars onto Greenery",
  "paras": [
   "Paper is the lightest decoration you can hang from a banister.",
   "White paper star lanterns dangle from a greenery garland here, and two sizes give the stairs depth. Attach them with twine so they sit evenly along the length.",
   "Paper warps in damp air, so keep this indoors."
  ],
  "key": "white-16"
 },
 {
  "n": 18,
  "title": "Hang Swags, Not a Long Garland",
  "paras": [
   "Two swags look lighter than a garland that runs the full length.",
   "Frosted greenery with silver ornaments sits at the newel post and partway up these stairs.",
   "<ul><li>Add pinecones and white poinsettias to match the palette.</li><li>Clip each swag to the railing so it cannot slide down.</li></ul>"
  ],
  "key": "white-17"
 },
 {
  "n": 19,
  "title": "Size the Wreath to the Door",
  "paras": [
   "<p><strong>A wreath works best when it covers about two-thirds of the door width.</strong> This frosted wreath has silver ornaments and white antlers, and it hangs well against the wood.</p>",
   "<ul><li>A 22- to 24-inch wreath fits a standard door.</li><li>Use an over-the-door hanger, not a nail, and add silver berries for sparkle.</li></ul>"
  ],
  "key": "white-18"
 },
 {
  "n": 20,
  "title": "Hang a Lantern at Eye Level",
  "paras": [
   "One lantern gives the entry real light. A white lantern with a holiday message hangs from a wooden post in the snow here.",
   "Put an LED candle with a timer inside so it lights each evening. Choose a closed top if rain will reach it, and a bracket rated for the weight."
  ],
  "key": "white-19"
 },
 {
  "n": 21,
  "title": "Build a Cotton-Snow Village on the Windowsill",
  "paras": [
   "A windowsill is the easiest place to stage a scene.",
   "Cotton batting, small houses and little trees sit along this sill, lit by a few battery lights.",
   "Cold glass causes condensation, so put the display on a tray to protect the wood.",
   "Keep the pieces small so they do not block daylight."
  ],
  "key": "white-20"
 },
 {
  "n": 22,
  "title": "Light the Yard with Branch Trees",
  "paras": [
   "<p><strong>Lit branch trees give a yard a snowy glow without a big install.</strong> Two of them stand before this white house, and the warm light reads soft against the snow.</p>",
   "Use outdoor-rated lights and cords, and stake the trees into the ground.",
   "A timer turns them on at dusk so you do not have to remember."
  ],
  "key": "white-21"
 },
 {
  "n": 23,
  "title": "Let Hurricane Candles Lead on a White Table",
  "paras": [
   "A plain white runner with a low greenery strip lets the candles shine.",
   "Three glass hurricanes stand on this table, with greenery running between them.",
   "<ul><li>Hurricanes at least eight inches tall look right in a group of three.</li><li>Choose unscented candles at the table so the fragrance does not compete with dinner.</li></ul>"
  ],
  "key": "white-22"
 },
 {
  "n": 24,
  "title": "Make a Silver Table with Tall Candlesticks",
  "paras": [
   "Tall, thin candlesticks are the one exception to the keep-it-low rule.",
   "This table pairs glass candlesticks of mixed heights with a low silver garland between them.",
   "Guests can see through the stems, so conversation still flows. Keep the garland close to the cloth so the candles stay the stars."
  ],
  "key": "white-23"
 },
 {
  "n": 25,
  "title": "Make One White Gingerbread House the Centerpiece",
  "paras": [
   "One house is plenty when it sits in the middle of the table.",
   "A white gingerbread house with silver trees decorates this setting.",
   "<p><strong>Quick tip:</strong> Use stiff royal icing and give the walls a full day to set before decorating.</p>",
   "Treat it as decor and keep it away from steam so the walls stay firm."
  ],
  "key": "white-24"
 },
 {
  "n": 26,
  "title": "Wrap Gifts in One Neutral Palette",
  "paras": [
   "Three papers in one palette look planned, not pieced together. Kraft, white print and grey dots appear here, tied with twine and finished with a paper snowflake and a small bell.",
   "Keep a stack of kraft tags nearby so every gift gets the same label.",
   "Neutral wrapping suits white decor because it blends into the scene."
  ],
  "key": "white-26"
 },
 {
  "n": 27,
  "title": "Vary Only the Details on Ivory Gifts",
  "paras": [
   "Using the same paper on every gift keeps the pile calm.",
   "Ivory boxes with satin bows are topped with dried twig sprigs and small ornaments in this stack. Spray the twigs white or leave them natural.",
   "Tie them on with ribbon so they come off easily."
  ],
  "key": "white-27"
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
<p>White Christmas decor goes wrong in one way: it turns flat and cold.</p>
<p>The fix is not more white. It is more texture, warmer light and one dark element to hold the eye.</p>
<p>Here are 27 white and cream ideas, from trees and mantels to stairs, tables and gifts, with the small tricks that keep each one cozy.</p>
${photo("hero")}

<h2>Five Rules for White Decor That Stays Warm</h2>
<p><strong>Choose one family of whites.</strong> Cream beside icy white looks like a mistake, so keep each room to warm or cool.</p>
<p><strong>Layer three textures.</strong> Velvet, feathers, glass and wood stop a single color from reading flat.</p>
<p><strong>Add a dark anchor.</strong> Greenery, a wood table or black iron gives the white something to stand against.</p>
<p><strong>Light it warm.</strong> Use 2700K bulbs and warm white strings. Cool light turns everything blue.</p>
<p><strong>Keep it clean.</strong> A lint roller and a microfiber cloth handle dust and fuzz before guests arrive.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common White Decor Mistakes (and Fixes)</h2>
<p><strong>Mixing cool white and warm cream.</strong> Pick one family and match your bulbs to it.</p>
<p><strong>Using only glossy surfaces.</strong> Add velvet, feathers, knit and wood so the room is not flat.</p>
<p><strong>Putting real candles near flocked branches.</strong> Use flameless candles beside any flocked or dry greenery.</p>
<p><strong>Too much silver.</strong> Balance it with gold, wood or greenery so the room does not feel icy.</p>
<p><strong>Hanging heavy pieces from thin wire.</strong> Check the weight and use proper hooks or holders.</p>
<p>You do not need all 27. Choose one focal point, such as the tree or the mantel, and repeat its palette in two or three smaller places. White decor works best when it is edited, and warm lights with one dark anchor will do more than another box of ornaments.</p>
`;

module.exports = { body };
