// Body content for "18 Indoor Picnic Ideas for Valentine's Day That Feel Special". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-indoor-picnic-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-indoor-picnic-ideas-products";

const PHOTOS = {
 "vindoor-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1086423110155030561/",
  "label": "Build a Blanket Fort with Pizza and Cocoa",
  "alt": "Blanket fort with string lights and cushions, a box of pizza, popcorn, two mugs of cocoa, and a gold crown"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1086423110155030561/",
  "label": "Build a Blanket Fort with Pizza and Cocoa",
  "alt": "Blanket fort with string lights and cushions, a box of pizza, popcorn, two mugs of cocoa, and a gold crown"
 },
 "vindoor-02": {
  "w": 1080,
  "h": 1583,
  "pin": "https://www.pinterest.com/pin/319755642316137569/",
  "label": "Ring a Rug with Fairy Lights",
  "alt": "Living room rug surrounded by fairy lights and candles with a low table of food and cushions"
 },
 "vindoor-03": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/98586679345080131/",
  "label": "Serve a Grazing Board and Champagne",
  "alt": "Gray blanket on the floor with a grazing board, two champagne glasses, a bucket, pillows, and candles"
 },
 "vindoor-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/617204323978278050/",
  "label": "Nest in Burgundy Cushions with Wine",
  "alt": "Pile of burgundy cushions with a board of cheese and crackers, two glasses of wine, and candles"
 },
 "vindoor-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/5840674512182636/",
  "label": "Serve a Bed Tray Picnic",
  "alt": "Wooden tray with food on a fluffy rug beneath a curtain of lights, heart balloons, and a heart garland"
 },
 "vindoor-06": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/1049057306977937722/",
  "label": "Spread Cheese and Fruit on the Living Room Floor",
  "alt": "Wooden tray with cheese, chocolate, and strawberries on a cream rug with candles, roses, and two glasses"
 },
 "vindoor-07": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/936889528744357144/",
  "label": "Pack a Wicker Basket and Scatter Petals",
  "alt": "Blush blanket on a wood floor with a picnic basket, a vase of roses, candles, glasses, and rose petals"
 },
 "vindoor-08": {
  "w": 236,
  "h": 419,
  "pin": "https://www.pinterest.com/pin/4606901051282224512/",
  "label": "Cut a Heart-Shaped Cheese Board",
  "alt": "Wooden heart-shaped board with brie, crackers, strawberries, dark chocolate, and nuts on a pink cloth"
 },
 "vindoor-09": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/4611615760755126784/",
  "label": "Add a Basket and Balloons to a Patterned Rug",
  "alt": "Patterned rug with petals, candles, lanterns, and a wicker basket holding bottles, near a fireplace and balloons"
 },
 "vindoor-10": {
  "w": 1000,
  "h": 1782,
  "pin": "https://www.pinterest.com/pin/4596697563289229696/",
  "label": "Serve Heart Cookies on a Gingham Quilt",
  "alt": "Quilt with a board of cheese and heart cookies on the floor beside pillows, a pouf, and string lights"
 },
 "vindoor-11": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/4591982891865859136/",
  "label": "Set a Charcuterie Board on a Dark Throw",
  "alt": "Large board of meats, cheeses, and fruit on a soft throw among pillows with a lantern and fairy lights"
 },
 "vindoor-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/925278685966521754/",
  "label": "Make Heart Sandwiches and Soup",
  "alt": "Pink gingham cloth with heart-shaped sandwiches, bowls of soup, strawberries, and small salads"
 },
 "vindoor-13": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/60024607528506687/",
  "label": "Serve Pasta on a Low Table",
  "alt": "Low wooden table with two bowls of pasta, a bottle of wine, and glasses surrounded by candles and petals"
 },
 "vindoor-14": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/698550592249696606/",
  "label": "Offer a Heart Cake and Chocolate Strawberries",
  "alt": "Pink heart-shaped cake with macarons, cupcakes, and chocolate-covered strawberries among pink flowers"
 },
 "vindoor-15": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908069922/",
  "label": "Share Bread, Honey and Pears on a Window Seat",
  "alt": "Quilt on a window seat with a loaf of bread, honey, pears, two mugs, and a heart-shaped gift"
 },
 "vindoor-16": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/52495151901088008/",
  "label": "Picnic by the Fire with Sparkling Wine",
  "alt": "White blanket in front of a wood stove with a basket of bread, a bottle of sparkling wine, cheese, and grapes"
 },
 "vindoor-17": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908177637/",
  "label": "Set Pillows and Rugs by the Fireplace",
  "alt": "Stone fireplace with a lit fire, burgundy pillows, a striped blanket, glasses, and a plate of cookies"
 },
 "vindoor-18": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/418201515419765021/",
  "label": "Spread a Rug Picnic Before White Curtains",
  "alt": "Rug with cushions and a low table of food in front of white curtains hung with fairy lights and dried branches"
 }
};

