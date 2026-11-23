// Body content for "37 Breezy Farmhouse Spring Decor Ideas for Every Room". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "breezy-farmhouse-spring-decor-ideas";
const PRODUCT_DIR = "breezy-farmhouse-spring-decor-ideas-products";

const PHOTOS = {
 "farm-01": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/37788084370652349/",
  "label": "Choose a Slipcovered Sofa for Spring",
  "alt": "White slipcovered sofa with pink pillows and open wood shelves"
 },
 "farm-02": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4610630606979472960/",
  "label": "Pitch Roses into a Ceramic Jug",
  "alt": "Farm table with roses in a pitcher, a plaid throw and a basket of figs"
 },
 "farm-03": {
  "w": 941,
  "h": 1655,
  "pin": "https://www.pinterest.com/pin/437623288816090172/",
  "label": "Make a Reading Corner by the Window",
  "alt": "Boucle chair with a knit blanket beside shelves and tulips"
 },
 "farm-04": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/290974825950924376/",
  "label": "Set Up a Wicker Sunroom",
  "alt": "Sunroom with wicker chairs, a wicker coffee table and tulips"
 },
 "farm-05": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/14988611254735684/",
  "label": "Build Pastels on White and Wood",
  "alt": "White living room with pastel pillows, flowers and a wooden coffee table"
 },
 "farm-06": {
  "w": 736,
  "h": 1277,
  "pin": "https://www.pinterest.com/pin/549228117082135164/",
  "label": "Paint the Window Trim Soft Green",
  "alt": "Cream room with green window trim, a blue knit throw and a wood coffee table"
 },
 "farm-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/349029039904895803/",
  "label": "Hang Blue Gingham with Hydrangeas",
  "alt": "Living room with a blue paneled wall, gingham curtain and a hydrangea tray"
 },
 "farm-08": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/703756189311455/",
  "label": "Add a Tall Arrangement to the Mantel",
  "alt": "White brick fireplace with a bell garland and a large flower arrangement"
 },
 "farm-09": {
  "w": 1080,
  "h": 1548,
  "pin": "https://www.pinterest.com/pin/27373510232894047/",
  "label": "Double the Flowers with a Round Mirror",
  "alt": "White console with a large flower arrangement, baskets and a round mirror"
 },
 "farm-10": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/255579347604186049/",
  "label": "Anchor Tulips with a Floral Runner",
  "alt": "Console table with tulips, a bunny, baskets and a floral runner"
 },
 "farm-11": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/153966881012177779/",
  "label": "Group Small Things on a Tray",
  "alt": "Distressed tray with tulips, a lantern and a small chalkboard sign"
 },
 "farm-12": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/1266706141926862/",
  "label": "Fill Chunky Shelves with Jars and Blossoms",
  "alt": "Wood bracket shelves with tulips, cherry blossoms and pitchers"
 },
 "farm-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/3448137210601789/",
  "label": "Mix Tulips and Pinecones",
  "alt": "Wood counter with tulips, a mirror and jars of pinecones and nuts"
 },
 "farm-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/281123201736250890/",
  "label": "Fill a Tiered Tray with Different Textures",
  "alt": "Wood tiered tray with tulips, eggs, a spring sign and a small house"
 },
 "farm-15": {
  "w": 667,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/985231164737308/",
  "label": "Show a Few Floral Plates on Open Shelves",
  "alt": "Open shelves with floral plates, white bowls and flowers above a gray counter"
 },
 "farm-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/92042386130750398/",
  "label": "Keep Island Flowers Under 12 Inches",
  "alt": "Kitchen island with tulips, a mug and a lantern light above"
 },
 "farm-17": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/1266706141926862/",
  "label": "Use a Galvanized Pitcher as a Centerpiece",
  "alt": "Farm table with a galvanized pitcher of tulips and woven placemats"
 },
 "farm-18": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/73042825199829078/",
  "label": "Add a Blush Runner and Tapers",
  "alt": "Wood table with a blush linen runner, taper candles and white roses"
 },
 "farm-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/91197961199475887/",
  "label": "Trim a Runner with Lace",
  "alt": "Wood table with a mint lace-trimmed runner and a peach bouquet"
 },
 "farm-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/592223419794415774/",
  "label": "Float Tulips in a Stone Bowl",
  "alt": "Kitchen counter with a stone bowl of tulips and a vase of roses by a window"
 },
 "farm-21": {
  "w": 736,
  "h": 948,
  "pin": "https://www.pinterest.com/pin/923730574250675475/",
  "label": "Fill a Dough Bowl with Moss",
  "alt": "Wooden dough bowl with moss, candles and tulips on a dining table"
 },
 "farm-22": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1002262092093345941/",
  "label": "Gather Wildflowers in an Enamel Pitcher",
  "alt": "Enamel pitcher of daisies and wildflowers on a linen runner"
 },
 "farm-23": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/738308932707480131/",
  "label": "Furnish a Porch Bench with Tulip Pots",
  "alt": "Porch bench with pillows, potted tulips and lanterns on a jute rug"
 },
 "farm-24": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/6051780746253976/",
  "label": "Turn a Potting Bench into a Display",
  "alt": "Wood table with hyacinths, ranunculus, twine and a watering can"
 },
 "farm-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/622200504822448021/",
  "label": "Dress the Porch Swing",
  "alt": "Porch swing with pillows, a knit throw and pots of tulips"
 },
 "farm-26": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/988892030691345921/",
  "label": "Plant Flowers in Old Milk Jugs",
  "alt": "White milk jugs with orange and pink flowers on a porch ledge"
 },
 "farm-27": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/318700111153844967/",
  "label": "Hang Baskets at Head Height or Higher",
  "alt": "Hanging baskets of white flowers and trailing ivy above white rocking chairs"
 },
 "farm-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1091208184880100487/",
  "label": "Hang a Basket on the Door",
  "alt": "Wicker basket on a door hook with hydrangeas and garden tools"
 },
 "farm-29": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/132856257754227213/",
  "label": "Lean a Bike by a Green Door",
  "alt": "Sage green door with a welcome sign and a bicycle with a flower basket"
 },
 "farm-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/354095589474756932/",
  "label": "Style a Landing Vignette on the Floor",
  "alt": "Stair landing with a green pitcher of flowers and a basket of blankets by a barn door"
 },
 "farm-31": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4599371615359035520/",
  "label": "Wrap the Stair Rail in Greenery",
  "alt": "Wood stair rail wrapped with a leafy garland and a nest of eggs"
 },
 "farm-32": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4598808663128687680/",
  "label": "Hang Baskets from a Hook Rail",
  "alt": "Three wicker baskets with tulips and eggs on a shiplap wall above a bench"
 },
 "farm-33": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/488288784622099482/",
  "label": "Let Floral Curtains Do the Color in a White Bedroom",
  "alt": "White bedroom with floral curtains, a pink floral rug and a large window"
 },
 "farm-34": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1900024838892642/",
  "label": "Choose a Small-Print Floral Duvet",
  "alt": "Bedroom with a floral duvet, a wood dresser and white curtains"
 },
 "farm-35": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/397301998400600893/",
  "label": "Keep the Nightstand to Three Things",
  "alt": "Wood nightstand with a lamp, books and pink flowers on a doily"
 },
 "farm-36": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/28358672651102898/",
  "label": "Swap Bathroom Towels for Pastels",
  "alt": "Bathroom vanity with tulips and a basket of pink and mint towels"
 },
 "farm-37": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/14847873766432524/",
  "label": "Paint the Bathroom Sage",
  "alt": "Sage green bathroom with a clawfoot tub, pink flowers and a round mirror"
 },
 "hero": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/37788084370652349/",
  "label": "Choose a Slipcovered Sofa for Spring",
  "alt": "White slipcovered sofa with pink pillows and open wood shelves"
 }
};

