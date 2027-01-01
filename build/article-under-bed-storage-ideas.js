// Body content for "22 Under Bed Storage Ideas That Hide Clutter and Keep the Room Calm". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "under-bed-storage-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "under-bed-storage-ideas-products";

const PHOTOS = {
 "ubs-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/685321268345755608/",
  "label": "Roll a Wooden Drawer Under the Bed for Sweaters",
  "alt": "Wooden drawer on a bed frame pulled out with folded knit sweaters and a woven rug"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/685321268345755608/",
  "label": "Roll a Wooden Drawer Under the Bed for Sweaters",
  "alt": "Wooden drawer on a bed frame pulled out with folded knit sweaters and a woven rug"
 },
 "ubs-02": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1137581187167401173/",
  "label": "Pair Linen Bins with a Rolling Drawer",
  "alt": "Beige linen bins and a small wooden rolling drawer under a bed with white linen bedding"
 },
 "ubs-03": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/961870432941545229/",
  "label": "Place Fabric Boxes Inside a Rolling Drawer",
  "alt": "Wooden rolling drawer under a bed holding two fabric boxes with folded blankets"
 },
 "ubs-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/894034963555169384/",
  "label": "Use a Long Drawer for Shoes",
  "alt": "Long wooden rolling drawer under a bed holding pairs of shoes beside a pair of slippers"
 },
 "ubs-05": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/56435801578233003/",
  "label": "Store Sweaters in Wooden Crates",
  "alt": "Wooden crates holding folded knit sweaters under a bed with white linen and a lamp"
 },
 "ubs-06": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/95631192084341166/",
  "label": "Put Crates on Casters",
  "alt": "Wooden crates on wheels holding rolled clothes under a wood-framed bed"
 },
 "ubs-07": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/228909593558127905/",
  "label": "Slide a Low Rolling Box",
  "alt": "Cream low rolling box with a handle pulled from under a bed with other boxes behind it"
 },
 "ubs-08": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/202943526959785813/",
  "label": "Pack Wicker Baskets in Clear Rolling Bins",
  "alt": "Clear bins on wheels holding wicker baskets, a teddy bear, and folded clothes under a bed"
 },
 "ubs-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1100356121492090894/",
  "label": "Tuck Fabric Bins Under a Low Platform Bed",
  "alt": "Three gray fabric storage bins with handles holding folded clothes under a low platform bed"
 },
 "ubs-10": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/419468152816080259/",
  "label": "Line Gray Drawers Along a Low Bed",
  "alt": "Row of gray fabric drawers under a low bed beside a striped rug"
 },
 "ubs-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1108870739537218152/",
  "label": "Latch Clear Bins for Clothes and Shoes",
  "alt": "Clear plastic bins with latches holding folded clothes and shoes under a white bed"
 },
 "ubs-12": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/1096696946780425766/",
  "label": "Slide Woven Baskets under a Wood Bed",
  "alt": "Two woven baskets with handles under a wooden bed frame on a jute rug"
 },
 "ubs-13": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/224194887696970493/",
  "label": "Label Bins for Pillows and Throws",
  "alt": "Cream fabric bins with paper labels for extra pillows and winter throws under a bed"
 },
 "ubs-14": {
  "w": 720,
  "h": 1036,
  "pin": "https://www.pinterest.com/pin/4607956574607465344/",
  "label": "Divide Rolled Clothes in a Clear Organizer",
  "alt": "Long clear acrylic drawer under a bed holding rolled clothes in divided sections"
 },
 "ubs-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/278660295693709538/",
  "label": "Zip Out-of-Season Clothes into a Canvas Bag",
  "alt": "Large cream canvas storage bag with a zipper under a bed with white bedding"
 },
 "ubs-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1000362136004974961/",
  "label": "Set Up a Craft Station Under the Bed",
  "alt": "Lidded white storage box open to show yarn, paper, jars, and scissors under a bed"
 },
 "ubs-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1106196727264906875/",
  "label": "Divide a Deep Drawer in an Upholstered Bed",
  "alt": "Upholstered bed with a deep drawer pulled out and divided into compartments with sweaters and belts"
 },
 "ubs-18": {
  "w": 400,
  "h": 400,
  "pin": "https://www.pinterest.com/pin/4591912518024247616/",
  "label": "Build Side Drawers into a Platform Bed",
  "alt": "Wooden platform bed with built-in side drawers and a shelf at the headboard"
 },
 "ubs-19": {
  "w": 736,
  "h": 1075,
  "pin": "https://www.pinterest.com/pin/622270873559036592/",
  "label": "Fill Toy Drawers in a Child's Bed",
  "alt": "Wooden bed with two deep drawers pulled out and filled with toys and stuffed animals"
 },
 "ubs-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1088886016587533027/",
  "label": "Lift a Bed Platform for Storage",
  "alt": "Bed with the mattress platform lifted to show a storage space with folded linens and a wicker trunk at the foot"
 },
 "ubs-21": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/783133822755892315/",
  "label": "Combine Drawers and Shelves in the Frame",
  "alt": "Bed frame with drawers along the side and open shelves at the end"
 },
 "ubs-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/214765475988819182/",
  "label": "Build a Library Under the Bed",
  "alt": "Wooden drawers under a bed holding rows of books with labels beside a mug and open books"
 }
};

