// Body content for "32 Graduation Photo Booth Ideas for Backdrops, Frames and Props". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-photo-booth-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-photo-booth-ideas-products";

const PHOTOS = {
 "gpb-01": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/429319777002538831/",
  "label": "Build a Navy and Silver Arch with a Year Panel",
  "alt": "White arched panel reading 2026 GRAD with a navy, silver, and white balloon garland and a cap"
 },
 "hero": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/429319777002538831/",
  "label": "Build a Navy and Silver Arch with a Year Panel",
  "alt": "White arched panel reading 2026 GRAD with a navy, silver, and white balloon garland and a cap"
 },
 "gpb-02": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/429319777002538831/",
  "label": "Soften a Panel with Cream Balloons and a Burlap Bow",
  "alt": "White panel with a cream, peach, and white balloon garland topped with a burlap bow, a wicker vase, and roses"
 },
 "gpb-03": {
  "w": 736,
  "h": 863,
  "pin": "https://www.pinterest.com/pin/56506170344683913/",
  "label": "Shimmer with a Gold Sequin Arch",
  "alt": "White arch panel with a gold sequin arch and a champagne, gold, and white balloon garland"
 },
 "gpb-04": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/590534569955305218/",
  "label": "Use a Round White Backdrop with Warm Balloons",
  "alt": "Round white backdrop with Class of 2026 and a peach, gold, and cream balloon garland"
 },
 "gpb-05": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/573716440057736092/",
  "label": "Drape White Fabric with a Cap and 2026 Sign",
  "alt": "White draped fabric with a cap and 2026 sign and a black, gold, and white balloon garland"
 },
 "gpb-06": {
  "w": 589,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/774900679671428379/",
  "label": "Hang a Pink and Gold Garland on a Pallet Wall",
  "alt": "Pallet wall with Congrats Grad lettering and a pink, gold, and peach balloon garland on a patio"
 },
 "gpb-07": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/721913015316573056/",
  "label": "Cluster Black and Cream Balloons with Bows",
  "alt": "Cream, pearl, and black balloon cluster with black ribbon bows on a white slat panel with a cap"
 },
 "gpb-08": {
  "w": 1242,
  "h": 1422,
  "pin": "https://www.pinterest.com/pin/528750812525631873/",
  "label": "Shine with a Sequin Wave Panel and a Platform",
  "alt": "White wavy panel with gold sequin center, black, white, and gold balloons, and a round platform"
 },
 "gpb-09": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/6825836929730893/",
  "label": "Pair Two Arches, One with Paper Flowers",
  "alt": "Two white arched panels, one with Congrats Grad and the other with paper flowers, with a bouquet at the base"
 },
 "gpb-10": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/51439620740340890/",
  "label": "Glow Against a Rose Gold Sequin Wall",
  "alt": "Rose gold sequin wall with a neon Congrats Grad sign and a rose gold, peach, and white balloon garland"
 },
 "gpb-11": {
  "w": 1206,
  "h": 1081,
  "pin": "https://www.pinterest.com/pin/6825836930557001/",
  "label": "Split a Black and Silver Sequin Panel",
  "alt": "Black panel with a graduate drawing and a silver sequin panel with a Congrats neon and a black balloon garland"
 },
 "gpb-12": {
  "w": 236,
  "h": 295,
  "pin": "https://www.pinterest.com/pin/4610067637603067712/",
  "label": "Hang a Cap Banner on Cream Fabric",
  "alt": "Cream fabric backdrop with a grad cap banner, a tree, and a rug in a bright room"
 },
 "gpb-13": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/4611123198792765440/",
  "label": "Drape a Green Velvet Curtain with a Gown Setup",
  "alt": "Green velvet curtain with a Congratulations Graduates banner and a chair with a gown, a cap, and a sign"
 },
 "gpb-14": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/406590672619519304/",
  "label": "Shimmer a Silver Wall with Confetti Balloons",
  "alt": "Silver sequin wall with a name and Graduate sign and silver and white balloons with clear confetti ones"
 },
 "gpb-15": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4601975235063626560/",
  "label": "Stand a Canvas Banner with Tassels on a Wooden Frame",
  "alt": "White banner reading Congratulations Class of Year on a wooden stand with balloons and tassels"
 },
 "gpb-16": {
  "w": 736,
  "h": 1246,
  "pin": "https://www.pinterest.com/pin/576953402310200350/",
  "label": "Hang Earth-Tone Curtains with a Cap Garland",
  "alt": "Curtains in cream, tan, brown, and black with a garland of balloons, caps, and tassels and a stool with a cap"
 },
 "gpb-17": {
  "w": 674,
  "h": 1198,
  "pin": "https://www.pinterest.com/pin/588775351331249002/",
  "label": "Catch Light with a Silver Foil Curtain and Disco Balls",
  "alt": "Silver foil curtain with disco balls, foil stars, and a stool with a Grad 2025 sign"
 },
 "gpb-18": {
  "w": 897,
  "h": 1601,
  "pin": "https://www.pinterest.com/pin/928515648195079425/",
  "label": "Cover a Wall in Paper Flowers",
  "alt": "Wall covered with cream and tan paper flowers and the words Graduation 2026"
 },
 "gpb-19": {
  "w": 736,
  "h": 1180,
  "pin": "https://www.pinterest.com/pin/14847873768281374/",
  "label": "Backlight an Arch with Silver Balloons",
  "alt": "Lit arch panel with a drawing of a graduate, 2026 text, and silver and white balloons beside gold pedestals"
 },
 "gpb-20": {
  "w": 1170,
  "h": 1602,
  "pin": "https://www.pinterest.com/pin/28921622602658389/",
  "label": "Hold a Gown on a Stand Before a Hedge",
  "alt": "Green hedge wall with a Congratulations sign and palm leaves with a graduation gown on a stand"
 },
 "gpb-21": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/619667230022741207/",
  "label": "Frame a Pallet Wall with Greenery and a Chalkboard Sign",
  "alt": "Wood pallet wall with a greenery garland, pennants, a chalkboard sign reading Graduate, a cap, and a gown"
 },
 "gpb-22": {
  "w": 236,
  "h": 422,
  "pin": "https://www.pinterest.com/pin/4606619561471796544/",
  "label": "Pair a Rustic Wood Wall with a Guest Table",
  "alt": "Rustic wood wall with greenery, string lights, a Graduation 2024 sign, and a desk with a guestbook"
 },
 "gpb-23": {
  "w": 1000,
  "h": 1782,
  "pin": "https://www.pinterest.com/pin/612067405652693621/",
  "label": "Spell GRAD on a Pallet Wall with Lights",
  "alt": "Pallet wall with white GRAD letters, fairy lights, and a pink rug with crates and letters on the ground"
 },
 "gpb-24": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4601975222178724672/",
  "label": "Write a Photobooth Sign in Chalk",
  "alt": "Chalkboard sign on an easel reading Graduation Photobooth with eucalyptus and a stool with plates"
 },
 "gpb-25": {
  "w": 736,
  "h": 977,
  "pin": "https://www.pinterest.com/pin/186617978306030697/",
  "label": "Pin Paper Caps and Stars on a Black Wall",
  "alt": "Black wall of paper caps with gold stars and a gold pennant banner with stools below"
 },
 "gpb-26": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/352406739614456229/",
  "label": "Set Up a Champagne Wall in a Black Arch",
  "alt": "Black arch with But First Champagne and rows of champagne glasses, a bucket, and flowers on lawn"
 },
 "gpb-27": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/64387469668981681/",
  "label": "Tape a Newspaper Backdrop Behind Pastel Balloons",
  "alt": "Black-and-white newspaper backdrop with Seniors Class of 2027 and a pink and blue balloon column against a house"
 },
 "gpb-28": {
  "w": 236,
  "h": 422,
  "pin": "https://www.pinterest.com/pin/4596134662623196736/",
  "label": "Light a Neon Frame That Says Dream Big",
  "alt": "Neon frame with Dream Big You Did It, Class of 2024 Grad, and balloons at the base in a dark room"
 },
 "gpb-29": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1000362135974678643/",
  "label": "Roll Out a Step-and-Repeat with a Red Carpet",
  "alt": "Black backdrop with repeated logos, a red carpet, and gold stanchions with ropes"
 },
 "gpb-30": {
  "w": 3024,
  "h": 4032,
  "pin": "https://www.pinterest.com/pin/68117013103992958/",
  "label": "Frame a Guest in a Copper Polaroid",
  "alt": "Copper frame holding a large white Polaroid-style frame with Class of 2021 on a leafy background"
 },
 "gpb-31": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/1337074878153441/",
  "label": "Cover a Black Frame with Paper Flowers",
  "alt": "Large black photo frame covered with black, white, and gold paper flowers with a year banner"
 },
 "gpb-32": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/583145851801527312/",
  "label": "Add a QR Code to a Photo Frame",
  "alt": "Black photo frame with gold text Dream Achieve Celebrate Class of 20XX, a name, and a QR code to share"
 }
};

