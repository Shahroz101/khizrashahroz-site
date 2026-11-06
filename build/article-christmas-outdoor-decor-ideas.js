// Body content for "22 Christmas Outdoor Decor Ideas That Survive Wind, Snow and Rain". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "christmas-outdoor-decor-ideas";
const PRODUCT_DIR = "christmas-outdoor-decor-ideas-products";

const PHOTOS = {
 "outdoor-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592897670621878656/",
  "label": "Frame the Door with Matching Garlands",
  "alt": "Black front door framed with berry garland, wreath and red poinsettias"
 },
 "outdoor-02": {
  "w": 1282,
  "h": 1891,
  "pin": "https://www.pinterest.com/pin/25051341672447803/",
  "label": "Stage the Door in Three Levels",
  "alt": "Wooden door with berry wreath, small lit tree and red gift boxes"
 },
 "outdoor-03": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/977140450430873770/",
  "label": "Match a Formal House with Gold and White",
  "alt": "Front entry with gold ribbon garland, white poinsettias and gold lanterns"
 },
 "outdoor-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1150036454880909831/",
  "label": "Put a Lit Tree on a Stool by the Door",
  "alt": "Small lit Christmas tree in a pail on a white stool beside a lantern"
 },
 "outdoor-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/79587118411378067/",
  "label": "Go Oversized at the Step",
  "alt": "Three oversized Christmas ornaments on a front step"
 },
 "outdoor-06": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4599653034889660480/",
  "label": "Wrap the Porch Rail with Garland and Velvet Bows",
  "alt": "White porch rail wrapped with garland and red velvet bows"
 },
 "outdoor-07": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4602115989343842880/",
  "label": "Weave Warm Lights Through the Rail Garland",
  "alt": "Porch rail and stair garland with warm white lights"
 },
 "outdoor-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/333970128638232125/",
  "label": "Keep Steep Steps Clear",
  "alt": "Snowy brick steps with garland on railings and red poinsettias"
 },
 "outdoor-09": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/572731277635250976/",
  "label": "Outline the Roof and Add Glowing Deer",
  "alt": "White porch with roofline lights and glowing deer figures in the snow"
 },
 "outdoor-10": {
  "w": 648,
  "h": 1199,
  "pin": "https://www.pinterest.com/pin/4607534340203550272/",
  "label": "Overfill a Planter with Berries and Frosted Greens",
  "alt": "Black planter with red berries and frosted evergreen stems"
 },
 "outdoor-11": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/4603875170613383744/",
  "label": "Add Height with Red Twigs",
  "alt": "Stone urn with mixed evergreens and red twigs"
 },
 "outdoor-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/557320522663677476/",
  "label": "Decorate the Window Like the Door",
  "alt": "Window with a greenery wreath and a window box with ornaments"
 },
 "outdoor-13": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/739645938848323870/",
  "label": "Reuse Summer Window Boxes",
  "alt": "Dark green window box filled with evergreens and red berry branches"
 },
 "outdoor-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/104849497571400501/",
  "label": "Fill Lanterns with Pinecones and Greens",
  "alt": "Black lanterns with candles, pinecones and greenery on a stoop"
 },
 "outdoor-15": {
  "w": 1600,
  "h": 2000,
  "pin": "https://www.pinterest.com/pin/31103053673413617/",
  "label": "Light the Path with Spiral Trees",
  "alt": "Spiral light trees lining a stone walkway"
 },
 "outdoor-16": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/412994228350881654/",
  "label": "Drape Net Lights over Low Shrubs",
  "alt": "Evergreen shrubs wrapped in warm lights beside a snowy bed"
 },
 "outdoor-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/840906561716949104/",
  "label": "Wrap Bare Trees from the Base Up",
  "alt": "Bare trees wrapped in warm white lights in front of a white house"
 },
 "outdoor-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4602890005123838528/",
  "label": "Line the Walk with Candy Canes",
  "alt": "Lit candy cane stakes along a snowy walkway"
 },
 "outdoor-19": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/88101736457558032/",
  "label": "Cut Plywood Reindeer for the Lawn",
  "alt": "White wooden reindeer cutouts with fairy lights in a front yard"
 },
 "outdoor-20": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1102959765024930067/",
  "label": "Lean a Vintage Sled by the Door",
  "alt": "Flocked tree and wooden sled beside a black front door"
 },
 "outdoor-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4607745479380878912/",
  "label": "Put a Full Tree on the Patio",
  "alt": "Decorated Christmas tree on a deck beneath string lights"
 },
 "outdoor-22": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/476326098115613544/",
  "label": "Make the Patio Comfortable Enough to Use",
  "alt": "Covered patio seating with plaid throws and a candle centerpiece"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592897670621878656/",
  "label": "Frame the Door with Matching Garlands",
  "alt": "Black front door framed with berry garland, wreath and red poinsettias"
 }
};