const PRODUCTS = {
 "vindoor-01": [
  {
   "asin": "B0C1267KGP",
   "title": "Pickle & Olive ez clipz- Kids Fort Building Kit- Large Blanket",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BL8H6324",
   "title": "Pickle & Olive ez clipz- Fort Building Kit- Large Lightweight Blanket",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-02": [
  {
   "asin": "B086L5GB3R",
   "title": "Amdrebio Ivory Cream White Round Area Rug 5Ft for Bedroom Living Room Dorm",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D266SGW",
   "title": "Vinkor Flameless Candles Battery Operated Candles Real Wax Pillar LED",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-03": [
  {
   "asin": "B0FHB3HGFV",
   "title": "Acacia Wood Large Charcuterie Board 36x12 Inch with Cheese Knife Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000B90MAI",
   "title": "Winco WB-4 4 Quart Wine Bucket",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-04": [
  {
   "asin": "B0CDDN2S2S",
   "title": "Floor Pillow Large Square Tufted Decorative Cushion 20\" x 20\" Faux",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CSFJR66V",
   "title": "BEDELITE Ribbed Fleece Throw Blanket for Couch, Cream, 50\"x60\"",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-05": [
  {
   "asin": "B0DN6HH7TQ",
   "title": "Fibogollo 2 Pack Bamboo Bed Tray Table with Folding Legs,Breakfast",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HKRBVDL2",
   "title": "Valentines Day Decorations, Red Hearts Garland Banner,Valentines Decor",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-06": [
  {
   "asin": "B0FCMBQFJ7",
   "title": "Fibogollo Set of 2 Acacia Wood Serving Tray with Handles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C6HL8Z43",
   "title": "ProudMoore 10 Pcs Cheese Spreader Knives, Mini Butter Spreader with Wooden Handle",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-07": [
  {
   "asin": "B00RW5VDUC",
   "title": "Wickerwise Small Rectangular Woodchip Picnic Baskets with Double Folding Handles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FC2HQHQ4",
   "title": "Genovega Waterproof Picnic Blanket Beach Outdoor Camping Mat Rug",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-08": [
  {
   "asin": "B0BWRYLHK9",
   "title": "Irenare 6 Pcs Heart Shaped Charcuterie Board and Serving Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01E1PQNXC",
   "title": "Milton's Gourmet Crackers Variety Pack Assorted Flavors 3 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-09": [
  {
   "asin": "B0DHYHHVYJ",
   "title": "Vela Lanterns Decorative Indoor Tall Moroccan Floor Candle Holder, Gold, XL",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GGGM21QD",
   "title": "Jainmy Amber Red 5x7 Area Rugs for Living Room Bedroom",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-10": [
  {
   "asin": "B0DS8VSR97",
   "title": "NSNLGSGC Red Gingham Queen Summer Bedspread Quilt Set",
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
 "vindoor-11": [
  {
   "asin": "B0G64NL1RX",
   "title": "Renmxj Charcuterie Board with Lid, Carbonized Bamboo, Knives Set and Bowls",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D9VDW7N8",
   "title": "blunique Ultra Soft Cozy Faux Fur Throw Blanket, Fuzzy Plush Thick Bubble Blanket",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-12": [
  {
   "asin": "B09N1CBKXM",
   "title": "Heart Cookie Cutter Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09RNFZRWV",
   "title": "Hydrapeak 25oz Stainless Steel Food Jar for Hot & Cold Food (Black)",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-13": [
  {
   "asin": "B0HHCXJBS4",
   "title": "DUMOS Coffee Tables with Storage, Lifting Top for Living Room",
   "w": 500,
   "h": 484
  },
  {
   "asin": "B07RV5CF41",
   "title": "KooK Ceramic Pasta Bowls Set of 4, Large Soup Bowls, Salad Bowls 40oz White",
   "w": 500,
   "h": 457
  }
 ],
 "vindoor-14": [
  {
   "asin": "B0D98143KJ",
   "title": "AOTASO 10 Inch Heart Shaped Cake Pans Silicone for Baking, 2 Pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B099RG6H29",
   "title": "Assorted French Macarons, 12 Pack",
   "w": 500,
   "h": 375
  }
 ],
 "vindoor-15": [
  {
   "asin": "B0BYTF2X6R",
   "title": "GIVAMEIHF 16oz Glass Honey Jar with Wooden Dipper and Lid",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01IR0PHJS",
   "title": "Woolrich Luxury Quilted Throw - Cabin Lifestyle, Patchwork Design All Season",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-16": [
  {
   "asin": "B0BG2JC4GC",
   "title": "FEED GARDEN 3 Panel Fireplace Screen 48\" W x 29\" H,Wrought Iron Spark Guard",
   "w": 500,
   "h": 389
  },
  {
   "asin": "B0G38GW54P",
   "title": "Wine Bag,Insulated Cooler Bag with Wine Glasses Steel Corkscrew",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-17": [
  {
   "asin": "B0C3CG255T",
   "title": "WRENSONGE Soft Throw Blanket for Couch-Cozy Reversible Knitted Blankets",
   "w": 500,
   "h": 488
  },
  {
   "asin": "B0FT821LF3",
   "title": "Bunliuys 2 Pack 18x18 Pillow Cover Velvet Pillow Covers",
   "w": 500,
   "h": 500
  }
 ],
 "vindoor-18": [
  {
   "asin": "B07D5T6DZW",
   "title": "MIULEE 2 Panels White Sheer Curtains for Living Room 54 X 84 Inches",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09H5JZC97",
   "title": "Dried Pampas Grass Decor, 100 Stems Pampas Grass Contains Bunny Tails Dried Flowers",
   "w": 500,
   "h": 433
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Build a Blanket Fort with Pizza and Cocoa",
  "paras": [
   "<p>A fort is the most playful setup.</p>",
   "<p>A blanket fort has string lights, cushions, a box of pizza, popcorn and two mugs of cocoa here.</p>",
   "<p>Drape blankets over chairs and clip with clothespins.</p>"
  ],
  "key": "vindoor-01"
 },
 {
  "n": 2,
  "title": "Ring a Rug with Fairy Lights",
  "paras": [
   "<p><strong>Lights define the picnic area.</strong></p>",
   "<p>A living room rug is surrounded by fairy lights and candles with a low table of food and cushions here.</p>",
   "<p>Lay the lights in a loop around the rug edges.</p>"
  ],
  "key": "vindoor-02"
 },
 {
  "n": 3,
  "title": "Serve a Grazing Board and Champagne",
  "paras": [
   "<p>A board is the easiest main course.</p>",
   "<p>A gray blanket has a grazing board, two champagne glasses, a bucket and pillows here.</p>",
   "<p>Choose a mix of cheese, fruit and crackers.</p>"
  ],
  "key": "vindoor-03"
 },
 {
  "n": 4,
  "title": "Nest in Burgundy Cushions with Wine",
  "paras": [
   "<p>A cushion nest feels cozy.</p>",
   "<p>A pile of burgundy cushions has a board of cheese and crackers, two glasses of wine and candles here. Use a tray to hold glasses steady.</p>"
  ],
  "key": "vindoor-04"
 },
 {
  "n": 5,
  "title": "Serve a Bed Tray Picnic",
  "paras": [
   "<p>A bed tray makes breakfast in bed a picnic.</p>",
   "<p>A wooden tray of food sits on a fluffy rug beneath a curtain of lights, heart balloons and a garland here. Use a rug and add a curtain of lights.</p>"
  ],
  "key": "vindoor-05"
 },
 {
  "n": 6,
  "title": "Spread Cheese and Fruit on the Living Room Floor",
  "paras": [
   "<p><strong>A tray is all you need.</strong></p>",
   "<p>A wooden tray holds cheese, chocolate and strawberries on a cream rug with candles and roses here.</p>",
   "<p>Choose a few cheeses and cut fruit in advance.</p>"
  ],
  "key": "vindoor-06"
 },
 {
  "n": 7,
  "title": "Pack a Wicker Basket and Scatter Petals",
  "paras": [
   "<p>A basket makes it feel like a real picnic.</p>",
   "<p>A blush blanket on a wood floor has a picnic basket, a vase of roses, candles and glasses here.</p>",
   "<p>Scatter petals around the edges.</p>"
  ],
  "key": "vindoor-07"
 },
 {
  "n": 8,
  "title": "Cut a Heart-Shaped Cheese Board",
  "paras": [
   "<p>A heart board makes the food the decor.</p>",
   "<p>A wooden heart-shaped board holds brie, crackers, strawberries, dark chocolate and nuts here.</p>",
   "<p>Use a heart board or a cookie cutter on soft cheese.</p>"
  ],
  "key": "vindoor-08"
 },
 {
  "n": 9,
  "title": "Add a Basket and Balloons to a Patterned Rug",
  "paras": [
   "<p>A patterned rug adds personality.</p>",
   "<p>A patterned rug has petals, candles, lanterns and a wicker basket with bottles near a balloon here.</p>",
   "<p>Tie a few balloons to the basket handle.</p>"
  ],
  "key": "vindoor-09"
 },
 {
  "n": 10,
  "title": "Serve Heart Cookies on a Gingham Quilt",
  "paras": [
   "<p>Gingham and cookies say picnic. A quilt has a board of cheese and heart cookies beside pillows, a pouf and strawberries here.</p>",
   "<p><strong>Quick tip:</strong> Layer a quilt over the rug for extra padding.</p>"
  ],
  "key": "vindoor-10"
 },
 {
  "n": 11,
  "title": "Set a Charcuterie Board on a Dark Throw",
  "paras": [
   "<p>A dark throw makes food pop.</p>",
   "<p>A large board of meats, cheeses and fruit sits on a soft throw among pillows with a lantern here.</p>",
   "<p>Fold the meats and cluster the cheese for height.</p>"
  ],
  "key": "vindoor-11"
 },
 {
  "n": 12,
  "title": "Make Heart Sandwiches and Soup",
  "paras": [
   "<p><strong>Sandwiches and soup is a cozy menu.</strong></p>",
   "<p>A pink gingham cloth has heart-shaped sandwiches, bowls of soup, strawberries and small salads here.</p>",
   "<p>Cut sandwiches with a heart cutter and serve soup in mugs.</p>"
  ],
  "key": "vindoor-12"
 },
 {
  "n": 13,
  "title": "Serve Pasta on a Low Table",
  "paras": [
   "<p>A low table makes pasta feel special.</p>",
   "<p>A low wooden table has two bowls of pasta, wine and glasses surrounded by candles here.</p>",
   "<p>Use shallow bowls and cushions.</p>"
  ],
  "key": "vindoor-13"
 },
 {
  "n": 14,
  "title": "Offer a Heart Cake and Chocolate Strawberries",
  "paras": [
   "<p>A dessert picnic is all sweet.</p>",
   "<p>A pink heart cake sits with macarons, cupcakes and chocolate strawberries among petals here. Use a small cake and pick up macarons from a bakery.</p>"
  ],
  "key": "vindoor-14"
 },
 {
  "n": 15,
  "title": "Share Bread, Honey and Pears on a Window Seat",
  "paras": [
   "<p>A window seat makes a tiny picnic spot.</p>",
   "<p>A quilt on a window seat holds a loaf of bread, honey, pears, two mugs and a heart gift here. Slice the bread and keep honey in a small jar.</p>"
  ],
  "key": "vindoor-15"
 },
 {
  "n": 16,
  "title": "Picnic by the Fire with Sparkling Wine",
  "paras": [
   "<p><strong>A fireside picnic is the coziest.</strong></p>",
   "<p>A white blanket before a wood stove has a basket of bread, a bottle of sparkling wine and glasses here.</p>",
   "<p>Keep food and blankets a safe distance from the fire.</p>"
  ],
  "key": "vindoor-16"
 },
 {
  "n": 17,
  "title": "Set Pillows and Rugs by the Fireplace",
  "paras": [
   "<p>A fireplace sets the mood.</p>",
   "<p>A stone fireplace has a lit fire, burgundy pillows, a striped blanket, glasses and a plate here.</p>",
   "<p>Layer rugs and pillows and keep drinks on a tray.</p>"
  ],
  "key": "vindoor-17"
 },
 {
  "n": 18,
  "title": "Spread a Rug Picnic Before White Curtains",
  "paras": [
   "<p>Curtains and lights make a simple backdrop.</p>",
   "<p>A rug has cushions and a low table of food in front of white curtains hung with fairy lights here.</p>",
   "<p>Hang lights behind the curtains for a glow.</p>"
  ],
  "key": "vindoor-18"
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
<p>An indoor picnic makes a weeknight Valentine's feel like a getaway.</p>
<p>You only need a blanket, soft lighting and food you can eat with your hands.</p>
<p>These 18 ideas cover forts, grazing boards, fireside spreads and desserts, with the setup tips that make each one cozy.</p>
${photo("hero")}

<h2>Five Rules for an Indoor Picnic That Feels Special</h2>
<p><strong>Define the space.</strong> A rug or blanket marks the picnic area.</p>
<p><strong>Use low light.</strong> Candles, lamps and fairy lights.</p>
<p><strong>Make food finger-friendly.</strong> Boards, sandwiches and bites.</p>
<p><strong>Add cushions.</strong> Sitting on the floor needs padding.</p>
<p><strong>Keep drinks stable.</strong> Use a tray or low table.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Indoor Picnic Mistakes (and Fixes)</h2>
<p><strong>Skipping padding.</strong> Add cushions or a thick rug.</p>
<p><strong>Using real candles near fabric.</strong> LED candles are safer.</p>
<p><strong>Overloading the spread.</strong> Choose a few good items.</p>
<p><strong>Forgetting napkins.</strong> Finger food needs plenty.</p>
<p>Pick a spot, add soft light and put out a board. The best picnics are simple enough that you can relax once you sit down.</p>
`;

module.exports = { body };
