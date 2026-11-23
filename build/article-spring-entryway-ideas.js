// Body content for "36 Spring Entryway Ideas That Make Coming Home Feel Fresh". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "spring-entryway-ideas";
const PRODUCT_DIR = "spring-entryway-ideas-products";

const PHOTOS = {
 "entry-03": {
  "w": 896,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/28288303907336240/",
  "label": "Add Fairy Lights along the Back Edge",
  "alt": "Console with tulip vases, a round mirror, bunnies and string lights"
 },
 "entry-01": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4595430922328901760/",
  "label": "Pattern a Console with a Floral Runner",
  "alt": "Wood console with a floral table runner, a bouquet, books and a basket"
 },
 "entry-02": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/45106433763345955/",
  "label": "Frame a Wreath above the Console",
  "alt": "Rustic console with a framed wreath above, baskets and a fern"
 },
 "entry-04": {
  "w": 2000,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/1041738957576217917/",
  "label": "Slip a Jar inside a Basket",
  "alt": "Console with a bouquet in a basket, eggs, a rabbit and a mirror"
 },
 "entry-05": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/5840674511515185/",
  "label": "Pair Blue Hydrangeas with Stripes",
  "alt": "White console with blue hydrangeas, striped baskets and a striped runner rug"
 },
 "entry-06": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/811633164138674766/",
  "label": "Light the Console with a Lamp and Branches",
  "alt": "Console with branches, a lamp, a mirror and tulips"
 },
 "entry-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/331999803805798794/",
  "label": "Ring a Lantern with Eucalyptus and Eggs",
  "alt": "Console with a white lantern on a wreath of eucalyptus with eggs and tulips"
 },
 "entry-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4606830704730354240/",
  "label": "Force Forsythia on a Narrow Console",
  "alt": "Narrow white console with a tray, a bouquet and woven lanterns"
 },
 "entry-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/37858453114339959/",
  "label": "Hang a Round Mirror by the Door",
  "alt": "White door with a peach wreath beside a round mirror and a console"
 },
 "entry-10": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/15621929952618106/",
  "label": "Put Cherry Blossoms by the Hall Mirror",
  "alt": "Hall with a round mirror, a console table and a vase of cherry blossoms"
 },
 "entry-11": {
  "w": 768,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/729794314665244842/",
  "label": "Paper a Small Entry in Floral",
  "alt": "Hall with floral wallpaper, a mint console, a gold mirror and a striped rug"
 },
 "entry-12": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1142788474390527488/",
  "label": "Hang a Grid of Six Botanicals",
  "alt": "Six botanical prints above a console with sconces"
 },
 "entry-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1122592644651601780/",
  "label": "Paint Cherry Blossoms on the Wall",
  "alt": "Hall with painted cherry blossoms on the wall, framed prints and a console"
 },
 "entry-14": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/1008032329120366680/",
  "label": "Fill a Basket with Daffodils",
  "alt": "Entry console with a basket of daffodils, books and a round mirror"
 },
 "entry-15": {
  "w": 1080,
  "h": 1616,
  "pin": "https://www.pinterest.com/pin/1117807570052501683/",
  "label": "Add Trailing Plants to a Fluted Console",
  "alt": "Fluted wood console with an arched mirror, a lamp and trailing plants on shelves"
 },
 "entry-16": {
  "w": 1199,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/1071223461409643658/",
  "label": "Go Tall in a Big Foyer",
  "alt": "Cream console with tall vases of pink blossoms and a round mirror in a bright foyer"
 },
 "entry-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/14496030046528510/",
  "label": "Mount a Hook Rail over a Bench",
  "alt": "White bench beside a hook rail with a straw hat, a bag and a basket of flowers"
 },
 "entry-18": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/563724078382282553/",
  "label": "Add Pastel Pillows to a Simple Bench",
  "alt": "Wood bench with sage and pink pillows, a basket of tulips and a wreath on the wall"
 },
 "entry-19": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/117938083989314363/",
  "label": "Hang a Seasonal Sign over the Hooks",
  "alt": "Console with a Hello Spring sign above a hook rail, a bunny and baskets"
 },
 "entry-20": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/136867276173121333/",
  "label": "Hang Greenery in Dead Space under the Stairs",
  "alt": "Stairs with trailing greenery above a bench and woven baskets"
 },
 "entry-21": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1130051731540167103/",
  "label": "Run a Floral Runner along a Bench",
  "alt": "Wooden bench with a floral runner, a basket and dried grasses"
 },
 "entry-22": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/31384528649189962/",
  "label": "Dress a Coat Rail Bench in Spring Pillows",
  "alt": "Hook rail with a straw hat and a jacket above a bench with floral pillows and forsythia"
 },
 "entry-23": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/4591982852285634624/",
  "label": "Add Cubbies and Baskets",
  "alt": "Built-in bench with cubbies and baskets under a coat rail with a shelf"
 },
 "entry-24": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/4595782761199029312/",
  "label": "Hang a White Rose Wreath on a Dark Door",
  "alt": "Navy door with a wreath of white roses and yellow flowers with a tan bow"
 },
 "entry-25": {
  "w": 768,
  "h": 1333,
  "pin": "https://www.pinterest.com/pin/963348176546478852/",
  "label": "Put Flowers at Both Ends of a Long Hall",
  "alt": "Long hall with a gold console, blossoms and a basket of tulips by a glass door"
 },
 "entry-26": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/37858453114411862/",
  "label": "Fill an Umbrella with Flowers",
  "alt": "White door with a green umbrella hung with a bouquet of daffodils"
 },
 "entry-27": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/805933295865056043/",
  "label": "Hang a Lemon Wreath",
  "alt": "Wood door with a lemon wreath, a lantern and lemon baskets"
 },
 "entry-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4605564026064457280/",
  "label": "Run a Floral Runner down a Narrow Hall",
  "alt": "Hallway with a floral runner and a wood bench leading to a glass door"
 },
 "entry-29": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/76068681203084061/",
  "label": "Hang Tulips above a Porch Bench",
  "alt": "Porch bench with pillows, a basket of umbrellas, hanging tulips and a wreath"
 },
 "entry-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4610630607483091008/",
  "label": "Flank a Formal Door with Topiaries",
  "alt": "Cream double door with two topiaries and pots of pink and purple flowers"
 },
 "entry-31": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/605241637467429341/",
  "label": "Mark an Open Entry with a Runner",
  "alt": "Bright entry with a white console, hooks, a bench and a green runner leading to a kitchen"
 },
 "entry-32": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4596275348521453696/",
  "label": "Use an Umbrella Stand as a Vase",
  "alt": "Gold cylinder stand holding umbrellas and a bunch of blossom branches"
 },
 "entry-33": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/140806235298853/",
  "label": "Make a Basket Wall",
  "alt": "Entry with several hanging baskets of flowers, a mirror and a console"
 },
 "entry-34": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/4598245676104842304/",
  "label": "Hang a Macrame Planter in the Corner",
  "alt": "Macrame plant hanger beside a door with a potted plant on a stool"
 },
 "entry-35": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4590645893199352192/",
  "label": "Fill Lanterns with Moss and Eggs",
  "alt": "Black lanterns filled with moss and blue eggs on a console with stairs behind"
 },
 "entry-36": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/10344274147817471/",
  "label": "Wrap the Stair Rail in Flowers",
  "alt": "Staircase rail wrapped with faux greenery and flowers"
 },
 "hero": {
  "w": 896,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/28288303907336240/",
  "label": "Add Fairy Lights along the Back Edge",
  "alt": "Console with tulip vases, a round mirror, bunnies and string lights"
 }
};

