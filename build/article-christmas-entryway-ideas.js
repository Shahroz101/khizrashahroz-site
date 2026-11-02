// Body content for "30 Christmas Entryway Ideas That Welcome Guests Without Blocking the Door". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "christmas-entryway-ideas";
const PRODUCT_DIR = "christmas-entryway-ideas-products";

const PHOTOS = {
 "entry-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4607956569082775104/",
  "label": "Frame the Door with a Lit Garland",
  "alt": "Front door framed with a lit garland and red berries"
 },
 "entry-01": {
  "w": 660,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/163888873933596515/",
  "label": "Tie a Wired Plaid Bow to the Wreath Frame",
  "alt": "Evergreen wreath with a red plaid bow on a blue door"
 },
 "entry-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1127236981799777053/",
  "label": "Pair a Plaid Wreath with a Gift Stack",
  "alt": "Black door with a plaid-bow wreath, stacked gifts and a basket"
 },
 "entry-03": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/664703226301405166/",
  "label": "Hang a Simple Wreath with a Long Ribbon",
  "alt": "Simple evergreen wreath with a long cream ribbon on a wooden door"
 },
 "entry-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4594305038893918272/",
  "label": "Add a Candy Cane Bow to the Frame",
  "alt": "White door with a garland frame, a candy cane bow and a wreath"
 },
 "entry-06": {
  "w": 768,
  "h": 953,
  "pin": "https://www.pinterest.com/pin/520658406944673403/",
  "label": "Stand Nutcrackers Guard at the Door",
  "alt": "Two tall nutcrackers flanking a green door with a garland frame"
 },
 "entry-07": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/4605423311931636224/",
  "label": "Wrap Porch Columns in a Garland Spiral",
  "alt": "Porch columns wrapped in garland with burgundy velvet bows"
 },
 "entry-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/456130268532471644/",
  "label": "Turn the Door Frame into Gingerbread Trim",
  "alt": "Door framed in gingerbread-style trim with candy cane details and a wreath"
 },
 "entry-09": {
  "w": 1080,
  "h": 1080,
  "pin": "https://www.pinterest.com/pin/4599864196637685824/",
  "label": "Swap the Doormat for a Seasonal One",
  "alt": "Red and green scalloped Merry Christmas doormat beside lanterns and gifts"
 },
 "entry-10": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4593038432019601472/",
  "label": "Flank the Door with Potted Trees",
  "alt": "Lit evergreen trees in baskets with ornaments and a lantern beside a white door"
 },
 "entry-11": {
  "w": 1000,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/4593671723824234368/",
  "label": "Add a Flocked Mini Tree by the Door",
  "alt": "Flocked mini tree beside a lantern and a Merry Christmas crate on a porch"
 },
 "entry-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/40180621672314946/",
  "label": "Cluster Giant Jingle Bells on the Stoop",
  "alt": "Three giant gold jingle bells on a doorstep with lanterns and pine"
 },
 "entry-13": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/571323902752269273/",
  "label": "Hang One Swag in the Window",
  "alt": "Evergreen swag with bells and a burlap bow hanging in a window"
 },
 "entry-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1126181450628419274/",
  "label": "Let a Mirror Double the Console's Glow",
  "alt": "Wooden console with a round mirror, vase of berries, gold trees and candles"
 },
 "entry-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1126181450628419274/",
  "label": "Use One Big Vase Instead of Several Small Ones",
  "alt": "Console with a vase of berries and pine under a round mirror and a basket"
 },
 "entry-16": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/1101904233841410313/",
  "label": "Plant a Bottle Brush Forest on a White Console",
  "alt": "White console with bottle brush trees, gold ornaments and gift boxes underneath"
 },
 "entry-17": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/426082814774748510/",
  "label": "Put a Mini Tree and Baskets by the Stairs",
  "alt": "Console with a mini tree, pinecone tray and baskets under a wreath-topped mirror"
 },
 "entry-18": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/177751516541863258/",
  "label": "Hang a Curtain of Lights Behind the Mirror",
  "alt": "Console with deer figures, trees and a mirror with lights"
 },
 "entry-19": {
  "w": 941,
  "h": 1672,
  "pin": "https://www.pinterest.com/pin/860539441360630347/",
  "label": "Repeat Burgundy, Green and Gold Three Times",
  "alt": "Console with a burgundy ribbon tree, candles, green stool and basket"
 },
 "entry-20": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/882846333223960547/",
  "label": "Add a Vertical Line to a Slim Console",
  "alt": "Slim console with a garland, lantern and vase under a wreath"
 },
 "entry-21": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/25051341671842690/",
  "label": "Frame the Mirror in Garland and Silver Balls",
  "alt": "Mirror wrapped in a lit garland with hanging silver ornaments and tapers"
 },
 "entry-22": {
  "w": 942,
  "h": 1672,
  "pin": "https://www.pinterest.com/pin/1127799931724045332/",
  "label": "Give the Village a Garland Base",
  "alt": "White lit village houses on a garland along a wooden sideboard"
 },
 "entry-23": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/4592334699940865088/",
  "label": "Fill a Glass Cylinder with Berries and Cedar",
  "alt": "Red berry stems and pine in a tall glass vase"
 },
 "entry-24": {
  "w": 1122,
  "h": 1402,
  "pin": "https://www.pinterest.com/pin/20547742048703635/",
  "label": "Style an Entry Bench with a Sign",
  "alt": "Entry bench with plaid pillows, throw, basket and a Merry Christmas sign"
 },
 "entry-25": {
  "w": 736,
  "h": 1302,
  "pin": "https://www.pinterest.com/pin/562175966009331249/",
  "label": "Store Gifts in a Bench Basket",
  "alt": "Entry bench with Merry Christmas pillows and a basket of gifts"
 },
 "entry-26": {
  "w": 2400,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/4595149482021761088/",
  "label": "Hang Stockings on a Hook Rail",
  "alt": "Four personalized stockings hanging from a rustic hook rail with garland"
 },
 "entry-27": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/970033207252094955/",
  "label": "Make a Staircase Garland Follow the Rail",
  "alt": "Staircase railing with a lit garland, red bows and plaid rug by a wood door"
 },
 "entry-28": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/620722761186238805/",
  "label": "Spiral a Berry Garland Through the Spindles",
  "alt": "Pinecone and berry garland on a dark wood banister with a ribbon"
 },
 "entry-29": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/54465476743475855/",
  "label": "Keep a Small Foyer White and Silver",
  "alt": "White foyer with birch branches, a fur rug and hanging snowflakes"
 },
 "entry-30": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/633387443171142/",
  "label": "Line the Hallway Floor with Candles",
  "alt": "Glass candles on a dark wood floor with a lit tree in a hallway"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4607956569082775104/",
  "label": "Frame the Door with a Lit Garland",
  "alt": "Front door framed with a lit garland and red berries"
 }
};

