// Body content for "26 Graduation Table Decoration Ideas for a Party That Feels Put Together". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-table-decoration-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-table-decoration-ideas-products";

const PHOTOS = {
 "gtd-01": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4604790009537705280/",
  "label": "Set a Black Table with Gold Chargers and a Cap Centerpiece",
  "alt": "Black round table with gold chargers, white plates, black name cards, candles, and a grad cap on white roses"
 },
 "hero": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4604790009537705280/",
  "label": "Set a Black Table with Gold Chargers and a Cap Centerpiece",
  "alt": "Black round table with gold chargers, white plates, black name cards, candles, and a grad cap on white roses"
 },
 "gtd-02": {
  "w": 1620,
  "h": 3840,
  "pin": "https://www.pinterest.com/pin/351912465330770/",
  "label": "Embroider Black Napkins with Gold Lettering",
  "alt": "Black napkins with gold Congrats embroidery on a gold-rimmed plate at a long white table"
 },
 "gtd-03": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/113364115616906573/",
  "label": "Run a Black Sequin Runner with a Cap and a Scroll",
  "alt": "Black table runner with white sequins, a cap, a scroll tied with a black bow, and black plates"
 },
 "gtd-04": {
  "w": 236,
  "h": 419,
  "pin": "https://www.pinterest.com/pin/4597542019470387520/",
  "label": "Light Black Candles Around a Cap",
  "alt": "Black table with a grad cap on a plate, gold stars, and black candles in front of a black, white, and gold balloon arch"
 },
 "gtd-05": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4595149452634322560/",
  "label": "Decorate a Round Dessert Table with a Paper Garland",
  "alt": "Round dessert table with a black cake, cupcakes, mini cakes, and a black and gold paper circle garland"
 },
 "gtd-06": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4590786588721548928/",
  "label": "Scatter Gold and White Confetti Across a Runner",
  "alt": "Black table with a confetti scatter in gold and white, a baby's breath vase, and gold chargers"
 },
 "gtd-07": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/488640628342186650/",
  "label": "Spell SENIOR on a Gold Sequin Runner",
  "alt": "Black table with a gold sequin runner reading SENIOR, caps at each seat, and white flowers"
 },
 "gtd-08": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/4593953229776649984/",
  "label": "Use Themed Plates and Cups with a Gold Charger",
  "alt": "Table with graduation-themed plates and cups, a black cap, and a gold charger"
 },
 "gtd-09": {
  "w": 1440,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/4610489843977075584/",
  "label": "Print Programs to Tuck Under Gold-Rimmed Plates",
  "alt": "Gold-rimmed plates with a cap and a printed program card, gold glasses, and a gold centerpiece"
 },
 "gtd-10": {
  "w": 737,
  "h": 1181,
  "pin": "https://www.pinterest.com/pin/290482244739569191/",
  "label": "Style a Black and Cream Dessert Table",
  "alt": "White table with black cake stands, a cream cake, cupcakes, a framed photo, and a black, gold, and cream balloon garland"
 },
 "gtd-11": {
  "w": 736,
  "h": 1071,
  "pin": "https://www.pinterest.com/pin/373517362867436447/",
  "label": "Float a Navy Balloon Centerpiece with a Name",
  "alt": "Navy balloon with white Congrats John text and a cap above a black and white balloon base on a round table"
 },
 "gtd-12": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/4610771298643849024/",
  "label": "Lay a Gold Balloon Snake Across a Navy Cloth",
  "alt": "Navy tablecloth with white plates, white balloons floating above, and a long gold balloon snake"
 },
 "gtd-13": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/4594727247699443008/",
  "label": "Mix Navy and Gold with Fresh Flowers",
  "alt": "Navy runners over a white cloth with a black cap on a gold stand and yellow and blue flowers"
 },
 "gtd-14": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4609152867550717504/",
  "label": "Use Photo Centerpieces on a Backyard Table",
  "alt": "Outdoor table with navy napkins, woven placemats, a navy vase with photo picks, and gold votives"
 },
 "gtd-15": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4604789988062868800/",
  "label": "Add Lanterns to an Evening Garden Table",
  "alt": "Garden table with navy napkins, small lanterns, a Class of 2024 sign, and yellow flowers under string lights"
 },
 "gtd-16": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4600075283802249536/",
  "label": "Line a Table with Mini Caps and Olive Branches",
  "alt": "Long linen table with white plates, mini grad caps, gold flatware, and olive branches"
 },
 "gtd-17": {
  "w": 564,
  "h": 564,
  "pin": "https://www.pinterest.com/pin/281543726689906/",
  "label": "Roll a Scroll Menu onto Each Plate",
  "alt": "Place settings with caps and scrolls tied with twine, white plates, and a small vase of white roses"
 },
 "gtd-18": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/914862421313538/",
  "label": "Set a Cap on Each Plate with a Gold Charger",
  "alt": "Place settings with black caps with tassels on plates with gold chargers and glass cylinders with yellow flowers"
 },
 "gtd-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/285134220157433873/",
  "label": "Run a Eucalyptus Runner Down a Long Wood Table",
  "alt": "Long table with a eucalyptus and white rose runner, a cap, and candles on a wood table"
 },
 "gtd-20": {
  "w": 236,
  "h": 413,
  "pin": "https://www.pinterest.com/pin/4593249511640673600/",
  "label": "Scatter Confetti and Scrolls on Gold Plates",
  "alt": "Table with metallic confetti, scrolls tied with ribbon, and grad caps on gold plates"
 },
 "gtd-21": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4595712437574071936/",
  "label": "Try Cap-Shaped Confetti with Black Cups",
  "alt": "Table with cap-shaped confetti, stars, black and gold cups, and a black plate"
 },
 "gtd-22": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/727683252339410002/",
  "label": "Make a Place Setting for the Class of 2025",
  "alt": "Long white table with a gold Class of 2025 sign with caps on a greenery wreath and white plates"
 },
 "gtd-23": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/914862421313538/",
  "label": "Use Star Balloons with a Scroll",
  "alt": "Black star-shaped balloons with gold and peach balloons, a scroll, and a vase of flowers on a table"
 },
 "gtd-24": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/727683252339410002/",
  "label": "Build a Gold and White Balloon Column",
  "alt": "Tall gold and white balloon column with a Congrats Grad topper on a round table with gold chargers"
 },
 "gtd-25": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/213498838583270453/",
  "label": "Hover Gold Balloons Above Cap Place Settings",
  "alt": "Gold balloons with caps and ribbons over place settings with caps at each plate on a wood table"
 },
 "gtd-26": {
  "w": 1000,
  "h": 1782,
  "pin": "https://www.pinterest.com/pin/4597823458245179776/",
  "label": "Set a Low Pallet Table for a Casual Party",
  "alt": "White pallet table with woven placemats, drinks, and dried flowers with a Grad sign on rugs and cushions"
 }
};

