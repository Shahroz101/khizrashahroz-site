// Body content for "31 Boho Christmas Decor Ideas That Add Warmth Without Looking Beige". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "boho-christmas-decor-ideas";
const PRODUCT_DIR = "boho-christmas-decor-ideas-products";

const PHOTOS = {
 "bo-02": {
  "w": 736,
  "h": 1285,
  "pin": "https://www.pinterest.com/pin/1041738957578841238/",
  "label": "Layer Textures Instead of Adding Colors",
  "alt": "A boho living room with a decorated tree, macrame wall hanging, pampas in a terracotta vase and candles on a wood tray"
 },
 "bo-01": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/647533252720816992/",
  "label": "Stand a Feather Tree in a Rattan Basket",
  "alt": "A white feather-flocked Christmas tree with copper ornaments in a round rattan basket beside a sunburst mirror"
 },
 "bo-05": {
  "w": 736,
  "h": 1174,
  "pin": "https://www.pinterest.com/pin/550565123219528801/",
  "label": "Flock the Tree and Keep the Room Neutral",
  "alt": "A cream living room with a flocked Christmas tree, woven baskets of gifts and a jute rug"
 },
 "bo-03": {
  "w": 794,
  "h": 1161,
  "pin": "https://www.pinterest.com/pin/492649953939469/",
  "label": "Swap the Tree Skirt for Baskets",
  "alt": "Two wicker baskets of wrapped gifts under a Christmas tree on a white faux fur mat"
 },
 "bo-04": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/905364331352884580/",
  "label": "Hang a Macramé Tree and Keep It Simple",
  "alt": "A boho living room with a Christmas tree hung with macrame ornaments, pampas, a cream sofa and a round wood table"
 },
 "bo-06": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/1038853839079604712/",
  "label": "String Dried Orange Slices on Your Tree",
  "alt": "A hand hanging dried orange slice ornaments strung with wooden beads on a Christmas tree"
 },
 "bo-07": {
  "w": 1025,
  "h": 1367,
  "pin": "https://www.pinterest.com/pin/508132770480699869/",
  "label": "Make a Macramé Angel",
  "alt": "A macrame angel ornament with a wooden bead head and fringed skirt hanging on a pine branch"
 },
 "bo-08": {
  "w": 675,
  "h": 1211,
  "pin": "https://www.pinterest.com/pin/934496991458913847/",
  "label": "Make Macramé Trees in Muted Colors",
  "alt": "Three macrame Christmas tree ornaments in sage, cream and rust with wooden stars hanging from a branch"
 },
 "bo-09": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/3940718421379099/",
  "label": "Cover Plain Balls With Crochet",
  "alt": "Three crocheted ball ornaments in burgundy, green and cream with jute bows on a Christmas tree"
 },
 "bo-10": {
  "w": 906,
  "h": 1079,
  "pin": "https://www.pinterest.com/pin/271482683783802488/",
  "label": "Starch Crochet Stars",
  "alt": "Two crocheted star ornaments in cream and tan with wooden bead tops hanging on a Christmas tree"
 },
 "bo-11": {
  "w": 768,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/606649012351422268/",
  "label": "Wrap Twigs Into Stars",
  "alt": "A twig star ornament hanging on a Christmas tree with pinecones, lights and burlap ribbon"
 },
 "bo-12": {
  "w": 1440,
  "h": 2432,
  "pin": "https://www.pinterest.com/pin/784470828887857853/",
  "label": "Hang a Macramé Tree on the Wall",
  "alt": "A dark green macrame Christmas tree wall hanging with wooden stars on a warm wall"
 },
 "bo-13": {
  "w": 750,
  "h": 1125,
  "pin": "https://www.pinterest.com/pin/893472013572514226/",
  "label": "Drape a Wood Bead Garland Over the Mantel",
  "alt": "A white mantel with a wood bead garland, carved wooden trees and a green wreath on a window frame"
 },
 "bo-14": {
  "w": 1040,
  "h": 1384,
  "pin": "https://www.pinterest.com/pin/1069464242774633256/",
  "label": "Build the Mantel in Three Layers",
  "alt": "A white brick mantel with eucalyptus garland, small wooden houses and a pampas vase"
 },
 "bo-15": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/34058540922439134/",
  "label": "Mix Cedar and Pampas",
  "alt": "A white brick mantel with cedar and pampas garland, brass taper candlesticks and a wreath on a mirror"
 },
 "bo-16": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/540994974007839321/",
  "label": "Hang a Macramé Fringe Over a Mantel",
  "alt": "A rustic mantel with a cream macrame fringe garland above a fireplace next to a decorated tree"
 },
 "bo-17": {
  "w": 701,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/931048922987346203/",
  "label": "Pair Wood Beads With a Linen Ribbon",
  "alt": "A white mantel with a wood bead garland, taupe linen ribbon, pinecones and string lights"
 },
 "bo-18": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/463026405463174496/",
  "label": "Weave Dried Oranges Into a Mantel Garland",
  "alt": "A pine mantel garland with dried orange slices, cinnamon bundles and pinecones"
 },
 "bo-19": {
  "w": 1536,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/171981279517632832/",
  "label": "Add Wooden Initials to Knit Stockings",
  "alt": "Cream and taupe cable-knit Christmas stockings with wooden letters hanging from a rustic mantel"
 },
 "bo-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/376895062576005883/",
  "label": "Stand Pampas in a Woven Basket",
  "alt": "Tall pampas grass in a woven floor basket beside white wall paneling and sheer curtains"
 },
 "bo-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/694680311310418265/",
  "label": "Hang a Hoop Wreath With Pampas and Cotton",
  "alt": "A gold hoop wreath with pampas, cotton stems and pine hanging in a sunny window with pinecones on the sill"
 },
 "bo-22": {
  "w": 3456,
  "h": 5184,
  "pin": "https://www.pinterest.com/pin/1146869861390376002/",
  "label": "Wrap a Star in Jute",
  "alt": "A jute-wrapped star with pine and pearl ornaments on an arched white shelf"
 },
 "bo-23": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/1101904233844149008/",
  "label": "Group Votives and Pampas",
  "alt": "Pampas in a white vase, red berry pine in a glass vase and five votive candles on a pale table"
 },
 "bo-24": {
  "w": 896,
  "h": 1120,
  "pin": "https://www.pinterest.com/pin/905364331352882309/",
  "label": "Dress the Table in Eucalyptus and Rattan",
  "alt": "A boho dining table with eucalyptus runner, rattan chargers, taper candles and macrame wall hangings"
 },
 "bo-25": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/663929170109504982/",
  "label": "Set Woven Placemats With Gold Cutlery",
  "alt": "A place setting with a woven jute placemat, white plates, gold flatware and wooden cone trees"
 },
 "bo-26": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1152217885972812215/",
  "label": "Put a MERRY Sign on a Fur Cake Stand",
  "alt": "A MERRY sign on a faux fur cake stand over a wood tray of pinecones and fairy lights on a kitchen counter"
 },
 "bo-27": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/640496378301437753/",
  "label": "Light Up Ceramic Houses",
  "alt": "Three white ceramic houses with lit windows on a frosted garland"
 },
 "bo-28": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/549228117083333837/",
  "label": "Build a Village on a Floating Shelf",
  "alt": "A floating wood shelf with wooden trees, lit white houses and a candle under a macrame wall hanging"
 },
 "bo-29": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/402579654211814896/",
  "label": "Swap Your Pillows for Chunky Knits",
  "alt": "Chunky knit and button-detail pillows with a soft throw on a cream sofa"
 },
 "bo-30": {
  "w": 1250,
  "h": 1875,
  "pin": "https://www.pinterest.com/pin/2814818511543140/",
  "label": "Bring a Tree and a Garland to the Bedroom",
  "alt": "A bedroom with a eucalyptus garland over a tufted headboard and a flocked tree in a wicker basket"
 },
 "bo-31": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/441000988534386593/",
  "label": "Drape a Bead Garland Over the Headboard",
  "alt": "A bedroom with a bead and pine garland on a wood headboard, a chunky knit blanket and a rustic bench"
 },
 "hero": {
  "w": 736,
  "h": 1285,
  "pin": "https://www.pinterest.com/pin/1041738957578841238/",
  "label": "Layer Textures Instead of Adding Colors",
  "alt": "A boho living room with a decorated tree, macrame wall hanging, pampas in a terracotta vase and candles on a wood tray"
 }
};