const PRODUCTS = {
 "entry-03": [],
 "entry-01": [],
 "entry-02": [],
 "entry-04": [],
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
 "entry-30": [],
 "entry-31": [],
 "entry-32": [],
 "entry-33": [],
 "entry-34": [],
 "entry-35": [],
 "entry-36": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Add Fairy Lights along the Back Edge",
  "paras": [
   "A strand of tiny lights makes a console glow at dusk.",
   "Tulip vases, a round mirror, bunnies and string lights sit on this console.",
   "Choose battery lights with a timer.",
   "Use two tall vases on the ends and a few small ones between, with throws in the baskets below."
  ],
  "key": "entry-03"
 },
 {
  "n": 2,
  "title": "Pattern a Console with a Floral Runner",
  "paras": [
   "<p><strong>A runner gives a console some pattern without wallpaper.</strong> A floral runner, a bouquet, books and a basket dress this wood console.</p>",
   "Choose a floral that echoes the flowers in your vase.",
   "Keep the surface to three things: a bouquet, a candle and a short stack of books. A basket below handles the rest."
  ],
  "key": "entry-01"
 },
 {
  "n": 3,
  "title": "Frame a Wreath above the Console",
  "paras": [
   "A wreath inside a frame works like art.",
   "A framed wreath hangs above baskets and a fern on this rustic console.",
   "<ul><li>Hang it a hand's width above the console.</li><li>Two baskets underneath and a fern beside it make a complete setup.</li></ul>"
  ],
  "key": "entry-02"
 },
 {
  "n": 4,
  "title": "Slip a Jar inside a Basket",
  "paras": [
   "A basket works as a vase if you slip a jar inside.",
   "A bouquet in a basket sits with eggs and a rabbit under a mirror here.",
   "It adds warmth and hides the glass. Add a rabbit, a few eggs and a candle, then stop."
  ],
  "key": "entry-04"
 },
 {
  "n": 5,
  "title": "Pair Blue Hydrangeas with Stripes",
  "paras": [
   "Blue hydrangeas are dramatic on a white console.",
   "Blue hydrangeas, striped baskets and a striped runner rug dress this white console.",
   "<p><strong>Quick tip:</strong> Put them in a teal vase and add a lamp for height.</p>",
   "Stripes in the baskets and runner keep the palette fresh."
  ],
  "key": "entry-05"
 },
 {
  "n": 6,
  "title": "Light the Console with a Lamp and Branches",
  "paras": [
   "A lamp makes the console useful at night, not only pretty by day. Branches, a lamp, a mirror and tulips dress this console.",
   "Put the branches in a tall vase on the side with the lamp.",
   "Step the heights down toward the door."
  ],
  "key": "entry-06"
 },
 {
  "n": 7,
  "title": "Ring a Lantern with Eucalyptus and Eggs",
  "paras": [
   "A lantern ringed with eucalyptus makes a centerpiece in a minute.",
   "A white lantern sits on a wreath of eucalyptus with eggs and tulips here. Lay the stems in a circle and tuck eggs among them.",
   "Add a vase of white tulips and a strand of beads for a finish."
  ],
  "key": "entry-07"
 },
 {
  "n": 8,
  "title": "Force Forsythia on a Narrow Console",
  "paras": [
   "Forsythia branches bloom fast in a warm room.",
   "Woven lanterns, a tray and a bouquet sit on a narrow white console here.",
   "<ul><li>Cut stems in late winter and stand them in water.</li><li>Choose a console under 12 inches deep for a narrow hallway.</li></ul>"
  ],
  "key": "entry-08"
 },
 {
  "n": 9,
  "title": "Hang a Round Mirror by the Door",
  "paras": [
   "<p><strong>A mirror beside the door lets people check themselves on the way out and bounces light into the hall.</strong> A peach wreath hangs beside a round mirror and a console on this white door.</p>",
   "<ul><li>Pick a round mirror about 30 inches wide.</li><li>Hang it so the center sits at 57 to 60 inches.</li></ul>"
  ],
  "key": "entry-09"
 },
 {
  "n": 10,
  "title": "Put Cherry Blossoms by the Hall Mirror",
  "paras": [
   "Mirrors make narrow halls feel wider. A round mirror, a console and a vase of cherry blossoms line this hall.",
   "Place the mirror opposite a window so it reflects the light. Cherry blossom stems in a tall vase cost a few dollars at a grocery store."
  ],
  "key": "entry-10"
 },
 {
  "n": 11,
  "title": "Paper a Small Entry in Floral",
  "paras": [
   "Wallpaper works in a small entry because there is little wall to cover.",
   "Floral wallpaper, a mint console, a gold mirror and a striped rug fill this hall.",
   "Pick a soft floral on cream.",
   "A mint console and a pastel striped rug keep the colors consistent."
  ],
  "key": "entry-11"
 },
 {
  "n": 12,
  "title": "Hang a Grid of Six Botanicals",
  "paras": [
   "<p><strong>Six identical frames in two rows look like built-in art.</strong> Six botanical prints hang above a console with sconces here.</p>",
   "Use a level and keep 2 inches between frames.",
   "A pair of sconces on each side lights them and frees up the table."
  ],
  "key": "entry-12"
 },
 {
  "n": 13,
  "title": "Paint Cherry Blossoms on the Wall",
  "paras": [
   "A painted blossom branch is spring all year.",
   "Painted cherry blossoms, framed prints and a console fill this hall.",
   "<ul><li>Use a thin brush and a few shades of pink.</li><li>Add a vase of real branches beneath for a double effect.</li></ul>"
  ],
  "key": "entry-13"
 },
 {
  "n": 14,
  "title": "Fill a Basket with Daffodils",
  "paras": [
   "Daffodils are the cheapest sign of spring.",
   "A basket of daffodils, books and a round mirror sit on this entry console.",
   "A basket of them by the door says welcome. Wear gloves when cutting daffodils, since the sap bothers skin and shortens other flowers' vase life."
  ],
  "key": "entry-14"
 },
 {
  "n": 15,
  "title": "Add Trailing Plants to a Fluted Console",
  "paras": [
   "Trailing plants add softness to a modern console.",
   "A fluted wood console has an arched mirror, a lamp and trailing plants on shelves.",
   "<p><strong>Quick tip:</strong> Choose pothos or philodendron, which tolerate low light.</p>",
   "Mount a few small floating shelves beside the mirror for more plants."
  ],
  "key": "entry-15"
 },
 {
  "n": 16,
  "title": "Go Tall in a Big Foyer",
  "paras": [
   "In a big foyer, think tall. Tall vases of pink blossoms flank a cream console and round mirror here.",
   "Two floor vases with blossom branches frame the console from either side.",
   "Keep the console simple with one small vase and a diffuser."
  ],
  "key": "entry-16"
 },
 {
  "n": 17,
  "title": "Mount a Hook Rail over a Bench",
  "paras": [
   "A hook rail does more for an entry than a table.",
   "A hook rail with a straw hat and bag sits above a white bench with a basket of flowers here. Mount it at about 60 inches and keep it to five hooks.",
   "A bench beneath holds shoes in baskets, and rain boots can wait by the door."
  ],
  "key": "entry-17"
 },
 {
  "n": 18,
  "title": "Add Pastel Pillows to a Simple Bench",
  "paras": [
   "A simple bench with two pillows gives guests somewhere to put on shoes.",
   "A wood bench has sage and pink pillows, a basket of tulips and a wreath above.",
   "<ul><li>Choose pillows with washable covers.</li><li>A wreath on the wall above adds height.</li></ul>"
  ],
  "key": "entry-18"
 },
 {
  "n": 19,
  "title": "Hang a Seasonal Sign over the Hooks",
  "paras": [
   "<p><strong>A sign above the hooks doubles as a header for the wall.</strong> A Hello Spring sign hangs above a hook rail with a bunny and baskets on this console.</p>",
   "<ul><li>Pick a sign you can store flat.</li><li>You will put it away in June.</li></ul>"
  ],
  "key": "entry-19"
 },
 {
  "n": 20,
  "title": "Hang Greenery in Dead Space under the Stairs",
  "paras": [
   "Trailing vines make dead space feel like a garden. Trailing greenery hangs above a bench and woven baskets under these stairs.",
   "Use faux ivy hung from small hooks. Place three baskets under the bench for shoes and bags."
  ],
  "key": "entry-20"
 },
 {
  "n": 21,
  "title": "Run a Floral Runner along a Bench",
  "paras": [
   "A table runner on a bench adds pattern and protects the wood.",
   "A floral runner, a basket and dried grasses sit on this wooden bench.",
   "Put dried grasses in a jar next to it.",
   "Place a basket on top for gloves."
  ],
  "key": "entry-21"
 },
 {
  "n": 22,
  "title": "Dress a Coat Rail Bench in Spring Pillows",
  "paras": [
   "<p><strong>Pillows in a floral and a check make a bench feel dressed.</strong> A hook rail with a straw hat and jacket hangs above a bench with floral pillows and forsythia.</p>",
   "Add a pot of forsythia.",
   "Keep clean sneakers by the door so you can grab them on the way out."
  ],
  "key": "entry-22"
 },
 {
  "n": 23,
  "title": "Add Cubbies and Baskets",
  "paras": [
   "Cubbies hold shoes in a neat line.",
   "A built-in bench has cubbies and baskets under a coat rail and shelf.",
   "<ul><li>Add a basket to each so loose items go out of sight.</li><li>A shelf above the hooks gives extra storage for hats and scarves.</li></ul>"
  ],
  "key": "entry-23"
 },
 {
  "n": 24,
  "title": "Hang a White Rose Wreath on a Dark Door",
  "paras": [
   "A wreath on a dark door looks luxurious.",
   "A wreath of white roses and yellow flowers hangs on this navy door.",
   "White roses and small yellow flowers brighten it. Hang it from an over-door hook so you can swap it with the season."
  ],
  "key": "entry-24"
 },
 {
  "n": 25,
  "title": "Put Flowers at Both Ends of a Long Hall",
  "paras": [
   "A long hall needs a few anchors.",
   "A gold console and blossoms sit at one end of this hall, with a basket of tulips by the glass door.",
   "<p><strong>Quick tip:</strong> Put a console on one side and a big basket of flowers on the other.</p>",
   "A lantern pendant overhead lights the whole length."
  ],
  "key": "entry-25"
 },
 {
  "n": 26,
  "title": "Fill an Umbrella with Flowers",
  "paras": [
   "A hung umbrella makes a wreath alternative. A green umbrella holds a bouquet of daffodils on this white door.",
   "Tie a small jar of daffodils or tulips inside.",
   "Hang it on a hook and bring it in when rain is heavy."
  ],
  "key": "entry-26"
 },
 {
  "n": 27,
  "title": "Hang a Lemon Wreath",
  "paras": [
   "Lemon decor bridges spring and summer.",
   "A lemon wreath, a lantern and baskets of lemons dress this wood door. A lemon wreath and a basket of lemons say it all.",
   "Add a blue-striped mat for contrast."
  ],
  "key": "entry-27"
 },
 {
  "n": 28,
  "title": "Run a Floral Runner down a Narrow Hall",
  "paras": [
   "A runner defines a hall.",
   "A floral runner leads past a wood bench to a glass door here.",
   "<ul><li>Pick one with a floral border and a non-slip pad.</li><li>Keep furniture to one side so the runner shows.</li></ul>"
  ],
  "key": "entry-28"
 },
 {
  "n": 29,
  "title": "Hang Tulips above a Porch Bench",
  "paras": [
   "<p><strong>A covered porch bench with a basket of umbrellas is practical and cute.</strong> A porch bench with pillows, a basket of umbrellas and hanging tulips sits by a wreath here.</p>",
   "<ul><li>Choose a bright patterned rug.</li><li>Hang a basket of tulips on the wall for color at eye level.</li></ul>"
  ],
  "key": "entry-29"
 },
 {
  "n": 30,
  "title": "Flank a Formal Door with Topiaries",
  "paras": [
   "Symmetry suits a formal door. Two topiaries and pots of pink and purple flowers flank this cream double door.",
   "Put a topiary in a pot on each side and ring it with seasonal flowers. Use terracotta or stone planters at least 16 inches wide so they look in scale."
  ],
  "key": "entry-30"
 },
 {
  "n": 31,
  "title": "Mark an Open Entry with a Runner",
  "paras": [
   "In an open plan, mark the entry with a runner.",
   "A sage runner leads from the door to the kitchen in this entry with a white console, hooks and bench.",
   "A runner separates the door from the kitchen.",
   "A hook rail and bench keep the zone useful."
  ],
  "key": "entry-31"
 },
 {
  "n": 32,
  "title": "Use an Umbrella Stand as a Vase",
  "paras": [
   "<p><strong>An umbrella stand works as a vase for branches.</strong> A gold cylinder stand holds umbrellas and blossom branches here.</p>",
   "Put a tall bunch behind the umbrellas.",
   "Pick a stand at least 20 inches tall."
  ],
  "key": "entry-32"
 },
 {
  "n": 33,
  "title": "Make a Basket Wall",
  "paras": [
   "Hanging baskets use wall space for flowers.",
   "Several hanging baskets of flowers surround a mirror and console in this entry.",
   "<ul><li>Use sturdy hooks and light baskets.</li><li>Group them at different heights for a casual look.</li></ul>"
  ],
  "key": "entry-33"
 },
 {
  "n": 34,
  "title": "Hang a Macrame Planter in the Corner",
  "paras": [
   "A hanging planter in a corner brings green up high.",
   "A macrame hanger sits beside a door with a potted plant on a stool.",
   "Use a ceiling hook rated for the weight. Add a plant on a stool underneath for a layered look."
  ],
  "key": "entry-34"
 },
 {
  "n": 35,
  "title": "Fill Lanterns with Moss and Eggs",
  "paras": [
   "Lanterns look good with spring fillers.",
   "Black lanterns filled with moss and blue eggs sit on a console with stairs behind.",
   "<p><strong>Quick tip:</strong> Layer moss at the bottom and add a few eggs.</p>",
   "Pair them with a bouquet in a glass vase."
  ],
  "key": "entry-35"
 },
 {
  "n": 36,
  "title": "Wrap the Stair Rail in Flowers",
  "paras": [
   "A garland on a staircase makes the entry feel like a garden. Faux greenery and flowers wrap this staircase rail.",
   "Use faux ivy and flowers wired to the rail.",
   "Trim loose ends so nothing catches a sleeve."
  ],
  "key": "entry-36"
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
<p>An entryway should work first and look good second: somewhere to drop keys, hang a coat and take off shoes.</p>
<p>Spring is the easiest time to freshen it, with flowers, lighter colors and a few smart storage moves.</p>
<p>Here are 36 ideas for consoles, benches, hooks, halls and stairs.</p>
${photo("hero")}

<h2>Five Rules for a Spring Entryway</h2>
<p><strong>Work first.</strong> Hooks, a bench and baskets handle the daily mess.</p>
<p><strong>Add a mirror.</strong> It bounces light and doubles the flowers.</p>
<p><strong>Use something living.</strong> Branches, daffodils or trailing plants say spring.</p>
<p><strong>Pick washable textiles.</strong> Runners and pillow covers should survive muddy boots.</p>
<p><strong>Keep the path clear.</strong> Decorate the sides, not the walkway.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Spring Entry Mistakes (and Fixes)</h2>
<p><strong>Crowding the door swing.</strong> Check that planters and furniture do not block it.</p>
<p><strong>Mounting hooks into drywall alone.</strong> Use studs or rated anchors.</p>
<p><strong>Hanging a mirror too high.</strong> Center it at 57 to 60 inches.</p>
<p><strong>Leaving cords across the floor.</strong> Tape them along the baseboard.</p>
<p>Start with hooks and a bench, then add one bouquet and a mirror. An entry that works is already half done, and the flowers finish it.</p>
`;

module.exports = { body };
