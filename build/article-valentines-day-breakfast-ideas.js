// Body content for "18 Valentine's Day Breakfast Ideas for a Sweet Start". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-breakfast-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-breakfast-ideas-products";

const PHOTOS = {
 "vbrk-01": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/976929344221207438/",
  "label": "Stack Strawberry Pancakes with Whipped Cream",
  "alt": "Tall stack of pancakes with strawberry syrup, whipped cream, and heart sprinkles on a white plate"
 },
 "hero": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/976929344221207438/",
  "label": "Stack Strawberry Pancakes with Whipped Cream",
  "alt": "Tall stack of pancakes with strawberry syrup, whipped cream, and heart sprinkles on a white plate"
 },
 "vbrk-02": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1038220520373076773/",
  "label": "Cook Red Velvet Waffles",
  "alt": "Stack of red velvet waffles with cream cheese drizzle, strawberries, blueberries, and raspberries"
 },
 "vbrk-03": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1134344224940991195/",
  "label": "Roll Chocolate Strawberry Crepes",
  "alt": "Crepe rolled around cream and sliced strawberries with a chocolate drizzle and powdered sugar"
 },
 "vbrk-04": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4603312213867576128/",
  "label": "Bake Strawberry Cheesecake French Toast",
  "alt": "Stack of French toast with melted cream filling and sliced strawberries on a white plate"
 },
 "vbrk-05": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/244461086018799993/",
  "label": "Build a Pancake and Bacon Platter",
  "alt": "Wooden platter with mini pancakes, bacon, strawberries, a waffle, and a pitcher of syrup"
 },
 "vbrk-06": {
  "w": 896,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/65231894599880711/",
  "label": "Stack Mini Pancakes with Raspberries",
  "alt": "Three small stacks of mini pancakes with cream and raspberries, topped with heart picks"
 },
 "vbrk-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1080512135613446018/",
  "label": "Roll Strawberry Crepes with Chocolate",
  "alt": "Plate of rolled crepes filled with strawberries and drizzled with chocolate beside fresh strawberries"
 },
 "vbrk-08": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908072848/",
  "label": "Bake Strawberry Cinnamon Rolls",
  "alt": "Baking dish of pink cinnamon rolls with strawberry filling and white icing"
 },
 "vbrk-09": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/444167582029125929/",
  "label": "Bake Raspberry White Chocolate Muffins",
  "alt": "Two bakery-style muffins with raspberries and white chocolate chips"
 },
 "vbrk-10": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/404479610307859950/",
  "label": "Fill Croissants with Strawberry Cream",
  "alt": "Tray of croissants filled with whipped cream and sliced strawberries and dusted with powdered sugar"
 },
 "vbrk-11": {
  "w": 896,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/65231894599880716/",
  "label": "Spread Pink Cream Cheese on Bagels",
  "alt": "Plate of toasted bagels with pink cream cheese topped with strawberry slices"
 },
 "vbrk-12": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1038220520373352825/",
  "label": "Bake Heart Pizzas with Breadsticks",
  "alt": "Wooden board with heart-shaped pepperoni pizzas, a bowl of sauce, and breadsticks"
 },
 "vbrk-13": {
  "w": 1200,
  "h": 1680,
  "pin": "https://www.pinterest.com/pin/2040762328609935/",
  "label": "Plate a Heart Waffle Breakfast Board",
  "alt": "Board of mini heart waffles with scrambled eggs, bacon, berries, chocolate chips, and syrup in heart-shaped bowls"
 },
 "vbrk-14": {
  "w": 896,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/65231894599880728/",
  "label": "Cook Heart-Shaped Breakfast Quesadillas",
  "alt": "Pink plate with heart-shaped quesadillas filled with egg and cheese, served with strawberries and cilantro"
 },
 "vbrk-15": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/289145238597384922/",
  "label": "Bake Heart-Shaped Veggie Egg Bites",
  "alt": "Plate of heart-shaped egg bites with cheese, peppers, and cucumber, garnished with parsley"
 },
 "vbrk-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1084241679073271906/",
  "label": "Top a Strawberry Smoothie Bowl",
  "alt": "Pink smoothie bowl topped with sliced strawberries, granola, and dried rose petals"
 },
 "vbrk-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4598597529538799680/",
  "label": "Layer Strawberry Banana Parfaits",
  "alt": "Cups of yogurt layered with strawberries, banana slices, granola, and sprinkles on a heart-printed cloth"
 },
 "vbrk-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4609504701171644992/",
  "label": "Prep Strawberry Overnight Oats",
  "alt": "Bowl of pink overnight oats with strawberry pieces, with bowls of oats, milk, yogurt, and chia seeds"
 }
};

