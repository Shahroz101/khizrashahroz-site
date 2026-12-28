// Body content for "22 Valentine's Day Table Decoration Ideas for a Romantic Setup". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-table-decoration-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-table-decoration-ideas-products";

const PHOTOS = {
 "vtable-01": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911495239795/",
  "label": "Mix Tall Tapers with Roses and Tulle",
  "alt": "Long table with tall ivory taper candles, red and pink roses, and blush fabric running down the center"
 },
 "hero": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911495239795/",
  "label": "Mix Tall Tapers with Roses and Tulle",
  "alt": "Long table with tall ivory taper candles, red and pink roses, and blush fabric running down the center"
 },
 "vtable-02": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908070015/",
  "label": "Pair Red Tapers with Rattan Chargers",
  "alt": "Table with deep red taper candles, red roses, rattan chargers, and pink napkins tied with ribbon"
 },
 "vtable-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4599230868695128128/",
  "label": "Set a Gold, Red and Ivory Formal Dinner",
  "alt": "Formal table with a gold vase of red roses, gold-rimmed plates, red napkins in gold rings, and tall candles"
 },
 "vtable-04": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/942730134516815319/",
  "label": "Run a Rose Petal Down the Table",
  "alt": "Wooden table with a thick runner of dark red rose petals and white candles between two place settings"
 },
 "vtable-05": {
  "w": 1200,
  "h": 2099,
  "pin": "https://www.pinterest.com/pin/23573598046618651/",
  "label": "Go Dark and Moody with Roses and Crystal",
  "alt": "Dark table with a tall bouquet of red roses, crystal glasses, and a lit pillar candle"
 },
 "vtable-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/851110029627171422/",
  "label": "Make a Rose Heart the Centerpiece",
  "alt": "Large red rose heart on a stand in the middle of a table with candles, petals, and a pink runner"
 },
 "vtable-07": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911494994279/",
  "label": "Pair Blush Roses with Copper Holders",
  "alt": "Table with blush roses, copper candle holders, champagne flutes, and pink napkins tied in knots"
 },
 "vtable-08": {
  "w": 900,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/1136384918513930364/",
  "label": "Style Terracotta and Pink Linen",
  "alt": "Table with a terracotta pitcher of roses, terracotta plates, and a pink linen napkin tied with twine and a flower"
 },
 "vtable-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4608378804139948352/",
  "label": "Line Bud Vases with Carnations",
  "alt": "Long wooden table with pink carnations in bud vases, red heart plates, and a pink ribbon"
 },
 "vtable-10": {
  "w": 900,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/1136384918513930351/",
  "label": "Top a Red Woven Charger with a Ribbon",
  "alt": "White plate on a red woven charger with a cream napkin and a small heart, tied with a red ribbon"
 },
 "vtable-11": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908069976/",
  "label": "Stack Heart-Shaped Plates",
  "alt": "Cream heart-shaped plates stacked on a plum napkin with a folded fan napkin, gold cutlery, and a red taper"
 },
 "vtable-12": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1117666832561124422/",
  "label": "Keep It Minimal with Red Ribbon Napkins",
  "alt": "Light wood table with red tapers in a vase, a single red flower, and napkins tied with red ribbons"
 },
 "vtable-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/259449628558256082/",
  "label": "Lay a Linen Runner with Roses and Tea Lights",
  "alt": "Wooden table with a linen runner, a vase of red roses, scattered tea lights, petals, and fairy lights"
 },
 "vtable-14": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/985231165283329/",
  "label": "Use Mason Jars on a Wood Slice",
  "alt": "Wood slice with three twine-wrapped jars of roses, wooden hearts, tea lights, and scattered felt hearts"
 },
 "vtable-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/784541197628882140/",
  "label": "Cluster Candles in Jars and Lanterns",
  "alt": "Warm dinner table lit by many candles in jars and lanterns with heart garlands in the background"
 },
 "vtable-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/634163191329153283/",
  "label": "Dine on the Floor with Pillows",
  "alt": "Low table set for two on the floor with cushions, rose petals, candles, and a heart of photos on the wall"
 },
 "vtable-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4610349098385966656/",
  "label": "Go All White with Candles and Blooms",
  "alt": "White table filled with ivory pillar candles and white flowers in glass vases under fairy lights"
 },
 "vtable-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/697143217363918859/",
  "label": "Set Up a Chocolate Fondue Table",
  "alt": "Table with a heart-shaped chocolate fondue pot, strawberries, brownies, candles, and a rose bouquet"
 },
 "vtable-19": {
  "w": 736,
  "h": 1226,
  "pin": "https://www.pinterest.com/pin/930978554238203668/",
  "label": "Hang a Balloon and Fairy Light Backdrop",
  "alt": "Small table for two in front of a curtain of fairy lights and pink and burgundy heart balloons"
 },
 "vtable-20": {
  "w": 736,
  "h": 1349,
  "pin": "https://www.pinterest.com/pin/4594445751111194688/",
  "label": "Float Candles in Glass Bowls",
  "alt": "Evening table with glass bowls of water holding floating candles and petals beside wine glasses"
 },
 "vtable-21": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/502503270943959482/",
  "label": "Plant a Rose in Pink Sand",
  "alt": "Glass vase with pink sand and a red rose on a white table with scattered petals"
 },
 "vtable-22": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/63613413481624967/",
  "label": "Tie Red Ribbons on Candles",
  "alt": "Party table with red tapers tied with ribbon bows, small gift boxes, and heart treats"
 }
};

