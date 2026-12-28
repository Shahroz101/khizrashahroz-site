// Body content for "22 Valentine's Day Dessert Box Ideas to Give or Share". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-dessert-box-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-dessert-box-ideas-products";

const PHOTOS = {
 "vdbox-01": {
  "w": 627,
  "h": 840,
  "pin": "https://www.pinterest.com/pin/4600778944901921600/",
  "label": "Pack Chocolate Strawberries and Truffles",
  "alt": "Open pink gift box with chocolate-dipped strawberries and small truffles tied with a ribbon beside candles"
 },
 "hero": {
  "w": 627,
  "h": 840,
  "pin": "https://www.pinterest.com/pin/4600778944901921600/",
  "label": "Pack Chocolate Strawberries and Truffles",
  "alt": "Open pink gift box with chocolate-dipped strawberries and small truffles tied with a ribbon beside candles"
 },
 "vdbox-02": {
  "w": 425,
  "h": 584,
  "pin": "https://www.pinterest.com/pin/1114781714050982237/",
  "label": "Fill a Heart Box with Berries and Chocolate",
  "alt": "Pink heart-shaped box with chocolate hearts, blueberries, raspberries, and gold-leaf decorations"
 },
 "vdbox-03": {
  "w": 1080,
  "h": 1354,
  "pin": "https://www.pinterest.com/pin/61361613665789646/",
  "label": "Line a Window Box with Strawberries and Pretzels",
  "alt": "Long white bakery box with a window holding rows of chocolate-dipped strawberries and pretzels"
 },
 "vdbox-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1135540493585106896/",
  "label": "Dust Dark Chocolate Truffles in a Kraft Box",
  "alt": "Kraft box of cocoa-dusted chocolate truffles tied with a red velvet ribbon on a wooden table"
 },
 "vdbox-05": {
  "w": 680,
  "h": 1020,
  "pin": "https://www.pinterest.com/pin/314477986487368486/",
  "label": "Top Cake Truffles with Heart Sprinkles",
  "alt": "Chocolate-dipped cake truffles topped with pink and white heart sprinkles in kraft paper"
 },
 "vdbox-06": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/52987733114254062/",
  "label": "Serve Petite Chocolates in a Heart Dish",
  "alt": "Pink heart-shaped dish holding small chocolates, truffles, and a strawberry with gold forks beside it"
 },
 "vdbox-07": {
  "w": 1080,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/913949318147051285/",
  "label": "Decorate White Chocolate Hearts",
  "alt": "Pink box of white chocolate hearts decorated with gold and pink sprinkles among red hearts"
 },
 "vdbox-08": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/865746728366599186/",
  "label": "Assemble a Bark and Heart Chocolate Box",
  "alt": "Square box of chocolate bark squares, chocolate hearts, and decorated pink chocolates with a ribbon"
 },
 "vdbox-09": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4600356740009596736/",
  "label": "Pack Cookies, Brownies and a Be Mine Cookie",
  "alt": "Pink-lined box of brownies, jam-filled heart cookies, a Be Mine cookie, and chocolate strawberries"
 },
 "vdbox-10": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/1102889396331135259/",
  "label": "Dip Pretzel Bites in Chocolate",
  "alt": "Kraft box with paper liners holding chocolate-dipped pretzels drizzled with pink chocolate"
 },
 "vdbox-11": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/266979084156201802/",
  "label": "Decorate XOXO Sugar Cookies",
  "alt": "Box of heart-shaped sugar cookies decorated with XOXO lettering and flowers on red shredded paper"
 },
 "vdbox-12": {
  "w": 736,
  "h": 709,
  "pin": "https://www.pinterest.com/pin/5559199537123825/",
  "label": "Press a Love Note into Brownies",
  "alt": "Box of brownie squares with pressed I love you message, fresh strawberries, and white chocolate chips"
 },
 "vdbox-13": {
  "w": 736,
  "h": 1096,
  "pin": "https://www.pinterest.com/pin/449867450302896627/",
  "label": "Pack Valentine Cupcakes in a Window Box",
  "alt": "White window box holding red, white, and gold decorated cupcakes with a Happy Valentine's topper"
 },
 "vdbox-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1088674909962088218/",
  "label": "Top Pink Cupcakes with Gold Hearts",
  "alt": "Pink gift box with a ribbon holding four swirled pink cupcakes topped with small gold hearts"
 },
 "vdbox-15": {
  "w": 640,
  "h": 640,
  "pin": "https://www.pinterest.com/pin/27303141487342050/",
  "label": "Mix Cupcakes, Donuts and Cookies",
  "alt": "Box of pink and burgundy cupcakes, glazed donuts, brownies, and a Hey Valentine cookie"
 },
 "vdbox-16": {
  "w": 1080,
  "h": 1172,
  "pin": "https://www.pinterest.com/pin/76279787433955304/",
  "label": "Fill a Hat Box with Cake Pops, Donuts and Cupcakes",
  "alt": "Pink round box holding cake pops, mini cupcakes, and pink glazed donuts with a ribbon"
 },
 "vdbox-17": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4598527183721841984/",
  "label": "Stripe White Chocolate Cake Bites",
  "alt": "Box of white chocolate cake balls striped with red icing and pink sprinkles in paper liners"
 },
 "vdbox-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/68750202307/",
  "label": "Pack a Grid of Mini Cake Squares",
  "alt": "Large pink box holding a grid of small layered cake squares with berries, chocolate, and cookies"
 },
 "vdbox-19": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/656751558208592047/",
  "label": "Fill a Gift Box with Macarons, Cupcakes and Cookies",
  "alt": "White box with a black-and-red ribbon holding heart macarons, mini cupcakes, and decorated cookies"
 },
 "vdbox-20": {
  "w": 1000,
  "h": 1782,
  "pin": "https://www.pinterest.com/pin/416301559332349420/",
  "label": "Pack Raspberry and Vanilla Macarons",
  "alt": "Pink box with two rows of red and cream macarons beside flowers and a card"
 },
 "vdbox-21": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/938789484863452160/",
  "label": "Box Cinnamon Rolls in Kraft",
  "alt": "Kraft bakery boxes of cinnamon rolls with icing on a rustic table"
 },
 "vdbox-22": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/758926974757863279/",
  "label": "Fill a Clear Box with Mini Fruit Tarts",
  "alt": "Clear gift box tied with a red ribbon holding assorted mini fruit and chocolate tarts"
 }
};

