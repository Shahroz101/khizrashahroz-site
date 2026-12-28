// Body content for "22 Candle Light Dinner Ideas for Valentine's Day at Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-candle-light-dinner-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-candle-light-dinner-ideas-products";

const PHOTOS = {
 "vcandle-01": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/649433208813757875/",
  "label": "Glow by the Mantel",
  "alt": "Candlelit dinner table with red and white flowers set before a fireplace and a string-lit mirror"
 },
 "hero": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/649433208813757875/",
  "label": "Glow by the Mantel",
  "alt": "Candlelit dinner table with red and white flowers set before a fireplace and a string-lit mirror"
 },
 "vcandle-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/173388654401324556/",
  "label": "Layer Candlelight Around a Round Table",
  "alt": "Round table with a cream cloth, centerpiece of flowers, and groups of candles on the floor and table"
 },
 "vcandle-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1023231977859820917/",
  "label": "Line Tea Lights with White Flowers",
  "alt": "Close view of tea lights in a row beside a gold votive, a rolled napkin, and white roses"
 },
 "vcandle-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1134696068657343821/",
  "label": "Fold Heart Napkins with Red Tapers",
  "alt": "Round table with red napkins folded into hearts on white plates, red taper candles, and red tulips"
 },
 "vcandle-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/226235581279573435/",
  "label": "Pair Pink Tapers with Heart Plates",
  "alt": "Table set with pink taper candles, heart-shaped pink plates, and a small vase of roses"
 },
 "vcandle-06": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/107875353570964227/",
  "label": "Keep It Minimal with One Candle",
  "alt": "Wooden table set for two with a tall white candle, two glasses of white wine, and a small vase of roses"
 },
 "vcandle-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/866450415825660153/",
  "label": "Use a Gold Candelabra for Pasta Night",
  "alt": "Table with a five-arm gold candelabra, two plates of pasta, wine glasses, and a vase of pink flowers"
 },
 "vcandle-08": {
  "w": 960,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/967781407569463276/",
  "label": "Float Candles in a Petal Bowl",
  "alt": "Glass bowl of water with red rose petals and floating candles between two glasses of red wine"
 },
 "vcandle-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/40462096657223552/",
  "label": "Dine on the Balcony in City Lights",
  "alt": "Small dinner table on a balcony with lanterns, rose petals, and city lights in the background"
 },
 "vcandle-10": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/172825704447873514/",
  "label": "Set a Bistro Table Under String Lights",
  "alt": "Small round table with two folding chairs, plants, and string lights on a city balcony"
 },
 "vcandle-11": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/26669822786920589/",
  "label": "Dine on the Patio with a Garden View",
  "alt": "Round bistro table with red napkins, tall white candles, and roses, facing a garden path and fireplace"
 },
 "vcandle-12": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4599160488138588224/",
  "label": "Lay a Petal Path to the Table",
  "alt": "Path of pink and red rose petals leading across a lawn to a small table with a white cloth and a candle"
 },
 "vcandle-13": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/662451426485992523/",
  "label": "Dine at Sunset on a Pallet Table",
  "alt": "Low wooden pallet table on the beach with red roses, candles, plates, and rose petals at sunset"
 },
 "vcandle-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/103512491432870347/",
  "label": "Share Heart Pizza and Wine on a Blanket",
  "alt": "Blanket set with a heart-shaped pizza, a charcuterie board, two glasses of red wine, and tea lights"
 },
 "vcandle-15": {
  "w": 1408,
  "h": 1760,
  "pin": "https://www.pinterest.com/pin/1078049229580225028/",
  "label": "Spread a Gingham Floor Picnic with Strawberries",
  "alt": "Red and white gingham cloth on the floor with candles, red roses, paper hearts, and a plate of strawberries"
 },
 "vcandle-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/279926933087461080/",
  "label": "Graze at the Coffee Table by the Couch",
  "alt": "Coffee table with a large grazing board, red wine, and candles in front of a sofa with warm string lights"
 },
 "vcandle-17": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4604297403965125440/",
  "label": "Dine Fireside on Faux Fur",
  "alt": "Two place settings on white faux fur rugs and red cushions in front of a lit fireplace with red roses"
 },
 "vcandle-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/173388654401687570/",
  "label": "Set a Low Boho Table with Floor Cushions",
  "alt": "Low wooden table with candles, dried flowers, and woven floor cushions on a patterned rug"
 },
 "vcandle-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/17803361026263658/",
  "label": "Pair Heart Balloons with a Rose Petal Table",
  "alt": "Round table with red roses, scattered petals, and two heart-shaped balloons in front of a lit fireplace"
 },
 "vcandle-20": {
  "w": 735,
  "h": 984,
  "pin": "https://www.pinterest.com/pin/2181499817783836/",
  "label": "Set a Boho Tent Dinner",
  "alt": "White teepee tents with string lights, red candles, and a low table with red cushions on the lawn"
 },
 "vcandle-21": {
  "w": 735,
  "h": 1035,
  "pin": "https://www.pinterest.com/pin/1138214505867321383/",
  "label": "Drape a Balcony Tent with Balloons",
  "alt": "Teepee draped in fairy lights on a balcony, with red balloons, a small table, candles, and a teddy bear"
 },
 "vcandle-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/571605377726690422/",
  "label": "Run a Candlelit Bath with Champagne",
  "alt": "Bathtub with rose petals, candles, a champagne bucket, heart balloons, and a bouquet of pink roses"
 }
};