const PRODUCTS = {
 "bo-02": [
  {
   "asin": "B0B7RGF13R",
   "title": "Large Macrame Wall Hanging, Boho Tapestry",
   "w": 1500,
   "h": 1243
  },
  {
   "asin": "B08MTWBWTX",
   "title": "Dried Pampas Grass Stems, 40 in, 30 Stems",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-01": [
  {
   "asin": "B0C7GRGWQT",
   "title": "Rattan Christmas Tree Collar Basket",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0B42CZ1PK",
   "title": "Rose Gold Shatterproof Ball Ornaments, 36 pc",
   "w": 1500,
   "h": 1383
  }
 ],
 "bo-05": [
  {
   "asin": "B08HS14RY9",
   "title": "Snow Flocked Christmas Tree, 7.5 ft",
   "w": 989,
   "h": 1500
  },
  {
   "asin": "B094XDPRJ1",
   "title": "Woven Seagrass Blanket Baskets, Set of 3",
   "w": 1260,
   "h": 1500
  }
 ],
 "bo-03": [
  {
   "asin": "B094XDPRJ1",
   "title": "Large Woven Basket with Handle, Set of 3",
   "w": 1260,
   "h": 1500
  },
  {
   "asin": "B09BNCGN6Y",
   "title": "White Faux Fur Tree Skirt, 48 in",
   "w": 1402,
   "h": 1122
  }
 ],
 "bo-04": [
  {
   "asin": "B0B5DJ43TJ",
   "title": "Macrame Christmas Trees, Set of 3",
   "w": 1465,
   "h": 1243
  },
  {
   "asin": "B0CHN12G41",
   "title": "Boho Wood Bead Ornaments, 12 pc",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-06": [
  {
   "asin": "B0H21H3J37",
   "title": "Dried Orange Slices for Crafts, 30 pc",
   "w": 1188,
   "h": 1232
  },
  {
   "asin": "B08XZXJS46",
   "title": "Unfinished Wooden Beads with Jute Twine, 225 pc",
   "w": 1500,
   "h": 1453
  }
 ],
 "bo-07": [
  {
   "asin": "B0B4WC7N8Y",
   "title": "DIY Macrame Angel Ornament Kit, 3 Set",
   "w": 1493,
   "h": 1500
  },
  {
   "asin": "B0B4WS1FMD",
   "title": "Natural Cotton Macrame Cord, 3mm x 109 Yards",
   "w": 1434,
   "h": 1500
  }
 ],
 "bo-08": [
  {
   "asin": "B0B5DJ43TJ",
   "title": "Macrame Christmas Trees, Set of 3",
   "w": 1465,
   "h": 1243
  },
  {
   "asin": "B09P4RLW6W",
   "title": "Colored Macrame Cord, 3mm, 18 Rolls",
   "w": 1398,
   "h": 1468
  }
 ],
 "bo-09": [
  {
   "asin": "B0D91YL638",
   "title": "Crochet Christmas Ball Ornaments, 6 pc",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B09YS4NVNW",
   "title": "Natural Jute Twine, 3 Ply, 150 ft",
   "w": 1462,
   "h": 1500
  }
 ],
 "bo-10": [
  {
   "asin": "B0DCZ77WY2",
   "title": "Crochet Star Ornaments, 10 pc",
   "w": 903,
   "h": 661
  },
  {
   "asin": "B09LTD3YWJ",
   "title": "Wood Bead Christmas Garland, 3 pc",
   "w": 1000,
   "h": 1000
  }
 ],
 "bo-11": [
  {
   "asin": "B0CCK4WB3W",
   "title": "Grapevine Twig Star Garland, 5 ft",
   "w": 1005,
   "h": 1008
  },
  {
   "asin": "B08SM271PQ",
   "title": "Wired Burlap Ribbon, 2.5 in x 10 yd",
   "w": 785,
   "h": 1439
  }
 ],
 "bo-12": [
  {
   "asin": "B0FD2SP5X6",
   "title": "Macrame Christmas Tree Wall Hanging, Sage",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0CC31Z72J",
   "title": "Wooden Macrame Rings, 80mm, 12 pc",
   "w": 1348,
   "h": 1500
  }
 ],
 "bo-13": [
  {
   "asin": "B09LTD3YWJ",
   "title": "Wood Bead Christmas Garland, 3 pc",
   "w": 1000,
   "h": 1000
  },
  {
   "asin": "B09D8Q3D55",
   "title": "Distressed White Wooden Christmas Trees, Set of 2",
   "w": 1162,
   "h": 1500
  }
 ],
 "bo-14": [
  {
   "asin": "B07PHFVRM2",
   "title": "Faux Eucalyptus Garland, 6 ft, 2 Pack",
   "w": 927,
   "h": 1500
  },
  {
   "asin": "B0FR89NWTH",
   "title": "Wooden Christmas Village Houses with LED",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-15": [
  {
   "asin": "B0GTZCHQZY",
   "title": "Artificial Cedar Garland, 9 ft, 2 Pack",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0CBLMXDX2",
   "title": "Brass Taper Candle Holders, Set of 2",
   "w": 1174,
   "h": 1478
  }
 ],
 "bo-16": [
  {
   "asin": "B0982ZGRS4",
   "title": "Macrame Tassel Garland, 47 in, 4 Pack",
   "w": 1500,
   "h": 1498
  },
  {
   "asin": "B0BHNLDQSL",
   "title": "Dried Pampas Grass, 48 in, 9 Stems",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-17": [
  {
   "asin": "B09LTD3YWJ",
   "title": "Natural Wood Bead Garland, 3 Pack",
   "w": 1000,
   "h": 1000
  },
  {
   "asin": "B0GJ5NDPK8",
   "title": "Frayed Linen Ribbon, 1.5 in x 21 yd",
   "w": 1500,
   "h": 1435
  }
 ],
 "bo-18": [
  {
   "asin": "B0B2WG7398",
   "title": "Dried Orange Slices, 300 g",
   "w": 1360,
   "h": 1360
  },
  {
   "asin": "B003SFVGY8",
   "title": "Craft Cinnamon Sticks, 3 in, 1 lb",
   "w": 1280,
   "h": 960
  }
 ],
 "bo-19": [
  {
   "asin": "B098XMC54S",
   "title": "Wood Alphabet Letters, 4 in, 52 pc",
   "w": 1500,
   "h": 1497
  },
  {
   "asin": "B0D81DF61W",
   "title": "Cable Knit Christmas Stockings, 4-Pack",
   "w": 1254,
   "h": 1254
  }
 ],
 "bo-20": [
  {
   "asin": "B0GKNSN4Q6",
   "title": "Woven Seagrass Floor Vase, 22 in",
   "w": 771,
   "h": 1481
  },
  {
   "asin": "B0BHNLDQSL",
   "title": "Tall Dried Pampas Grass, 48 in, 9 Stems",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-21": [
  {
   "asin": "B0B6HRWBV7",
   "title": "Gold Metal Floral Hoop, 16 in, 2 Pack",
   "w": 1500,
   "h": 1132
  },
  {
   "asin": "B0FNHYTL35",
   "title": "Dried Cotton Stems, 15 in, 10 Pack",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-22": [
  {
   "asin": "B00EJ1ZXGW",
   "title": "Natural Jute Star Ornaments, Set of 2",
   "w": 1001,
   "h": 793
  },
  {
   "asin": "B09F35F1C2",
   "title": "Faux Pine Picks with Berries, 8 Pack",
   "w": 1500,
   "h": 1500
  }
 ],
 "bo-23": [
  {
   "asin": "B0BX36JXYX",
   "title": "Clear Glass Votive Candle Holders",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B07YCRCPDS",
   "title": "White Pillar Candles, Unscented, 6-Pack",
   "w": 1499,
   "h": 1500
  }
 ],
 "bo-24": [
  {
   "asin": "B08CKCD2YG",
   "title": "Rattan Charger Plates, Set of 4",
   "w": 1500,
   "h": 1417
  },
  {
   "asin": "B0CX4DKDGG",
   "title": "Faux Eucalyptus Garland, 6 ft, 2 Pack",
   "w": 1367,
   "h": 1500
  }
 ],
 "bo-25": [
  {
   "asin": "B0BQ2G2YZB",
   "title": "Round Jute Placemats, Set of 6",
   "w": 1500,
   "h": 1409
  },
  {
   "asin": "B0B13BRCHC",
   "title": "Matte Gold Flatware Set for 4, 20-Piece",
   "w": 1500,
   "h": 1462
  }
 ],
 "bo-26": [
  {
   "asin": "B0C7936Y4C",
   "title": "Round Rustic Wood Serving Tray, 17 Inch",
   "w": 1294,
   "h": 428
  },
  {
   "asin": "B0FLX4CGQ9",
   "title": "Merry Christmas Wooden Table Sign",
   "w": 1446,
   "h": 541
  }
 ],
 "bo-27": [
  {
   "asin": "B0H4KDF6PR",
   "title": "Lighted Ceramic Christmas Village Set",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0BBYJH1M3",
   "title": "Frosted Pine Garland, 5 ft",
   "w": 1085,
   "h": 1500
  }
 ],
 "bo-28": [
  {
   "asin": "B09D8Q3D55",
   "title": "Distressed White Wooden Christmas Trees, Set of 2",
   "w": 1162,
   "h": 1500
  },
  {
   "asin": "B0DZWXJ9VZ",
   "title": "Rustic Floating Shelves, Set of 2",
   "w": 1500,
   "h": 1495
  }
 ],
 "bo-29": [
  {
   "asin": "B0BK4NHWQ6",
   "title": "Cream Chunky Knit Pillow Cover, 18x18",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B0CC24HCBB",
   "title": "Chunky Knit Throw Blanket, 50x60",
   "w": 1500,
   "h": 1326
  }
 ],
 "bo-30": [
  {
   "asin": "B08SC3TQR4",
   "title": "Faux Silk Eucalyptus Garland, 6 ft, 2 Pack",
   "w": 1376,
   "h": 1500
  },
  {
   "asin": "B0FDG2YRQ8",
   "title": "Pre-Lit Flocked Mini Christmas Tree, 24 Inch",
   "w": 1156,
   "h": 1500
  }
 ],
 "bo-31": [
  {
   "asin": "B0DC6GWGJV",
   "title": "Wooden Bead Christmas Garland, 6.5 ft",
   "w": 1200,
   "h": 870
  },
  {
   "asin": "B0C6XDGSY5",
   "title": "Chunky Knit Throw Blanket, 50x60",
   "w": 1500,
   "h": 1500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Layer Textures Instead of Adding Colors",
  "paras": [
   "Boho works because of texture, not because of color.",
   "A cream armchair with a chunky knit throw sits beside a pampas stem in a clay vase here, with a macramé hanging on the wall, a woven jute rug and a tray of candles by the tree.",
   "Pick three or four textures, such as wool, jute, wood and dried grasses, and repeat each one in at least two places.",
   "Keep the palette to cream, rust and soft green, and the room looks gathered, not busy."
  ],
  "key": "bo-02"
 },
 {
  "n": 2,
  "title": "Stand a Feather Tree in a Rattan Basket",
  "paras": [
   "<p><strong>A flocked tree in a basket is a boho tree in one move.</strong> White feathers and rose gold balls cover this slim tree, and a woven rattan collar hides the stand, with a sunburst mirror and a jute rug behind it.</p>",
   "Use a collar a few inches wider than the stand, so it hides the base without looking oversized.",
   "Keep the ornaments to one metal. Rose gold, copper or brass look warm against the white."
  ],
  "key": "bo-01"
 },
 {
  "n": 3,
  "title": "Flock the Tree and Keep the Room Neutral",
  "paras": [
   "A white tree turns the whole room into the backdrop.",
   "A snow-flocked tree glows in the corner of this cream room, with a boucle sofa, a framed circle print, baskets and a wooden coffee table.",
   "<ul><li>Add warm white lights, not cool ones. Cool light makes white look gray.</li><li>Use baskets to hold throws and gifts, so the floor stays clear.</li></ul>"
  ],
  "key": "bo-05"
 },
 {
  "n": 4,
  "title": "Swap the Tree Skirt for Baskets",
  "paras": [
   "Baskets hold gifts better than a skirt and look more relaxed.",
   "Two big woven baskets stand under a green tree here, filled with neatly wrapped white boxes tied with twine, on a white fur rug.",
   "Wrap gifts in kraft or cream paper, so they match the baskets. Choose baskets with handles, so you can carry presents out on the day."
  ],
  "key": "bo-03"
 },
 {
  "n": 5,
  "title": "Hang a Macramé Tree and Keep It Simple",
  "paras": [
   "One texture everywhere is the easiest way to look planned.",
   "Small macramé trees hang from a green tree here, with pampas plumes at the top, a cream sofa and a knit blanket in the room.",
   "<p><strong>Quick tip:</strong> Use ornaments that are all the same material, like wood beads and rope, and skip glass.</p>",
   "Tuck a string of warm lights deep inside the branches so the macramé glows."
  ],
  "key": "bo-04"
 },
 {
  "n": 6,
  "title": "String Dried Orange Slices on Your Tree",
  "paras": [
   "Orange slices are the cheapest ornament you can make, and they glow in the light. Dried orange slices hang on twine with wooden beads from the branches of this tree, near a bright window.",
   "Slice oranges a quarter inch thick and bake at 200°F for about three hours, flipping once.",
   "Let them cool fully before you hang them, and store them dry between seasons."
  ],
  "key": "bo-06"
 },
 {
  "n": 7,
  "title": "Make a Macramé Angel",
  "paras": [
   "A handmade angel is the kind of ornament people keep for decades.",
   "This angel has a wooden bead head, a knotted wing and a long cotton fringe, hanging from a loop on a lit branch. Use 3mm cotton cord. It holds its shape and takes the knots well.",
   "Comb out the fringe with a fork and trim it straight for a clean finish."
  ],
  "key": "bo-07"
 },
 {
  "n": 8,
  "title": "Make Macramé Trees in Muted Colors",
  "paras": [
   "Dyed cord gives you color without making the tree look loud.",
   "Three macramé trees in sage, cream and terracotta hang from a branch here, each with a wooden star on top.",
   "<ul><li>Keep the colors in the same earthy family, so they sit well together.</li><li>A kit makes a good first project, and each one takes about an hour.</li></ul>"
  ],
  "key": "bo-08"
 },
 {
  "n": 9,
  "title": "Cover Plain Balls With Crochet",
  "paras": [
   "<p><strong>Crochet covers turn old ornaments into new ones.</strong> Crocheted balls in burgundy, green and cream hang from twine with little bows here, among warm lights.</p>",
   "<ul><li>Buy covers or crochet them in worsted cotton, and slip them over inexpensive plastic balls.</li><li>Choose plastic balls if you have kids or pets, since they won't shatter.</li></ul>"
  ],
  "key": "bo-09"
 },
 {
  "n": 10,
  "title": "Starch Crochet Stars",
  "paras": [
   "Starched crochet holds its shape, and it costs almost nothing. Two crochet stars in cream and taupe hang from twine with a wooden bead here, near a wooden bead garland.",
   "Dip them in a starch solution and shape them on a flat surface to dry. Hang them on the tree's outer branches, where the shape shows."
  ],
  "key": "bo-10"
 },
 {
  "n": 11,
  "title": "Wrap Twigs Into Stars",
  "paras": [
   "Twigs are free, and a few of them can make a tree look handmade.",
   "Grapevine twigs wind into a star here, with burlap ribbon and pine cones on the tree.",
   "Soak grapevine in warm water first, so it bends without snapping.",
   "Fix the shape with florist wire, then hang it with twine."
  ],
  "key": "bo-11"
 },
 {
  "n": 12,
  "title": "Hang a Macramé Tree on the Wall",
  "paras": [
   "<p><strong>A wall hanging is a tree for rooms that don't have space.</strong> A dark green macramé tree with little wooden stars hangs from a wooden ring against a warm wall here.</p>",
   "Hang it on a small hook or a nail, and keep it away from candles.",
   "A cluster of three in different sizes looks like a forest."
  ],
  "key": "bo-12"
 },
 {
  "n": 13,
  "title": "Drape a Wood Bead Garland Over the Mantel",
  "paras": [
   "A bead garland is the easiest way to soften a mantel.",
   "A wood bead garland swags across a white mantel here, with a wreath, wooden trees and a mirror above.",
   "<ul><li>Let it hang in a loose curve, about a foot below the mantel's edge.</li><li>Add a few wooden trees of different heights beside it.</li></ul>"
  ],
  "key": "bo-13"
 },
 {
  "n": 14,
  "title": "Build the Mantel in Three Layers",
  "paras": [
   "Layers give a mantel depth. Without them, it looks flat.",
   "A eucalyptus garland runs along a white brick mantel here, with small houses and a pampas vase on top.",
   "Put a mirror or art on the back layer, then the garland in the middle, then small objects in front. Keep the tallest item off center, so the mantel looks relaxed."
  ],
  "key": "bo-14"
 },
 {
  "n": 15,
  "title": "Mix Cedar and Pampas",
  "paras": [
   "Cedar brings the green, and pampas brings the softness.",
   "A thick cedar garland runs across a white mantel here, with tall white tapers in brass holders and a wreath on the mirror.",
   "<p><strong>Quick tip:</strong> Fluff the garland from the center out, and bend the branches to fill gaps.</p>",
   "Use LED tapers if your garland is dry or you have a fireplace."
  ],
  "key": "bo-15"
 },
 {
  "n": 16,
  "title": "Hang a Macramé Fringe Over a Mantel",
  "paras": [
   "Macramé fringe makes a mantel feel finished. A cream macramé garland hangs across a fireplace with a pampas stem in a vase here, and a tree glows in the corner.",
   "Let the fringe hang at least a foot below the shelf.",
   "Keep it a few feet from the flame and use a screen."
  ],
  "key": "bo-16"
 },
 {
  "n": 17,
  "title": "Pair Wood Beads With a Linen Ribbon",
  "paras": [
   "Soft ribbon and hard beads play off each other.",
   "A wood bead garland and a linen ribbon hang over the edge of a white mantel here, among greenery and cones. Fray the ribbon edges for a casual look.",
   "Let the beads sag in a swag and tuck pinecones in the gaps."
  ],
  "key": "bo-17"
 },
 {
  "n": 18,
  "title": "Weave Dried Oranges Into a Mantel Garland",
  "paras": [
   "Citrus and pine make a mantel smell like the holidays.",
   "Dried orange slices, cinnamon sticks and cones sit in a pine garland here on a rustic mantel.",
   "<ul><li>Wire the oranges into the garland so they don't slip.</li><li>Replace them after a season, since they can get brittle.</li></ul>"
  ],
  "key": "bo-18"
 },
 {
  "n": 19,
  "title": "Add Wooden Initials to Knit Stockings",
  "paras": [
   "<p><strong>Personalized stockings make a mantel feel like home.</strong> Cable-knit stockings in cream and taupe hang with wooden letters here, with a sprig of cedar tucked in.</p>",
   "<ul><li>Glue the letters on, or tie them with twine so you can reuse the stocking.</li><li>Use stocking holders that are weighted so they don't pull the mantel.</li></ul>"
  ],
  "key": "bo-19"
 },
 {
  "n": 20,
  "title": "Stand Pampas in a Woven Basket",
  "paras": [
   "One tall stem arrangement can fill a corner. Tall pampas plumes rise from a woven floor vase against a pale wall and a sheer curtain here.",
   "Shake pampas outside and spray it with hairspray to stop it shedding. Let it stand next to a window, where light will catch the plumes."
  ],
  "key": "bo-20"
 },
 {
  "n": 21,
  "title": "Hang a Hoop Wreath With Pampas and Cotton",
  "paras": [
   "A hoop wreath is lighter than a full wreath and takes about ten minutes.",
   "A gold hoop with pampas, cotton stems and pine hangs against a window frame here, next to a small vase.",
   "Attach the stems with floral wire, in a cluster at the bottom.",
   "Hang it on a ribbon from a hook, and use a command strip on a window frame."
  ],
  "key": "bo-21"
 },
 {
  "n": 22,
  "title": "Wrap a Star in Jute",
  "paras": [
   "<p><strong>Jute turns a simple star into a farmhouse ornament.</strong> A jute-wrapped star is decorated with pine, pinecones and ornaments in front of an arched window frame here.</p>",
   "Use a hot glue gun and wrap the jute tightly.",
   "Place it on a shelf or hang it on a door."
  ],
  "key": "bo-22"
 },
 {
  "n": 23,
  "title": "Group Votives and Pampas",
  "paras": [
   "Candles in clusters look richer than a single one.",
   "Glass votives and a pillar candle sit beside pampas and a vase of berries here, with a glowing tree behind.",
   "<ul><li>Group candles in odd numbers and vary the heights.</li><li>Keep dry pampas away from the flames, or use LED candles.</li></ul>"
  ],
  "key": "bo-23"
 },
 {
  "n": 24,
  "title": "Dress the Table in Eucalyptus and Rattan",
  "paras": [
   "Natural materials make a table feel warm without a tablecloth.",
   "A eucalyptus runner and rattan chargers sit on a wood table here, with tall candles and macramé on the wall.",
   "Layer a charger, a plate and a napkin for each place. Leave the runner loose, so it doesn't look stiff."
  ],
  "key": "bo-24"
 },
 {
  "n": 25,
  "title": "Set Woven Placemats With Gold Cutlery",
  "paras": [
   "Gold adds shine to a natural table.",
   "Round jute placemats with white plates and gold flatware sit under small paper trees and pinecones here.",
   "<p><strong>Quick tip:</strong> Use a neutral cloth, so the jute stands out.</p>",
   "Keep the trees at different heights."
  ],
  "key": "bo-25"
 },
 {
  "n": 26,
  "title": "Put a MERRY Sign on a Fur Cake Stand",
  "paras": [
   "A cake stand lifts a small sign and gives it a base. A MERRY sign sits on a faux fur cake stand over a wood tray of pinecones and fairy lights here.",
   "Wrap battery lights around the base to add glow.",
   "Use the tray to move the whole scene when you need the counter."
  ],
  "key": "bo-26"
 },
 {
  "n": 27,
  "title": "Light Up Ceramic Houses",
  "paras": [
   "Little lit houses make a room feel cozy.",
   "White ceramic houses glow through their windows on a frosted garland here, in front of a blurry tree. Choose LED so they stay cool.",
   "Set them on a tray or runner to protect the surface."
  ],
  "key": "bo-27"
 },
 {
  "n": 28,
  "title": "Build a Village on a Floating Shelf",
  "paras": [
   "A floating shelf is the place for a little town.",
   "Wooden trees and tiny houses stand on a shelf beneath a macramé hanging, with pampas and a basket here.",
   "<ul><li>Vary the heights, with the tallest at the back.</li><li>Fix the shelf to studs so it can carry the weight.</li></ul>"
  ],
  "key": "bo-28"
 },
 {
  "n": 29,
  "title": "Swap Your Pillows for Chunky Knits",
  "paras": [
   "<p><strong>Pillows are the fastest way to change the season.</strong> Chunky knit and cable pillows in cream and tan sit on a sofa here, with a throw and glowing lights behind.</p>",
   "<ul><li>Use covers, not new inserts, so you can store them.</li><li>Mix sizes and textures, and keep to one color family.</li></ul>"
  ],
  "key": "bo-29"
 },
 {
  "n": 30,
  "title": "Bring a Tree and a Garland to the Bedroom",
  "paras": [
   "A bedroom needs only a touch of Christmas. A flocked tree in a basket stands beside a bed with a eucalyptus garland above the headboard and a silent night sign here.",
   "Use a small tree with its own lights. Keep the garland above the bed, and fix it with removable hooks."
  ],
  "key": "bo-30"
 },
 {
  "n": 31,
  "title": "Drape a Bead Garland Over the Headboard",
  "paras": [
   "A bead garland is the lightest touch for a bedroom.",
   "A wood bead garland with greenery lies along a rustic headboard here, with a bench and a knit runner on the bed.",
   "Let it rest on top of the headboard.",
   "Add a throw at the foot of the bed."
  ],
  "key": "bo-31"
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
<p>Boho Christmas can go wrong in one direction: a room that is all beige and looks like nobody lives there.</p>
<p>The fix is texture. Wool, wood, jute, dried grasses and handmade ornaments give a neutral room depth, and a few warm tones keep it from feeling flat.</p>
<p>Here are 31 ideas, from the tree to the mantel to the bedroom, with the rules I follow so it feels collected and not cluttered.</p>
${photo("hero")}

<h2>Five Rules for Boho Christmas That Feels Warm</h2>
<p><strong>Layer textures, not colors.</strong> Pick three or four, such as knit, jute, wood and pampas, and repeat each in two places.</p>
<p><strong>Add one deep tone.</strong> Rust, forest green or burgundy stops a cream room from going flat.</p>
<p><strong>Make something by hand.</strong> A macramé ornament or a dried orange garland does more than ten store-bought pieces.</p>
<p><strong>Use warm white light.</strong> Natural materials glow in warm light and look dull in cool light.</p>
<p><strong>Keep dried plants away from flame.</strong> Pampas and dried orange burn fast, so use LED candles near them.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Boho Christmas Mistakes (and Fixes)</h2>
<p><strong>Too much beige.</strong> Add a deep green, rust or burgundy accent in at least two places.</p>
<p><strong>Shedding pampas.</strong> Shake it outside and mist it with hairspray before bringing it in.</p>
<p><strong>Everything at one height.</strong> Vary tall and low pieces on mantels and shelves.</p>
<p><strong>Real flames near dry decor.</strong> Switch to flameless candles around garland and pampas.</p>
<p>Pick one tree idea, one handmade ornament and one cozy corner. Texture does the rest, and you can add a little more each year.</p>
`;

module.exports = { body };
