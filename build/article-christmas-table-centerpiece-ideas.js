// Body content for "28 Christmas Table Centerpiece Ideas That Won't Block the Conversation". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "christmas-table-centerpiece-ideas";
const PRODUCT_DIR = "christmas-table-centerpiece-ideas-products";

const PHOTOS = {
 "tc-05": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/681310249929781475/",
  "label": "Run Tapers Down a Garland",
  "alt": "Six white taper candles in brass holders at the end of a pine garland with string lights and pinecones"
 },
 "tc-01": {
  "w": 1206,
  "h": 1498,
  "pin": "https://www.pinterest.com/pin/92957179805126936/",
  "label": "Stagger Hurricanes in Three Heights",
  "alt": "Three glass hurricane holders of different heights with cream pillar candles, pinecones and pine on a wood table"
 },
 "tc-02": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/505529126947829515/",
  "label": "Float Candles and Cranberries",
  "alt": "Three glass cylinders with floating candles, cranberries and pine sprigs in water beside pinecones"
 },
 "tc-03": {
  "w": 1024,
  "h": 1414,
  "pin": "https://www.pinterest.com/pin/295830269299882973/",
  "label": "Fill a Glass Hurricane With Ornaments",
  "alt": "A tall glass hurricane packed with red, green and silver ornaments, pinecones and lights on a round wood tray"
 },
 "tc-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4605352943359808064/",
  "label": "Fill a Wood Trough With Candles",
  "alt": "A rustic wood trough with three cream pillar candles, pine sprigs and pinecones on a linen tablecloth"
 },
 "tc-06": {
  "w": 800,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/92464598594612317/",
  "label": "Light Lanterns Among the Greenery",
  "alt": "Two black lanterns with candles on a bed of pine, pinecones, ornaments and red berries on a rustic table"
 },
 "tc-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/448460075415968892/",
  "label": "Turn a Birch Log Into a Candle Holder",
  "alt": "A bark-covered birch log holding six glowing tealights on a white table runner"
 },
 "tc-08": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/895583075922114033/",
  "label": "Set Candles on Wood Slices",
  "alt": "Three bark-edged wood slices topped with candles ringed in pine, pinecones and red berries"
 },
 "tc-09": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4605986275886072384/",
  "label": "Lay a Pre-Lit Garland as a Runner",
  "alt": "A pre-lit eucalyptus and red berry garland running down a linen table runner"
 },
 "tc-10": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1053279431651477750/",
  "label": "Keep a Eucalyptus Garland Low",
  "alt": "A eucalyptus garland with pinecones and string lights down a rustic plank table set with white plates"
 },
 "tc-11": {
  "w": 736,
  "h": 1235,
  "pin": "https://www.pinterest.com/pin/10062799162822049/",
  "label": "Turn the Table Into a Grazing Board",
  "alt": "A winter grazing table garland of figs, pears, grapes, nuts and cheese among pine and pinecones"
 },
 "tc-12": {
  "w": 832,
  "h": 1149,
  "pin": "https://www.pinterest.com/pin/155585362123354807/",
  "label": "Fill a Dough Bowl With Citrus and Cinnamon",
  "alt": "A wooden dough bowl filled with oranges, orange slices, cinnamon sticks, star anise, pine and eucalyptus"
 },
 "tc-13": {
  "w": 768,
  "h": 1333,
  "pin": "https://www.pinterest.com/pin/4591842146754107456/",
  "label": "Fill a Tray With Pinecones and Cinnamon",
  "alt": "A wooden tray with handles holding pinecones, cinnamon sticks and pine sprigs on a kitchen counter"
 },
 "tc-14": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1112881757951984861/",
  "label": "Put Berry Stems in a Ribbed Vase",
  "alt": "A cream ribbed vase of frosted pine and red berry stems on a linen runner beside a wine glass and a red apple"
 },
 "tc-15": {
  "w": 574,
  "h": 963,
  "pin": "https://www.pinterest.com/pin/127648970684435314/",
  "label": "Mix White Florals and Gold Ornaments",
  "alt": "White roses, silvery pine and gold ornaments in a gold bowl on a marble table in front of a mantel garland"
 },
 "tc-16": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/459296862024106349/",
  "label": "Fill a Silver Vase With Pine and Ornaments",
  "alt": "A silver vase of pine and silver ornaments with taper candles, a silver reindeer and a star on a linen runner"
 },
 "tc-17": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/298222806598210231/",
  "label": "Hang Ornaments on Branches",
  "alt": "Tall glass cylinder vases holding twig branches hung with gold and silver ornaments beside wine glasses"
 },
 "tc-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4595290225802645568/",
  "label": "Style a Brass Tray Vignette",
  "alt": "A round brass tray with magnolia leaves, red berries, glass candles, a nut bowl and a brass horse on a coffee table"
 },
 "tc-19": {
  "w": 736,
  "h": 1450,
  "pin": "https://www.pinterest.com/pin/2392606047490041/",
  "label": "Line Up Poinsettias in White Pots",
  "alt": "Red poinsettias in white pots along a polished dining table with champagne flutes"
 },
 "tc-20": {
  "w": 1023,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4593671707294353472/",
  "label": "Group Figures on a Silver Tray",
  "alt": "A silver beaded tray with a nutcracker, ceramic Christmas trees, red ornaments, gold bells and a candle"
 },
 "tc-21": {
  "w": 1023,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/546624473545281990/",
  "label": "Cluster Pillars With Mercury Glass",
  "alt": "A large silver tray with glass pillar candles, clear ornaments, a silver star and a mercury glass tree on a green tablecloth"
 },
 "tc-22": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/25684660370740650/",
  "label": "Mirror a Tray With Glitter Trees",
  "alt": "Glitter cone trees, a silver deer and pinecones on a mirrored tray with a chain-link edge"
 },
 "tc-23": {
  "w": 1000,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/4607252864111665728/",
  "label": "Use a Mini Tree as a Centerpiece",
  "alt": "A small lit Christmas tree in a burlap-wrapped pot on a table set with white plates, holly and candles"
 },
 "tc-24": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/781585710379730819/",
  "label": "Build a Gingerbread Village Runner",
  "alt": "A row of gingerbread houses and frosted bottle brush trees on a linen table runner with fake snow"
 },
 "tc-25": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/382454193382103176/",
  "label": "Put a Gingerbread House on Cotton Snow",
  "alt": "A gingerbread house on cotton snow in a scalloped wood tray with wood trees and a vase of red berries"
 },
 "tc-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4602186318128478272/",
  "label": "Fill a Jar With Candy Canes",
  "alt": "Red and white candy canes in a glass vase tied with a red bow beside a wrapped gift on a snowflake tablecloth"
 },
 "tc-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/254453447694674129/",
  "label": "Put a Village Under a Cloche",
  "alt": "A small Christmas village with snowy trees under a glass cloche on a wood pedestal over a plaid runner"
 },
 "tc-28": {
  "w": 508,
  "h": 903,
  "pin": "https://www.pinterest.com/pin/304063412366476370/",
  "label": "Group Several Cloches",
  "alt": "Three glass cloches of different sizes with trees, pinecones and glowing orbs on a windowsill"
 },
 "hero": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/681310249929781475/",
  "label": "Run Tapers Down a Garland",
  "alt": "Six white taper candles in brass holders at the end of a pine garland with string lights and pinecones"
 }
};

