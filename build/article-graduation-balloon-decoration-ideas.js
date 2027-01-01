// Body content for "25 Graduation Balloon Decoration Ideas for Arches, Columns and Letters". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-balloon-decoration-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-balloon-decoration-ideas-products";

const PHOTOS = {
 "gbl-01": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/704743041735246521/",
  "label": "Run a Gold and Pearl Garland Down a Panel",
  "alt": "Cream panel with a name and cap logo and a long gold, pearl, and white balloon garland running down the side"
 },
 "hero": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/704743041735246521/",
  "label": "Run a Gold and Pearl Garland Down a Panel",
  "alt": "Cream panel with a name and cap logo and a long gold, pearl, and white balloon garland running down the side"
 },
 "gbl-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4603734423841379136/",
  "label": "Balloon a Black, Silver and White Arch Around a Neon Cap",
  "alt": "Balloon arch in black, silver, and white around a black slat wall with a lit grad cap neon sign"
 },
 "gbl-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/429319777002538831/",
  "label": "Pair a Pink and Gold Arch with a Class Sign",
  "alt": "White panel with Congrats Grad 2026 in red and a pink, white, and gold balloon garland with a grad cap"
 },
 "gbl-04": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/429319777002538831/",
  "label": "Layer Green and Gold Over a Hedge",
  "alt": "White arched panel reading Grad 2026 with a green, cream, and gold balloon garland in front of a hedge"
 },
 "gbl-05": {
  "w": 736,
  "h": 1349,
  "pin": "https://www.pinterest.com/pin/229542912253671425/",
  "label": "Ring the Entrance with a Gold Circle",
  "alt": "Full circle arch of beige and gold balloons around the words Class of 2026 on glass doors"
 },
 "gbl-06": {
  "w": 3024,
  "h": 4032,
  "pin": "https://www.pinterest.com/pin/4503668374320921/",
  "label": "Cover a Hoop in Black, Gold and Clear Balloons",
  "alt": "Round hoop covered with black, gold, and clear balloons and a cream drape with the word Class on it"
 },
 "gbl-07": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/338262622036244612/",
  "label": "Build Green and Cream Arches Behind Pedestals",
  "alt": "White arched panels with a Congrats Grad sign and a green, cream, and gold balloon garland above white pedestals"
 },
 "gbl-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4601975234660973376/",
  "label": "Hang Gold Balloons and Paper Caps on a Wall",
  "alt": "Gold, white, and silver balloon garland on a white wall with paper caps and tassels and a bench"
 },
 "gbl-09": {
  "w": 1080,
  "h": 1350,
  "pin": "https://www.pinterest.com/pin/4591068059736075840/",
  "label": "Puff a Cloud of White Balloons",
  "alt": "Tall arched panel with a name and a cloud of white balloons with black bows on the ground"
 },
 "gbl-10": {
  "w": 750,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/224546731416088959/",
  "label": "Keep a Navy and White Garland on a Stand in the Stairwell",
  "alt": "Navy, white, and silver balloon garland on a stand with a name balloon in a stairwell"
 },
 "gbl-11": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/19069998418074116/",
  "label": "Hang Cap Foil Balloons on the Porch",
  "alt": "Black and gold balloon columns with grad cap foil balloons hanging from a porch ceiling at the front door"
 },
 "gbl-12": {
  "w": 1440,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/2603712282877279/",
  "label": "Add Names to Balloon Columns",
  "alt": "Two tall columns of black, cream, and gold balloons with script names on the top balloons"
 },
 "gbl-13": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/207236020349797645/",
  "label": "Line a Hallway with Balloon Columns and Caps",
  "alt": "Black, white, and gold balloon columns topped with grad caps on both sides of a door"
 },
 "gbl-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4593319893424777280/",
  "label": "Tie a Pastel Bouquet to Flowers",
  "alt": "Bouquet of pink, mint, and gold-confetti balloons with a black cap and a tassel tied to flowers"
 },
 "gbl-15": {
  "w": 1440,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/12455336471833072/",
  "label": "Stand a Balloon Easel Around a Welcome Sign",
  "alt": "Balloon stand in gold, black, and cream holding a She Did It welcome sign"
 },
 "gbl-16": {
  "w": 400,
  "h": 400,
  "pin": "https://www.pinterest.com/pin/202943526960174109/",
  "label": "Light a GRAD Marquee with a Pink Garland",
  "alt": "White GRAD marquee letters with pink and white balloons over a brick wall"
 },
 "gbl-17": {
  "w": 1435,
  "h": 1876,
  "pin": "https://www.pinterest.com/pin/346566133852876524/",
  "label": "Place GRAD Letters in the Backyard",
  "alt": "White GRAD letters in a backyard with a wooden box and pink balloons on top"
 },
 "gbl-18": {
  "w": 3024,
  "h": 4032,
  "pin": "https://www.pinterest.com/pin/422281211445422/",
  "label": "Light GRAD Letters with a Black and Gold Garland",
  "alt": "Tall lit GRAD letters with a black, gold, and white balloon garland behind them"
 },
 "gbl-19": {
  "w": 720,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/323203710771664497/",
  "label": "Fill Marquee Letters with Balloons",
  "alt": "Lit GRAD marquee letters filled with black, gold, and silver balloons in a large white room"
 },
 "gbl-20": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/3377768469084640/",
  "label": "Stack Gold 26 Above a Balloon Base",
  "alt": "Gold foil number 26 with a foil grad cap above a base of black, white, and gold balloons next to a bar cart"
 },
 "gbl-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/348114246219298436/",
  "label": "Top a Flower Base with a Name Balloon",
  "alt": "Round white balloon with the name Nikita and a cap above navy and blue balloons on a flower base"
 },
 "gbl-22": {
  "w": 1080,
  "h": 1388,
  "pin": "https://www.pinterest.com/pin/389068855328759274/",
  "label": "Weight Gold Balloons with Tassels",
  "alt": "Gold balloons with black grad caps on top and gold tassel weights along a long table"
 },
 "gbl-23": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/738801513919600223/",
  "label": "Gift a Foil Balloon Bouquet in a Box",
  "alt": "Black and gold foil balloon bouquet with stars and grad prints in a black gift box tied with a gold ribbon"
 },
 "gbl-24": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/27021666509553341/",
  "label": "Fill a Living Room Corner with Confetti Balloons",
  "alt": "Clear confetti balloons and a black foil cap balloon in a living room beside a lamp"
 },
 "gbl-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/604749056257501231/",
  "label": "Run Balloons and Scrolls Along a Table",
  "alt": "Black, gold, and white balloons with caps and tassels along a table with scrolls and confetti"
 }
};

