// Body content for "32 Japandi Living Room Ideas for 2027 That Feel Calm, Warm and Lived In". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "japandi-living-room-ideas-2027";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "japandi-living-room-ideas-2027-products";

const PHOTOS = {
 "jpl27-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1122240800939494469/",
  "label": "Hang a Paper Lantern Under Wood Beams",
  "alt": "Living room with wood ceiling beams, a round paper lantern, shoji doors, a cream sofa, and a round wooden coffee table"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1122240800939494469/",
  "label": "Hang a Paper Lantern Under Wood Beams",
  "alt": "Living room with wood ceiling beams, a round paper lantern, shoji doors, a cream sofa, and a round wooden coffee table"
 },
 "jpl27-02": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/1113444707913980312/",
  "label": "Fit a Lantern into a Corner Window",
  "alt": "Cream sectional sofa, low wood table, a woven chair, and a paper lantern in a room with shoji windows"
 },
 "jpl27-03": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/50384089577261036/",
  "label": "Create a Tatami Corner with a Bonsai",
  "alt": "Room with a shoji screen, a low sofa, a bonsai, tea set, and tatami mats"
 },
 "jpl27-04": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/940759809680757318/",
  "label": "Set a Black Stove Beside a Shoji Screen",
  "alt": "Modern black stove fireplace beside a shoji screen, a paper lantern, a round table, and an armchair"
 },
 "jpl27-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1125688869400276161/",
  "label": "Hang Calligraphy Art Above a Round Table",
  "alt": "Living room with ink circle art, a paper lantern, a wood-slat accent, a round table, and a woven throw"
 },
 "jpl27-06": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1132514637581164319/",
  "label": "Pair a Slat Panel with One Large Lantern",
  "alt": "Living room with a wood slat panel, a large paper lantern, shelves with pottery, and a boucle sofa"
 },
 "jpl27-07": {
  "w": 736,
  "h": 883,
  "pin": "https://www.pinterest.com/pin/983403268662537091/",
  "label": "Hang Three Landscape Prints in a Row",
  "alt": "Living room with three blue landscape prints, a paper lantern, a low coffee table, and a rattan ottoman"
 },
 "jpl27-08": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/726135139974047399/",
  "label": "Light Niches in a Shelf Wall",
  "alt": "Living room with a wall of lit niches holding dark pottery, a low cream sofa, and a bonsai in a bowl"
 },
 "jpl27-09": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/504543964525374792/",
  "label": "Clad the TV Wall in Slats",
  "alt": "Living room with a wood slat wall, a long low TV console, and a low sectional sofa on a jute rug"
 },
 "jpl27-10": {
  "w": 1649,
  "h": 2945,
  "pin": "https://www.pinterest.com/pin/280138039317772463/",
  "label": "Mix a Slat Wall with a Frosted Panel",
  "alt": "Wood slat wall with a frosted panel, a round art piece, and a low olive green sofa with a jute rug"
 },
 "jpl27-11": {
  "w": 1696,
  "h": 2528,
  "pin": "https://www.pinterest.com/pin/1150810511089683680/",
  "label": "Fold Down a Desk into a Slat Wall",
  "alt": "Slatted wood wall with a low sofa with a storage drawer, a wall-mounted desk, and an olive tree"
 },
 "jpl27-12": {
  "w": 2284,
  "h": 4096,
  "pin": "https://www.pinterest.com/pin/362187995058524386/",
  "label": "Hide a Light Above a Slat Wall",
  "alt": "Living room with a wood slat wall, hidden ceiling light, a round pendant, a small sofa, and plants"
 },
 "jpl27-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/300474606411268091/",
  "label": "Frame the TV with Cove Light and Stone",
  "alt": "Living room with a cove-lit TV wall, wood slat panels, a stone coffee table, and a curved sofa"
 },
 "jpl27-14": {
  "w": 736,
  "h": 1048,
  "pin": "https://www.pinterest.com/pin/1196337405675148/",
  "label": "Float Shelves Above a Green Sofa",
  "alt": "Floating shelves with pottery above a sage green sofa and a round jute rug on a concrete floor"
 },
 "jpl27-15": {
  "w": 1152,
  "h": 1728,
  "pin": "https://www.pinterest.com/pin/1108941108287377504/",
  "label": "Pair Floating Shelves with Ink Art",
  "alt": "Living room with a large ink painting, floating shelves with pottery, a stone coffee table, and a gray rug"
 },
 "jpl27-16": {
  "w": 735,
  "h": 1105,
  "pin": "https://www.pinterest.com/pin/331929435059938895/",
  "label": "Enjoy a Warm Evening View of the Courtyard",
  "alt": "Living room with a cream sofa, a low wooden table, a woven pouf, and a glass wall facing a garden"
 },
 "jpl27-17": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/1122381538415568919/",
  "label": "Curve a Sofa Toward a Bamboo Garden",
  "alt": "Curved cream sofa, two boucle chairs, a travertine cube table, and a window with bamboo outside"
 },
 "jpl27-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/212302569984409799/",
  "label": "Pair Wood-Framed Windows with a Chunky Table",
  "alt": "Living room with wood-framed windows, branches in a vase, a thick wood coffee table, and a jute rug"
 },
 "jpl27-19": {
  "w": 1672,
  "h": 2508,
  "pin": "https://www.pinterest.com/pin/67694800644498349/",
  "label": "Lower a Sofa to Floor Level with a Tea Tray",
  "alt": "Low cream daybed with pillows, a low wood table with a tea set and candles, and a round pouf"
 },
 "jpl27-20": {
  "w": 736,
  "h": 1048,
  "pin": "https://www.pinterest.com/pin/1032450283343577175/",
  "label": "Curve a Plaster Niche with a Geometric Rug",
  "alt": "Curved plaster niche with a lamp and books, a light sofa, round tables, and a geometric rug"
 },
 "jpl27-21": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/57843176458465606/",
  "label": "Clad a Wall in Pale Stone Beneath a Wood Ceiling",
  "alt": "Pale stone wall with a wood ceiling, a cream sofa, a round wood table, and large window"
 },
 "jpl27-22": {
  "w": 1018,
  "h": 1530,
  "pin": "https://www.pinterest.com/pin/1099441327850920903/",
  "label": "Stack Two Pendants Above a Curved Sofa",
  "alt": "Cream curved sofa with a low round table and two stacked paper pendants over a jute rug"
 },
 "jpl27-23": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/15833036185490504/",
  "label": "Top a Table with a Woven Pouf and a Scroll Painting",
  "alt": "Living room with a light wood coffee table, a woven pouf, a cream sectional, and a scroll painting"
 },
 "jpl27-24": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4598316091561309504/",
  "label": "Try a Black Round Coffee Table",
  "alt": "Living room with a black round table, large abstract art, a floor lamp, a gray sofa, and a jute rug"
 },
 "jpl27-25": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/714453928435740822/",
  "label": "Gather on Floor Cushions and Woven Poufs",
  "alt": "Living room with floor cushions, woven poufs, a low table, and a window with trees outside"
 },
 "jpl27-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/431712314307560483/",
  "label": "Set a Navy Sofa Beneath Ink Art",
  "alt": "Navy blue low sofa with olive and cream pillows beneath a framed ink painting and a tall vase of branches"
 },
 "jpl27-27": {
  "w": 736,
  "h": 1342,
  "pin": "https://www.pinterest.com/pin/606860118589231671/",
  "label": "Warm a Plaster Wall with a Leather Chair",
  "alt": "Plaster wall with sunlight, a rust leather armchair, a small side table, and a tree in a clay pot"
 },
 "jpl27-28": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/1136525656061441353/",
  "label": "Go Dark with Charcoal Walls and Slats",
  "alt": "Dark charcoal walls with wood slats, a paper pendant, a dark sofa, and a view of the city at night"
 },
 "jpl27-29": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/927600854517672493/",
  "label": "Hang Sheer Curtains and Place a Bonsai",
  "alt": "Living room with floor-length sheer curtains, a bonsai in a round pot, and a low cream sofa"
 },
 "jpl27-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/358880664079677595/",
  "label": "Open the Plan to a Wood Kitchen",
  "alt": "Open living room with a cream sofa, a light oak coffee table, and a kitchen with round pendants"
 },
 "jpl27-31": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/525232375316292884/",
  "label": "Add Burgundy to a Wavy Pendant Room",
  "alt": "Living room with a wavy pendant light, a curved cream sofa, burgundy pillows, and a round dark table"
 },
 "jpl27-32": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/1147221705111372670/",
  "label": "Brighten Everything with an All-White Japandi Room",
  "alt": "Bright living room with a cream L-shaped sofa, a light wood table, abstract art, and wall shelves"
 }
};

