// Body content for "33 Room Divider Ideas That Split a Space Without Building a Wall". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "room-divider-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "room-divider-ideas-products";

const PHOTOS = {
 "rdiv-01": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/2181499816350841/",
  "label": "Run Slats Floor to Ceiling",
  "alt": "Floor-to-ceiling oak slat divider between a living area and dining table"
 },
 "hero": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/2181499816350841/",
  "label": "Run Slats Floor to Ceiling",
  "alt": "Floor-to-ceiling oak slat divider between a living area and dining table"
 },
 "rdiv-02": {
  "w": 735,
  "h": 895,
  "pin": "https://www.pinterest.com/pin/1047016613515625049/",
  "label": "Hide the Bed Behind a Slatted Partition",
  "alt": "Slatted wood partition with lit shelves separating a bed from a seating area"
 },
 "rdiv-03": {
  "w": 1024,
  "h": 1100,
  "pin": "https://www.pinterest.com/pin/351351208450982242/",
  "label": "Stop the Divider at Shoulder Height",
  "alt": "Half-height slatted wood divider behind a sofa with a dining area beyond"
 },
 "rdiv-04": {
  "w": 736,
  "h": 1193,
  "pin": "https://www.pinterest.com/pin/261419953368583870/",
  "label": "Use Carved Panels for Shadows",
  "alt": "Pair of freestanding carved wood panels dividing a living and dining area"
 },
 "rdiv-05": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/615796949096007574/",
  "label": "Choose Horizontal Lattice for Calm",
  "alt": "Wood lattice divider with horizontal bars between living and dining areas"
 },
 "rdiv-06": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/1148840186221147030/",
  "label": "Soften Light with a Shoji Panel",
  "alt": "Shoji-style paper and wood panel with a trailing vine in a bright room"
 },
 "rdiv-07": {
  "w": 564,
  "h": 846,
  "pin": "https://www.pinterest.com/pin/38843615661886202/",
  "label": "Fold Away a Cane Screen",
  "alt": "Four-panel cane folding screen in a bright living room"
 },
 "rdiv-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/632333603976484697/",
  "label": "Add Shelves to a Screen",
  "alt": "Dark wood folding screen with built-in shelves holding plants and ceramics"
 },
 "rdiv-09": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4606338068302910016/",
  "label": "Build a Reading Nook with Carved Screens",
  "alt": "Pale carved three-panel screen beside a basket and floor plant"
 },
 "rdiv-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/298926494039024044/",
  "label": "Make a Textile Screen the Statement",
  "alt": "Folding screen with rich red and gold textile panels in a living room"
 },
 "rdiv-11": {
  "w": 564,
  "h": 1002,
  "pin": "https://www.pinterest.com/pin/802344489902494704/",
  "label": "Hinge Old Window Sashes",
  "alt": "Distressed white window-frame screen with pressed flowers beside a bed"
 },
 "rdiv-12": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/6544361955269281/",
  "label": "Finish the Back of a Cube Bookcase",
  "alt": "White cube bookcase with baskets standing as a divider in an open living space"
 },
 "rdiv-13": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/2955556002150523/",
  "label": "Put the Shelving on Casters",
  "alt": "Light wood rolling bookcase dividing a bedroom from a seating area"
 },
 "rdiv-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1147714286325252194/",
  "label": "Light a Plant Shelf Wall",
  "alt": "Tall wood shelf divider filled with plants and warm lights between living spaces"
 },
 "rdiv-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1095641415637627577/",
  "label": "Build a Plaster Wall with Niches",
  "alt": "Rounded cream plaster divider wall with open niches holding vases and plants"
 },
 "rdiv-16": {
  "w": 600,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/320037117294959641/",
  "label": "Pair Slats with a Storage Bench",
  "alt": "Soft green slat wall above a low storage unit with shelves and candles"
 },
 "rdiv-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/125326802125675050/",
  "label": "Frame Reeded Glass in Black Steel",
  "alt": "Black-framed reeded glass partition separating a dining area from a living room"
 },
 "rdiv-18": {
  "w": 1200,
  "h": 1209,
  "pin": "https://www.pinterest.com/pin/844493675499102/",
  "label": "Close a Room with Glass Sliding Doors",
  "alt": "Floor-to-ceiling black-framed glass sliding doors around a bright living room"
 },
 "rdiv-19": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/908179081129879994/",
  "label": "Wall a Studio Bedroom in Steel and Glass",
  "alt": "Steel-framed glass wall separating a bedroom from a small living area"
 },
 "rdiv-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/563018700057826/",
  "label": "Put a Reeded Panel by the Front Door",
  "alt": "Reeded glass entry panel with an arched top beside a front door and ottoman"
 },
 "rdiv-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/10485011674851160/",
  "label": "Build a Bench into the Entry Partition",
  "alt": "Caned entry partition with a built-in storage bench beside a green door"
 },
 "rdiv-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/281543727221486/",
  "label": "Top a Cabinet with Glass",
  "alt": "Dark wood cabinet topped with reeded glass dividing the entry from the living room"
 },
 "rdiv-23": {
  "w": 720,
  "h": 964,
  "pin": "https://www.pinterest.com/pin/421790321371340752/",
  "label": "Hang a Macramé Panel from the Ceiling",
  "alt": "Large macramé panel hanging from a ceiling rail between a bed and a desk"
 },
 "rdiv-24": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/61431982422687885/",
  "label": "Hang Bead Curtains",
  "alt": "Floor-length bead curtain dividing a dining area from a living room"
 },
 "rdiv-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1125688869395513455/",
  "label": "Hang Plants at Staggered Heights",
  "alt": "Hanging plants at staggered heights forming a living screen beside a bed"
 },
 "rdiv-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/761952830751096303/",
  "label": "Curtain an Archway",
  "alt": "Wooden archway with a sheer cream curtain gathered to one side"
 },
 "rdiv-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4611475012955422528/",
  "label": "Hang Sliding Panels on a Ceiling Track",
  "alt": "Linen sliding fabric panels on a ceiling track in a living room"
 },
 "rdiv-28": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/751397519126227852/",
  "label": "Wrap the Bed in a Woven Screen",
  "alt": "Large woven fiber screen standing at the foot of a bed"
 },
 "rdiv-29": {
  "w": 1200,
  "h": 1798,
  "pin": "https://www.pinterest.com/pin/297096906693559168/",
  "label": "Install Arched Glass Doors",
  "alt": "Arched wood-framed glass doors opening onto a living room"
 },
 "rdiv-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/714383559688631955/",
  "label": "Slide a Barn Door on a Track",
  "alt": "Sliding barn door with vertical wood grooves dividing a living room and office"
 },
 "rdiv-31": {
  "w": 735,
  "h": 865,
  "pin": "https://www.pinterest.com/pin/695243261271980386/",
  "label": "Use a TV Wall as a Divider",
  "alt": "Freestanding wood wall holding a TV with a linear fireplace below"
 },
 "rdiv-32": {
  "w": 1200,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/403846291609053282/",
  "label": "Put a Glass Fireplace Between Rooms",
  "alt": "Glass-fronted double-sided fireplace in a stone wall between living and dining areas"
 },
 "rdiv-33": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/609674868364009639/",
  "label": "Line Up Bamboo Poles with Greenery",
  "alt": "Curved line of bamboo poles with trailing plants between a kitchen and a living area"
 }
};

