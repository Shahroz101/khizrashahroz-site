// Body content for "29 Heart-Shaped Food Ideas for Valentine's Day, Sweet and Savory". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-heart-shaped-food-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-heart-shaped-food-ideas-products";

const PHOTOS = {
 "vhfood-01": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/895020125946335562/",
  "label": "Cut Mini Heart-Shaped Pepperoni Pizzas",
  "alt": "Plate of small heart-shaped pizzas topped with pepperoni, melted mozzarella, and basil"
 },
 "hero": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/895020125946335562/",
  "label": "Cut Mini Heart-Shaped Pepperoni Pizzas",
  "alt": "Plate of small heart-shaped pizzas topped with pepperoni, melted mozzarella, and basil"
 },
 "vhfood-02": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/175781191702862844/",
  "label": "Cut Grilled Cheese Hearts for Tomato Soup",
  "alt": "Heart-shaped grilled cheese sandwiches on a board beside a bowl of creamy tomato soup"
 },
 "vhfood-03": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4596767948116957824/",
  "label": "Serve Heart-Shaped Ravioli with Sage Butter",
  "alt": "Plate of heart-shaped ravioli in sage butter with a candle and a glass of water"
 },
 "vhfood-04": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4597682768066152192/",
  "label": "Shape Heart-Shaped Lasagna",
  "alt": "Heart-shaped lasagna with melted cheese and basil on a wooden board"
 },
 "vhfood-05": {
  "w": 687,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4603101131856448320/",
  "label": "Bake Heart-Shaped Calzones",
  "alt": "Golden heart-shaped calzones, one torn open to show melted cheese, with a bowl of marinara"
 },
 "vhfood-06": {
  "w": 896,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/787989266092551533/",
  "label": "Press Heart-Shaped Cheeseburger Sliders",
  "alt": "Tray of cheeseburger sliders on shaped buns with melted cheese and pink sauce"
 },
 "vhfood-07": {
  "w": 1224,
  "h": 1632,
  "pin": "https://www.pinterest.com/pin/65231894597872534/",
  "label": "Cut Turkey and Veggie Sandwiches into Hearts",
  "alt": "Heart-shaped whole grain sandwiches with greens and tomato on a dark tray"
 },
 "vhfood-08": {
  "w": 1429,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/4593038396869415680/",
  "label": "Top Tomato Soup with Heart Croutons",
  "alt": "Bowl of tomato soup with a cream swirl, heart-shaped croutons, and basil"
 },
 "vhfood-09": {
  "w": 896,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/530861874850713287/",
  "label": "Roll Heart-Shaped Sushi",
  "alt": "Tray of heart-shaped sushi rolls with cucumber and avocado and a small dish of soy sauce"
 },
 "vhfood-10": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/270778996341861613/",
  "label": "Bake Puff Pastry Hearts with Asparagus",
  "alt": "Plates with golden heart-shaped puff pastry tarts on asparagus beside glasses of rosé"
 },
 "vhfood-11": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1093108140848790770/",
  "label": "Stack Pink Brunch Pancakes with Strawberries",
  "alt": "Stack of pancakes with butter and strawberries on a pink table with rosé cocktails and roses"
 },
 "vhfood-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/373869206591100554/",
  "label": "Cook Heart Waffles with Strawberries and Cream",
  "alt": "Plate of heart-shaped waffles with strawberries, syrup, and cream beside soft-boiled eggs"
 },
 "vhfood-13": {
  "w": 1920,
  "h": 3207,
  "pin": "https://www.pinterest.com/pin/145170787983797020/",
  "label": "Make Egg-in-a-Hole Heart Toast",
  "alt": "Plate with heart-shaped toast holding fried eggs, crispy bacon, and tomato"
 },
 "vhfood-14": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/1030902171263383359/",
  "label": "Bake Heart-Shaped Garlic Bread",
  "alt": "Board of heart-shaped herbed garlic breads next to a bowl of marinara"
 },
 "vhfood-15": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1038220520373087191/",
  "label": "Stack Heart Tea Sandwiches",
  "alt": "Board of heart-shaped tea sandwiches with cucumber, ham, and jam with pretzels and strawberries"
 },
 "vhfood-16": {
  "w": 864,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/480337116530775309/",
  "label": "Fry Heart-Shaped Mozzarella Bites",
  "alt": "Golden breaded heart-shaped mozzarella bites with a bowl of marinara on parchment"
 },
 "vhfood-17": {
  "w": 896,
  "h": 1164,
  "pin": "https://www.pinterest.com/pin/787989266092551533/",
  "label": "Thread Heart Fruit Skewers",
  "alt": "Skewers of heart-shaped watermelon and cantaloupe with strawberries and grapes on a white tray"
 },
 "vhfood-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4600004922517570624/",
  "label": "Ice Heart Sugar Cookies",
  "alt": "Platter of heart-shaped sugar cookies decorated with red and pink icing and sprinkles"
 },
 "vhfood-19": {
  "w": 683,
  "h": 953,
  "pin": "https://www.pinterest.com/pin/459296861969922880/",
  "label": "Stack Red Velvet Brownie Hearts",
  "alt": "Stacks of red velvet brownies layered with white cream cheese frosting"
 },
 "vhfood-20": {
  "w": 1080,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/411023903516052338/",
  "label": "Dip Red Velvet Heart Cookies in White Chocolate",
  "alt": "Plate of red velvet heart cookies dipped in white chocolate with pink and white sprinkles"
 },
 "vhfood-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/15199717491989860/",
  "label": "Cut Heart-Shaped Rice Krispie Treats",
  "alt": "Pink-drizzled heart-shaped rice crispy treats with sprinkles on parchment paper"
 },
 "vhfood-22": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/951455858784319762/",
  "label": "Layer Heart Chocolates",
  "alt": "Pink and chocolate layered heart-shaped chocolates with sprinkles on a pink plate"
 },
 "vhfood-23": {
  "w": 896,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/15199717491989896/",
  "label": "Fry Heart-Shaped Churros with Strawberry Dip",
  "alt": "Plate of heart-shaped churros around a bowl of pink strawberry dip on a marble table"
 },
 "vhfood-24": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/976929344221070547/",
  "label": "Box Heart-Shaped Donuts",
  "alt": "Pink box holding heart-shaped glazed donuts with sprinkles beside a glass of milk"
 },
 "vhfood-25": {
  "w": 1200,
  "h": 1799,
  "pin": "https://www.pinterest.com/pin/4592545821735249920/",
  "label": "Fill Heart-Shaped Strawberry Hand Pies",
  "alt": "Heart-shaped golden hand pies with vent slits on a cooling rack with jam and strawberries"
 },
 "vhfood-26": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/660269995413473951/",
  "label": "Spread Chocolate Hazelnut on Puff Pastry Hearts",
  "alt": "Plate of golden puff pastry hearts filled with chocolate spread and drizzled with chocolate"
 },
 "vhfood-27": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4606127003961739584/",
  "label": "Fill Puff Pastry Tarts with Strawberries",
  "alt": "Plate of heart-shaped puff pastry tarts filled with sliced strawberries and chocolate"
 },
 "vhfood-28": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4594164282179447104/",
  "label": "Pipe Mini Heart Cakes",
  "alt": "Plate of small heart-shaped cakes in pink and red buttercream with piped borders"
 },
 "vhfood-29": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4598527153657070912/",
  "label": "Top Mini Strawberry Cheesecakes with Oreo Crumbs",
  "alt": "Heart-shaped strawberry cheesecakes with whipped cream and Oreo crumbs on a white plate"
 }
};

