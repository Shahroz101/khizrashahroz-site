// Body content for "29 Christmas Dinner Ideas for Mains, Sides, Starters and Desserts". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "christmas-dinner-ideas";
const PRODUCT_DIR = "christmas-dinner-ideas-products";

const PHOTOS = {
 "dinner-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/267049452941015337/",
  "label": "Roast a Turkey Breast Instead of a Whole Bird",
  "alt": "Sliced honey-glazed turkey breast with rosemary sprigs and orange slices in a white baking dish"
 },
 "dinner-06": {
  "w": 736,
  "h": 977,
  "pin": "https://www.pinterest.com/pin/4607393654344508992/",
  "label": "Bake Salmon for the Guests Who Skip Meat",
  "alt": "Three lemon garlic butter salmon fillets topped with lemon slices and parsley in a baking dish"
 },
 "dinner-02": {
  "w": 900,
  "h": 1350,
  "pin": "https://www.pinterest.com/pin/28991991346592439/",
  "label": "Let a Slow Cooker Handle the Roast",
  "alt": "A dark crusted roast topped with melting garlic butter in a steaming slow cooker"
 },
 "dinner-03": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4597119814384826432/",
  "label": "Stuff Chicken Breasts for a Fancy Main",
  "alt": "A golden chicken breast cut open to show a creamy herb and cheese filling in butter sauce"
 },
 "dinner-04": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/242772236149380570/",
  "label": "Cook Herb Chicken Thighs in a Skillet",
  "alt": "Browned chicken thighs in a creamy herb sauce in a cast iron skillet with a serving spoon"
 },
 "dinner-05": {
  "w": 1008,
  "h": 1504,
  "pin": "https://www.pinterest.com/pin/1095148834425483217/",
  "label": "Simmer Chicken Breasts in a Garlic Cream Sauce",
  "alt": "Four seared chicken breasts in a creamy garlic sauce with parsley in a stainless steel skillet"
 },
 "dinner-07": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/17381148556822896/",
  "label": "Bake a Chicken Pot Pie Ahead of Time",
  "alt": "A golden chicken pot pie with a slice removed showing chicken, peas and carrots in a white dish"
 },
 "dinner-08": {
  "w": 629,
  "h": 980,
  "pin": "https://www.pinterest.com/pin/6122149489181658/",
  "label": "Layer a Meat Lasagna the Day Before",
  "alt": "A square of layered meat lasagna with browned melted cheese and parsley on a white plate"
 },
 "dinner-10": {
  "w": 680,
  "h": 1020,
  "pin": "https://www.pinterest.com/pin/70437485510626/",
  "label": "Bake Mac and Cheese Until the Top Crackles",
  "alt": "Baked macaroni and cheese with a browned cheddar crust and a spoon lifting a creamy scoop"
 },
 "dinner-09": {
  "w": 900,
  "h": 1260,
  "pin": "https://www.pinterest.com/pin/950189221364290015/",
  "label": "Toss Mushrooms Into a Cream Pasta",
  "alt": "Fettuccine in a creamy sauce with sliced browned mushrooms, parsley and Parmesan"
 },
 "dinner-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1138495980835847299/",
  "label": "Shape a Charcuterie Board Like a Tree",
  "alt": "A tree-shaped wooden charcuterie board with cheese, crackers, salami, grapes, olives, nuts and rosemary"
 },
 "dinner-12": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/4595149466252519488/",
  "label": "Stuff Mushrooms With Cream Cheese",
  "alt": "A baked stuffed mushroom with a golden cheese and breadcrumb topping and a thyme sprig"
 },
 "dinner-16": {
  "w": 567,
  "h": 850,
  "pin": "https://www.pinterest.com/pin/367113807143473723/",
  "label": "Bake Chicken Puff Pastry Pockets",
  "alt": "Two stacked golden puff pastry pockets topped with sesame seeds and thyme"
 },
 "dinner-14": {
  "w": 1200,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/4604930731252167232/",
  "label": "Glaze Chicken Wings With Honey Garlic",
  "alt": "Glossy honey garlic baked chicken pieces piled on a white plate"
 },
 "dinner-13": {
  "w": 600,
  "h": 812,
  "pin": "https://www.pinterest.com/pin/239887117644995212/",
  "label": "Crust Mozzarella Sticks in Crushed Crackers",
  "alt": "Crispy cracker-crusted mozzarella sticks on a plate beside a bowl of marinara and a cracker box"
 },
 "dinner-15": {
  "w": 870,
  "h": 1087,
  "pin": "https://www.pinterest.com/pin/4605212167075736128/",
  "label": "Fry Potato Croquettes",
  "alt": "Nine golden potato croquettes with flaky salt on a wire rack over a sheet pan"
 },
 "dinner-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1149825348640720186/",
  "label": "Whip Mashed Potatoes With Chives",
  "alt": "A blue and white bowl of swirled mashed potatoes topped with chives"
 },
 "dinner-17": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/4607675102272034368/",
  "label": "Roast Potatoes Until They Crackle",
  "alt": "Crispy roasted baby potato halves with rosemary in a dark square baking dish"
 },
 "dinner-19": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/116038127895730033/",
  "label": "Roast Vegetables With Balsamic",
  "alt": "Roasted Brussels sprouts, baby carrots, red onion and bell peppers in a white oval dish"
 },
 "dinner-22": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/209698926394866516/",
  "label": "Toss an Apple Walnut Salad",
  "alt": "A salad of spinach, red lettuce, apple slices, walnuts, dried cranberries and crumbled cheese in a bowl"
 },
 "dinner-20": {
  "w": 300,
  "h": 300,
  "pin": "https://www.pinterest.com/pin/1548181095306789/",
  "label": "Make Coleslaw Ahead",
  "alt": "Creamy coleslaw with green and purple cabbage and carrot in a gray bowl with a serving spoon"
 },
 "dinner-21": {
  "w": 667,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/323203710768811171/",
  "label": "Broil Cheesy Garlic Bread",
  "alt": "Two halves of cheesy garlic bread with melted browned cheese and parsley on a baking sheet"
 },
 "dinner-23": {
  "w": 1334,
  "h": 2001,
  "pin": "https://www.pinterest.com/pin/26177241578453672/",
  "label": "Roll a Chocolate Yule Log",
  "alt": "A chocolate yule log slice with bark-textured frosting, sugared cranberries and pine sprigs"
 },
 "dinner-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/211174977974982/",
  "label": "Serve Sticky Toffee Pudding Warm",
  "alt": "Sticky toffee pudding with toffee sauce and whipped cream in a white bowl with a spoon"
 },
 "dinner-24": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/595038169560772569/",
  "label": "Bake Gingerbread Men",
  "alt": "Gingerbread men cookies decorated with white icing and red buttons on a cream plate"
 },
 "dinner-26": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1133922012480843584/",
  "label": "Top Brownies With Sprinkles",
  "alt": "Stacked Christmas brownies with red and green sprinkles on a white plate over plaid"
 },
 "dinner-27": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/967359194989785665/",
  "label": "Pipe Mini Santa Hat Cheesecakes",
  "alt": "Mini cheesecakes topped with whipped cream and strawberry Santa hats on a holly-patterned cake stand"
 },
 "dinner-28": {
  "w": 900,
  "h": 1125,
  "pin": "https://www.pinterest.com/pin/588142032616336543/",
  "label": "Bake Mini Pavlovas",
  "alt": "Mini pavlovas topped with whipped cream, mixed berries and mint, dusted with powdered sugar"
 },
 "dinner-29": {
  "w": 768,
  "h": 1352,
  "pin": "https://www.pinterest.com/pin/4606901032468987648/",
  "label": "Scoop Chocolate Peppermint Mousse",
  "alt": "Chocolate peppermint mousse cups topped with whipped cream swirls and crushed peppermint on a wood table"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/267049452941015337/",
  "label": "Roast a Turkey Breast Instead of a Whole Bird",
  "alt": "Sliced honey-glazed turkey breast with rosemary sprigs and orange slices in a white baking dish"
 }
};