const PRODUCTS = {
 "gpb-01": [
  {
   "asin": "B09B95QDCM",
   "title": "Zesliwy Navy Blue Silver Balloons Garland Kit, White Confetti, Party decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DM1X8W3D",
   "title": "bricia Wedding Arch Backdrop Stand Cover",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-02": [
  {
   "asin": "B0CXP6XT15",
   "title": "Amandir 153pcs White Sand Balloon Garland Arch Kit Different Sizes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08T8X2QG3",
   "title": "Ribbli Burlap Wired Edge Ribbon,1-1/2 Inch x 10 Yard,Natural,Solid for Big Bow,Wreath,Tree",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-03": [
  {
   "asin": "B09PG1W8MS",
   "title": "COKAOBE LiteGrid Series Shimmer Wall Backdrop - 24Pcs Light Gold",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BFFCWK8Y",
   "title": "RainbowQ 165 Pcs Gold Balloons Arch Kit Different Sizes Metallic Garland",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-04": [
  {
   "asin": "B0C45CGZ7T",
   "title": "Wokceer Round Backdrop Stand 8FT White Wedding Balloon Arch Stand for Party",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09PMP6RDM",
   "title": "Harfirbe Round Backdrop Stand Circle Arch",
   "w": 500,
   "h": 471
  }
 ],
 "gpb-05": [
  {
   "asin": "B0B1ZWVJWK",
   "title": "20ftx10ft White Backdrop Curtains for Weddings Parties",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CLLR9G82",
   "title": "YMSZ Black and Gold Balloons Arch Kit, 134pcs Graduation, New Year Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-06": [
  {
   "asin": "B0CWR4P8Y4",
   "title": "Amandir 173Pcs Dusty Rose Pink Nude Balloon Garland Arch Kit",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DTGCFF6B",
   "title": "Congrats Grad Banner Gold Glitter Party Banner",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-07": [
  {
   "asin": "B0G24X4RNQ",
   "title": "155pcs Black and White Balloon Arch Kit with Black and White Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DSKXQ3FR",
   "title": "VEELIKE Whitewashed Oak Wood Wall Panel Peel and Stick Foam Slat",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-08": [
  {
   "asin": "B0CKX78DK2",
   "title": "Tinsel Foil Fringe Curtains Wavy Backdrop for Parties Sparkle",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CH4W8XZY",
   "title": "KARLURE Black Gold Balloons Arch Kit Garland with 22Inch Gold Star Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-09": [
  {
   "asin": "B0F7XJSW3X",
   "title": "2 Pack Arch Backdrop Stand (7.2FT/6FT), Balloon Arch Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GFTZR956",
   "title": "Alecono 9 Pcs Giant Paper Flowers",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-10": [
  {
   "asin": "B0B5Q8XHRY",
   "title": "Sugargirl Rose Gold Sequin Backdrop Curtain 4 Panels 2FTx8FT Glitter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FC1W6BP3",
   "title": "Congrats Grad Mortarboard Neon Sign 14.5x8.6in LED Graduation Party Light",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-11": [
  {
   "asin": "B0DJSPCKXT",
   "title": "10ftx10ft Black Silver Glitter Sequin Backdrop Curtain for Parties",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D4PX4HJ1",
   "title": "Awenztech 122pcs Black Latex Balloons in 18 12 10 5 inches",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-12": [
  {
   "asin": "B0G113W6LD",
   "title": "Beige Photo Backdrop, Solid Color 8x10 ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GG1RHHLD",
   "title": "Blopee Black Graduation Garland Graduation Party Decorations Class",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-13": [
  {
   "asin": "B0H946SWM5",
   "title": "Chicplaid Emerald Green Velvet Wedding Arch Draping Fabric 6ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07ZT1LGNN",
   "title": "FtyFty Unisex Adult Matte Graduation Cap and Gown Tassel Set (Black, 51''(5'6''-5'8''))",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-14": [
  {
   "asin": "B076T2T6HN",
   "title": "Poise3EHome Silver Sequin Backdrop Curtain for Photo Booths, 6 x 8 ft",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B81GZ44Z",
   "title": "Bezente Gold Confetti Latex Party Balloons 60 Pack 12 inch",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-15": [
  {
   "asin": "B0DX7715P1",
   "title": "Blank Banner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HJ819VQM",
   "title": "2027 Graduation Tassel, Tassel for Grad Cap 10-Pack, Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-16": [
  {
   "asin": "B08KY8FCWV",
   "title": "Macrame Door Curtain Beige, Boho Backdrop",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BJPCWDK9",
   "title": "Navy-Blue White-Yellow Party-Decorations Tassel-Garland -15pcs",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-17": [
  {
   "asin": "B0FDFPZCHX",
   "title": "3 Pack Foil Curtain Backdrop 3.3x6.6 ft Tinsel Fringe Curtains",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07K79R8M4",
   "title": "Alytimes Mirror Disco Ball - 8-Inch Cool and Fun Silver Hanging Party",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-18": [
  {
   "asin": "B0GL1PSQ5K",
   "title": "2026 Graduation Decorations Yard Signs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09R3QLTQR",
   "title": "2026 Graduation Decorations-Congrats Grad Yard Sign Banner Decoration",
   "w": 500,
   "h": 428
  }
 ],
 "gpb-19": [
  {
   "asin": "B0BFG3QBVP",
   "title": "SULALABOO White and Silver Balloons Arch Kit 155Pcs 18 10 5 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CNCW7CVP",
   "title": "136pcs Black Silver White Balloons,18 12 10 5 Inch Different Sizes Balloon",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-20": [
  {
   "asin": "B0CCKV2KB8",
   "title": "Skloopearg Artificial Grass Wall Panels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GSZMNXYG",
   "title": "Adjustable Shirt Display Stand Mannequin Torso Body Cap and Gown Stand Rack",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-21": [
  {
   "asin": "B08HR6YVP2",
   "title": "Creative Hobbies 10x10 Inch Unfinished Wood Hanging Plaque - DIY Pallet Sign",
   "w": 433,
   "h": 500
  },
  {
   "asin": "B07PHFVRM2",
   "title": "DearHouse Faux Eucalyptus Garland Plant",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-22": [
  {
   "asin": "B0D7S1QKDR",
   "title": "Canessioa 10x8ft Brown Wood Wall Backdrop Vintage Rustic Wooden Background",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DT5JRJY8",
   "title": "Kunitsa Co. Wedding Guest Book - Blank Sign in Book for Special Occasions, Oat Linen Cover",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-23": [
  {
   "asin": "B0G43RSMH8",
   "title": "JarThenaAMCS Congrats Grad Decal Sign Gold Foil Graduation Backdrop",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08C73C5RS",
   "title": "Amdrebio Light Pink Fluffy Fuzzy Cute Area Rug 4x6 for Teen Girls Bedroom",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-24": [
  {
   "asin": "B0BG8GLNB3",
   "title": "TEAKMAMA A Frame Chalkboard Signs 40\"x20\", Extra Large Chalk Board, Grey",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GS5YF9RZ",
   "title": "2 Pack Artificial Eucalyptus Garland: 12ft Silver Dollar Eucalyptus",
   "w": 476,
   "h": 500
  }
 ],
 "gpb-25": [
  {
   "asin": "B0GF1V6ZTT",
   "title": "Hanging Graduation Caps Decorations Kits - 6 Class of 2026 Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FZSG4G6C",
   "title": "6PCS Gold Star Garland Decorations - 78 Feet Double Side Hanging",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-26": [
  {
   "asin": "B0DHD4HPQP",
   "title": "Champagne Display Holder Stand for Party With 32 Slots",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D8NHC796",
   "title": "Queension 6.6FT Arch Backdrop Stand, Black",
   "w": 386,
   "h": 500
  }
 ],
 "gpb-27": [
  {
   "asin": "B0F3HW6194",
   "title": "Larcenciel Vintage Newspaper Tissue Paper Roll",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DJXV9ZNR",
   "title": "Newspaper Wallpaper Black and White Backdrop",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-28": [
  {
   "asin": "B0GGZ85YR6",
   "title": "HSJNJKFU Dream Big Neon Sign for Wall Decor Blue Led Sign Neon Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H11NZDB2",
   "title": "RELBRO Half Balloon Arch Backdrop Stand with Base, 7.2 x 5.9 Feet, Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-29": [
  {
   "asin": "B0111K3VZI",
   "title": "VEVOR Backdrop Banner Stand 8x8 ft Heavy Duty Background Support Aluminum",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DWDX3G66",
   "title": "VEVOR Stanchions and Velvet Ropes, 4 Pcs",
   "w": 400,
   "h": 500
  }
 ],
 "gpb-30": [
  {
   "asin": "B0CFYRQ8P7",
   "title": "Lawrence Frames Metal Frame, Hammered, Copper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FXM7GPVL",
   "title": "40 x 30 Inch Large Photo Booth Frame Selfie Frame,Blank DIY Cutout",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-31": [
  {
   "asin": "B0FDL3RYFR",
   "title": "Beeveer 32 x 24 in Large Photo Booth Selfie Frame Props, black Vertical",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GJRZ4MWV",
   "title": "Black White Paper Flowers for Party Wall Backdrop Decor 6 Pcs, 11in & 8in",
   "w": 500,
   "h": 500
  }
 ],
 "gpb-32": [
  {
   "asin": "B0C2JLHW1C",
   "title": "Graduation Photo Booth Props, 41-pc Photobooth Kit with Sign",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CN3BW6B3",
   "title": "Kevenal QR Code Signs, 4 x 6 Inch Clear QR Code Menu with Metal Stand",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Build a Navy and Silver Arch with a Year Panel",
  "paras": [
   "<p>A panel that names the year gives the photo a date stamp that holds up for decades.</p>",
   "<p>A white arched panel reads 2026 GRAD with a navy, silver and white balloon garland and a cap.</p>",
   "<p>Choose chrome silver balloons so the garland catches light, and keep the navy matte so it doesn't glare. Fix the panel to a stand that can take wind.</p>"
  ],
  "key": "gpb-01"
 },
 {
  "n": 2,
  "title": "Soften a Panel with Cream Balloons and a Burlap Bow",
  "paras": [
   "<p><strong>A neutral panel suits a graduate who doesn't want a loud party.</strong></p>",
   "<p>A white panel carries a cream, peach and white garland topped with a burlap bow, a wicker vase and roses.</p>",
   "<p>Tie the bow with wired ribbon so it keeps its shape. Roses in a wicker vase at the base add height and warmth.</p>"
  ],
  "key": "gpb-02"
 },
 {
  "n": 3,
  "title": "Shimmer with a Gold Sequin Arch",
  "paras": [
   "<p>Sequins move with the light, which makes even a still photo look alive.</p>",
   "<p>A white arch panel has a gold sequin arch and a champagne, gold and white balloon garland.</p>",
   "<p>Hang the sequin panel with removable clips and steam it. Face it toward the light so the sequins glitter and don't go flat.</p>"
  ],
  "key": "gpb-03"
 },
 {
  "n": 4,
  "title": "Use a Round White Backdrop with Warm Balloons",
  "paras": [
   "<p>A round backdrop breaks the rectangle look of most photo booths.</p>",
   "<p>A round white backdrop reads Class of 2026 with a peach, gold and cream balloon garland. Use a 6-foot round frame and weave the balloons around the lower left. Leave the text clear so it's readable. Keep the lettering in the center third, so it isn't cropped in a close-up.</p>"
  ],
  "key": "gpb-04"
 },
 {
  "n": 5,
  "title": "Drape White Fabric with a Cap and 2026 Sign",
  "paras": [
   "<p>Draped fabric gives a clean backdrop in any room, even one with a busy wall.</p>",
   "<p>White draped fabric holds a cap and 2026 sign with a black, gold and white balloon garland. Use two panels of 10-foot fabric and steam them. Gather the fabric at the top for fullness. Hide the bottom edge behind a rug or a row of balloons, so the fabric doesn't pool in the photo.</p>"
  ],
  "key": "gpb-05"
 },
 {
  "n": 6,
  "title": "Hang a Pink and Gold Garland on a Pallet Wall",
  "paras": [
   "<p><strong>Pallet walls suit an outdoor photo spot, and they're cheap to build.</strong></p>",
   "<p>A pallet wall with Congrats Grad lettering has a pink, gold and peach balloon garland on a patio.</p>",
   "<p>Sand the pallets to avoid splinters. Attach lettering with screws from behind and lean the wall against a fence. Add a small doormat or outdoor rug so guests know where to stand.</p>"
  ],
  "key": "gpb-06"
 },
 {
  "n": 7,
  "title": "Cluster Black and Cream Balloons with Bows",
  "paras": [
   "<p>A cluster at one corner of a panel keeps the setup light and modern.</p>",
   "<p>Cream, pearl and black balloons have black ribbon bows on a white slat panel with a cap.</p>",
   "<p>Tie the cluster at the upper left and let a few balloons trail down the side. Tie the bows on wire for shape.</p>"
  ],
  "key": "gpb-07"
 },
 {
  "n": 8,
  "title": "Shine with a Sequin Wave Panel and a Platform",
  "paras": [
   "<p>A platform adds height and makes the graduate the focal point.</p>",
   "<p>A white wavy panel with a gold sequin center, black, white and gold balloons and a round platform makes a stage.</p>",
   "<p>Use a 2-foot round riser for the graduate to stand on. Make sure it's stable and has a non-slip cover.</p>"
  ],
  "key": "gpb-08"
 },
 {
  "n": 9,
  "title": "Pair Two Arches, One with Paper Flowers",
  "paras": [
   "<p>Two panels give you space for groups and a choice of background.</p>",
   "<p>Two white arched panels, one with Congrats Grad and the other with paper flowers, stand with a bouquet at the base.</p>",
   "<p>Set them at a slight angle to make a corner, and use the flower arch for solo portraits. The bouquet should sit slightly to the left.</p>"
  ],
  "key": "gpb-09"
 },
 {
  "n": 10,
  "title": "Glow Against a Rose Gold Sequin Wall",
  "paras": [
   "<p>Rose gold flatters nearly every skin tone, and it looks best with a neon light. A rose gold sequin wall holds a neon Congrats Grad sign and a rose gold, peach and white balloon garland.</p>",
   "<p><strong>Quick tip:</strong> Buy a sequin wall panel that's about 6 by 8 feet. Hang the neon at eye level, about 5 feet up.</p>"
  ],
  "key": "gpb-10"
 },
 {
  "n": 11,
  "title": "Split a Black and Silver Sequin Panel",
  "paras": [
   "<p>Two panels mean you can shoot in two styles in the same spot.</p>",
   "<p>A black panel with a graduate drawing sits beside a silver sequin panel with a Congrats neon and a black balloon garland.</p>",
   "<p>Put the drawing panel on the left for portraits. The silver side suits group shots and is brighter.</p>"
  ],
  "key": "gpb-11"
 },
 {
  "n": 12,
  "title": "Hang a Cap Banner on Cream Fabric",
  "paras": [
   "<p><strong>A soft cream background keeps the focus on the graduate and it's cheap.</strong></p>",
   "<p>A cream fabric backdrop holds a grad cap banner, a small tree and a rug in a bright room.</p>",
   "<p>Set the rug on the floor where guests stand, and leave the tree to one side. The banner should hang at about seven feet.</p>"
  ],
  "key": "gpb-12"
 },
 {
  "n": 13,
  "title": "Drape a Green Velvet Curtain with a Gown Setup",
  "paras": [
   "<p>Velvet gives the photo a rich look that reads as a studio.</p>",
   "<p>A green velvet curtain has a Congratulations Graduates banner and a chair with a gown, cap and sign.</p>",
   "<p>Hang the curtain from a rod at least 8 feet tall. Put the gown on the chair for guests who didn't bring their own.</p>"
  ],
  "key": "gpb-13"
 },
 {
  "n": 14,
  "title": "Shimmer a Silver Wall with Confetti Balloons",
  "paras": [
   "<p>A silver wall is a good option when you want sparkle without fuss.</p>",
   "<p>A silver sequin wall has a name and Graduate sign, with silver and white balloons and clear confetti ones. Hang the sequin wall with clear tape, and group balloons at the base. Add the name in vinyl. Steam any folds out of the wall before guests arrive.</p>"
  ],
  "key": "gpb-14"
 },
 {
  "n": 15,
  "title": "Stand a Canvas Banner with Tassels on a Wooden Frame",
  "paras": [
   "<p>A banner stand is easy to move and store.</p>",
   "<p>A white banner reads Congratulations Class of Year on a wooden stand with balloons and tassels. Use a stand about 6 feet tall, and pin tassels to the top corners. Fill the bottom with balloons. Pick a stand with a weighted base so it doesn't tip when someone leans in for a group shot, and test it before the party.</p>"
  ],
  "key": "gpb-15"
 },
 {
  "n": 16,
  "title": "Hang Earth-Tone Curtains with a Cap Garland",
  "paras": [
   "<p><strong>Earth tones make the whole setup feel calm and natural.</strong></p>",
   "<p>Curtains in cream, tan, brown and black carry a garland of balloons, caps and tassels above a stool with a cap.</p>",
   "<p>Use four curtain panels, and hang them on a tension rod. Put a stool in front for seated portraits. A few rows of tassels along the top make the garland look finished, and they also catch a breeze, adding movement in photos.</p>"
  ],
  "key": "gpb-16"
 },
 {
  "n": 17,
  "title": "Catch Light with a Silver Foil Curtain and Disco Balls",
  "paras": [
   "<p>Foil curtains are cheap, and they create instant sparkle in a dim room.</p>",
   "<p>A silver foil curtain holds disco balls and foil stars beside a stool with a Grad 2025 sign.</p>",
   "<p>Hang the curtain from a doorway or a frame. Add disco balls at different heights for depth. Mind the foil at the edges, because it tears easily, and use wide tape so it doesn't crease. Check that nobody's head touches the disco balls when they lean in.</p>"
  ],
  "key": "gpb-17"
 },
 {
  "n": 18,
  "title": "Cover a Wall in Paper Flowers",
  "paras": [
   "<p>Paper flowers photograph beautifully and you can make them in batches.</p>",
   "<p>A wall is covered with cream and tan paper flowers and the words Graduation 2026.</p>",
   "<p>Cut flowers in three sizes and glue them on foam board. Mount the board on the wall and paint the year on top. Make a batch a day ahead so the paper flattens, then glue them in rows from the bottom up, leaving a little gap so the board peeks through like leaves between petals.</p>"
  ],
  "key": "gpb-18"
 },
 {
  "n": 19,
  "title": "Backlight an Arch with Silver Balloons",
  "paras": [
   "<p>A backlit arch creates a glow that works well in the evening.</p>",
   "<p>A lit arch panel shows a drawing of a graduate and 2026 text beside silver and white balloons and gold pedestals.</p>",
   "<p>Put LED strips behind the panel, and keep the wiring out of the front. Set pedestals at different heights.</p>"
  ],
  "key": "gpb-19"
 },
 {
  "n": 20,
  "title": "Hold a Gown on a Stand Before a Hedge",
  "paras": [
   "<p>A gown on a stand is a prop that doubles as decor. A green hedge wall holds a Congratulations sign and palm leaves with a graduation gown on a stand.</p>",
   "<p><strong>Quick tip:</strong> Hang the gown on a coat stand or a dress form. Add palm leaves to break up the green. Tie a string around the gown's waist so it doesn't swing.</p>"
  ],
  "key": "gpb-20"
 },
 {
  "n": 21,
  "title": "Frame a Pallet Wall with Greenery and a Chalkboard Sign",
  "paras": [
   "<p>A pallet with greenery is rustic and reads well outdoors.</p>",
   "<p>A pallet wall has a greenery garland, pennants, a chalkboard sign reading Graduate, a cap and a gown.</p>",
   "<p>Write the sign in chalk pen and hang the pennants at the top. Place a gown on a hook. Tuck a pot of fresh herbs or a small plant at the base for a garden feel, and keep the chalkboard readable by using bold white lettering that a phone camera can pick up from six feet.</p>"
  ],
  "key": "gpb-21"
 },
 {
  "n": 22,
  "title": "Pair a Rustic Wood Wall with a Guest Table",
  "paras": [
   "<p><strong>Combine the photo spot with a guestbook to give people something to do.</strong></p>",
   "<p>A rustic wood wall has greenery, string lights, a Graduation 2024 sign and a desk with a guestbook.</p>",
   "<p>Set the desk at the side, and keep the guestbook open with a pen tied on. Light the wall from above.</p>"
  ],
  "key": "gpb-22"
 },
 {
  "n": 23,
  "title": "Spell GRAD on a Pallet Wall with Lights",
  "paras": [
   "<p>Letters and fairy lights are a winning combination for an evening photo.</p>",
   "<p>A pallet wall has white GRAD letters and fairy lights, with a pink rug, crates and letters on the ground.</p>",
   "<p>Use a rug to soften the ground and crates for seating. Weave lights behind the letters. A plain rug in a neutral color keeps the shot clean, and crates double as seating for anyone who needs to rest in heels.</p>"
  ],
  "key": "gpb-23"
 },
 {
  "n": 24,
  "title": "Write a Photobooth Sign in Chalk",
  "paras": [
   "<p>A chalk sign makes a photo spot readable and gives it personality.</p>",
   "<p>A chalkboard on an easel reads Graduation Photobooth beside eucalyptus and a stool with plates. Use a chalk marker and draw a border. Stack a few plates on the stool as extra props. Lean the sign against a wall or hang it on a stand at chest height so people can read it from the end of the line, and tell guests to share photos with a hashtag you write in the corner.</p>"
  ],
  "key": "gpb-24"
 },
 {
  "n": 25,
  "title": "Pin Paper Caps and Stars on a Black Wall",
  "paras": [
   "<p>A black wall makes cutout shapes stand out, and it's quick to make.</p>",
   "<p>A black wall of paper caps with gold stars and a gold pennant banner stands above stools. Cut caps in two sizes and use removable tape. Hang the banner across the top. Press the stars on with tape rolls, spacing them about a hand-width apart, because crowded stars lose their shape from a distance. Put stools in front of the wall for seated portraits.</p>"
  ],
  "key": "gpb-25"
 },
 {
  "n": 26,
  "title": "Set Up a Champagne Wall in a Black Arch",
  "paras": [
   "<p><strong>A champagne wall lets guests serve themselves and makes a strong backdrop.</strong></p>",
   "<p>A black arch reads But First Champagne with rows of champagne glasses, a bucket and flowers on a lawn.</p>",
   "<p>Make the wall from a peg board and shelves. Keep the glasses stable with putty. Fill the glasses with sparkling cider for the kids and label which are which, since a champagne wall invites curiosity, and keep a bucket of ice nearby to top off drinks.</p>"
  ],
  "key": "gpb-26"
 },
 {
  "n": 27,
  "title": "Tape a Newspaper Backdrop Behind Pastel Balloons",
  "paras": [
   "<p>Newspaper print gives the photo a graphic look with little effort.</p>",
   "<p>A black-and-white newspaper backdrop reads Seniors Class of 2027 beside a pink and blue balloon column against a house.</p>",
   "<p>Hang the backdrop with clips, and keep the balloon column at the left. Use a color contrast for the balloons. Print the newspaper on large-format sheets from a print shop, about 24 by 36 inches, and overlap the edges slightly so no seams show behind guests.</p>"
  ],
  "key": "gpb-27"
 },
 {
  "n": 28,
  "title": "Light a Neon Frame That Says Dream Big",
  "paras": [
   "<p>A neon frame makes anyone look good in a dark room.</p>",
   "<p>A neon frame reads Dream Big You Did It, Class of 2024 Grad with balloons at the base in a dark room.</p>",
   "<p>Rent the frame for the day and place it on a stand. Hang a small spotlight to light faces.</p>"
  ],
  "key": "gpb-28"
 },
 {
  "n": 29,
  "title": "Roll Out a Step-and-Repeat with a Red Carpet",
  "paras": [
   "<p>A step-and-repeat turns any guest into a celebrity for a moment.</p>",
   "<p>A black backdrop with repeated logos has a red carpet and gold stanchions with ropes.</p>",
   "<p>Order a banner 8 by 8 feet and add the graduate's name. Use ropes to create a little line. A few stanchions and a strip of carpet define the line, and someone can play paparazzi with a phone, which gets people laughing and keeps the mood light when the line is long.</p>"
  ],
  "key": "gpb-29"
 },
 {
  "n": 30,
  "title": "Frame a Guest in a Copper Polaroid",
  "paras": [
   "<p>A giant frame gives guests something to hold and look through. A copper frame holds a large white Polaroid-style frame with Class of 2021 on a leafy background.</p>",
   "<p><strong>Quick tip:</strong> Build the frame from wood or foam, and stand it upright. Guests can hold it or stand behind it. Use a lightweight foam board for the inner frame so it's easy to pass around, and paint it white with a marker for the year. Guests love holding it, and kids can wear it as a headpiece.</p>"
  ],
  "key": "gpb-30"
 },
 {
  "n": 31,
  "title": "Cover a Black Frame with Paper Flowers",
  "paras": [
   "<p>A frame covered in flowers is the booth's signature piece.</p>",
   "<p>A large black photo frame is covered with black, white and gold paper flowers and a year banner.</p>",
   "<p>Glue flowers on the corners, and place the frame on a stand. Add a year banner at the top. Use foam flowers rather than paper ones if the party is outdoors, and reinforce the corners with hot glue so the frame survives a full afternoon of being passed around.</p>"
  ],
  "key": "gpb-31"
 },
 {
  "n": 32,
  "title": "Add a QR Code to a Photo Frame",
  "paras": [
   "<p><strong>A QR code lets guests upload photos without asking you for them.</strong></p>",
   "<p>A black photo frame has gold text Dream Achieve Celebrate Class of 20XX, a name and a QR code to share.</p>",
   "<p>Create a shared album in your photo app and generate the code. Print it on the frame at about 3 inches.</p>"
  ],
  "key": "gpb-32"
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
<p>Any guest with a phone is a photographer, and a photo booth turns that into a line of people who want to be in the picture instead of behind it.</p>
<p>What makes one work has less to do with the backdrop than with the lighting and the space around it. I've built the advice into the thirty-two setups below, along with how to handle props, frames and guests who hate being photographed.</p>
${photo("hero")}

<h2>Give the Booth Room to Breathe</h2>
<p>The booth needs about eight feet of clear space in front of the backdrop, so the person taking the picture can step back. Put a piece of tape on the floor to mark where guests should stand, about three feet from the backdrop.</p>
<p>Face the booth toward a window, not away from it. Bright natural light from the front beats anything a ring light can do, and it's free.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Props, Lighting and Keeping the Line Moving</h2>
<p>Offer six to ten props: a few signs, a pair of sunglasses, a cap and a gown on a hanger. More than that and guests spend five minutes choosing. Glue props to wooden dowels, and keep them in a bucket.</p>
<p>If you want better light after dark, put two lamps or a pair of LED panels at a 45-degree angle on either side of the camera. Warm white bulbs flatter skin better than cool ones.</p>
<p>And assign a friend to take photos. Otherwise the host ends up spending the whole party behind a phone. A tripod at chest height with a remote shutter also does the job.</p>
`;

module.exports = { body };
