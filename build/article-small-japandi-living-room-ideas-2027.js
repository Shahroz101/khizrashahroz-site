// Body content for "20 Small Japandi Living Room Ideas for 2027 That Feel Open and Warm". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "small-japandi-living-room-ideas-2027";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "small-japandi-living-room-ideas-2027-products";

const PHOTOS = {
 "jps27-01": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/312578030417239057/",
  "label": "Divide a Narrow Room with a Slatted Screen",
  "alt": "Narrow living room with a dark slat divider, a low TV console, an L-shaped sofa, and a wooden coffee table"
 },
 "hero": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/312578030417239057/",
  "label": "Divide a Narrow Room with a Slatted Screen",
  "alt": "Narrow living room with a dark slat divider, a low TV console, an L-shaped sofa, and a wooden coffee table"
 },
 "jps27-02": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/332562753759601151/",
  "label": "Tuck a Sleeping Corner into a Studio",
  "alt": "Open studio with a bed in the back, built-in shelves, a small sofa, and a low table"
 },
 "jps27-03": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/332562753759601150/",
  "label": "Pair a Desk with a Bed by the Window",
  "alt": "Open studio with a low sofa, a desk by the window, shelves, and a bed beyond"
 },
 "jps27-04": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/1093811828287710165/",
  "label": "Hide the TV in a Slatted Cabinet Wall",
  "alt": "Wall of wood slatted cabinets and open shelves with a TV, a small sectional, and a large basket"
 },
 "jps27-05": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/1125899975632617565/",
  "label": "Hang a Rattan Pendant over a White Sectional",
  "alt": "Bright living room with a rattan pendant, a white sectional, a tall shelf, and a TV on a floating console"
 },
 "jps27-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/336151559711639126/",
  "label": "Slide Shoji Doors to the Bedroom",
  "alt": "Living room with sliding shoji doors to a bedroom, a paper lantern, a stone coffee table, and a TV"
 },
 "jps27-07": {
  "w": 1000,
  "h": 1665,
  "pin": "https://www.pinterest.com/pin/339669996917506500/",
  "label": "Light a Small Room with a Lantern and Bonsai",
  "alt": "Small living room with a glowing paper lantern, a bonsai, a low sofa, a round table, and tall sheer curtains"
 },
 "jps27-08": {
  "w": 1000,
  "h": 1496,
  "pin": "https://www.pinterest.com/pin/1128151775446649423/",
  "label": "Add a Lower Shelf to a Wood Coffee Table",
  "alt": "Living room with a wooden coffee table with a lower shelf, a paper lantern, a sofa, and a TV console"
 },
 "jps27-09": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1025483777689243644/",
  "label": "Place a Daybed Sofa Under a Tall Window",
  "alt": "Living room with a round paper lantern, a tall window, built-in shelves, and a daybed-style sofa"
 },
 "jps27-10": {
  "w": 1020,
  "h": 1532,
  "pin": "https://www.pinterest.com/pin/1099441327848922976/",
  "label": "Rest Abstract Art over a Live-Edge Table",
  "alt": "Living room with a round lantern, large abstract art, a low sofa, and a live-edge coffee table"
 },
 "jps27-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/51580358229302835/",
  "label": "Arc a Floor Lamp over the Sofa",
  "alt": "Living room with an arc floor lamp, a potted olive tree, a boucle sofa, and a stone coffee table"
 },
 "jps27-12": {
  "w": 1080,
  "h": 1824,
  "pin": "https://www.pinterest.com/pin/1144969905305916642/",
  "label": "Add Tea to a Corner with a Tall Tree",
  "alt": "Small living room with a tall potted tree, sheer curtains, a gray L-shaped sofa, and a round table with tea"
 },
 "jps27-13": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/11188699075569960/",
  "label": "Frame a City View with a Lantern",
  "alt": "Narrow living room with a paper lantern, a jute rug, a sofa, a chair, and a window with city views"
 },
 "jps27-14": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/663295851417005237/",
  "label": "Glow with Rattan Pendants over a Cream Sectional",
  "alt": "Living room with a cream sectional, a round wood table, rattan pendants, and a warm glow"
 },
 "jps27-15": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/353603008266159385/",
  "label": "Make a Reading Corner with Wall Shelves",
  "alt": "Reading chair with a throw, a side table, a floor lamp, and wall shelves with books and plants"
 },
 "jps27-16": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/71353975343593257/",
  "label": "Paint a Green Accent Wall and Hold a Ladder Shelf",
  "alt": "Living room with an olive green wall, a ladder shelf with plants, a low sofa, and a round table with lanterns"
 },
 "jps27-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/541628292710230917/",
  "label": "Build a Wavy Wall Bookshelf",
  "alt": "Wavy wood wall bookshelf filled with books and small vases in a light-colored room"
 },
 "jps27-18": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/491103534389893859/",
  "label": "Tuck Storage into a Round Table",
  "alt": "Round wood coffee table with open storage, a cream sofa, a bonsai, pampas grass, and a shoji window"
 },
 "jps27-19": {
  "w": 1280,
  "h": 1936,
  "pin": "https://www.pinterest.com/pin/1135610862321907045/",
  "label": "Lean an Oval Mirror Against a Monstera",
  "alt": "Living room with a tall oval mirror, a large monstera, and a cream boucle sofa"
 },
 "jps27-20": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/489414684535226206/",
  "label": "Frame a Fireplace with Rattan Pendants",
  "alt": "Living room with a stone fireplace, two rattan pendants, boucle chairs, and a bonsai"
 }
};