const PRODUCTS = {
 "dinner-01": [
  {
   "asin": "B0BD4MWDNK",
   "title": "Stainless Roasting Pan with Rack, 16-Inch",
   "w": 1500,
   "h": 1062
  },
  {
   "asin": "B01HDRC6E0",
   "title": "Silicone Basting Brush Set",
   "w": 1500,
   "h": 1415
  }
 ],
 "dinner-06": [
  {
   "asin": "B09ZLT4FZJ",
   "title": "Deep Glass Baking Dish with Lid, 9x13",
   "w": 981,
   "h": 354
  },
  {
   "asin": "B000YDO2MK",
   "title": "Slotted Fish Spatula",
   "w": 387,
   "h": 1500
  }
 ],
 "dinner-02": [
  {
   "asin": "B004P2NG0K",
   "title": "Programmable Slow Cooker, 6-Quart",
   "w": 1500,
   "h": 1237
  },
  {
   "asin": "B07XXSYLL8",
   "title": "Instant-Read Meat Thermometer, 1-Second",
   "w": 1471,
   "h": 1500
  }
 ],
 "dinner-03": [
  {
   "asin": "B08XY7CRBV",
   "title": "Dual-Sided Meat Tenderizer Mallet",
   "w": 1065,
   "h": 1158
  },
  {
   "asin": "B000RODBZK",
   "title": "Silicone Cooking Bands, 25-Pack",
   "w": 995,
   "h": 1433
  }
 ],
 "dinner-04": [
  {
   "asin": "B00006JSUB",
   "title": "Cast Iron Skillet, 12-Inch",
   "w": 1056,
   "h": 1500
  },
  {
   "asin": "B01IHHLB3W",
   "title": "Instant-Read Digital Meat Thermometer",
   "w": 1500,
   "h": 1493
  }
 ],
 "dinner-05": [
  {
   "asin": "B08C5D19TR",
   "title": "Tri-Ply Stainless Steel Skillet, 12-Inch",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B08WHLDMNX",
   "title": "Stainless Steel Garlic Press",
   "w": 1443,
   "h": 1500
  }
 ],
 "dinner-07": [
  {
   "asin": "B094WYSWV5",
   "title": "Deep Dish Ceramic Pie Plate, 9-Inch",
   "w": 1500,
   "h": 673
  },
  {
   "asin": "B0CXTTZ5ZQ",
   "title": "Adjustable Silicone Pie Crust Shield",
   "w": 1164,
   "h": 1123
  }
 ],
 "dinner-08": [
  {
   "asin": "B07F3BYGMX",
   "title": "Roasting and Lasagna Pan with Lid",
   "w": 1500,
   "h": 888
  },
  {
   "asin": "B07PZX1TQF",
   "title": "Stainless Steel Lasagna and Cake Server",
   "w": 1000,
   "h": 1000
  }
 ],
 "dinner-10": [
  {
   "asin": "B09NPVWP4H",
   "title": "Ceramic Casserole Dish with Lid, 9x13",
   "w": 973,
   "h": 623
  },
  {
   "asin": "B000W8AMOO",
   "title": "Four-Sided Stainless Steel Box Grater",
   "w": 986,
   "h": 1313
  }
 ],
 "dinner-09": [
  {
   "asin": "B0BY4W5SSL",
   "title": "Pasta Pot with Strainer Lid, 6-Quart",
   "w": 1500,
   "h": 1500
  },
  {
   "asin": "B00151WA06",
   "title": "Microplane Zester and Grater",
   "w": 945,
   "h": 1500
  }
 ],
 "dinner-11": [
  {
   "asin": "B0BCQRGPV3",
   "title": "Christmas Tree Serving Board, Acacia Wood",
   "w": 1181,
   "h": 1500
  },
  {
   "asin": "B092D78TMY",
   "title": "Cheese Knife Set for Charcuterie, 4-Piece",
   "w": 1491,
   "h": 1500
  }
 ],
 "dinner-12": [
  {
   "asin": "B07PXCLCP1",
   "title": "Mini Muffin Pan, 24-Cup Nonstick",
   "w": 1500,
   "h": 1314
  },
  {
   "asin": "B07STJ69S9",
   "title": "Small Cookie Scoop, 1-Tablespoon",
   "w": 916,
   "h": 660
  }
 ],
 "dinner-16": [
  {
   "asin": "B000JPSI8C",
   "title": "Silicone Basting and Pastry Brush",
   "w": 809,
   "h": 1500
  },
  {
   "asin": "B07Q3Y7M3Y",
   "title": "Pre-Cut Parchment Paper Sheets, 12x16",
   "w": 1490,
   "h": 1500
  }
 ],
 "dinner-14": [
  {
   "asin": "B07NN8TFQN",
   "title": "Baking Sheet and Cooling Rack Set, 16x12",
   "w": 1179,
   "h": 997
  },
  {
   "asin": "B01HDRC6E0",
   "title": "Silicone Basting Brush Set",
   "w": 1500,
   "h": 1415
  }
 ],
 "dinner-13": [
  {
   "asin": "B0CSZ7WBYW",
   "title": "Air Fryer, 5-Quart",
   "w": 1343,
   "h": 1500
  },
  {
   "asin": "B088QZRN1W",
   "title": "Ceramic Dipping Bowls, Set of 6",
   "w": 1182,
   "h": 786
  }
 ],
 "dinner-15": [
  {
   "asin": "B08SVYWVMX",
   "title": "Stainless Baking Sheet and Wire Rack Set",
   "w": 1010,
   "h": 1010
  },
  {
   "asin": "B00004OCJQ",
   "title": "Stainless Steel Potato Ricer",
   "w": 1500,
   "h": 673
  }
 ],
 "dinner-18": [
  {
   "asin": "B09Y52FMBG",
   "title": "Stainless Steel Potato Masher",
   "w": 1491,
   "h": 1500
  },
  {
   "asin": "B0C5LMMLYP",
   "title": "Large Porcelain Serving Bowls, Set of 2",
   "w": 1500,
   "h": 1347
  }
 ],
 "dinner-17": [
  {
   "asin": "B0BD4MWDNK",
   "title": "Stainless Roasting Pan with Rack, 16-Inch",
   "w": 1500,
   "h": 1062
  },
  {
   "asin": "B08TV8G6N2",
   "title": "Stainless Steel Herb Stripper",
   "w": 970,
   "h": 867
  }
 ],
 "dinner-19": [
  {
   "asin": "B07CVVMR93",
   "title": "Stainless Baking Sheet with Rack Set",
   "w": 1177,
   "h": 908
  },
  {
   "asin": "B08224PB48",
   "title": "Oil Sprayer Mister for Cooking",
   "w": 1346,
   "h": 1462
  }
 ],
 "dinner-22": [
  {
   "asin": "B09TFG4FJ2",
   "title": "Wooden Salad Bowl with Servers",
   "w": 1500,
   "h": 1497
  },
  {
   "asin": "B00EZQQO9Q",
   "title": "Apple Slicer and Corer",
   "w": 1500,
   "h": 1322
  }
 ],
 "dinner-20": [
  {
   "asin": "B005FQ28SQ",
   "title": "KitchenAid Stainless Box Grater",
   "w": 904,
   "h": 1500
  },
  {
   "asin": "B0CRHWDJ8C",
   "title": "Large Porcelain Salad Bowls, Set of 2",
   "w": 1437,
   "h": 1500
  }
 ],
 "dinner-21": [
  {
   "asin": "B011CY8Y78",
   "title": "Serrated Bread Knife, 8-Inch",
   "w": 1248,
   "h": 1500
  },
  {
   "asin": "B08SVYWVMX",
   "title": "Stainless Baking Sheet and Wire Rack Set",
   "w": 1010,
   "h": 1010
  }
 ],
 "dinner-23": [
  {
   "asin": "B07CVVMR93",
   "title": "Stainless Baking Sheet with Rack Set",
   "w": 1177,
   "h": 908
  },
  {
   "asin": "B07PZX1TQF",
   "title": "Stainless Steel Lasagna and Cake Server",
   "w": 1000,
   "h": 1000
  }
 ],
 "dinner-25": [
  {
   "asin": "B08MVT52KB",
   "title": "Ceramic Ramekins, 6 oz, Set of 6",
   "w": 1262,
   "h": 1205
  },
  {
   "asin": "B00004OCNS",
   "title": "Stainless Steel Balloon Whisk, 11-Inch",
   "w": 357,
   "h": 1500
  }
 ],
 "dinner-24": [
  {
   "asin": "B0B48NSKBP",
   "title": "Gingerbread Man Cookie Cutter Set",
   "w": 1343,
   "h": 1500
  },
  {
   "asin": "B0B5XP1WSJ",
   "title": "Piping Bags and Tips Set",
   "w": 1495,
   "h": 1500
  }
 ],
 "dinner-26": [
  {
   "asin": "B00E4NN38A",
   "title": "Nonstick 9x13 Baking Pan with Lid",
   "w": 1500,
   "h": 825
  },
  {
   "asin": "B0FJZMZM91",
   "title": "Christmas Sprinkles Mix, Red and Green",
   "w": 495,
   "h": 1500
  }
 ],
 "dinner-27": [
  {
   "asin": "B0BX8QP6ZT",
   "title": "Mini Springform Pans, 4-Inch",
   "w": 1390,
   "h": 1500
  },
  {
   "asin": "B0057X25GM",
   "title": "Wilton 1M Open Star Piping Tip",
   "w": 590,
   "h": 1196
  }
 ],
 "dinner-28": [
  {
   "asin": "B08HJG66L5",
   "title": "Fine Mesh Flour Sifter, 8-Inch",
   "w": 1165,
   "h": 1028
  },
  {
   "asin": "B0BMWWN811",
   "title": "Stainless Steel Powdered Sugar Shaker",
   "w": 938,
   "h": 859
  }
 ],
 "dinner-29": [
  {
   "asin": "B07XJZCH2Z",
   "title": "Footed Glass Dessert Cups, Set of 6",
   "w": 1159,
   "h": 1500
  },
  {
   "asin": "B07GT7CQGG",
   "title": "Disposable Piping Bags with Star Tip",
   "w": 1500,
   "h": 1302
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Roast a Turkey Breast Instead of a Whole Bird",
  "paras": [
   "A bone-in turkey breast gives you the holiday look without the all-day roast.",
   "Slices of glazed turkey fan out on a white dish here, with orange halves and rosemary around them.",
   "Salt it the night before, and brush on the glaze in the last 20 minutes so the sugar doesn't burn.",
   "Pull it at 160°F and rest it under foil. It climbs to a safe 165°F as it rests."
  ],
  "key": "dinner-01",
  "recipe": "https://recipestime.com/orange-and-honey-glazed-turkey-breast/"
 },
 {
  "n": 2,
  "title": "Bake Salmon for the Guests Who Skip Meat",
  "paras": [
   "<p><strong>A fish option means nobody leaves hungry.</strong> Three salmon fillets with lemon slices and parsley sit in butter sauce in a baking dish here.</p>",
   "Bake at 400°F for 12 to 15 minutes, until the center flakes easily.",
   "Dry the fish well with paper towels first, so the butter sauce clings."
  ],
  "key": "dinner-06",
  "recipe": "https://savorycrafted.com/lemon-garlic-butter-salmon/"
 },
 {
  "n": 3,
  "title": "Let a Slow Cooker Handle the Roast",
  "paras": [
   "A slow cooker frees your oven for everything else.",
   "A chuck roast topped with garlic butter and herbs sits in a slow cooker here, with juices pooling at the base.",
   "<ul><li>Sear the roast first for deeper flavor, then cook on low for 8 hours.</li><li>Use a thermometer. Fork-tender is about 200°F inside.</li></ul>"
  ],
  "key": "dinner-02",
  "recipe": "https://cooktopcove.com/2026/01/31/valentines-roast-just-4-ingredients-garlic-butter-melts-into-the-beef-all-day-for-an-incredibly-tender-dinner/"
 },
 {
  "n": 4,
  "title": "Stuff Chicken Breasts for a Fancy Main",
  "paras": [
   "Stuffed chicken looks like effort, but it's simple.",
   "A golden chicken breast is cut open to show a creamy herb and cheese filling here, with a pan sauce around it.",
   "Cut a deep pocket along the side, and don't overfill it. Use toothpicks to hold it closed, and check for 165°F in the thickest part."
  ],
  "key": "dinner-03",
  "recipe": "https://homecozymagic.com/mouthwatering-ruths-chris-stuffed-chicken/"
 },
 {
  "n": 5,
  "title": "Cook Herb Chicken Thighs in a Skillet",
  "paras": [
   "Thighs stay juicy, so they forgive timing mistakes.",
   "Browned thighs sit in a creamy herb sauce in a skillet here.",
   "<p><strong>Quick tip:</strong> Start skin-side down in a cold-ish pan and don't move them until they release.</p>",
   "Finish in the oven, so the chicken cooks through without burning."
  ],
  "key": "dinner-04",
  "recipe": "http://whatsinthepan.com/2017/11/herb-roasted-chicken-creamy-white-wine-sauce/"
 },
 {
  "n": 6,
  "title": "Simmer Chicken Breasts in a Garlic Cream Sauce",
  "paras": [
   "A pan sauce makes lean chicken feel rich. Chicken breasts in a pale creamy garlic sauce with parsley fill a skillet here.",
   "Pound the breasts to an even thickness for even cooking.",
   "Let the sauce reduce until it coats a spoon."
  ],
  "key": "dinner-05",
  "recipe": "https://healthyfitnessmeals.com/creamy-garlic-chicken-breast-skillet/"
 },
 {
  "n": 7,
  "title": "Bake a Chicken Pot Pie Ahead of Time",
  "paras": [
   "A pot pie is comfort food you can make a day ahead.",
   "A golden crust has been cut to show creamy chicken and vegetables in a white dish here. Cool the filling before it goes into the crust, or the bottom will go soggy.",
   "Cut slits in the top, and brush with egg wash for shine."
  ],
  "key": "dinner-07",
  "recipe": "https://natashaskitchen.com/chicken-pot-pie-recipe/"
 },
 {
  "n": 8,
  "title": "Layer a Meat Lasagna the Day Before",
  "paras": [
   "Lasagna is better after a night in the fridge.",
   "A square of lasagna with melted cheese and a rich meat sauce sits on a plate here.",
   "<ul><li>Assemble it, cover it and bake it the next day, adding 15 minutes if it's cold.</li><li>Let it rest for 15 minutes after baking so it holds its shape.</li></ul>"
  ],
  "key": "dinner-08",
  "recipe": "https://www.recipegirl.com/classic-beef-lasagna/"
 },
 {
  "n": 9,
  "title": "Bake Mac and Cheese Until the Top Crackles",
  "paras": [
   "<p><strong>The crisp top is what everyone wants.</strong> A golden mac and cheese has a creamy middle and a browned crust, with a spoon digging in here.</p>",
   "<ul><li>Grate your own cheese. Pre-shredded cheese has starch that makes sauce grainy.</li><li>Broil for the last two minutes for extra color.</li></ul>"
  ],
  "key": "dinner-10",
  "recipe": "https://www.thechunkychef.com/family-favorite-baked-mac-and-cheese/"
 },
 {
  "n": 10,
  "title": "Toss Mushrooms Into a Cream Pasta",
  "paras": [
   "A meatless pasta is a relief on a table full of meat. Fettuccine in a creamy sauce with browned mushrooms and parsley sits on a plate here.",
   "Brown the mushrooms in a dry pan first, so they don't steam. Save a cup of pasta water. It loosens the sauce."
  ],
  "key": "dinner-09",
  "recipe": "https://anitalianinmykitchen.com/creamy-mushroom-pasta/"
 },
 {
  "n": 11,
  "title": "Shape a Charcuterie Board Like a Tree",
  "paras": [
   "A tree-shaped board makes a snack table the centerpiece.",
   "Cheese cubes, salami, grapes, crackers and olives fill a tree-shaped wooden board with rosemary here.",
   "Start with the big items, then fill the gaps with nuts and fruit.",
   "Use rosemary sprigs as the greenery, and set it out just before guests arrive."
  ],
  "key": "dinner-11",
  "recipe": "https://www.gritsandpinecones.com/christmas-tree-charcuterie-board"
 },
 {
  "n": 12,
  "title": "Stuff Mushrooms With Cream Cheese",
  "paras": [
   "<p><strong>Stuffed mushrooms are the starter that vanishes first.</strong> Mushroom caps with a golden cream cheese filling are set on a tray here.</p>",
   "Fill them the day before and bake just before guests arrive.",
   "Use a small cookie scoop for even portions."
  ],
  "key": "dinner-12",
  "recipe": "https://cheeseknees.com/cream-cheese-stuffed-mushrooms/"
 },
 {
  "n": 13,
  "title": "Bake Chicken Puff Pastry Pockets",
  "paras": [
   "Pastry makes anything feel festive.",
   "Golden puff pastry pockets with sesame seeds sit on parchment here.",
   "<ul><li>Keep the pastry cold until it goes in the oven, so it puffs.</li><li>Freeze them unbaked, then bake from frozen.</li></ul>"
  ],
  "key": "dinner-16",
  "recipe": "https://simply-delicious-food.com/creamy-chicken-puff-pastry-puffs/"
 },
 {
  "n": 14,
  "title": "Glaze Chicken Wings With Honey Garlic",
  "paras": [
   "Wings are the finger food nobody turns down.",
   "Sticky glazed chicken wings are piled on a plate here.",
   "Dry the wings and toss them with baking powder for crispy skin. Bake on a rack at 425°F, then toss in the sauce."
  ],
  "key": "dinner-14",
  "recipe": "https://spoonswirl.com/honey-garlic-chicken-wings-crispy-oven-baked/"
 },
 {
  "n": 15,
  "title": "Crust Mozzarella Sticks in Crushed Crackers",
  "paras": [
   "A cracker coating gives a crunch with flavor.",
   "Golden mozzarella sticks sit on a plate with marinara and a box of crackers here.",
   "<p><strong>Quick tip:</strong> Freeze the sticks for an hour before coating so the cheese doesn't leak.</p>",
   "Air fry for the crispiest result."
  ],
  "key": "dinner-13",
  "recipe": "https://recipecenter.stopandshop.com/recipes/252246/cheez-it-crusted-mozzarella-sticks"
 },
 {
  "n": 16,
  "title": "Fry Potato Croquettes",
  "paras": [
   "Croquettes are mashed potato in a crisp shell. Golden croquettes sit on a wire rack on a baking sheet here.",
   "Chill the mixture before shaping, and coat twice for extra crunch.",
   "Bake or air fry if you don't want to deep fry."
  ],
  "key": "dinner-15",
  "recipe": "https://melissajanelee.com/potato-croquettes/"
 },
 {
  "n": 17,
  "title": "Whip Mashed Potatoes With Chives",
  "paras": [
   "Good mashed potatoes need only potatoes, butter and patience.",
   "A bowl of creamy potatoes is swirled and topped with chives here. Use Yukon Golds, and dry them in the pot after draining.",
   "Warm the milk and butter before adding."
  ],
  "key": "dinner-18",
  "recipe": "https://www.tasteofhome.com/recipes/creamy-chive-mashed-potatoes/"
 },
 {
  "n": 18,
  "title": "Roast Potatoes Until They Crackle",
  "paras": [
   "The secret to crisp potatoes is rough edges.",
   "Golden roast potatoes with rosemary sit in a dark baking dish here.",
   "<ul><li>Parboil for 10 minutes, shake in the pot to rough up the edges, then roast at 425°F.</li><li>Preheat the pan with oil in it.</li></ul>"
  ],
  "key": "dinner-17",
  "recipe": "https://www.schnellesmittagessen.com/crispy-roast-potatoes-with-rosemary-and-garlic/"
 },
 {
  "n": 19,
  "title": "Roast Vegetables With Balsamic",
  "paras": [
   "<p><strong>A tray of colorful vegetables brightens a heavy meal.</strong> Brussels sprouts, carrots, peppers and red onion shine with glaze on a platter here.</p>",
   "<ul><li>Cut everything to the same size so it cooks evenly.</li><li>Add the balsamic at the end to prevent burning.</li></ul>"
  ],
  "key": "dinner-19",
  "recipe": "https://www.makeourrecipes.com/balsamic-glazed-roasted-vegetables-irresistible-flavor/"
 },
 {
  "n": 20,
  "title": "Toss an Apple Walnut Salad",
  "paras": [
   "A fresh salad cuts through the richness. Apple slices, walnuts, crumbled cheese and greens fill a bowl here.",
   "Dress it just before serving so the greens stay crisp. Toss the apples in lemon juice to keep them from browning."
  ],
  "key": "dinner-22",
  "recipe": "https://tastyrcp.com/apple-candied-walnut-salad-recipe/"
 },
 {
  "n": 21,
  "title": "Make Coleslaw Ahead",
  "paras": [
   "Coleslaw improves as it sits.",
   "Creamy slaw with carrot and cabbage fills a bowl with a spoon here.",
   "Make it a few hours ahead so the flavors blend.",
   "Salt the cabbage first and drain it."
  ],
  "key": "dinner-20",
  "recipe": "http://www.tasteofhome.com/Recipes/Creamy-Coleslaw"
 },
 {
  "n": 22,
  "title": "Broil Cheesy Garlic Bread",
  "paras": [
   "<p><strong>Garlic bread is the side that disappears.</strong> Two halves of bread covered in browned cheese and parsley sit on a pan here.</p>",
   "Use a loaf with a soft inside and a crisp crust.",
   "Broil for the last minute, and watch it closely."
  ],
  "key": "dinner-21",
  "recipe": "https://therecipecritic.com/cheesy-garlic-bread/"
 },
 {
  "n": 23,
  "title": "Roll a Chocolate Yule Log",
  "paras": [
   "A Yule log is the showstopper dessert.",
   "A chocolate log with bark texture and sugared cranberries sits on a plate here.",
   "<ul><li>Roll the sponge while it's warm, so it doesn't crack.</li><li>Chill before slicing for clean cuts.</li></ul>"
  ],
  "key": "dinner-23",
  "recipe": "https://nadiashealthykitchen.com/gluten-free-vegan-yule-log/"
 },
 {
  "n": 24,
  "title": "Serve Sticky Toffee Pudding Warm",
  "paras": [
   "Warm sauce on a sponge is a winning combination.",
   "Sticky toffee pudding with sauce and cream sits in a bowl here.",
   "Make the sauce ahead and reheat gently. Bake in ramekins for easy portions."
  ],
  "key": "dinner-25",
  "recipe": "https://www.deliciousmagazine.co.uk/recipes/sticky-toffee-pudding/"
 },
 {
  "n": 25,
  "title": "Bake Gingerbread Men",
  "paras": [
   "Gingerbread cookies are a classic for a reason.",
   "Gingerbread men with icing smiles sit on a plate here.",
   "<p><strong>Quick tip:</strong> Chill the dough for an hour so it holds its shape.</p>",
   "Roll to a quarter-inch thick."
  ],
  "key": "dinner-24",
  "recipe": "https://recipesofchicken.com/easy-gingerbread-cookies-recipe/"
 },
 {
  "n": 26,
  "title": "Top Brownies With Sprinkles",
  "paras": [
   "Sprinkles turn brownies into a festive treat. Brownie squares with red and green sprinkles are stacked on a plate here with a mug.",
   "Use a lined pan, so you can lift them out.",
   "Add sprinkles in the last minutes so they don't melt."
  ],
  "key": "dinner-26",
  "recipe": "https://www.crazyforcrust.com/christmas-brownies/"
 },
 {
  "n": 27,
  "title": "Pipe Mini Santa Hat Cheesecakes",
  "paras": [
   "Little cheesecakes are party-sized.",
   "Mini cheesecakes topped with cream and a strawberry look like Santa hats on a cake stand here. Bake in a water bath for a smooth top.",
   "Add strawberries just before serving."
  ],
  "key": "dinner-27",
  "recipe": "https://www.thecountrycook.net/santa-hat-mini-cheesecakes/"
 },
 {
  "n": 28,
  "title": "Bake Mini Pavlovas",
  "paras": [
   "Pavlovas are light after a heavy meal.",
   "Meringue nests with cream and berries sit on a plate here.",
   "<ul><li>Bake low and slow, then leave in the oven to cool.</li><li>Add the toppings at the last minute.</li></ul>"
  ],
  "key": "dinner-28",
  "recipe": "https://clemfoodie.com/2022/04/24/mini-pavlovas-aux-fruits-rouges/"
 },
 {
  "n": 29,
  "title": "Scoop Chocolate Peppermint Mousse",
  "paras": [
   "<p><strong>Mousse cups are easy to make ahead.</strong> Chocolate mousse cups with cream and peppermint sit on a table here.</p>",
   "<ul><li>Chill for at least four hours.</li><li>Use a piping bag for neat tops.</li></ul>"
  ],
  "key": "dinner-29",
  "recipe": "https://rhythmofthehome.com/airy-dark-chocolate-peppermint-mousse-with-whipped-cream/"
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

// "View Recipe" button: links to the recipe on another site (not an affiliate link).
function recipeButton(idea) {
  if (!idea.recipe) return "";
  return `<p class="recipe-link"><a class="shop-cta recipe-cta" href="${idea.recipe}" target="_blank" rel="nofollow noopener">View Recipe <span class="arrow" aria-hidden="true">&rarr;</span></a></p>`;
}

function ideaBlock(idea) {
  return `<h2>${idea.n}. ${idea.title}</h2>
${idea.paras.map((t) => (t.startsWith("<") ? t : `<p>${t}</p>`)).join("\n")}
${recipeButton(idea)}
${photo(idea.key)}`;
}

const body = `
<p>Christmas dinner is easier when you plan it as a menu and not as a pile of recipes.</p>
<p>Pick one main, two or three sides, a starter people can eat standing up and a dessert you can make ahead.</p>
<p>Here are 29 ideas to choose from, each with a View Recipe button that takes you to a full recipe on another site, plus tips on timing and temperatures.</p>
${photo("hero")}

<h2>Five Rules for Planning a Christmas Dinner</h2>
<p><strong>Choose one showpiece.</strong> One main that takes effort, and keep the rest simple.</p>
<p><strong>Make ahead where you can.</strong> Lasagna, coleslaw and desserts all taste better the next day.</p>
<p><strong>Balance rich with fresh.</strong> A salad or roasted vegetables keep heavy food from feeling heavy.</p>
<p><strong>Use a thermometer.</strong> Chicken is done at 165°F, and a thermometer takes the guessing out.</p>
<p><strong>Mind the clock.</strong> Refrigerate leftovers and dairy within two hours.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Christmas Dinner Mistakes (and Fixes)</h2>
<p><strong>Trying too many new recipes.</strong> Try one new dish and keep the rest familiar.</p>
<p><strong>Everything needing the oven at once.</strong> Use a slow cooker, a stovetop dish and one oven dish.</p>
<p><strong>Skipping the rest.</strong> Let roasts rest for 15 to 20 minutes before carving.</p>
<p><strong>Forgetting dietary needs.</strong> Offer at least one vegetarian main or side.</p>
<p>Pick a main, two sides, a starter and a dessert, and write down what can be made ahead. A calm cook makes a better dinner than a long menu.</p>
`;

module.exports = { body };
