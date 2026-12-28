// Body content for "22 Cute Valentine's Day Treats to Make at Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "cute-valentines-day-treats-to-make";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "cute-valentines-day-treats-to-make-products";

const PHOTOS = {
 "vtreat-01": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/570620215305205970/",
  "label": "Dip Heart Rice Krispie Pops",
  "alt": "Heart-shaped rice cereal treats on sticks, dipped in pink candy and covered in Valentine sprinkles"
 },
 "hero": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/570620215305205970/",
  "label": "Dip Heart Rice Krispie Pops",
  "alt": "Heart-shaped rice cereal treats on sticks, dipped in pink candy and covered in Valentine sprinkles"
 },
 "vtreat-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/68749534081/",
  "label": "Top Pink Cake Pops with a Heart",
  "alt": "Plate of pink cake pops with white drizzle, sprinkles, and a small red heart on top"
 },
 "vtreat-03": {
  "w": 550,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/468867011218954902/",
  "label": "Coat Marshmallow Pops in Sprinkles",
  "alt": "Large marshmallows on straws coated in white chocolate and covered with pink and red sprinkles"
 },
 "vtreat-04": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/371547038003667224/",
  "label": "Dip Marshmallows in Pink and Chocolate",
  "alt": "Plate of marshmallow pops dipped in pink and dark chocolate with sprinkles on a mint green platter"
 },
 "vtreat-05": {
  "w": 1429,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/33354853485679396/",
  "label": "Drizzle Pretzel Rods with Chocolate",
  "alt": "Pretzel rods striped with chocolate and pink drizzle standing in a jar with a red ribbon"
 },
 "vtreat-06": {
  "w": 800,
  "h": 1199,
  "pin": "https://www.pinterest.com/pin/2462974792080389/",
  "label": "Dip Vanilla Wafers in Pink Candy Coating",
  "alt": "Vanilla wafer cookies dipped in pink and white candy coating with Valentine sprinkles"
 },
 "vtreat-07": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/2955556003787546/",
  "label": "Skewer Brownies and Strawberries",
  "alt": "Skewers of brownie squares, strawberries, and marshmallows drizzled with chocolate on a white plate"
 },
 "vtreat-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/50243352086557003/",
  "label": "Break Pink Chocolate Bark",
  "alt": "Plate of pink chocolate bark broken in pieces with candy-coated chocolates and sprinkles"
 },
 "vtreat-09": {
  "w": 736,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/591660469836586963/",
  "label": "Roll Strawberry Cream Truffles",
  "alt": "Chocolate truffles with a strawberry cream center, one cut open, beside fresh strawberries"
 },
 "vtreat-10": {
  "w": 1000,
  "h": 1499,
  "pin": "https://www.pinterest.com/pin/595882594482693982/",
  "label": "Cut Strawberry Chocolate Fudge Squares",
  "alt": "Stack of two-layer fudge squares with pink strawberry fudge on top of chocolate, with chocolate chips"
 },
 "vtreat-11": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/694187730099818239/",
  "label": "Cut Brownies into Hearts",
  "alt": "Dark chocolate brownies cut in heart shapes beside fresh strawberries on parchment"
 },
 "vtreat-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4600075274458482752/",
  "label": "Bake Red Velvet Cheesecake Bites",
  "alt": "Mini red velvet cupcakes with a cheesecake center and a dollop of cherry sauce, one cut in half"
 },
 "vtreat-13": {
  "w": 736,
  "h": 977,
  "pin": "https://www.pinterest.com/pin/4600778981363459904/",
  "label": "Fill Heart Cookies with Raspberry Jam",
  "alt": "Sugar cookies with a heart cut-out filled with red jam and dusted with powdered sugar"
 },
 "vtreat-14": {
  "w": 613,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/223702306483385409/",
  "label": "Make Pink Heart Sandwich Cookies",
  "alt": "Pink and cream heart-shaped sandwich cookies with a filling, beside a small gift tag"
 },
 "vtreat-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/207306389093536416/",
  "label": "Press Chocolate Raspberry Thumbprints",
  "alt": "Pink and chocolate thumbprint cookies filled with ganache, topped with raspberries and sugar hearts"
 },
 "vtreat-16": {
  "w": 564,
  "h": 846,
  "pin": "https://www.pinterest.com/pin/17944098511270548/",
  "label": "Dip Chocolate Chip Cookies in Pink Icing",
  "alt": "Stack of chocolate chip cookies with the bottom half dipped in pink icing and covered in sprinkles"
 },
 "vtreat-17": {
  "w": 720,
  "h": 1080,
  "pin": "https://www.pinterest.com/pin/47147127345855641/",
  "label": "Bake Raspberry White Chocolate Blondies",
  "alt": "Pan of blondies with raspberries and white chocolate drizzle, one square lifted out"
 },
 "vtreat-18": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/173036810678969928/",
  "label": "Layer Strawberry Shortcake Cups",
  "alt": "Clear cups layered with cake, whipped cream, and sliced strawberries, topped with a whole strawberry"
 },
 "vtreat-19": {
  "w": 800,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/106819822409180437/",
  "label": "Pile Berries on Mini Pavlovas",
  "alt": "Mini meringue nest topped with whipped cream, raspberries, blueberries, and strawberries on a white plate"
 },
 "vtreat-20": {
  "w": 735,
  "h": 1103,
  "pin": "https://www.pinterest.com/pin/70437488401147/",
  "label": "Build Mini Fruit Pizzas",
  "alt": "Wooden board of small sugar cookie bases topped with cream cheese frosting, kiwi, berries, and blackberries"
 },
 "vtreat-21": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/41728734045173110/",
  "label": "Glaze Heart Donuts",
  "alt": "Pink-glazed heart-shaped donuts with white drizzle on a pale pink plate"
 },
 "vtreat-22": {
  "w": 700,
  "h": 1050,
  "pin": "https://www.pinterest.com/pin/7388786883964698/",
  "label": "Cook Pink Heart Waffles with Sprinkles",
  "alt": "White plate with pink heart-shaped waffles, white icing drizzle, and heart sprinkles"
 }
};