const PRODUCTS = {
 "farm-01": [],
 "farm-02": [],
 "farm-03": [],
 "farm-04": [],
 "farm-05": [],
 "farm-06": [],
 "farm-07": [],
 "farm-08": [],
 "farm-09": [],
 "farm-10": [],
 "farm-11": [],
 "farm-12": [],
 "farm-13": [],
 "farm-14": [],
 "farm-15": [],
 "farm-16": [],
 "farm-17": [],
 "farm-18": [],
 "farm-19": [],
 "farm-20": [],
 "farm-21": [],
 "farm-22": [],
 "farm-23": [],
 "farm-24": [],
 "farm-25": [],
 "farm-26": [],
 "farm-27": [],
 "farm-28": [],
 "farm-29": [],
 "farm-30": [],
 "farm-31": [],
 "farm-32": [],
 "farm-33": [],
 "farm-34": [],
 "farm-35": [],
 "farm-36": [],
 "farm-37": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Choose a Slipcovered Sofa for Spring",
  "paras": [
   "A slipcovered sofa is made for spring because you can wash it.",
   "A white slipcovered sofa with pink pillows sits beside open wood shelves here.",
   "Pick white or oatmeal and add two pink pillows and one cream.",
   "Float open shelves beside the windows for jars and stems, and keep the lowest shelf clear for light."
  ],
  "key": "farm-01"
 },
 {
  "n": 2,
  "title": "Pitch Roses into a Ceramic Jug",
  "paras": [
   "<p><strong>A pale green plaid throw is a cheap way to bring spring to a table.</strong> A farm table here holds roses in a pitcher, a plaid throw and a basket of figs.</p>",
   "Drape the throw over the edge instead of folding it.",
   "A wide-mouth pitcher lets you arrange roses loosely."
  ],
  "key": "farm-02"
 },
 {
  "n": 3,
  "title": "Make a Reading Corner by the Window",
  "paras": [
   "Make one corner for sitting.",
   "A round chair, a knit blanket, shelves and tulips fill this reading spot.",
   "<ul><li>A chair, a small wooden table and a stack of books are enough.</li><li>Put a lamp or candle within reach for evening and keep the window uncovered by day.</li></ul>"
  ],
  "key": "farm-03"
 },
 {
  "n": 4,
  "title": "Set Up a Wicker Sunroom",
  "paras": [
   "Wicker looks light, which is perfect for spring.",
   "Wicker chairs, a wicker coffee table and tulips fill this sunroom.",
   "Add washable cushions in cream and a pale green pillow. Keep the table bare except for one glass vase of flowers."
  ],
  "key": "farm-04"
 },
 {
  "n": 5,
  "title": "Build Pastels on White and Wood",
  "paras": [
   "Pastels feel farmhouse when the base is white and wood.",
   "A white living room with pastel pillows, flowers and a wooden coffee table shows how.",
   "<p><strong>Quick tip:</strong> Choose two pastel pillows and a bunch of mixed flowers.</p>",
   "An X-leg or folding coffee table keeps the room airy and costs little."
  ],
  "key": "farm-05"
 },
 {
  "n": 6,
  "title": "Paint the Window Trim Soft Green",
  "paras": [
   "Soft green window trim makes a room look like a cottage. Green trim, a blue knit throw and a wood coffee table dress this cream room.",
   "It is a cheap one-weekend project.",
   "Add one navy throw for contrast and a jar of daisies on the table."
  ],
  "key": "farm-06"
 },
 {
  "n": 7,
  "title": "Hang Blue Gingham with Hydrangeas",
  "paras": [
   "Blue gingham curtains give a farmhouse room an instant spring lift.",
   "A blue paneled wall, gingham curtain and hydrangea tray fill this living room. Hang the curtains on a plain wood rod.",
   "Set hydrangeas on a tray and top up the water daily, because they drink a lot."
  ],
  "key": "farm-07"
 },
 {
  "n": 8,
  "title": "Add a Tall Arrangement to the Mantel",
  "paras": [
   "A tall arrangement gives a mantel presence.",
   "A bell garland and a large flower arrangement dress this white brick fireplace.",
   "<ul><li>Use a large vase with branches and roses.</li><li>Keep the rest of the mantel simple and put a basket with a throw on the hearth.</li></ul>"
  ],
  "key": "farm-08"
 },
 {
  "n": 9,
  "title": "Double the Flowers with a Round Mirror",
  "paras": [
   "<p><strong>A mirror above a console doubles the flowers.</strong> A white console holds a large arrangement and baskets under a round mirror here.</p>",
   "<ul><li>A round mirror gives a softer look.</li><li>Store shoes and throws in baskets underneath and put a lantern on the shelf.</li></ul>"
  ],
  "key": "farm-09"
 },
 {
  "n": 10,
  "title": "Anchor Tulips with a Floral Runner",
  "paras": [
   "A runner anchors flowers and protects wood. Tulips, a bunny and baskets sit on a console with a floral runner here.",
   "Choose a light floral in cotton or linen. Set two vases of tulips at different heights, and one small figure for whimsy."
  ],
  "key": "farm-10"
 },
 {
  "n": 11,
  "title": "Group Small Things on a Tray",
  "paras": [
   "A tray turns small things into one display.",
   "A distressed tray holds tulips, a lantern and a small chalkboard sign here.",
   "Put it on a table by the door.",
   "A chalkboard lets you change the message with the seasons."
  ],
  "key": "farm-11"
 },
 {
  "n": 12,
  "title": "Fill Chunky Shelves with Jars and Blossoms",
  "paras": [
   "<p><strong>Chunky wooden shelves can hold plenty of flowers.</strong> Tulips, cherry blossoms and pitchers fill these bracket shelves.</p>",
   "Group small vases and pitchers in odd numbers.",
   "Cut branches long and let them reach past the shelf for a natural look."
  ],
  "key": "farm-12"
 },
 {
  "n": 13,
  "title": "Mix Tulips and Pinecones",
  "paras": [
   "Soft and rough look good together.",
   "Tulips, a mirror and jars of pinecones and nuts sit on this wood counter.",
   "<ul><li>Keep a few pinecones from winter.</li><li>Group jars of nuts and acorns on a tray so they look collected.</li></ul>"
  ],
  "key": "farm-13"
 },
 {
  "n": 14,
  "title": "Fill a Tiered Tray with Different Textures",
  "paras": [
   "A tiered tray works on an island as well as a coffee table.",
   "Tulips, eggs, a spring sign and a small house fill this wood tiered tray.",
   "Give each tier its own texture: eggs, greenery and a mug. Leave a third of each tier empty so the display breathes."
  ],
  "key": "farm-14"
 },
 {
  "n": 15,
  "title": "Show a Few Floral Plates on Open Shelves",
  "paras": [
   "A few patterned plates are all a kitchen needs for spring.",
   "Floral plates, white bowls and flowers fill these open shelves above a gray counter.",
   "<p><strong>Quick tip:</strong> Stand the plates upright behind white bowls.</p>",
   "Add a pitcher of flowers and a cutting board leaning against the wall."
  ],
  "key": "farm-15"
 },
 {
  "n": 16,
  "title": "Keep Island Flowers Under 12 Inches",
  "paras": [
   "The island is the best spot for flowers because everyone passes it. Tulips, a mug and a lantern light dress this kitchen island.",
   "Keep the arrangement under 12 inches so cooking is not blocked.",
   "Put a wood board under the vase to protect the counter and add warmth."
  ],
  "key": "farm-16"
 },
 {
  "n": 17,
  "title": "Use a Galvanized Pitcher as a Centerpiece",
  "paras": [
   "A galvanized pitcher turns a few stems into a centerpiece.",
   "Tulips fill a galvanized pitcher on this farm table with woven placemats. Add some greenery with the tulips.",
   "Set woven placemats under plain plates to keep the table casual."
  ],
  "key": "farm-17"
 },
 {
  "n": 18,
  "title": "Add a Blush Runner and Tapers",
  "paras": [
   "A blush linen runner is a quiet spring cue.",
   "A wood table has a blush runner, taper candles and white roses here.",
   "<ul><li>Lay the runner down the center and add two tapers in small holders.</li><li>Light candles only when you are at the table and keep flowers away from the flame.</li></ul>"
  ],
  "key": "farm-18"
 },
 {
  "n": 19,
  "title": "Trim a Runner with Lace",
  "paras": [
   "<p><strong>Lace trim gives a plain runner some charm.</strong> A mint lace-trimmed runner and a peach bouquet dress this wood table.</p>",
   "<ul><li>Choose mint or ivory in cotton.</li><li>Put the bouquet slightly off-center with a pillar candle on each side.</li></ul>"
  ],
  "key": "farm-19"
 },
 {
  "n": 20,
  "title": "Float Tulips in a Stone Bowl",
  "paras": [
   "A shallow bowl makes tulips look arranged. A stone bowl of tulips and a vase of roses sit by a kitchen window here.",
   "Fill it with floral foam or a pin frog so stems stand. Keep it out of direct afternoon sun."
  ],
  "key": "farm-20"
 },
 {
  "n": 21,
  "title": "Fill a Dough Bowl with Moss",
  "paras": [
   "A dough bowl makes a long, low centerpiece for a farm table.",
   "Moss, candles and tulips fill a wooden dough bowl on this table.",
   "Line it with moss and set pillar candles in the middle.",
   "Add a few flowers in bud vases around it."
  ],
  "key": "farm-21"
 },
 {
  "n": 22,
  "title": "Gather Wildflowers in an Enamel Pitcher",
  "paras": [
   "<p><strong>An enamel pitcher makes a bouquet feel gathered from the garden.</strong> Daisies and wildflowers fill an enamel pitcher on a linen runner here.</p>",
   "Mix daisies, queen anne's lace and anything blue.",
   "A bowl of lemons beside it adds color."
  ],
  "key": "farm-22"
 },
 {
  "n": 23,
  "title": "Furnish a Porch Bench with Tulip Pots",
  "paras": [
   "A bench, a rug and a few pots make a porch feel like a room.",
   "A porch bench with pillows, potted tulips and lanterns sits on a jute rug here.",
   "<ul><li>Use pots of different heights.</li><li>A jute rug is fine on a covered porch. Move it when heavy rain is forecast.</li></ul>"
  ],
  "key": "farm-23"
 },
 {
  "n": 24,
  "title": "Turn a Potting Bench into a Display",
  "paras": [
   "A potting bench is a spring display and a workspace.",
   "Hyacinths, ranunculus, twine and a watering can sit on this wood table.",
   "Put hyacinths in pots and a bouquet in a watering can. Hang a straw hat on the wall for the finishing touch."
  ],
  "key": "farm-24"
 },
 {
  "n": 25,
  "title": "Dress the Porch Swing",
  "paras": [
   "A porch swing is the best seat in the house.",
   "Pillows, a knit throw and pots of tulips surround this swing.",
   "<p><strong>Quick tip:</strong> Add outdoor pillows and a throw and set pots on both sides.</p>",
   "Check the chains and hooks every spring before you sit down."
  ],
  "key": "farm-25"
 },
 {
  "n": 26,
  "title": "Plant Flowers in Old Milk Jugs",
  "paras": [
   "Old milk jugs make charming planters. White jugs of orange and pink flowers sit on this porch ledge.",
   "Use jugs with a drain hole or add pebbles at the bottom.",
   "Group three for impact and leave one with just greenery."
  ],
  "key": "farm-26"
 },
 {
  "n": 27,
  "title": "Hang Baskets at Head Height or Higher",
  "paras": [
   "Hanging baskets use space above eye level.",
   "Baskets of white flowers and trailing ivy hang above white rocking chairs here. Hang them at 6 feet so they do not hit heads.",
   "Water them every other day, because baskets dry fast in spring wind."
  ],
  "key": "farm-27"
 },
 {
  "n": 28,
  "title": "Hang a Basket on the Door",
  "paras": [
   "A flat-back basket on a hook is a wreath alternative.",
   "A wicker basket of hydrangeas and garden tools hangs on this door.",
   "<ul><li>Fill it with flowers and keep tools inside.</li><li>Use a strong over-door hook rated for at least 5 pounds.</li></ul>"
  ],
  "key": "farm-28"
 },
 {
  "n": 29,
  "title": "Lean a Bike by a Green Door",
  "paras": [
   "<p><strong>A vintage bike with a flower basket is the quickest porch focal point.</strong> A sage green door has a welcome sign and a bicycle with a flower basket here.</p>",
   "<ul><li>Lean the bike on the wall and check that it does not block the door.</li><li>Keep the sign tall and narrow so it adds height without covering the wall.</li></ul>"
  ],
  "key": "farm-29"
 },
 {
  "n": 30,
  "title": "Style a Landing Vignette on the Floor",
  "paras": [
   "A hallway can hold a vignette on the floor. A green pitcher of flowers and a basket of blankets sit by a barn door on this stair landing.",
   "A large pitcher and a basket of folded blankets look welcoming. Use a runner underneath so the grouping feels placed."
  ],
  "key": "farm-30"
 },
 {
  "n": 31,
  "title": "Wrap the Stair Rail in Greenery",
  "paras": [
   "A greenery garland changes a staircase.",
   "A leafy garland and a nest of eggs wrap this wood stair rail.",
   "Zip-tie faux ivy or leaf garland to the rail posts and fluff it.",
   "Add a nest with a few blue eggs at the newel post."
  ],
  "key": "farm-31"
 },
 {
  "n": 32,
  "title": "Hang Baskets from a Hook Rail",
  "paras": [
   "<p><strong>Hanging baskets add flowers where there is no table.</strong> Three wicker baskets of tulips and eggs hang on a shiplap wall above a bench.</p>",
   "Use sturdy hooks and light baskets.",
   "A bench with boots underneath keeps the entry working too."
  ],
  "key": "farm-32"
 },
 {
  "n": 33,
  "title": "Let Floral Curtains Do the Color in a White Bedroom",
  "paras": [
   "Floral curtains and a rug are enough color in a white room.",
   "A white bedroom has floral curtains, a pink floral rug and a large window.",
   "<ul><li>Keep the bedding plain so the pattern leads.</li><li>Open the window for a few minutes each morning to freshen the room.</li></ul>"
  ],
  "key": "farm-33"
 },
 {
  "n": 34,
  "title": "Choose a Small-Print Floral Duvet",
  "paras": [
   "A floral duvet is the easiest spring bedroom.",
   "A floral duvet, a wood dresser and white curtains dress this bedroom.",
   "Choose a small print on a cream background. Add one vase of white flowers on the dresser and keep the rest bare."
  ],
  "key": "farm-34"
 },
 {
  "n": 35,
  "title": "Keep the Nightstand to Three Things",
  "paras": [
   "A nightstand needs a lamp, a book and a small flower.",
   "A wood nightstand holds a lamp, books and pink flowers on a doily here.",
   "<p><strong>Quick tip:</strong> That is all it needs.</p>",
   "Put a vintage doily or cloth under the vase to protect the wood."
  ],
  "key": "farm-35"
 },
 {
  "n": 36,
  "title": "Swap Bathroom Towels for Pastels",
  "paras": [
   "Pastel towels bring spring under the sink. A bathroom vanity has tulips and a basket of pink and mint towels here.",
   "Roll the towels and stack them in a basket.",
   "Put a bunch of tulips by the sink and trim the stems every few days."
  ],
  "key": "farm-36"
 },
 {
  "n": 37,
  "title": "Paint the Bathroom Sage",
  "paras": [
   "Sage walls make a bathroom feel like a spa.",
   "A sage green bathroom has a clawfoot tub, pink flowers and a round mirror. Pair sage with white towels and a wood shelf.",
   "Use a rug with a rubber backing and open the window after a shower to keep damp away."
  ],
  "key": "farm-37"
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
<p>Farmhouse spring decor is simple: white and wood as the base, then a few fresh flowers in pitchers, baskets and jars.</p>
<p>Keep the color soft, the surfaces half open and the containers humble.</p>
<p>Here are 37 ideas for every room, from the living room and kitchen to the porch, bedroom and bath.</p>
${photo("hero")}

<h2>Five Rules for Farmhouse Spring Decor</h2>
<p><strong>Start with white and wood.</strong> Let flowers and one pastel provide the color.</p>
<p><strong>Use humble containers.</strong> Pitchers, baskets, jars and crocks suit the style.</p>
<p><strong>Keep flowers loose.</strong> A wide mouth and a casual arrangement look gathered, not styled.</p>
<p><strong>Wash what you can.</strong> Slipcovers, cotton throws and linen runners refresh fast.</p>
<p><strong>Leave space.</strong> A third of every surface should stay empty.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Farmhouse Spring Mistakes (and Fixes)</h2>
<p><strong>Too many pastels.</strong> Choose two soft shades and repeat them.</p>
<p><strong>Neglecting the water.</strong> Top up flower water daily, especially hydrangeas.</p>
<p><strong>Hanging baskets too low.</strong> Hang them at 6 feet so they do not hit heads.</p>
<p><strong>Using real candles near flowers.</strong> Keep flames well away from stems.</p>
<p>Pick one room, add a pitcher of flowers and a lighter throw, and let the white and wood do the rest. Spring in a farmhouse looks best when it feels easy.</p>
`;

module.exports = { body };
