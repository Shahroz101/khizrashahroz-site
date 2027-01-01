// Body content for "26 Picture Ledge Decorating Ideas That Make a Gallery Wall Easy to Change". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "picture-ledge-decorating-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "picture-ledge-decorating-ideas-products";

const PHOTOS = {
 "ledge-01": {
  "w": 450,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/206813807881225876/",
  "label": "Hang White Ledges with Family Photos in a Hall",
  "alt": "Two white picture ledges in a hall holding framed family photos in black and white frames"
 },
 "hero": {
  "w": 450,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/206813807881225876/",
  "label": "Hang White Ledges with Family Photos in a Hall",
  "alt": "Two white picture ledges in a hall holding framed family photos in black and white frames"
 },
 "ledge-02": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/914862422585282/",
  "label": "Set Black-and-White Landscapes Above a Brown Sofa",
  "alt": "Two dark wood ledges holding black-and-white landscape photos above a brown sofa"
 },
 "ledge-03": {
  "w": 1080,
  "h": 1295,
  "pin": "https://www.pinterest.com/pin/612700724350147906/",
  "label": "Create a Reading Nook Gallery",
  "alt": "Three white ledges with family photos beside an armchair, a plant, and a side table"
 },
 "ledge-04": {
  "w": 735,
  "h": 772,
  "pin": "https://www.pinterest.com/pin/221169031696760872/",
  "label": "Stagger Black Ledges with Gallery Frames",
  "alt": "Staggered black ledges with black-and-white photos in black frames and a trailing plant"
 },
 "ledge-05": {
  "w": 832,
  "h": 1216,
  "pin": "https://www.pinterest.com/pin/638314947755859876/",
  "label": "Rest Photos on a Ledge Against a Dark Wall",
  "alt": "Dark gray wall with a wood ledge holding framed photographs and a table lamp above a sofa"
 },
 "ledge-06": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4600990098003994176/",
  "label": "Line a Stair Wall with Ledges",
  "alt": "Two black ledges along a stair wall holding framed black-and-white photos and a small figurine"
 },
 "ledge-07": {
  "w": 816,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/1055599909184451/",
  "label": "Display City Prints in a Small Apartment",
  "alt": "Two black ledges holding framed city prints, books, a plant, and a woven pouf beside a window"
 },
 "ledge-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/890727632620539163/",
  "label": "Mount Ledges Above an Entry Bench",
  "alt": "Three wood ledges in an entry holding framed art and small plants above a bench with pillows"
 },
 "ledge-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/219832025561667811/",
  "label": "Light Botanical Prints with Candlesticks",
  "alt": "Two wood ledges with botanical prints, brass candlesticks, and a trailing vine against a beige wall"
 },
 "ledge-10": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/391179917654343299/",
  "label": "Add Soft Light to Abstract Art",
  "alt": "Two ledges with soft lighting holding abstract prints and small vases above a cream sofa"
 },
 "ledge-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1139621880763363376/",
  "label": "Stack Ledges Up a Wall",
  "alt": "White ledges stacked on a wall with prints, small books, and a trailing vine beside a sofa"
 },
 "ledge-12": {
  "w": 236,
  "h": 419,
  "pin": "https://www.pinterest.com/pin/4596416076313876544/",
  "label": "Try a Single Ledge Above the Sofa",
  "alt": "One wood ledge with black and rust prints above a cream sofa in a bright room"
 },
 "ledge-13": {
  "w": 687,
  "h": 961,
  "pin": "https://www.pinterest.com/pin/1086493478881369409/",
  "label": "Pair Oak Ledges with a Mirror and Pothos",
  "alt": "Two oak ledges with abstract art, an arched mirror, and a trailing pothos plant"
 },
 "ledge-14": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/1122100063468975380/",
  "label": "Add Terracotta Art to Black Ledges",
  "alt": "Two black ledges with terracotta and sage art, plants, and a vase above a cream sofa with a rust throw"
 },
 "ledge-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1108237420845439602/",
  "label": "Layer Prints on a Long Ledge",
  "alt": "Long wood ledge with layered botanical and abstract prints, plants, and pampas grass above a sofa"
 },
 "ledge-16": {
  "w": 1792,
  "h": 2400,
  "pin": "https://www.pinterest.com/pin/3166662234270574/",
  "label": "Hang Abstract Art Above a Console",
  "alt": "Two ledges with abstract art, a lamp, and small objects above a wooden console"
 },
 "ledge-17": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/332281278781658452/",
  "label": "Stack Narrow Ledges Between Windows",
  "alt": "Narrow ledges stacked in a tall space between windows with colorful art and white vases"
 },
 "ledge-18": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/1118370519997182622/",
  "label": "Pair a Ledge with Warm Wood Furniture",
  "alt": "Wood ledge with abstract art, a mirror, and pampas grass above a wooden console and an orange chair"
 },
 "ledge-19": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1112741020475163885/",
  "label": "Mount Vintage Oil Paintings on Scalloped Ledges",
  "alt": "Two scalloped wood ledges with gold-framed vintage paintings, a candle, and a trailing plant"
 },
 "ledge-20": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/8373949304356635/",
  "label": "Loop String Lights over a Ledge",
  "alt": "Ledge with small frames, a round mirror, plants, and string lights above a leather sofa"
 },
 "ledge-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/65231894599747220/",
  "label": "Mix Rustic Shelves with Plants and Baskets",
  "alt": "Rustic wood floating shelves on a shiplap wall with plants, vases, books, and framed photos"
 },
 "ledge-22": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1112952126692335347/",
  "label": "Set Candles on a Thick Ledge",
  "alt": "Thick floating wood ledge with large framed prints, candle holders, and a plant"
 },
 "ledge-23": {
  "w": 1195,
  "h": 1374,
  "pin": "https://www.pinterest.com/pin/167899892355559372/",
  "label": "Build a Winter Village on a Ledge",
  "alt": "Three wood ledges with a pine print, small wooden houses, mini trees, and string lights"
 },
 "ledge-24": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/958000152001857917/",
  "label": "Hang a Quote and a Clock on a Ledge",
  "alt": "Dark wood ledges above a sofa holding a framed quote, a clock, small plants, and books"
 },
 "ledge-25": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4608238021306050112/",
  "label": "Stack Books and Art on a Wood Ledge",
  "alt": "Wooden ledge with books, small paintings, and a framed sign above a cozy armchair with a patterned rug"
 },
 "ledge-26": {
  "w": 720,
  "h": 964,
  "pin": "https://www.pinterest.com/pin/4609575061448636032/",
  "label": "Mount a Ledge Above the Bed",
  "alt": "Long wood ledge above a bed holding large abstract art and framed prints"
 }
};