const PRODUCTS = {
 "tc-05": [
  {
   "asin": "B07W554ZNB",
   "title": "Brass Taper Candle Holders, Set of 3",
   "w": 551,
   "h": 1500
  },
  {
   "asin": "B07GN7F516",
   "title": "Battery Fairy Lights, 33ft Copper Wire",
   "w": 1368,
   "h": 1262
  }
 ],
 "tc-01": [
  {
   "asin": "B0BFZWX5GN",
   "title": "Glass Hurricane Candle Holders, Set of 3",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B07WDDYG7V",
   "title": "Flameless LED Pillar Candles with Remote, Set of 3",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-02": [
  {
   "asin": "B09ZV1YMY9",
   "title": "Glass Cylinder Vases, 8 Inch, Set of 3",
   "w": 1500,
   "h": 987
  },
  {
   "asin": "B019YGT1FA",
   "title": "White Floating Candles, 3 Inch, 24-Pack",
   "w": 1498,
   "h": 1500
  }
 ],
 "tc-03": [
  {
   "asin": "B01D1XQJKM",
   "title": "Large Glass Cylinder Hurricane Vase, 16 Inch",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0BT4D3M4J",
   "title": "Shatterproof Mini Ball Ornaments, 36-Count",
   "w": 635,
   "h": 1500
  }
 ],
 "tc-04": [
  {
   "asin": "B08K7S9R68",
   "title": "Rustic Acacia Wood Trough Tray",
   "w": 1500,
   "h": 448
  },
  {
   "asin": "B07WN8MVYV",
   "title": "Flameless LED Pillar Candles with Remote, Set of 9",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-06": [
  {
   "asin": "B0DZWYCYSL",
   "title": "Black Metal Candle Lanterns, Set of 2",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0D922TTWS",
   "title": "Artificial Pine Branches Greenery Picks, 40-Piece",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-07": [
  {
   "asin": "B07XCT3VWG",
   "title": "Birch Log Tealight Candle Holders, Set of 3",
   "w": 1359,
   "h": 1488
  },
  {
   "asin": "B08BY6PDM5",
   "title": "Unscented Tealight Candles, 100-Pack",
   "w": 1500,
   "h": 1492
  }
 ],
 "tc-08": [
  {
   "asin": "B07D3YH5FS",
   "title": "Natural Wood Slices with Bark, 16-Piece",
   "w": 894,
   "h": 934
  },
  {
   "asin": "B0FKTGBYPR",
   "title": "Christmas Berry Pine Candle Rings, 4-Piece",
   "w": 1500,
   "h": 1091
  }
 ],
 "tc-09": [
  {
   "asin": "B0H2VPR58Y",
   "title": "Pre-Lit Eucalyptus Christmas Garland, 9 Ft",
   "w": 1500,
   "h": 1123
  },
  {
   "asin": "B0BC9NDKBH",
   "title": "Farmhouse Table Runner, 16x72 Inch",
   "w": 1500,
   "h": 1219
  }
 ],
 "tc-10": [
  {
   "asin": "B0CF565F85",
   "title": "Faux Eucalyptus Garland, 6 Ft, 2-Pack",
   "w": 1500,
   "h": 1179
  },
  {
   "asin": "B0B9BLPTMB",
   "title": "Warm White Battery String Lights, 50 LED",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-11": [
  {
   "asin": "B0BVM978HH",
   "title": "Large Acacia Charcuterie Board, 36 Inch",
   "w": 1500,
   "h": 844
  },
  {
   "asin": "B0GWDC834H",
   "title": "Artificial Cedar Christmas Garland, 9 Ft",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-12": [
  {
   "asin": "B0BWXL8FRM",
   "title": "Hand Carved Wooden Dough Bowl, 30 Inch",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0H6JTCSN8",
   "title": "Dried Orange Slices and Cinnamon Craft Kit",
   "w": 1499,
   "h": 1500
  }
 ],
 "tc-13": [
  {
   "asin": "B09PFPJ4FS",
   "title": "Rustic Wooden Tray with Handles, 14 Inch",
   "w": 1200,
   "h": 1200
  },
  {
   "asin": "B0FG93HW19",
   "title": "Whole Cinnamon Sticks, 16 Oz Jar",
   "w": 858,
   "h": 1000
  }
 ],
 "tc-14": [
  {
   "asin": "B07VNN1CK5",
   "title": "Snow Flocked Red Berry Pinecone Picks, 10-Pack",
   "w": 978,
   "h": 1000
  },
  {
   "asin": "B0D4537YMT",
   "title": "Ribbed Ceramic Flower Vase, Textured",
   "w": 836,
   "h": 1500
  }
 ],
 "tc-15": [
  {
   "asin": "B07FPN2SQG",
   "title": "Artificial White Roses with Stems, 50-Piece",
   "w": 1500,
   "h": 1484
  },
  {
   "asin": "B0CJ29Y8C8",
   "title": "Gold Glitter Ball Christmas Picks, 30-Pack",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-16": [
  {
   "asin": "B0145NS90A",
   "title": "Antique Silver Mercury Glass Cylinder Vase",
   "w": 1185,
   "h": 1500
  },
  {
   "asin": "B01L9OZQ7C",
   "title": "Silver Shatterproof Ball Ornaments, 32-Pack",
   "w": 852,
   "h": 1418
  }
 ],
 "tc-17": [
  {
   "asin": "B07254V73Y",
   "title": "Glass Cylinder Vases, Set of 3",
   "w": 826,
   "h": 1405
  },
  {
   "asin": "B0H7B3XS6Y",
   "title": "Silver Glitter Berry Twig Sprays, 24-Pack",
   "w": 1472,
   "h": 1500
  }
 ],
 "tc-18": [
  {
   "asin": "B091GYWWYZ",
   "title": "Round Brass Decorative Tray, 13.4 Inch",
   "w": 1472,
   "h": 1473
  },
  {
   "asin": "B0DPMX4R9M",
   "title": "Red Magnolia Christmas Picks with Berries, 2-Pack",
   "w": 898,
   "h": 1500
  }
 ],
 "tc-19": [
  {
   "asin": "B09V6XV5QZ",
   "title": "White Ceramic Planter Pots, 6 Inch, 4-Pack",
   "w": 1500,
   "h": 1371
  },
  {
   "asin": "B07X59N66P",
   "title": "Red Velveteen Poinsettia Stems, Artificial",
   "w": 1007,
   "h": 1010
  }
 ],
 "tc-20": [
  {
   "asin": "B0H6MR66N8",
   "title": "Silver Serving Tray, Vintage Metal Platter",
   "w": 1500,
   "h": 1088
  },
  {
   "asin": "B0BHPHNZFJ",
   "title": "Wooden Nutcracker Ornament, 12 Inch",
   "w": 458,
   "h": 1500
  }
 ],
 "tc-21": [
  {
   "asin": "B08YCJG83G",
   "title": "Modern Round Serving Tray, 15.5 Inch, White and Silver",
   "w": 1500,
   "h": 692
  },
  {
   "asin": "B09S24TQVP",
   "title": "Flameless LED Ivory Pillar Candles, Set of 3",
   "w": 1500,
   "h": 1359
  }
 ],
 "tc-22": [
  {
   "asin": "B0BHVJZKG3",
   "title": "Glitter Cone Tabletop Christmas Trees, Silver, 3-Pack",
   "w": 1500,
   "h": 1456
  },
  {
   "asin": "B0838W479Q",
   "title": "Silver Mirror Decorative Tray, 11 x 14 Inch",
   "w": 1076,
   "h": 792
  }
 ],
 "tc-23": [
  {
   "asin": "B0C338ZBGM",
   "title": "Pre-Lit 2ft Tabletop Christmas Tree with Burlap Base",
   "w": 1124,
   "h": 1500
  },
  {
   "asin": "B0DZSLRLPP",
   "title": "Natural Burlap Fabric Roll",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-24": [
  {
   "asin": "B09QH4SKBH",
   "title": "Lighted Frosted Bottle Brush Trees, Set of 2",
   "w": 1494,
   "h": 1500
  },
  {
   "asin": "B0DG6PY4VD",
   "title": "Fake Snow Blanket Rolls, 3-Pack",
   "w": 1500,
   "h": 1456
  }
 ],
 "tc-25": [
  {
   "asin": "B0DG6PY4VD",
   "title": "Fake Snow Blanket Rolls, 3-Pack",
   "w": 1500,
   "h": 1456
  },
  {
   "asin": "B07VNN1CK5",
   "title": "Snow Flocked Red Berry Pinecone Picks, 10-Pack",
   "w": 978,
   "h": 1000
  }
 ],
 "tc-26": [
  {
   "asin": "B0DMSBXDNT",
   "title": "Large Glass Apothecary Jar, 15 Inch",
   "w": 600,
   "h": 1398
  },
  {
   "asin": "B09XQ5ZNFT",
   "title": "Red Velvet Wired Ribbon, 2.5 Inch, 25 Yards",
   "w": 750,
   "h": 1500
  }
 ],
 "tc-27": [
  {
   "asin": "B01JKK2USU",
   "title": "Glass Cloche Dome with Wood Base, 9 Inch",
   "w": 1025,
   "h": 1448
  },
  {
   "asin": "B0CCNPFVLW",
   "title": "Ceramic Christmas Village Houses Set, LED Lit",
   "w": 1500,
   "h": 1500
  }
 ],
 "tc-28": [
  {
   "asin": "B01JKK2USU",
   "title": "Glass Cloche Dome with Wood Base, 9 Inch",
   "w": 1025,
   "h": 1448
  },
  {
   "asin": "B07D9TYCVR",
   "title": "Battery Micro LED Fairy Lights, Warm White",
   "w": 1500,
   "h": 1489
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Run Tapers Down a Garland",
  "paras": [
   "A garland gives you a runner and a candle holder in one.",
   "Tall ivory tapers stand in the greenery along a wood table here, with pinecones, berries and tiny lights.",
   "Cut the garland to fit the table, and leave room at each end for place settings.",
   "Use LED tapers. Real flames and dry greenery are a bad mix."
  ],
  "key": "tc-05"
 },
 {
  "n": 2,
  "title": "Stagger Hurricanes in Three Heights",
  "paras": [
   "<p><strong>Three heights make a centerpiece look designed.</strong> Three glass hurricanes in different sizes stand on a wood table here, each with a pillar candle on pine and cones.</p>",
   "Keep the tallest under 14 inches, so you can see across the table.",
   "Fill the base with greenery to hide the candle holder."
  ],
  "key": "tc-01"
 },
 {
  "n": 3,
  "title": "Float Candles and Cranberries",
  "paras": [
   "Floating candles look like a candle show in a glass.",
   "Cranberries and pine sprigs sit in water in tall glass cylinders here, with white candles floating on top.",
   "<ul><li>Use a vase that is at least 8 inches tall and 4 inches wide.</li><li>Add a few drops of water at the start so the berries float.</li></ul>"
  ],
  "key": "tc-02"
 },
 {
  "n": 4,
  "title": "Fill a Glass Hurricane With Ornaments",
  "paras": [
   "A big glass cylinder is an easy ornament display.",
   "A big cylinder is packed with red and green ornaments, pinecones and lights here, on a wooden tray with greenery.",
   "Use shatterproof ornaments, which are cheaper and safe near kids. Add a string of fairy lights from the top."
  ],
  "key": "tc-03"
 },
 {
  "n": 5,
  "title": "Fill a Wood Trough With Candles",
  "paras": [
   "A trough holds candles and greenery in one low line.",
   "A rustic wood trough has pillar candles in different heights among pine and pinecones here, on a linen runner.",
   "<p><strong>Quick tip:</strong> Use flameless pillars for a long dinner.</p>",
   "Put floral foam in the base, so you can anchor the stems."
  ],
  "key": "tc-04"
 },
 {
  "n": 6,
  "title": "Light Lanterns Among the Greenery",
  "paras": [
   "Lanterns glow from every angle. Black metal lanterns with candles stand in a bed of pine and ornaments here on a rustic table.",
   "Use lanterns that are at least 12 inches tall.",
   "Add battery candles inside to keep it safe."
  ],
  "key": "tc-06"
 },
 {
  "n": 7,
  "title": "Turn a Birch Log Into a Candle Holder",
  "paras": [
   "A log gives you a runner in a single piece.",
   "A birch log with six tealights sits on a linen runner here, with plates and glasses beside it. Make one by drilling holes slightly larger than tealight cups.",
   "Set it on a heat-safe mat, and use LED tealights if you prefer."
  ],
  "key": "tc-07"
 },
 {
  "n": 8,
  "title": "Set Candles on Wood Slices",
  "paras": [
   "Wood slices give candles a rustic base.",
   "Three bark-edged wood slices hold candles in wreaths of pine, berries and cones here.",
   "<ul><li>Vary the slice sizes, and place them in a triangle.</li><li>Keep the wreaths trimmed, so the candles stand clear of the greenery.</li></ul>"
  ],
  "key": "tc-08"
 },
 {
  "n": 9,
  "title": "Lay a Pre-Lit Garland as a Runner",
  "paras": [
   "<p><strong>A pre-lit garland saves an afternoon of untangling.</strong> A garland of eucalyptus and red berries with lights runs down a white runner on a dark table here.</p>",
   "<ul><li>Hide the battery pack under a napkin or the runner.</li><li>Test the lights before dinner.</li></ul>"
  ],
  "key": "tc-09"
 },
 {
  "n": 10,
  "title": "Keep a Eucalyptus Garland Low",
  "paras": [
   "A low garland leaves room for plates. Eucalyptus with pinecones and fairy lights weaves down a rustic table here, with glasses on each side.",
   "Keep the garland under 6 inches tall. Use a runner underneath to protect the wood."
  ],
  "key": "tc-10"
 },
 {
  "n": 11,
  "title": "Turn the Table Into a Grazing Board",
  "paras": [
   "Food is the best decor, and it saves you from making a separate centerpiece.",
   "Figs, grapes, cheese and nuts are laid out along a cedar garland here, with pinecones and candles.",
   "Set out food just before guests sit down.",
   "Keep cheese cold until then, and replace anything after two hours."
  ],
  "key": "tc-11"
 },
 {
  "n": 12,
  "title": "Fill a Dough Bowl With Citrus and Cinnamon",
  "paras": [
   "<p><strong>A wooden bowl of oranges smells as good as it looks.</strong> Orange halves, whole oranges, star anise and cinnamon sticks sit in a long wooden bowl with pine and eucalyptus here.</p>",
   "Use a mix of whole and sliced fruit.",
   "Replace the fruit after a few days."
  ],
  "key": "tc-12"
 },
 {
  "n": 13,
  "title": "Fill a Tray With Pinecones and Cinnamon",
  "paras": [
   "A tray makes loose pieces look like a centerpiece.",
   "Pinecones and cinnamon sticks fill a wood tray with handles here, on a marble counter.",
   "<ul><li>Bake pinecones at 200°F for 45 minutes to drive out insects.</li><li>Add a candle in a jar for scent.</li></ul>"
  ],
  "key": "tc-13"
 },
 {
  "n": 14,
  "title": "Put Berry Stems in a Ribbed Vase",
  "paras": [
   "A bunch of red berries in a cream vase is simple and bold.",
   "Flocked red berry stems fill a ribbed cream vase here, with a tree glowing behind.",
   "Cut the stems at different heights for a rounded shape. Keep it under 14 inches for a dining table."
  ],
  "key": "tc-14"
 },
 {
  "n": 15,
  "title": "Mix White Florals and Gold Ornaments",
  "paras": [
   "White flowers with gold feel classic.",
   "White roses, pine and gold ornaments sit in a low bowl here, on a marble counter in front of a mantel.",
   "<p><strong>Quick tip:</strong> Use faux flowers that you can reuse.</p>",
   "Tuck gold balls on picks into the arrangement."
  ],
  "key": "tc-15"
 },
 {
  "n": 16,
  "title": "Fill a Silver Vase With Pine and Ornaments",
  "paras": [
   "Silver makes pine look festive. A mercury glass vase holds pine and silver ornaments on a linen runner here, with tapers and reindeer.",
   "Cut pine sprigs fresh and trim them to fit.",
   "Add silver picks for sparkle."
  ],
  "key": "tc-16"
 },
 {
  "n": 17,
  "title": "Hang Ornaments on Branches",
  "paras": [
   "Branches in a vase turn ornaments into a sculpture.",
   "Bare branches hold silver and gold ornaments in clear vases here, with lights wrapped around. Use sturdy branches and lightweight ornaments.",
   "Fill the vase with decorative stones to anchor it."
  ],
  "key": "tc-17"
 },
 {
  "n": 18,
  "title": "Style a Brass Tray Vignette",
  "paras": [
   "A tray groups what you have into one scene.",
   "A brass tray holds a candle, nuts, magnolia leaves and berries here, with a horse figurine.",
   "<ul><li>Choose three heights: one tall, one medium and one low.</li><li>Place it on a coffee table or a side table.</li></ul>"
  ],
  "key": "tc-18"
 },
 {
  "n": 19,
  "title": "Line Up Poinsettias in White Pots",
  "paras": [
   "<p><strong>Poinsettias in white pots look sleek.</strong> Red poinsettias in white pots line a polished table here, with glasses and napkins.</p>",
   "<ul><li>Use pots about 6 inches wide, and space them evenly.</li><li>Choose faux if the table is warm, since real ones wilt.</li></ul>"
  ],
  "key": "tc-19"
 },
 {
  "n": 20,
  "title": "Group Figures on a Silver Tray",
  "paras": [
   "A tray lets you mix little pieces without clutter. A nutcracker, white trees, red ornaments and a candle sit on a silver tray on a wooden island here.",
   "Pick a theme: nutcracker, trees or ornaments. Vary heights, with the nutcracker at the back."
  ],
  "key": "tc-20"
 },
 {
  "n": 21,
  "title": "Cluster Pillars With Mercury Glass",
  "paras": [
   "Silver and candlelight are a classic.",
   "Three pillar candles, silver trees and glass ornaments sit on a silver tray over a green cloth here.",
   "Use LED pillars to be safe.",
   "Set the tray on a runner so it doesn't scratch."
  ],
  "key": "tc-21"
 },
 {
  "n": 22,
  "title": "Mirror a Tray With Glitter Trees",
  "paras": [
   "<p><strong>A mirrored tray doubles every sparkle.</strong> Glitter cone trees, a silver reindeer and frosted pinecones sit on a mirrored tray here.</p>",
   "Choose a tray with edges, so nothing slides.",
   "Keep a microfiber cloth to wipe prints."
  ],
  "key": "tc-22"
 },
 {
  "n": 23,
  "title": "Use a Mini Tree as a Centerpiece",
  "paras": [
   "A tiny tree takes up little room and gives a lot.",
   "A lit mini tree in burlap sits on a table with holly and glasses here.",
   "<ul><li>Choose a pre-lit tree, so there are no cords.</li><li>Wrap the pot in burlap or fabric.</li></ul>"
  ],
  "key": "tc-23"
 },
 {
  "n": 24,
  "title": "Build a Gingerbread Village Runner",
  "paras": [
   "A village on a runner is a conversation starter.",
   "Little gingerbread houses and trees run down a linen runner here, with plates on each side.",
   "Use lightweight houses, and fix them with museum putty. Keep the village low, so people can talk."
  ],
  "key": "tc-24"
 },
 {
  "n": 25,
  "title": "Put a Gingerbread House on Cotton Snow",
  "paras": [
   "A single house can be a centerpiece.",
   "A gingerbread house on cotton snow sits next to a vase of red berries and wooden trees here.",
   "<p><strong>Quick tip:</strong> Use batting for snow, and lay it flat.</p>",
   "Keep it away from the candles."
  ],
  "key": "tc-25"
 },
 {
  "n": 26,
  "title": "Fill a Jar With Candy Canes",
  "paras": [
   "Candy canes are the cheapest centerpiece. A glass jar of candy canes tied with a red ribbon sits on a holiday cloth here, with a little gift.",
   "Fill the jar to the top, and tie a bow.",
   "Use wrapped canes to keep them fresh."
  ],
  "key": "tc-26"
 },
 {
  "n": 27,
  "title": "Put a Village Under a Cloche",
  "paras": [
   "A glass dome protects a scene and makes it special.",
   "A village with a tree sits under a glass cloche on a wood stand here, with plaid and a candle. Place the scene on a cake stand.",
   "Add a string of lights inside."
  ],
  "key": "tc-27"
 },
 {
  "n": 28,
  "title": "Group Several Cloches",
  "paras": [
   "Cloches in different sizes tell a story.",
   "Glass cloches over orbs, trees and pinecones glow on a windowsill here, with fairy lights inside.",
   "<ul><li>Group three or five, and vary heights.</li><li>Place them where light can pass.</li></ul>"
  ],
  "key": "tc-28"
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
<p>A centerpiece should make the table look good and still let people see each other across it.</p>
<p>Most dinner tables fail on height. Anything over about twelve inches blocks faces, and anything too wide leaves no room for dishes.</p>
<p>These 28 ideas cover candles, garlands, vases, trays and tiny villages, with the sizes and safety tips that make them work.</p>
${photo("hero")}

<h2>Five Rules for a Centerpiece That Works at Dinner</h2>
<p><strong>Keep it low or lifted.</strong> Under twelve inches, or tall and slim above eye level, so conversation can flow.</p>
<p><strong>Leave room for dishes.</strong> Keep a footprint of about a foot wide and leave room for platters.</p>
<p><strong>Use odd numbers.</strong> Three candles or five pinecones look more natural than pairs.</p>
<p><strong>Choose flameless near greenery.</strong> LED candles are safe with dry garland and ornaments.</p>
<p><strong>Finish it early.</strong> Set the centerpiece the day before so dinner day is for cooking.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Centerpiece Mistakes (and Fixes)</h2>
<p><strong>Too tall.</strong> If you can't see the person across from you, lower it.</p>
<p><strong>Scented candles near food.</strong> Choose unscented ones at the table.</p>
<p><strong>Forgetting the base.</strong> Put trays and runners under pieces to protect the wood.</p>
<p><strong>Overfilling.</strong> Leave breathing space between items so each one reads.</p>
<p>Choose one idea, build it the day before and light it as guests sit down. A simple centerpiece, done well, beats a crowded one.</p>
`;

module.exports = { body };