const PRODUCTS = {
 "outdoor-01": [],
 "outdoor-02": [],
 "outdoor-03": [],
 "outdoor-05": [],
 "outdoor-04": [],
 "outdoor-06": [],
 "outdoor-07": [],
 "outdoor-08": [],
 "outdoor-09": [],
 "outdoor-10": [],
 "outdoor-11": [],
 "outdoor-12": [],
 "outdoor-13": [],
 "outdoor-14": [],
 "outdoor-15": [],
 "outdoor-16": [],
 "outdoor-17": [],
 "outdoor-18": [],
 "outdoor-19": [],
 "outdoor-20": [],
 "outdoor-21": [],
 "outdoor-22": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Frame the Door with Matching Garlands",
  "paras": [
   "A garland down both sides turns the door into the focal point of the whole facade.",
   "Berry garland, a wreath and red poinsettias surround this black door here.",
   "Buy two matching lengths and hang them from hooks screwed into the trim, not stuck to brick.",
   "A pot of poinsettias on each side and a red doormat finish the entry."
  ],
  "key": "outdoor-01"
 },
 {
  "n": 2,
  "title": "Stage the Door in Three Levels",
  "paras": [
   "<p><strong>Think of the door as a small stage with height at every level.</strong> A berry wreath at eye level, a small lit tree and red boxes at the base fill this wooden door without crowding the step.</p>",
   "Leave the boxes empty or wrap them in plastic.",
   "Real gifts on a porch invite trouble, and weather ruins the paper."
  ],
  "key": "outdoor-02"
 },
 {
  "n": 3,
  "title": "Match a Formal House with Gold and White",
  "paras": [
   "If the house is formal, the decor should be too.",
   "Gold ribbon, white poinsettias and gold lanterns suit this entry.",
   "<ul><li>Keep the palette to two colors plus greenery.</li><li>Any more and the look turns from elegant to cluttered.</li></ul>"
  ],
  "key": "outdoor-03"
 },
 {
  "n": 4,
  "title": "Put a Lit Tree on a Stool by the Door",
  "paras": [
   "A small tree on a stool brings height to a shallow entry.",
   "This lit tree stands in a pail on a white stool beside a lantern.",
   "Choose a stool that sits below the door handle so the display never blocks it. Run the cord behind and tape it flat with an outdoor cord cover so nobody trips."
  ],
  "key": "outdoor-05"
 },
 {
  "n": 5,
  "title": "Go Oversized at the Step",
  "paras": [
   "Giant ornaments carry across a yard where small ones disappear.",
   "Three large baubles in different sizes sit on this front step.",
   "<p><strong>Quick tip:</strong> Look for weatherproof inflatable or shatter-proof plastic 20 inches or larger.</p>",
   "Weigh each one with a bag of sand inside, or stake it, so wind cannot roll it away."
  ],
  "key": "outdoor-04"
 },
 {
  "n": 6,
  "title": "Wrap the Porch Rail with Garland and Velvet Bows",
  "paras": [
   "A rail is the cheapest way to cover a lot of porch. This white rail carries garland and big red velvet bows.",
   "A 9-foot garland usually fits one side of a standard rail.",
   "Use 4-inch wired ribbon for the bows. It keeps its shape in damp weather, while plain ribbon droops fast."
  ],
  "key": "outdoor-06"
 },
 {
  "n": 7,
  "title": "Weave Warm Lights Through the Rail Garland",
  "paras": [
   "Lights make a garland look full.",
   "Warm white lights glow through the garland on this porch rail and stair. Thread the string through the greenery before hanging it, with the plug end toward your outlet.",
   "Keep the strand off the walking surface and decorate the rail only."
  ],
  "key": "outdoor-07"
 },
 {
  "n": 8,
  "title": "Keep Steep Steps Clear",
  "paras": [
   "Steep stairs need decor that stays out of the way.",
   "Garland climbs both railings of these snowy brick steps, with red poinsettias at the ends.",
   "<ul><li>Place pots on the lowest and highest steps only, and keep them off the center path.</li><li>Salt the treads, because snow and ice make steps slick.</li></ul>"
  ],
  "key": "outdoor-08"
 },
 {
  "n": 9,
  "title": "Outline the Roof and Add Glowing Deer",
  "paras": [
   "<p><strong>A bright roofline defines the house from the street.</strong> Roofline lights and two lit deer glow on this white porch in the snow.</p>",
   "<ul><li>Use clips made for your gutter or shingle type, not nails.</li><li>Stake the deer down on windy nights and plug into a GFCI outlet.</li></ul>"
  ],
  "key": "outdoor-09"
 },
 {
  "n": 10,
  "title": "Overfill a Planter with Berries and Frosted Greens",
  "paras": [
   "Pack the pot, then add more. Red berries and frosted evergreens fill this black planter.",
   "Start with greens, then add berries and ornaments. Faux stems pushed into floral foam survive a hard freeze, and real greens set in damp soil also work."
  ],
  "key": "outdoor-10"
 },
 {
  "n": 11,
  "title": "Add Height with Red Twigs",
  "paras": [
   "Tall red twigs are the cheapest way to add height to a planter.",
   "Mixed evergreens and red twigs fill this stone urn.",
   "Cut the twigs two to three times the height of the pot.",
   "Mix at least three kinds of greens, since different needle shapes look natural, and expect four to six weeks in the cold."
  ],
  "key": "outdoor-11"
 },
 {
  "n": 12,
  "title": "Decorate the Window Like the Door",
  "paras": [
   "<p><strong>Windows read as part of the facade, so style them to match.</strong> A wreath hangs above a window box with ornaments here.</p>",
   "Hang the wreath from a hook with a ribbon loop.",
   "Use faux greens in the box if it faces hot afternoon sun, since real ones dry out fast."
  ],
  "key": "outdoor-12"
 },
 {
  "n": 13,
  "title": "Reuse Summer Window Boxes",
  "paras": [
   "Do not throw away summer window boxes.",
   "Evergreens and red berry branches fill a deep green box here.",
   "<ul><li>Pull the old plants, keep the soil and push cut stems in about six inches.</li><li>Pressed in deep, the arrangement stays upright in wind.</li></ul>"
  ],
  "key": "outdoor-13"
 },
 {
  "n": 14,
  "title": "Fill Lanterns with Pinecones and Greens",
  "paras": [
   "Lanterns hold light, greenery and height all at once.",
   "Black lanterns with candles, pinecones and greenery sit on this stoop.",
   "Choose battery candles on a timer, since real flames blow out in wind. Fill the bottom with pinecones so the base looks full."
  ],
  "key": "outdoor-14"
 },
 {
  "n": 15,
  "title": "Light the Path with Spiral Trees",
  "paras": [
   "Path lighting is decor and safety together.",
   "Spiral light trees line this stone walkway.",
   "<p><strong>Quick tip:</strong> Space stake lights about 3 feet apart so the walk is evenly lit.</p>",
   "Solar versions need direct daytime sun, while wired ones are brighter and steadier in short December days."
  ],
  "key": "outdoor-15"
 },
 {
  "n": 16,
  "title": "Drape Net Lights over Low Shrubs",
  "paras": [
   "Net lights are the quick way to light a hedge, and they come off easily in January. Evergreen shrubs glow in warm light beside a snowy bed here.",
   "Drape the net and push the ends gently into the branches. Count about 1 foot of net per 2 feet of shrub width.",
   "Leave the plug at the base and cover the connection with a weatherproof cap."
  ],
  "key": "outdoor-16"
 },
 {
  "n": 17,
  "title": "Wrap Bare Trees from the Base Up",
  "paras": [
   "Wrapping a tree takes more lights than you expect.",
   "Bare trees glow in warm white lights in front of this white house. Plan roughly 100 bulbs per foot of trunk for a full glow, with fewer on the branches.",
   "Spiral up from the base and secure the cord behind with zip ties so wind does not unwind it."
  ],
  "key": "outdoor-17"
 },
 {
  "n": 18,
  "title": "Line the Walk with Candy Canes",
  "paras": [
   "A repeating shape is what makes a driveway look festive.",
   "Lit candy cane stakes run along this snowy walkway.",
   "<ul><li>Choose canes at least 24 inches tall so snow does not bury them.</li><li>Push stakes 6 inches into the ground before it freezes and run the line on one extension cord with a timer.</li></ul>"
  ],
  "key": "outdoor-18"
 },
 {
  "n": 19,
  "title": "Cut Plywood Reindeer for the Lawn",
  "paras": [
   "<p><strong>A DIY yard display costs a fraction of store-bought ones.</strong> White wooden reindeer with fairy lights stand in this front yard.</p>",
   "<ul><li>Cut shapes from half-inch plywood, seal them and paint with exterior white.</li><li>Drive stakes behind each piece and wrap with battery fairy lights. Three animals beat two.</li></ul>"
  ],
  "key": "outdoor-19"
 },
 {
  "n": 20,
  "title": "Lean a Vintage Sled by the Door",
  "paras": [
   "A sled is the lowest-effort porch accent. A flocked tree and wooden sled stand beside this black front door.",
   "Find one at a thrift shop and lean it against the wall with plaid ribbon or small greens on top. Flocked trees work best on covered porches, because rain washes the flocking away."
  ],
  "key": "outdoor-20"
 },
 {
  "n": 21,
  "title": "Put a Full Tree on the Patio",
  "paras": [
   "Yes, a full tree can live outside.",
   "A decorated tree stands on this deck beneath string lights.",
   "Choose an outdoor-rated artificial tree and anchor the stand with sandbags.",
   "Hang shatterproof ornaments with wire, not hooks, since wind will find the glass."
  ],
  "key": "outdoor-21"
 },
 {
  "n": 22,
  "title": "Make the Patio Comfortable Enough to Use",
  "paras": [
   "<p><strong>A patio decorated for Christmas should still be somewhere to sit.</strong> Plaid throws and a candle centerpiece set the scene on this covered patio.</p>",
   "Keep blankets in a basket within reach.",
   "Add an outdoor-rated heater only if the roof is high enough, and read the clearance rules before you buy."
  ],
  "key": "outdoor-22"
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
<p>Outdoor Christmas decor has two enemies: weather and wind.</p>
<p>So the ideas that work are the ones that are anchored, weatherproof and lit with a timer, from the door to the porch rail, planters, yard and patio.</p>
<p>Here are 22 ideas with the measurements and safety tips that keep them looking good until January.</p>
${photo("hero")}

<h2>Five Rules for Outdoor Decor That Lasts</h2>
<p><strong>Buy outdoor-rated.</strong> Lights, cords and ribbon should say so on the box.</p>
<p><strong>Anchor everything.</strong> Stakes, sandbags and hooks screwed into trim beat tape on brick.</p>
<p><strong>Use a timer and a GFCI outlet.</strong> The display runs itself and stays safe in wet weather.</p>
<p><strong>Keep paths clear.</strong> Decorate the edges and rails, not the steps you walk on.</p>
<p><strong>Choose wired ribbon.</strong> It holds its shape when plain ribbon droops.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Outdoor Decor Mistakes (and Fixes)</h2>
<p><strong>Using indoor lights outside.</strong> Choose outdoor-rated strings and cords.</p>
<p><strong>Leaving real gifts on the porch.</strong> Use empty or plastic-wrapped boxes.</p>
<p><strong>Using real flames in wind.</strong> Battery candles on a timer are safer and last longer.</p>
<p><strong>Skipping the stakes.</strong> One gust can send oversized pieces down the street.</p>
<p>Start at the door, add lights along the rail and then one feature in the yard. A well-anchored display with warm light looks better than a crowded one.</p>
`;

module.exports = { body };