const PRODUCTS = {
 "ubs-01": [
  {
   "asin": "B0FC6ZNMWJ",
   "title": "2-Pack Wood Under Bed Storage Wood Drawers Organizer with Wheels, Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DNVZY2X5",
   "title": "KITHELP Wooden Under Bed Storage with Wheels",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-02": [
  {
   "asin": "B07R6H4WKL",
   "title": "Onlyeasy Foldable Underbed Bags 2 Pack - Blankets Clothes Comforters",
   "w": 500,
   "h": 499
  },
  {
   "asin": "B0DDPY46NT",
   "title": "KITHELP Under Bed Storage with Wheels",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-03": [
  {
   "asin": "B0F9XTJCRF",
   "title": "Tsinglax 66L 2-Pack,Under Bed Storage with Wheels, 30\" L x 16\" W x 7.5\" H",
   "w": 495,
   "h": 500
  },
  {
   "asin": "B07QNPWVYW",
   "title": "YueYue 4 Pack Small Fabric Storage Box with Lids",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-04": [
  {
   "asin": "B07VBJ5MSH",
   "title": "Onlyeasy Sturdy Under Bed Shoe Storage Organizer, Set of 2, Fit 12 to 24 Pairs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B42B6NZF",
   "title": "Sturdy Clear Shoe Organizer with Magnetic Door, Stackable Shoe Storage Box",
   "w": 395,
   "h": 500
  }
 ],
 "ubs-05": [
  {
   "asin": "B09741J4ML",
   "title": "SENRYEE Farmhouse Antique Black Wooden Crate for storage,Rustic",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BSN9TKDS",
   "title": "Bigant Crate Swivel Caster Wheel Set of 4 Pcs (3 Inches), Accessory for Portability",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-06": [
  {
   "asin": "B0BFVDQ8G2",
   "title": "Frcctre Set of 3 Wood Nesting Storage Crates with Handles, Decorative Farmhouse Wooden C",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B085RQFMYR",
   "title": "ASHGOOB 2\" Caster Wheels Set of 4, Heavy Duty Casters with Brake",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-07": [
  {
   "asin": "B0FX8TRL6Q",
   "title": "AKODENORA Under Bed Shoe Storage 39inch, Extra Long Under Bed Storage with Wheels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B078LVVN9C",
   "title": "Whitmor Rolling White Wire Underbed Cart",
   "w": 500,
   "h": 400
  }
 ],
 "ubs-08": [
  {
   "asin": "B0HKW8DY2S",
   "title": "160 Qt Wheeled Storage Bins, 2 Pack, Clear Plastic with Latching Lids",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FWHPDCLX",
   "title": "Small Wicker Basket for Organizing, Woven Storage Basket Sets of 3",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-09": [
  {
   "asin": "B09TB8WFXC",
   "title": "HomeHacks 3-Pack Clothes Organizer Storage Bags, 35L Storage Bins, Gray",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0711RQMNF",
   "title": "Amazon Basics Collapsible Fabric Storage Cubes Organizer with Handles",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-10": [
  {
   "asin": "B0BCVFGN7M",
   "title": "Lifewit 95L 4 Pack Under Bed Storage Container, Blanket Organizer, Gray",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HGF9ZFX8",
   "title": "3-Inch Structured Low Profile Under Bed Storage, for Under Crib & Couch",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-11": [
  {
   "asin": "B09Q38H2J4",
   "title": "Budding Joy 95L Under Bed Storage Containers, 4 Pack Closet Organizers Grey",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0973DGD8P",
   "title": "Vacuum Storage Bags with Hand Pump, Vacuum Seal Space Saver Bags,20 Combo",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-12": [
  {
   "asin": "B0H7C856GN",
   "title": "Fzixvow Under Bed Storage with Wheels, 1-Pack Rattan-Style Woven Baskets",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CXMBYVZL",
   "title": "3 Natural Wicker Basket Set Rectangular Seagrass Basket, Caramel",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-13": [
  {
   "asin": "B0BCM9YXZS",
   "title": "DECOMOMO Storage Bins, Cube Storage Bin with Labels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BX23W1DD",
   "title": "Mr. Pen- Basket Labels Clip On Set, 32 pcs",
   "w": 417,
   "h": 500
  }
 ],
 "ubs-14": [
  {
   "asin": "B0CKJS1HJC",
   "title": "BINO",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B093C7BZV5",
   "title": "HBlife 6 Pack Closet Organizers and Storage, Clear Shelf Dividers",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-15": [
  {
   "asin": "B0C548Z31S",
   "title": "Canvas Storage Bags for Comforters and Blankets - X-Large Zippered Storage Bags for Blankets",
   "w": 500,
   "h": 375
  },
  {
   "asin": "B0CN5WY711",
   "title": "Soft Canvas Storage Bags with Zipper. Thick Breathable",
   "w": 459,
   "h": 500
  }
 ],
 "ubs-16": [
  {
   "asin": "B0H8SVDGX9",
   "title": "41 Quart Medium Storage Bin, Clear Plastic Underbed Storage",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H82D12VJ",
   "title": "Citylife 2PC Clear Craft Organizers and Storage with 3 Removable Dividers",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-17": [
  {
   "asin": "B0G6FKH8Z6",
   "title": "Budding Joy 80L 2 Pack Adjustable Under Bed Storage with Wheels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B094624Q8Z",
   "title": "SpaceAid Bamboo Drawer Dividers with Inserts and Labels",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-18": [
  {
   "asin": "B0CM6V8QFM",
   "title": "FOUCSSOMEI Under Bed Storage with Wheels for Space-Saving Underbed Drawers",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GWLYN8JD",
   "title": "2-Pack Wood Under Bed Storage Wood Drawers Organizer with Wheels, Black",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-19": [
  {
   "asin": "B0B6FWSTR4",
   "title": "PHINOX Under Bed Storage Container with Wheels,Patterned,Metal,2 Pack,White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07Q425D21",
   "title": "Humble Crew Kids Toy Organizer with 20 Bins, 4 Tier Storage for Playroom",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-20": [
  {
   "asin": "B0CVTXP3N8",
   "title": "AMERLIFE Queen Lift Up Storage Bed Frame, Dark Oak",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DSC3F5CC",
   "title": "165L Handwoven Wicker Storage Basket with Lid, Large Storage Trunk",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-21": [
  {
   "asin": "B0GKMH3NDM",
   "title": "Lifewit Plastic Adhesive Bedside Shelves, Teen Boys Gift Room Decor, Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B393R7ZM",
   "title": "MATIMASU Bedside Shelf for Bed & Bunk Bed Storage Basket Office",
   "w": 500,
   "h": 500
  }
 ],
 "ubs-22": [
  {
   "asin": "B0DRJNRCBH",
   "title": "Hleelomi Under Bed Storage with Wheels, 360° Rotating",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FRXKS1ZJ",
   "title": "5 Tier Rolling Book Cart Multi-Functional Movable Storage Bookshelves",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Roll a Wooden Drawer Under the Bed for Sweaters",
  "paras": [
   "<p>A wooden drawer on wheels is the classic, and it keeps knits in the open air instead of a closet shelf.</p>",
   "<p>A wooden drawer on a bed frame pulls out with folded sweaters and a woven rug beside it.</p>",
   "<p>Fold sweaters into thirds and stack them no more than four high. Add cedar blocks to keep moths away.</p>"
  ],
  "key": "ubs-01"
 },
 {
  "n": 2,
  "title": "Pair Linen Bins with a Rolling Drawer",
  "paras": [
   "<p><strong>Mixing a drawer with bins gives you a place for heavy and soft items.</strong></p>",
   "<p>Beige linen bins sit beside a small wooden rolling drawer under a bed with white linen bedding.</p>",
   "<p>Put heavy things like books in the drawer, and lighter items like blankets in the bins. Use handles on both ends.</p>"
  ],
  "key": "ubs-02"
 },
 {
  "n": 3,
  "title": "Place Fabric Boxes Inside a Rolling Drawer",
  "paras": [
   "<p>A drawer with boxes inside lets you sort by type without buying a new set of drawers.</p>",
   "<p>A wooden rolling drawer holds two fabric boxes with folded blankets under a bed.</p>",
   "<p>Measure the drawer before buying boxes so they fit with a finger's width of space. Label the end of each box.</p>"
  ],
  "key": "ubs-03"
 },
 {
  "n": 4,
  "title": "Use a Long Drawer for Shoes",
  "paras": [
   "<p>A shoe drawer turns a heap of pairs into a tidy lineup.</p>",
   "<p>A long wooden rolling drawer under a bed holds pairs of shoes beside a pair of slippers. Store shoes toe to heel, about eight pairs per drawer, and keep the slippers nearby so you don't have to bend. Clean the soles before they go in.</p>"
  ],
  "key": "ubs-04"
 },
 {
  "n": 5,
  "title": "Store Sweaters in Wooden Crates",
  "paras": [
   "<p>Crates are cheap, stack well and look good peeking out from under a bed.</p>",
   "<p>Wooden crates hold folded knit sweaters under a bed with white linen and a lamp. Sand the edges and add a coat of clear sealer. Use two crates side by side for a full-size bed. Put a sheet of tissue between layers to keep the knit from snagging on the wood.</p>"
  ],
  "key": "ubs-05"
 },
 {
  "n": 6,
  "title": "Put Crates on Casters",
  "paras": [
   "<p><strong>Casters make crates as easy as drawers, and they cost less.</strong></p>",
   "<p>Wooden crates on wheels hold rolled clothes under a wood-framed bed.</p>",
   "<p>Screw four 2-inch casters to each crate. Use locking casters if you have a sloped floor. Casters let you roll a crate out with a foot, which is useful when your hands are full, and crates this size hold about two weeks of folded laundry.</p>"
  ],
  "key": "ubs-06"
 },
 {
  "n": 7,
  "title": "Slide a Low Rolling Box",
  "paras": [
   "<p>A low box with a handle slides out without scraping, and it fits beds with only six inches of clearance.</p>",
   "<p>A cream low rolling box with a handle is pulled from under a bed with other boxes behind it.</p>",
   "<p>Look for a box no taller than 5 inches, and choose one with a lid to keep dust out.</p>"
  ],
  "key": "ubs-07"
 },
 {
  "n": 8,
  "title": "Pack Wicker Baskets in Clear Rolling Bins",
  "paras": [
   "<p>Clear bins let you see what's inside, and the baskets inside keep things sorted.</p>",
   "<p>Clear bins on wheels hold wicker baskets, a teddy bear and folded clothes under a bed.</p>",
   "<p>Use baskets for small items and leave the bins clear. Label with a strip of masking tape and a marker. Because clear bins show dust, wipe the lids every few months, and keep a soft toy or two on top so the whole thing feels like a tidy part of the room.</p>"
  ],
  "key": "ubs-08"
 },
 {
  "n": 9,
  "title": "Tuck Fabric Bins Under a Low Platform Bed",
  "paras": [
   "<p>A low platform bed needs bins that are slim, and fabric ones collapse when empty.</p>",
   "<p>Three gray fabric storage bins with handles hold folded clothes under a low platform bed.</p>",
   "<p>Choose bins with a stiff base so they don't sag. Keep each one about 6 inches tall. Slip the bins in so the handles face out, which lets you pull them with a finger, and vacuum behind them once a month so dust doesn't collect.</p>"
  ],
  "key": "ubs-09"
 },
 {
  "n": 10,
  "title": "Line Gray Drawers Along a Low Bed",
  "paras": [
   "<p>A row of drawers makes the bottom of a bed look built in. A row of gray fabric drawers sits under a low bed beside a striped rug.</p>",
   "<p><strong>Quick tip:</strong> Use drawers in the same color as the bedding skirt. Keep the front edges aligned. A striped rug below pulls the gray in, and matching handles make the drawers look like one system, so the bed appears to have been designed with storage in mind.</p>"
  ],
  "key": "ubs-10"
 },
 {
  "n": 11,
  "title": "Latch Clear Bins for Clothes and Shoes",
  "paras": [
   "<p>A latch keeps dust out, and it makes bins work in a humid room.</p>",
   "<p>Clear plastic bins with latches hold folded clothes and shoes under a white bed.</p>",
   "<p>Use bins 6 to 8 inches deep and leave space between them so you can pull them easily. Fold shoes into pairs with a dryer sheet between them so the bin doesn't smell, and write the season on the lid in marker so you can change the contents in spring and fall.</p>"
  ],
  "key": "ubs-11"
 },
 {
  "n": 12,
  "title": "Slide Woven Baskets under a Wood Bed",
  "paras": [
   "<p><strong>Woven baskets look soft and suit a wood bed.</strong></p>",
   "<p>Two woven baskets with handles sit under a wooden bed frame on a jute rug.</p>",
   "<p>Line them with cloth to protect clothes from snags. Use a basket with a lid for anything dusty. Jute rugs hold dust, so vacuum underneath when you slide the baskets out, and keep the baskets' handles turned outward so you can hook a finger through without bending low.</p>"
  ],
  "key": "ubs-12"
 },
 {
  "n": 13,
  "title": "Label Bins for Pillows and Throws",
  "paras": [
   "<p>Labels are what make storage work, because you can find things without opening every bin.</p>",
   "<p>Cream fabric bins with paper labels hold extra pillows and winter throws under a bed.</p>",
   "<p>Use a label holder on the bin's end and write the content in pencil. Rotate with the seasons. Tuck a lavender sachet into each bin to keep the fabric fresh, and group the bins so the winter ones sit at the back and the lighter throws come to the front in cold months.</p>"
  ],
  "key": "ubs-13"
 },
 {
  "n": 14,
  "title": "Divide Rolled Clothes in a Clear Organizer",
  "paras": [
   "<p>Rolling clothes saves space and a clear organizer shows you everything at once.</p>",
   "<p>A long clear acrylic drawer under a bed holds rolled clothes in divided sections. Roll each item tightly and stand it on its end. Use dividers about 4 inches wide. Because acrylic scratches, slide the organizer gently over a hard floor, and add felt pads to the bottom if your floors are wood. Keep socks in one section and T-shirts in another.</p>"
  ],
  "key": "ubs-14"
 },
 {
  "n": 15,
  "title": "Zip Out-of-Season Clothes into a Canvas Bag",
  "paras": [
   "<p>A zippered bag is the fastest storage, and it flattens when empty.</p>",
   "<p>A large cream canvas storage bag with a zipper sits under a bed with white bedding. Choose canvas, not plastic, so the contents can breathe. Add a cedar sachet for moths. Fold the bag flat when it's empty and slide it between the mattress and the slats, so it doesn't take any space until you need it, and close the zipper slowly to avoid snagging the canvas.</p>"
  ],
  "key": "ubs-15"
 },
 {
  "n": 16,
  "title": "Set Up a Craft Station Under the Bed",
  "paras": [
   "<p><strong>A lidded box turns the space under a bed into a craft closet.</strong></p>",
   "<p>A lidded white storage box is open to show yarn, paper, jars and scissors under a bed.</p>",
   "<p>Use a box about 40 inches long, and keep the most-used items at the front. Small jars hold buttons and pins. Keep sharp scissors in a case, and close the lid fully so the box reads as simple storage when guests visit.</p>"
  ],
  "key": "ubs-16"
 },
 {
  "n": 17,
  "title": "Divide a Deep Drawer in an Upholstered Bed",
  "paras": [
   "<p>A drawer in the bed is the tidiest storage you can have, because it looks like furniture.</p>",
   "<p>An upholstered bed has a deep drawer divided into compartments with sweaters and belts.</p>",
   "<p>Add dividers with adjustable slots and use shallow trays for belts. Keep a lining of soft fabric. A drawer this deep needs a full-extension slide, and the fabric lining prevents scratches on leather belts. Put the heaviest sweaters at the back, and keep scarves rolled on top.</p>"
  ],
  "key": "ubs-17"
 },
 {
  "n": 18,
  "title": "Build Side Drawers into a Platform Bed",
  "paras": [
   "<p>Platform beds hide a lot of storage in their frames.</p>",
   "<p>A wooden platform bed has built-in side drawers and a shelf at the headboard.</p>",
   "<p>Choose full-extension slides so you can reach the back. A headboard shelf holds a lamp and a book. A shelf at the headboard is handy, but keep it light, as anything heavy will shake when the bed moves, and put the most used drawer closest to the wall you can reach easily from the bed.</p>"
  ],
  "key": "ubs-18"
 },
 {
  "n": 19,
  "title": "Fill Toy Drawers in a Child's Bed",
  "paras": [
   "<p>A bed with deep drawers is a good fit for a kid's room.</p>",
   "<p>A wooden bed has two deep drawers pulled out and filled with toys and stuffed animals.</p>",
   "<p>Use soft bins inside the drawers to sort toys by type. Keep the heaviest items at the bottom. Slide the drawers in slowly so small fingers don't get caught, and teach kids to put toys in by color, which makes cleanup quicker and turns it into a small game they can manage on their own.</p>"
  ],
  "key": "ubs-19"
 },
 {
  "n": 20,
  "title": "Lift a Bed Platform for Storage",
  "paras": [
   "<p>A lift-up bed gives you the biggest storage space of all. A bed with the mattress platform lifted shows folded linens and a wicker trunk at the foot.</p>",
   "<p><strong>Quick tip:</strong> Use gas lifts so the platform stays open. Keep linens in bags, and choose a trunk for bulky items. Lift the platform slowly, and make sure nothing sits on top of the mattress when you open it. Put items you use rarely at the bottom, and keep a checklist taped inside the lid.</p>"
  ],
  "key": "ubs-20"
 },
 {
  "n": 21,
  "title": "Combine Drawers and Shelves in the Frame",
  "paras": [
   "<p>Mix drawers with open shelves for the things you use daily.</p>",
   "<p>A bed frame has drawers along the side and open shelves at the end.</p>",
   "<p>Use the shelves for books and a lamp. Keep the drawers for bedding and clothes. Put the shelves at the foot of the bed where they're easy to reach, and use baskets on them to hold small items, so nothing spills out when you make the bed and the shelves look neat.</p>"
  ],
  "key": "ubs-21"
 },
 {
  "n": 22,
  "title": "Build a Library Under the Bed",
  "paras": [
   "<p><strong>A library under the bed is a great option if you have more books than shelves.</strong></p>",
   "<p>Wooden drawers under a bed hold rows of labeled books beside a mug and open books.</p>",
   "<p>Store books upright with the spines out, and label each drawer by genre. Books are heavy, so check your drawer slides can carry at least 50 pounds, and keep a small stool nearby for the times when you need to kneel to find a particular title.</p>"
  ],
  "key": "ubs-22"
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
<p>Under the bed is the largest unused space in most bedrooms. A full-size bed with six inches of clearance hides about 30 cubic feet, roughly the volume of a small closet.</p>
<p>The problem is that most of us fill it with whatever fits and then forget what's there. The twenty-two ideas below organize the space so you can actually find things, with notes on clearances, containers and what belongs where.</p>
${photo("hero")}

<h2>Measure the Clearance First</h2>
<p>Slide a tape measure under the bed from the floor to the lowest part of the frame or slats. Six inches fits flat drawers and zipper bags. Ten to twelve inches takes crates and shoe boxes. Fourteen or more means deep bins.</p>
<p>Note the depth, too. A bed 80 inches long leaves about 30 inches of usable depth from each side, because you have to reach in. Use containers that are 18 to 30 inches long so they slide in easily.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>What Goes Under and What Doesn't</h2>
<p>Under the bed works for things you use seasonally or rarely: sweaters, spare bedding, guest towels, off-season shoes, wrapping paper. It's poor for anything you need weekly, because getting down to reach it becomes a chore.</p>
<p>Avoid storing anything paper-based, like photos or documents, without a sealed lid. Under a bed collects dust and can get damp in humid climates.</p>
<p>Vacuum under the bed when you change the seasons' storage. It's the moment you'll see what you've been keeping, and it's the easiest time to donate what you haven't touched in a year.</p>
`;

module.exports = { body };
