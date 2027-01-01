// Body content for "23 Cafe Curtains in the Kitchen Ideas That Add Charm and Keep the Light". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "cafe-curtains-in-the-kitchen-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "cafe-curtains-in-the-kitchen-ideas-products";

const PHOTOS = {
 "cafe-01": {
  "w": 1600,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/4606549210812860992/",
  "label": "Hang Green Gingham with a Scalloped Edge",
  "alt": "Green and white gingham cafe curtain with button tabs in a kitchen with open shelves"
 },
 "hero": {
  "w": 1600,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/4606549210812860992/",
  "label": "Hang Green Gingham with a Scalloped Edge",
  "alt": "Green and white gingham cafe curtain with button tabs in a kitchen with open shelves"
 },
 "cafe-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/426293920954502900/",
  "label": "Mix Brown Gingham with a Ruffled Valance",
  "alt": "Brown and white gingham cafe curtains with a ruffled valance on a wood-framed window"
 },
 "cafe-03": {
  "w": 1429,
  "h": 2457,
  "pin": "https://www.pinterest.com/pin/414401603221874129/",
  "label": "Pair Blue Gingham with Sage Cabinets",
  "alt": "Blue gingham cafe curtains with a ruffle in a window above a sink and sage green cabinets"
 },
 "cafe-04": {
  "w": 672,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1000643610981594783/",
  "label": "Top a Wooden Window with a Scalloped Check Valance",
  "alt": "Black and white check valance with a scalloped red edge above a wooden window"
 },
 "cafe-05": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/486811040996035912/",
  "label": "Brighten a Kitchen with Yellow Gingham",
  "alt": "Yellow gingham curtains with a ruffled valance above a sink with yellow tulips"
 },
 "cafe-06": {
  "w": 640,
  "h": 961,
  "pin": "https://www.pinterest.com/pin/914862421989620/",
  "label": "Frame a Green Window with Floral Scallops",
  "alt": "Floral cafe curtains with scalloped edges against a green window frame"
 },
 "cafe-07": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/222365300350495914/",
  "label": "Brighten a Sunny Corner with Red and Yellow Florals",
  "alt": "Cafe curtains with red and yellow flowers on a cream ground in a sunny kitchen"
 },
 "cafe-08": {
  "w": 1856,
  "h": 2165,
  "pin": "https://www.pinterest.com/pin/4606689914215030080/",
  "label": "Trim Blue Floral Curtains with Tassels",
  "alt": "Blue cafe curtains with white flowers and a tassel hem above a wood sill with plants"
 },
 "cafe-09": {
  "w": 960,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/70157706734557717/",
  "label": "Gather Pale Blue-Green Panels",
  "alt": "Pale blue-green curtains with a gathered heading and wooden chairs in the foreground"
 },
 "cafe-10": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1055599909710831/",
  "label": "Edge Wildflowers with Navy Scallops",
  "alt": "Cafe curtains with a wildflower print and navy scalloped edges in a sunny window"
 },
 "cafe-11": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/40039884186890875/",
  "label": "Tie Back Tall Floral Panels",
  "alt": "Tall floral curtains tied back with a cord at a window with a small sink"
 },
 "cafe-12": {
  "w": 768,
  "h": 1333,
  "pin": "https://www.pinterest.com/pin/703756189170748/",
  "label": "Soften the Sink with Pastel Florals and a Valance",
  "alt": "Pastel floral curtains and a ruffled valance on a window beside a sink"
 },
 "cafe-13": {
  "w": 1314,
  "h": 1971,
  "pin": "https://www.pinterest.com/pin/15058980001177188/",
  "label": "Hang Yellow Block-Print Flowers",
  "alt": "Cream cafe curtains with a yellow block-print flower pattern and a ruffled top"
 },
 "cafe-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/22306960651426521/",
  "label": "Mix Striped Cotton with Small Flower Sprigs",
  "alt": "Striped cotton cafe curtains with small flower sprigs and a ruffled top beside a rattan chair"
 },
 "cafe-15": {
  "w": 736,
  "h": 916,
  "pin": "https://www.pinterest.com/pin/143059725661328667/",
  "label": "Use Green Stripes on White",
  "alt": "White cafe curtains with vertical green stripes in a cottage kitchen window"
 },
 "cafe-16": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/202310208259053333/",
  "label": "Hang Sheer White Linen Over a Farmhouse Sink",
  "alt": "Sheer white cafe curtains on a brass rod above a white farmhouse sink with a pitcher of greenery"
 },
 "cafe-17": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/453878468720624297/",
  "label": "Pair Lace with a Tied-Back Gingham Panel",
  "alt": "Lace window curtain beside a gingham panel tied back in a bright kitchen"
 },
 "cafe-18": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/470837336068054961/",
  "label": "Drop a Crochet Lace Valance over Hydrangeas",
  "alt": "Cream crochet lace valance across the top of a window above white hydrangeas"
 },
 "cafe-19": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/222365300350959144/",
  "label": "Pair Leaf Print with Sage Trim",
  "alt": "Cream curtains with a leaf print and ruffled hem beside a sage green window frame"
 },
 "cafe-20": {
  "w": 1000,
  "h": 1523,
  "pin": "https://www.pinterest.com/pin/1107533733415123021/",
  "label": "Embroider Lemons on the Hem",
  "alt": "Cream crochet cafe curtains with yellow lemons along the hem above a window sill with lemons in a bowl"
 },
 "cafe-21": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/222365300350495939/",
  "label": "Tie Natural Linen to the Sides",
  "alt": "Natural linen curtains tied back at the sides of a window above a farmhouse sink"
 },
 "cafe-22": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/238057530299811344/",
  "label": "Go Black with Sheer Cafe Curtains",
  "alt": "Sheer black cafe curtains with a valance above a stainless steel sink"
 },
 "cafe-23": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1126181450633219004/",
  "label": "Frame an Herb Sill with Soft Green Curtains",
  "alt": "Light green cafe curtains above a sill full of potted herbs and a cutting board"
 }
};

