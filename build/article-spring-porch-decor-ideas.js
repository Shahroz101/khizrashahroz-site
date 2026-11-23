// Body content for "25 Spring Porch Decor Ideas That Welcome Guests and Survive the Weather". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "spring-porch-decor-ideas";
const PRODUCT_DIR = "spring-porch-decor-ideas-products";

const PHOTOS = {
 "porch-01": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/593208582210978647/",
  "label": "Hang a Tulip Wreath with Ribbon Streamers",
  "alt": "Light blue door with a tulip wreath and ribbon streamers above pots of spring bulbs"
 },
 "porch-02": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1150036454864764382/",
  "label": "Match the Mat to a Sage Door",
  "alt": "Sage green door with a floral wreath, a welcome mat and potted tulips"
 },
 "porch-03": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/738308932707480131/",
  "label": "Set a Bench by the Door",
  "alt": "Porch with a pastel wreath, a wood bench, lanterns and potted tulips"
 },
 "porch-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/57491332741795056/",
  "label": "Group Planters in Three Sizes",
  "alt": "Black door with a wreath and three planters of olive, daisies and hydrangea"
 },
 "porch-05": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1124281494498554473/",
  "label": "Keep a Busy House Calm with a Plain Wreath",
  "alt": "White door with a eucalyptus wreath and two potted daisies"
 },
 "porch-06": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/9288742977698297/",
  "label": "Prop a Vintage Bike by the Door",
  "alt": "Bicycle with a basket of roses in front of a white door with a wreath"
 },
 "porch-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/50947039529625469/",
  "label": "Add a Cream Bike and a Watering Can",
  "alt": "Cream bicycle with daisies in a basket in front of a green door"
 },
 "porch-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/767230486539290076/",
  "label": "Pair White Rockers with Yellow Pillows",
  "alt": "White rocking chairs with yellow pillows and ferns on a porch"
 },
 "porch-09": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/384354149471816245/",
  "label": "Give the Rocker a Side Table",
  "alt": "White rocking chair with a plaid throw beside a table with tulips and a lantern"
 },
 "porch-10": {
  "w": 864,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/622200504822429776/",
  "label": "Plant Lemon Topiaries by the Door",
  "alt": "White wicker loveseat with lemon pillows, a glass table and lemon trees"
 },
 "porch-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/893823857331725956/",
  "label": "Use Crates as Planters",
  "alt": "Wood bench with plaid pillows beside a crate planter and hanging pots"
 },
 "porch-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/96405248268421560/",
  "label": "Stay Safe with Blue and White",
  "alt": "Wicker sofa with blue pillows, large blue and white pots and a patterned rug"
 },
 "porch-13": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/4592897644089670720/",
  "label": "Hang an Egg Chair under String Lights",
  "alt": "Porch with a hanging egg chair with pink cushions and string lights"
 },
 "porch-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/622200504822448021/",
  "label": "Surround a Porch Swing with Tulips",
  "alt": "Porch swing with pillows and a throw surrounded by pots of tulips"
 },
 "porch-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1106337464742192522/",
  "label": "Dress the Swing with a Gingham Cushion",
  "alt": "Porch swing with a green gingham cushion and a yellow pitcher of flowers"
 },
 "porch-16": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1196337404141641/",
  "label": "Dress a Weathered White Bench",
  "alt": "White porch bench with floral pillows, a flower wreath and baskets of daisies"
 },
 "porch-17": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/311803974224722089/",
  "label": "Hang Geraniums in Wicker Baskets",
  "alt": "Wicker hanging baskets of red petunias on iron brackets"
 },
 "porch-18": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1040542688927338507/",
  "label": "Build Structure with Boxwood Spheres",
  "alt": "Porch with boxwood spheres, pink flower baskets and hanging baskets with white curtains"
 },
 "porch-19": {
  "w": 864,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/168533211050731766/",
  "label": "Set Lavender and Daisies on the Bench",
  "alt": "Painted bench with baskets of lavender and pots of daisies"
 },
 "porch-20": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/985231164601343/",
  "label": "Plant Tulips in a Watering Can",
  "alt": "Galvanized watering can filled with tulips on a porch floor"
 },
 "porch-21": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/988892030691345921/",
  "label": "Line Up Galvanized Buckets",
  "alt": "Galvanized buckets filled with purple and orange tulips on a porch"
 },
 "porch-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/34340015906610317/",
  "label": "Make a Potting Bench Display",
  "alt": "White potting bench with daffodils, watering cans and a framed print"
 },
 "porch-23": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/4593812462299977792/",
  "label": "Use Lanterns for Height",
  "alt": "Porch with metal lanterns and potted roses on a stoop"
 },
 "porch-24": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1477812375161088/",
  "label": "Plant a Blossom Tree on a Balcony",
  "alt": "Narrow balcony with a flowering tree, a bistro set and string lights"
 },
 "porch-25": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/988892030691345921/",
  "label": "Stack Herbs on a Ladder Shelf",
  "alt": "White ladder plant stand with potted herbs and flowers on a porch"
 },
 "hero": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/593208582210978647/",
  "label": "Hang a Tulip Wreath with Ribbon Streamers",
  "alt": "Light blue door with a tulip wreath and ribbon streamers above pots of spring bulbs"
 }
};