const PRODUCTS = {
 "jps27-01": [
  {
   "asin": "B0DFH8C526",
   "title": "SUNALLY Room Divider for Separation 28-114in(W) Privacy Wall Divider, Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F5WKX8WT",
   "title": "Mordchil HF Bamboo TV Stand for TVs up to 65\", Media TV Console Table with Storage, Acce",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-02": [
  {
   "asin": "B0GKMRTR88",
   "title": "CAPHAUS Sturdy Room 13-Inch Cube Storage Organizer Shelf, with Extra Thick Exterior Edge",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HBBZZP8B",
   "title": "COMAX Boneless Futon Sofa Bed, 59\" Small Low-Profile Floor Couch, Green",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-03": [
  {
   "asin": "B0GKDQ775P",
   "title": "Pamray 32 Inch Small Computer Desk with Monitor Stand and 2 Drawers",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DSPGMJKN",
   "title": "Pamray 32 Inch Small Computer Desk with 2 Drawers for Bedroom Study",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-04": [
  {
   "asin": "B0G35362NK",
   "title": "Sintuff 2 Set 16.25'' W X 22.5'' H Unfinished Pine Wood Cabinet Doors",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F32SNNPH",
   "title": "Cinnvoice 2 Pcs 12'' W x 24'' H Unfinished Pine Kitchen Cabinet Door",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-05": [
  {
   "asin": "B0DKXJZX9L",
   "title": "Garvot Plug in Pendant Light Rattan Hanging Lamp Pendant Light",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HQZYXKQB",
   "title": "Homall L Shaped Convertible Sectional Sofa Couch,Corduroy Fabric, Milk White",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-06": [
  {
   "asin": "B01MSXEB3B",
   "title": "Roundhill Furniture Oriental Shoji 4 Panel Screen Room Divider, Cherry",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HFNGJ62Y",
   "title": "Patio Watcher 28\" Round Coffee Table, Travertine Look, Off-White",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-07": [
  {
   "asin": "B0C5WSDCY2",
   "title": "Henjjras large White Oblate Pendant Lamp Shade 55.5cm(21.85in)",
   "w": 375,
   "h": 500
  },
  {
   "asin": "B082XSSMLK",
   "title": "Artificial Bonsai Tree, 9.5\" Faux Plant for Desk Shelf Office Home Decor",
   "w": 500,
   "h": 375
  }
 ],
 "jps27-08": [
  {
   "asin": "B0FZHVWN9C",
   "title": "ZenStyle Industrial Coffee Table with Storage Shelf for Living Room",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F4XSQ7MN",
   "title": "NUOBESTY Lamp Shade",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-09": [
  {
   "asin": "B0C5D737ZS",
   "title": "Henjjras Large 23inch White Round Paper Lamp shade,Chinese",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H88BXVML",
   "title": "White Round Paper Lantern Lampshade, 14\"x14'' Hanging Paper Lantern",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-10": [
  {
   "asin": "B0FPCLP39N",
   "title": "Large Framed Abstract Mid Century Modern Wall Art for Living Room, 24x36 In",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GF2H72XG",
   "title": "DUHOME Live Edge Coffee Table, Unique Solid Teak Wood Slab",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-11": [
  {
   "asin": "B0CDW797MM",
   "title": "SUNMORY Arc Floor Lamp, Modern Floor Lamp with 3 Color Temperatures Bulb",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G1148J94",
   "title": "Waipfaru 6FT Artificial Olive Tree Indoor Tall Faux with Planter & Basket",
   "w": 353,
   "h": 500
  }
 ],
 "jps27-12": [
  {
   "asin": "B0DP6VR718",
   "title": "Flydeer 6FT Artificial Dracaena Tree with Tall White Planter, Floor Plant",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D5T6DZW",
   "title": "MIULEE 2 Panels White Sheer Curtains for Living Room 54 X 84 Inches",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-13": [
  {
   "asin": "B0BZNRBMT8",
   "title": "Floor Lamp for Living Room, Standing Lamp for Bedroom Column Tall Lamp",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09TNS3WSL",
   "title": "HOMEMONDE Rectangular Braided Jute Area Rug",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-14": [
  {
   "asin": "B0GR4VWQR5",
   "title": "Boho Rattan Lamp Shades - Handwoven Paper Rope Lampshades for Pendant Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F9DBXL1L",
   "title": "LUCORUSC Hanging Light Lamp Shades Boho Rattan Lamp Shades",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-15": [
  {
   "asin": "B0FVF4M1NB",
   "title": "Harwaya Floating Book Shelves for Wall Set of 3",
   "w": 377,
   "h": 500
  },
  {
   "asin": "B0CYFFXGXR",
   "title": "xympo Floating Invisible Bookshelf Wall Mounted (Set of 4) - Aluminum",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-16": [
  {
   "asin": "B07LFYHJY8",
   "title": "Krylon ColorMaxx 12 Oz. Satin Spray Paint, Italian Olive - 1 Each",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F6ML4QNK",
   "title": "Ladder Shelf, Foldable Plant Shelf Stand, 3-Tier Bamboo Bookshelf, 39.4In",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-17": [
  {
   "asin": "B0DKD27HPB",
   "title": "Ceramic Vase Set-3, Small Flower Vases for Decor, Modern Boho Farmhouse Style",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FCFHBG26",
   "title": "Vintage Vase Set of 3, Ceramic Vintage Flower Vases",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-18": [
  {
   "asin": "B09H5JZC97",
   "title": "Dried Pampas Grass Decor, 100 Stems Pampas Grass Contains Bunny Tails Dried Flowers",
   "w": 500,
   "h": 433
  },
  {
   "asin": "B0DK7CNW67",
   "title": "200PCS Dried Flower Bouquet",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-19": [
  {
   "asin": "B0DPHBHNPV",
   "title": "Antok 56\" x15” Arched Full Length Mirror, Floor Mirror with Stand,Gold",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GX8XCDZK",
   "title": "Der Rose 44\" Realistic Artificial Monstera Plant with EVA Leaves and Basket",
   "w": 500,
   "h": 500
  }
 ],
 "jps27-20": [
  {
   "asin": "B0CC28RL8V",
   "title": "WBinDX 6.7'' Woven Rattan Pendant Light Fixtures, 2 Pack Boho Hanging Light",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F4KRRZ2X",
   "title": "TERLEENART Hard Wired Rattan Pendant Lights Set of 2,Kitchen Island",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Divide a Narrow Room with a Slatted Screen",
  "paras": [
   "<p>A narrow room often has an awkward center, and a slatted divider turns it into two zones without closing anything off.</p>",
   "<p>A dark slat divider separates a low TV console from an L-shaped sofa and a wooden coffee table.</p>",
   "<p>Keep slats about an inch wide with a one-inch gap, and stand the divider 12 inches off the wall so you don't lose the sofa's back.</p>"
  ],
  "key": "jps27-01"
 },
 {
  "n": 2,
  "title": "Tuck a Sleeping Corner into a Studio",
  "paras": [
   "<p><strong>A studio needs one zone for sleep, and shelves can mark it without a wall.</strong></p>",
   "<p>An open studio has a bed in the back, built-in shelves, a small sofa and a low table.</p>",
   "<p>Place the shelves at the foot of the bed as a partial screen, about 4 feet tall. Keep the bed low and the bedding neutral.</p>"
  ],
  "key": "jps27-02"
 },
 {
  "n": 3,
  "title": "Pair a Desk with a Bed by the Window",
  "paras": [
   "<p>Putting a desk at the window gives you the best light, and it keeps the room from becoming a bedroom.</p>",
   "<p>An open studio has a low sofa, a desk by the window, shelves and a bed beyond.</p>",
   "<p>Use a desk 40 inches wide or smaller, and a chair that tucks in. Keep cables in a basket to avoid clutter.</p>"
  ],
  "key": "jps27-03"
 },
 {
  "n": 4,
  "title": "Hide the TV in a Slatted Cabinet Wall",
  "paras": [
   "<p>A cabinet wall gives you storage and hides the screen when you're not watching.</p>",
   "<p>A wall of wood slatted cabinets and open shelves holds a TV, a small sectional and a large basket. Use slatted doors with a felt backing, and leave open shelves for the few items you like to see.</p>"
  ],
  "key": "jps27-04"
 },
 {
  "n": 5,
  "title": "Hang a Rattan Pendant over a White Sectional",
  "paras": [
   "<p>A rattan pendant casts a pattern that makes a white room feel warm.</p>",
   "<p>A bright room has a rattan pendant, a white sectional, a tall shelf and a TV on a floating console. Use a pendant about 20 inches across, and hang it 7 feet above the floor. Choose a sectional under 90 inches wide.</p>"
  ],
  "key": "jps27-05"
 },
 {
  "n": 6,
  "title": "Slide Shoji Doors to the Bedroom",
  "paras": [
   "<p><strong>Sliding doors save the swing space of a hinged door, and shoji ones let light through.</strong></p>",
   "<p>Sliding shoji doors open to a bedroom beside a paper lantern, a stone coffee table and a TV.</p>",
   "<p>Use a ceiling track so the doors can slide without a floor rail. Keep the lantern at the corner.</p>"
  ],
  "key": "jps27-06"
 },
 {
  "n": 7,
  "title": "Light a Small Room with a Lantern and Bonsai",
  "paras": [
   "<p>A lantern and a bonsai are all you need to make a small room look composed.</p>",
   "<p>A glowing paper lantern hangs over a bonsai, low sofa and round table, with tall sheer curtains.</p>",
   "<p>Use curtains hung at the ceiling line so they add height. A 14-inch bonsai is right for a side table.</p>"
  ],
  "key": "jps27-07"
 },
 {
  "n": 8,
  "title": "Add a Lower Shelf to a Wood Coffee Table",
  "paras": [
   "<p>A lower shelf doubles a table's storage and keeps the surface clear.</p>",
   "<p>A wooden coffee table with a lower shelf sits near a paper lantern, a sofa and a TV console.</p>",
   "<p>Keep books and a basket on the shelf, and one object on top. Choose a table no taller than 16 inches.</p>"
  ],
  "key": "jps27-08"
 },
 {
  "n": 9,
  "title": "Place a Daybed Sofa Under a Tall Window",
  "paras": [
   "<p>A daybed sofa doubles as a guest bed and it keeps a small room feeling flexible.</p>",
   "<p>A round paper lantern hangs by a tall window with built-in shelves and a daybed-style sofa.</p>",
   "<p>Choose a daybed 72 to 80 inches long and add bolster cushions. Build shelves to 12 inches deep. Store extra bedding in a drawer under the seat.</p>"
  ],
  "key": "jps27-09"
 },
 {
  "n": 10,
  "title": "Rest Abstract Art over a Live-Edge Table",
  "paras": [
   "<p>A live-edge table has a shape that's organic, and it keeps a small room from feeling boxy. A round lantern, large abstract art and a low sofa surround a live-edge coffee table.</p>",
   "<p><strong>Quick tip:</strong> Pick art with soft colors, and hang it at 57 inches. A table 36 inches long suits a two-seat sofa.</p>"
  ],
  "key": "jps27-10"
 },
 {
  "n": 11,
  "title": "Arc a Floor Lamp over the Sofa",
  "paras": [
   "<p>An arc lamp saves you from a side table and puts light right where you read.</p>",
   "<p>An arc floor lamp, a potted olive tree, a boucle sofa and a stone coffee table share a small living room.</p>",
   "<p>Use a lamp with a weighted base and a 6-foot reach. Keep the olive tree in a pot 14 inches wide.</p>"
  ],
  "key": "jps27-11"
 },
 {
  "n": 12,
  "title": "Add Tea to a Corner with a Tall Tree",
  "paras": [
   "<p><strong>A tall tree draws the eye up and keeps a small room from feeling squat.</strong></p>",
   "<p>A tall potted tree stands by sheer curtains, a gray L-shaped sofa and a round table with a tea set.</p>",
   "<p>Choose a tree 6 feet tall, and keep it in a pot with a saucer. Place the tea set on a tray.</p>"
  ],
  "key": "jps27-12"
 },
 {
  "n": 13,
  "title": "Frame a City View with a Lantern",
  "paras": [
   "<p>When the view is the best thing in a room, let the furniture stay quiet.</p>",
   "<p>A paper lantern hangs in a narrow living room with a jute rug, a sofa, a chair and a window with city views.</p>",
   "<p>Set the sofa along the long wall and the chair at an angle to the window. Keep the rug at 5 by 8 feet.</p>"
  ],
  "key": "jps27-13"
 },
 {
  "n": 14,
  "title": "Glow with Rattan Pendants over a Cream Sectional",
  "paras": [
   "<p>Two pendants give a small room a gentle pool of light where you need it.</p>",
   "<p>A cream sectional, a round wood table and rattan pendants create a warm glow. Hang the pendants 30 inches above the table, and use bulbs at 2700K. Keep the sectional's arm height under 26 inches. A dimmer on the pendants lets the room shift from bright evening to low light in one motion.</p>"
  ],
  "key": "jps27-14"
 },
 {
  "n": 15,
  "title": "Make a Reading Corner with Wall Shelves",
  "paras": [
   "<p>A reading chair and a shelf make a corner that's useful and quiet.</p>",
   "<p>A reading chair with a throw, a side table and a floor lamp sits beside wall shelves with books and plants. Mount shelves above the chair at 48 inches. Use a lamp with an adjustable neck. Place the floor lamp behind your shoulder so light falls on the page.</p>"
  ],
  "key": "jps27-15"
 },
 {
  "n": 16,
  "title": "Paint a Green Accent Wall and Hold a Ladder Shelf",
  "paras": [
   "<p><strong>A single green wall adds depth to a small room, and a ladder shelf keeps things organized.</strong></p>",
   "<p>An olive green wall has a ladder shelf with plants, a low sofa and a round table with lanterns.</p>",
   "<p>Use a matte paint and a shelf that leans at 15 degrees. Keep the plants trailing.</p>"
  ],
  "key": "jps27-16"
 },
 {
  "n": 17,
  "title": "Build a Wavy Wall Bookshelf",
  "paras": [
   "<p>A wavy shelf is a piece of art that holds books, and it makes a small room feel special.</p>",
   "<p>A wavy wood wall bookshelf is filled with books and small vases in a light-colored room.</p>",
   "<p>Mount it with brackets into studs. Fill about two thirds of the shelves and leave the rest empty.</p>"
  ],
  "key": "jps27-17"
 },
 {
  "n": 18,
  "title": "Tuck Storage into a Round Table",
  "paras": [
   "<p>A coffee table with open storage is a fix for a small living room.</p>",
   "<p>A round wood coffee table with open storage sits by a cream sofa, a bonsai, pampas grass and a shoji window.</p>",
   "<p>Use the open compartments for baskets and blankets. Choose a table 32 inches across. Pampas grass in a narrow vase adds height without taking up any floor, and the open shelf keeps remotes and coasters close by.</p>"
  ],
  "key": "jps27-18"
 },
 {
  "n": 19,
  "title": "Lean an Oval Mirror Against a Monstera",
  "paras": [
   "<p>A tall mirror doubles light and gives the room a sense of depth.</p>",
   "<p>A tall oval mirror and a large monstera stand beside a cream boucle sofa.</p>",
   "<p>Lean the mirror against the wall at an angle. Keep the monstera in bright, indirect light. A monstera needs a turn every week so it grows evenly, and the mirror makes one plant look like two, which is a cheap way to add green to a small room.</p>"
  ],
  "key": "jps27-19"
 },
 {
  "n": 20,
  "title": "Frame a Fireplace with Rattan Pendants",
  "paras": [
   "<p>A fireplace is a natural focus, and two pendants balance it. A stone fireplace has two rattan pendants, boucle chairs and a bonsai beside it.</p>",
   "<p><strong>Quick tip:</strong> Hang the pendants to the left and right of the fireplace. Keep chairs at a 45-degree angle. Boucle chairs soften the stone, and the pendants should hang at the same height so the symmetry looks deliberate, with the bonsai placed on the hearth or a low stand to the side.</p>"
  ],
  "key": "jps27-20"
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
<p>Small rooms are where Japandi pays off. The style is built on low furniture, visible floor and very few objects, which is exactly what a 150-square-foot living room needs.</p>
<p>The trouble is that a small room can't hide mistakes. One oversized sofa, or three patterns, and it looks crowded. These twenty rooms show the same principles at small scale, with measurements for the tight spots.</p>
${photo("hero")}

<h2>Clear Floor Is Your Most Useful Material</h2>
<p>In a small Japandi room, see as much floor as you can. Choose furniture with legs, about 6 inches high, so light passes underneath. Wall-mounted shelves and floating consoles do the same job at a higher level.</p>
<p>Keep at least 30 inches for walkways and 16 inches between sofa and table. If a piece breaks those numbers, it's too big, even if it's the right style.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>The Three Things to Buy First</h2>
<p>A low sofa with slim arms, a round coffee table with storage and one warm lamp on a dimmer. Those three pieces set the proportions and the mood, and everything else can be added later without regret.</p>
<p>Resist the urge to fill blank wall. A single piece of art at the height of your eyes when seated does more than a gallery wall. If you want something to do with the rest, use a plant or a shelf with three objects.</p>
<p>And keep the palette to three tones. Two neutrals and one wood will make a 10-by-12 room feel larger than five colors in the same space.</p>
`;

module.exports = { body };