const PRODUCTS = {
 "cafe-01": [
  {
   "asin": "B0FMJGXDP8",
   "title": "NICETOWN Sheer Sage Green Linen Gingham Print Cafe Curtain, 30×36, 2 Panels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DB8YXFX3",
   "title": "Archaeo Cotton Blend Button Tab Top Curtains, Cafe Curtain Pair, 54\" x 36, Camel",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-02": [
  {
   "asin": "B0HGQV3DPT",
   "title": "Flutesan Light Brown Gingham Ruffled Valance for Windows Curtains Linen",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09G2G8BMB",
   "title": "Taupe White Buffalo Check Kitchen Tier Curtains for Basement Laundry 26x36",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-03": [
  {
   "asin": "B0HN1ZVWX3",
   "title": "ColorBird Cafe Curtains Kitchen Blue Striped with Gingham Ruffle",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00JCG1V42",
   "title": "Blue Dish Towels 12 Pack, 15x25 Inch 100% Ring Spun Cotton Kitchen Towels",
   "w": 400,
   "h": 500
  }
 ],
 "cafe-04": [
  {
   "asin": "B082B6NCBN",
   "title": "WOSIBO 2 Pack Buffalo Check Plaid Window Valances White and Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BF5KY35M",
   "title": "Jola's House 2 Pack Burlap Window Curtain Valances Farmhouse Style",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-05": [
  {
   "asin": "B0HCJ6GG8M",
   "title": "Yearn Jear Yellow Gingham Kitchen Curtains Valances Set,Modern",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CGWJ6GBB",
   "title": "DILATATA Artificial Yellow Tulips in Vase with Faux Water 6\" Real",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-06": [
  {
   "asin": "B0CHRRXLKB",
   "title": "jinchan Linen Cafe Curtains 36 in Green Floral Farmhouse Tier 2 Panels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F152PX46",
   "title": "AIZESI Spring Tension Curtain Rods Short Tension Rod (White,28\" to 48\"-1Pcs)",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-07": [
  {
   "asin": "B0D6W7ZHL3",
   "title": "oolygoo Red Boho Floral Small Kitchen Curtains Watercolor Flower",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CNLL2R7L",
   "title": "NIRMAN FRUIT BOWL Mango Wood Round Shaped Serving Bowl",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-08": [
  {
   "asin": "B0GLGC627R",
   "title": "Yinhua Boho Kitchen Curtains 36 Inch Length Vintage Linen Cafe",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CPPXTHHZ",
   "title": "10 Yards Boho Long Fringe Trim 2.3'' Wide Sewing Fringe Trim Cotton",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-09": [
  {
   "asin": "B0C6HTJGS7",
   "title": "Chyhomenyc Short Half Window Curtain Tier 36 Inch, Sage Green, 2PCS",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08B555PFG",
   "title": "AMZSEVEN 40 Pack Metal Curtain Rings with Clips, 1.26 in ID, Black",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-10": [
  {
   "asin": "B06XNNZ922",
   "title": "VHC Brands Navy Star Scalloped Kitchen Window Curtains, Prairie Swag Set of 2, 36x36x18",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07ZPKZC6M",
   "title": "No. 918 Mariela Floral Trim Semi-Sheer Rod Pocket Kitchen Curtain Valance and Tiers Set",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-11": [
  {
   "asin": "B0FKMW5LQ6",
   "title": "BDHRKTE Handmade Curtains Tiebacks",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07JKKF9MH",
   "title": "BEL AVENIR Curtain Tiebacks Ropes Tie-Backs,Handmade Holdbacks(Gold,2P)",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-12": [
  {
   "asin": "B0FX9YTQW4",
   "title": "jinchan Amlie Ruffled Floral Valance Curtain 1 Panel 18 Inch Blue on Linen",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H497SMRW",
   "title": "TOENGS Pastel Floral Kitchen Tier Curtains 24 Inch, Farmhouse Cafe Curtains",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-13": [
  {
   "asin": "B0GKG49DV3",
   "title": "Yellow Floral Spring Curtains for Living Room",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00282Q8YK",
   "title": "Saffron Marigold Half Kitchen Cotton Curtains for Small Windows",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-14": [
  {
   "asin": "B09LJ3C2N1",
   "title": "Archaeo Slub Texture Stripe Cotton Cafe Curtain Pair, 52\" x 24\", Linen/White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HD6TCWSQ",
   "title": "2 Pcs Linen Tier Curtains 26x24 Beige Bow Tie Top Curtains for Laundry Room",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-15": [
  {
   "asin": "B0H1KNNRQZ",
   "title": "jinchan Linen Striped Tier Curtains for Kitchen Windows Green 26 x 24 inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CBTS6SGL",
   "title": "Tea Kettle, Vegoran 100 OZ / 3 Liter Whistling Tea Kettle",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-16": [
  {
   "asin": "B0FBFQCB3D",
   "title": "MIULEE 24 Inch Faux Linen Sheer Cafe Curtains for Kitchen Heathered White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F7LD3JYN",
   "title": "Lootkell Warm Gold Curtain Rods for Windows 28 to 48 Inches",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-17": [
  {
   "asin": "B0GXB6D7G8",
   "title": "MEETSKY Lace Kitchen Curtains 36 Inch Length White Sheer Cafe Curtains",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FJ1XK5NR",
   "title": "K MASANIJI Red White Plaid Gingham Ruffle Curtains 2 Panels W52”xH63”",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-18": [
  {
   "asin": "B09KDG5BYD",
   "title": "Boho Valance Vintage Crochet Curtain Beige Cotton Lace Sheer W39 x L17 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09P53L5LF",
   "title": "AIZESI 2Pcs Spring Tension Curtain Rods, Adjustable 26-39 Inch, White",
   "w": 500,
   "h": 499
  }
 ],
 "cafe-19": [
  {
   "asin": "B0GZPBVYP2",
   "title": "Farmhouse Floral Kitchen Curtain Valance,Semi Sheer Linen Textured",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CHRL5C67",
   "title": "Lecloud Sage Green Sheer Curtains 36 Inch Length for Small Windows, 2 Pcs",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-20": [
  {
   "asin": "B0DC66NZ1T",
   "title": "oolygoo Eucalyptus Botanical Leaves Yellow Lemon Kitchen Window",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H1VCSZG8",
   "title": "SIMEWIN Wood Curtain Rods for Windows 28 to 48 Inches Adjustable",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-21": [
  {
   "asin": "B0DSW2GYWP",
   "title": "NICEEC 2 Pack Natural Cotton Rope Curtain Tiebacks Elegant Boho Style",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B5DC7LWM",
   "title": "Yteseery 4 Pack Outdoor Curtain Tiebacks Rope, Natural Cotton Curtain Holders",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-22": [
  {
   "asin": "B0BJV9Z4Z1",
   "title": "OWENIE Black Cafe Sheer Curtains for Bedroom Living Room 45 Inch Length",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DQL3Q1GS",
   "title": "Curtain Rods for Windows 28 to 48 inch, 5/8 inch Black Curtain Rod Set with Brackets",
   "w": 500,
   "h": 500
  }
 ],
 "cafe-23": [
  {
   "asin": "B0DMDWK6X1",
   "title": "OWENIE Bob 2 Panels Sage Green Cafe Curtains for Windows 36 Inch Length",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GCZ6KRHT",
   "title": "vensovo Ceramic Planter Set with Tray, 3 Small Herb Pots, Green Leaf",
   "w": 400,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang Green Gingham with a Scalloped Edge",
  "paras": [
   "<p>Gingham is the classic cafe pattern, and green reads more modern than red or blue.</p>",
   "<p>Green and white gingham with a scalloped edge hangs from button tabs beside open shelves.</p>",
   "<p>Keep check size small, about half an inch, so the pattern doesn't overwhelm a small window. Button tabs let you slide the panel off the rod when it's time to wash.</p>"
  ],
  "key": "cafe-01"
 },
 {
  "n": 2,
  "title": "Mix Brown Gingham with a Ruffled Valance",
  "paras": [
   "<p><strong>Brown gingham suits wood cabinets, and a ruffled valance gives the window a finished top.</strong></p>",
   "<p>Brown and white gingham cafe curtains sit under a ruffled valance on a wood-framed window.</p>",
   "<p>Set the valance at the top of the window and the cafe panel at the midpoint. Leave a gap of an inch or two between them so light gets through.</p>"
  ],
  "key": "cafe-02"
 },
 {
  "n": 3,
  "title": "Pair Blue Gingham with Sage Cabinets",
  "paras": [
   "<p>Sage green and blue are neighbors on the color wheel, so they sit together quietly.</p>",
   "<p>Blue gingham cafe curtains with a ruffle hang above a sink with sage green cabinets.</p>",
   "<p>Choose a blue that leans a little gray to avoid clashing. Hang the curtain on a simple black or brass rod. Wash the fabric before hanging to set the color.</p>"
  ],
  "key": "cafe-03"
 },
 {
  "n": 4,
  "title": "Top a Wooden Window with a Scalloped Check Valance",
  "paras": [
   "<p>A valance alone is a quick way to add pattern when you don't want to block the glass.</p>",
   "<p>A black and white check valance with a scalloped red edge sits above a wooden window. Measure the window width and add two inches each side. Use a shallow scallop, about 3 inches deep.</p>"
  ],
  "key": "cafe-04"
 },
 {
  "n": 5,
  "title": "Brighten a Kitchen with Yellow Gingham",
  "paras": [
   "<p>Yellow gingham is cheerful, and it looks fresh beside a bowl of tulips.</p>",
   "<p>Yellow gingham curtains with a ruffled valance hang above a sink with yellow tulips. Choose a soft butter yellow, and keep walls and counters pale. A single vase of tulips is enough extra color. Cut the flower stems short so the blooms sit below the curtain's hem and don't brush the fabric.</p>"
  ],
  "key": "cafe-05"
 },
 {
  "n": 6,
  "title": "Frame a Green Window with Floral Scallops",
  "paras": [
   "<p><strong>A painted window frame is part of the design, so pick a print that works with it.</strong></p>",
   "<p>Floral cafe curtains with scalloped edges hang against a green window frame.</p>",
   "<p>Pull one of the flower's colors into the frame paint, or match the frame to a leaf green in the print. Test a swatch against the painted frame in daylight before you commit.</p>"
  ],
  "key": "cafe-06"
 },
 {
  "n": 7,
  "title": "Brighten a Sunny Corner with Red and Yellow Florals",
  "paras": [
   "<p>A bold print works best in a kitchen with lots of daylight, because the sun softens it.</p>",
   "<p>Cafe curtains with red and yellow flowers on a cream ground hang in a sunny kitchen.</p>",
   "<p>Keep the ground cream rather than white so the print looks warmer. Hang two matching panels on one rod.</p>"
  ],
  "key": "cafe-07"
 },
 {
  "n": 8,
  "title": "Trim Blue Floral Curtains with Tassels",
  "paras": [
   "<p>Tassels add a hand-finished detail, and a plain wood sill lets the fabric shine.</p>",
   "<p>Blue cafe curtains with white flowers and a tassel hem hang above a wood sill with plants.</p>",
   "<p>Choose a tassel trim in the same color as the fabric. Keep plants on the sill in pots that aren't too wide.</p>"
  ],
  "key": "cafe-08"
 },
 {
  "n": 9,
  "title": "Gather Pale Blue-Green Panels",
  "paras": [
   "<p>A gathered heading gives fabric soft folds even when the pattern is plain.</p>",
   "<p>Pale blue-green curtains with a gathered heading hang behind wooden chairs.</p>",
   "<p>Use a rod pocket and double the fabric width. The color works well against a warm wood table. A gathered heading hides the rod pocket, so the curtain looks full even when the fabric is thin. Press it with a warm iron before you hang it, and steam any creases that remain after the first wash.</p>"
  ],
  "key": "cafe-09"
 },
 {
  "n": 10,
  "title": "Edge Wildflowers with Navy Scallops",
  "paras": [
   "<p>Navy edging frames a busy print and keeps it from looking messy. Cafe curtains with a wildflower print and navy scalloped edges hang in a sunny window.</p>",
   "<p><strong>Quick tip:</strong> Choose a print with a cream ground and a trim in a single dark color. Hang at the window's midpoint. If the navy trim fades after washing, rinse it in cool water and dry flat.</p>"
  ],
  "key": "cafe-10"
 },
 {
  "n": 11,
  "title": "Tie Back Tall Floral Panels",
  "paras": [
   "<p>Longer panels are an option if the window isn't above a sink.</p>",
   "<p>Tall floral curtains tied back with a cord hang at a window with a small sink.</p>",
   "<p>Tie them at about two thirds of the height, and use a cord that matches a color in the print. Keep the hem above the faucet.</p>"
  ],
  "key": "cafe-11"
 },
 {
  "n": 12,
  "title": "Soften the Sink with Pastel Florals and a Valance",
  "paras": [
   "<p><strong>Pastel florals are gentle, and they suit a kitchen in a older cottage.</strong></p>",
   "<p>Pastel floral curtains and a ruffled valance hang on a window beside a sink.</p>",
   "<p>Limit the palette to two colors in the print, and pick a rod in white or brass. Keep the valance ruffle to about three inches so the window doesn't look heavy, and pick a soft cream for the background so the pastels stay clear and the whole thing feels light in the morning sun.</p>"
  ],
  "key": "cafe-12"
 },
 {
  "n": 13,
  "title": "Hang Yellow Block-Print Flowers",
  "paras": [
   "<p>Block print gives fabric a hand-stamped look that feels relaxed.</p>",
   "<p>Cream cafe curtains with a yellow block-print flower pattern have a ruffled top.</p>",
   "<p>Look for cotton block print with a soft hand, and wash it before hanging to pre-shrink the fabric. A ruffled top looks best with a flat rod about an inch wide, and the cream background keeps the yellow from looking loud, even in a kitchen with bright yellow accents elsewhere in the room.</p>"
  ],
  "key": "cafe-13"
 },
 {
  "n": 14,
  "title": "Mix Striped Cotton with Small Flower Sprigs",
  "paras": [
   "<p>A stripe with tiny flowers is a quiet pattern that works beside rattan.</p>",
   "<p>Striped cotton cafe curtains with small flower sprigs and a ruffled top hang beside a rattan chair. Hang the stripes vertically so the window looks taller, and keep the ruffle narrow, about 2 inches. A rattan chair nearby picks up the warm tone of the cotton, and the small flowers keep the stripes from looking too plain when the sun lands on the curtain.</p>"
  ],
  "key": "cafe-14"
 },
 {
  "n": 15,
  "title": "Use Green Stripes on White",
  "paras": [
   "<p>Vertical stripes add height and feel crisp in a cottage kitchen.</p>",
   "<p>White cafe curtains with vertical green stripes hang in a cottage kitchen window. Choose a stripe about 1 inch wide, and match the green to a plant or cabinet. Keep the top edge straight. A cottage kitchen usually has small windows, so a single striped panel on each side may be all it needs, and the green stripes look best next to white cabinets or painted shelves.</p>"
  ],
  "key": "cafe-15"
 },
 {
  "n": 16,
  "title": "Hang Sheer White Linen Over a Farmhouse Sink",
  "paras": [
   "<p><strong>Sheer linen gives you privacy and lets the sink area glow.</strong></p>",
   "<p>Sheer white cafe curtains hang on a brass rod above a white farmhouse sink with a pitcher of greenery.</p>",
   "<p>Use a brass rod about 3/4 inch thick, and let the linen gather loosely. A pitcher of greenery on the sill finishes it.</p>"
  ],
  "key": "cafe-16"
 },
 {
  "n": 17,
  "title": "Pair Lace with a Tied-Back Gingham Panel",
  "paras": [
   "<p>Lace with gingham reads vintage, and it works when the room has little else patterned.</p>",
   "<p>A lace window curtain hangs beside a gingham panel tied back in a bright kitchen.</p>",
   "<p>Keep lace to one panel and choose gingham in a small check. Use a simple tie in the same color. Tie the gingham back loosely with a ribbon, and let the lace hang straight.</p>"
  ],
  "key": "cafe-17"
 },
 {
  "n": 18,
  "title": "Drop a Crochet Lace Valance over Hydrangeas",
  "paras": [
   "<p>A crochet valance is a heirloom detail and doesn't block the view.</p>",
   "<p>A cream crochet lace valance stretches across a window above white hydrangeas.</p>",
   "<p>Hang it on a tension rod inside the window frame, and keep flowers on the sill in white or cream. Hydrangeas in a white pitcher echo the lace's pattern, and the valance keeps the window bright since it covers only the top few inches of glass.</p>"
  ],
  "key": "cafe-18"
 },
 {
  "n": 19,
  "title": "Pair Leaf Print with Sage Trim",
  "paras": [
   "<p>A leaf print feels natural in a kitchen with green accents.</p>",
   "<p>Cream curtains with a leaf print and ruffled hem hang by a sage green window frame.</p>",
   "<p>Choose a leaf print with a cream background, and match the window frame to the leaf color. A ruffled hem is a soft finish that works at the window's lower edge, and a sage frame makes the leaves in the print look like they continue outside.</p>"
  ],
  "key": "cafe-19"
 },
 {
  "n": 20,
  "title": "Embroider Lemons on the Hem",
  "paras": [
   "<p>Crochet lemons are a small pop of color that lifts a plain cream curtain. Cream crochet cafe curtains with yellow lemons along the hem hang above a window sill with lemons in a bowl.</p>",
   "<p><strong>Quick tip:</strong> Keep the display on the sill simple, a bowl of real lemons, and avoid other patterns in the window.</p>"
  ],
  "key": "cafe-20"
 },
 {
  "n": 21,
  "title": "Tie Natural Linen to the Sides",
  "paras": [
   "<p>Natural linen goes with nearly any kitchen style and it wrinkles in a pleasant way.</p>",
   "<p>Natural linen curtains are tied back at the sides of a window above a farmhouse sink.</p>",
   "<p>Use a linen in a medium weight so it drapes, and pick ties in the same fabric. Wash it cold to limit shrinkage.</p>"
  ],
  "key": "cafe-21"
 },
 {
  "n": 22,
  "title": "Go Black with Sheer Cafe Curtains",
  "paras": [
   "<p><strong>Black sheer fabric looks sharp in a modern kitchen, and it's a great match for stainless steel.</strong></p>",
   "<p>Sheer black cafe curtains with a valance hang above a stainless steel sink.</p>",
   "<p>Choose a rod in black or brass, and keep the valance narrow. The sheer lets the light through. Clean the rod with a damp cloth regularly, since black shows dust, and keep the fabric away from the tap so water spots don't form on the sheer.</p>"
  ],
  "key": "cafe-22"
 },
 {
  "n": 23,
  "title": "Frame an Herb Sill with Soft Green Curtains",
  "paras": [
   "<p>A herb sill and a light curtain work together, and the sun keeps both happy.</p>",
   "<p>Light green cafe curtains hang above a sill full of potted herbs and a cutting board.</p>",
   "<p>Keep the curtain above the herbs so the leaves get sun. Use pots with saucers to protect the sill. Rotate the pots every few days so the herbs grow evenly, and slide the curtain to one side when you're cooking so the plants get full light.</p>"
  ],
  "key": "cafe-23"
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
<p>Cafe curtains cover the lower half of a window and leave the top open. That's the whole trick, and it's why they suit kitchens: you get privacy from the street at counter height and keep the daylight that makes cooking pleasant.</p>
<p>The twenty-three below range from country gingham to clean linen and black sheers. I've included the measurements that matter, since a cafe curtain that's too long, too skimpy or hung too high will look like a mistake.</p>
${photo("hero")}

<h2>Measure Before You Choose a Pattern</h2>
<p>Mount the rod at the halfway point of the window, or slightly below. A curtain length of about half the window height plus an inch for the rod pocket is typical. Fabric width should be two times the rod length for a gathered look, or 1.5 times for a flatter one.</p>
<p>Over a sink, keep the bottom of the curtain at least two inches above the faucet and splash zone. Cotton and linen wash well; avoid anything that says dry clean only in a kitchen.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Keeping Them Clean in a Kitchen</h2>
<p>Grease and steam build up on fabric quickly. Wash cafe curtains every two to three months on a gentle cycle with warm water, and hang them to dry so they don't shrink. Iron while still slightly damp.</p>
<p>If you cook a lot, choose washable cotton or a cotton-poly blend, and skip lace or crochet near the stove. Those fabrics are lovely but hold onto smells.</p>
<p>When you're unsure, try a single window first. If the curtain works there, carry the same fabric to the rest of the room and let one pattern repeat, so the kitchen feels planned.</p>
`;

module.exports = { body };