const PRODUCTS = {
 "entry-04": [],
 "entry-01": [],
 "entry-02": [],
 "entry-03": [],
 "entry-05": [],
 "entry-06": [],
 "entry-07": [],
 "entry-08": [],
 "entry-09": [],
 "entry-10": [],
 "entry-11": [],
 "entry-12": [],
 "entry-13": [],
 "entry-14": [],
 "entry-15": [],
 "entry-16": [],
 "entry-17": [],
 "entry-18": [],
 "entry-19": [],
 "entry-20": [],
 "entry-21": [],
 "entry-22": [],
 "entry-23": [],
 "entry-24": [],
 "entry-25": [],
 "entry-26": [],
 "entry-27": [],
 "entry-28": [],
 "entry-29": [],
 "entry-30": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Frame the Door with a Lit Garland",
  "paras": [
   "A garland around the door makes the entry look finished from the street.",
   "This front door is outlined with a lit garland and red berries.",
   "Measure the frame first. Most standard doors need about 18 to 20 feet.",
   "Hang it with removable outdoor hooks every 12 inches and plug a pre-lit garland into a timer."
  ],
  "key": "entry-04"
 },
 {
  "n": 2,
  "title": "Tie a Wired Plaid Bow to the Wreath Frame",
  "paras": [
   "<p><strong>A big bow turns a plain wreath into the focal point.</strong> A red plaid bow sits on an evergreen wreath here against a blue door, and it reads clearly from the street.</p>",
   "Use wired ribbon about four inches wide, since the wire keeps the loops full in cold air. Cut about three yards for a 24-inch wreath.",
   "Tie the bow to the wreath's frame, not the greenery, so it cannot slide."
  ],
  "key": "entry-01"
 },
 {
  "n": 3,
  "title": "Pair a Plaid Wreath with a Gift Stack",
  "paras": [
   "Dark doors make red look richer.",
   "A black door here is dressed with a plaid-bow wreath, a basket and a stack of boxes in matching wrap.",
   "<ul><li>Set the biggest box at the bottom and the smallest on top.</li><li>Use empty boxes outdoors and tape the lids shut so rain and wind cannot undo them.</li></ul>"
  ],
  "key": "entry-02"
 },
 {
  "n": 4,
  "title": "Hang a Simple Wreath with a Long Ribbon",
  "paras": [
   "Restraint can be the whole look.",
   "One plain evergreen wreath hangs from a long cream ribbon on this wooden door.",
   "Loop the ribbon over the top of the door so you do not drill into the wood. A pair of small potted evergreens finishes the scene."
  ],
  "key": "entry-03"
 },
 {
  "n": 5,
  "title": "Add a Candy Cane Bow to the Frame",
  "paras": [
   "A giant candy cane is easier to make than it looks.",
   "A garland-framed white door here carries a wreath and a candy cane bow.",
   "<p><strong>Quick tip:</strong> Bend a wire or pipe-cleaner frame, wrap it with red and white ribbon and add a bow.</p>",
   "String warm white lights through the garland. Cool white looks harsh against stone."
  ],
  "key": "entry-05"
 },
 {
  "n": 6,
  "title": "Stand Nutcrackers Guard at the Door",
  "paras": [
   "A pair gives the porch symmetry. Two tall nutcrackers flank a green door with a garland frame here.",
   "Choose figures about the height of the side panels, around four to six feet.",
   "Set each on a wooden base and anchor it with a weight or a stake, since wind can topple them."
  ],
  "key": "entry-06"
 },
 {
  "n": 7,
  "title": "Wrap Porch Columns in a Garland Spiral",
  "paras": [
   "Columns are free decorating space.",
   "These porch columns are wrapped in berry garland with a large burgundy velvet bow near the top. Wind the garland in a spiral up each column.",
   "Velvet holds up better than satin in damp air, but bring it inside if heavy rain is forecast."
  ],
  "key": "entry-07"
 },
 {
  "n": 8,
  "title": "Turn the Door Frame into Gingerbread Trim",
  "paras": [
   "Foam board can make a door look like a gingerbread house.",
   "This door has gingerbread-style trim with candy cane details and a wreath.",
   "<ul><li>Cut a frosting arch from white foam board and paint the base tan.</li><li>Attach it with removable hooks and add a small string of lights. It comes down in minutes in January.</li></ul>"
  ],
  "key": "entry-08"
 },
 {
  "n": 9,
  "title": "Swap the Doormat for a Seasonal One",
  "paras": [
   "<p><strong>A new doormat changes the porch for the price of a coffee.</strong> A red and green scalloped holiday mat sits beside lanterns and gifts here.</p>",
   "<ul><li>Choose coir with a non-slip backing, since rain and snow make it slippery.</li><li>Shake it out weekly, because a clean mat is the first thing guests step on.</li></ul>"
  ],
  "key": "entry-09"
 },
 {
  "n": 10,
  "title": "Flank the Door with Potted Trees",
  "paras": [
   "Trees on either side frame a door better than a wreath alone. Two lit evergreen trees in baskets with ornaments stand beside a white door and a lantern.",
   "Choose trees about four feet tall and set each in a basket or burlap. Use outdoor-rated lights and water real trees every few days. A cold porch keeps them fresh."
  ],
  "key": "entry-10"
 },
 {
  "n": 11,
  "title": "Add a Flocked Mini Tree by the Door",
  "paras": [
   "A flocked tree gives a snowy look even where it never snows.",
   "This mini tree stands beside a lantern and a Merry Christmas crate on a porch.",
   "Choose one about three to four feet tall in a heavy pot so it cannot tip.",
   "Wire it to the railing if your porch gets gusts."
  ],
  "key": "entry-11"
 },
 {
  "n": 12,
  "title": "Cluster Giant Jingle Bells on the Stoop",
  "paras": [
   "<p><strong>Oversized bells give you scale for very little money.</strong> Three giant gold bells sit on a doorstep with lanterns and pine here.</p>",
   "Group three sizes with the largest at the back.",
   "Choose weatherproof plastic or metal and wedge greenery around the base to hide the edge."
  ],
  "key": "entry-12"
 },
 {
  "n": 13,
  "title": "Hang One Swag in the Window",
  "paras": [
   "A window needs only one piece.",
   "An evergreen swag with bells and a burlap bow hangs in this window.",
   "<ul><li>Hang it from a suction hook or a loop of ribbon over the frame.</li><li>Lights behind the glass give it a glow at night.</li></ul>"
  ],
  "key": "entry-13"
 },
 {
  "n": 14,
  "title": "Let a Mirror Double the Console's Glow",
  "paras": [
   "A mirror multiplies every light placed in front of it.",
   "This wooden console holds candles, a vase of berries and gold trees under a round mirror.",
   "Group the pieces in a triangle, with a tall vase on one side and low trees on the other. Tuck a basket underneath for blankets and wrapped gifts."
  ],
  "key": "entry-14"
 },
 {
  "n": 15,
  "title": "Use One Big Vase Instead of Several Small Ones",
  "paras": [
   "A narrow console looks best with one strong shape.",
   "Berry stems and pine fill a cream vase here, beneath a round mirror.",
   "<p><strong>Quick tip:</strong> Cut stems about one and a half times the height of the vase.</p>",
   "Keep the rest of the surface clear except for a candle and a bowl of ornaments, so you still have room for keys and mail."
  ],
  "key": "entry-15"
 },
 {
  "n": 16,
  "title": "Plant a Bottle Brush Forest on a White Console",
  "paras": [
   "Trees of different heights look like a tiny forest. Bottle brush trees stand on this white console with gold ornaments and boxes underneath.",
   "Use three or five and put the tallest at the back.",
   "Slide wrapped boxes onto the lower shelf to fill dead space."
  ],
  "key": "entry-16"
 },
 {
  "n": 17,
  "title": "Put a Mini Tree and Baskets by the Stairs",
  "paras": [
   "A small tree finishes a console, and baskets underneath hold winter gear.",
   "This console has a two-foot tree, a pinecone tray and a wreath on the mirror. A tree in a white pot suits most tables.",
   "Keep the shelf below free for shoes and scarves."
  ],
  "key": "entry-17"
 },
 {
  "n": 18,
  "title": "Hang a Curtain of Lights Behind the Mirror",
  "paras": [
   "Fairy lights behind a mirror brighten a hall in the evening.",
   "This console has deer figures and trees under a mirror threaded with lights.",
   "<ul><li>Group the pieces in odd numbers.</li><li>Add a short garland of pinecones and ornaments to hide the bases.</li></ul>"
  ],
  "key": "entry-18"
 },
 {
  "n": 19,
  "title": "Repeat Burgundy, Green and Gold Three Times",
  "paras": [
   "<p><strong>Rich colors suit an entry with warm wood.</strong> This console combines a burgundy ribbon tree, candles, a green stool and a basket.</p>",
   "<ul><li>Repeat each color at least three times so it looks planned.</li><li>Use the stool as a landing spot for bags and drape a knit throw in the basket.</li></ul>"
  ],
  "key": "entry-19"
 },
 {
  "n": 20,
  "title": "Add a Vertical Line to a Slim Console",
  "paras": [
   "A narrow console needs height more than width. A large wreath hangs above this slim console with a garland, a lantern and a vase.",
   "The lantern and vase balance the garland. Run a jute runner on the floor in front so boots do not scratch it."
  ],
  "key": "entry-20"
 },
 {
  "n": 21,
  "title": "Frame the Mirror in Garland and Silver Balls",
  "paras": [
   "A mirror can be the whole decoration.",
   "A pre-lit garland runs along this mirror's frame with silver balls hanging at different lengths.",
   "Hang the balls from ribbon so they swing slightly.",
   "Use removable hooks rated for the weight of the mirror, and set tapers (ideally LED) on the console."
  ],
  "key": "entry-21"
 },
 {
  "n": 22,
  "title": "Give the Village a Garland Base",
  "paras": [
   "<p><strong>A village looks finished only with something underneath it.</strong> White houses with glowing windows sit on a garland along this wooden sideboard.</p>",
   "Lay the garland first, then set the houses and bottle brush trees into it.",
   "Choose houses with battery tea lights and put a timer on for the evening hours."
  ],
  "key": "entry-22"
 },
 {
  "n": 23,
  "title": "Fill a Glass Cylinder with Berries and Cedar",
  "paras": [
   "This two-minute decoration works on any hall table.",
   "Red berry stems and pine fill a tall glass vase here.",
   "<ul><li>Cut stems about one and a half times the height of the vase.</li><li>With real stems, strip leaves below the waterline and change the water every few days.</li></ul>"
  ],
  "key": "entry-23"
 },
 {
  "n": 24,
  "title": "Style an Entry Bench with a Sign",
  "paras": [
   "A bench gives guests a place to sit while they take off their boots.",
   "This bench has plaid pillows, a throw, a basket of greens and a holiday sign above.",
   "Two pillows and one throw are enough. Hang the sign with a wall anchor, because sign hooks often cannot hold the weight."
  ],
  "key": "entry-24"
 },
 {
  "n": 25,
  "title": "Store Gifts in a Bench Basket",
  "paras": [
   "A big basket of gifts is storage and decor in one.",
   "Holiday pillows sit on this bench beside a basket of wrapped presents.",
   "<p><strong>Quick tip:</strong> Collect gifts here as they arrive and move them to the tree on Christmas Eve.</p>",
   "Choose a basket wide enough that gifts do not spill, and keep the pillows to three so the bench still seats a person."
  ],
  "key": "entry-25"
 },
 {
  "n": 26,
  "title": "Hang Stockings on a Hook Rail",
  "paras": [
   "A hook rail holds a whole family's stockings without a mantel. Four personalized stockings hang from this rustic rail, with a garland above.",
   "Screw the rail into studs, not drywall anchors, because filled stockings get heavy.",
   "Tie a bell to each hook and add name tags so guests find the right one."
  ],
  "key": "entry-26"
 },
 {
  "n": 27,
  "title": "Make a Staircase Garland Follow the Rail",
  "paras": [
   "A stair garland should follow the rail and have bows at set points.",
   "A lit garland with red bows runs up this staircase, with a plaid rug at the door. Put bows at the newel post and halfway up, and wire it every 12 inches.",
   "The plaid runner catches snow and mud, and a lantern on a side table warms the corner."
  ],
  "key": "entry-27"
 },
 {
  "n": 28,
  "title": "Spiral a Berry Garland Through the Spindles",
  "paras": [
   "A loose spiral hangs more naturally than a straight run.",
   "A pinecone and berry garland winds along this dark wood banister with a ribbon.",
   "<ul><li>Weave a strand of warm lights through it.</li><li>Keep the plug near an outlet and tape the cord along the baseboard so nobody trips.</li></ul>"
  ],
  "key": "entry-28"
 },
 {
  "n": 29,
  "title": "Keep a Small Foyer White and Silver",
  "paras": [
   "<p><strong>A white palette makes a small hall feel larger.</strong> This foyer has birch branches in a big vase, a fur rug and hanging snowflakes for height.</p>",
   "<ul><li>Choose a rug with a non-slip pad, since fur is slippery on hardwood.</li><li>Birch branches add height without taking up floor space.</li></ul>"
  ],
  "key": "entry-29"
 },
 {
  "n": 30,
  "title": "Line the Hallway Floor with Candles",
  "paras": [
   "A cluster of candles at floor level makes the hall glow. Glass candles sit on a dark wood floor beside a lit tree in this hallway.",
   "Use flameless pillars in glass hurricanes and group them against a wall. Keep them out of the walking path. Real flames at foot level are a hazard with long coats and pets."
  ],
  "key": "entry-30"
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
<p>An entryway has a job to do before it has a theme: people need to walk in, take off coats and put down bags.</p>
<p>So the best Christmas entries decorate the edges, such as the door, the console, the bench and the stairs, and keep the floor clear.</p>
<p>Here are 30 ideas from the front door inward, with the measurements and safety tips that make them hold up.</p>
${photo("hero")}

<h2>Five Rules for an Entryway That Still Works</h2>
<p><strong>Keep the walkway clear.</strong> Decorate the sides and the walls, not the path.</p>
<p><strong>Light with a timer.</strong> Warm white lights on a plug-in timer come on without you.</p>
<p><strong>Use outdoor-rated products outside.</strong> Cords, bows and lights should be rated for the weather.</p>
<p><strong>Repeat colors three times.</strong> It makes a small space look planned.</p>
<p><strong>Anchor everything.</strong> Wind and kids will find anything that is not fixed.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Entryway Mistakes (and Fixes)</h2>
<p><strong>Blocking the door.</strong> Keep trees and baskets to the sides.</p>
<p><strong>Using real flames in a hallway.</strong> LED candles are safer around coats and pets.</p>
<p><strong>Hanging heavy pieces from weak hooks.</strong> Find studs or use rated anchors.</p>
<p><strong>Leaving cords across the floor.</strong> Tape them along the baseboard.</p>
<p>Start at the door, add one piece to the console or bench, and work inward only if you still have energy. A welcoming entry is usually two or three good moves, not thirty.</p>
`;

module.exports = { body };