const PRODUCTS = {
 "ledge-01": [
  {
   "asin": "B01N41C455",
   "title": "Americanflat 36in Floating Shelf - White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYSSHDKM",
   "title": "Vittanly 15 Pack Picture Frames Collage Wall Decor, Wall/Tabletop Display",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-02": [
  {
   "asin": "B0B4G3QJ8G",
   "title": "AZSKY Floating Picture Ledge 36 Inch Wall Mount Floating Shelves Long",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01MRV5OLU",
   "title": "ENGLANT-4 Panels Set Framed Canvas Print for Seascape Beach and Boat",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-03": [
  {
   "asin": "B0888DKGBC",
   "title": "AZSKY 24 Inch Picture Ledge Shelf Floating Shelves Wall Mounted Set of 2 White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C9C2N8L8",
   "title": "HappyHapi 5x7 Picture Frames Set of 10, Wall or Tabletop Display, Black",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-04": [
  {
   "asin": "B09JBN57KP",
   "title": "Giftgarden 36 Inch Black Floating Shelves for Wall Woodgrain Picture",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FSSB9S7D",
   "title": "DUENPY 11 Pack Gallery Frame Set Mixed Sizes Black",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-05": [
  {
   "asin": "B0BWM3C6MQ",
   "title": "Giftgarden 36 Inch Grey Floating Shelves for Wall Mount",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F37DZSG3",
   "title": "GOEBLESON Small Gold Table Lamp, 12.6\" Small Bedside Lamp with 2700K Bulb",
   "w": 400,
   "h": 500
  }
 ],
 "ledge-06": [
  {
   "asin": "B0FX9TP4HZ",
   "title": "Framed Black and White Botanical Wall Art for Bathroom, 4 Piece 11x14",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09YS2R84J",
   "title": "HAUS AND HUES Grey Floral Wall Art - Set of 4 Plant Posters for Wall Vintage",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-07": [
  {
   "asin": "B0CQV626GW",
   "title": "AZSKY Picture Ledge Shelf, Floating Shelves Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DZZGPLH9",
   "title": "Casafield Hand-Braided Jute Pouf Ottoman Footrest, 19\" W x 19\" D x 10-1/2\" H - Round",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-08": [
  {
   "asin": "B082S7P9HC",
   "title": "Emfogo Wood Picture Ledge Shelf Rustic Floating Wall Shelves Set of 3",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09696JKQW",
   "title": "SUNROX LokGrip Non Slip Tufted Memory Foam Bench Cushion",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-09": [
  {
   "asin": "B0H1HGP2BH",
   "title": "Ornawit Brown Picture Ledge Shelves for Wall",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GX81YZ9F",
   "title": "12 Pcs Gold Candlestick Holders, Vintage Metal Candle Holders Taper Candle Stands",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-10": [
  {
   "asin": "B07XGKX327",
   "title": "Govee Warm White LED Strip Lights 16.4ft with Control Box, 3000K, Dimmable",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G7TGJQVB",
   "title": "Framed Vintage Forest Wall Art Set of 3",
   "w": 500,
   "h": 353
  }
 ],
 "ledge-11": [
  {
   "asin": "B0D129RJSC",
   "title": "upsimples Floating Shelves for Wall Decor and Storage, White, 6Pcs 15.7''",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BY8X5GFY",
   "title": "BLEUM CADE Fake Hanging Plants",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-12": [
  {
   "asin": "B0D9Q5PDDG",
   "title": "Heimlove Picture Ledge Shelf, Floating Shelves Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F2Z2VD57",
   "title": "myusuar 3 Piece Large Abstract Framed Wall Art For Living Room",
   "w": 500,
   "h": 353
  }
 ],
 "ledge-13": [
  {
   "asin": "B0D9RVR4Y3",
   "title": "GIFTTROVE Arched Small Vintage Desk Mirror, Antique Gold Table Mirror,Metal",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DC4YL1RQ",
   "title": "Gvnkvn Arched 17.2 in Lighted Makeup Mirror, 10X Magnifiers",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-14": [
  {
   "asin": "B0DQNYRJ19",
   "title": "Dreamland Picture Ledge Shelf for Wall, Floating Shelves Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FPWB9KBZ",
   "title": "3 Pcs Terracotta Botanical Framed Canvas Wall Art Prints Abstract 12\"x16\"",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-15": [
  {
   "asin": "B09H5JZC97",
   "title": "Dried Pampas Grass Decor, 100 Stems Pampas Grass Contains Bunny Tails Dried Flowers",
   "w": 500,
   "h": 433
  },
  {
   "asin": "B0DK7CNW67",
   "title": "200PCS Dried Flower Bouquet",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-16": [
  {
   "asin": "B09YS12YD8",
   "title": "Black Picture Ledge Shelf 36 Inches Long, Floating Photo Shelves with Lip",
   "w": 458,
   "h": 500
  },
  {
   "asin": "B0F8BB3KV2",
   "title": "PoKat 20.75\" Small Modern Ceramic Table Lamps Set of 2 for Bedroom, White",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-17": [
  {
   "asin": "B0GTLR7G1K",
   "title": "Dreamland Picture Ledge Shelf for Wall",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CQYVWB7M",
   "title": "16 PCS Framed Eclectic Wall Art Decor",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-18": [
  {
   "asin": "B0D8J12XF9",
   "title": "36 inch Picture Ledge Shelf, Wood Floating Shelves, Brown, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FJXNCY5B",
   "title": "Framed Modern Minimalist Neutral Abstract Wall Art, 3 Piece Set, 16x24 In",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-19": [
  {
   "asin": "B0H394NSWD",
   "title": "ZOCONE 2 Pcs Scalloped Wood Floating Shelves for Wall（17 in, Walnut）",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D9QB4SDS",
   "title": "MIEVU 8x10 Picture Frame Gold, Ornate Vintage Photo Frame, Wall or Tabletop",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-20": [
  {
   "asin": "B0GKP7YYQ3",
   "title": "Sweetcrispy 24 Inch Round Wall Mirror, Bathroom Mirror for Over Sink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H4R3YWF4",
   "title": "Sweetcrispy Round Bathroom Mirror for Over Sink, 20 Inch Vanity Wall Mirror",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-21": [
  {
   "asin": "B0C4T6Y8TD",
   "title": "WOPITUES Floating Shelves Set of 6 for Wall Decor & Storage, Dark Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DHRQ87WN",
   "title": "Hipiwe Natural Rattan Tray 8.5\" Wicker Key Basket Bowl for Entryway Table",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-22": [
  {
   "asin": "B0H29D9YYS",
   "title": "BAYKA Walnut Floating Shelves 22.5in, 2 Pack, Wall Mount Wood Shelf",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BW33BV1T",
   "title": "Nimiko Flameless Candles with Remote, Battery Operated Flickering Flameless Candles",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-23": [
  {
   "asin": "B0FL2BPJPK",
   "title": "Hiboom 12 Pcs DIY Mini Wooden Houses to Paint, Peaked Roof House",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DCFTXK7K",
   "title": "Hiboom 12 Pcs DIY Mini Wooden Houses to Paint, Church",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-24": [
  {
   "asin": "B0D128H4KJ",
   "title": "upsimples Floating Shelves for Wall Decor and Storage, Brown, 6Pcs 15.7''",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CL4678WZ",
   "title": "Inspirational Quotes Rustic Country Family Sign Decorative Wooden",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-25": [
  {
   "asin": "B0FXM5ZKBR",
   "title": "Harwaya 36 Inch Floating Shelves for Wall Set of 2",
   "w": 500,
   "h": 465
  },
  {
   "asin": "B0CC8WFGXX",
   "title": "6 Pack Acrylic Book Stand, Easel Stand for Display, Book Display Holder",
   "w": 500,
   "h": 500
  }
 ],
 "ledge-26": [
  {
   "asin": "B0DZ255SB1",
   "title": "RICHFOCUS Picture Ledge Shelf, 72 inch Floating Shelves Set of 2, Wood Wall Shelves with",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DR5FNR6D",
   "title": "Large Framed Neutral Abstract Wall Art for Living Room Set of 2, 24x36 In",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang White Ledges with Family Photos in a Hall",
  "paras": [
   "<p>Hallways are a natural fit for a ledge, since you see the wall close up and from a walking distance.</p>",
   "<p>Two white picture ledges hold framed family photos in black and white frames.</p>",
   "<p>Use frames in two sizes only, and keep a 3-inch gap between pieces. Place the lower ledge at about 50 inches and the top one at 64.</p>"
  ],
  "key": "ledge-01"
 },
 {
  "n": 2,
  "title": "Set Black-and-White Landscapes Above a Brown Sofa",
  "paras": [
   "<p><strong>Landscape photos in a matching palette give a dark sofa a quiet, gallery feeling.</strong></p>",
   "<p>Two dark wood ledges hold black-and-white landscape photos above a brown sofa.</p>",
   "<p>Lean the largest frame at the back and overlap a smaller frame in front by about a third. Use matching mats in white. Hang the photos as a matched pair so the sofa looks anchored.</p>"
  ],
  "key": "ledge-02"
 },
 {
  "n": 3,
  "title": "Create a Reading Nook Gallery",
  "paras": [
   "<p>A ledge above a chair gives the corner a personal anchor, and it's the easiest way to show photos.</p>",
   "<p>Three white ledges hold family photos beside an armchair, a plant and a side table.</p>",
   "<p>Stagger the ledges so they step up to the right. Keep the photos within two or three colors.</p>"
  ],
  "key": "ledge-03"
 },
 {
  "n": 4,
  "title": "Stagger Black Ledges with Gallery Frames",
  "paras": [
   "<p>Staggered ledges give a wall rhythm, and the black frames keep it sharp.</p>",
   "<p>Staggered black ledges show black-and-white photos in black frames and a trailing plant. Offset each ledge by 6 inches, and let the trailing plant soften the corners. Fill about two-thirds of each ledge. Fix each ledge with two screws into studs, because black ledges tend to look heavy and any slight tilt will show against a light wall. Choose frames in two finishes at most.</p>"
  ],
  "key": "ledge-04"
 },
 {
  "n": 5,
  "title": "Rest Photos on a Ledge Against a Dark Wall",
  "paras": [
   "<p>Dark walls make frames glow, and a ledge lets you shift them as the season changes.</p>",
   "<p>A dark gray wall carries a wood ledge with framed photographs and a table lamp above a sofa. Choose frames with light mats to stand out against the dark. Keep the lamp small, and set it at the end of the ledge.</p>"
  ],
  "key": "ledge-05"
 },
 {
  "n": 6,
  "title": "Line a Stair Wall with Ledges",
  "paras": [
   "<p><strong>A stair wall is the perfect place for a gallery, since you pass it slowly and every day.</strong></p>",
   "<p>Two black ledges run along a stair wall with framed black-and-white photos and a small figurine.</p>",
   "<p>Mount the ledges parallel to the stair angle, about 56 inches above each tread. Use small frames, about 5 by 7.</p>"
  ],
  "key": "ledge-06"
 },
 {
  "n": 7,
  "title": "Display City Prints in a Small Apartment",
  "paras": [
   "<p>A small apartment needs wall art that's shallow and light, and a ledge fits.</p>",
   "<p>Two black ledges hold framed city prints, books, a plant and a woven pouf beside a window.</p>",
   "<p>Keep the ledge depth at 4 inches in a small room. Stack two books on the right to vary the height.</p>"
  ],
  "key": "ledge-07"
 },
 {
  "n": 8,
  "title": "Mount Ledges Above an Entry Bench",
  "paras": [
   "<p>An entry bench with ledges gives you a place for art that doesn't take much room.</p>",
   "<p>Three wood ledges hold framed art and small plants above a bench with pillows.</p>",
   "<p>Mount the lowest ledge 16 to 18 inches above the bench seat. Use small pots so the plants don't block the art.</p>"
  ],
  "key": "ledge-08"
 },
 {
  "n": 9,
  "title": "Light Botanical Prints with Candlesticks",
  "paras": [
   "<p>Botanical prints and brass candlesticks look like they belong together, and the beige wall keeps them calm.</p>",
   "<p>Two wood ledges hold botanical prints, brass candlesticks and a trailing vine against a beige wall.</p>",
   "<p>Use two candlesticks of different heights, and choose unscented candles. Let the vine trail down the wall. Let the vine trail on the side away from the door.</p>"
  ],
  "key": "ledge-09"
 },
 {
  "n": 10,
  "title": "Add Soft Light to Abstract Art",
  "paras": [
   "<p>A ledge with lighting feels like a gallery, and the extra glow makes a quiet sofa look more finished. Two ledges with soft lighting hold abstract prints and small vases above a cream sofa.</p>",
   "<p><strong>Quick tip:</strong> Use a battery strip light under the ledge, warm white. Keep the art in two or three colors.</p>"
  ],
  "key": "ledge-10"
 },
 {
  "n": 11,
  "title": "Stack Ledges Up a Wall",
  "paras": [
   "<p>A vertical stack draws the eye up and gives a tall wall a reason to exist.</p>",
   "<p>White ledges stack on a wall with prints, small books and a trailing vine beside a sofa.</p>",
   "<p>Space the ledges 16 inches apart vertically. Keep items on each ledge in odd numbers. A trailing vine at the lowest ledge lets the stack end softly, and the small books help fill out the ledges without any extra frames.</p>"
  ],
  "key": "ledge-11"
 },
 {
  "n": 12,
  "title": "Try a Single Ledge Above the Sofa",
  "paras": [
   "<p><strong>One long ledge is easier to style than three, and it suits a minimalist living room.</strong></p>",
   "<p>One wood ledge holds black and rust prints above a cream sofa in a bright room.</p>",
   "<p>Use a ledge about 48 inches long. Lean three prints, with the tallest in the center. Rust tones in the art pick up the wood, and a white wall lets them stand out. Leave a few inches of empty ledge on each side.</p>"
  ],
  "key": "ledge-12"
 },
 {
  "n": 13,
  "title": "Pair Oak Ledges with a Mirror and Pothos",
  "paras": [
   "<p>A mirror on a ledge adds light, and pothos brings a bit of green without fuss.</p>",
   "<p>Two oak ledges hold abstract art, an arched mirror and a trailing pothos plant.</p>",
   "<p>Place the mirror on the upper ledge to catch light. Use a pot in a neutral color for the pothos. Lean the mirror slightly forward and put the pothos at the end where it can trail. Repot every spring.</p>"
  ],
  "key": "ledge-13"
 },
 {
  "n": 14,
  "title": "Add Terracotta Art to Black Ledges",
  "paras": [
   "<p>Black ledges with warm art keep a cream room from being bland.</p>",
   "<p>Two black ledges hold terracotta and sage art, plants and a vase above a cream sofa with a rust throw. Choose two colors from the art and repeat them in the throw. Keep the vase slim. Lean the largest piece at the back, with a plant in the front corner for height, so the cluster looks balanced rather than flat.</p>"
  ],
  "key": "ledge-14"
 },
 {
  "n": 15,
  "title": "Layer Prints on a Long Ledge",
  "paras": [
   "<p>Layers give depth to a ledge, and they make the whole wall look collected.</p>",
   "<p>A long wood ledge holds layered botanical and abstract prints, plants and pampas grass above a sofa. Put the largest prints at the back and smaller ones in front. Spray pampas with hairspray to limit shedding. Overlap the edges of the frames by an inch or two and leave gaps, so the layers look like they've collected naturally over time instead of being arranged all at once.</p>"
  ],
  "key": "ledge-15"
 },
 {
  "n": 16,
  "title": "Hang Abstract Art Above a Console",
  "paras": [
   "<p><strong>A ledge above a console makes a vignette, and it keeps the console top clear.</strong></p>",
   "<p>Two ledges hold abstract art, a lamp and small objects above a wooden console.</p>",
   "<p>Keep the lamp at the end of the ledge. Use small objects in odd numbers. Swap the objects with the seasons, such as a seashell in summer and a pinecone in winter, and the same art will always feel fresh.</p>"
  ],
  "key": "ledge-16"
 },
 {
  "n": 17,
  "title": "Stack Narrow Ledges Between Windows",
  "paras": [
   "<p>Narrow ledges are ideal for the tall, thin space between windows.</p>",
   "<p>Narrow ledges stack in a tall space between windows with colorful art and white vases.</p>",
   "<p>Use ledges 3 to 4 inches deep and vary the art size. White vases keep the color from feeling too loud. Hang them from top to bottom with equal gaps, about 12 inches, and keep the tallest vase at the lowest ledge so nothing looks top-heavy and the whole stack feels stable.</p>"
  ],
  "key": "ledge-17"
 },
 {
  "n": 18,
  "title": "Pair a Ledge with Warm Wood Furniture",
  "paras": [
   "<p>Warm wood furniture and a wood ledge make a calm, layered wall.</p>",
   "<p>A wood ledge holds abstract art, a mirror and pampas grass above a wooden console and an orange chair.</p>",
   "<p>Choose a ledge in a shade slightly darker than the console. The orange chair provides a single accent. Tilt the mirror a degree or two so it doesn't reflect the TV, and keep the pampas in a heavy vase to prevent it from toppling.</p>"
  ],
  "key": "ledge-18"
 },
 {
  "n": 19,
  "title": "Mount Vintage Oil Paintings on Scalloped Ledges",
  "paras": [
   "<p>A scalloped ledge adds a decorative edge, and it suits old gilded frames.</p>",
   "<p>Two scalloped wood ledges hold gold-framed vintage paintings, a candle and a trailing plant.</p>",
   "<p>Look for oil paintings at flea markets, and keep frames in the same gold tone. Use one candle only. Hang the paintings close to eye level, about 55 inches to the center, and keep the candle on the opposite end so wax doesn't drip onto a frame. Scalloped edges show best in natural light.</p>"
  ],
  "key": "ledge-19"
 },
 {
  "n": 20,
  "title": "Loop String Lights over a Ledge",
  "paras": [
   "<p>String lights on a ledge give a room an evening glow and make a gallery feel festive. A ledge holds small frames, a round mirror, plants and string lights above a leather sofa.</p>",
   "<p><strong>Quick tip:</strong> Use battery lights with a timer, and tuck the wire behind the frames. Switch off the lights in the daytime, and put the plug on a smart timer so the ledge glows at dusk without you thinking about it, which makes the room feel welcoming when you get home.</p>"
  ],
  "key": "ledge-20"
 },
 {
  "n": 21,
  "title": "Mix Rustic Shelves with Plants and Baskets",
  "paras": [
   "<p>A rustic floating shelf looks natural on shiplap and suits a farmhouse room.</p>",
   "<p>Rustic wood floating shelves on a shiplap wall hold plants, vases, books and framed photos.</p>",
   "<p>Mount shelves with studs and keep the weight even. Use baskets to hide small items. Shiplap makes a busy background, so pick just one color for the baskets and leave some shelf empty. The open space is what keeps a rustic wall from feeling crowded.</p>"
  ],
  "key": "ledge-21"
 },
 {
  "n": 22,
  "title": "Set Candles on a Thick Ledge",
  "paras": [
   "<p><strong>A thick ledge feels like a mantel, and it supports heavier items.</strong></p>",
   "<p>A thick floating wood ledge holds large framed prints, candle holders and a plant.</p>",
   "<p>Use a ledge at least 3 inches thick, and anchor it to studs. Choose prints about 16 by 20. Keep candles at the ends and frames in the middle, so wax doesn't drip where you can't see it, and trade real candles for battery ones near a busy hallway.</p>"
  ],
  "key": "ledge-22"
 },
 {
  "n": 23,
  "title": "Build a Winter Village on a Ledge",
  "paras": [
   "<p>A ledge is the best place for a seasonal display, since it holds small objects and is easy to reset.</p>",
   "<p>Three wood ledges hold a pine print, small wooden houses, mini trees and string lights.</p>",
   "<p>Use houses in matching wood tones and add lights behind them. Pack it all in one box after the season.</p>"
  ],
  "key": "ledge-23"
 },
 {
  "n": 24,
  "title": "Hang a Quote and a Clock on a Ledge",
  "paras": [
   "<p>A quote gives a ledge a voice, and a clock makes it useful.</p>",
   "<p>Dark wood ledges hold a framed quote, a clock, small plants and books above a sofa. Choose a quote that means something to you. Keep the clock small and quiet. Choose frames in a dark wood tone that echoes the ledge, and keep books stacked flat, so the clock reads clearly from across the room and the plants stay at the ends.</p>"
  ],
  "key": "ledge-24"
 },
 {
  "n": 25,
  "title": "Stack Books and Art on a Wood Ledge",
  "paras": [
   "<p>Books give a ledge substance and they keep art from looking flat.</p>",
   "<p>A wooden ledge holds books, small paintings and a framed sign above a cozy armchair with a patterned rug. Stack two or three books, and lean a painting against them. Keep the sign small. A patterned rug below keeps the corner cozy, and the armchair makes the whole thing feel like a reading nook that gets used every day, so place a lamp nearby for evening light.</p>"
  ],
  "key": "ledge-25"
 },
 {
  "n": 26,
  "title": "Mount a Ledge Above the Bed",
  "paras": [
   "<p><strong>A ledge above the bed is a great way to change your art with the seasons.</strong></p>",
   "<p>A long wood ledge above a bed holds large abstract art and framed prints.</p>",
   "<p>Secure the ledge into studs, and use museum putty on the frames. Keep it at least 8 inches above the headboard. A ledge above the bed should be shallow, about 3 inches, so nothing knocks your head when you sit up, and lean the largest print at the back of the row to keep it stable.</p>"
  ],
  "key": "ledge-26"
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
<p>The appeal of a picture ledge is that you never have to measure again. Lean a frame, step back, move it an inch, and you're done. No holes, no level, no nail you regret.</p>
<p>That freedom is also how ledges end up looking messy. The twenty-six examples below show the ones that stay tidy, and the notes cover the depth, spacing and weight that keep frames from sliding off.</p>
${photo("hero")}

<h2>Choose the Ledge Before the Art</h2>
<p>A ledge 4 inches deep holds frames and photos. A 5 to 6 inch ledge handles books, candlesticks and small vases. Anything deeper is really a shelf. Choose a length about two-thirds the width of the furniture beneath it, so a 60-inch sofa takes a ledge of about 40 to 48 inches.</p>
<p>Mount the ledge 8 to 10 inches above the sofa back or 57 inches to the center of the art, whichever is lower. Anchor into studs if it'll carry books.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Refreshing It Without Making a Mess</h2>
<p>Change one thing at a time. Swap a print, add a candle, move a frame. If you change everything at once you'll end up with something new that still doesn't feel right.</p>
<p>Keep a small bin of spare frames and a couple of seasonal pieces in a closet. That way a ledge is never more than two minutes from fresh, and you avoid buying something new every month.</p>
<p>Use a dab of museum putty under each frame if you have kids or pets, or if the wall sees a door slam. It keeps the look loose without letting pieces slide.</p>
`;

module.exports = { body };
