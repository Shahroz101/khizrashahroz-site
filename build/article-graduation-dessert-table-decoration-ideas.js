// Body content for "25 Graduation Dessert Table Decoration Ideas for a Sweet Display". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-dessert-table-decoration-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-dessert-table-decoration-ideas-products";

const PHOTOS = {
 "gdt-01": {
  "w": 735,
  "h": 490,
  "pin": "https://www.pinterest.com/pin/175851560447286981/",
  "label": "Label a Black and Gold Spread",
  "alt": "Black table with a cake, cupcakes, cookies, candy, and chocolate treats with small labels and gold balloons"
 },
 "hero": {
  "w": 735,
  "h": 490,
  "pin": "https://www.pinterest.com/pin/175851560447286981/",
  "label": "Label a Black and Gold Spread",
  "alt": "Black table with a cake, cupcakes, cookies, candy, and chocolate treats with small labels and gold balloons"
 },
 "gdt-02": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4601834479136502336/",
  "label": "Hang a Class Banner Over Gold Stands",
  "alt": "White drapes with a Class of 2026 banner above a table of cupcakes, cake, cookies, and gold stands"
 },
 "gdt-03": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/66568900739761101/",
  "label": "Line Up Candy Jars in Black, Gold and White",
  "alt": "Long table with jars of black, gold, and white candy, cookies decorated with caps, and a scroll"
 },
 "gdt-04": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/351912467450117/",
  "label": "Place the Cake Under a Balloon Arch",
  "alt": "Black table with a cake, cupcakes with caps, and scrolls under a black, pearl, and cream balloon arch"
 },
 "gdt-05": {
  "w": 1206,
  "h": 1728,
  "pin": "https://www.pinterest.com/pin/174796029285272462/",
  "label": "Tag Candy Jars with Chalkboard Labels",
  "alt": "Glass candy jars with chalkboard tags on a black table runner with gold confetti and a Grad banner"
 },
 "gdt-06": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4593671716098166336/",
  "label": "Arrange a Chocolate Truffle Display",
  "alt": "Table of chocolate truffles, white flowers, glass jars, and a Class of 2024 sign with fairy lights"
 },
 "gdt-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/594193744627735310/",
  "label": "Mix Black Cylinders, Lanterns and Candles",
  "alt": "White cylinders with a black cake, caps, mini cupcakes, lanterns, and candles in front of a gold curtain"
 },
 "gdt-08": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/497436721368435382/",
  "label": "Hang a Cap Garland Over a Chalkboard Sign",
  "alt": "Chalkboard sign A Sweet Ending and a New Beginning with a cap garland above cupcake stands and a photo"
 },
 "gdt-09": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1127448088007278368/",
  "label": "Stack Cupcakes on Gold Tiered Stands",
  "alt": "Gold tiered stands holding cupcakes topped with grad caps, strawberries, and macarons on a navy runner"
 },
 "gdt-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/748653138102839649/",
  "label": "Display a Photo Cupcake Tower in a Crate",
  "alt": "Wooden crate with photos behind a round cupcake tower with graduate photos and a Congrats Grad garland"
 },
 "gdt-11": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/389350330309890844/",
  "label": "Top Cupcakes with Caps on White Stands",
  "alt": "White cake stands with cupcakes topped with black caps and a Congrats Grad sign on a white table"
 },
 "gdt-12": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/794533559297109425/",
  "label": "Stack a Cupcake Tower with a Cap Topper",
  "alt": "Tiered tower of black and gold cupcakes topped with a black 2025 cap"
 },
 "gdt-13": {
  "w": 1080,
  "h": 1388,
  "pin": "https://www.pinterest.com/pin/960111214320367119/",
  "label": "Serve Tarts and Mini Cheesecakes on a Tier",
  "alt": "Black tiered stand with fruit tarts, mini cheesecakes, and a grad cap on top at an outdoor party"
 },
 "gdt-14": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/349099408638152420/",
  "label": "Style a Pink Dessert Table",
  "alt": "Pink and white dessert table with a pink cake, cookies, cupcakes, and a pink and gold balloon arch"
 },
 "gdt-15": {
  "w": 1080,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/18929260940065220/",
  "label": "Display Cookies Under a Smart Cookie Sign",
  "alt": "Framed sign reading She's One Smart Cookie with trays of cookies on a white dresser"
 },
 "gdt-16": {
  "w": 720,
  "h": 960,
  "pin": "https://www.pinterest.com/pin/279786195595188036/",
  "label": "Set a Grazing Table Under a Sweet Ending Sign",
  "alt": "Long table with cookies, candy, and fruit with a framed sign reading A Sweet Ending to a New Beginning"
 },
 "gdt-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4611123168254091456/",
  "label": "Build a Rustic Dessert Table with Wood Slices",
  "alt": "Rustic table with cookies and lemon bars on tiered stands over wood slices and burlap, with signs"
 },
 "gdt-18": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/412572015893330531/",
  "label": "Tie a Sweet Success Banner to a Candy Shelf",
  "alt": "White shelf with a Sweet Success banner and jars of gummies, candy, and marshmallows"
 },
 "gdt-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4611123202613829824/",
  "label": "Turn a Sideboard into a Dessert Table",
  "alt": "Dining room table with brownies, strawberries, cupcakes, a framed sign, and flowers"
 },
 "gdt-20": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/384424518216182744/",
  "label": "Serve Cookies, Fruit and Pretzels on a Platter",
  "alt": "Large platter of cookies, fruit, pretzels, and cupcakes on a wood table outdoors"
 },
 "gdt-21": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/426786502208838248/",
  "label": "Spell the Year in Tall Letters Behind the Sweets",
  "alt": "Light blue table with candy jars, desserts, navy and gold balloons, and tall year letters"
 },
 "gdt-22": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4714774605645643/",
  "label": "Dress a Small Console Display",
  "alt": "Black console with cupcakes, a Congrats Grad sign, balloons in blue and yellow, and trays"
 },
 "gdt-23": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4598879030844112448/",
  "label": "Roll Out a Wagon Dessert Cart",
  "alt": "Wooden wagon with a cake and treats, a banner The Tassel Was Worth the Hassle, and white flowers"
 },
 "gdt-24": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/297026537938081883/",
  "label": "Lean a Pallet Sign Above Greenery and Treats",
  "alt": "Wooden pallet with greenery and a white Sweets sign above stands of treats"
 },
 "gdt-25": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/80924124550268210/",
  "label": "Drape a Navy Velvet Backdrop Behind a Gold Cake",
  "alt": "Navy velvet backdrop with a clear sign A Sweet Ending to a New Beginning, a gold cake, and treats"
 }
};