const PRODUCTS = {
 "vcandle-01": [
  {
   "asin": "B0GX81YZ9F",
   "title": "12 Pcs Gold Candlestick Holders, Vintage Metal Candle Holders Taper Candle Stands",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HCN7YD1W",
   "title": "Gold Taper Candle Holders for Candlesticks 4 Sets(12 PCS)",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-02": [
  {
   "asin": "B08JHC57FK",
   "title": "BASK Mottled Pillar Candles - Unscented Ivory Pillar Candles Set of 3 - Dripless",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CFJM68GM",
   "title": "Decorelia Faux Linen Round Table Cloth 60 inch",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-03": [
  {
   "asin": "B07K7RF81J",
   "title": "Nancia 100PACK Flameless LED Tea Lights Candles Battery-Powered",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07Q1N1QMK",
   "title": "LETINE Gold Votive Candle Holders Set of 36 - Speckled Mercury Gold",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-04": [
  {
   "asin": "B07H8V4KB9",
   "title": "14 Pack Red Taper Candles - Taper Candles 12 Inch Dripless",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HL3PL3YH",
   "title": "PEIVOAN Red Taper Candles, 12\" x 0.9\", 6 Pack",
   "w": 533,
   "h": 800
  }
 ],
 "vcandle-05": [
  {
   "asin": "B097F6X26F",
   "title": "Hyoola Tall Taper Candles - 10 Inch Light Pink Unscented Dripless",
   "w": 430,
   "h": 500
  },
  {
   "asin": "B0CFKMP9CJ",
   "title": "Suclain 12 Pcs Valentine Heart Shaped Plates Ceramic 7.4 Inch, Pink",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-06": [
  {
   "asin": "B076MPF8L8",
   "title": "12 Pack Tall Taper Candles - 12 Inch White Dripless",
   "w": 426,
   "h": 500
  },
  {
   "asin": "B0DFVZQDPZ",
   "title": "Set of 36 Glass Bud Vases Small Flower Vases for Centerpieces",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-07": [
  {
   "asin": "B0D5GS2X1F",
   "title": "20.3'' Tall 5 Arm Gold Candelabra Centerpiece for Table, Metal &Crysyal Candle Holder",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B089YCSRY8",
   "title": "CANDWAX Candle Set of 12 Ivory Taper Candles 12 inch - No Drip",
   "w": 375,
   "h": 500
  }
 ],
 "vcandle-08": [
  {
   "asin": "B09MTP248R",
   "title": "YOUEON 8\" Wide Glass Bowl, 4\" Tall Heavy Glass Vase, Hand Blown Thick Wall",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DL6VNT3P",
   "title": "Ammzar Organic Sun-Dried Rose Petals & Buds 1Lb/454g Food Grade Dried Roses",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-09": [
  {
   "asin": "B0CSP2QJ5F",
   "title": "2 Pcs Black Decorative Metal Lanterns Farmhouse Lantern Decor with Candles",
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
 "vcandle-10": [
  {
   "asin": "B08LMYTWS6",
   "title": "100ft 2-Pack Outdoor String Lights, G40 LED Globe Waterproof Patio Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FPQZZD3Y",
   "title": "addlon Outdoor String Lights 100FT G40 with Remote 54 LED Shatterproof Bulb",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-11": [
  {
   "asin": "B00O7GOU2M",
   "title": "WGVI Hurricane Candle Holder Sleeve, Wide 4\", Height 8\"",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0843HH479",
   "title": "Stonebriar Unscented White Tall Pillar Candles, 80 Hour Burning Candle Pillars",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-12": [
  {
   "asin": "B06XG2DPFC",
   "title": "CODE FLORIST 2200 PCS Dark-Red Silk Rose Petals for Romantic",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B019SKYJ2C",
   "title": "Bright Zeal 2-Pack 13.5\" Vintage Candle Lantern with LED Pillar Candle (Black",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-13": [
  {
   "asin": "B07YYMLDXY",
   "title": "Mason Jar Lifestyle Tea Light Candle Holder Metal Lid Inserts for Mason, Ball",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GQ2WBP4M",
   "title": "Sukh 12oz Dried Rose Petals - Red Pink Flower Petals for Soap Candle Crafts",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-14": [
  {
   "asin": "B0842XYZ9T",
   "title": "LloydPans Kitchenware 12 Inch Heart Baking Ring",
   "w": 500,
   "h": 333
  },
  {
   "asin": "B0CT957L7R",
   "title": "PINXIURY 13.8 Inch Round Wooden Decorative Serving Tray for Coffee Table and Home Decor",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-15": [
  {
   "asin": "B0D22HLSN5",
   "title": "12 Pack Red and White Plastic Checkered Tablecloth",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CLB6BWQQ",
   "title": "PHOSPHOR Hurricane Candle HoldersFor Pillar Candle Clear Glass",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-16": [
  {
   "asin": "B0CSZ8QBFG",
   "title": "Joy&Grace Large Acacia Wooden Serving Tray with Handles 20 x 14 inch",
   "w": 500,
   "h": 410
  },
  {
   "asin": "B0BR728TB6",
   "title": "L'AGRATY Chunky Knit Throw Blanket for Couch, 50'' x 60'' Knit Throw, Ivory",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-17": [
  {
   "asin": "B0981WNSC5",
   "title": "linmopm Faux Fur Sheepskin Fluffy Shag Fuzzy Rug, White, 2x6 ft Runner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BG2JC4GC",
   "title": "FEED GARDEN 3 Panel Fireplace Screen 48\" W x 29\" H,Wrought Iron Spark Guard",
   "w": 500,
   "h": 389
  }
 ],
 "vcandle-18": [
  {
   "asin": "B08TLXR3Z4",
   "title": "YIUOR Velvet Floor Pillows Round Chair Cushion Couch Throw Pillow",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DBCGV8T3",
   "title": "Green Pampas Grass Boho Bouquet",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-19": [
  {
   "asin": "B096RKCLFV",
   "title": "10Pcs Red Heart Balloons 18 Inch Foil Red Heart Shaped Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GGGM4SYF",
   "title": "Moretreat balloon weights are perfect for parties, birthdays",
   "w": 500,
   "h": 492
  }
 ],
 "vcandle-20": [
  {
   "asin": "B0DNZFDFK1",
   "title": "Sumbababy Extra Large Kids Play Tent Indoor with Star Lights & Flags",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FT821LF3",
   "title": "Bunliuys 2 Pack 18x18 Pillow Cover Velvet Pillow Covers",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-21": [
  {
   "asin": "B07D5T6DZW",
   "title": "MIULEE 2 Panels White Sheer Curtains for Living Room 54 X 84 Inches",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FBVTJRHN",
   "title": "JMEXSUSS 200 LED Curtain Lights Battery Operated & USB Plug in, Warm White",
   "w": 500,
   "h": 500
  }
 ],
 "vcandle-22": [
  {
   "asin": "B09657479Z",
   "title": "DoraMagic Dried Red Rose Petals 1.75oz, Real Natural Flower Petals for Bath, Soap Making",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000B90MAI",
   "title": "Winco WB-4 4 Quart Wine Bucket",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Glow by the Mantel",
  "paras": [
   "<p>A fireplace gives the table a backdrop.</p>",
   "<p>A candlelit dinner table with red and white flowers sits before a fireplace and a string-lit mantel here.</p>",
   "<p>Pull the table close to the fire and group candles on the mantel.</p>"
  ],
  "key": "vcandle-01"
 },
 {
  "n": 2,
  "title": "Layer Candlelight Around a Round Table",
  "paras": [
   "<p><strong>Candles on the floor make the table glow.</strong></p>",
   "<p>A round table has a cream cloth, a flower centerpiece and groups of candles on the floor here.</p>",
   "<p>Use LED candles on the floor for safety.</p>"
  ],
  "key": "vcandle-02"
 },
 {
  "n": 3,
  "title": "Line Tea Lights with White Flowers",
  "paras": [
   "<p>Tea lights are the simplest glow.</p>",
   "<p>A row of tea lights sits beside a gold votive, a rolled napkin and white roses here.</p>",
   "<p>Place tea lights in small glass holders.</p>"
  ],
  "key": "vcandle-03"
 },
 {
  "n": 4,
  "title": "Fold Heart Napkins with Red Tapers",
  "paras": [
   "<p>A folded napkin adds personality.</p>",
   "<p>A round table has red napkins folded into hearts on white plates with red tapers here. Fold the napkin in half and fold the corners to make a heart.</p>"
  ],
  "key": "vcandle-04"
 },
 {
  "n": 5,
  "title": "Pair Pink Tapers with Heart Plates",
  "paras": [
   "<p>Pink tapers soften a table.</p>",
   "<p>A table has pink tapers, heart-shaped pink plates and a small vase of roses here. Use matching holders in a metal finish.</p>"
  ],
  "key": "vcandle-05"
 },
 {
  "n": 6,
  "title": "Keep It Minimal with One Candle",
  "paras": [
   "<p><strong>One candle is enough.</strong></p>",
   "<p>A wooden table for two has a tall white candle, two glasses of white wine and a small vase here.</p>",
   "<p>Choose the tallest candle you can find.</p>"
  ],
  "key": "vcandle-06"
 },
 {
  "n": 7,
  "title": "Use a Gold Candelabra for Pasta Night",
  "paras": [
   "<p>A candelabra makes pasta look formal.</p>",
   "<p>A table has a five-arm gold candelabra, two plates of pasta, wine glasses and a vase of pink roses here.</p>",
   "<p>Check the tapers fit the holders snugly.</p>"
  ],
  "key": "vcandle-07"
 },
 {
  "n": 8,
  "title": "Float Candles in a Petal Bowl",
  "paras": [
   "<p>Floating candles are a centerpiece.</p>",
   "<p>A glass bowl of water holds red petals and floating candles between two glasses of wine here.</p>",
   "<p>Use a wide bowl and add petals around the candles.</p>"
  ],
  "key": "vcandle-08"
 },
 {
  "n": 9,
  "title": "Dine on the Balcony in City Lights",
  "paras": [
   "<p>A balcony turns a view into the decor.</p>",
   "<p>A small dinner table on a balcony has lanterns, rose petals and city lights behind here.</p>",
   "<p>Use lanterns that protect flames from wind.</p>"
  ],
  "key": "vcandle-09"
 },
 {
  "n": 10,
  "title": "Set a Bistro Table Under String Lights",
  "paras": [
   "<p>A bistro table fits small spaces. A small round table has two folding chairs, plants and string lights on a balcony here.</p>",
   "<p><strong>Quick tip:</strong> Use string lights and a few plants for atmosphere.</p>"
  ],
  "key": "vcandle-10"
 },
 {
  "n": 11,
  "title": "Dine on the Patio with a Garden View",
  "paras": [
   "<p>A patio dinner uses nature as a backdrop.</p>",
   "<p>A bistro table with red napkins, tall white candles and roses faces a garden path here.</p>",
   "<p>Choose hurricane candles for outdoor wind.</p>"
  ],
  "key": "vcandle-11"
 },
 {
  "n": 12,
  "title": "Lay a Petal Path to the Table",
  "paras": [
   "<p><strong>A path sets the scene.</strong></p>",
   "<p>A path of pink and red petals leads across a lawn to a small table with a white cloth here.</p>",
   "<p>Use biodegradable petals only.</p>"
  ],
  "key": "vcandle-12"
 },
 {
  "n": 13,
  "title": "Dine at Sunset on a Pallet Table",
  "paras": [
   "<p>A beach dinner is a special occasion.</p>",
   "<p>A low wooden pallet table on the beach has red roses, candles, plates and petals at sunset here.</p>",
   "<p>Use lanterns to protect the flames from wind.</p>"
  ],
  "key": "vcandle-13"
 },
 {
  "n": 14,
  "title": "Share Heart Pizza and Wine on a Blanket",
  "paras": [
   "<p>A blanket dinner is relaxed and romantic.</p>",
   "<p>A blanket has a heart-shaped pizza, a charcuterie board, two glasses of red wine and candles here. Shape the pizza dough into a heart and bake as usual.</p>"
  ],
  "key": "vcandle-14"
 },
 {
  "n": 15,
  "title": "Spread a Gingham Floor Picnic with Strawberries",
  "paras": [
   "<p>Gingham feels playful and sweet.</p>",
   "<p>A red and white gingham cloth on the floor has candles, red roses, paper hearts and a plate of strawberries here. Use a washable cloth for easy cleanup.</p>"
  ],
  "key": "vcandle-15"
 },
 {
  "n": 16,
  "title": "Graze at the Coffee Table by the Couch",
  "paras": [
   "<p><strong>A coffee table dinner is easy.</strong></p>",
   "<p>A coffee table has a large grazing board, red wine and candles in front of a sofa with warm lighting here.</p>",
   "<p>Pull cushions around the table.</p>"
  ],
  "key": "vcandle-16"
 },
 {
  "n": 17,
  "title": "Dine Fireside on Faux Fur",
  "paras": [
   "<p>Faux fur makes the fireside plush.</p>",
   "<p>Two place settings sit on white faux fur rugs and red cushions in front of a lit fireplace here.</p>",
   "<p>Keep fur rugs a safe distance from the fire.</p>"
  ],
  "key": "vcandle-17"
 },
 {
  "n": 18,
  "title": "Set a Low Boho Table with Floor Cushions",
  "paras": [
   "<p>A low table feels relaxed.</p>",
   "<p>A low wooden table has candles, dried flowers and woven floor cushions on a patterned rug here.</p>",
   "<p>Use dried flowers and low candles.</p>"
  ],
  "key": "vcandle-18"
 },
 {
  "n": 19,
  "title": "Pair Heart Balloons with a Rose Petal Table",
  "paras": [
   "<p>Balloons add height to a simple table.</p>",
   "<p>A round table has red roses, scattered petals and two heart-shaped balloons in front of a curtain here.</p>",
   "<p>Tie the balloons to the chair backs.</p>"
  ],
  "key": "vcandle-19"
 },
 {
  "n": 20,
  "title": "Set a Boho Tent Dinner",
  "paras": [
   "<p>A tent makes a private dining room. White teepee tents with string lights, red candles and a low table with red cushions stand on a rug here.</p>",
   "<p><strong>Quick tip:</strong> Use LED candles inside fabric tents.</p>"
  ],
  "key": "vcandle-20"
 },
 {
  "n": 21,
  "title": "Drape a Balcony Tent with Balloons",
  "paras": [
   "<p>A balcony tent is a hideaway.</p>",
   "<p>A teepee draped in fairy lights on a balcony has red balloons, a small table and candles here.</p>",
   "<p>Anchor the tent so wind doesn't move it.</p>"
  ],
  "key": "vcandle-21"
 },
 {
  "n": 22,
  "title": "Run a Candlelit Bath with Champagne",
  "paras": [
   "<p><strong>A bath is the final surprise.</strong></p>",
   "<p>A bathtub has rose petals, candles, a champagne bucket, heart balloons and a bouquet of pink flowers here.</p>",
   "<p>Use LED candles near water and keep glass away from the tub edge.</p>"
  ],
  "key": "vcandle-22"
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
<p>A candlelit dinner works because the light does the styling.</p>
<p>Dim the room, group your candles and keep the table simple.</p>
<p>These 22 ideas cover tables, balconies, floors and tents, with the placement tips that make each setup feel romantic.</p>
${photo("hero")}

<h2>Five Rules for a Candle Light Dinner</h2>
<p><strong>Group candles.</strong> Clusters of three look better than a single row.</p>
<p><strong>Vary the heights.</strong> Mix pillars, tapers and tea lights.</p>
<p><strong>Skip scents.</strong> Unscented candles don't compete with food.</p>
<p><strong>Dim the room.</strong> Turn off overheads and use a lamp.</p>
<p><strong>Keep flames away from fabric.</strong> Use holders and LED candles near napkins.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Candle Light Dinner Mistakes (and Fixes)</h2>
<p><strong>Lighting too many candles.</strong> A dozen is plenty for a small table.</p>
<p><strong>Putting candles too tall.</strong> Keep them below eye level or very tall.</p>
<p><strong>Forgetting the matches.</strong> Keep a long lighter handy.</p>
<p><strong>Leaving flames unattended.</strong> Blow them out when you leave the room.</p>
<p>Choose a spot, group your candles and turn off the overhead lights. The glow does the rest.</p>
`;

module.exports = { body };