const PRODUCTS = {
 "vtreat-01": [
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GCBTG2PJ",
   "title": "Pink, Red & White Candy Melts 3 LB, Melting Chocolate Wafers",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-02": [
  {
   "asin": "B0F1FNPQCK",
   "title": "100 Pcs White Lollipop Sticks,6 Inch Paper Cake Pop Sticks,Lollipop",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B006OEYOTO",
   "title": "Wilton Pink Candy Melts Candy, 12 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-03": [
  {
   "asin": "B0DKSH2VCY",
   "title": "Sentovac Valentine Sprinkles Edible Red Pink White Heart Nonpareils",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01LYYI8E1",
   "title": "Merckens White Coating Melting Wafers, 5 lb (80 oz)",
   "w": 500,
   "h": 481
  }
 ],
 "vtreat-04": [
  {
   "asin": "B0GWL7HK14",
   "title": "KTOJOY Paper Straws, 100 Count, Pink Striped, Disposable, 8.26 Inches, for Drinks",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000VDSYJU",
   "title": "Jet-Puffed Marshmallows, 12 oz Bag",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-05": [
  {
   "asin": "B00H3T5DDA",
   "title": "Snyder's of Hanover, Old Fashioned Pretzel Rods, 27 Oz Canister",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DHW5Z36X",
   "title": "Pink Chocolate Melting Wafers, 12 Ounce Bulk Bag, Pink Candy",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-06": [
  {
   "asin": "B0CJ27FB56",
   "title": "NILLA Wafers Cookies, Vanilla Wafers, Family Size, 15 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DMT2VFHS",
   "title": "Valentine Heart Sprinkles for Baking, Pink, Red and White",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-07": [
  {
   "asin": "B0DJQGD1TD",
   "title": "HOPELF 4\" Natural Bamboo Skewers Sticks",
   "w": 500,
   "h": 483
  },
  {
   "asin": "B003PR4CGS",
   "title": "Duncan Hines Brownie Mix, Chewy Fudge, 18.3 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-08": [
  {
   "asin": "B0H2X3C6J1",
   "title": "Melting Chocolate Wafers",
   "w": 419,
   "h": 500
  },
  {
   "asin": "B0D4VWV39X",
   "title": "M&M’S, SNICKERS, SKITTLES & STARBURST Fun Size Variety Pack",
   "w": 381,
   "h": 500
  }
 ],
 "vtreat-09": [
  {
   "asin": "B00BJ5DIDQ",
   "title": "Ateco Spiral Dipping Tool, Large, Stainless Steel",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DJQQMK3C",
   "title": "Ghirardelli Premium Dark Coating Wafers, 5lb Bag",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-10": [
  {
   "asin": "B07PFYT8MC",
   "title": "Reynolds Kitchens Unbleached Parchment Paper Roll, 45sq ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B005IAXZOK",
   "title": "McCormick Strawberry Extract With Other Natural Flavors, 1 fl oz",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-11": [
  {
   "asin": "B0C1NR93QM",
   "title": "SILIVO 2 Pack Heart Shaped Cupcake Pan, Nonstick Heart Shaped Muffin Pans",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0014CSDT8",
   "title": "HERSHEY'S Natural Unsweetened Cocoa Powder Can, 8 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-12": [
  {
   "asin": "B004EBS16G",
   "title": "Wilton Gold Non-Stick Muffin Pan, Made Without PFAS, 24-Cup",
   "w": 500,
   "h": 451
  },
  {
   "asin": "B0C48DC3N1",
   "title": "Betty Crocker Delights Super Moist Red Velvet Cake Mix, 13.25 oz, 12 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-13": [
  {
   "asin": "B0GHP19B25",
   "title": "7 Pack Fondant Pastry Biscuit Molds Heart Cookie Cutter Set Stainless",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00AEDS13G",
   "title": "Stonewall Kitchen Seedless Raspberry Jam, Raspberry Jelly, 12.5 Ounces",
   "w": 358,
   "h": 500
  }
 ],
 "vtreat-14": [
  {
   "asin": "B000VTPFFK",
   "title": "Chefmaster Rose Pink Liqua-Gel® Food Coloring",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CS59KQ52",
   "title": "Ribbli Pink Satin Ribbon 3/8 Inch x 4 Rolls Total 40 Yards- White",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-15": [
  {
   "asin": "B0027ID92E",
   "title": "Ghirardelli, 60% Bittersweet Chocolate Chips, 10 oz",
   "w": 500,
   "h": 278
  },
  {
   "asin": "B091NKW39H",
   "title": "Ice Cream Scoop, 3Pcs Cookie Scoop Set",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-16": [
  {
   "asin": "B0DXMFZ5Z3",
   "title": "Corven Chocolate Melting Wafers Bulk Bag Perfect For Dipping, Deserts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DMT2VFHS",
   "title": "Valentines Sprinkles for Baking, Heart Sprinkles 4.8oz Pink, Red and White",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-17": [
  {
   "asin": "B00008W70H",
   "title": "Farberware Nonstick Bakeware 9-Inch Square Cake Pan, Gray",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000R96FJY",
   "title": "Ghirardelli, Chocolate Chips Classic White, 11 Ounce",
   "w": 500,
   "h": 280
  }
 ],
 "vtreat-18": [
  {
   "asin": "B09K7PSPNZ",
   "title": "Alaeseje 50 Pack 8 oz Clear Plastic Cups with Dome Lids(Hole in the Lid)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000SKM6WM",
   "title": "Reddi-wip Original Whipped Topping Made with Real Cream, 13 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-19": [
  {
   "asin": "B01MUZPEHR",
   "title": "Judee's Gluten Free Complete Meringue Powder Mix - Royal Icing Mix",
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
 "vtreat-20": [
  {
   "asin": "B00DIV61ZG",
   "title": "Betty Crocker Sugar Cookie Mix, Makes 12 2-inch Cookies, 6.25 oz, 9 Pack",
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
 "vtreat-21": [
  {
   "asin": "B0CM6H4W5S",
   "title": "Bakeley Heart Donut Pan",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DHYD8H7F",
   "title": "Chefmaster Strawberry-Flavored Cake Drizzle, Pink Drip Frosting",
   "w": 500,
   "h": 500
  }
 ],
 "vtreat-22": [
  {
   "asin": "B005LJYMPE",
   "title": "Euro Cuisine WM520 Heart Shaped Iron Waffle Maker - Eco-Friendly PTFE",
   "w": 500,
   "h": 394
  },
  {
   "asin": "B0025U73E4",
   "title": "Chefmaster Super Red Liqua-Gel® Food Coloring",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Dip Heart Rice Krispie Pops",
  "paras": [
   "<p>Rice cereal treats are the easiest base.</p>",
   "<p>Heart-shaped rice cereal treats on sticks are dipped in pink candy and covered in sprinkles here.</p>",
   "<p>Press the mixture into a pan and cut hearts with a cutter.</p>"
  ],
  "key": "vtreat-01"
 },
 {
  "n": 2,
  "title": "Top Pink Cake Pops with a Heart",
  "paras": [
   "<p><strong>Cake pops look like candy and taste like cake.</strong></p>",
   "<p>A plate of pink cake pops has white drizzle, sprinkles and a small red heart on top here.</p>",
   "<p>Chill the balls before dipping.</p>"
  ],
  "key": "vtreat-02"
 },
 {
  "n": 3,
  "title": "Coat Marshmallow Pops in Sprinkles",
  "paras": [
   "<p>Marshmallow pops take five minutes.</p>",
   "<p>Large marshmallows on straws are coated in white chocolate and covered with pink and red sprinkles here.</p>",
   "<p>Dip, tap off the excess and sprinkle right away.</p>"
  ],
  "key": "vtreat-03"
 },
 {
  "n": 4,
  "title": "Dip Marshmallows in Pink and Chocolate",
  "paras": [
   "<p>Two coatings give a two-tone effect.</p>",
   "<p>A plate of marshmallow pops is dipped in pink and dark chocolate with sprinkles here. Dip half in each color and let them set.</p>"
  ],
  "key": "vtreat-04"
 },
 {
  "n": 5,
  "title": "Drizzle Pretzel Rods with Chocolate",
  "paras": [
   "<p>Pretzel rods are the easiest gift.</p>",
   "<p>Pretzel rods striped with chocolate and pink drizzle stand in a jar with a red ribbon here. Dip, drizzle and stand them in a jar to set.</p>"
  ],
  "key": "vtreat-05"
 },
 {
  "n": 6,
  "title": "Dip Vanilla Wafers in Pink Candy Coating",
  "paras": [
   "<p><strong>Wafers make quick sandwich-free cookies.</strong></p>",
   "<p>Vanilla wafer cookies are dipped in pink and white candy coating with sprinkles here.</p>",
   "<p>Dip half and sprinkle before the coating sets.</p>"
  ],
  "key": "vtreat-06"
 },
 {
  "n": 7,
  "title": "Skewer Brownies and Strawberries",
  "paras": [
   "<p>Skewers are fun for a party.</p>",
   "<p>Skewers hold brownie squares, strawberries and marshmallows drizzled with chocolate here.</p>",
   "<p>Cut brownies into squares and thread them with fruit.</p>"
  ],
  "key": "vtreat-07"
 },
 {
  "n": 8,
  "title": "Break Pink Chocolate Bark",
  "paras": [
   "<p>Bark needs no special tools.</p>",
   "<p>A plate of pink chocolate bark is broken in pieces with candy-coated chocolates and sprinkles here.</p>",
   "<p>Spread melted chocolate thin and top while soft.</p>"
  ],
  "key": "vtreat-08"
 },
 {
  "n": 9,
  "title": "Roll Strawberry Cream Truffles",
  "paras": [
   "<p>Truffles feel fancy and are simple.</p>",
   "<p>Chocolate truffles have a strawberry cream center, one cut open, beside fresh strawberries here.</p>",
   "<p>Chill the filling until firm and roll into balls.</p>"
  ],
  "key": "vtreat-09"
 },
 {
  "n": 10,
  "title": "Cut Strawberry Chocolate Fudge Squares",
  "paras": [
   "<p>Two-layer fudge looks professional. A stack of two-layer fudge squares has pink strawberry fudge on top of chocolate here.</p>",
   "<p><strong>Quick tip:</strong> Let the first layer set before pouring the second.</p>"
  ],
  "key": "vtreat-10"
 },
 {
  "n": 11,
  "title": "Cut Brownies into Hearts",
  "paras": [
   "<p>A heart cutter turns brownies into dessert.</p>",
   "<p>Dark chocolate brownies cut into hearts sit beside fresh strawberries on parchment here.</p>",
   "<p>Chill the brownies before cutting.</p>"
  ],
  "key": "vtreat-11"
 },
 {
  "n": 12,
  "title": "Bake Red Velvet Cheesecake Bites",
  "paras": [
   "<p><strong>A cheesecake center makes cupcakes special.</strong></p>",
   "<p>Mini red velvet cupcakes have a cheesecake center and a dollop of cherry sauce here.</p>",
   "<p>Spoon cheesecake filling into the center before baking.</p>"
  ],
  "key": "vtreat-12"
 },
 {
  "n": 13,
  "title": "Fill Heart Cookies with Raspberry Jam",
  "paras": [
   "<p>Jam windows make a cookie look special.</p>",
   "<p>Sugar cookies with a heart cut-out are filled with red jam and dusted with sugar here.</p>",
   "<p>Cut the heart from half the cookies and sandwich with jam.</p>"
  ],
  "key": "vtreat-13"
 },
 {
  "n": 14,
  "title": "Make Pink Heart Sandwich Cookies",
  "paras": [
   "<p>Sandwich cookies make a nice gift.</p>",
   "<p>Pink and cream heart-shaped sandwich cookies have a filling beside a small gift here. Use cutters in the same size and fill with buttercream.</p>"
  ],
  "key": "vtreat-14"
 },
 {
  "n": 15,
  "title": "Press Chocolate Raspberry Thumbprints",
  "paras": [
   "<p>Thumbprints are the simplest cookie to fill.</p>",
   "<p>Pink and chocolate thumbprint cookies are filled with ganache and topped with raspberries here. Press the center while the cookie is still warm.</p>"
  ],
  "key": "vtreat-15"
 },
 {
  "n": 16,
  "title": "Dip Chocolate Chip Cookies in Pink Icing",
  "paras": [
   "<p><strong>A simple dip changes a familiar cookie.</strong></p>",
   "<p>A stack of chocolate chip cookies has the bottom half dipped in pink icing and covered in sprinkles here.</p>",
   "<p>Dip half and shake off excess.</p>"
  ],
  "key": "vtreat-16"
 },
 {
  "n": 17,
  "title": "Bake Raspberry White Chocolate Blondies",
  "paras": [
   "<p>Blondies are an easy one-pan treat.</p>",
   "<p>A pan of blondies has raspberries and white chocolate drizzle, one square lifted here.</p>",
   "<p>Fold in raspberries gently so they don't bleed.</p>"
  ],
  "key": "vtreat-17"
 },
 {
  "n": 18,
  "title": "Layer Strawberry Shortcake Cups",
  "paras": [
   "<p>Cups make a dessert you can prep ahead.</p>",
   "<p>Clear cups are layered with cake, whipped cream and sliced strawberries here.</p>",
   "<p>Layer just before serving so the cake doesn't get soggy.</p>"
  ],
  "key": "vtreat-18"
 },
 {
  "n": 19,
  "title": "Pile Berries on Mini Pavlovas",
  "paras": [
   "<p>Pavlova is light and pretty.</p>",
   "<p>A mini meringue nest is topped with whipped cream, raspberries, blueberries and strawberries here.</p>",
   "<p>Bake low and slow, then cool in the oven.</p>"
  ],
  "key": "vtreat-19"
 },
 {
  "n": 20,
  "title": "Build Mini Fruit Pizzas",
  "paras": [
   "<p>Fruit pizzas are a fun party dessert. A wooden board has small sugar cookie bases topped with cream cheese frosting and kiwi here.</p>",
   "<p><strong>Quick tip:</strong> Spread frosting and arrange fruit in a heart.</p>"
  ],
  "key": "vtreat-20"
 },
 {
  "n": 21,
  "title": "Glaze Heart Donuts",
  "paras": [
   "<p>A pink glaze makes a donut Valentine's-ready.</p>",
   "<p>Pink-glazed heart-shaped donuts with white drizzle sit on a pale pink plate here.</p>",
   "<p>Dip the donuts warm and let the glaze set.</p>"
  ],
  "key": "vtreat-21"
 },
 {
  "n": 22,
  "title": "Cook Pink Heart Waffles with Sprinkles",
  "paras": [
   "<p><strong>Heart waffles turn breakfast into a treat.</strong></p>",
   "<p>A white plate has pink heart-shaped waffles with white icing drizzle and heart sprinkles here.</p>",
   "<p>Add a few drops of pink food coloring to the batter.</p>"
  ],
  "key": "vtreat-22"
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
<p>A good Valentine's treat is pretty, easy and doesn't need an oven for every batch.</p>
<p>Dipping, drizzling and sprinkling do most of the decorating.</p>
<p>These 22 ideas cover pops, bark, truffles, cookies and cups, with the one trick that makes each one work.</p>
${photo("hero")}

<h2>Five Rules for Treats That Look Bakery-Made</h2>
<p><strong>Chill before dipping.</strong> Cold treats hold coating better.</p>
<p><strong>Melt chocolate gently.</strong> Use short bursts in the microwave and stir.</p>
<p><strong>Sprinkle quickly.</strong> Add decorations before the coating sets.</p>
<p><strong>Use parchment.</strong> Set dipped treats on parchment so they release cleanly.</p>
<p><strong>Pack with care.</strong> Use liners and small boxes for gifting.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Treat-Making Mistakes (and Fixes)</h2>
<p><strong>Overheating chocolate.</strong> Heat in short bursts and stir between each.</p>
<p><strong>Skipping the chill.</strong> Cold centers are easier to dip.</p>
<p><strong>Adding water to chocolate.</strong> Keep tools completely dry.</p>
<p><strong>Stacking too soon.</strong> Let coatings set fully first.</p>
<p>Choose two treats, make them ahead and pack them with liners. Small and pretty always beats large and rushed.</p>
`;

module.exports = { body };