const PRODUCTS = {
 "vbrk-01": [
  {
   "asin": "B0C4Z39TK9",
   "title": "Chefman XL Electric Griddle with Removable Temperature Control",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DKSH2VCY",
   "title": "Sentovac Valentine Sprinkles Edible Red Pink White Heart Nonpareils",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-02": [
  {
   "asin": "B06XJJDCQQ",
   "title": "My Favorite Red Velvet Pancake Mix 24 oz each (1 Item Per Order, not per case)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0883QFRSC",
   "title": "Amazon Grocery, Cream Cheese, 8 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-03": [
  {
   "asin": "B08RMXBJNQ",
   "title": "SENSARTE 10 Inch Nonstick Crepe Pan Granite Coating Pancake Pan Gray",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08HPBF5B2",
   "title": "DaVinci Gourmet Chocolate Sauce, 64 Fluid Ounces (Pack of 1)",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-04": [
  {
   "asin": "B07QYWT4MF",
   "title": "Nature's Own Perfectly Crafted Brioche Style Bread, Thick Sliced Non-GMO Brioche Bread",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01LWL5174",
   "title": "Philadelphia Cream Cheese, 2 Blocks Original, 8 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-05": [
  {
   "asin": "B08J8DFPRF",
   "title": "GoodCook Nonstick Carbon Steel Baking Pan & Raised Wire Rack, 15x10.5-Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B005HI55CS",
   "title": "Hidden Springs Maple Organic Vermont Maple Syrup, Grade A Dark Robust (Formerly Grade B)",
   "w": 375,
   "h": 500
  }
 ],
 "vbrk-06": [
  {
   "asin": "B0G4W8C4MP",
   "title": "sykexonm 2PCS Pancake Batter Dispenser Bottle for Mixing and Pouring",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BLNG2S1D",
   "title": "100 Pcs Bamboo Cocktail Picks Toothpicks for Appetizers, 4.7 Inch Cyan",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-07": [
  {
   "asin": "B09PN9S9D4",
   "title": "Amazon Grocery, Hazelnut Spread With Cocoa, 26.5 oz",
   "w": 387,
   "h": 500
  },
  {
   "asin": "B00YGQIGFA",
   "title": "Westmark Crepe Spatula",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-08": [
  {
   "asin": "B000PU3P5M",
   "title": "Pillsbury Cinnamon Rolls with Original Icing, Holiday Baking, 8 Ct, 12.4 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0005Z69GY",
   "title": "Polaner Preserves, Strawberry, 32 Ounce",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-09": [
  {
   "asin": "B0026RHIBE",
   "title": "GoodCook Nonstick Steel Jumbo Texas Muffin Pan, 6-Cup, Gray",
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
 "vbrk-10": [
  {
   "asin": "B07QH9R3DQ",
   "title": "Whole Foods Market, Butter Croissant, Large 4 Count, 9 Ounce",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D1L323BF",
   "title": "Amazon Grocery, Powdered Sugar, 2lb",
   "w": 500,
   "h": 284
  }
 ],
 "vbrk-11": [
  {
   "asin": "B0GDC55JRN",
   "title": "Thomas' Plain Bagels, 6 Count, 18 oz",
   "w": 170,
   "h": 500
  },
  {
   "asin": "B000PXZZM0",
   "title": "Philadelphia Whipped Cream Cheese Spread, Original, 8 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-12": [
  {
   "asin": "B000SKPEO4",
   "title": "Pillsbury Classic Pizza Crust, Pizza Dough, Holiday Baking, 13.8 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000Q3E552",
   "title": "HORMEL Original Pepperoni Slices, Pizza Toppings, 6 Oz (1 Ct)",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-13": [
  {
   "asin": "B07MY24CML",
   "title": "Dash Heart Mini Waffle Maker, 4-Inch Nonstick Cooking Surface, Red",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09TFF1HWH",
   "title": "WHJY Pink Love Heart Shaped Ceramic Bowl Set of 6, Contemporary Porcelain Side Dishes",
   "w": 500,
   "h": 400
  }
 ],
 "vbrk-14": [
  {
   "asin": "B0019FJGN2",
   "title": "Mission Burrito Flour Tortillas, Large Size, 8 Count, Trans Fat Free",
   "w": 437,
   "h": 500
  },
  {
   "asin": "B0BZCF3SW3",
   "title": "Heart Cookie Cutter Set Large/Small/Mini - 5 Inch, 4 Inch, 3 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-15": [
  {
   "asin": "B0HN19MRVT",
   "title": "Heart Shaped Silicone Muffin Pans for Baking, Valentines Baking Molds",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B001K26ZPG",
   "title": "Wilton Gold Non-Stick Muffin Pan, Made Without PFAS, 12-Cup",
   "w": 500,
   "h": 500
  }
 ],
 "vbrk-16": [
  {
   "asin": "B00EI7DPI0",
   "title": "Hamilton Beach Power Elite Blender For Smoothies With Wave Action System",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BVT37H4W",
   "title": "Nature Valley Oats & Honey Protein Granola, Family Size, 17 oz",
   "w": 421,
   "h": 500
  }
 ],
 "vbrk-17": [
  {
   "asin": "B09MHBPRLQ",
   "title": "50 Pack 5 oz Plastic Dessert Cups with Spoons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D7J7D44Q",
   "title": "365 By Whole Foods Market, Greek Yogurt, Nonfat Vanilla, 32 Ounce",
   "w": 431,
   "h": 500
  }
 ],
 "vbrk-18": [
  {
   "asin": "B07GX3Y4WZ",
   "title": "Ball Mason Wide Mouth Jars with Lids and Bands, Set of 4",
   "w": 500,
   "h": 203
  },
  {
   "asin": "B00MPQ5ZOS",
   "title": "BBF Organic Chia Seeds 32 Oz, Omega-3 & Fiber, Pudding, Smoothies, Oatmeal",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Stack Strawberry Pancakes with Whipped Cream",
  "paras": [
   "<p>A tall stack is the headline breakfast.</p>",
   "<p>A tall stack of pancakes has strawberry syrup, whipped cream and heart sprinkles here.</p>",
   "<p>Keep pancakes warm in a low oven until the stack is done.</p>"
  ],
  "key": "vbrk-01"
 },
 {
  "n": 2,
  "title": "Cook Red Velvet Waffles",
  "paras": [
   "<p><strong>Red velvet waffles feel like dessert.</strong></p>",
   "<p>A stack of red velvet waffles has cream cheese drizzle, strawberries and blueberries here.</p>",
   "<p>Add cocoa and red coloring to the batter.</p>"
  ],
  "key": "vbrk-02"
 },
 {
  "n": 3,
  "title": "Roll Chocolate Strawberry Crepes",
  "paras": [
   "<p>Crepes look fancy and cook fast.</p>",
   "<p>A crepe is rolled around cream and sliced strawberries with chocolate drizzle here.</p>",
   "<p>Make crepes ahead and fill just before serving.</p>"
  ],
  "key": "vbrk-03"
 },
 {
  "n": 4,
  "title": "Bake Strawberry Cheesecake French Toast",
  "paras": [
   "<p>French toast stuffed with cheesecake is rich.</p>",
   "<p>A stack of French toast has melted cream filling and sliced strawberries here. Use thick bread and fill with cream cheese.</p>"
  ],
  "key": "vbrk-04"
 },
 {
  "n": 5,
  "title": "Build a Pancake and Bacon Platter",
  "paras": [
   "<p>A platter lets you share.</p>",
   "<p>A wooden platter holds mini pancakes, bacon, strawberries, a waffle and a pitcher of syrup here. Cook bacon in the oven for hands-free results.</p>"
  ],
  "key": "vbrk-05"
 },
 {
  "n": 6,
  "title": "Stack Mini Pancakes with Raspberries",
  "paras": [
   "<p><strong>Mini pancakes look dainty.</strong></p>",
   "<p>Three small stacks of mini pancakes have cream and raspberries topped with heart sprinkles here.</p>",
   "<p>Use a spoon to drop small rounds.</p>"
  ],
  "key": "vbrk-06"
 },
 {
  "n": 7,
  "title": "Roll Strawberry Crepes with Chocolate",
  "paras": [
   "<p>Rolled crepes make a pretty plate.</p>",
   "<p>A plate of rolled crepes is filled with strawberries and drizzled with chocolate here.</p>",
   "<p>Roll while warm and slice on the diagonal.</p>"
  ],
  "key": "vbrk-07"
 },
 {
  "n": 8,
  "title": "Bake Strawberry Cinnamon Rolls",
  "paras": [
   "<p>Strawberry rolls are a warm surprise.</p>",
   "<p>A baking dish of pink cinnamon rolls has strawberry filling and white icing here.</p>",
   "<p>Assemble the night before and bake in the morning.</p>"
  ],
  "key": "vbrk-08"
 },
 {
  "n": 9,
  "title": "Bake Raspberry White Chocolate Muffins",
  "paras": [
   "<p>Bakery-style muffins are an easy brunch.</p>",
   "<p>Two bakery-style muffins have raspberries and white chocolate chips here.</p>",
   "<p>Fold in raspberries gently.</p>"
  ],
  "key": "vbrk-09"
 },
 {
  "n": 10,
  "title": "Fill Croissants with Strawberry Cream",
  "paras": [
   "<p>Filled croissants are a quick pastry. A tray of croissants is filled with whipped cream and sliced strawberries and dusted with sugar here.</p>",
   "<p><strong>Quick tip:</strong> Slice and fill just before serving.</p>"
  ],
  "key": "vbrk-10"
 },
 {
  "n": 11,
  "title": "Spread Pink Cream Cheese on Bagels",
  "paras": [
   "<p>Pink cream cheese looks sweet.</p>",
   "<p>A plate of toasted bagels has pink cream cheese topped with strawberry slices here.</p>",
   "<p>Blend strawberries into cream cheese for color.</p>"
  ],
  "key": "vbrk-11"
 },
 {
  "n": 12,
  "title": "Bake Heart Pizzas with Breadsticks",
  "paras": [
   "<p><strong>A savory breakfast is a nice change.</strong></p>",
   "<p>A board has heart-shaped pepperoni pizzas, a bowl of sauce and breadsticks here.</p>",
   "<p>Use a heart cutter on pizza dough.</p>"
  ],
  "key": "vbrk-12"
 },
 {
  "n": 13,
  "title": "Plate a Heart Waffle Breakfast Board",
  "paras": [
   "<p>A board lets everyone pick.</p>",
   "<p>A board of mini heart waffles has scrambled eggs, bacon, berries and chocolate chips here.</p>",
   "<p>Keep each item in its own section.</p>"
  ],
  "key": "vbrk-13"
 },
 {
  "n": 14,
  "title": "Cook Heart-Shaped Breakfast Quesadillas",
  "paras": [
   "<p>Quesadillas make a savory heart.</p>",
   "<p>A pink plate has heart-shaped quesadillas filled with egg and cheese and served with salsa here. Cut with a cutter after cooking.</p>"
  ],
  "key": "vbrk-14"
 },
 {
  "n": 15,
  "title": "Bake Heart-Shaped Veggie Egg Bites",
  "paras": [
   "<p>Egg bites are a high-protein start.</p>",
   "<p>A plate of heart-shaped egg bites has cheese, peppers and cucumber here. Use a heart silicone mold and bake until set.</p>"
  ],
  "key": "vbrk-15"
 },
 {
  "n": 16,
  "title": "Top a Strawberry Smoothie Bowl",
  "paras": [
   "<p><strong>A smoothie bowl is a light breakfast.</strong></p>",
   "<p>A pink smoothie bowl is topped with sliced strawberries, granola and dried rose petals here.</p>",
   "<p>Freeze fruit for a thick base.</p>"
  ],
  "key": "vbrk-16"
 },
 {
  "n": 17,
  "title": "Layer Strawberry Banana Parfaits",
  "paras": [
   "<p>Parfaits are quick and pretty.</p>",
   "<p>Cups of yogurt are layered with strawberries, banana slices, granola and sprinkles here.</p>",
   "<p>Layer just before serving to keep granola crisp.</p>"
  ],
  "key": "vbrk-17"
 },
 {
  "n": 18,
  "title": "Prep Strawberry Overnight Oats",
  "paras": [
   "<p>Overnight oats are ready when you wake.</p>",
   "<p>A bowl of pink overnight oats has strawberry pieces beside bowls of oats, milk and yogurt here.</p>",
   "<p>Mix the night before and add fruit in the morning.</p>"
  ],
  "key": "vbrk-18"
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
<p>A Valentine's breakfast is the easiest way to make the day start well.</p>
<p>Strawberries, pink touches and a heart shape are all it needs.</p>
<p>These 18 ideas cover pancakes, waffles, pastries, savory plates and no-cook options, with the prep tip for each.</p>
${photo("hero")}

<h2>Five Rules for a Valentine's Breakfast</h2>
<p><strong>Prep the night before.</strong> Slice fruit and mix batter ahead.</p>
<p><strong>Use one color theme.</strong> Pink and red look festive.</p>
<p><strong>Serve on a tray.</strong> It turns breakfast into a gift.</p>
<p><strong>Add one fresh flower.</strong> A single bloom finishes the plate.</p>
<p><strong>Keep the portions small.</strong> Two treats beat a pile.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Breakfast Mistakes (and Fixes)</h2>
<p><strong>Cooking everything at once.</strong> Pick one hot dish and one cold dish.</p>
<p><strong>Burning the first pancake.</strong> Heat the pan evenly and test first.</p>
<p><strong>Cutting fruit too early.</strong> Slice strawberries last.</p>
<p><strong>Forgetting drinks.</strong> Have coffee ready first.</p>
<p>Choose one hot dish, one fruit and a drink on a tray. Simple, pink and made with care is all breakfast needs.</p>
`;

module.exports = { body };