const PRODUCTS = {
 "gtd-01": [
  {
   "asin": "B0B5S6PT1H",
   "title": "ELEGANT DISPOSABLES 13'' Party Chargers Large Plates & Platters Pack of 6",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B096F5DM4H",
   "title": "sancua 2 Pack Black Tablecloths 60x102 Inch for 6 Feet Rectangle Tables",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-02": [
  {
   "asin": "B08SC57S59",
   "title": "PLOYMONO Black Cloth Napkins - 8 Pack 17\" x 17\" Washable Polyester Napkins",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYNRZXWJ",
   "title": "FYSUIMU 50 Pcs 2026 Grad Graduation Guest Napkins Gold Foil Congrats",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-03": [
  {
   "asin": "B0B2RM6PZ5",
   "title": "Manyshofu Black Satin Table Runner 12x108 - 4 Pieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DTQ3XT3J",
   "title": "Breling 12 Pcs Blue and Gold Graduation Centerpiece Felt Cap Sticks",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-04": [
  {
   "asin": "B0GV7S2DRK",
   "title": "YIXAXKAO DIY Graduation Cap Decorations Kit Graduation Cap Topper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09J1FK7RK",
   "title": "Tyawon Glass Battery Operated LED Flameless Candles with Remote and Timer",
   "w": 499,
   "h": 500
  }
 ],
 "gtd-05": [
  {
   "asin": "B07RKMLHRG",
   "title": "MerryNine Colorful Circle Dots Paper Garland Hanging Paper Polka Streamer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GVQJ9BT2",
   "title": "6 Pack Black Table Skirt Party Decorations, Black Plastic Table Skirts",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-06": [
  {
   "asin": "B0D5MBDCF1",
   "title": "Pureegg Polyester Tablecloth 60\" x 84\" Reusable & Washable 1 Pack Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D9GG4LGS",
   "title": "Gold Metallic Foil Confetti 8000 Pcs Shiny Round Table Confetti",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-07": [
  {
   "asin": "B0CHRC5QR8",
   "title": "6 Pack Gold Sequin Table Runner 12\" x 72\" Sparkle Table Runner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GL3B79GB",
   "title": "2026 Graduation Table Decorations Class of 2026 Senior Tiered Tray",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-08": [
  {
   "asin": "B0DX753SXC",
   "title": "Whaline 175 Pcs Graduation Party Supplies, Paper Plates and Napkins Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DRGKDW9G",
   "title": "MotiMind 46 Pcs DIY Graduation Cap Decorations Kit Included Paper Flowers",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-09": [
  {
   "asin": "B0CCRXNFPF",
   "title": "BESTVIP 200PCS Gold Plastic Plate, Disposable Party Plates",
   "w": 434,
   "h": 500
  },
  {
   "asin": "B0F9W6HGXK",
   "title": "48 Pcs Graduate Place Cards, Congrats Grad Tent Cards",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-10": [
  {
   "asin": "B0FSR89MX5",
   "title": "HNPSTBNO 3 Piece Black Cake Stand,8/10/12 Inch,Metal Round Cake Holder",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C61NHDX1",
   "title": "Fitable 6 Pack White Table Cloths 70x120 Inch for 6-8 Ft Rectangle Tables",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-11": [
  {
   "asin": "B0D1GJ5F3V",
   "title": "TONIFUL 4 Set Navy Blue Gold Balloons Stand Balloon Centerpieces for Table",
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
 "gtd-12": [
  {
   "asin": "B0BZR5FW26",
   "title": "PartyWoo Metallic Gold Balloons, 140 pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00Z7D4WQS",
   "title": "Exquisite Navy Blue Round Plastic Tablecloth Disposable 12 Pack, 84 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-13": [
  {
   "asin": "B0GQGWG2ZZ",
   "title": "12 Pack Navy Blue Satin Table Runners 12 x 108 Inch Seamless Design",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C16KGCLX",
   "title": "Yellow Ranunculus Artificial Flowerswith Real Touch Stem",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-14": [
  {
   "asin": "B01E0YEPR0",
   "title": "Placemats Set of 6 - 100% Cotton Two Tone Dining Table Mats, Eggshell",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CTQV6X53",
   "title": "Blue Needles Solid Cloth Napkins 100% Cotton Set of 12 - 18 x 18 Inches",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-15": [
  {
   "asin": "B0FPQGHFW5",
   "title": "Solar Lanterns Outdoor Waterproof 4-Pack, 2nd Gen Flickering Flame Effect",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B4NT4J28",
   "title": "Brightever 100FT Outdoor String Lights 52 Bulbs, Waterproof Patio Lights",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-16": [
  {
   "asin": "B0H5TYH8TW",
   "title": "Rhyslinm 100% Natural Cotton Linen Table Runner, 14x108in Natural Linen",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07R21HCMT",
   "title": "SHACOS 4 PCS 28 inch Artificial Olive Branches for Vases Greenery",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-17": [
  {
   "asin": "B0H7J1QQ1J",
   "title": "FYSUIMU 50 Sets Wedding Menu Card with Name Card, Ribbon, Black Beige",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BCK98LLG",
   "title": "PerkHomy Natural Jute Twine 600 Feet Long Twine String for Crafts",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-18": [
  {
   "asin": "B0GX824W5S",
   "title": "Weysat 50 Pcs Mini Grad Cap Figures Bulk Tiny Resin 2026 Mini",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08T1YL6SM",
   "title": "MAONAME Foil Gold Charger Plates with Beaded, Round Plate Chargers Set of 6",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-19": [
  {
   "asin": "B0GS5YF9RZ",
   "title": "2 Pack Artificial Eucalyptus Garland: 12ft Silver Dollar Eucalyptus",
   "w": 476,
   "h": 500
  },
  {
   "asin": "B0GX81YZ9F",
   "title": "12 Pcs Gold Candlestick Holders, Vintage Metal Candle Holders Taper Candle Stands",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-20": [
  {
   "asin": "B0GDYPTYRM",
   "title": "Graduation Confetti 100 Pieces with Cap, Champagne, Congrats Designs, Gold Black Silver",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B06WRPT35W",
   "title": "eBoot Gold Star Confetti for Party Wedding Birthday Table Scatter",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-21": [
  {
   "asin": "B0F4KM66CN",
   "title": "Vofrise 200PC Black Grad Cap Graduation Confetti for Table Glitter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FM4HW42D",
   "title": "HEYCOME 24 Pcs Unbreakable Plastic Cups Set, 20 oz Reusable Plastic Cups",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-22": [
  {
   "asin": "B0F32S51ZX",
   "title": "Wooden Class of 2026 Sign Senior 2026 Graduation Props for Photoshoot",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FFGNZ1ZH",
   "title": "GLOMAXLY 8 Pack Eucalyptus Candle Rings, Artificial Greenery Candle Wreath",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-23": [
  {
   "asin": "B0CX1RNQCB",
   "title": "Gold Star Shape Foil Balloon",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H73ZM163",
   "title": "Diploma Certificate Scroll Tube Holder 12.6 x 2 x 2'', Black, Classic",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-24": [
  {
   "asin": "B0FBLX6RZ5",
   "title": "2 Pack Balloon Column Stand Kit 6.5FT, Include 100 Black and Gold Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HHH1L2XL",
   "title": "White Over the Table Rod Stand with Clamps for Balloons, Garlands and Wedding Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-25": [
  {
   "asin": "B0DZX9CF21",
   "title": "KQYSLXG 25 Pcs Mini Graduation Caps with Tassel, Yellow",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G6Y9X44T",
   "title": "10 PCS Graduation Mini Cap Hair Clip with Yellow Tassel",
   "w": 500,
   "h": 500
  }
 ],
 "gtd-26": [
  {
   "asin": "B0H5125NWW",
   "title": "Polyhouz Small Outdoor Side Table, 2-Tier Patio Table,15.7\"L x 11.5\"W,Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FLDC1FMT",
   "title": "1 MIDDLE ONE Floor Pillow Set of 2, Memory Foam Meditation Cushion",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Set a Black Table with Gold Chargers and a Cap Centerpiece",
  "paras": [
   "<p>Black tables are graduation's natural uniform, and gold chargers are what keep them from looking like a funeral.</p>",
   "<p>Gold chargers sit under white plates with black name cards, candles and a grad cap on white roses in the center.</p>",
   "<p>Use 13-inch chargers so the plate has room around it, and place name cards on the napkin. Keep candles low, under 10 inches.</p>"
  ],
  "key": "gtd-01"
 },
 {
  "n": 2,
  "title": "Embroider Black Napkins with Gold Lettering",
  "paras": [
   "<p><strong>A monogrammed napkin says the table was designed, and it costs less than a centerpiece.</strong></p>",
   "<p>Black napkins with gold Congrats embroidery lie on a gold-rimmed plate at a long white table.</p>",
   "<p>Order them in sets of ten, or iron on gold vinyl yourself. Fold them into rectangles, and set them in the center of the plate.</p>"
  ],
  "key": "gtd-02"
 },
 {
  "n": 3,
  "title": "Run a Black Sequin Runner with a Cap and a Scroll",
  "paras": [
   "<p>A sequin runner catches candlelight and does the work of a centerpiece along the whole table.</p>",
   "<p>A black runner with white sequins carries a cap and a scroll tied with a black bow between black plates.</p>",
   "<p>Use one cap per table, not per seat. Rest the scroll across the top of the cap so it looks like a finished diploma.</p>"
  ],
  "key": "gtd-03"
 },
 {
  "n": 4,
  "title": "Light Black Candles Around a Cap",
  "paras": [
   "<p>A cap on a plate can be the entire centerpiece for a small table.</p>",
   "<p>A black table holds a cap on a plate, gold stars and black candles in front of a black, white and gold balloon garland. Scatter stars around the base, and keep the cap in the center. Use battery candles if the table is near the balloons.</p>"
  ],
  "key": "gtd-04"
 },
 {
  "n": 5,
  "title": "Decorate a Round Dessert Table with a Paper Garland",
  "paras": [
   "<p>A round table is the friendliest format for desserts because guests approach from any side.</p>",
   "<p>A black cake, cupcakes and mini cakes sit under a black and gold paper circle garland. Hang the garland from the ceiling over the center, about 18 inches above the tallest cake. Match the paper to the napkins.</p>"
  ],
  "key": "gtd-05"
 },
 {
  "n": 6,
  "title": "Scatter Gold and White Confetti Across a Runner",
  "paras": [
   "<p><strong>Confetti is the cheapest way to add sparkle to a dark cloth.</strong></p>",
   "<p>A black table with gold and white confetti, a baby's breath vase and gold chargers looks bright.</p>",
   "<p>Use metallic confetti and keep it away from food. Scatter by hand so it gathers near the centerpiece, not the plates. Sweep it up with a lint roller at the end.</p>"
  ],
  "key": "gtd-06"
 },
 {
  "n": 7,
  "title": "Spell SENIOR on a Gold Sequin Runner",
  "paras": [
   "<p>A runner with a message is the cleanest form of personalization.</p>",
   "<p>A gold sequin runner reads SENIOR down the center of a black table, with caps at each seat and white flowers.</p>",
   "<p>Buy the runner in 108 inches to fit most tables. Caps can be made from cardstock and glued to the plate with a glue dot.</p>"
  ],
  "key": "gtd-07"
 },
 {
  "n": 8,
  "title": "Use Themed Plates and Cups with a Gold Charger",
  "paras": [
   "<p>Themed tableware is the most direct way to decorate a table if you're short on time.</p>",
   "<p>Graduation-themed plates and cups sit under a black cap with a gold charger.</p>",
   "<p>Choose a heavier plate; thin ones wobble under cake. Stack a napkin and fork on top so the setting looks complete. Buy extra in case anyone spills.</p>"
  ],
  "key": "gtd-08"
 },
 {
  "n": 9,
  "title": "Print Programs to Tuck Under Gold-Rimmed Plates",
  "paras": [
   "<p>A printed program turns a party into an event and gives guests a timeline.</p>",
   "<p>Gold-rimmed plates carry a cap and a printed program card beside gold glasses and a gold centerpiece.</p>",
   "<p>Print the schedule on heavy cardstock and add a short message from the graduate. Place it at each seat, or stack them on a tray.</p>"
  ],
  "key": "gtd-09"
 },
 {
  "n": 10,
  "title": "Style a Black and Cream Dessert Table",
  "paras": [
   "<p>Black and cream is a good fit for a graduate who doesn't want flashy. A white table holds black cake stands, a cream cake, cupcakes and a framed photo under a black, gold and cream balloon garland.</p>",
   "<p><strong>Quick tip:</strong> Vary the stand heights by about four inches each, and place the cake on the tallest. Add a photo at the back.</p>"
  ],
  "key": "gtd-10"
 },
 {
  "n": 11,
  "title": "Float a Navy Balloon Centerpiece with a Name",
  "paras": [
   "<p>Personalized balloons are the fastest way to claim a table for the graduate.</p>",
   "<p>A navy balloon with Congrats John in white floats above a black and white balloon base on a round table.</p>",
   "<p>Order the name in vinyl and stick it to the balloon before inflation. Anchor the base with a weight, at least 16 ounces.</p>"
  ],
  "key": "gtd-11"
 },
 {
  "n": 12,
  "title": "Lay a Gold Balloon Snake Across a Navy Cloth",
  "paras": [
   "<p><strong>A long balloon garland can replace a runner and it's a lot more fun.</strong></p>",
   "<p>A navy tablecloth with white plates and floating white balloons carries a long gold balloon snake.</p>",
   "<p>Tie the balloons in a string and lay it along the center. Keep helium balloons at eye level or above, and don't block the view.</p>"
  ],
  "key": "gtd-12"
 },
 {
  "n": 13,
  "title": "Mix Navy and Gold with Fresh Flowers",
  "paras": [
   "<p>Fresh flowers add color that a balloon arch can't match.</p>",
   "<p>Navy runners over a white cloth hold a black cap on a gold stand and yellow and blue flowers.</p>",
   "<p>Keep the flowers in short vases and choose stems in school colors. Place a cap on a stand so it doesn't get lost.</p>"
  ],
  "key": "gtd-13"
 },
 {
  "n": 14,
  "title": "Use Photo Centerpieces on a Backyard Table",
  "paras": [
   "<p>Outdoor tables need everything to be practical, and photos are light and tough.</p>",
   "<p>Navy napkins, woven placemats, a navy vase with photo picks and gold votives dress an outdoor table. Choose sturdy votives, and use battery tea lights in case of wind. The photo picks can be laminated if there's a chance of a shower.</p>"
  ],
  "key": "gtd-14"
 },
 {
  "n": 15,
  "title": "Add Lanterns to an Evening Garden Table",
  "paras": [
   "<p>Lanterns pull a garden table together at dusk and give you warm light at eye level.</p>",
   "<p>Navy napkins, small lanterns, a Class of 2024 sign and yellow flowers sit under string lights. Hang the string lights about seven feet above the ground. Use LED candles in the lanterns so wind won't matter.</p>"
  ],
  "key": "gtd-15"
 },
 {
  "n": 16,
  "title": "Line a Table with Mini Caps and Olive Branches",
  "paras": [
   "<p><strong>Olive branches are a quiet alternative to florals, and the leaves last a whole afternoon.</strong></p>",
   "<p>White plates, mini grad caps, gold flatware and olive branches run along a long linen table.</p>",
   "<p>Cut the branches to 12 inches and lay them in a loose line. Set a mini cap on each plate as the place card.</p>"
  ],
  "key": "gtd-16"
 },
 {
  "n": 17,
  "title": "Roll a Scroll Menu onto Each Plate",
  "paras": [
   "<p>Scroll menus are elegant, and they save you from explaining what's for dinner.</p>",
   "<p>Caps and scrolls tied with twine sit on white plates with a small vase of white roses.</p>",
   "<p>Print the menu on parchment paper and roll it. Tie with twine and slide it through a small gold ring. Keep the scrolls under three inches wide.</p>"
  ],
  "key": "gtd-17"
 },
 {
  "n": 18,
  "title": "Set a Cap on Each Plate with a Gold Charger",
  "paras": [
   "<p>The cap-on-a-plate setting is a classic, and it works best when everything else is quiet.</p>",
   "<p>Black caps with tassels sit on plates with gold chargers and glass cylinders holding yellow flowers.</p>",
   "<p>Choose a charger size that fits the plate, and keep the cylinders short. Tuck a name card under the tassel. Try the settings once before the guests arrive.</p>"
  ],
  "key": "gtd-18"
 },
 {
  "n": 19,
  "title": "Run a Eucalyptus Runner Down a Long Wood Table",
  "paras": [
   "<p>A greenery runner is forgiving and works with any color of tableware.</p>",
   "<p>A eucalyptus and white rose runner holds a cap and candles on a wood table.</p>",
   "<p>Use real eucalyptus if the party is today; it lasts about three days. Add a few stems of roses in the center to keep it from looking flat.</p>"
  ],
  "key": "gtd-19"
 },
 {
  "n": 20,
  "title": "Scatter Confetti and Scrolls on Gold Plates",
  "paras": [
   "<p>Gold plates give a table a party feel, and metallic confetti helps it along. Metallic confetti, ribbon-tied scrolls and grad caps sit on gold plates.</p>",
   "<p><strong>Quick tip:</strong> Sprinkle confetti only on the cloth, and keep the plates clear. Place the scroll across the cap like a finished diploma. Try to mix shiny and matte pieces, because plates that reflect too much flatten the look. If you need more sparkle, add a metallic napkin and stop there.</p>"
  ],
  "key": "gtd-20"
 },
 {
  "n": 21,
  "title": "Try Cap-Shaped Confetti with Black Cups",
  "paras": [
   "<p>Shaped confetti is a budget route to a theme.</p>",
   "<p>Cap-shaped confetti and stars lie beside black and gold cups and a black plate.</p>",
   "<p>Buy the confetti in a bag and scatter about a tablespoon per seat. Use matching cups so the table looks coordinated. It helps to pick one shape and stick with it, since mixing stars, caps and circles turns the cloth into noise. Vacuum or sweep the confetti up at the end of the night, because it tends to travel.</p>"
  ],
  "key": "gtd-21"
 },
 {
  "n": 22,
  "title": "Make a Place Setting for the Class of 2025",
  "paras": [
   "<p><strong>A sign over the plate is a simple way to make each seat feel special.</strong></p>",
   "<p>A gold Class of 2025 sign sits over caps on a greenery wreath beside white plates on a long white table.</p>",
   "<p>Use a wreath at each seat, and set the sign on a small easel. Choose a sign that's readable from six feet.</p>"
  ],
  "key": "gtd-22"
 },
 {
  "n": 23,
  "title": "Use Star Balloons with a Scroll",
  "paras": [
   "<p>Star balloons are a fun switch from round ones, and they make a table look like a celebration.</p>",
   "<p>Black star-shaped balloons with gold and peach balloons sit beside a scroll and a vase of flowers.</p>",
   "<p>Tie them to a weight in the center, and add a short scroll to the vase. Keep the colors to three.</p>"
  ],
  "key": "gtd-23"
 },
 {
  "n": 24,
  "title": "Build a Gold and White Balloon Column",
  "paras": [
   "<p>A column fills vertical space without taking much room.</p>",
   "<p>A tall gold and white balloon column with a Congrats Grad topper sits on a round table with gold chargers. Build it on a center pole, about four feet tall. Put it at the center of the table, and keep guests' sightlines clear.</p>"
  ],
  "key": "gtd-24"
 },
 {
  "n": 25,
  "title": "Hover Gold Balloons Above Cap Place Settings",
  "paras": [
   "<p>Balloons tied to place settings give each seat its own small celebration.</p>",
   "<p>Gold balloons with caps and ribbons float over place settings with caps at each plate on a wood table. Tie the ribbon to a weight at each seat, about 24 inches long. That keeps the balloons above the food but below eye level.</p>"
  ],
  "key": "gtd-25"
 },
 {
  "n": 26,
  "title": "Set a Low Pallet Table for a Casual Party",
  "paras": [
   "<p><strong>A low table suits a backyard party where guests sit on cushions and eat with their hands.</strong></p>",
   "<p>A white pallet table with woven placemats, drinks and dried flowers sits on rugs and cushions beneath a Grad sign.</p>",
   "<p>Place the table on a rug and add pillows on each side. Choose sturdy serving dishes and keep drinks in a basket.</p>"
  ],
  "key": "gtd-26"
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
<p>A party table is really three layers: what's on the cloth, what's at each seat and what rises above it.</p>
<p>Most people spend on the first and forget the other two, which is why the table looks busy and unfinished at the same time.</p>
<p>These twenty-six tables show how each layer works in black and gold, navy and natural settings, with small choices you can copy, like plate sizes, runner widths and where to put the cap.</p>
${photo("hero")}

<h2>Start with a Cloth and a Runner That Fit</h2>
<p>A tablecloth should drop eight to twelve inches over the edge. Any shorter looks like a mistake, and any longer gets stepped on. A runner should be about a third as wide as the table, so 14 to 16 inches on a standard 36-inch table.</p>
<p>If you're renting tables, ask for the dimensions first. A 72-inch rectangle seats eight, a 60-inch round seats eight to ten, and the centerpiece plan is different for each.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Setting the Table Without Losing Your Mind</h2>
<p>Lay the cloth and runner first. Then place plates and chargers, then glasses, then centerpieces, in that order, so you're not reaching over finished work.</p>
<p>Walk around the table once the plates are down and crouch to eye level. A table that looks balanced standing up can be hidden behind a balloon or a tall vase when you're seated.</p>
<p>Leave the candles for last, and light them when guests arrive. Everything else can be set the night before, which makes the day a lot calmer.</p>
`;

module.exports = { body };
