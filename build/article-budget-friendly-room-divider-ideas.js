// Body content for "22 Budget-Friendly Room Divider Ideas You Can Set Up This Weekend". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "budget-friendly-room-divider-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "budget-friendly-room-divider-ideas-products";

const PHOTOS = {
 "bdiv-01": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/927952698241391104/",
  "label": "Hang a Double Curtain from a Ceiling Track",
  "alt": "Sheer and linen curtains on a ceiling track dividing a living room and dining area"
 },
 "hero": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/927952698241391104/",
  "label": "Hang a Double Curtain from a Ceiling Track",
  "alt": "Sheer and linen curtains on a ceiling track dividing a living room and dining area"
 },
 "bdiv-02": {
  "w": 1097,
  "h": 1434,
  "pin": "https://www.pinterest.com/pin/20969954513339105/",
  "label": "Hang a Macramé Door Curtain",
  "alt": "Cream macramé curtain hanging in a doorway beside plants"
 },
 "bdiv-03": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/369576713195871932/",
  "label": "Hang Bamboo Shades Side by Side",
  "alt": "Bamboo roll shades hung from a track between a living room and a dining room"
 },
 "bdiv-04": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/856598791670825483/",
  "label": "Use a String Curtain",
  "alt": "Natural string curtain dividing a living area from a dining area"
 },
 "bdiv-05": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/212935888628000448/",
  "label": "Section Off an Office with Metal Beads",
  "alt": "Metal bead curtain separating a desk area from a seating area"
 },
 "bdiv-06": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/1138495980838968401/",
  "label": "Staple Sheer Fabric to a Wood Frame",
  "alt": "Light wood frame with sheer fabric panels beside an armchair"
 },
 "bdiv-07": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1196337405870831/",
  "label": "Use a Bookcase with No Back",
  "alt": "Open wood bookcase between a bedroom and a living area"
 },
 "bdiv-08": {
  "w": 768,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/585116176634035580/",
  "label": "Alternate Open Cubes and Baskets",
  "alt": "White cube shelf with woven baskets used as a room divider"
 },
 "bdiv-09": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/250794272994823709/",
  "label": "Try a Stepped Shelf Divider",
  "alt": "Stepped wood shelf unit with plants and baskets between rooms"
 },
 "bdiv-10": {
  "w": 1200,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4607956582852918848/",
  "label": "Add Hooks for Coats and Bags",
  "alt": "Wood and black metal divider with hooks and storage baskets at an entry"
 },
 "bdiv-11": {
  "w": 857,
  "h": 1164,
  "pin": "https://www.pinterest.com/pin/169307267238364742/",
  "label": "Split the Bedroom with a Closet Unit",
  "alt": "Sage green open closet unit with hanging clothes and drawers dividing a bedroom"
 },
 "bdiv-12": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/1145181011538144779/",
  "label": "Choose a Four-Panel Woven Screen",
  "alt": "Four-panel woven folding screen beside an armchair"
 },
 "bdiv-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/24558760465577745/",
  "label": "Place a Rattan Screen Beside Plants",
  "alt": "Three-panel rattan screen next to a leather chair and large plants"
 },
 "bdiv-14": {
  "w": 736,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/254312710206521318/",
  "label": "Use a Tapestry Screen",
  "alt": "Folding screen covered in patterned tapestry beside dried grasses"
 },
 "bdiv-15": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/298433912829986363/",
  "label": "Paint a Canvas Screen Yourself",
  "alt": "Four-panel folding screen with colorful painted scenes beside a bed"
 },
 "bdiv-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/788200372332960599/",
  "label": "Hang Bags on a Pegboard Screen",
  "alt": "Light wood pegboard folding screen with hanging bags, hats, and plants"
 },
 "bdiv-17": {
  "w": 1060,
  "h": 1484,
  "pin": "https://www.pinterest.com/pin/96897829478848577/",
  "label": "Turn Old Windows into a Screen",
  "alt": "Distressed white window-frame screen with plants and birdhouse decor"
 },
 "bdiv-18": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4594234698811713600/",
  "label": "Stack Pallets for a Shelving Divider",
  "alt": "Pallet wood divider with plants and framed prints between a bed and a sofa"
 },
 "bdiv-19": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/494129390390103634/",
  "label": "Hang Planters from Rope Netting",
  "alt": "Rope net on a wood frame with hanging jar planters"
 },
 "bdiv-20": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/70016969203437187/",
  "label": "Stand a Trellis with a Climbing Vine",
  "alt": "White trellis with a pothos vine climbing between a sofa and a window"
 },
 "bdiv-21": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/4600216009827701824/",
  "label": "Hang Plants on a Black Wire Grid",
  "alt": "Black metal grid panel with hanging plants and photos beside a brick wall"
 },
 "bdiv-22": {
  "w": 1200,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4592053261137495104/",
  "label": "Mount Wallpaper Panels on Tension Poles",
  "alt": "Botanical wallpaper panels mounted between two floor-to-ceiling poles"
 }
};