const PRODUCTS = {
 "vdbox-01": [
  {
   "asin": "B0C5869MNN",
   "title": "Roowest 50 Pink Small Kraft Gift Boxes with Window, 6.3 x 3.5 x 2 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08KGVRKCS",
   "title": "GHIRARDELLI Milk Chocolate Flavored Melting Wafers, 10 oz",
   "w": 437,
   "h": 500
  }
 ],
 "vdbox-02": [
  {
   "asin": "B085L1C7G2",
   "title": "WENPACK Empty Heart Shaped Gift Box, Pink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01HNJF0CI",
   "title": "BAKER DEPOT 6 Holes Heart Shaped Silicone Mold For Chocolate Cake",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-03": [
  {
   "asin": "B0B11WXXSW",
   "title": "Tcoivs 30-Pack Bakery Boxes with Window 16\" x 6.5\" x 3\", Cookie Boxes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C8H9R6M2",
   "title": "Caperci Heavy Duty Pink Cupcake Liners Standard Muffin Baking Cups 150pcs",
   "w": 391,
   "h": 500
  }
 ],
 "vdbox-04": [
  {
   "asin": "B09Z2TH2ZX",
   "title": "Zonon 30 Pcs Kraft Paper Boxes with Window 4.13 x 4.13 x 1.18 Inch (Brown)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B074H55FRR",
   "title": "365 by Whole Foods Market, Organic Cocoa Powder, Unsweetened, 8 Ounce",
   "w": 338,
   "h": 500
  }
 ],
 "vdbox-05": [
  {
   "asin": "B0G5ZX8KPT",
   "title": "Sweets Indeed Bulk Mini Heart Sprinkles for Valentine's Day, 1.15 lb",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00H3T7BCQ",
   "title": "GHIRARDELLI Dark Chocolate Flavored Melting Wafers, 10 oz",
   "w": 438,
   "h": 500
  }
 ],
 "vdbox-06": [
  {
   "asin": "B0DPW3B354",
   "title": "XINLTC 10 Pack Ceramic Appetizer & Dessert Plates, 7.5 Inch Salad Plates",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D12BMQ85",
   "title": "Labeol Clear Cellophane Bags,20Packs 12x18 Inch Gift Wrap",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-07": [
  {
   "asin": "B01LYYI8E1",
   "title": "Merckens White Coating Melting Wafers, 5 lb (80 oz)",
   "w": 500,
   "h": 481
  },
  {
   "asin": "B0G4D9DW2C",
   "title": "Valentines Sprinkles for Cake Decorating 4.6Oz in White Pink Rose Gold",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-08": [
  {
   "asin": "B0FS4JPXHJ",
   "title": "Gretel Baking Treat Box Sample Pack, 11 Sizes, Window & Dividers",
   "w": 500,
   "h": 488
  },
  {
   "asin": "B09PCX78CJ",
   "title": "Fimary Chocolate Bar Mold - Non-Stick Chocolate Molds",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-09": [
  {
   "asin": "B0C4SY2J89",
   "title": "KPOSIYA 65 PCS 8x6x2.5 Inch Cookie Boxes with Window Pink Bakery",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H6PB8PKJ",
   "title": "Assorted Pink Tissue Paper for Gift Bags 36 Sheets 20 x 20 Inches",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-10": [
  {
   "asin": "B00H3T5DDA",
   "title": "Snyder's of Hanover, Old Fashioned Pretzel Rods, 27 Oz Canister",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H2X3C6J1",
   "title": "Melting Chocolate Wafers",
   "w": 419,
   "h": 500
  }
 ],
 "vdbox-11": [
  {
   "asin": "B09KF77ZBL",
   "title": "Judee's Gluten Free Royal Icing Mix - Easy Prep Royal Icing - Cookie",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-12": [
  {
   "asin": "B003PR4CGS",
   "title": "Duncan Hines Brownie Mix, Chewy Fudge, 18.3 oz.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B092HLJLVX",
   "title": "OAMCEG 6x6x3Inch Cupcake Boxes with Window,50 Pcs Cookie Bakery Boxes,Brown",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-13": [
  {
   "asin": "B098SS1G79",
   "title": "Jucoan 50 Pack Kraft Cupcake Box with Insert and Window Hold 6 Standard Cupcake",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F9PMB9P1",
   "title": "Stainless Steel Star Piping Tips Set",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-14": [
  {
   "asin": "B000VTPFFK",
   "title": "Chefmaster Rose Pink Liqua-Gel® Food Coloring",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H1V9KT7F",
   "title": "Gold Sprinkles for Cake Decorating, Edible Pearl Rods Heart Sprinkles",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-15": [
  {
   "asin": "B0DRVGLYVN",
   "title": "qiqee Auto-pop Up Pink Cookie Box with Window 16x10.5x2.5 Inch 24Pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07QHYVMPK",
   "title": "500pcs Foil Cupcake Liners for Baking 10 Colors Standard Size 2in",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-16": [
  {
   "asin": "B0F1FNPQCK",
   "title": "100 Pcs White Lollipop Sticks,6 Inch Paper Cake Pop Sticks,Lollipop",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GQH6D9TX",
   "title": "Gift Wrap Co. Nested Gift Box 2-Piece Set Round Designer Boxes with Lids",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-17": [
  {
   "asin": "B0H98M3CD3",
   "title": "HOKKIEAM Cake Pop Mold Set,5 Shapes With Tray,100 Sticks Wrappers Ties",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DHW5D25K",
   "title": "Red Chocolate Melting Wafers, 12 Ounce Bulk Bag, Red Candy",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-18": [
  {
   "asin": "B0000VMFCU",
   "title": "Wilton Aluminum Sheet Cake Pan, Made Without PFAS, 11 x 15 in.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D7C3JKSV",
   "title": "WINKIO Cookie Boxes with Window, Small Bakery Boxes for Dessert Pastry",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-19": [
  {
   "asin": "B004BW9QQ2",
   "title": "LeilaLove Macarons, 16 french gourmet Macarons",
   "w": 410,
   "h": 500
  },
  {
   "asin": "B0FJL49DSS",
   "title": "Caperci Parchment 400pcs Mini Cupcake Liners for Baking Small Muffin Liners",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-20": [
  {
   "asin": "B0DT46SVK4",
   "title": "Luckyiren Macaron Silicone Baking Mats, 2 Pack Half Sheet Set, Gray/Beige",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07L9Q45HG",
   "title": "Blue Diamond Almonds Almond Flour, Gluten Free, Blanched, Finely Sifted, 48 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vdbox-21": [
  {
   "asin": "B0H9VRD8CT",
   "title": "Tcoivs 50-Pack Bakery Boxes with Window, 12\" x 8\" x 2.5\" Cookie Boxes, Treat Boxes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CQRSXFJZ",
   "title": "Pillsbury Hot Roll Mix, 16 oz - Palatize Pack of 2",
   "w": 800,
   "h": 800
  }
 ],
 "vdbox-22": [
  {
   "asin": "B0BJ2B2R94",
   "title": "DATANYA 24Packs Mini Tart Pans 3 Inch with Removable Botttom",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GXVFBWKB",
   "title": "Smart Chef Pastry Cream Mix Vanilla 5 Pack",
   "w": 500,
   "h": 389
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Pack Chocolate Strawberries and Truffles",
  "paras": [
   "<p>Chocolate strawberries and truffles are the classic duo.</p>",
   "<p>An open pink gift box has chocolate-dipped strawberries and small truffles tied with ribbon here.</p>",
   "<p>Dry the strawberries before dipping and chill in the box.</p>"
  ],
  "key": "vdbox-01"
 },
 {
  "n": 2,
  "title": "Fill a Heart Box with Berries and Chocolate",
  "paras": [
   "<p><strong>A heart box makes any filling look special.</strong></p>",
   "<p>A pink heart-shaped box has chocolate hearts, blueberries, raspberries and gold-dusted pieces here.</p>",
   "<p>Line the box and fill in small groups.</p>"
  ],
  "key": "vdbox-02"
 },
 {
  "n": 3,
  "title": "Line a Window Box with Strawberries and Pretzels",
  "paras": [
   "<p>A window box shows off the rows.</p>",
   "<p>A long white bakery box has rows of chocolate-dipped strawberries and pretzels here.</p>",
   "<p>Set them on parchment in neat rows.</p>"
  ],
  "key": "vdbox-03"
 },
 {
  "n": 4,
  "title": "Dust Dark Chocolate Truffles in a Kraft Box",
  "paras": [
   "<p>Dark truffles in kraft look rustic and rich.</p>",
   "<p>A kraft box holds cocoa-dusted chocolate truffles tied with a red velvet ribbon here. Place each truffle in a paper liner.</p>"
  ],
  "key": "vdbox-04"
 },
 {
  "n": 5,
  "title": "Top Cake Truffles with Heart Sprinkles",
  "paras": [
   "<p>Cake truffles are a make-ahead treat.</p>",
   "<p>Chocolate-dipped cake truffles are topped with pink and white heart sprinkles in kraft here. Add sprinkles right after dipping.</p>"
  ],
  "key": "vdbox-05"
 },
 {
  "n": 6,
  "title": "Serve Petite Chocolates in a Heart Dish",
  "paras": [
   "<p><strong>A heart dish makes the gift reusable.</strong></p>",
   "<p>A pink heart-shaped dish holds small chocolates, truffles and a strawberry here.</p>",
   "<p>Use a ceramic dish and wrap it in cellophane.</p>"
  ],
  "key": "vdbox-06"
 },
 {
  "n": 7,
  "title": "Decorate White Chocolate Hearts",
  "paras": [
   "<p>White chocolate hearts are a sweet gift.</p>",
   "<p>A pink box holds white chocolate hearts decorated with gold and pink sprinkles here.</p>",
   "<p>Pour into molds and sprinkle before they set.</p>"
  ],
  "key": "vdbox-07"
 },
 {
  "n": 8,
  "title": "Assemble a Bark and Heart Chocolate Box",
  "paras": [
   "<p>An assortment gives variety.</p>",
   "<p>A square box has chocolate bark squares, chocolate hearts and decorated pink chocolates here.</p>",
   "<p>Cut the bark in squares to fit the box.</p>"
  ],
  "key": "vdbox-08"
 },
 {
  "n": 9,
  "title": "Pack Cookies, Brownies and a Be Mine Cookie",
  "paras": [
   "<p>A cookie box is a classic gift.</p>",
   "<p>A pink-lined box has brownies, jam-filled heart cookies, a Be Mine cookie and chocolates here.</p>",
   "<p>Wrap each item and use dividers.</p>"
  ],
  "key": "vdbox-09"
 },
 {
  "n": 10,
  "title": "Dip Pretzel Bites in Chocolate",
  "paras": [
   "<p>Pretzel bites are salty and sweet. A kraft box with paper liners holds chocolate-dipped pretzels drizzled with pink here.</p>",
   "<p><strong>Quick tip:</strong> Dip, drizzle and let set before packing.</p>"
  ],
  "key": "vdbox-10"
 },
 {
  "n": 11,
  "title": "Decorate XOXO Sugar Cookies",
  "paras": [
   "<p>Lettered cookies are personal gifts.</p>",
   "<p>A box of heart-shaped sugar cookies is decorated with XOXO lettering and flowers here.</p>",
   "<p>Outline in icing and let it dry overnight.</p>"
  ],
  "key": "vdbox-11"
 },
 {
  "n": 12,
  "title": "Press a Love Note into Brownies",
  "paras": [
   "<p><strong>A message in a brownie is a surprise.</strong></p>",
   "<p>A box of brownie squares has a pressed I love you message, fresh strawberries and chocolate here.</p>",
   "<p>Press letters with a stamp or cookie cutter.</p>"
  ],
  "key": "vdbox-12"
 },
 {
  "n": 13,
  "title": "Pack Valentine Cupcakes in a Window Box",
  "paras": [
   "<p>A window box keeps cupcakes safe.</p>",
   "<p>A white window box holds red, white and gold decorated cupcakes with a Happy Valentine's topper here.</p>",
   "<p>Use a box insert so cupcakes stand upright.</p>"
  ],
  "key": "vdbox-13"
 },
 {
  "n": 14,
  "title": "Top Pink Cupcakes with Gold Hearts",
  "paras": [
   "<p>Cupcakes in a box feel like a bakery gift.</p>",
   "<p>A pink gift box has four swirled pink cupcakes topped with small gold hearts here. Pipe the swirl and add a heart topper.</p>"
  ],
  "key": "vdbox-14"
 },
 {
  "n": 15,
  "title": "Mix Cupcakes, Donuts and Cookies",
  "paras": [
   "<p>A mixed box covers every craving.</p>",
   "<p>A box holds pink and burgundy cupcakes, glazed donuts, brownies and a Hey Valentine cookie here. Use dividers to keep flavors apart.</p>"
  ],
  "key": "vdbox-15"
 },
 {
  "n": 16,
  "title": "Fill a Hat Box with Cake Pops, Donuts and Cupcakes",
  "paras": [
   "<p><strong>A hat box gives the gift a presentation.</strong></p>",
   "<p>A pink round box holds cake pops, mini cupcakes and pink glazed donuts with a ribbon here.</p>",
   "<p>Use a wide box and add tissue for cushion.</p>"
  ],
  "key": "vdbox-16"
 },
 {
  "n": 17,
  "title": "Stripe White Chocolate Cake Bites",
  "paras": [
   "<p>Striped cake bites look dressed up.</p>",
   "<p>A box of white chocolate cake balls has red icing stripes and pink sprinkles in paper cups here.</p>",
   "<p>Drizzle the icing with a fork and let it set.</p>"
  ],
  "key": "vdbox-17"
 },
 {
  "n": 18,
  "title": "Pack a Grid of Mini Cake Squares",
  "paras": [
   "<p>A grid of squares looks like a pastry shop.</p>",
   "<p>A large pink box holds a grid of small layered cake squares with berries and chocolate here.</p>",
   "<p>Cut cake squares evenly after chilling.</p>"
  ],
  "key": "vdbox-18"
 },
 {
  "n": 19,
  "title": "Fill a Gift Box with Macarons, Cupcakes and Cookies",
  "paras": [
   "<p>A white box makes a luxe gift.</p>",
   "<p>A white box with a black-and-red ribbon holds heart macarons, mini cupcakes and cookies here.</p>",
   "<p>Place delicate macarons in a separate row.</p>"
  ],
  "key": "vdbox-19"
 },
 {
  "n": 20,
  "title": "Pack Raspberry and Vanilla Macarons",
  "paras": [
   "<p>A macaron box is elegant. A pink box has two rows of red and cream macarons beside flowers and a card here.</p>",
   "<p><strong>Quick tip:</strong> Use a macaron insert so they don't touch.</p>"
  ],
  "key": "vdbox-20"
 },
 {
  "n": 21,
  "title": "Box Cinnamon Rolls in Kraft",
  "paras": [
   "<p>Cinnamon rolls make a warm gift.</p>",
   "<p>Kraft bakery boxes of cinnamon rolls with icing sit on a rustic table here.</p>",
   "<p>Ice them just before gifting.</p>"
  ],
  "key": "vdbox-21"
 },
 {
  "n": 22,
  "title": "Fill a Clear Box with Mini Fruit Tarts",
  "paras": [
   "<p><strong>Clear boxes show off tarts.</strong></p>",
   "<p>A clear gift box tied with a red ribbon holds assorted mini fruit and chocolate tarts here.</p>",
   "<p>Line the box with paper and keep it chilled.</p>"
  ],
  "key": "vdbox-22"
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
<p>A dessert box turns a handful of sweets into a gift.</p>
<p>Choose a box, line it, fill it with two or three treats and tie it with ribbon.</p>
<p>These 22 ideas cover chocolates, cookies, cupcakes, cakes and pastries, with the packing tips that keep each box neat.</p>
${photo("hero")}

<h2>Five Rules for a Dessert Box That Looks Professional</h2>
<p><strong>Line the box.</strong> Parchment or paper liners keep it clean.</p>
<p><strong>Pack tightly.</strong> Treats shouldn't slide.</p>
<p><strong>Choose two or three items.</strong> Variety of texture looks best.</p>
<p><strong>Add a ribbon and tag.</strong> It's what makes it a gift.</p>
<p><strong>Keep it cool.</strong> Chocolate and cream need a cool place.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Dessert Box Mistakes (and Fixes)</h2>
<p><strong>Mixing wet and dry.</strong> Separate frosted items from crisp ones.</p>
<p><strong>Choosing a box too big.</strong> Match the box to the amount.</p>
<p><strong>Skipping liners.</strong> Add cupcake papers or parchment.</p>
<p><strong>Stacking soft items.</strong> Use dividers.</p>
<p>Pick one box, two or three treats and a ribbon. Neat packing is what makes homemade feel like a gift.</p>
`;

module.exports = { body };