const PRODUCTS = {
 "gdt-01": [
  {
   "asin": "B0DSZQF18Q",
   "title": "Artoid Mode Black Gold Gauze Table Runner 120 Inch 10FT",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FP4YS79D",
   "title": "LIQWEI 50Pcs Place Cards, Table Name Cards with Gold Foil",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-02": [
  {
   "asin": "B0FWQ7436K",
   "title": "2026 Graduation Party Decorations - Class of 2026 Banner - Congrats Grad Decor",
   "w": 500,
   "h": 250
  },
  {
   "asin": "B0B1ZWVJWK",
   "title": "20ftx10ft White Backdrop Curtains for Weddings Parties",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-03": [
  {
   "asin": "B0BTYGJDFK",
   "title": "Aoriher 4 Pcs Crystal Glass Candy Jar Set with Lids Home Decorative",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B096SZ1LQ3",
   "title": "Naturejam Graduation Tuxedo Themed Gumballs Gold and Black 2",
   "w": 406,
   "h": 500
  }
 ],
 "gdt-04": [
  {
   "asin": "B0G24X4RNQ",
   "title": "155pcs Black and White Balloon Arch Kit with Black and White Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C9YL5616",
   "title": "ibasenice 25Pcs Graduation Scroll Certificate Mini Diploma Models",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-05": [
  {
   "asin": "B0CR41WG1M",
   "title": "Mini Wooden Chalkboard Signs - 12 Pack Small Hanging Blackboard",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B2RM6PZ5",
   "title": "Manyshofu Black Satin Table Runner 12x108 - 4 Pieces",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-06": [
  {
   "asin": "B08XWVFTKS",
   "title": "Lindt Gourmet Truffles Assorted Chocolate Candy Gift Box, 14.7 oz.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B086XC9VJ4",
   "title": "Caperci Standard Cupcake Liners Gold Foil Muffin Baking Cups 150-Pack",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-07": [
  {
   "asin": "B0CSP2QJ5F",
   "title": "2 Pcs Black Decorative Metal Lanterns Farmhouse Lantern Decor with Candles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D73DGL9V",
   "title": "14\" Lanterns Decorative Indoor, Black Lantern Decor with Timer Flameless Candle",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-08": [
  {
   "asin": "B0BG8GLNB3",
   "title": "TEAKMAMA A Frame Chalkboard Signs 40\"x20\", Extra Large Chalk Board, Grey",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GG1RHHLD",
   "title": "Blopee Black Graduation Garland Graduation Party Decorations Class",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-09": [
  {
   "asin": "B0GS1WL12F",
   "title": "QTLCOHD 2 Pcs 4 Tier Stainless Steel Cupcake Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F195XZ9X",
   "title": "Graduation Hat Cap Cupcake Toppers",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-10": [
  {
   "asin": "B0H85B63T6",
   "title": "Vorvynna Decorative Wooden Crates for Display, 6 Pack Nesting Wood Basket",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DRZ74WK1",
   "title": "Bleu Reign Custom Face Cupcake Toppers",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-11": [
  {
   "asin": "B07P5552PJ",
   "title": "Sumerflos 3 Tier Porcelain Cupcake Stand, Tiered Serving Cake Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B092ZM4L17",
   "title": "30 PCS Graduation Cupcake Toppers 2026 Diploma Grad Cap Cake Toppers",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-12": [
  {
   "asin": "B0149BLJ1E",
   "title": "Jusalpha Large 4 Tier Acrylic Cupcake Stand,Round Cake Stand for Party",
   "w": 421,
   "h": 500
  },
  {
   "asin": "B07Y7T2ZYZ",
   "title": "GRADWYSE Black Glitter Graduation Cap Topper with Flowers, Graduation Cap Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-13": [
  {
   "asin": "B0GR9D88HK",
   "title": "Cake Stand for Cupcake Dessert Display - 6 Tiered Corner Tray Cupcake Tower",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GV7S2DRK",
   "title": "YIXAXKAO DIY Graduation Cap Decorations Kit Graduation Cap Topper",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-14": [
  {
   "asin": "B0CNR323NL",
   "title": "5 Pcs Cupcake Stand Set - Pink Plastic Dessert Table Display Set",
   "w": 500,
   "h": 445
  },
  {
   "asin": "B0CGQZ87LZ",
   "title": "Blocesa Rose Gold Balloon Garland Arch Kit, Pink Gold, Latex, Party Decor.",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-15": [
  {
   "asin": "B0GKP3QK6P",
   "title": "Life is Short Eat The Cookie Neon Sign Dimmable Cookie Shop Bakery",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C8GRSZQG",
   "title": "6 Pack Clear Plastic Serving Trays for Party",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-16": [
  {
   "asin": "B0GCZB6637",
   "title": "Graduation Tabletop Sign, A Sweet Ending To A New Beginning Sign",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09NQGXJ5C",
   "title": "Amazon Basics Parchment Paper, 90 Sq Ft Roll, Packaging May Vary",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-17": [
  {
   "asin": "B08NW9TYPR",
   "title": "Vintiquewise 18 Inch Barky Wood Slice Rustic Serving Tray and Table Charger",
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
 "gdt-18": [
  {
   "asin": "B0C1YP2GB6",
   "title": "A Sweet Ending to a New Beginning Banner",
   "w": 500,
   "h": 240
  },
  {
   "asin": "B09CS12C7B",
   "title": "Glass Cookie Jars for Kitchen Counter (3 Pack) 75oz Food Storage",
   "w": 500,
   "h": 438
  }
 ],
 "gdt-19": [
  {
   "asin": "B0BGMN6BGG",
   "title": "Better Office Products Framed Tabletop Chalkboard Sign, 9.5\" x 14\", Rustic Wood Frame",
   "w": 389,
   "h": 500
  },
  {
   "asin": "B0FDK47LFW",
   "title": "xydstay 8.5x11 Acrylic Sign Holder,T-Shape Double-Sided Menu Stand,2 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-20": [
  {
   "asin": "B0B1W2SF1M",
   "title": "Large Solid Acacia Wood Serving Trays (17 x 6.5 inches) Rectangular",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09T4PLCKX",
   "title": "Amazon Fresh Brand, Small Fruit Tray, 26 Oz",
   "w": 500,
   "h": 499
  }
 ],
 "gdt-21": [
  {
   "asin": "B08TT8WNS5",
   "title": "Oasis Supply 24\" Free Standing EPS Foam Letter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FGJ441Z1",
   "title": "Zesliwy Navy Blue White Gold Balloons Set, 50pcs 12 In, Latex, Party Decor",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-22": [
  {
   "asin": "B09NL1RH4D",
   "title": "HOOBRO Narrow Console Table, 29.5\" Small Entryway Table, Thin Sofa Side Display Table",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F1MJKSXD",
   "title": "Congrats Grad Banner Gold Glitter Pre-Strung 8ft No DIY Class of 2026",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-23": [
  {
   "asin": "B08KW95V84",
   "title": "VINGLI 24\" Decorative Wooden Wheel (Set of 2)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B092TX5W4W",
   "title": "Watbick Wood Wagon Planter, Rustic Wooden",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-24": [
  {
   "asin": "B06XFCSNG9",
   "title": "Reclaimed Wood Pallet Sign Blank -DIY Art - Made in the USA (12x18)",
   "w": 400,
   "h": 500
  },
  {
   "asin": "B07PHFVRM2",
   "title": "DearHouse Faux Eucalyptus Garland Plant",
   "w": 500,
   "h": 500
  }
 ],
 "gdt-25": [
  {
   "asin": "B083TDMKFN",
   "title": "AK TRADING CO. 10 feet x 10 feet Lush Velvet Backdrop Drapes Curtains",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F1Z5YJJ2",
   "title": "Graduation A Sweet Ending To A New Beginning Sign",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Label a Black and Gold Spread",
  "paras": [
   "<p>A spread with labels looks professional and it helps guests with allergies.</p>",
   "<p>A black table holds a cake, cupcakes, cookies, candy and chocolate treats, each with small labels, with gold balloons above.</p>",
   "<p>Print labels on cardstock and fold them into tents. Group sweets by type and keep the cake at the center.</p>"
  ],
  "key": "gdt-01"
 },
 {
  "n": 2,
  "title": "Hang a Class Banner Over Gold Stands",
  "paras": [
   "<p><strong>A banner over the table tells guests what they're celebrating without a word.</strong></p>",
   "<p>White drapes carry a Class of 2026 banner above a table of cupcakes, cake, cookies and gold stands.</p>",
   "<p>Hang the banner about 18 inches above the tallest stand. Use a steamer on the drapes so they fall in clean lines.</p>"
  ],
  "key": "gdt-02"
 },
 {
  "n": 3,
  "title": "Line Up Candy Jars in Black, Gold and White",
  "paras": [
   "<p>Candy jars are a dessert table's cheapest way to fill space and they hold up all day.</p>",
   "<p>A long table shows jars of black, gold and white candy, cookies decorated with caps and a scroll.</p>",
   "<p>Buy jars in three heights and fill them with one candy each. Put a scoop in each jar so guests don't use their hands.</p>"
  ],
  "key": "gdt-03"
 },
 {
  "n": 4,
  "title": "Place the Cake Under a Balloon Arch",
  "paras": [
   "<p>When the cake is the star, the arch makes sure everyone looks at it.</p>",
   "<p>A black table shows a cake, cupcakes with caps and scrolls under a black, pearl and cream balloon arch. Keep the arch at least a foot behind the cake. Set the scrolls near the cupcakes as a diploma detail.</p>"
  ],
  "key": "gdt-04"
 },
 {
  "n": 5,
  "title": "Tag Candy Jars with Chalkboard Labels",
  "paras": [
   "<p>Chalkboard tags make each jar readable and look handmade.</p>",
   "<p>Glass jars with chalkboard tags stand on a black runner with gold confetti and a Grad banner. Use a chalk marker, not chalk, so the writing doesn't smear. Write flavor names and the year. Keep a tray of extra tags on hand in case guests ask for a flavor that isn't listed, and write the year on a few for the photos.</p>"
  ],
  "key": "gdt-05"
 },
 {
  "n": 6,
  "title": "Arrange a Chocolate Truffle Display",
  "paras": [
   "<p><strong>Truffles are rich, so you don't need many, and they look good in a small setup.</strong></p>",
   "<p>A table holds chocolate truffles, white flowers, glass jars and a Class of 2024 sign with fairy lights.</p>",
   "<p>Put them in paper cups on a tiered tray, and keep the tray out of the sun. Plan on two truffles per guest.</p>"
  ],
  "key": "gdt-06"
 },
 {
  "n": 7,
  "title": "Mix Black Cylinders, Lanterns and Candles",
  "paras": [
   "<p>Cylinders add height and give you a way to build a skyline.</p>",
   "<p>White cylinders hold a black cake, caps, mini cupcakes, lanterns and candles in front of a gold curtain.</p>",
   "<p>Use cylinders in three different heights, and keep the cake on the tallest. Battery candles avoid fire risk near the curtain. Make sure each cylinder is sturdy enough for the cake's weight, and test the candles before guests arrive.</p>"
  ],
  "key": "gdt-07"
 },
 {
  "n": 8,
  "title": "Hang a Cap Garland Over a Chalkboard Sign",
  "paras": [
   "<p>A chalkboard sign with a pun is the right amount of personality for a sweets table.</p>",
   "<p>A chalkboard reads A Sweet Ending and a New Beginning with a cap garland above cupcake stands and a photo.</p>",
   "<p>Write the sign in two sizes of text, and lean it against the wall. Hang the garland in a shallow curve.</p>"
  ],
  "key": "gdt-08"
 },
 {
  "n": 9,
  "title": "Stack Cupcakes on Gold Tiered Stands",
  "paras": [
   "<p>Tiered stands save space and make the food look abundant.</p>",
   "<p>Gold tiered stands hold cupcakes topped with grad caps, strawberries and macarons on a navy runner.</p>",
   "<p>Put heavier items on the bottom tier. Fill the top tier with small items like macarons. Swap a few macarons for mini tarts if you want a bit more color.</p>"
  ],
  "key": "gdt-09"
 },
 {
  "n": 10,
  "title": "Display a Photo Cupcake Tower in a Crate",
  "paras": [
   "<p>A crate gives the tower a rustic frame and hides any awkward wobble. A wooden crate of photos stands behind a round cupcake tower with graduate pictures and a Congrats Grad garland.</p>",
   "<p><strong>Quick tip:</strong> Use toothpicks to attach the photos to the cupcakes. Keep the crate behind the tower. Change the photos between rounds, and switch to cupcakes that match the school colors so the tower looks coordinated.</p>"
  ],
  "key": "gdt-10"
 },
 {
  "n": 11,
  "title": "Top Cupcakes with Caps on White Stands",
  "paras": [
   "<p>White stands keep the focus on the cupcakes and match any color of frosting.</p>",
   "<p>White cake stands hold cupcakes topped with black caps and a Congrats Grad sign on a white table.</p>",
   "<p>Cut caps from cardstock and glue them to toothpicks. Make 24 to 36 so the stands look full. If guests will be outside, cover the stands with a dome or a light cloth for the first hour to keep insects away, and remove it when people begin serving themselves.</p>"
  ],
  "key": "gdt-11"
 },
 {
  "n": 12,
  "title": "Stack a Cupcake Tower with a Cap Topper",
  "paras": [
   "<p><strong>A tower with a topper turns cupcakes into a cake alternative.</strong></p>",
   "<p>A tiered tower of black and gold cupcakes carries a black 2025 grad cap topper.</p>",
   "<p>Make the bottom tier 12 cupcakes, the middle 8 and the top 4. Frost in alternating colors. Use a cake board or cardboard tower to support the weight, and don't stack more than three levels, because frosting will slide and the top tier can lean forward in heat.</p>"
  ],
  "key": "gdt-12"
 },
 {
  "n": 13,
  "title": "Serve Tarts and Mini Cheesecakes on a Tier",
  "paras": [
   "<p>Tarts give a grown-up feel and they suit an outdoor party.</p>",
   "<p>A black tiered stand holds fruit tarts and mini cheesecakes with a grad cap on top.</p>",
   "<p>Bake or buy them ahead and keep them chilled until serving. Limit the table time to one hour. Check for nut content and write it on a small sign, since fruit tarts often use almond crusts and guests will ask about the ingredients.</p>"
  ],
  "key": "gdt-13"
 },
 {
  "n": 14,
  "title": "Style a Pink Dessert Table",
  "paras": [
   "<p>Pink is a fun choice for a graduate who likes color.</p>",
   "<p>A pink and white table holds a pink cake, cookies and cupcakes with a pink and gold balloon arch. Use three shades of pink, and add gold accents. Keep the cake centered. Pastel frosting tends to fade in sunlight, so keep the table away from a window and add a few white flowers to brighten the display.</p>"
  ],
  "key": "gdt-14"
 },
 {
  "n": 15,
  "title": "Display Cookies Under a Smart Cookie Sign",
  "paras": [
   "<p>A cookie table is easy, and a pun sign gives it personality.</p>",
   "<p>A framed sign reading She's One Smart Cookie sits above trays of cookies on a white dresser. Use a dresser or console as your table. Offer at least three flavors, and label each. Write each flavor on a small card so guests know what they're taking before they reach for it.</p>"
  ],
  "key": "gdt-15"
 },
 {
  "n": 16,
  "title": "Set a Grazing Table Under a Sweet Ending Sign",
  "paras": [
   "<p><strong>A grazing table adds variety with cookies, candy and fruit.</strong></p>",
   "<p>A long table holds cookies, candy and fruit with a framed sign reading A Sweet Ending to a New Beginning.</p>",
   "<p>Mix sweet and fresh items, and group them by color. Include small tongs and plates. A bowl of pretzels or nuts adds a salty note that balances the sweets, and it also helps when a few guests don't want a big dessert, so keep small plates and napkins handy.</p>"
  ],
  "key": "gdt-16"
 },
 {
  "n": 17,
  "title": "Build a Rustic Dessert Table with Wood Slices",
  "paras": [
   "<p>Wood slices raise items on a dessert table and add warmth.</p>",
   "<p>A rustic table shows cookies and lemon bars on tiered stands over wood slices and burlap, with signs.</p>",
   "<p>Use slices of different widths, and cover the table with burlap. Add one sign for each dessert. Tea towels or burlap under the trays will also catch crumbs, so you'll have less cleanup at the end.</p>"
  ],
  "key": "gdt-17"
 },
 {
  "n": 18,
  "title": "Tie a Sweet Success Banner to a Candy Shelf",
  "paras": [
   "<p>A shelf can be a dessert table if you're short on space.</p>",
   "<p>A white shelf holds a Sweet Success banner and jars of gummies, candy and marshmallows.</p>",
   "<p>Line the jars by height and put the banner across the top. It's useful in a small apartment. Shelves make a good substitute for a table at small gatherings, and you can stash backup jars underneath in case the display runs low.</p>"
  ],
  "key": "gdt-18"
 },
 {
  "n": 19,
  "title": "Turn a Sideboard into a Dessert Table",
  "paras": [
   "<p>A dining room sideboard makes a tidy dessert bar, and it's already set up.</p>",
   "<p>A dining room table holds brownies, strawberries, cupcakes, a framed sign and flowers.</p>",
   "<p>Use trays and stands to bring items up to different heights. Add a small vase of flowers. Lay a runner down the center first to protect the wood, then add trays at different heights along it.</p>"
  ],
  "key": "gdt-19"
 },
 {
  "n": 20,
  "title": "Serve Cookies, Fruit and Pretzels on a Platter",
  "paras": [
   "<p>A big platter is the easiest way to serve dessert to a crowd. A large platter of cookies, fruit, pretzels and cupcakes sits on a wood table outdoors.</p>",
   "<p><strong>Quick tip:</strong> Choose a platter 18 inches wide and fill it in sections. Keep it shaded. A second platter in the kitchen will let you refill quickly, and you can swap in fresh fruit as the cookies run low.</p>"
  ],
  "key": "gdt-20"
 },
 {
  "n": 21,
  "title": "Spell the Year in Tall Letters Behind the Sweets",
  "paras": [
   "<p>Tall letters anchor a table and tie it to the year.</p>",
   "<p>A light blue table holds candy jars, desserts, navy and gold balloons and tall year letters.</p>",
   "<p>Buy cardboard letters about 30 inches tall and paint them. Use them on a back shelf. Tape or weight the letters so they don't tip when someone bumps the table, and keep them at the back so the desserts stay in front.</p>"
  ],
  "key": "gdt-21"
 },
 {
  "n": 22,
  "title": "Dress a Small Console Display",
  "paras": [
   "<p><strong>A console is right when you don't have room for a long table.</strong></p>",
   "<p>A black console holds cupcakes, a Congrats Grad sign, blue and yellow balloons and trays.</p>",
   "<p>Use trays to keep things tidy. Set the sign at the back and the cupcakes in front. Tuck extra napkins and small plates in the bottom shelf to keep the top clear.</p>"
  ],
  "key": "gdt-22"
 },
 {
  "n": 23,
  "title": "Roll Out a Wagon Dessert Cart",
  "paras": [
   "<p>A wagon is cute and lets you move the dessert table around.</p>",
   "<p>A wooden wagon carries a cake and treats, a banner reading The Tassel Was Worth the Hassle and white flowers.</p>",
   "<p>Line the wagon with a cloth, and fasten the banner to the handle. Roll it out at serving time. Place it in the shade so the frosting doesn't melt, and keep a cooler under the wagon for anything that needs to stay cold.</p>"
  ],
  "key": "gdt-23"
 },
 {
  "n": 24,
  "title": "Lean a Pallet Sign Above Greenery and Treats",
  "paras": [
   "<p>A pallet sign gives a rustic look to a dessert display.</p>",
   "<p>A wooden pallet with greenery and a white Sweets sign stands above stands of treats. Attach the sign to the pallet with wire. Keep the greenery away from the food. Wire the sign to the pallet in at least two places, and check that it hangs level before you add the desserts.</p>"
  ],
  "key": "gdt-24"
 },
 {
  "n": 25,
  "title": "Drape a Navy Velvet Backdrop Behind a Gold Cake",
  "paras": [
   "<p>Velvet backdrops make gold items glow.</p>",
   "<p>A navy velvet backdrop holds a clear sign reading A Sweet Ending to a New Beginning, a gold cake and treats. Use a velvet panel or curtain, and hang it on a stand. Add a single spotlight for drama. Steam the velvet beforehand to get rid of creases, and test the spotlight angle so it lights the cake without washing out the sign behind it.</p>"
  ],
  "key": "gdt-25"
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
<p>A dessert table is the one place at a graduation party where you can combine decor and food without anyone noticing which is which.</p>
<p>Its success depends on a few things that have nothing to do with theme: height variation, food safety and an honest headcount.</p>
<p>I've put the numbers in the notes below, along with twenty-five setups you can copy.</p>
${photo("hero")}

<h2>How Much Dessert You Actually Need</h2>
<p>Plan on three to four sweets per person if it's the main dessert, and two if there's also a cake. For forty guests, that means about 100 pieces: perhaps 36 cupcakes, 36 cookies and a tray of bars.</p>
<p>Don't leave food out longer than two hours in warm weather. Keep reserves in the fridge, and top off the table rather than loading it all at once.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>What to Make Ahead and What to Buy</h2>
<p>Bake cookies and bars two days ahead and store them in airtight tins. Frost cupcakes the morning of the party. Buy anything with fragile decoration, like macarons or fruit tarts, from a bakery.</p>
<p>Print the labels in advance, and write out which items contain nuts. It's a small courtesy that saves a lot of awkward questions, and it takes five minutes.</p>
<p>Keep the cake itself cold until the last hour, then bring it to the table right before you cut it. A warm cake with soft frosting is the quickest way to ruin a photo.</p>
`;

module.exports = { body };