const PRODUCTS = {
 "bdiv-01": [
  {
   "asin": "B0DPFGCP7M",
   "title": "Flexible Bendable Ceiling Curtain Track, 9.8 Ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BVPPQB7V",
   "title": "Natural White Linen Curtains, 120 Inch Long",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-02": [
  {
   "asin": "B0D1G3FS4M",
   "title": "Macrame Curtain, Cotton Boho Room Divider, 35 x 70 Inch",
   "w": 310,
   "h": 500
  },
  {
   "asin": "B0FVW3MV98",
   "title": "Heavy Duty Tension Rods, 48 to 84 Inch",
   "w": 500,
   "h": 406
  }
 ],
 "bdiv-03": [
  {
   "asin": "B0G4CCCBC4",
   "title": "Bamboo Roll-Up Shades, 60 x 72 Inch, Natural, 2 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F1CMQXLT",
   "title": "Double Row Ceiling Curtain Track System, 7.2 Ft, White",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-04": [
  {
   "asin": "B0764G7RY1",
   "title": "Decorative Door String Curtain, Fringe Panel",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HDCF7C3Q",
   "title": "Ceiling and Wall Mount Curtain Rod Brackets, 4 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-05": [
  {
   "asin": "B0H5RB8TL8",
   "title": "Metal Coil Room Divider Curtain, Hanging Door Mesh",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08MDT1JJW",
   "title": "Metal Chain Room Divider Curtain, Aluminum, 35 x 83 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-06": [
  {
   "asin": "B0DSSS8TS7",
   "title": "Natural Sheer Curtains, 108 Inch, Rod Pocket",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HR8ZPC9L",
   "title": "4 Panel Wood Folding Privacy Screen, 5.4 Ft",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-07": [
  {
   "asin": "B0H2DH5DGY",
   "title": "5 Tier Open Display Bookcase, Industrial",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C77KDKZ5",
   "title": "Woven Storage Baskets for Organizing, 4 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-08": [
  {
   "asin": "B0DJD3FY6K",
   "title": "9-Cube Organizer with Open Shelves, White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BLVCDLTS",
   "title": "Collapsible Fabric Storage Cubes, 11 Inch, 6 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-09": [
  {
   "asin": "B0HJ4P2GPG",
   "title": "Wavy 5-Tier Corner Bookshelf, Wood",
   "w": 481,
   "h": 500
  },
  {
   "asin": "B0BLH3J8PW",
   "title": "White Ceramic Planter Set of 3 with Drainage",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-10": [
  {
   "asin": "B0HQGQ1YWG",
   "title": "Room Divider with Shelves and Storage Cabinet, Entryway",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H4Z3JXZ9",
   "title": "Woven Storage Baskets with Handles, 3 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-11": [
  {
   "asin": "B0DSVN65DF",
   "title": "Portable Wardrobe Closet with 4 Shelves",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00FXNAAW2",
   "title": "Slim Velvet Non-Slip Hangers, Space Saving",
   "w": 500,
   "h": 278
  }
 ],
 "bdiv-12": [
  {
   "asin": "B0FT8PN1RJ",
   "title": "4-Panel Folding Room Divider, 6 Ft, Coal Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08HGSHJVL",
   "title": "6 Panel Room Divider, 6 Ft Wooden Mesh Folding Screen",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-13": [
  {
   "asin": "B0BNSXGD6Y",
   "title": "3 Panel Rattan Cane Webbing Room Divider, 5.7 Ft",
   "w": 373,
   "h": 500
  },
  {
   "asin": "B0CLZQRGBP",
   "title": "Artificial Palm Tree, 5 Ft, Black Pot",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-14": [
  {
   "asin": "B0BQMR29TC",
   "title": "4 Panel Folding Privacy Screen, 6 Ft, 88 Inch Wide",
   "w": 500,
   "h": 430
  },
  {
   "asin": "B08TC6Y5RT",
   "title": "3 Panel Folding Privacy Screen, 69 Inch Tall",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-15": [
  {
   "asin": "B08PPSX446",
   "title": "Do-It-Yourself Canvas Folding Screen, 4 Panel",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FQNP28CD",
   "title": "Oriental Style 4-Panel Wood Folding Screen",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-16": [
  {
   "asin": "B0HSVB62J5",
   "title": "4 Panel Pegboard Room Divider, Folding Screen, 5.6 Ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F28YTRDV",
   "title": "Pegboard Accessories Organizer Kit, 120 Pieces",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-17": [
  {
   "asin": "B0864T81HX",
   "title": "4 Panel Screen Room Divider, White Scroll",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C3PF5DGX",
   "title": "Chalk Style Paint, Ultra-Matte White, 1 Quart",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-18": [
  {
   "asin": "B07KNCB2CN",
   "title": "Reclaimed Barn Wood Wall Planks, Nail-Up",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HHFF8MFF",
   "title": "Rustic Wooden Shelf Brackets, 4 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-19": [
  {
   "asin": "B0FPGFL4F5",
   "title": "Natural Jute Hemp Rope Net",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B4NDK57T",
   "title": "Boho Macrame Plant Hanger, Large",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-20": [
  {
   "asin": "B0FTLG1ZFL",
   "title": "Wooden Ladder Plant Trellis, 6 Ft Extra Tall",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DQ3QWHB9",
   "title": "Self-Watering Plant Pots, 8 Inch, 2 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-21": [
  {
   "asin": "B08R6H2TXD",
   "title": "Wire Wall Grid Panel with Accessories, 2 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01FVZSVHC",
   "title": "Mini Wooden Craft Clothespins, 100 Pieces",
   "w": 500,
   "h": 500
  }
 ],
 "bdiv-22": [
  {
   "asin": "B0GRGLSV8G",
   "title": "No-Drill Room Divider, Adjustable Tension Rod, 32 to 100 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H8P2ZY6Q",
   "title": "Green Botanical Peel and Stick Wallpaper",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang a Double Curtain from a Ceiling Track",
  "paras": [
   "<p>A ceiling track lets a curtain cover the full height, which a door rod can't.</p>",
   "<p>Sheer and linen layers divide a living and dining area here.</p>",
   "<p>Pair one sheer layer for light with one heavier layer for privacy.</p>"
  ],
  "key": "bdiv-01"
 },
 {
  "n": 2,
  "title": "Hang a Macramé Door Curtain",
  "paras": [
   "<p><strong>For a doorway, nothing is cheaper or faster.</strong></p>",
   "<p>A cream macramé curtain hangs in a doorway beside plants here.</p>",
   "<p>Measure first, since most doorways are thirty to thirty-six inches wide, and use a tension rod.</p>"
  ],
  "key": "bdiv-02"
 },
 {
  "n": 3,
  "title": "Hang Bamboo Shades Side by Side",
  "paras": [
   "<p>Blinds made for windows make good dividers.</p>",
   "<p>Bamboo roll shades hang from a track between a living and dining room here.</p>",
   "<p>Mount two or three on a ceiling-height rail and roll them to the height you need.</p>"
  ],
  "key": "bdiv-03"
 },
 {
  "n": 4,
  "title": "Use a String Curtain",
  "paras": [
   "<p>String curtains mark a boundary without making it heavy.</p>",
   "<p>A natural string curtain divides a living and dining area here. Hang it from a ceiling rod to get the full height.</p>"
  ],
  "key": "bdiv-04"
 },
 {
  "n": 5,
  "title": "Section Off an Office with Metal Beads",
  "paras": [
   "<p>A chain curtain carves out a desk without hiding it.</p>",
   "<p>A metal bead curtain separates a desk from a seating area here. They clean with a damp cloth, and a soft felt strip reduces clatter.</p>"
  ],
  "key": "bdiv-05"
 },
 {
  "n": 6,
  "title": "Staple Sheer Fabric to a Wood Frame",
  "paras": [
   "<p><strong>A frame of 1x2s and sheer fabric makes a privacy screen cheaply.</strong></p>",
   "<p>A light wood frame with sheer panels stands beside an armchair here.</p>",
   "<p>Use two frames hinged together so it stands without feet.</p>"
  ],
  "key": "bdiv-06"
 },
 {
  "n": 7,
  "title": "Use a Bookcase with No Back",
  "paras": [
   "<p>An open bookcase works from day one.</p>",
   "<p>An open wood bookcase stands between a bedroom and a living area here.</p>",
   "<p>Anchor it to the floor or a stud and keep the shelves partly empty.</p>"
  ],
  "key": "bdiv-07"
 },
 {
  "n": 8,
  "title": "Alternate Open Cubes and Baskets",
  "paras": [
   "<p>Cube organizers work as dividers and storage.</p>",
   "<p>A white cube shelf with woven baskets separates this room.</p>",
   "<p>Mix open cubes with baskets for light and function.</p>"
  ],
  "key": "bdiv-08"
 },
 {
  "n": 9,
  "title": "Try a Stepped Shelf Divider",
  "paras": [
   "<p>A stepped unit is open at the top and sturdy at the bottom.</p>",
   "<p>A wood stepped shelf with plants and baskets sits between rooms here.</p>",
   "<p>Put trailing plants on the top step and heavy items on the bottom.</p>"
  ],
  "key": "bdiv-09"
 },
 {
  "n": 10,
  "title": "Add Hooks for Coats and Bags",
  "paras": [
   "<p>An entry divider that holds coats earns its place. A wood and black metal divider carries hooks and baskets at an entry here.</p>",
   "<p><strong>Quick tip:</strong> Mount hooks about sixty inches high and add a lower row for kids.</p>"
  ],
  "key": "bdiv-10"
 },
 {
  "n": 11,
  "title": "Split the Bedroom with a Closet Unit",
  "paras": [
   "<p>A freestanding wardrobe can be storage and a divider.</p>",
   "<p>An open sage closet unit with hanging clothes and drawers divides a bedroom here.</p>",
   "<p>Face the closed back toward the area you want to hide.</p>"
  ],
  "key": "bdiv-11"
 },
 {
  "n": 12,
  "title": "Choose a Four-Panel Woven Screen",
  "paras": [
   "<p><strong>A woven screen works the moment you unbox it.</strong></p>",
   "<p>A four-panel woven screen stands beside an armchair here.</p>",
   "<p>Look for panels at least five and a half feet tall and zigzag the folds for stability.</p>"
  ],
  "key": "bdiv-12"
 },
 {
  "n": 13,
  "title": "Place a Rattan Screen Beside Plants",
  "paras": [
   "<p>Rattan lets light through and warms a cold room.</p>",
   "<p>A three-panel rattan screen sits near a leather chair and large plants here.</p>",
   "<p>Put a large plant at one end so the screen reads as part of a corner.</p>"
  ],
  "key": "bdiv-13"
 },
 {
  "n": 14,
  "title": "Use a Tapestry Screen",
  "paras": [
   "<p>A patterned screen gives a bare corner depth.</p>",
   "<p>A folding screen covered in tapestry stands beside dried grasses here. If you can't find one, staple fabric over a plain frame.</p>"
  ],
  "key": "bdiv-14"
 },
 {
  "n": 15,
  "title": "Paint a Canvas Screen Yourself",
  "paras": [
   "<p>Plain folding frames invite a DIY.</p>",
   "<p>A four-panel screen with painted scenes stands beside a bed here. Prime with gesso first so paint doesn't soak into the canvas.</p>"
  ],
  "key": "bdiv-15"
 },
 {
  "n": 16,
  "title": "Hang Bags on a Pegboard Screen",
  "paras": [
   "<p><strong>It's the most useful screen on the list.</strong></p>",
   "<p>A light wood pegboard screen holds bags, hats and plants here.</p>",
   "<p>Move the hooks as your needs change and keep heavy bags low.</p>"
  ],
  "key": "bdiv-16"
 },
 {
  "n": 17,
  "title": "Turn Old Windows into a Screen",
  "paras": [
   "<p>Salvaged window sashes make a screen with a story.</p>",
   "<p>A distressed white window-frame screen stands beside a bed here, with pressed flowers.</p>",
   "<p>Hinge three or four together and test old paint for lead before sanding.</p>"
  ],
  "key": "bdiv-17"
 },
 {
  "n": 18,
  "title": "Stack Pallets for a Shelving Divider",
  "paras": [
   "<p>Pallets are free or close to it and stand up on their own.</p>",
   "<p>Pallet wood forms a divider with plants and framed prints between a bed and sofa here.</p>",
   "<p>Use pallets stamped HT, sand them well and anchor them to the wall.</p>"
  ],
  "key": "bdiv-18"
 },
 {
  "n": 19,
  "title": "Hang Planters from Rope Netting",
  "paras": [
   "<p>A green divider can cost less than a bookcase.</p>",
   "<p>A rope net on a wood frame holds hanging jar planters here.</p>",
   "<p>Use small jars with water-propagating cuttings so nothing drips.</p>"
  ],
  "key": "bdiv-19"
 },
 {
  "n": 20,
  "title": "Stand a Trellis with a Climbing Vine",
  "paras": [
   "<p>A trellis stands on its own and a pothos will climb it for years. A white trellis with a pothos vine divides a sofa from a window here.</p>",
   "<p><strong>Quick tip:</strong> Set the pot in a saucer and feed on schedule.</p>"
  ],
  "key": "bdiv-20"
 },
 {
  "n": 21,
  "title": "Hang Plants on a Black Wire Grid",
  "paras": [
   "<p>Black wire gives an industrial look for very little.</p>",
   "<p>A black grid holds hanging plants and photos beside a brick wall here.</p>",
   "<p>Use S-hooks for light items and clips for prints, and fasten the grid securely.</p>"
  ],
  "key": "bdiv-21"
 },
 {
  "n": 22,
  "title": "Mount Wallpaper Panels on Tension Poles",
  "paras": [
   "<p><strong>Tension poles hold a panel without drilling.</strong></p>",
   "<p>Botanical wallpaper panels hang between two floor-to-ceiling poles here.</p>",
   "<p>Mount peel-and-stick wallpaper on foam board and change the print later.</p>"
  ],
  "key": "bdiv-22"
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
<p>Dividing a room doesn't take a contractor or a big budget.</p>
<p>It takes a clear idea of what you need to block, a tape measure and a weekend.</p>
<p>These 22 ideas are chosen for low cost, easy setup and no damage to rental walls.</p>
${photo("hero")}

<h2>Five Rules for Dividing a Room on a Budget</h2>
<p><strong>Decide what to block.</strong> Light, noise, a view or only a visual line each call for something different.</p>
<p><strong>Measure first.</strong> Width and height decide whether a divider works.</p>
<p><strong>Anchor tall pieces.</strong> Tip-over hardware or a ceiling stud keeps shelves safe.</p>
<p><strong>Keep light moving.</strong> Open or sheer dividers beat solid ones in small rooms.</p>
<p><strong>Spend where it counts.</strong> Hardware and stability matter more than fabric.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Budget Divider Mistakes (and Fixes)</h2>
<p><strong>Blocking the window.</strong> Keep the divider away from your main light.</p>
<p><strong>Skipping the anchor.</strong> Secure any tall shelf or screen so it can't fall.</p>
<p><strong>Choosing a too-short screen.</strong> Look for panels at least five and a half feet tall.</p>
<p><strong>Forgetting the back.</strong> Finish or cover any side people will see.</p>
<p>Start small, with one curtain, shelf or screen, and see how the room feels. You can always add a second layer later.</p>
`;

module.exports = { body };
