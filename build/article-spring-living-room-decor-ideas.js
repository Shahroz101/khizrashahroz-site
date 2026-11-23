// Body content for "29 Spring Living Room Decor Ideas That Brighten a Room Without a Big Budget". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "spring-living-room-decor-ideas";
const PRODUCT_DIR = "spring-living-room-decor-ideas-products";

const PHOTOS = {
 "spring-lr-01": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/162622236540707660/",
  "label": "Add Pastel Pillows to a White Sofa",
  "alt": "White sofa with pink and blue pillows and a bouquet on a wood table"
 },
 "spring-lr-02": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4601623371464607104/",
  "label": "Mix One Print with Two Solids",
  "alt": "Sofa with sage, blush and floral pillows and a pink throw"
 },
 "spring-lr-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1115977982698857412/",
  "label": "Let a Floral Sofa Be the Statement",
  "alt": "Floral sofa with a cream knit throw and shelves above"
 },
 "spring-lr-04": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1900024838934856/",
  "label": "Mix Gingham with Florals by Scale",
  "alt": "Cream sectional with red gingham, navy check and floral pillows"
 },
 "spring-lr-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4604015952829625408/",
  "label": "Paint the Room Sage",
  "alt": "Sage green living room with a green armchair and a patterned rug"
 },
 "spring-lr-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/415597871888694985/",
  "label": "Soften Gray with Lilac and Blush",
  "alt": "Gray sectional with lilac and cream pillows and a chunky knit throw"
 },
 "spring-lr-07": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4590716227785478528/",
  "label": "Give Each Pillow One Pastel",
  "alt": "Sofa with pink, yellow, blue and green pillows and a pale blue throw"
 },
 "spring-lr-08": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/4595782785298826880/",
  "label": "Keep Blankets in a Basket",
  "alt": "Sofa with sage and floral pillows and baskets of throws"
 },
 "spring-lr-09": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/304204149854452971/",
  "label": "Put a Tray on a Round Coffee Table",
  "alt": "Round wood coffee table with a woven tray, candles and tulips"
 },
 "spring-lr-10": {
  "w": 736,
  "h": 1106,
  "pin": "https://www.pinterest.com/pin/3729612269586424/",
  "label": "Add Sunshine with Yellow Pillows",
  "alt": "Cream sofa with yellow pillows and a round table with a candle and daisies"
 },
 "spring-lr-11": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4595430923352200256/",
  "label": "Leave Room for a Mug next to the Peonies",
  "alt": "Wood coffee table with peonies in a floral pitcher and a plate of pastries"
 },
 "spring-lr-12": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/688487861828962292/",
  "label": "Let Flowers Be the Color in a Neutral Room",
  "alt": "Bright neutral living room with a stone coffee table and a vase of flowers"
 },
 "spring-lr-13": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/90212798781977619/",
  "label": "Force Blossom Branches",
  "alt": "Glass vase of tulips on a coffee table with blossom branches behind"
 },
 "spring-lr-14": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/324188873202779463/",
  "label": "Slip a Jar into a Seagrass Basket",
  "alt": "Seagrass basket of white roses and greenery on a wooden table"
 },
 "spring-lr-15": {
  "w": 749,
  "h": 1123,
  "pin": "https://www.pinterest.com/pin/971299844664866751/",
  "label": "Soften a Rough Wood Table",
  "alt": "Rough wood coffee table with candles, books, a vase of flowers and a mug"
 },
 "spring-lr-16": {
  "w": 716,
  "h": 1072,
  "pin": "https://www.pinterest.com/pin/989736455634123978/",
  "label": "Go Bold with Pink and Orange",
  "alt": "Living room with a cloud-shaped coffee table, pink tulips and a flower pillow"
 },
 "spring-lr-17": {
  "w": 667,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/384705993199444939/",
  "label": "Use an Unused Fireplace as a Vase Stand",
  "alt": "White brick fireplace with a vase of pink tulips and a framed print on the mantel"
 },
 "spring-lr-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/14214555070140353/",
  "label": "Style a Bookcase in Rows",
  "alt": "White bookcase with bunnies, baskets, flowers and a Hello Spring sign"
 },
 "spring-lr-19": {
  "w": 1206,
  "h": 2082,
  "pin": "https://www.pinterest.com/pin/4605915902334324288/",
  "label": "Mix Old and New on a Built-In",
  "alt": "Built-in shelves with a basket of flowers, a bust and a framed lamb painting"
 },
 "spring-lr-20": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/33214116018723634/",
  "label": "Paper One Wall in Botanical Wallpaper",
  "alt": "Floral wallpaper behind four botanical frames above a sofa"
 },
 "spring-lr-21": {
  "w": 1152,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/1105352302333782979/",
  "label": "Hang Small Seascapes in a Row",
  "alt": "Paneled wall with three small seascape paintings above a floral sofa"
 },
 "spring-lr-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/788200372329436138/",
  "label": "Match Art to a Pillow Color",
  "alt": "Three yellow flower prints above a sofa with mustard pillows"
 },
 "spring-lr-23": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4592756905180010560/",
  "label": "Plan a Gallery Wall with Paper Templates",
  "alt": "Gallery wall of botanical prints in wood frames above a sofa"
 },
 "spring-lr-24": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/1008032329120714484/",
  "label": "Swap In a Set of Spring Flower Prints",
  "alt": "Wall of flower prints above a console with greenery"
 },
 "spring-lr-25": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4604297378931757440/",
  "label": "Center a Print between Twin Lamps",
  "alt": "Console with two lamps, a heron print, white flowers and a blue vase"
 },
 "spring-lr-26": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/999939923539474794/",
  "label": "Put Bulbs on the Window Ledge",
  "alt": "Window with floral curtains, hanging baskets and potted bulbs on the sill"
 },
 "spring-lr-27": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1091419290987591869/",
  "label": "Change the Mood with a Floral Rug",
  "alt": "Cream sofa with pink floral pillows, a quilt, a round table and a landscape painting"
 },
 "spring-lr-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/525302744060575084/",
  "label": "Try a Scalloped Floral Rug",
  "alt": "Wavy-edged floral rug under a round wooden coffee table"
 },
 "spring-lr-29": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1041809326331847198/",
  "label": "Hide Throws in Big Baskets",
  "alt": "Two large woven baskets with a throw and a magazine beside a sofa"
 },
 "hero": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/162622236540707660/",
  "label": "Add Pastel Pillows to a White Sofa",
  "alt": "White sofa with pink and blue pillows and a bouquet on a wood table"
 }
};