const PRODUCTS = {
 "porch-01": [],
 "porch-02": [],
 "porch-03": [],
 "porch-04": [],
 "porch-05": [],
 "porch-06": [],
 "porch-07": [],
 "porch-08": [],
 "porch-09": [],
 "porch-10": [],
 "porch-11": [],
 "porch-12": [],
 "porch-13": [],
 "porch-14": [],
 "porch-15": [],
 "porch-16": [],
 "porch-17": [],
 "porch-18": [],
 "porch-19": [],
 "porch-20": [],
 "porch-21": [],
 "porch-22": [],
 "porch-23": [],
 "porch-24": [],
 "porch-25": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang a Tulip Wreath with Ribbon Streamers",
  "paras": [
   "A wreath with ribbon tails gets noticed from the sidewalk.",
   "A tulip wreath with ribbon streamers hangs above pots of spring bulbs on this light blue door.",
   "Let the ribbons hang 18 to 24 inches so they move in a breeze.",
   "Surround the door with pots of hyacinths, violas and daffodils in odd numbers."
  ],
  "key": "porch-01"
 },
 {
  "n": 2,
  "title": "Match the Mat to a Sage Door",
  "paras": [
   "<p><strong>A green door goes with every spring color.</strong> A floral wreath, a welcome mat and potted tulips dress this sage green door.</p>",
   "Pick a doormat in the same palette and the entry looks planned.",
   "Choose a mat at least 24 by 36 inches, because a smaller one looks lost on a standard porch."
  ],
  "key": "porch-02"
 },
 {
  "n": 3,
  "title": "Set a Bench by the Door",
  "paras": [
   "A bench next to the door gives guests somewhere to set a bag.",
   "A pastel wreath, wood bench, lanterns and potted tulips dress this porch.",
   "<ul><li>Add two pillows in outdoor fabric and a lantern with a battery candle.</li><li>Hang the wreath on a hook, not a nail, so you do not leave holes in the glass frame.</li></ul>"
  ],
  "key": "porch-03"
 },
 {
  "n": 4,
  "title": "Group Planters in Three Sizes",
  "paras": [
   "Planter groupings look best in threes at different heights.",
   "Three planters of olive, daisies and hydrangea stand by this black door with a wreath.",
   "Use a tall pot, a medium one and a low basket. Put a jute doormat in front and check that the planters do not block the door swing."
  ],
  "key": "porch-04"
 },
 {
  "n": 5,
  "title": "Keep a Busy House Calm with a Plain Wreath",
  "paras": [
   "When the house is already busy, a plain wreath is enough.",
   "A round eucalyptus wreath and two potted daisies dress this white door.",
   "<p><strong>Quick tip:</strong> A round eucalyptus wreath with a pot or two on the floor feels calm.</p>",
   "Faux eucalyptus will not brown in the sun, so it can hang until summer."
  ],
  "key": "porch-05"
 },
 {
  "n": 6,
  "title": "Prop a Vintage Bike by the Door",
  "paras": [
   "A bike with a basket of flowers is a cheap prop and an instant focal point. A bicycle with a basket of roses stands before a white door with a wreath.",
   "Prop it by the door with the kickstand down.",
   "Put the flowers in a jar inside the basket so they stay fresh and the wicker stays dry."
  ],
  "key": "porch-06"
 },
 {
  "n": 7,
  "title": "Add a Cream Bike and a Watering Can",
  "paras": [
   "A pale bike with a small wreath is quiet and charming.",
   "A cream bicycle with daisies in a basket stands before a green door. Keep the rest of the porch plain.",
   "Add a watering can on the floor and a pair of gloves for a gardening feel."
  ],
  "key": "porch-07"
 },
 {
  "n": 8,
  "title": "Pair White Rockers with Yellow Pillows",
  "paras": [
   "White rockers and yellow pillows look like spring from the street.",
   "White rocking chairs with yellow pillows and ferns line this porch.",
   "<ul><li>Choose outdoor-rated cushions so a shower will not ruin them.</li><li>Hang a Boston fern at one end and mist it on dry days.</li></ul>"
  ],
  "key": "porch-08"
 },
 {
  "n": 9,
  "title": "Give the Rocker a Side Table",
  "paras": [
   "<p><strong>A rocker with a small table is a complete seating spot.</strong> A white rocking chair with a plaid throw sits beside a table of tulips and a lantern here.</p>",
   "<ul><li>Choose a table about 18 inches wide that holds a mug and a lantern.</li><li>Use a throw you do not mind washing, since porch air is damp and fabric gets musty.</li></ul>"
  ],
  "key": "porch-09"
 },
 {
  "n": 10,
  "title": "Plant Lemon Topiaries by the Door",
  "paras": [
   "Lemon decor is the easy bridge between spring and summer. A white wicker loveseat with lemon pillows, a glass table and lemon trees fills this porch.",
   "Pair yellow-print pillows with a potted lemon tree on each side of the door. Bring citrus trees in if nights drop below 35°F."
  ],
  "key": "porch-10"
 },
 {
  "n": 11,
  "title": "Use Crates as Planters",
  "paras": [
   "Old crates make cheap planters.",
   "A plaid bench sits beside a crate planter and hanging pots here.",
   "Line them with landscape fabric and fill with herbs and flowers.",
   "Hang small pots at different heights beside the window for a layered look."
  ],
  "key": "porch-11"
 },
 {
  "n": 12,
  "title": "Stay Safe with Blue and White",
  "paras": [
   "<p><strong>Blue and white is the safest porch palette.</strong> A wicker sofa with blue pillows, large blue and white pots and a patterned rug fills this porch.</p>",
   "Add large pots of white flowers beside the sofa.",
   "Choose a polypropylene rug so it can be hosed down after a storm."
  ],
  "key": "porch-12"
 },
 {
  "n": 13,
  "title": "Hang an Egg Chair under String Lights",
  "paras": [
   "A hanging chair adds fun to a porch.",
   "A hanging egg chair with pink cushions sits under string lights here.",
   "<ul><li>Mount it into a joist or beam rated for at least 300 pounds.</li><li>String lights overhead make evenings feel special. Use outdoor-rated strands.</li></ul>"
  ],
  "key": "porch-13"
 },
 {
  "n": 14,
  "title": "Surround a Porch Swing with Tulips",
  "paras": [
   "A swing needs one thing before decor: strong chains and hooks.",
   "A porch swing with pillows and a throw is surrounded by pots of tulips here.",
   "Check the chains and hooks each spring before you sit. Surround the swing with buckets of tulips and drape a throw over one arm."
  ],
  "key": "porch-14"
 },
 {
  "n": 15,
  "title": "Dress the Swing with a Gingham Cushion",
  "paras": [
   "A small touch like a pitcher of flowers is enough to dress a swing.",
   "A green gingham cushion and a yellow pitcher of flowers sit on this swing.",
   "<p><strong>Quick tip:</strong> Put the pitcher on a tray so it does not tip.</p>",
   "Pick a ruffled gingham cushion in outdoor fabric for a cottage feel."
  ],
  "key": "porch-15"
 },
 {
  "n": 16,
  "title": "Dress a Weathered White Bench",
  "paras": [
   "Weathered white wood is a perfect backdrop for spring. A white porch bench has floral pillows, a wreath and baskets of daisies here.",
   "Keep the bench simple and add two floral pillows.",
   "Use baskets of daisies on the floor and a flower wreath on the door."
  ],
  "key": "porch-16"
 },
 {
  "n": 17,
  "title": "Hang Geraniums in Wicker Baskets",
  "paras": [
   "Hanging baskets lift color off the ground.",
   "Wicker hanging baskets of red petunias hang on iron brackets here. Use brackets rated for the weight of a wet basket, about 15 pounds.",
   "Water them daily in wind, since they dry out faster than pots on the floor."
  ],
  "key": "porch-17"
 },
 {
  "n": 18,
  "title": "Build Structure with Boxwood Spheres",
  "paras": [
   "Boxwood balls give a porch structure that lasts all year.",
   "Boxwood spheres, pink flower baskets and white curtains dress this porch.",
   "<ul><li>Pair them with seasonal baskets of flowers.</li><li>Hang sheer outdoor curtains between the posts for softness and shade.</li></ul>"
  ],
  "key": "porch-18"
 },
 {
  "n": 19,
  "title": "Set Lavender and Daisies on the Bench",
  "paras": [
   "<p><strong>Lavender thrives in sun and poor soil, so it suits a bright porch.</strong> Baskets of lavender and pots of daisies sit on this painted bench.</p>",
   "<ul><li>Plant it in a terracotta pot or a lined basket.</li><li>Set daisies in small clay pots on the floor to add a second layer.</li></ul>"
  ],
  "key": "porch-19"
 },
 {
  "n": 20,
  "title": "Plant Tulips in a Watering Can",
  "paras": [
   "A watering can doubles as a planter. A galvanized watering can fills with tulips on this porch floor.",
   "Drill a few holes in the bottom and set a nursery pot inside. Choose a mix of red, orange and pink tulips for the best color from a distance."
  ],
  "key": "porch-20"
 },
 {
  "n": 21,
  "title": "Line Up Galvanized Buckets",
  "paras": [
   "Buckets are the cheapest big planters.",
   "Galvanized buckets of purple and orange tulips sit on this porch.",
   "Galvanized ones suit a farmhouse porch and hold bulbs well.",
   "Plant in autumn, or buy forced bulbs in pots and drop them in now."
  ],
  "key": "porch-21"
 },
 {
  "n": 22,
  "title": "Make a Potting Bench Display",
  "paras": [
   "<p><strong>A potting bench makes a seasonal display and a place to plant.</strong> Daffodils, watering cans and a framed print dress this white potting bench.</p>",
   "Keep it near a spigot if you can.",
   "Use a striped outdoor runner under it to bring the yellow to the floor."
  ],
  "key": "porch-22"
 },
 {
  "n": 23,
  "title": "Use Lanterns for Height",
  "paras": [
   "Lanterns add height when you cannot use a table.",
   "Metal lanterns and potted roses sit on this porch stoop.",
   "<ul><li>Group two on the floor and one hanging.</li><li>Use battery candles so wind does not blow them out.</li></ul>"
  ],
  "key": "porch-23"
 },
 {
  "n": 24,
  "title": "Plant a Blossom Tree on a Balcony",
  "paras": [
   "A narrow balcony can hold a bistro table and one big plant.",
   "A flowering tree, a bistro set and string lights fill this narrow balcony.",
   "A potted flowering tree gives height. Choose a faux tree if wind is strong at that height, or add a heavy base."
  ],
  "key": "porch-24"
 },
 {
  "n": 25,
  "title": "Stack Herbs on a Ladder Shelf",
  "paras": [
   "A ladder shelf displays many small pots in a small footprint.",
   "A white ladder plant stand holds potted herbs and flowers on this porch.",
   "<p><strong>Quick tip:</strong> Put sun-loving herbs on top and shade plants lower.</p>",
   "Anchor it to the wall with a bracket if the porch is windy."
  ],
  "key": "porch-25"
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
<p>A spring porch has to be pretty and tough, because the weather swings from sun to rain in a day.</p>
<p>So choose outdoor fabrics, secure hanging pieces and plant things that like the light you have.</p>
<p>Here are 25 ideas, from doors and seating to planters and balconies, with the sizes that make them work.</p>
${photo("hero")}

<h2>Five Rules for a Spring Porch</h2>
<p><strong>Use outdoor fabrics.</strong> Cushions and rugs should handle rain.</p>
<p><strong>Anchor everything.</strong> Wind finds loose pots and signs.</p>
<p><strong>Plant for your light.</strong> Choose shade plants for covered porches and sun lovers for open ones.</p>
<p><strong>Group in threes.</strong> Vary pot heights for a layered look.</p>
<p><strong>Check hardware.</strong> Chains, hooks and brackets should be rated for the load.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Spring Porch Mistakes (and Fixes)</h2>
<p><strong>Using indoor cushions.</strong> Choose outdoor-rated fabric.</p>
<p><strong>Overwatering baskets.</strong> Check the soil before you water.</p>
<p><strong>Blocking the door swing.</strong> Keep planters clear of the door.</p>
<p><strong>Forgetting the doormat.</strong> Choose one at least 24 by 36 inches.</p>
<p>Start with the door and one seat, then add planters in threes. A porch that is easy to sit on will get used all spring.</p>
`;

module.exports = { body };