const PRODUCTS = {
 "gbl-01": [
  {
   "asin": "B0C81811FJ",
   "title": "Black White Gold Balloon Garland Double Stuffed",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F7XJSW3X",
   "title": "2 Pack Arch Backdrop Stand (7.2FT/6FT), Balloon Arch Stand",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-02": [
  {
   "asin": "B0CNCW7CVP",
   "title": "136pcs Black Silver White Balloons,18 12 10 5 Inch Different Sizes Balloon",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYBRYL9Y",
   "title": "Hat Bar Neon Sign for Wall Decor Hat Led Sign Dimmable Baseball Cap",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-03": [
  {
   "asin": "B0CGQZ87LZ",
   "title": "Blocesa Rose Gold Balloon Garland Arch Kit, Pink Gold, Latex, Party Decor.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FWQ7436K",
   "title": "2026 Graduation Party Decorations - Class of 2026 Banner - Congrats Grad Decor",
   "w": 500,
   "h": 250
  }
 ],
 "gbl-04": [
  {
   "asin": "B0D4QKBQMN",
   "title": "Zesliwy Sage Green White Sand Balloon Arch Kit, Chrome Gold Confetti, Party",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F8ZWSHVK",
   "title": "EICUECUE Green and Gold Balloons Garland Arch Kit with Stars 200Pcs",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-05": [
  {
   "asin": "B0CLLR9G82",
   "title": "YMSZ Black and Gold Balloons Arch Kit, 134pcs Graduation, New Year Balloons",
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
 "gbl-06": [
  {
   "asin": "B0H6RJQS1T",
   "title": "Black and Gold Balloon Arch Kit,129 Pcs Black Gold Birthday Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BZCQDZNC",
   "title": "FUHSY Gold Wedding Arch Draping Fabric 20FT 1 Panel Chiffon Fabric",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-07": [
  {
   "asin": "B0FWC524DS",
   "title": "Zesliwy Sage Green Brown Gold Balloons Arch Kit, Latex, Party Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G2L1V9G3",
   "title": "Over The Table Rod Stand with Clamps Adjustable Table Balloon Arch Stand",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-08": [
  {
   "asin": "B0D4PRQF8G",
   "title": "Awenztech 122pcs Metallic Gold Latex Balloons in 18 12 10 5 inches",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GF1V6ZTT",
   "title": "Hanging Graduation Caps Decorations Kits - 6 Class of 2026 Black",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-09": [
  {
   "asin": "B0BXCVYPD2",
   "title": "Fangleland On Cloud 9 Birthday Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FDJMBCMW",
   "title": "138Pcs Black Sand White Balloon Garland Arch Kit",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-10": [
  {
   "asin": "B09B95QDCM",
   "title": "Zesliwy Navy Blue Silver Balloons Garland Kit, White Confetti, Party decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FGJ441Z1",
   "title": "Zesliwy Navy Blue White Gold Balloons Set, 50pcs 12 In, Latex, Party Decor",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-11": [
  {
   "asin": "B0D69RW5FL",
   "title": "6 Pcs Graduation Cap Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GH776XR8",
   "title": "Graduation Yard Sign Large 32 x 18 Inch with Stakes",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-12": [
  {
   "asin": "B0H4G1LXZR",
   "title": "Balloon Column Stand Kit Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D5MCJ7M2",
   "title": "HyDren 19 Pcs 2 DIY Birthday Bobo Balloon with Letter and Number",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-13": [
  {
   "asin": "B0GX52XNPJ",
   "title": "JOYYPOP 2 Pack Balloon Stands for Floor Adjustable Balloon Column Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G7HN2MK2",
   "title": "QIPUMP Balloon Arch Kit Stand with Foldable Storage, 10FT Wide & 9FT Tall",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-14": [
  {
   "asin": "B0D97ZQB83",
   "title": "20 Bundles Realistic Artificial Flowers Bulk for Outdoors, UV Resistant",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D82WS2G7",
   "title": "PartyWoo Pastel Balloons, 100 pcs 12 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-15": [
  {
   "asin": "B07P8TXWYH",
   "title": "Amazon Basics Easel Display Stand, Instant Floor Poster, Lightweight",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HFWV93LJ",
   "title": "WEDORA 63\" White Easel Stand for Signs, 1 Pack with Carry Bag",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-16": [
  {
   "asin": "B0GCDW1VKJ",
   "title": "Grad Light Up Letters 2026 Graduation Decorations Grad Party Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CNWXQLBC",
   "title": "Amandir 153pcs Pink Balloon Garland Arch Kit Different Sizes 18 12 10 5inch",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-17": [
  {
   "asin": "B0DPH2YZW2",
   "title": "KIMI HOUSE 2027 Graduation Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GHBDXB4B",
   "title": "Black Gold Graduation Yard Signs with Stakes, 14 Pcs",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-18": [
  {
   "asin": "B0CHQT3VTW",
   "title": "ZUOVAOV 4 LED Grad Marquee Light Up Letters 8.66 Inch Battery Operated",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CZNM6LDC",
   "title": "137Pcs Black and Gold Balloons Garland Arch Kit with Stars",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-19": [
  {
   "asin": "B09WY3V1B3",
   "title": "3FT DIY Mosaic Balloon Letter R Frame, Fillable Party Backdrop Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DS5W8CTT",
   "title": "KALOR 40 Inch Silver GRAD Letter Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-20": [
  {
   "asin": "B07TWBH6P4",
   "title": "GOER Number 26 Balloons for 26th Birthday Party Decorations,42 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GF1RQ88T",
   "title": "Wavwavw 59 Pcs DIY Graduation Cap Decoration Kit Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-21": [
  {
   "asin": "B0DXQFK6ZB",
   "title": "Chochkees Black Metallic Balloon Weights, 6-Pack Birthday Party Favors, 5.5\" Inches",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CJY74RJJ",
   "title": "52 Pcs 16 Inch Gold Letter Balloons Reusable Shiny A-Z Foil Balloon Letters",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-22": [
  {
   "asin": "B0F2SV8JD2",
   "title": "Egolot 12 Pack Metallic Gold Foil Spray Centerpieces Stars Brust",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FD3PMD53",
   "title": "2 Pack Mini Graduation Caps with Yellow Tassels",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-23": [
  {
   "asin": "B0DXQBV5KG",
   "title": "2026 Graduation Balloons Bouquet - Large 27'' Go to Change the World",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GGGM4SYF",
   "title": "Moretreat balloon weights are perfect for parties, birthdays",
   "w": 500,
   "h": 492
  }
 ],
 "gbl-24": [
  {
   "asin": "B0757DCGJZ",
   "title": "Gold Confetti Balloons 20 Pieces",
   "w": 500,
   "h": 499
  },
  {
   "asin": "B0GV7S2DRK",
   "title": "YIXAXKAO DIY Graduation Cap Decorations Kit Graduation Cap Topper",
   "w": 500,
   "h": 500
  }
 ],
 "gbl-25": [
  {
   "asin": "B0HCPTKGP2",
   "title": "Gold Star Decorations Kit: Star Garland, Table Runner & Foil Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C9YL5616",
   "title": "ibasenice 25Pcs Graduation Scroll Certificate Mini Diploma Models",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Run a Gold and Pearl Garland Down a Panel",
  "paras": [
   "<p>A garland that runs down the edge of a panel looks like it grew there.</p>",
   "<p>A cream panel with a name and cap logo has a long gold, pearl and white balloon garland down the side.</p>",
   "<p>Mix at least three sizes and keep the pearl balloons at the top. Attach the garland with command strips so it doesn't mark the paint.</p>"
  ],
  "key": "gbl-01"
 },
 {
  "n": 2,
  "title": "Balloon a Black, Silver and White Arch Around a Neon Cap",
  "paras": [
   "<p><strong>Neon plus balloons looks high-end, and works well in a dim room.</strong></p>",
   "<p>A balloon arch in black, silver and white surrounds a black slat wall with a lit grad cap sign.</p>",
   "<p>Keep the arch open at the center for the sign to show, and use chrome silver for shine. Test the neon before hanging.</p>"
  ],
  "key": "gbl-02"
 },
 {
  "n": 3,
  "title": "Pair a Pink and Gold Arch with a Class Sign",
  "paras": [
   "<p>When the graduate loves color, a pink palette can be the way to go.</p>",
   "<p>A white panel with a red Congrats Grad 2026 sign has a pink, white and gold balloon garland with a cap.</p>",
   "<p>Use two shades of pink and a lot of white so the gold doesn't get lost. Tuck a foil cap in the garland.</p>"
  ],
  "key": "gbl-03"
 },
 {
  "n": 4,
  "title": "Layer Green and Gold Over a Hedge",
  "paras": [
   "<p>A green garland feels natural in a garden, and it's a change from typical school colors.</p>",
   "<p>A white arched panel reads Grad 2026 with a green, cream and gold balloon garland in front of a hedge. Choose sage and olive greens in matte, and add gold only sparingly. Drape it loosely across the top.</p>"
  ],
  "key": "gbl-04"
 },
 {
  "n": 5,
  "title": "Ring the Entrance with a Gold Circle",
  "paras": [
   "<p>A circle around a sign makes it feel like a portal.</p>",
   "<p>A full arch of beige and gold balloons circles the words Class of 2026 on glass doors. Build the ring on a 6-foot hoop, and tie it to the door from above. Keep the bottom connected so it looks complete. If the doors are glass, tape the balloons from the outside so the inside stays clean.</p>"
  ],
  "key": "gbl-05"
 },
 {
  "n": 6,
  "title": "Cover a Hoop in Black, Gold and Clear Balloons",
  "paras": [
   "<p><strong>A hoop makes a backdrop that doesn't need a wall.</strong></p>",
   "<p>A round hoop covered with black, gold and clear balloons has a cream drape with the word Class on it.</p>",
   "<p>Hang the hoop from the ceiling or a stand, and drape the fabric behind it. Add clear balloons for lightness. Stretch the drape tight, or it will sag behind the hoop and look messy in photos.</p>"
  ],
  "key": "gbl-06"
 },
 {
  "n": 7,
  "title": "Build Green and Cream Arches Behind Pedestals",
  "paras": [
   "<p>Arched panels pair well with a dessert table, and they give pedestals a backdrop.</p>",
   "<p>White arched panels with a Congrats Grad sign carry a green, cream and gold balloon garland above white pedestals.</p>",
   "<p>Set the pedestals at different heights, and keep the garland above the tallest. Use a solid base for the panels.</p>"
  ],
  "key": "gbl-07"
 },
 {
  "n": 8,
  "title": "Hang Gold Balloons and Paper Caps on a Wall",
  "paras": [
   "<p>A wall garland with hanging caps adds movement.</p>",
   "<p>A gold, white and silver balloon garland hangs on a white wall with paper caps and tassels and a bench.</p>",
   "<p>Make caps from cardstock and hang them on string from the garland. Put a bench below for seating. Keep the bench clear, because guests will sit for pictures and you don't want balloons behind their heads.</p>"
  ],
  "key": "gbl-08"
 },
 {
  "n": 9,
  "title": "Puff a Cloud of White Balloons",
  "paras": [
   "<p>A cloud of balloons at ground level is something different from an arch.</p>",
   "<p>A tall arched panel with a name has a cloud of white balloons with black bows on the ground.</p>",
   "<p>Fill the floor balloons with air, and vary sizes. Add black bows to tie in with the name. The ground balloons can be built into a loose cluster with fishing line, so wind doesn't scatter them across the patio.</p>"
  ],
  "key": "gbl-09"
 },
 {
  "n": 10,
  "title": "Keep a Navy and White Garland on a Stand in the Stairwell",
  "paras": [
   "<p>A garland on a stand is right when you can't hang anything from the wall. A navy, white and silver balloon garland on a stand includes a name balloon in a stairwell.</p>",
   "<p><strong>Quick tip:</strong> Use a freestanding frame with a heavy base, and keep it out of the stair path. Add a name balloon for the photo.</p>"
  ],
  "key": "gbl-10"
 },
 {
  "n": 11,
  "title": "Hang Cap Foil Balloons on the Porch",
  "paras": [
   "<p>A porch is your first impression, and balloons make it festive.</p>",
   "<p>Black and gold balloon columns and grad cap foil balloons hang from a porch ceiling at the front door.</p>",
   "<p>Hang foil balloons from the ceiling by ribbon, and weight the columns. Use cable ties for security. A front door takes a lot of traffic, so leave the center clear and put the columns to either side so nobody walks into a balloon.</p>"
  ],
  "key": "gbl-11"
 },
 {
  "n": 12,
  "title": "Add Names to Balloon Columns",
  "paras": [
   "<p><strong>Columns with names are a classic for an entrance.</strong></p>",
   "<p>Two tall columns of black, cream and gold balloons have script names on the top balloons.</p>",
   "<p>Use a 5 to 6 foot column with a weighted base. Put the name on the balloons before inflating them. Choose script that matches the invitation so the entrance feels designed from the first glance, and check spelling twice before you print.</p>"
  ],
  "key": "gbl-12"
 },
 {
  "n": 13,
  "title": "Line a Hallway with Balloon Columns and Caps",
  "paras": [
   "<p>Columns on each side of a door make an entrance feel grand.</p>",
   "<p>Black, white and gold balloon columns topped with grad caps stand on both sides of a door.</p>",
   "<p>Pair columns of equal height, and top them with caps cut from foam. Set them slightly back from the door. The caps can be cut from black foam board and taped to the top balloon, which keeps them lighter than a real cap.</p>"
  ],
  "key": "gbl-13"
 },
 {
  "n": 14,
  "title": "Tie a Pastel Bouquet to Flowers",
  "paras": [
   "<p>A bouquet is the easiest balloon arrangement you can make.</p>",
   "<p>A bouquet of pink, mint and gold-confetti balloons has a black cap and tassel tied to flowers. Fill with helium and tie to a weight. Tie a cap to the strings for a graduation accent. Make two bouquets in different sizes and place them on either side of a table or door, so the setup feels balanced.</p>"
  ],
  "key": "gbl-14"
 },
 {
  "n": 15,
  "title": "Stand a Balloon Easel Around a Welcome Sign",
  "paras": [
   "<p>An easel makes the balloons feel like part of a sign.</p>",
   "<p>A balloon stand in gold, black and cream holds a She Did It welcome sign. Build the balloon stand on a frame and attach a sign at chest height. Keep it near the door. Balance the easel so the sign doesn't tilt, and tape the balloon frame to the back legs of the stand to keep it from shifting.</p>"
  ],
  "key": "gbl-15"
 },
 {
  "n": 16,
  "title": "Light a GRAD Marquee with a Pink Garland",
  "paras": [
   "<p><strong>Marquee letters plus a garland make a photo corner in minutes.</strong></p>",
   "<p>White GRAD marquee letters stand against a brick wall with pink and white balloons.</p>",
   "<p>Put the balloons behind and beside the letters, and weight the bottom. Plug the letters in early. Because brick is rough, use a clip or strong tape rated for masonry so the garland stays attached, and place a sandbag behind the letters to stop them sliding on the floor.</p>"
  ],
  "key": "gbl-16"
 },
 {
  "n": 17,
  "title": "Place GRAD Letters in the Backyard",
  "paras": [
   "<p>Big letters at the end of a lawn pull people toward the party.</p>",
   "<p>White GRAD letters stand in a backyard with a wooden box and pink balloons on top.</p>",
   "<p>Use 3-foot letters and place them on a box. Keep them on level ground. A wooden box makes a good spot for extra pink balloons, and it also lifts the letters slightly so they're easier to photograph from a standing position in a crowd.</p>"
  ],
  "key": "gbl-17"
 },
 {
  "n": 18,
  "title": "Light GRAD Letters with a Black and Gold Garland",
  "paras": [
   "<p>A garland behind letters gives them depth.</p>",
   "<p>Tall lit GRAD letters stand in front of a black, gold and white balloon garland.</p>",
   "<p>Mount the garland on a backdrop and place the letters in front. Light the wall for depth. Sandbag the back of the garland frame and plug the lights into a surge strip, so you can turn everything on with one switch when guests arrive.</p>"
  ],
  "key": "gbl-18"
 },
 {
  "n": 19,
  "title": "Fill Marquee Letters with Balloons",
  "paras": [
   "<p>Balloons inside letters are a fun alternative to lights.</p>",
   "<p>Lit GRAD marquee letters are filled with black, gold and silver balloons in a large white room.</p>",
   "<p>Use clear balloons inside the letters, and add lights. Fix them with tape so they stay inside. Indoors, a room with white walls makes the black and gold balloons pop, and the same setup in a dark room will disappear, so plan your lighting before you commit to colors.</p>"
  ],
  "key": "gbl-19"
 },
 {
  "n": 20,
  "title": "Stack Gold 26 Above a Balloon Base",
  "paras": [
   "<p>A foil number gives a base of balloons something to point to. A gold foil 26 with a foil cap stands above a base of black, white and gold balloons next to a bar cart.</p>",
   "<p><strong>Quick tip:</strong> Set the number on a weighted base and add balloons at the bottom. Keep it near a bar or table.</p>"
  ],
  "key": "gbl-20"
 },
 {
  "n": 21,
  "title": "Top a Flower Base with a Name Balloon",
  "paras": [
   "<p>A name balloon is simple to make and it's a lovely table piece.</p>",
   "<p>A round white balloon with the name Nikita and a cap floats above navy and blue balloons on a flower base.</p>",
   "<p>Use a vinyl name and stick it on before inflating. Add flowers at the base. Use a flower base that matches the table, such as white roses, and weight it with a small bag of sand.</p>"
  ],
  "key": "gbl-21"
 },
 {
  "n": 22,
  "title": "Weight Gold Balloons with Tassels",
  "paras": [
   "<p><strong>Balloons down a table give a party an airy feeling.</strong></p>",
   "<p>Gold balloons with black caps on top and gold tassel weights line a long table.</p>",
   "<p>Use tassels as weights, and tie them at equal heights. Space them six feet apart. Keep them spaced evenly and trim the ribbons to the same length for a clean line, and if the table is outside, tape the tassels to the cloth so they don't drift in a breeze.</p>"
  ],
  "key": "gbl-22"
 },
 {
  "n": 23,
  "title": "Gift a Foil Balloon Bouquet in a Box",
  "paras": [
   "<p>A balloon bouquet in a box is a gift that doubles as decor.</p>",
   "<p>A black and gold foil balloon bouquet with stars and grad prints sits in a black gift box tied with a gold ribbon.</p>",
   "<p>Use a heavy box and tuck the weights inside. Tie a ribbon at the top. Use a box with a lid that can be taped shut so the weights don't fall out, and keep the bouquet indoors until the last hour so the foil doesn't overheat in the sun.</p>"
  ],
  "key": "gbl-23"
 },
 {
  "n": 24,
  "title": "Fill a Living Room Corner with Confetti Balloons",
  "paras": [
   "<p>When the party is small, a few balloons in a corner are enough.</p>",
   "<p>Clear confetti balloons and a black foil cap balloon float in a living room beside a lamp. Fill them with helium and tie to weights. Keep them away from the ceiling fan. A corner with a lamp gives the confetti a glint at night, but keep the balloons a few feet from any heat source so they don't pop unexpectedly, and check them in the morning.</p>"
  ],
  "key": "gbl-24"
 },
 {
  "n": 25,
  "title": "Run Balloons and Scrolls Along a Table",
  "paras": [
   "<p>Balloons and scrolls together turn a table into a display.</p>",
   "<p>Black, gold and white balloons with caps and tassels run along a table with scrolls and confetti. Use small balloons tied along the center. Add scrolls and confetti for finish. Balloons tied along a runner hold their positions better if you tape the strings down, and the confetti and scrolls then keep the display from looking too neat or too stiff.</p>"
  ],
  "key": "gbl-25"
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
<p>Balloons are the cheapest way to fill a big space, and the easiest to botch. A garland with gaps, balloons that sag overnight or a column that leans will be in every photo.</p>
<p>The ideas below range from a single garland to full walls of letters. Along the way I've included the balloon sizes, the kind of fill and the timing that keeps each one standing.</p>
${photo("hero")}

<h2>Balloon Facts Worth Knowing Before You Buy</h2>
<p>Standard latex balloons are 11 to 12 inches. A garland usually mixes 5-inch, 11-inch and 18-inch balloons, about 100 total per 5 feet of length. Helium latex balloons float for 10 to 12 hours, while foil ones last days. Air-filled balloons in a garland last two or three days indoors.</p>
<p>Matte finishes look softer in photos than shiny. Chrome gold and silver look wonderful but show fingerprints, so handle them by the knot.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Build Order and Timing</h2>
<p>Build garlands on a flat floor the day before, then lift them in place an hour before guests. Tape a strip of clear tape to the wall first so the garland has something to grab.</p>
<p>Use a hand pump instead of your lungs, and inflate balloons slightly under their full size, as this helps them last and makes the garland look plump.</p>
<p>Keep a few extras of each color in a bag. One balloon will pop during setup, and you'll want the same shade.</p>
`;

module.exports = { body };