const PRODUCTS = {
 "vtable-01": [
  {
   "asin": "B089YCSRY8",
   "title": "CANDWAX Candle Set of 12 Ivory Taper Candles 12 inch - No Drip",
   "w": 375,
   "h": 500
  },
  {
   "asin": "B09XX68N5K",
   "title": "IONTACH Blush Tulle Fabric Roll 6 Inch X 200 Yards Tulle Ribbon",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-02": [
  {
   "asin": "B07H8V4KB9",
   "title": "14 Pack Red Taper Candles - Taper Candles 12 Inch Dripless",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DP2BPSPZ",
   "title": "MAONAME Faux Rattan Charger Plates Set of 6, Round Brown Plate Chargers",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-03": [
  {
   "asin": "B09J5814CD",
   "title": "ITOS365 Gold Napkin Rings Set of 12",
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
 "vtable-04": [
  {
   "asin": "B06XG2DPFC",
   "title": "CODE FLORIST 2200 PCS Dark-Red Silk Rose Petals for Romantic",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FHPMYMSP",
   "title": "12\" x 10 yd Burlap Table Runners, Jute Burlap Runner for Table",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-05": [
  {
   "asin": "B08BL8P8TS",
   "title": "OJA Wine Glasses Set, Crystal Red Hand Blown Wine Glass, Set of 4, 15 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0843J5NPR",
   "title": "Stonebriar Unscented Pillar Candles, Ivory, 3\" x 6\", Pack of 6",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-06": [
  {
   "asin": "B0D6XN8M68",
   "title": "Mairuker Clear Acrylic Rose Display Stand, Heart-Shaped Fake Rose Vase",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BV22JXMK",
   "title": "Homemory 12 Pcs Plastic Flameless Taper Candles with Remote Timer Dimmer",
   "w": 400,
   "h": 500
  }
 ],
 "vtable-07": [
  {
   "asin": "B07TP1TMXY",
   "title": "Handmade Hammered Copper Tea Light Holder Set of 3 Votive Holders",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08SB7KL1Z",
   "title": "PLOYMONO Pink Cloth Napkins - 8 Pack 17\" x 17\" Washable Polyester Napkins",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-08": [
  {
   "asin": "B0CP6F9WC5",
   "title": "Bloomingville Modern Stoneware Pitcher, Matte Terracotta",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CMZJ49HZ",
   "title": "KKJIAF 50 Pcs Light Pink Silky Satin Napkins 17\" x 17\" for Wedding Party",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-09": [
  {
   "asin": "B0DFVZQDPZ",
   "title": "Set of 36 Glass Bud Vases Small Flower Vases for Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F6SYMFT5",
   "title": "IPOPU Hot Pink Carnations Artificial Flowers 8pcs Real Touch",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-10": [
  {
   "asin": "B096VFW57X",
   "title": "FunWheat Round Braided Placemats Set of 6 Table Mats for Dining",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BW8M9HGS",
   "title": "Ribbli Red Satin Ribbon Double Faced Satin 1/2 inch x Continuous 50",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-11": [
  {
   "asin": "B0DPW3B354",
   "title": "XINLTC 10 Pack Ceramic Appetizer & Dessert Plates, 7.5 Inch Salad Plates",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FXLYBG5W",
   "title": "Stapava 60 Pcs Gold Silverware Set",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-12": [
  {
   "asin": "B0CNPXJ2JK",
   "title": "LYOBATH 4 Pack Red Taper Candles - Taper Candles 10 Inch Dripless",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07T4XSKB9",
   "title": "10 Yards Velvet Ribbon Spool (Red, 1\")",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-13": [
  {
   "asin": "B0CZRFTTGT",
   "title": "Artoid Mode Brown Rustic Cotton Linen Table Runner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BQJ5BDB6",
   "title": "KOABY 12/24/50/100/200/400 Pack LED Tea Lights",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-14": [
  {
   "asin": "B0HG9VFWVP",
   "title": "6 Pack 11-13 Inch Large Wood Slices for Centerpieces, Wood Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G1MPHCH4",
   "title": "Brajttt 12 Pack Glass Flower Vases with Rope,Mason Jars for Centerpieces",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-15": [
  {
   "asin": "B0CGNVTG98",
   "title": "Housecret 24 Pack Warm White Unscented Clear Glass Filled Votive Candles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CSP2QJ5F",
   "title": "2 Pcs Black Decorative Metal Lanterns Farmhouse Lantern Decor with Candles",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-16": [
  {
   "asin": "B0G6FXB85P",
   "title": "1 MIDDLE ONE Floor Pillow Set of 2, Memory Foam Floor Cushions for Adults",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07H25Q5GR",
   "title": "SUDDUS 66ft 200 LED Outdoor String Lights,Fairy Lights Battery Operated with Remote",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-17": [
  {
   "asin": "B075X3CCGW",
   "title": "Stonebriar Unscented White Tall Pillar Candles, 65 Hour Burning Candle Pillars",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B078YZ3DP8",
   "title": "Royal Imports Glass Cylinder Flower Vase 12\" Tall, 6\" Opening, Clear",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-18": [
  {
   "asin": "B0B785V2NF",
   "title": "Kusini Electric Fondue Pot Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DK9R5PWZ",
   "title": "Dolci Frutta Chocolate Melting Wafers, 12 ounce (Pack of 1)",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-19": [
  {
   "asin": "B0FFPMJ5SL",
   "title": "Geettcaifu 12 Pcs 18 Inch Red Heart Foil Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B096RKCLFV",
   "title": "10Pcs Red Heart Balloons 18 Inch Foil Red Heart Shaped Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-20": [
  {
   "asin": "B0GTYZQ5KS",
   "title": "Yinsenda 12 Pack Floating Candles- White 2 Inch Round Unscented",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08CMPWC7F",
   "title": "CYS EXCEL Glass Slant Cut Bubble Bowl (H-8\" W-9\") Clear Flower Vase",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-21": [
  {
   "asin": "B0BJVJ6YC7",
   "title": "Glass Bud Vases Set of 3, Hewory Cute Clear Small Vases Handmade",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FN3GHQB6",
   "title": "HZYZZYQ Artificial Red Roses 10 Pcs, Single Stem Silk Fake Roses",
   "w": 500,
   "h": 500
  }
 ],
 "vtable-22": [
  {
   "asin": "B0929GYNSZ",
   "title": "Reliant Ribbon 92575W-065-40F Satin Value Wired Edge Ribbon, 2-1/2 Inch X 10 Yards, Red",
   "w": 500,
   "h": 404
  },
  {
   "asin": "B0FVF8G96L",
   "title": "Zhanmai 48 Pcs Valentine's Day Treat Boxes Mini Pink Heart Candy Containers",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Mix Tall Tapers with Roses and Tulle",
  "paras": [
   "<p>Tapers and roses set a formal table.</p>",
   "<p>Ivory tapers, red and pink roses and blush fabric run down a long table here.</p>",
   "<p>Keep the tulle loose and let it pool between the candles.</p>"
  ],
  "key": "vtable-01"
 },
 {
  "n": 2,
  "title": "Pair Red Tapers with Rattan Chargers",
  "paras": [
   "<p><strong>Rattan warms up a red table.</strong></p>",
   "<p>A table has deep red tapers, red roses, rattan chargers and pink napkins tied with ribbon here.</p>",
   "<p>Choose tapers in matching holders.</p>"
  ],
  "key": "vtable-02"
 },
 {
  "n": 3,
  "title": "Set a Gold, Red and Ivory Formal Dinner",
  "paras": [
   "<p>Gold gives red a formal edge.</p>",
   "<p>A formal table has a gold vase of red roses, gold-rimmed plates and red napkins in gold rings here.</p>",
   "<p>Pick one metal and repeat it.</p>"
  ],
  "key": "vtable-03"
 },
 {
  "n": 4,
  "title": "Run a Rose Petal Down the Table",
  "paras": [
   "<p>A petal runner is dramatic and cheap.</p>",
   "<p>A wooden table has a thick runner of dark red petals and white candles between two places here. Use fresh petals the same day for the best color.</p>"
  ],
  "key": "vtable-04"
 },
 {
  "n": 5,
  "title": "Go Dark and Moody with Roses and Crystal",
  "paras": [
   "<p>Dark tables make red glow.</p>",
   "<p>A dark table has a tall bouquet of red roses, crystal glasses and a lit pillar candle here. Use a single large bouquet and one pillar.</p>"
  ],
  "key": "vtable-05"
 },
 {
  "n": 6,
  "title": "Make a Rose Heart the Centerpiece",
  "paras": [
   "<p><strong>A rose heart says everything.</strong></p>",
   "<p>A large red rose heart on a stand sits in the middle with candles, petals and a pink bow here.</p>",
   "<p>Use floral foam in a heart frame and fill with roses.</p>"
  ],
  "key": "vtable-06"
 },
 {
  "n": 7,
  "title": "Pair Blush Roses with Copper Holders",
  "paras": [
   "<p>Copper adds warmth to blush.</p>",
   "<p>A table has blush roses, copper candle holders, champagne flutes and pink napkins here.</p>",
   "<p>Mix two metals, copper and gold, for depth.</p>"
  ],
  "key": "vtable-07"
 },
 {
  "n": 8,
  "title": "Style Terracotta and Pink Linen",
  "paras": [
   "<p>Terracotta gives a casual table a romantic edge.</p>",
   "<p>A table has a terracotta pitcher of roses, terracotta plates and a pink linen napkin here.</p>",
   "<p>Use unfussy plates and a pitcher for flowers.</p>"
  ],
  "key": "vtable-08"
 },
 {
  "n": 9,
  "title": "Line Bud Vases with Carnations",
  "paras": [
   "<p>Bud vases fit any table.</p>",
   "<p>A long wooden table has pink carnations in bud vases, red heart plates and a pink ribbon here.</p>",
   "<p>Use three to five bud vases in a row.</p>"
  ],
  "key": "vtable-09"
 },
 {
  "n": 10,
  "title": "Top a Red Woven Charger with a Ribbon",
  "paras": [
   "<p>A charger adds texture under a plate. A white plate on a red woven charger has a cream napkin and a small heart tied with red ribbon here.</p>",
   "<p><strong>Quick tip:</strong> Tie the napkin with ribbon and tuck a heart under the knot.</p>"
  ],
  "key": "vtable-10"
 },
 {
  "n": 11,
  "title": "Stack Heart-Shaped Plates",
  "paras": [
   "<p>Heart plates make the setting.</p>",
   "<p>Cream heart plates sit on a plum napkin with a folded fan napkin and gold cutlery here.</p>",
   "<p>Fold the napkin in a fan to match.</p>"
  ],
  "key": "vtable-11"
 },
 {
  "n": 12,
  "title": "Keep It Minimal with Red Ribbon Napkins",
  "paras": [
   "<p><strong>Less looks luxurious.</strong></p>",
   "<p>A light wood table has red tapers in a vase, a single red flower and napkins tied with red ribbon here.</p>",
   "<p>Use one flower and a pair of tapers.</p>"
  ],
  "key": "vtable-12"
 },
 {
  "n": 13,
  "title": "Lay a Linen Runner with Roses and Tea Lights",
  "paras": [
   "<p>A linen runner makes a table feel organic.</p>",
   "<p>A wooden table has a linen runner, a vase of red roses, scattered tea lights and petals here.</p>",
   "<p>Scatter tea lights along the center.</p>"
  ],
  "key": "vtable-13"
 },
 {
  "n": 14,
  "title": "Use Mason Jars on a Wood Slice",
  "paras": [
   "<p>A wood slice gives a rustic base.</p>",
   "<p>A wood slice holds three twine-wrapped jars of roses, wooden hearts and tea lights here. Set the slice in the center of a small round table.</p>"
  ],
  "key": "vtable-14"
 },
 {
  "n": 15,
  "title": "Cluster Candles in Jars and Lanterns",
  "paras": [
   "<p>Many small lights equal a glow.</p>",
   "<p>A warm dinner table is lit by candles in jars and lanterns with heart garlands in the back here. Use LED candles to avoid heat and wax.</p>"
  ],
  "key": "vtable-15"
 },
 {
  "n": 16,
  "title": "Dine on the Floor with Pillows",
  "paras": [
   "<p><strong>A floor dinner feels like a getaway.</strong></p>",
   "<p>A low table is set for two on the floor with cushions, rose petals, candles and a heart of photos here.</p>",
   "<p>Use a low table or tray and soft cushions.</p>"
  ],
  "key": "vtable-16"
 },
 {
  "n": 17,
  "title": "Go All White with Candles and Blooms",
  "paras": [
   "<p>An all-white table feels serene.</p>",
   "<p>A white table has ivory pillar candles and white flowers in glass vases under fairy lights here.</p>",
   "<p>Mix glass and ceramic for texture.</p>"
  ],
  "key": "vtable-17"
 },
 {
  "n": 18,
  "title": "Set Up a Chocolate Fondue Table",
  "paras": [
   "<p>Fondue is dessert and a date in one.</p>",
   "<p>A table has a heart-shaped chocolate fondue pot, strawberries, brownies, candles and a rose here.</p>",
   "<p>Use a small warmer to keep the chocolate melted.</p>"
  ],
  "key": "vtable-18"
 },
 {
  "n": 19,
  "title": "Hang a Balloon and Fairy Light Backdrop",
  "paras": [
   "<p>A backdrop makes a small table feel like a scene.</p>",
   "<p>A small table for two sits before a curtain of fairy lights and pink and burgundy heart balloons here.</p>",
   "<p>Hang the lights behind the table, not above it.</p>"
  ],
  "key": "vtable-19"
 },
 {
  "n": 20,
  "title": "Float Candles in Glass Bowls",
  "paras": [
   "<p>Floating candles are elegant and simple. An evening table has glass bowls of water with floating candles and petals beside wine glasses here.</p>",
   "<p><strong>Quick tip:</strong> Use LED floating candles for no mess.</p>"
  ],
  "key": "vtable-20"
 },
 {
  "n": 21,
  "title": "Plant a Rose in Pink Sand",
  "paras": [
   "<p>A single rose is enough.</p>",
   "<p>A glass vase holds pink sand and a red rose on a white table with scattered petals here.</p>",
   "<p>Choose a clear vase so the sand shows.</p>"
  ],
  "key": "vtable-21"
 },
 {
  "n": 22,
  "title": "Tie Red Ribbons on Candles",
  "paras": [
   "<p><strong>Ribbon turns candles into decor.</strong></p>",
   "<p>A party table has red tapers tied with ribbon bows, small gift boxes and heart treats here.</p>",
   "<p>Tie ribbons loosely and keep them well below the flame.</p>"
  ],
  "key": "vtable-22"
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
<p>A romantic table is built from three layers: light, flowers and a plate worth looking at.</p>
<p>Get those right and everything else is optional.</p>
<p>These 22 ideas cover tapers, roses, heart plates, floor dinners and more, with the setup tips for each.</p>
${photo("hero")}

<h2>Five Rules for a Romantic Table</h2>
<p><strong>Light it low.</strong> Candles at or below eye level feel intimate; tall tapers need tall arrangements.</p>
<p><strong>Keep the center narrow.</strong> Leave room to see across and pass dishes.</p>
<p><strong>Limit the palette.</strong> Two colors plus a neutral.</p>
<p><strong>Vary heights.</strong> Mix low bowls with a few taller candles.</p>
<p><strong>Mind the scent.</strong> Skip scented candles near food.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Table Setting Mistakes (and Fixes)</h2>
<p><strong>Blocking sightlines.</strong> Keep arrangements below eye level or tall and slim.</p>
<p><strong>Crowding the table.</strong> Leave space for plates and glasses.</p>
<p><strong>Using scented candles.</strong> Choose unscented near food.</p>
<p><strong>Forgetting the napkin.</strong> A simple fold or ribbon finishes each setting.</p>
<p>Pick a palette, set candles at different heights and add one flower element. The rest is dinner.</p>
`;

module.exports = { body };