const PRODUCTS = {
 "vhfood-01": [
  {
   "asin": "B0842XYZ9T",
   "title": "LloydPans Kitchenware 12 Inch Heart Baking Ring",
   "w": 500,
   "h": 333
  },
  {
   "asin": "B000SKPEO4",
   "title": "Pillsbury Classic Pizza Crust, Pizza Dough, Holiday Baking, 13.8 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-02": [
  {
   "asin": "B0FCRLQNZG",
   "title": "MrCookie Heart Cookie Cutters Set,6pc,Thickened Stainless Steel",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B087JG97HJ",
   "title": "Vumdua French Onion Soup Bowls with Handles, 16 Oz Ceramic",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-03": [
  {
   "asin": "B0D98WG86V",
   "title": "Fante’s Ravioli Maker Stamp With Wooden Handle, Fluted Heart Shape, For Homemade Pasta",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DBM79F5F",
   "title": "Sauz, Sauce Alfredo Brown Butter Sage, 14.5 Ounce",
   "w": 259,
   "h": 500
  }
 ],
 "vhfood-04": [
  {
   "asin": "B0DX9LRKCK",
   "title": "WAIT FLY Ceramic Sakura Pie Pan 33 OZ Quiche Baking Dish Heart Shape Pie Dish for Lasagna",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B074H7K3D8",
   "title": "365 by Whole Foods Market, Organic Lasagne, 16 Ounce",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-05": [
  {
   "asin": "B0000VLPGW",
   "title": "Fox Run Heart Pie Top Cutter, Plastic, Red 9.75 x 9.75 x 0.5 inches",
   "w": 500,
   "h": 498
  },
  {
   "asin": "B0BTQQ3VZ4",
   "title": "Amazon Grocery, Marinara Pasta Sauce, 23 Oz",
   "w": 243,
   "h": 500
  }
 ],
 "vhfood-06": [
  {
   "asin": "B0004LYZX8",
   "title": "Martins Slider Potato Rolls - 3” Non GMO Mini Hamburger Buns - Golden Hue, Soft & Sweet",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GS71W7TP",
   "title": "Topline Burger Press Patty Maker Set, Hamburger Patty Mold & Seasoning Set",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-07": [
  {
   "asin": "B0CSYH4X8R",
   "title": "Crustless Sandwich Cutter for Kids Lunch,Sandwich Cutter & Sealer,PBJ Maker",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000R4G4RW",
   "title": "Oroweat Whole Grains Healthy Multi Grain Bread",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-08": [
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01J7GOUOY",
   "title": "New York Bakery Texas Toast Garlic Butter Croutons, 5 oz",
   "w": 381,
   "h": 500
  }
 ],
 "vhfood-09": [
  {
   "asin": "B0CP3P87BY",
   "title": "ZHU YU CHUN Stainless Steel Rice Ball Sushi Mold, Heart-Shaped",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GY88SPCR",
   "title": "Rylenor 25 Sheets (70g) Nori Sheet Seaweed Sheets for Sushi Kimbap",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-10": [
  {
   "asin": "B000Q7KAYI",
   "title": "Pepperidge Farm Puff Pastry Sheets Frozen, 17.3 Oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07L3XV55K",
   "title": "Heart Cookie Cutter Set - 6 Piece - Heart Shaped Cookie Cutters",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-11": [
  {
   "asin": "B0CKKHWGLM",
   "title": "Anthony's Organic Strawberry Powder, 12 oz, Freeze Dried, Gluten Free, No Sugar Added",
   "w": 459,
   "h": 500
  },
  {
   "asin": "B0BJ7L5549",
   "title": "Farberware Cookstart DiamondMax Nonstick Square Griddle, 11-Inch, Black",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-12": [
  {
   "asin": "B005LJYMPE",
   "title": "Euro Cuisine WM520 Heart Shaped Iron Waffle Maker - Eco-Friendly PTFE",
   "w": 500,
   "h": 394
  },
  {
   "asin": "B005HI55CS",
   "title": "Hidden Springs Maple Organic Vermont Maple Syrup, Grade A Dark Robust (Formerly Grade B)",
   "w": 375,
   "h": 500
  }
 ],
 "vhfood-13": [
  {
   "asin": "B0DY22CGZS",
   "title": "JASKFG Heart-Shaped Egg Ring Mold with Red Handle, Non-Stick Pancake Maker black (3, love)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DS8Y8RY4",
   "title": "CAROTE 10 inch Non Stick Black Frying Pan Skillet, PFOA-Free",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-14": [
  {
   "asin": "B01HNJF0CI",
   "title": "BAKER DEPOT 6 Holes Heart Shaped Silicone Mold For Chocolate Cake",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DS9FFZD4",
   "title": "McCormick® Grill Mates® Garlic Butter Seasoning, 10.5 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-15": [
  {
   "asin": "B07Z659RDQ",
   "title": "BakingWorld Heart Cookie Cutter Set,9 Piece Heart Shapes Stainless",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FQPDFB9N",
   "title": "100PCS Gold Star Cocktail Picks, Decorative Fancy Toothpicks for Appetizers",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-16": [
  {
   "asin": "B074H5LYGT",
   "title": "365 by Whole Foods Market, Panko Bread Crumbs, 8 Ounce",
   "w": 258,
   "h": 500
  },
  {
   "asin": "B0HLDT6PLP",
   "title": "Nifogo Heart Cookie Cutter 5 Pcs",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-17": [
  {
   "asin": "B083QLRBLK",
   "title": "Vegetable Cutter Shapes Set (8 Pack)",
   "w": 491,
   "h": 500
  },
  {
   "asin": "B0B5TM8PLH",
   "title": "Nuogo 1000 Pcs Bamboo Cocktail Picks Looped Knot Skewers 4.13 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-18": [
  {
   "asin": "B09N1CBKXM",
   "title": "Heart Cookie Cutter Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09KF77ZBL",
   "title": "Judee's Gluten Free Royal Icing Mix - Easy Prep Royal Icing - Cookie",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-19": [
  {
   "asin": "B0DP3N5V67",
   "title": "Betty Crocker Soft Baked Red Velvet Cookie Mix, Baking Mix, 17.1 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01GCNUH6U",
   "title": "Duncan Hines Creamy Cream Cheese Flavored Frosting, 16 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-20": [
  {
   "asin": "B01LYYI8E1",
   "title": "Merckens White Coating Melting Wafers, 5 lb (80 oz)",
   "w": 500,
   "h": 481
  },
  {
   "asin": "B0FP43FWPH",
   "title": "Sweets Indeed Jumbo Heart Sprinkle Mix, 3.1 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-21": [
  {
   "asin": "B0H2X3C6J1",
   "title": "Melting Chocolate Wafers",
   "w": 419,
   "h": 500
  },
  {
   "asin": "B0BZCF3SW3",
   "title": "Heart Cookie Cutter Set Large/Small/Mini - 5 Inch, 4 Inch, 3 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-22": [
  {
   "asin": "B0BXC7C32L",
   "title": "2 Pcs Heart Silicone Molds",
   "w": 500,
   "h": 495
  },
  {
   "asin": "B01LYYHSFJ",
   "title": "Merckens Coating Melting Wafers Chocolate Dark 5 pounds",
   "w": 343,
   "h": 500
  }
 ],
 "vhfood-23": [
  {
   "asin": "B0C7LSR5VB",
   "title": "Churro Piping Tips and Bags Set,Extra Large Star Tip for Churros, Eclairs",
   "w": 375,
   "h": 500
  },
  {
   "asin": "B00HPN6FGS",
   "title": "McCormick® Cinnamon Sugar Shaker, 15 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-24": [
  {
   "asin": "B0CM6H4W5S",
   "title": "Bakeley Heart Donut Pan",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F83TXWW4",
   "title": "Bakepacker Pink 30-Packs Bakery Boxes with Window 6x6x3 inches",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-25": [
  {
   "asin": "B0HG1D335F",
   "title": "Mhyfnva 3 Pcs Mini Hand Pie Press Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B074J5KFHG",
   "title": "365 by Whole Foods Market, Organic Strawberry Fruit Spread, 17 Ounce, Red",
   "w": 500,
   "h": 933
  }
 ],
 "vhfood-26": [
  {
   "asin": "B09PN9S9D4",
   "title": "Amazon Grocery, Hazelnut Spread With Cocoa, 26.5 oz",
   "w": 387,
   "h": 500
  },
  {
   "asin": "B0D1L323BF",
   "title": "Amazon Grocery, Powdered Sugar, 2lb",
   "w": 500,
   "h": 284
  }
 ],
 "vhfood-27": [
  {
   "asin": "B0DDYF3TP4",
   "title": "DATANYA Tart Pan 9 Inch Tart Pans Removable Bottom",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08DVHLF5Z",
   "title": "Amazon Grocery, Dark Chocolate Chips, 12 Oz",
   "w": 500,
   "h": 219
  }
 ],
 "vhfood-28": [
  {
   "asin": "B0D98143KJ",
   "title": "AOTASO 10 Inch Heart Shaped Cake Pans Silicone for Baking, 2 Pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CGNZ7BGR",
   "title": "Riccle Piping Bags and Tips Set, 11.8 Inch 100 Anti Burst Piping Bags",
   "w": 500,
   "h": 500
  }
 ],
 "vhfood-29": [
  {
   "asin": "B0DDXCHX6V",
   "title": "JOERSH Valentine's Day Heart Shaped Chocolate Molds, 2 Pcs, 8-Cavity",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00WSSC3VG",
   "title": "Oreo Small Cookie Crumbs",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Cut Mini Heart-Shaped Pepperoni Pizzas",
  "paras": [
   "<p>Heart pizzas are the easiest savory win.</p>",
   "<p>Small heart-shaped pizzas are topped with pepperoni and melted mozzarella here.</p>",
   "<p>Cut hearts from pizza dough and add toppings before baking.</p>"
  ],
  "key": "vhfood-01"
 },
 {
  "n": 2,
  "title": "Cut Grilled Cheese Hearts for Tomato Soup",
  "paras": [
   "<p><strong>A grilled cheese heart makes soup special.</strong></p>",
   "<p>Heart-shaped grilled cheese sandwiches sit on a board beside a bowl of creamy tomato soup here.</p>",
   "<p>Cut the sandwiches after grilling for crisp edges.</p>"
  ],
  "key": "vhfood-02"
 },
 {
  "n": 3,
  "title": "Serve Heart-Shaped Ravioli with Sage Butter",
  "paras": [
   "<p>Ravioli looks fancy but is simple.</p>",
   "<p>A plate of heart-shaped ravioli in sage butter sits beside a candle and a glass of water here.</p>",
   "<p>Cut pasta sheets with a heart cutter and seal the edges.</p>"
  ],
  "key": "vhfood-03"
 },
 {
  "n": 4,
  "title": "Shape Heart-Shaped Lasagna",
  "paras": [
   "<p>A heart lasagna is a showstopper.</p>",
   "<p>A heart-shaped lasagna with melted cheese and basil sits on a wooden board here. Layer in a heart-shaped pan or cut from a sheet.</p>"
  ],
  "key": "vhfood-04"
 },
 {
  "n": 5,
  "title": "Bake Heart-Shaped Calzones",
  "paras": [
   "<p>Calzones are easy to shape.</p>",
   "<p>Golden heart-shaped calzones, one torn open to show melted cheese, come with marinara here. Seal the edges well so the cheese stays in.</p>"
  ],
  "key": "vhfood-05"
 },
 {
  "n": 6,
  "title": "Press Heart-Shaped Cheeseburger Sliders",
  "paras": [
   "<p><strong>Sliders are heart-shaped fun.</strong></p>",
   "<p>A tray of cheeseburger sliders on shaped buns has melted cheese and pink sauce here.</p>",
   "<p>Cut buns with a heart cutter and shape the patties to match.</p>"
  ],
  "key": "vhfood-06"
 },
 {
  "n": 7,
  "title": "Cut Turkey and Veggie Sandwiches into Hearts",
  "paras": [
   "<p>Sandwiches in hearts are simple.</p>",
   "<p>Heart-shaped whole grain sandwiches have greens and tomato on a dark tray here.</p>",
   "<p>Cut after assembling and keep fillings flat.</p>"
  ],
  "key": "vhfood-07"
 },
 {
  "n": 8,
  "title": "Top Tomato Soup with Heart Croutons",
  "paras": [
   "<p>Croutons make soup pretty.</p>",
   "<p>A bowl of tomato soup has a cream swirl, heart-shaped croutons and basil here.</p>",
   "<p>Cut bread hearts and toast in olive oil.</p>"
  ],
  "key": "vhfood-08"
 },
 {
  "n": 9,
  "title": "Roll Heart-Shaped Sushi",
  "paras": [
   "<p>Heart sushi is an elegant starter.</p>",
   "<p>A tray of heart-shaped sushi rolls has cucumber and avocado with a small dish of soy sauce here.</p>",
   "<p>Shape the roll with your hands before slicing.</p>"
  ],
  "key": "vhfood-09"
 },
 {
  "n": 10,
  "title": "Bake Puff Pastry Hearts with Asparagus",
  "paras": [
   "<p>Puff pastry is the easiest fancy base. Golden heart-shaped puff pastry tarts sit on asparagus beside glasses of wine here.</p>",
   "<p><strong>Quick tip:</strong> Cut the hearts and bake until puffed.</p>"
  ],
  "key": "vhfood-10"
 },
 {
  "n": 11,
  "title": "Stack Pink Brunch Pancakes with Strawberries",
  "paras": [
   "<p>Pink pancakes make brunch look festive.</p>",
   "<p>A stack of pancakes with butter and strawberries sits on a pink table with rosé cocktails here.</p>",
   "<p>Add a few drops of food coloring to the batter.</p>"
  ],
  "key": "vhfood-11"
 },
 {
  "n": 12,
  "title": "Cook Heart Waffles with Strawberries and Cream",
  "paras": [
   "<p><strong>A heart waffle iron is a worthwhile buy.</strong></p>",
   "<p>A plate has heart-shaped waffles with strawberries, syrup and cream beside soft-boiled eggs here.</p>",
   "<p>Keep waffles warm in a low oven.</p>"
  ],
  "key": "vhfood-12"
 },
 {
  "n": 13,
  "title": "Make Egg-in-a-Hole Heart Toast",
  "paras": [
   "<p>A cut-out heart is the quickest breakfast.</p>",
   "<p>A plate has heart-shaped toast holding fried eggs, crispy bacon and tomato here.</p>",
   "<p>Cut the hole with a cutter and crack the egg inside.</p>"
  ],
  "key": "vhfood-13"
 },
 {
  "n": 14,
  "title": "Bake Heart-Shaped Garlic Bread",
  "paras": [
   "<p>Garlic bread makes any pasta dinner.</p>",
   "<p>A board of heart-shaped herbed garlic breads sits next to a bowl of marinara here. Cut hearts from a baguette or dough and brush with garlic butter.</p>"
  ],
  "key": "vhfood-14"
 },
 {
  "n": 15,
  "title": "Stack Heart Tea Sandwiches",
  "paras": [
   "<p>Tea sandwiches are dainty and easy.</p>",
   "<p>A board of heart-shaped tea sandwiches has cucumber, ham and jam with pretzels here. Remove crusts and cut with a small cutter.</p>"
  ],
  "key": "vhfood-15"
 },
 {
  "n": 16,
  "title": "Fry Heart-Shaped Mozzarella Bites",
  "paras": [
   "<p><strong>Mozzarella bites are a party favorite.</strong></p>",
   "<p>Golden breaded heart-shaped mozzarella bites come with a bowl of marinara on parchment here.</p>",
   "<p>Freeze the hearts before frying so they hold their shape.</p>"
  ],
  "key": "vhfood-16"
 },
 {
  "n": 17,
  "title": "Thread Heart Fruit Skewers",
  "paras": [
   "<p>Fruit hearts make a light snack.</p>",
   "<p>Skewers of heart-shaped watermelon and cantaloupe sit with strawberries and grapes here.</p>",
   "<p>Cut slices and press out hearts with a small cutter.</p>"
  ],
  "key": "vhfood-17"
 },
 {
  "n": 18,
  "title": "Ice Heart Sugar Cookies",
  "paras": [
   "<p>Decorated cookies are the classic gift.</p>",
   "<p>A platter of heart-shaped sugar cookies is decorated with red and pink icing and sprinkles here.</p>",
   "<p>Outline and flood the icing in two steps.</p>"
  ],
  "key": "vhfood-18"
 },
 {
  "n": 19,
  "title": "Stack Red Velvet Brownie Hearts",
  "paras": [
   "<p>Red velvet brownies look dramatic.</p>",
   "<p>Stacks of red velvet brownies are layered with white cream cheese frosting here.</p>",
   "<p>Cut the brownies after chilling for clean edges.</p>"
  ],
  "key": "vhfood-19"
 },
 {
  "n": 20,
  "title": "Dip Red Velvet Heart Cookies in White Chocolate",
  "paras": [
   "<p>White chocolate makes red velvet pop. A plate of red velvet heart cookies is dipped in white chocolate with pink and white sprinkles here.</p>",
   "<p><strong>Quick tip:</strong> Dip half and add sprinkles before it sets.</p>"
  ],
  "key": "vhfood-20"
 },
 {
  "n": 21,
  "title": "Cut Heart-Shaped Rice Krispie Treats",
  "paras": [
   "<p>A drizzle of pink makes cereal treats festive.</p>",
   "<p>Pink-drizzled heart-shaped rice crispy treats with sprinkles sit on parchment here.</p>",
   "<p>Press into a pan and cut with a cutter.</p>"
  ],
  "key": "vhfood-21"
 },
 {
  "n": 22,
  "title": "Layer Heart Chocolates",
  "paras": [
   "<p><strong>Layered chocolates look professional.</strong></p>",
   "<p>Pink and chocolate layered heart-shaped chocolates with sprinkles sit on a pink plate here.</p>",
   "<p>Use a silicone mold and let each layer set.</p>"
  ],
  "key": "vhfood-22"
 },
 {
  "n": 23,
  "title": "Fry Heart-Shaped Churros with Strawberry Dip",
  "paras": [
   "<p>Churros in hearts are a fun dessert.</p>",
   "<p>A plate of heart-shaped churros surrounds a bowl of pink strawberry dip on marble here.</p>",
   "<p>Pipe the dough onto parchment in a heart and freeze before frying.</p>"
  ],
  "key": "vhfood-23"
 },
 {
  "n": 24,
  "title": "Box Heart-Shaped Donuts",
  "paras": [
   "<p>A box of donuts is an easy gift.</p>",
   "<p>A pink box holds heart-shaped glazed donuts with sprinkles beside a glass of milk here. Use a heart donut pan and glaze while warm.</p>"
  ],
  "key": "vhfood-24"
 },
 {
  "n": 25,
  "title": "Fill Heart-Shaped Strawberry Hand Pies",
  "paras": [
   "<p>Hand pies are portable and pretty.</p>",
   "<p>Heart-shaped golden hand pies with vent slits cool on a rack with jam and strawberries here. Cut vent slits and brush with egg wash.</p>"
  ],
  "key": "vhfood-25"
 },
 {
  "n": 26,
  "title": "Spread Chocolate Hazelnut on Puff Pastry Hearts",
  "paras": [
   "<p><strong>Puff pastry and chocolate make a quick dessert.</strong></p>",
   "<p>A plate of golden puff pastry hearts is filled with chocolate spread and drizzled with chocolate here.</p>",
   "<p>Fold and seal before baking.</p>"
  ],
  "key": "vhfood-26"
 },
 {
  "n": 27,
  "title": "Fill Puff Pastry Tarts with Strawberries",
  "paras": [
   "<p>A tart is easy and elegant.</p>",
   "<p>A plate of heart-shaped puff pastry tarts is filled with sliced strawberries and chocolate here.</p>",
   "<p>Prick the center so it doesn't puff too high.</p>"
  ],
  "key": "vhfood-27"
 },
 {
  "n": 28,
  "title": "Pipe Mini Heart Cakes",
  "paras": [
   "<p>Mini cakes feel luxurious.</p>",
   "<p>A plate of small heart-shaped cakes in pink and red buttercream has piped borders here.</p>",
   "<p>Cut hearts from a sheet cake and frost with a piping bag.</p>"
  ],
  "key": "vhfood-28"
 },
 {
  "n": 29,
  "title": "Top Mini Strawberry Cheesecakes with Oreo Crumbs",
  "paras": [
   "<p>No-bake cheesecake is the easiest.</p>",
   "<p>Heart-shaped strawberry cheesecakes with whipped cream and Oreo crumbs sit on a white plate here.</p>",
   "<p>Set the cheesecakes in a mold and chill until firm.</p>"
  ],
  "key": "vhfood-29"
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
<p>Shape does most of the work: a heart cutter makes ordinary food feel like an occasion.</p>
<p>You don't need special skills, just cutters and a few good ingredients.</p>
<p>These 29 ideas cover savory dinners, brunch, snacks and sweets, with the shaping tip for each.</p>
${photo("hero")}

<h2>Five Rules for Heart-Shaped Food</h2>
<p><strong>Buy two cutters.</strong> One large and one small cover almost everything.</p>
<p><strong>Chill dough first.</strong> Cold dough keeps clean edges.</p>
<p><strong>Cut close together.</strong> Leave little waste.</p>
<p><strong>Use parchment.</strong> It keeps shapes from sticking.</p>
<p><strong>Mix sweet and savory.</strong> One of each makes a full spread.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Heart-Shaped Food Mistakes (and Fixes)</h2>
<p><strong>Cutting warm dough.</strong> Chill it first.</p>
<p><strong>Making hearts too small.</strong> Choose a cutter at least three inches wide.</p>
<p><strong>Overfilling.</strong> Leave a border so edges seal.</p>
<p><strong>Skipping the egg wash.</strong> It gives pastry a golden shine.</p>
<p>Pick one savory and one sweet from the list and use the same cutter. A single heart shape across the table makes it feel planned.</p>
`;

module.exports = { body };