const PRODUCTS = {
 "rdiv-01": [
  {
   "asin": "B0CP9J8KY6",
   "title": "Solid Wood Slat Wall Paneling, 108 Inch, Oak",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CP4FQV8M",
   "title": "Acoustic Wood Slat Wall Panels, 4-Pack, 94.5 Inch, Oak",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-02": [
  {
   "asin": "B0HSX5TRK3",
   "title": "4 Panel Room Divider with Shelf, Freestanding Wood Screen",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GQBDQFYF",
   "title": "6 Wood Cube Storage Organizer with Open Back Panel",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-03": [
  {
   "asin": "B0GZNWD29N",
   "title": "3 Panel Short Wood Room Divider, Light Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C1NWN2JS",
   "title": "Narrow Console Table, 3-Tier Entryway Table, 29.5 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-04": [
  {
   "asin": "B0FYWVCWXG",
   "title": "6 Panel Folding Room Divider with Carved Cutout Pattern",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DQPR4Y9K",
   "title": "4 Panel Folding Room Divider with Mandala Cutout, Washed White",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-05": [
  {
   "asin": "B0H6Q5PK9Z",
   "title": "4 Panel Shoji Room Divider, Light Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HQ11GF5F",
   "title": "6 Panel Louvered Room Divider with Shelves, Brown",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-06": [
  {
   "asin": "B01NAHZ4T8",
   "title": "Oriental Shoji 4 Panel Screen Room Divider, Natural",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B004ZB9HFO",
   "title": "Shoji Paper Roll, 11 x 118 Inch, Screen Replacement Paper",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-07": [
  {
   "asin": "B08LLC7LKZ",
   "title": "Rattan Room Divider, 4-Panel Folding Privacy Screen, 6 Ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H1M2LFTT",
   "title": "4 Panel Rattan Room Divider, Light Brown, 5.6 Ft",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-08": [
  {
   "asin": "B07JGJQN67",
   "title": "4 Panel Folding Room Divider with Shelves, 5.9 Ft, Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HB4C7CJF",
   "title": "4 Panel Room Divider with Shelves, 67 Inch, Black",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-09": [
  {
   "asin": "B0D9BL3ZNW",
   "title": "Folding Room Divider, 3 Panel Carved Wood Privacy Screen",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F4BSW6S8",
   "title": "Handcrafted Carved Wooden Room Divider Screen, Folding",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-10": [
  {
   "asin": "B0HLFV2T6G",
   "title": "Boho Wood Room Divider, 3 Panel Folding Privacy Screen",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CCB5CV7P",
   "title": "Double Sided Canvas Folding Screen, Almond",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-11": [
  {
   "asin": "B0H5C2NS5N",
   "title": "Distressed White Room Divider with Shelves, 4 Panel",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HMWW7SC9",
   "title": "4 Panel Antique White Wooden Room Divider, 67 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-12": [
  {
   "asin": "B0BWRPXWLB",
   "title": "11-Inch Cube Storage Organizer Shelf with Thick Frame",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GZNP8CFB",
   "title": "Cube Storage Bins, Set of 4, Wicker Baskets, 11 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-13": [
  {
   "asin": "B0DWDLPZVK",
   "title": "3 Panel Room Divider on Wheels with Shelves",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C37TR488",
   "title": "Heavy Duty Locking Swivel Casters, 3 Inch, Set of 4",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-14": [
  {
   "asin": "B09GY113GL",
   "title": "5 Tier Tall Wood Plant Stand for Indoor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B091V4NPPH",
   "title": "Large Woven Seagrass Plant Basket for Indoor Plants",
   "w": 499,
   "h": 500
  }
 ],
 "rdiv-15": [
  {
   "asin": "B0DZWXJ9VZ",
   "title": "Wood Floating Shelves, 22.5 Inch, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HFGPLSRX",
   "title": "Minimalist Ceramic Vase Set, 3 Pieces, Beige Matte",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-16": [
  {
   "asin": "B0DHTY8GCJ",
   "title": "Shoe Storage Bench with 2 Flip Drawers, Padded Seat",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FDLFB63X",
   "title": "Peel and Stick Slat Wall Panel, 118 x 15.75 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-17": [
  {
   "asin": "B0DDSFGLYS",
   "title": "Reeded Glass Window Privacy Film, Static Cling",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DDSZRGMD",
   "title": "Reeded Glass Privacy Film, 23.6 x 157 Inch, Static Cling",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-18": [
  {
   "asin": "B0GHYKZBQJ",
   "title": "Acrylic Room Divider, Black, 3-Panel, 67 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D5T6DZW",
   "title": "White Sheer Curtains, 2 Panels, 84 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-19": [
  {
   "asin": "B0FM3RNJLG",
   "title": "Freestanding Single Panel Privacy Screen, Black, 71 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DNZ6Q7CD",
   "title": "Plug-In Wall Sconces, Set of Two, With Switch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-20": [
  {
   "asin": "B09QGH13JJ",
   "title": "Reeded Glass Window Film, Frosted Privacy Film",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09NL1RH4D",
   "title": "Narrow Console Table, 29.5 Inch Entryway Table",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-21": [
  {
   "asin": "B09XTD2QJL",
   "title": "Shoe Storage Bench with Cushion, 39.4 Inch, Entryway",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BKFLL544",
   "title": "Natural Cane Webbing Roll, 24 Inch Wide, 5 Ft",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-22": [
  {
   "asin": "B0D7M8NPRD",
   "title": "Console Table with 2 Drawers and 2 Doors, Retro Entryway Table",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BGLDF1KQ",
   "title": "Plug-In Wall Sconces, Brushed Brass, Set of 2",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-23": [
  {
   "asin": "B0B6BZFQRK",
   "title": "Boho Macrame Curtain, 40 x 80 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C5WZSYLC",
   "title": "Ceiling Curtain Rod Brackets, Heavy Duty, 4 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-24": [
  {
   "asin": "B0DBZT2LSJ",
   "title": "Crystal Beaded Curtain, 20 Strings, Arched Door",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CP1Q4SPN",
   "title": "Bamboo and Wood Beaded Curtain for Doorway, 35.4 x 79 Inch",
   "w": 400,
   "h": 500
  }
 ],
 "rdiv-25": [
  {
   "asin": "B0CNGFPP95",
   "title": "Artificial Hanging Pothos Vines, 4 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CKN8HYNZ",
   "title": "Heavy-Duty Ceiling Hooks for Hanging Plants, 6 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-26": [
  {
   "asin": "B077YQR7HW",
   "title": "White Sheer Linen-Look Curtains, Grommet Top",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GS85VFSP",
   "title": "Boho Braided Curtain Tiebacks, Brown, 4 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-27": [
  {
   "asin": "B073ZL9F5N",
   "title": "Panel Track Blinds, Sliding Room Divider, 86 x 96 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FFFWC24S",
   "title": "Panel Track Blinds, Extendable 45.8 to 86 Inch, White",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-28": [
  {
   "asin": "B0H3ZX64FY",
   "title": "Ceiling Curtain Track, 15.7 to 18 Ft, 60 LB Heavy Duty",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HSTVW68G",
   "title": "Jute Rope Net Room Divider, Natural",
   "w": 375,
   "h": 500
  }
 ],
 "rdiv-29": [
  {
   "asin": "B0DZGX287S",
   "title": "Clear Glass French Interior Door Slab, 60 x 80 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CWVRFP37",
   "title": "Brushed Brass Barn Door Handle Kit, 12 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-30": [
  {
   "asin": "B07GF58DXB",
   "title": "Sliding Barn Door Hardware Kit, 6.6 Foot, Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BDFFZLBM",
   "title": "Sliding Barn Wood Door, 34 x 84 Inch, Pre-Drilled",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-31": [
  {
   "asin": "B0GDFF6K9V",
   "title": "50 Inch Electric Fireplace, Recessed or Wall Mounted",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01KBEOL5E",
   "title": "Full Motion Articulating TV Wall Mount",
   "w": 500,
   "h": 500
  }
 ],
 "rdiv-32": [
  {
   "asin": "B07VYXF8YD",
   "title": "60 Inch Recessed and Wall Mounted Electric Fireplace",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07JBR2P4M",
   "title": "Black Fire Glass, 20 lbs, 1/2 Inch Reflective",
   "w": 417,
   "h": 500
  }
 ],
 "rdiv-33": [
  {
   "asin": "B0B6J73LPP",
   "title": "Thick Natural Bamboo Poles, 8 Ft, 10 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BY8X5GFY",
   "title": "Artificial Hanging Pothos Vines, 2 Pack",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Run Slats Floor to Ceiling",
  "paras": [
   "<p>Slats are the best compromise in dividing a room.</p>",
   "<p>Oak slats separate a living area from a dining table here.</p>",
   "<p>Gap width sets privacy: spaces about the width of a slat show what's behind them.</p>"
  ],
  "key": "rdiv-01"
 },
 {
  "n": 2,
  "title": "Hide the Bed Behind a Slatted Partition",
  "paras": [
   "<p><strong>In a studio, the bed is the thing to screen.</strong></p>",
   "<p>A slatted partition with lit shelves separates a bed from a seating area here.</p>",
   "<p>Put the open shelves on the living side so they hold a lamp and objects.</p>"
  ],
  "key": "rdiv-02"
 },
 {
  "n": 3,
  "title": "Stop the Divider at Shoulder Height",
  "paras": [
   "<p>A half-height divider zones a room without cutting the ceiling line.</p>",
   "<p>A slatted wood divider stands behind a sofa with a dining area beyond here.</p>",
   "<p>Back the sofa against it and add a console on the far side.</p>"
  ],
  "key": "rdiv-03"
 },
 {
  "n": 4,
  "title": "Use Carved Panels for Shadows",
  "paras": [
   "<p>Cut-out panels do what slats do with more personality.</p>",
   "<p>A pair of freestanding carved panels divides a living and dining area here. Look for feet at least twelve inches deep so they don't tip.</p>"
  ],
  "key": "rdiv-04"
 },
 {
  "n": 5,
  "title": "Choose Horizontal Lattice for Calm",
  "paras": [
   "<p>Horizontal bars read quieter than vertical ones.</p>",
   "<p>A wood lattice with horizontal bars divides living and dining areas here. Mix bar widths for rhythm and match the wood to your floor.</p>"
  ],
  "key": "rdiv-05"
 },
 {
  "n": 6,
  "title": "Soften Light with a Shoji Panel",
  "paras": [
   "<p><strong>Paper-and-wood panels filter light instead of blocking it.</strong></p>",
   "<p>A shoji-style panel with a trailing vine stands in a bright room here.</p>",
   "<p>One vine is plenty, and faux ivy avoids soil near paper.</p>"
  ],
  "key": "rdiv-06"
 },
 {
  "n": 7,
  "title": "Fold Away a Cane Screen",
  "paras": [
   "<p>The easiest divider is one that folds up for guests.</p>",
   "<p>A four-panel cane screen stands in a bright living room here.</p>",
   "<p>Set the panels at about one hundred to one hundred twenty degrees so it stands on its own.</p>"
  ],
  "key": "rdiv-07"
 },
 {
  "n": 8,
  "title": "Add Shelves to a Screen",
  "paras": [
   "<p>A screen that holds things earns its floor space.</p>",
   "<p>A dark wood folding screen with built-in shelves holds plants and ceramics here.</p>",
   "<p>Keep the load light: small plants and ceramics, not books.</p>"
  ],
  "key": "rdiv-08"
 },
 {
  "n": 9,
  "title": "Build a Reading Nook with Carved Screens",
  "paras": [
   "<p>Use a screen to build a nook, not to split a room.</p>",
   "<p>A pale carved three-panel screen stands beside a basket and floor plant here.</p>",
   "<p>Place three panels around a chair and a floor lamp.</p>"
  ],
  "key": "rdiv-09"
 },
 {
  "n": 10,
  "title": "Make a Textile Screen the Statement",
  "paras": [
   "<p>When the room is plain, treat the screen like art. A folding screen with red and gold fabric panels stands in a living room here.</p>",
   "<p><strong>Quick tip:</strong> Choose one hero pattern and keep the rest of the room solid.</p>"
  ],
  "key": "rdiv-10"
 },
 {
  "n": 11,
  "title": "Hinge Old Window Sashes",
  "paras": [
   "<p>Salvaged sashes make a screen with a story.</p>",
   "<p>A distressed white window-frame screen stands beside a bed here.</p>",
   "<p>If kids or pets are around, swap old glass for acrylic or add safety film, and test old paint for lead.</p>"
  ],
  "key": "rdiv-11"
 },
 {
  "n": 12,
  "title": "Finish the Back of a Cube Bookcase",
  "paras": [
   "<p><strong>A bookcase divider only works if the back looks good too.</strong></p>",
   "<p>A white cube bookcase with baskets stands in an open living space here.</p>",
   "<p>Use an open-back unit or tack fabric over the less visible side.</p>"
  ],
  "key": "rdiv-12"
 },
 {
  "n": 13,
  "title": "Put the Shelving on Casters",
  "paras": [
   "<p>Wheels make the divider flexible.</p>",
   "<p>A light wood rolling bookcase divides a bedroom from a seating area here.</p>",
   "<p>Use locking casters and keep heavy books on the bottom shelf.</p>"
  ],
  "key": "rdiv-13"
 },
 {
  "n": 14,
  "title": "Light a Plant Shelf Wall",
  "paras": [
   "<p>Plants make a divider feel alive.</p>",
   "<p>A tall wood shelf filled with plants and warm lights stands between living spaces here. Use warm 2700K strip lights and drought-tolerant plants.</p>"
  ],
  "key": "rdiv-14"
 },
 {
  "n": 15,
  "title": "Build a Plaster Wall with Niches",
  "paras": [
   "<p>A built wall with openings is a lasting divider.</p>",
   "<p>A rounded cream plaster wall has open niches holding vases and plants here. Make each opening at least ten inches deep and vary the sizes.</p>"
  ],
  "key": "rdiv-15"
 },
 {
  "n": 16,
  "title": "Pair Slats with a Storage Bench",
  "paras": [
   "<p><strong>A slatted wall over a low unit works as a divider and a landing zone.</strong></p>",
   "<p>A soft green slat wall rises above a storage unit with candles here.</p>",
   "<p>Paint the wood a soft color so it doesn't read as a loading dock, and choose HT-stamped pallets if you use real ones.</p>"
  ],
  "key": "rdiv-16"
 },
 {
  "n": 17,
  "title": "Frame Reeded Glass in Black Steel",
  "paras": [
   "<p>Fluted glass sits between privacy and light.</p>",
   "<p>A black-framed reeded glass partition separates a dining area from a living room here.</p>",
   "<p>For rentals, apply fluted privacy film to clear glass.</p>"
  ],
  "key": "rdiv-17"
 },
 {
  "n": 18,
  "title": "Close a Room with Glass Sliding Doors",
  "paras": [
   "<p>Glass gives you a door that closes while the room stays bright.</p>",
   "<p>Floor-to-ceiling black-framed sliding glass doors surround this living room.</p>",
   "<p>Choose sliding doors where furniture would hit a swinging one.</p>"
  ],
  "key": "rdiv-18"
 },
 {
  "n": 19,
  "title": "Wall a Studio Bedroom in Steel and Glass",
  "paras": [
   "<p>Sleeping behind glass keeps both sides bright.</p>",
   "<p>A steel-framed glass wall separates a bedroom from a small living area here.</p>",
   "<p>Add sheer curtains on the bed side for privacy at night.</p>"
  ],
  "key": "rdiv-19"
 },
 {
  "n": 20,
  "title": "Put a Reeded Panel by the Front Door",
  "paras": [
   "<p>An entry divider solves a door that opens into the living room. A reeded glass panel with an arched top sits beside a front door and ottoman here.</p>",
   "<p><strong>Quick tip:</strong> Keep the panel three to four feet wide and leave a clear thirty-six inches to walk past.</p>"
  ],
  "key": "rdiv-20"
 },
 {
  "n": 21,
  "title": "Build a Bench into the Entry Partition",
  "paras": [
   "<p>A bench built into the divider adds seating, shoe storage and a screen.</p>",
   "<p>A caned partition with a storage bench stands beside a green door here.</p>",
   "<p>Make the seat seventeen to nineteen inches high and at least fifteen deep.</p>"
  ],
  "key": "rdiv-21"
 },
 {
  "n": 22,
  "title": "Top a Cabinet with Glass",
  "paras": [
   "<p><strong>Storage below and glass above gives the divider a job.</strong></p>",
   "<p>A dark wood cabinet topped with reeded glass divides the entry from the living room here.</p>",
   "<p>Add a ledge for keys and a lamp, and use a plug-in sconce.</p>"
  ],
  "key": "rdiv-22"
 },
 {
  "n": 23,
  "title": "Hang a Macramé Panel from the Ceiling",
  "paras": [
   "<p>A hanging divider is art that happens to separate a desk from a bed.</p>",
   "<p>A large macramé panel hangs from a ceiling rail between a bed and desk here.</p>",
   "<p>Use a rail or two heavy-duty hooks screwed into joists.</p>"
  ],
  "key": "rdiv-23"
 },
 {
  "n": 24,
  "title": "Hang Bead Curtains",
  "paras": [
   "<p>Beads divide without a heavy feeling.</p>",
   "<p>A floor-length bead curtain divides a dining area from a living room here. Choose a weighted bottom bar so the strings don't tangle.</p>"
  ],
  "key": "rdiv-24"
 },
 {
  "n": 25,
  "title": "Hang Plants at Staggered Heights",
  "paras": [
   "<p>A living screen takes no floor space.</p>",
   "<p>Plants hang at different heights beside a bed here. Choose trailing plants like pothos, or faux for reliable results.</p>"
  ],
  "key": "rdiv-25"
 },
 {
  "n": 26,
  "title": "Curtain an Archway",
  "paras": [
   "<p><strong>If you already have an opening, curtain it.</strong></p>",
   "<p>A sheer cream curtain gathers to one side of a wooden archway here.</p>",
   "<p>Mount the rod just above the opening and let the fabric stack to the side.</p>"
  ],
  "key": "rdiv-26"
 },
 {
  "n": 27,
  "title": "Hang Sliding Panels on a Ceiling Track",
  "paras": [
   "<p>Panel tracks are the tidiest way to hide a space.</p>",
   "<p>Linen sliding panels hang on a ceiling track in a living room here.</p>",
   "<p>Plan about a third of overlap between panels for full coverage.</p>"
  ],
  "key": "rdiv-27"
 },
 {
  "n": 28,
  "title": "Wrap the Bed in a Woven Screen",
  "paras": [
   "<p>A woven screen makes a bed feel like its own room.</p>",
   "<p>A large woven fiber screen stands at the foot of a bed here.</p>",
   "<p>Keep fibers at least three feet from any heater, candle or open flame.</p>"
  ],
  "key": "rdiv-28"
 },
 {
  "n": 29,
  "title": "Install Arched Glass Doors",
  "paras": [
   "<p>Glass doors give you a door's function with a window's light.</p>",
   "<p>Arched wood-framed glass doors open onto a living room here.</p>",
   "<p>Interior double doors usually need an opening of sixty to seventy-two inches, so measure first.</p>"
  ],
  "key": "rdiv-29"
 },
 {
  "n": 30,
  "title": "Slide a Barn Door on a Track",
  "paras": [
   "<p>A barn door costs you no swing space. A sliding barn door with vertical grooves divides a living room and office here.</p>",
   "<p><strong>Quick tip:</strong> The track should be about twice the door width and bolted into studs or a solid header.</p>"
  ],
  "key": "rdiv-30"
 },
 {
  "n": 31,
  "title": "Use a TV Wall as a Divider",
  "paras": [
   "<p>A freestanding wall can hold the TV on one side and hide a bedroom on the other.</p>",
   "<p>A wood wall holds a TV with a linear fireplace below here.</p>",
   "<p>Frame it with real studs and run cables inside the wall.</p>"
  ],
  "key": "rdiv-31"
 },
 {
  "n": 32,
  "title": "Put a Glass Fireplace Between Rooms",
  "paras": [
   "<p><strong>A see-through fireplace gives both rooms a focal point.</strong></p>",
   "<p>A double-sided glass fireplace sits in a stone wall between a living and dining area here.</p>",
   "<p>Electric models are simplest; gas and wood need a licensed installer and venting.</p>"
  ],
  "key": "rdiv-32"
 },
 {
  "n": 33,
  "title": "Line Up Bamboo Poles with Greenery",
  "paras": [
   "<p>A curved line of poles reads organic and doesn't close the space.</p>",
   "<p>Bamboo poles wrapped in trailing plants separate a kitchen and living area here.</p>",
   "<p>Fix the poles between floor and ceiling in a planter base or track, and use faux vines.</p>"
  ],
  "key": "rdiv-33"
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
<p>A room divider has one job: make one space feel like two without making either feel smaller.</p>
<p>Choose wrong and you get a dark corner, a wobbly screen or a wall that blocks your only window.</p>
<p>These 33 ideas cover slats, screens, shelves, glass, curtains and bigger builds, with the sizing and anchoring notes for each.</p>
${photo("hero")}

<h2>Five Rules for a Divider That Works</h2>
<p><strong>Start with the job.</strong> Decide whether you need to hide, block sound or only define a zone.</p>
<p><strong>Protect the light.</strong> Slats, glass and sheers keep a room bright.</p>
<p><strong>Anchor anything tall.</strong> Shelves and panels need feet, brackets or wall ties.</p>
<p><strong>Leave room to walk.</strong> Keep at least thirty-six inches of clear path.</p>
<p><strong>Finish both sides.</strong> The back is seen as often as the front.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Room Divider Mistakes (and Fixes)</h2>
<p><strong>Blocking the only window.</strong> Choose an open or see-through style instead of a solid one.</p>
<p><strong>Freestanding panels that tip.</strong> Pick deep feet or zigzag the screen.</p>
<p><strong>Ignoring fire safety.</strong> Keep fabric and fiber well away from heaters and flames.</p>
<p><strong>Forgetting the back of a bookcase.</strong> Add fabric or an open-back unit.</p>
<p>Decide what the divider has to hide, block or define before you choose the style. That answer will point to the right option on this list.</p>
`;

module.exports = { body };