const PRODUCTS = {
 "jpl27-01": [
  {
   "asin": "B0C5D737ZS",
   "title": "Henjjras Large 23inch White Round Paper Lamp shade,Chinese",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F2ZSRBM5",
   "title": "oetmilc Linen Pendant Light shade 20INCH Round Can replace paper lantern",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-02": [
  {
   "asin": "B0BZNRBMT8",
   "title": "Floor Lamp for Living Room, Standing Lamp for Bedroom Column Tall Lamp",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HHCXJBS4",
   "title": "DUMOS Coffee Tables with Storage, Lifting Top for Living Room",
   "w": 500,
   "h": 484
  }
 ],
 "jpl27-03": [
  {
   "asin": "B01NAHZ4T8",
   "title": "Roundhill Furniture Oriental Shoji 4 Panel Screen Room Divider, Natual",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09MMX4NDQ",
   "title": "KITBRHOME Natural Igusa Rush Grass Floor Tatami Mat,Twin, 79\" x 39\" x 0.5\"",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-04": [
  {
   "asin": "B0F6CYX9X6",
   "title": "White Round Paper Lantern Lampshade, 20\"x20'' Large Paper Lanterns Pendant Light Shade",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01N5JTAAD",
   "title": "suyika Japanese Tetsubin Cast Iron Teapot Tea Kettle pot",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-05": [
  {
   "asin": "B0H4S6L554",
   "title": "Zen Enso Circle Canvas Wall Art Japanese Calligraphy Poster",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BR728TB6",
   "title": "L'AGRATY Chunky Knit Throw Blanket for Couch, 50'' x 60'' Knit Throw, Ivory",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-06": [
  {
   "asin": "B0CNRN73N4",
   "title": "2 Sets Jumbo Paper Lanterns White Pendant Light, 24 Inch, Round",
   "w": 499,
   "h": 500
  },
  {
   "asin": "B0C2HR1DW8",
   "title": "Retisee 2 Pcs Oval Paper Lantern Shade for Party Wedding, 24 Inch, White",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-07": [
  {
   "asin": "B0GHR59RWG",
   "title": "Japanese Zen Wall Art Set of 3，Minimalist Asian Wall Decor Cliff framed",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GGP5TKP3",
   "title": "Japanese Sakura Wall Art Set of 3, Mountain Landscape Canvas Prints",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-08": [
  {
   "asin": "B07XGKX327",
   "title": "Govee Warm White LED Strip Lights 16.4ft with Control Box, 3000K, Dimmable",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07X5J9NPP",
   "title": "MUZHI 8 inch Round Unglazed Ceramic Bonsai Pot with Bamboo Tray",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-09": [
  {
   "asin": "B0DKFLDPLW",
   "title": "MAHANCRIS 43.7” Floating TV Stand with Power Outlet, Wall-Mounted Entertainment Center",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G92CQ7KH",
   "title": "TONOR Wood Wall Panels for Interior Wall Decor-4 Pack 47.2\" x 23.6\"",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-10": [
  {
   "asin": "B0HGRC9CVX",
   "title": "3 Pcs Framed Vintage Flower Tree Round Wall Art Neutral Botanical Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HBWNSSXM",
   "title": "CFFJLHN Funny So Fresh and So Clean Bathroom Wall Art Round Wooden Decor",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-11": [
  {
   "asin": "B0DHZMRZK7",
   "title": "Under Bed Storage with Wheels 2Pack Storage Containers with Clear Window",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07TDGP13T",
   "title": "YUSING Wall Mounted Table",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-12": [
  {
   "asin": "B0DJX1ZXCZ",
   "title": "Luma Cove The 8.2FT/2.5M Modular Channel Assembly Kit for",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DCMM99KN",
   "title": "Hytsoeee(19.69Inch) Large Round Linen Fabric Lantern",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-13": [
  {
   "asin": "B0BJ1BY5HW",
   "title": "Pandery LED Strip Lights 32.8FT,Dimmable cob led Strip with Adapter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BCVS5TKF",
   "title": "PAUTIX COB LED Strip Light,LED Lights 16.4ft,UL Listed Warm White",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-14": [
  {
   "asin": "B0C4T4BVT3",
   "title": "WOPITUES Floating Shelves Set of 6 for Wall Decor & Storage, Rustic Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DJXXZ2F3",
   "title": "ZOMISIA Orthopedic Cat Couch Bed for Indoor Cats, Removable Washable Cover",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-15": [
  {
   "asin": "B091Z5Y9ZZ",
   "title": "INHABIT UNION 24in Oak Floating Shelves for Wall, Set of 2, Home Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CRVSCRMH",
   "title": "Sorbus 16 Inch Floating Shelves for Wall (2 Pack, Maple Wood)",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-16": [
  {
   "asin": "B0DZZGPLH9",
   "title": "Casafield Hand-Braided Jute Pouf Ottoman Footrest, 19\" W x 19\" D x 10-1/2\" H - Round",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H75G198J",
   "title": "FAMIDGE Low Coffee Table, Oval Japanese Floor Table with Solid Wood Legs",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-17": [
  {
   "asin": "B0HC1X7BSG",
   "title": "LIVILAND Faux Travertine End Table, Modern Stone Cube Side Table",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09HND5WF1",
   "title": "Yaheetech Small 25.5in Wide Sherpa Barrel Accent Chair for Bedroom, Ivory",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-18": [
  {
   "asin": "B0GS64BBJG",
   "title": "JXQTLINGMU 47\" Modern Coffee Table with Storage, Natural Oak",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FXB381QZ",
   "title": "Scandilivin Homes Jute Handwoven Natural Area Rug (8' x 10' Natural Ivory)",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-19": [
  {
   "asin": "B0DWZRJPT6",
   "title": "6th Generation Japanese Floor Futon Mattress - Extra-Thick 9-Layer",
   "w": 400,
   "h": 500
  },
  {
   "asin": "B08VDLHLZM",
   "title": "Velaze Cast Iron Teapot Set with Infuser,Japanese Style,2 Cups,700ML,23oz",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-20": [
  {
   "asin": "B09W4SGYMC",
   "title": "Smuxee Nesting Coffee Table Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09G2ZQFHP",
   "title": "aboxoo Coffee Table Nesting White Set of 2 Side Set Golden Frame",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-21": [
  {
   "asin": "B0CKRBWK64",
   "title": "Foindtower Linen Solid Decorative Throw Pillow Covers 18x18 Natural Beige",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FVXMRD1H",
   "title": "MIULEE Spring Boho Linen Fringe Decorative Pillow Covers Blue Ashes 20x20",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-22": [
  {
   "asin": "B0GZZSGNTC",
   "title": "Ropoloogy 6 Pack White Paper Lantern Lampshade 15.75” Hanging Paper Lamp",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D9BBX6FV",
   "title": "Coffee Table, 23.6\" Round Coffee Table with Metal Frame, Black Living Room Center Table",
   "w": 500,
   "h": 483
  }
 ],
 "jpl27-23": [
  {
   "asin": "B07NPND51D",
   "title": "MAHAO Straw Flat Seat Cushion, Handmade Floor Pouf Mat, Ottoman Footstool for Meditation",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H9XJPPK9",
   "title": "Garvee 33.5\" Round Light Oak Coffee Table for Living Room",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-24": [
  {
   "asin": "B0CDW797MM",
   "title": "SUNMORY Arc Floor Lamp, Modern Floor Lamp with 3 Color Temperatures Bulb",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FDFH61KW",
   "title": "75\" Tall Dimmable Arc Floor Lamp with Marble Base, Adjustable Height, Beige",
   "w": 400,
   "h": 500
  }
 ],
 "jpl27-25": [
  {
   "asin": "B0FWQY3DFB",
   "title": "Hihealer Meditation Cushion, Large Velvet Floor Pillow for Yoga, Meditation",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B8GT6M8R",
   "title": "Natudeco Tatami Floor Pillow Japanese Floor Seats Rattan Floor",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-26": [
  {
   "asin": "B09P9QSQQH",
   "title": "Super Sonic Black and White Ink Art 11x17 Gel Coat Framed Art Poster Print",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FJCQHK5B",
   "title": "Vanselia Ceramic Flower Vase Home Decor - Large Tall Farmhouse Table",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-27": [
  {
   "asin": "B0G35J5YTR",
   "title": "Wall Textured Paint, Cover up Wall Surface Defects (White)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GWHV78VF",
   "title": "VASAGLE Accent Chair, PU Leather Armchair, Button Tufted, Thick Cushion",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-28": [
  {
   "asin": "B07952T8F6",
   "title": "THE ONE All-In-One Paint & Primer - Charcoal Matte, 33.8 Fl Oz/1 Liter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B65GY3XL",
   "title": "AyshwillDec Black Woven Boho Chandelier Wicker Rattan Dome Pendant",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-29": [
  {
   "asin": "B082XSSMLK",
   "title": "Artificial Bonsai Tree, 9.5\" Faux Plant for Desk Shelf Office Home Decor",
   "w": 500,
   "h": 375
  },
  {
   "asin": "B0C1S8332K",
   "title": "MYSKY HOME Linen Curtains for Living Room",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-30": [
  {
   "asin": "B0HBK75TC8",
   "title": "Minimalist Smoked Grey Glass Pendant Light Fixture Ceiling Mount 1-Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H6HYWB8X",
   "title": "VASAGLE Coffee Table, 2-Tier Center Table with Rustic Charm and Clean Lines",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-31": [
  {
   "asin": "B07SB4QW37",
   "title": "DEZENE Throw Pillow Covers 18x18 Burgundy: Pack of 2 Cozy Soft Velvet",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FT821LF3",
   "title": "Bunliuys 2 Pack 18x18 Pillow Cover Velvet Pillow Covers",
   "w": 500,
   "h": 500
  }
 ],
 "jpl27-32": [
  {
   "asin": "B0GLHQK9B9",
   "title": "uniro Vintage Wall Art Prints Minimalist Abstract Beige & Black Canvas Oil Painting",
   "w": 395,
   "h": 500
  },
  {
   "asin": "B0H14X4Y5H",
   "title": "Piy Painting Beige and White Abstract Wave Canvas Print, Horizontal Wall Art",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang a Paper Lantern Under Wood Beams",
  "paras": [
   "<p>A ceiling with real beams needs very little else, and a round paper lantern is the right kind of quiet light.</p>",
   "<p>Here the lantern hangs beside shoji doors above a cream sofa and a round wooden coffee table.</p>",
   "<p>Choose a lantern about 24 inches across and hang it at least 7 feet above the floor. Use a warm 2700K bulb so the paper glows.</p>"
  ],
  "key": "jpl27-01"
 },
 {
  "n": 2,
  "title": "Fit a Lantern into a Corner Window",
  "paras": [
   "<p><strong>Corners are awkward in most rooms, but a window there gives you a reason to build a seating group around it.</strong></p>",
   "<p>A cream sectional, a low wood table, a woven chair and a paper lantern share a corner of shoji-style windows.</p>",
   "<p>Place the sectional with its back to the room and the long side toward the window. Keep the table no higher than the sofa's seat.</p>"
  ],
  "key": "jpl27-02"
 },
 {
  "n": 3,
  "title": "Create a Tatami Corner with a Bonsai",
  "paras": [
   "<p>A tatami corner doesn't need a full room, and a few mats will define a tea area in minutes.</p>",
   "<p>A shoji screen, low sofa, bonsai, tea set and tatami mats share a quiet corner.</p>",
   "<p>A standard tatami mat is about 3 by 6 feet. Two mats side by side make a small platform, and a bonsai on a low stand finishes it.</p>"
  ],
  "key": "jpl27-03"
 },
 {
  "n": 4,
  "title": "Set a Black Stove Beside a Shoji Screen",
  "paras": [
   "<p>A small black stove brings warmth and a strong, simple shape to a pale room.</p>",
   "<p>A modern black stove fireplace stands beside a shoji screen, a paper lantern, a round table and an armchair. Keep at least three feet of clearance on all sides, follow local code for the flue, and add a stone or tile hearth pad underneath.</p>"
  ],
  "key": "jpl27-04"
 },
 {
  "n": 5,
  "title": "Hang Calligraphy Art Above a Round Table",
  "paras": [
   "<p>Ink circles, known as ensō, give a Japandi wall a focal point that isn't a picture frame.</p>",
   "<p>Ink circle art hangs beside a wood-slat accent over a round table with a woven throw and a lantern. Hang the piece so its center sits about 57 inches from the floor. Choose a round table so no corner competes with the painting.</p>"
  ],
  "key": "jpl27-05"
 },
 {
  "n": 6,
  "title": "Pair a Slat Panel with One Large Lantern",
  "paras": [
   "<p><strong>A single big lantern is more restful than three small ones.</strong></p>",
   "<p>A wood slat panel stands beside a large paper lantern, shelves with pottery and a boucle sofa.</p>",
   "<p>Place shelves about 14 inches deep at most, and limit pottery to five or six pieces. Leave a shelf empty on purpose. Shelves of different widths look more natural than a matching set.</p>"
  ],
  "key": "jpl27-06"
 },
 {
  "n": 7,
  "title": "Hang Three Landscape Prints in a Row",
  "paras": [
   "<p>Three prints of the same size give a wall rhythm without using a gallery grid.</p>",
   "<p>Three blue landscape prints hang above a low coffee table and rattan ottoman, with a lantern close by.</p>",
   "<p>Hang them with two inches between frames, and keep the center at 57 inches. Choose frames in light oak or black.</p>"
  ],
  "key": "jpl27-07"
 },
 {
  "n": 8,
  "title": "Light Niches in a Shelf Wall",
  "paras": [
   "<p>A lit niche makes objects look like they're in a gallery, and it suits a room with a few precious pieces.</p>",
   "<p>A wall of lit niches holds dark pottery above a low cream sofa, with a bonsai in a bowl nearby.</p>",
   "<p>Use LED strips at 2700K in each niche and keep the depth about 10 inches. Place one piece per niche for a calm look.</p>"
  ],
  "key": "jpl27-08"
 },
 {
  "n": 9,
  "title": "Clad the TV Wall in Slats",
  "paras": [
   "<p>A slatted wall hides the black rectangle of a TV and adds warmth to a large wall.</p>",
   "<p>A wood slat wall holds a long low TV console, with a low sectional sofa on a jute rug in front.</p>",
   "<p>Use slats about 1 inch wide with a half-inch gap, and leave a felt backing so sound isn't bounced around the room.</p>"
  ],
  "key": "jpl27-09"
 },
 {
  "n": 10,
  "title": "Mix a Slat Wall with a Frosted Panel",
  "paras": [
   "<p>A frosted panel behind wood gives you texture and a soft light at the same time. A wood slat wall includes a frosted panel and a round art piece above a low olive green sofa on a jute rug.</p>",
   "<p><strong>Quick tip:</strong> Put a light behind the frosted panel to make it glow. Olive green balances the wood without competing.</p>"
  ],
  "key": "jpl27-10"
 },
 {
  "n": 11,
  "title": "Fold Down a Desk into a Slat Wall",
  "paras": [
   "<p>A wall-mounted desk is a smart answer in a small living room where a home office has no room of its own.</p>",
   "<p>A slatted wall hides a wall-mounted desk beside a low sofa with a storage drawer and an olive tree.</p>",
   "<p>A fold-down desk 24 inches deep and 36 inches wide is enough for a laptop. Mount it at 29 inches high.</p>"
  ],
  "key": "jpl27-11"
 },
 {
  "n": 12,
  "title": "Hide a Light Above a Slat Wall",
  "paras": [
   "<p><strong>Cove lighting washes a wall with light and makes wood look deeper.</strong></p>",
   "<p>A wood slat wall has a hidden ceiling light, a round pendant, a small sofa and plants.</p>",
   "<p>Install the light strip about 6 inches from the wall so the beams reach the slats evenly. Choose a dimmable driver. Test the light at night before you fix the strip for good.</p>"
  ],
  "key": "jpl27-12"
 },
 {
  "n": 13,
  "title": "Frame the TV with Cove Light and Stone",
  "paras": [
   "<p>Lighting behind a TV reduces eye strain and makes the wall glow.</p>",
   "<p>A cove-lit TV wall has wood slat panels, a stone coffee table and a curved sofa.</p>",
   "<p>Choose warm white strips with a CRI above 90 so wood looks natural. Place a stone table at least 16 inches from the sofa.</p>"
  ],
  "key": "jpl27-13"
 },
 {
  "n": 14,
  "title": "Float Shelves Above a Green Sofa",
  "paras": [
   "<p>A sage sofa under open shelves feels like a gallery without the fuss.</p>",
   "<p>Floating shelves hold pottery above a sage green sofa and a round jute rug on a concrete floor. Mount shelves 12 inches above the sofa's back and keep each one under 40 inches wide. Anchor into studs. Leave a few inches between the shelf and the top of the sofa so heads clear it.</p>"
  ],
  "key": "jpl27-14"
 },
 {
  "n": 15,
  "title": "Pair Floating Shelves with Ink Art",
  "paras": [
   "<p>A large painting and a shelf need each other for balance.</p>",
   "<p>A large ink painting hangs beside floating shelves with pottery, a stone coffee table and a gray rug. Put the painting on the side with the window, and shelves on the side with the door. Limit pottery to two colors. Repeat one shelf color in the rug to link the wall and the floor.</p>"
  ],
  "key": "jpl27-15"
 },
 {
  "n": 16,
  "title": "Enjoy a Warm Evening View of the Courtyard",
  "paras": [
   "<p><strong>A glass wall to a garden makes a room feel larger at once.</strong></p>",
   "<p>A cream sofa, low wooden table and woven pouf face a glass wall that looks onto a garden.</p>",
   "<p>Keep the furniture low so the view isn't blocked, and use dimmable lamps so the glass doesn't turn into a mirror at night.</p>"
  ],
  "key": "jpl27-16"
 },
 {
  "n": 17,
  "title": "Curve a Sofa Toward a Bamboo Garden",
  "paras": [
   "<p>A curved sofa invites conversation and follows the shape of a window.</p>",
   "<p>A curved cream sofa, two boucle chairs and a travertine cube table face a window with bamboo outside.</p>",
   "<p>Leave about 30 inches of walkway around the seating group. Choose a cube table about 16 inches high. Bamboo outside is a good backdrop because it moves in light wind, and it gives the room something to watch, so keep the window uncovered when you can.</p>"
  ],
  "key": "jpl27-17"
 },
 {
  "n": 18,
  "title": "Pair Wood-Framed Windows with a Chunky Table",
  "paras": [
   "<p>Thick wood furniture looks right when the window frames are also wood.</p>",
   "<p>Wood-framed windows, branches in a vase, a thick wood coffee table and a jute rug create a calm space.</p>",
   "<p>Choose a table with a top at least 2 inches thick. Use a single branch arrangement in a tall vase, not a bouquet.</p>"
  ],
  "key": "jpl27-18"
 },
 {
  "n": 19,
  "title": "Lower a Sofa to Floor Level with a Tea Tray",
  "paras": [
   "<p>A daybed-style sofa is perfect for the ritual of tea, and it's very easy on the eyes.</p>",
   "<p>A low cream daybed with pillows faces a wood table with a tea set and candles, beside a round pouf.</p>",
   "<p>Aim for a seat height of about 12 inches, and add a firm back cushion. Keep candles in glass holders.</p>"
  ],
  "key": "jpl27-19"
 },
 {
  "n": 20,
  "title": "Curve a Plaster Niche with a Geometric Rug",
  "paras": [
   "<p>A curved niche adds softness in a room full of straight lines. A curved plaster niche holds a lamp and books beside a light sofa, round tables and a geometric rug.</p>",
   "<p><strong>Quick tip:</strong> Choose a rug with a quiet geometric pattern in two tones. Keep the niche at least 12 inches deep.</p>"
  ],
  "key": "jpl27-20"
 },
 {
  "n": 21,
  "title": "Clad a Wall in Pale Stone Beneath a Wood Ceiling",
  "paras": [
   "<p>A stone wall next to wood is a strong, simple pairing.</p>",
   "<p>A pale stone wall with a wood ceiling sits beside a cream sofa, a round wood table and a large window.</p>",
   "<p>Use a honed stone, not polished, so it stays soft in light. Repeat the wood tone on the table. Let the stone run to the ceiling for a bolder look, or stop it at the mantel for a lighter one.</p>"
  ],
  "key": "jpl27-21"
 },
 {
  "n": 22,
  "title": "Stack Two Pendants Above a Curved Sofa",
  "paras": [
   "<p><strong>Stacked pendants add height without adding furniture.</strong></p>",
   "<p>A cream curved sofa with a low round table sits under two stacked paper pendants over a jute rug.</p>",
   "<p>Hang the lower pendant about 30 inches above the table and the upper one 18 inches higher. Use warm bulbs. Measure the drop from the ceiling first, since long pendants look awkward over a low table, and fix the cords so they hang straight.</p>"
  ],
  "key": "jpl27-22"
 },
 {
  "n": 23,
  "title": "Top a Table with a Woven Pouf and a Scroll Painting",
  "paras": [
   "<p>A scroll painting gives a modern room an old-world touch.</p>",
   "<p>A light wood coffee table, woven pouf and cream sectional sit beneath a scroll painting.</p>",
   "<p>Hang the scroll about 6 inches above the sofa's back. Use a round pouf as extra seating. Look for a painting with a lot of empty space, because the quiet areas are what give a Japandi wall its calm, and place the pouf where it won't block the walkway.</p>"
  ],
  "key": "jpl27-23"
 },
 {
  "n": 24,
  "title": "Try a Black Round Coffee Table",
  "paras": [
   "<p>A dark table grounds a pale room and makes it look finished.</p>",
   "<p>A black round table sits under large abstract art with a floor lamp, a gray sofa and a jute rug. Choose a table 30 to 36 inches across. Keep the art in muted tones so the black table is the one strong element.</p>"
  ],
  "key": "jpl27-24"
 },
 {
  "n": 25,
  "title": "Gather on Floor Cushions and Woven Poufs",
  "paras": [
   "<p>Floor seating is a nice break from chairs and it keeps the room flexible.</p>",
   "<p>Floor cushions and woven poufs sit around a low table by a window with trees outside. Choose cushions 24 inches square and at least 4 inches thick. Store extras in a basket. A low table between the cushions gives people somewhere to put a cup, and opening the window lets the trees do the decorating, so keep other objects to a minimum.</p>"
  ],
  "key": "jpl27-25"
 },
 {
  "n": 26,
  "title": "Set a Navy Sofa Beneath Ink Art",
  "paras": [
   "<p><strong>Navy is a quiet way to add color to Japandi, and it pairs with wood.</strong></p>",
   "<p>A navy blue low sofa with olive and cream pillows sits beneath a framed ink painting and a tall vase of branches.</p>",
   "<p>Use two pillows in muted olive and one cream. Hang the painting about 8 inches above the sofa.</p>"
  ],
  "key": "jpl27-26"
 },
 {
  "n": 27,
  "title": "Warm a Plaster Wall with a Leather Chair",
  "paras": [
   "<p>A rust leather chair adds warmth that wood alone can't.</p>",
   "<p>A plaster wall catches sunlight above a rust leather armchair, a small side table and a tree in a clay pot.</p>",
   "<p>Pick a chair with a low back and a simple frame. The tree should be about 5 feet tall. Rust leather ages well and picks up the color of the wall in raking light, so place the chair where the sun hits in the late afternoon.</p>"
  ],
  "key": "jpl27-27"
 },
 {
  "n": 28,
  "title": "Go Dark with Charcoal Walls and Slats",
  "paras": [
   "<p>Dark Japandi suits a room with little daylight, and it can feel like a cocoon.</p>",
   "<p>Dark charcoal walls carry wood slats, a paper pendant and a dark sofa, with a view of the city at night.</p>",
   "<p>Use matte paint and bring in light through lamps at low height. Repeat the wood for warmth.</p>"
  ],
  "key": "jpl27-28"
 },
 {
  "n": 29,
  "title": "Hang Sheer Curtains and Place a Bonsai",
  "paras": [
   "<p>Sheer curtains soften daylight and keep the room private without closing it off.</p>",
   "<p>Floor-length sheer curtains frame a bonsai in a round pot and a low cream sofa.</p>",
   "<p>Hang the rod at ceiling height and let the fabric puddle half an inch. Keep the bonsai near the window. A bonsai needs bright, indirect light and regular watering, so don't place it too far from the glass, and turn it a quarter each week to keep the shape even.</p>"
  ],
  "key": "jpl27-29"
 },
 {
  "n": 30,
  "title": "Open the Plan to a Wood Kitchen",
  "paras": [
   "<p>When living and cooking share a room, repeat materials across both. An open living room with a cream sofa and a light oak coffee table connects to a kitchen with round pendants.</p>",
   "<p><strong>Quick tip:</strong> Use the same oak in the coffee table and the cabinets, and repeat the pendant shape from the kitchen in the living room.</p>"
  ],
  "key": "jpl27-30"
 },
 {
  "n": 31,
  "title": "Add Burgundy to a Wavy Pendant Room",
  "paras": [
   "<p>A single deep color brings warmth to a neutral room and keeps it from feeling flat.</p>",
   "<p>A wavy pendant hangs above a curved cream sofa with burgundy pillows and a round dark table.</p>",
   "<p>Limit the burgundy to two pillows and one throw. The wavy pendant adds the room's one curve. A curved sofa plus a round table is a nice pair, because neither shape fights with the pendant above, and the burgundy stays warm against the cream and wood.</p>"
  ],
  "key": "jpl27-31"
 },
 {
  "n": 32,
  "title": "Brighten Everything with an All-White Japandi Room",
  "paras": [
   "<p><strong>White Japandi works when the room has texture in every surface.</strong></p>",
   "<p>A bright living room has a cream L-shaped sofa, light wood table, abstract art and wall shelves.</p>",
   "<p>Use boucle, linen and wood so the room doesn't look flat. Add a single dark object for contrast. Keep wall shelves sparse, with one vase, one book stack and a plant, so the white feels intentional and not bare, and choose artwork with a soft palette.</p>"
  ],
  "key": "jpl27-32"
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
<p>Japandi gets described as minimal, but the rooms that actually feel good to sit in are warmer than that. They have a lot of wood, a lot of texture and a few well-chosen objects, rather than an empty white box.</p>
<p>The thirty-two rooms below run from dark and dramatic to bright and airy. I've pulled out the proportions, heights and materials that make each one work, so you can borrow the structure even if you don't copy the furniture.</p>
${photo("hero")}

<h2>The Numbers Behind the Look</h2>
<p>Japandi furniture sits low. Sofa seats are usually 14 to 16 inches high, and coffee tables 12 to 15. That lower line makes a ceiling feel higher, and it pushes the room's weight toward the floor.</p>
<p>For color, aim for about sixty percent neutrals (cream, oat, stone), thirty percent wood, and ten percent something dark like black iron, charcoal or deep green. Anything brighter needs to be in a plant.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>What I'd Skip If You Want It to Feel Lived In</h2>
<p>Skip the matching set. A Japandi room with a single wood tone everywhere feels like a showroom. Mix oak with walnut, or a pale ash with a darker table, so the grain varies.</p>
<p>Skip anything that only looks good empty. A bowl that holds keys, a tray for the remote and a basket for throws make the room work day to day, and they're exactly the kind of modest objects the style is built around.</p>
<p>Start with lighting and the sofa. A warm lantern, a low sofa and a round wood table will get you eighty percent of the way, and the rest is slow, careful editing.</p>
`;

module.exports = { body };