const PRODUCTS = {
 "spring-lr-01": [],
 "spring-lr-02": [],
 "spring-lr-03": [],
 "spring-lr-04": [],
 "spring-lr-05": [],
 "spring-lr-06": [],
 "spring-lr-07": [],
 "spring-lr-08": [],
 "spring-lr-09": [],
 "spring-lr-10": [],
 "spring-lr-11": [],
 "spring-lr-12": [],
 "spring-lr-13": [],
 "spring-lr-14": [],
 "spring-lr-15": [],
 "spring-lr-16": [],
 "spring-lr-17": [],
 "spring-lr-18": [],
 "spring-lr-19": [],
 "spring-lr-20": [],
 "spring-lr-21": [],
 "spring-lr-22": [],
 "spring-lr-23": [],
 "spring-lr-24": [],
 "spring-lr-25": [],
 "spring-lr-26": [],
 "spring-lr-27": [],
 "spring-lr-28": [],
 "spring-lr-29": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Add Pastel Pillows to a White Sofa",
  "paras": [
   "A white sofa is a blank canvas for spring.",
   "Pink and blue pillows and a bouquet on a wood table dress this white sofa.",
   "Add four pillows in pale pink, powder blue and cream.",
   "Choose zippered covers so you can wash them, because pastels show every mark."
  ],
  "key": "spring-lr-01"
 },
 {
  "n": 2,
  "title": "Mix One Print with Two Solids",
  "paras": [
   "<p><strong>Mix one print with two solids and the sofa looks pulled together.</strong> Sage, blush and floral pillows and a pink throw dress this sofa.</p>",
   "A small floral beside a sage and a blush cover works well.",
   "Place the largest 22-inch pillow at the back and work down to a 12 by 20 lumbar in front."
  ],
  "key": "spring-lr-02"
 },
 {
  "n": 3,
  "title": "Let a Floral Sofa Be the Statement",
  "paras": [
   "A floral sofa can be the whole statement.",
   "A floral sofa with a cream knit throw sits below shelves here.",
   "<ul><li>Keep the walls, rug and table plain so the pattern leads.</li><li>Use a cotton throw, not wool, for spring. It layers without heating you.</li></ul>"
  ],
  "key": "spring-lr-03"
 },
 {
  "n": 4,
  "title": "Mix Gingham with Florals by Scale",
  "paras": [
   "Checks and florals mix if the scale differs.",
   "Red gingham, navy check and floral pillows dress this cream sectional.",
   "Pair a big gingham with a tiny floral and a solid. Pull one color from the pillows into the centerpiece so the table ties in."
  ],
  "key": "spring-lr-04"
 },
 {
  "n": 5,
  "title": "Paint the Room Sage",
  "paras": [
   "Paint a living room sage and the rest of the palette follows.",
   "A sage green living room has a green armchair and a patterned rug.",
   "<p><strong>Quick tip:</strong> Add one armchair in the same green for contrast with a tan sofa.</p>",
   "Choose a rug with green in the pattern and the room looks designed from the floor up."
  ],
  "key": "spring-lr-05"
 },
 {
  "n": 6,
  "title": "Soften Gray with Lilac and Blush",
  "paras": [
   "Gray gets softer in spring with lilac and blush. Lilac and cream pillows and a chunky knit throw dress this gray sectional.",
   "Choose textures like boucle and chenille so the colors have depth.",
   "Keep a chunky blanket over one arm and rotate it out in warm weather."
  ],
  "key": "spring-lr-06"
 },
 {
  "n": 7,
  "title": "Give Each Pillow One Pastel",
  "paras": [
   "Four soft shades, one pillow each, make an easy spring rainbow.",
   "Pink, yellow, blue and green pillows and a pale blue throw dress this sofa. Pick the same saturation so nothing shouts.",
   "Fold a pale throw over the arm and add lily of the valley on the side table."
  ],
  "key": "spring-lr-07"
 },
 {
  "n": 8,
  "title": "Keep Blankets in a Basket",
  "paras": [
   "A big basket beside the sofa keeps blankets handy and the room tidy.",
   "Sage and floral pillows and baskets of throws sit by this sofa.",
   "<ul><li>Choose a basket 18 to 20 inches wide.</li><li>Rotate winter throws out and fill it with lighter cotton ones.</li></ul>"
  ],
  "key": "spring-lr-08"
 },
 {
  "n": 9,
  "title": "Put a Tray on a Round Coffee Table",
  "paras": [
   "<p><strong>Round tables are friendly in small rooms.</strong> A woven tray, candles and tulips sit on this round wood coffee table.</p>",
   "<ul><li>A tray in the center keeps objects from scattering.</li><li>A pitcher of tulips and two candles are enough. Add a small stack of books if the surface looks bare.</li></ul>"
  ],
  "key": "spring-lr-09"
 },
 {
  "n": 10,
  "title": "Add Sunshine with Yellow Pillows",
  "paras": [
   "Yellow is spring's easiest accent. Yellow pillows on a cream sofa and daisies on a round table brighten this room.",
   "Choose one saturated pillow and two paler ones. Cut daisies short and put them in a jar so they stay upright and fresh for a week."
  ],
  "key": "spring-lr-10"
 },
 {
  "n": 11,
  "title": "Leave Room for a Mug next to the Peonies",
  "paras": [
   "A coffee table is for using.",
   "Peonies in a floral pitcher and a plate of pastries sit on this wood coffee table.",
   "Leave room for a plate and a mug beside the vase.",
   "Peonies last about five days. Keep them cool and out of direct sunlight."
  ],
  "key": "spring-lr-11"
 },
 {
  "n": 12,
  "title": "Let Flowers Be the Color in a Neutral Room",
  "paras": [
   "<p><strong>In a cream room, flowers are the color.</strong> A bright neutral living room has a stone coffee table and a vase of flowers.</p>",
   "A mixed bunch in a white vase is plenty.",
   "Hang three prints at the same height and spacing above the sofa for calm."
  ],
  "key": "spring-lr-12"
 },
 {
  "n": 13,
  "title": "Force Blossom Branches",
  "paras": [
   "Branches add height for pennies.",
   "A glass vase of tulips sits in front of blossom branches on this coffee table.",
   "<ul><li>Cut cherry or crabapple stems in late winter and force them in warm water.</li><li>Set a low vase of tulips on the table and a tall branch vase on a side table behind.</li></ul>"
  ],
  "key": "spring-lr-13"
 },
 {
  "n": 14,
  "title": "Slip a Jar into a Seagrass Basket",
  "paras": [
   "A basket works as a vase when you slip a glass inside.",
   "White roses and greenery fill a seagrass basket on this wooden table.",
   "The stems stay put and the table stays dry. Mix white blooms with greenery so it reads as one soft shape."
  ],
  "key": "spring-lr-14"
 },
 {
  "n": 15,
  "title": "Soften a Rough Wood Table",
  "paras": [
   "A rough wood table needs soft things on it.",
   "Candles, books, a vase of flowers and a mug sit on this rough wood coffee table.",
   "<p><strong>Quick tip:</strong> Pair candles and a white vase with a stack of books.</p>",
   "Choose unscented candles to avoid fighting with the flowers."
  ],
  "key": "spring-lr-15"
 },
 {
  "n": 16,
  "title": "Go Bold with Pink and Orange",
  "paras": [
   "Not every spring room has to be pastel. A cloud-shaped coffee table, pink tulips and a flower pillow brighten this living room.",
   "An orange beanbag and tulips make a bolder palette work.",
   "Add a geometric rug to ground all the colors."
  ],
  "key": "spring-lr-16"
 },
 {
  "n": 17,
  "title": "Use an Unused Fireplace as a Vase Stand",
  "paras": [
   "An unused fireplace is a great place for flowers.",
   "A vase of pink tulips and a framed print sit by this white brick fireplace. Put a tall bunch inside the opening or on the hearth.",
   "On the mantel, keep to one print, two small vases and one candle."
  ],
  "key": "spring-lr-17"
 },
 {
  "n": 18,
  "title": "Style a Bookcase in Rows",
  "paras": [
   "Style a bookcase in rows.",
   "A white bookcase holds bunnies, baskets, flowers and a Hello Spring sign.",
   "<ul><li>Put taller baskets on top, books in the middle and small objects near the bottom.</li><li>Limit seasonal pieces to a third of the shelf so the rest stays everyday.</li></ul>"
  ],
  "key": "spring-lr-18"
 },
 {
  "n": 19,
  "title": "Mix Old and New on a Built-In",
  "paras": [
   "<p><strong>Mix old and new on a shelf.</strong> Built-in shelves hold a basket of flowers, a bust and a framed lamb painting here.</p>",
   "<ul><li>A small framed painting leaning against the back brings charm to a modern cabinet.</li><li>Vary heights: books stacked flat, a vase on top and a basket on a higher shelf.</li></ul>"
  ],
  "key": "spring-lr-19"
 },
 {
  "n": 20,
  "title": "Paper One Wall in Botanical Wallpaper",
  "paras": [
   "Wallpaper on one wall changes a whole room. Floral wallpaper sits behind four botanical frames above this sofa.",
   "Pick a soft botanical on cream so it works with any sofa. Hang four matching frames in a 2 by 2 grid, with 2 inches between them."
  ],
  "key": "spring-lr-20"
 },
 {
  "n": 21,
  "title": "Hang Small Seascapes in a Row",
  "paras": [
   "Wall panels hold small art well.",
   "Three small seascape paintings hang on a paneled wall above a floral sofa.",
   "Three small frames in a row at the same height make a quiet focal point.",
   "Mount a sconce above the center frame to add light without a lamp."
  ],
  "key": "spring-lr-21"
 },
 {
  "n": 22,
  "title": "Match Art to a Pillow Color",
  "paras": [
   "<p><strong>Match art to a pillow color and the sofa looks styled.</strong> Three yellow flower prints hang above a sofa with mustard pillows.</p>",
   "Mustard pillows echo the yellow in the prints.",
   "Hang the prints about 6 to 8 inches above the sofa back."
  ],
  "key": "spring-lr-22"
 },
 {
  "n": 23,
  "title": "Plan a Gallery Wall with Paper Templates",
  "paras": [
   "Big gallery walls need a plan.",
   "A gallery wall of botanical prints in wood frames hangs above this sofa.",
   "<ul><li>Lay the frames on the floor and trace paper templates before you nail anything.</li><li>Use frames in one wood tone with mixed print sizes and 2 inches between each.</li></ul>"
  ],
  "key": "spring-lr-23"
 },
 {
  "n": 24,
  "title": "Swap In a Set of Spring Flower Prints",
  "paras": [
   "A set of flower prints in matching frames is easy to buy and easy to swap.",
   "A wall of flower prints hangs above a console with greenery here.",
   "Hang them in a loose grid. Put a narrow console underneath with a plant and a stack of books."
  ],
  "key": "spring-lr-24"
 },
 {
  "n": 25,
  "title": "Center a Print between Twin Lamps",
  "paras": [
   "Matching lamps make a console feel finished.",
   "Two lamps frame a heron print above white flowers and a blue vase on this console.",
   "<p><strong>Quick tip:</strong> Put one lamp on each side and center a print between them.</p>",
   "Add a basket of white flowers and one blue and white vase for a classic touch."
  ],
  "key": "spring-lr-25"
 },
 {
  "n": 26,
  "title": "Put Bulbs on the Window Ledge",
  "paras": [
   "Potted hyacinths and primroses on a sill cost less than cut flowers and last for weeks. Floral curtains, hanging baskets and potted bulbs dress this window.",
   "Hang a small basket from the curtain rod for a second layer.",
   "Water both when the top soil feels dry."
  ],
  "key": "spring-lr-26"
 },
 {
  "n": 27,
  "title": "Change the Mood with a Floral Rug",
  "paras": [
   "A rug with a floral border changes the mood faster than paint.",
   "Pink floral pillows, a quilt and a round table sit on a rug in this cream room. Choose one with a cream ground so the room stays light.",
   "Put a round table on top and keep the books neat."
  ],
  "key": "spring-lr-27"
 },
 {
  "n": 28,
  "title": "Try a Scalloped Floral Rug",
  "paras": [
   "A scalloped rug is spring on the floor.",
   "A wavy-edged floral rug lies under a round wooden coffee table here.",
   "<ul><li>Keep the furniture simple so the pattern does the work.</li><li>Pick a rug at least 5 by 8 feet and leave the front legs of the sofa on it.</li></ul>"
  ],
  "key": "spring-lr-28"
 },
 {
  "n": 29,
  "title": "Hide Throws in Big Baskets",
  "paras": [
   "<p><strong>A pair of baskets by the sofa hides blankets and magazines.</strong> Two large woven baskets hold a throw and a magazine beside this sofa.</p>",
   "<ul><li>Pick two with different heights so they look collected.</li><li>Look for sturdy handles and a rounded base so they do not tip.</li></ul>"
  ],
  "key": "spring-lr-29"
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
<p>A spring living room does not need new furniture.</p>
<p>Swap a few pillows, add fresh flowers and change the art or rug, and the whole room feels lighter.</p>
<p>Here are 29 ideas that work on any budget, with the sizes and care tips that make each one last.</p>
${photo("hero")}

<h2>Five Rules for a Spring Living Room</h2>
<p><strong>Swap, don't add.</strong> Replace winter pieces with lighter ones.</p>
<p><strong>Use pastels in small doses.</strong> Four pillows and one throw are enough.</p>
<p><strong>Bring in something living.</strong> Flowers or branches freshen the room.</p>
<p><strong>Pick washable fabrics.</strong> Zippered covers and cotton throws are easy to refresh.</p>
<p><strong>Lighten the floor.</strong> A floral or pale rug changes the mood fast.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Spring Living Room Mistakes (and Fixes)</h2>
<p><strong>Overdoing pastels.</strong> Choose two colors and keep the rest neutral.</p>
<p><strong>Keeping winter throws.</strong> Rotate in cotton.</p>
<p><strong>Hanging art too high.</strong> Hang it 6 to 8 inches above the sofa.</p>
<p><strong>Crowding the coffee table.</strong> Leave room for a mug.</p>
<p>Start with pillows and flowers, then add a rug or art if you want more. A few small swaps change a room more than a big purchase.</p>
`;

module.exports = { body };
