// Body content for "20 Graduation Party Decor Ideas That Make the Day Feel Special". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-party-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-party-decor-ideas-products";

const PHOTOS = {
 "gpd-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4611123163959124160/",
  "label": "Frame the Dessert Table in a Black and Gold Arch",
  "alt": "Black, gold, and silver balloon arch around a Graduation Changes Everything sign above a dessert table"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4611123163959124160/",
  "label": "Frame the Dessert Table in a Black and Gold Arch",
  "alt": "Black, gold, and silver balloon arch around a Graduation Changes Everything sign above a dessert table"
 },
 "gpd-02": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1109644795722548011/",
  "label": "Hang a Cream Arch with Caps at the Entrance",
  "alt": "Arch of cream balloons with black graduation caps attached at an open entrance with bunting"
 },
 "gpd-03": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/633387444666507/",
  "label": "Try a Light Curtain When You Don't Want a Wall of Balloons",
  "alt": "Sheer curtain backdrop with fairy lights, a Congrats Grad decal, and a balloon garland"
 },
 "gpd-04": {
  "w": 1122,
  "h": 1346,
  "pin": "https://www.pinterest.com/pin/712483603596256630/",
  "label": "Use a Pink Arch Panel for a Softer Palette",
  "alt": "Pink arched backdrop with a Congrats Grad sign, a diploma, and a pastel balloon garland"
 },
 "gpd-05": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/2533343539151703/",
  "label": "Pair a Beige Balloon Arch with a Class Sign",
  "alt": "Beige balloon arch around an arched Class of 2026 sign above a table with a cake and flowers"
 },
 "gpd-06": {
  "w": 3000,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/4595360562148472960/",
  "label": "Print the Graduate's Name on a Fabric Backdrop",
  "alt": "White fabric backdrop with the graduate's name, school, and grad cap pattern hung on a wall"
 },
 "gpd-07": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/896920082061030206/",
  "label": "String Lights Through a Garden Arch",
  "alt": "Backyard balloon arch in black, gold, and cream with string lights, a drink station, and a Congrats Grad sign"
 },
 "gpd-08": {
  "w": 870,
  "h": 1261,
  "pin": "https://www.pinterest.com/pin/347269821290247533/",
  "label": "Make a Grad Cap the Centerpiece",
  "alt": "Black grad cap box filled with white roses and baby's breath with a gold tassel"
 },
 "gpd-09": {
  "w": 585,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4601271523105433408/",
  "label": "Set Small Caps at Every Plate",
  "alt": "Table settings with small black grad caps on each plate and gold candlesticks"
 },
 "gpd-10": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1073545629945484290/",
  "label": "Lift the Cake with Gold Balloons",
  "alt": "Dessert table with a tiered cake, cupcakes, and cookies under gold and cream balloons"
 },
 "gpd-11": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4593671698918297152/",
  "label": "Run a Cookie Bar with One Good Sign",
  "alt": "Dessert table with cookies, candy jars, and a sign reading A Smart Cookie's Sweet Treats"
 },
 "gpd-12": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/230879918391929868/",
  "label": "Hang Polaroids from a Greenery Arch",
  "alt": "Greenery arch on a wall with clothespins holding photos above a cake table"
 },
 "gpd-13": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/4604015895089098560/",
  "label": "Go Navy and Gold for a Photo Table",
  "alt": "Navy tablecloth with framed photos and a gold balloon arch behind"
 },
 "gpd-14": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/1120129738633956953/",
  "label": "Hang Photos from Balloons Overhead",
  "alt": "Navy, gold, and white balloons on the ceiling with graduate photos hanging from ribbons"
 },
 "gpd-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4599160503959697728/",
  "label": "Display Black-and-White Portraits with Black Bows",
  "alt": "Three black-and-white graduate portraits hung with black bows above a dessert table"
 },
 "gpd-16": {
  "w": 1792,
  "h": 2400,
  "pin": "https://www.pinterest.com/pin/118712140175395640/",
  "label": "Flank the Welcome Sign with a Balloon Column",
  "alt": "Welcome sign on an easel next to a column of sage, cream, and gold balloons"
 },
 "gpd-17": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4606619561471796544/",
  "label": "Build a Rustic Wood Backdrop with Greenery",
  "alt": "Wooden backdrop wrapped in greenery with string lights and a guest table below"
 },
 "gpd-18": {
  "w": 736,
  "h": 1233,
  "pin": "https://www.pinterest.com/pin/576953402312291929/",
  "label": "Hang Paper Lanterns over a Long Table",
  "alt": "Cream and tan paper lanterns hanging over a long outdoor table with string lights"
 },
 "gpd-19": {
  "w": 888,
  "h": 1184,
  "pin": "https://www.pinterest.com/pin/632615078947467633/",
  "label": "Set Up a Backyard Lounge with Poufs",
  "alt": "Boho lounge area with floor poufs, a round table, macrame, and a banner in a backyard"
 },
 "gpd-20": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/854206254346938430/",
  "label": "Light Up Marquee Letters at Dusk",
  "alt": "Lit GRAD marquee letters in a backyard at dusk with string lights and balloons"
 }
};

const PRODUCTS = {
 "gpd-01": [
  {
   "asin": "B0DS2PDLCT",
   "title": "MEBAY 155Pcs Black and Gold Balloon Garland Arch Kit with Gold",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GHYJJWZK",
   "title": "Graduation Balloons Set Class of 2026",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-02": [
  {
   "asin": "B0CXP6XT15",
   "title": "Amandir 153pcs White Sand Balloon Garland Arch Kit Different Sizes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CBSHCMSP",
   "title": "Glitter Heavyweight Premium Construction Paper for Grad Caps, 5 Sheets",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-03": [
  {
   "asin": "B09P2NYZ4P",
   "title": "10ft x 10ft White Chiffon Backdrop Curtains",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B085Y1J85P",
   "title": "HXWEIYE 300 LED Fairy Curtain Lights, Warm White",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-04": [
  {
   "asin": "B0F7XJSW3X",
   "title": "2 Pack Arch Backdrop Stand (7.2FT/6FT), Balloon Arch Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F32ZKDR8",
   "title": "ADOINBY Pink Balloon Arch Kit, 152 Pcs",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-05": [
  {
   "asin": "B0F1CFZ8B1",
   "title": "Wooden Class of 2026 Sign Senior 2026 Graduation Props for Photoshoot",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FPLFP7LL",
   "title": "Zesliwy Sand White Ivory Gold Balloon Arch Kit, Latex, Party Decoration",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-06": [
  {
   "asin": "B0D95H7S3T",
   "title": "Green Boho Tapestry for Bedroom, Large Hippie Tree of Life Wall Tapestries",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DCJWL45B",
   "title": "Black Photo Backdrop for Photoshoot, Fabric 8x10ft",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-07": [
  {
   "asin": "B0G7HN2MK2",
   "title": "QIPUMP Balloon Arch Kit Stand with Foldable Storage, 10FT Wide & 9FT Tall",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09VBDHNZZ",
   "title": "Achin Outdoor String Lights 48FT Dimmable Warm 2200K LED Patio Lights",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-08": [
  {
   "asin": "B0DXFGXSMX",
   "title": "36 Pieces Black Graduation Cap Tassel Decorations 2025 - Grad Tassels",
   "w": 500,
   "h": 489
  },
  {
   "asin": "B0GX268TQN",
   "title": "2026 Gold Graduation Tassels Bulk 10 Pcs, Class of 2026 Tassels for Graduation Cap",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-09": [
  {
   "asin": "B0GX824W5S",
   "title": "Weysat 50 Pcs Mini Grad Cap Figures Bulk Tiny Resin 2026 Mini",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B5S6PT1H",
   "title": "ELEGANT DISPOSABLES 13'' Party Chargers Large Plates & Platters Pack of 6",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-10": [
  {
   "asin": "B0DGKZM559",
   "title": "Black and Gold Balloon Arch Kit 117 PCS, Gold and Black Party Decoration",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CBDXH51S",
   "title": "QTLCOHD 2 Pcs 3 Tier Stainless Steel Cupcake Stand",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-11": [
  {
   "asin": "B0FVY1FHFV",
   "title": "4 Tier Cookie Display Stand for Cookies Display, Suitable for Bakers & Vendors, Parties",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C6TRSDPF",
   "title": "NIRMAN Acacia Wood Rectangular Wooden Platters for Home Decor, Food, Vegetables, Fruit",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-12": [
  {
   "asin": "B0GS5YF9RZ",
   "title": "2 Pack Artificial Eucalyptus Garland: 12ft Silver Dollar Eucalyptus",
   "w": 476,
   "h": 500
  },
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-13": [
  {
   "asin": "B0D46GGSZ7",
   "title": "Golden State Art 4x6 Navy Blue Enamel Picture Frame Real Glass 2 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G91BD6FD",
   "title": "12Pcs Graduation Decorations 2027, Navy Blue and Gold Graduation Table Decorations",
   "w": 500,
   "h": 444
  }
 ],
 "gpd-14": [
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H8S941N5",
   "title": "Moretreat 6 Pack White Metallic Balloon Weights with Curling Ribbon",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-15": [
  {
   "asin": "B0DYSSHDKM",
   "title": "Vittanly 15 Pack Picture Frames Collage Wall Decor, Wall/Tabletop Display",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CWQ6BG24",
   "title": "CLUEWR Black Satin Ribbon, 1-1/2 Inches, 50 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-16": [
  {
   "asin": "B00EV2FBIO",
   "title": "U.S. Art Supply 64\" Wooden Easel Stand, Adjustable A-Frame Wood Tripod",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H4G1LXZR",
   "title": "Balloon Column Stand Kit Set of 2",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-17": [
  {
   "asin": "B07PHFVRM2",
   "title": "DearHouse Faux Eucalyptus Garland Plant",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DKNCSY3V",
   "title": "Kochorie 100 Ft x 54 Inch Wood Grain Tablecloth Roll in Slide Cutter Box",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-18": [
  {
   "asin": "B0D495WHBR",
   "title": "zilue Hanging White Paper Lanterns White Party Decorations 15pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GZZSGNTC",
   "title": "Ropoloogy 6 Pack White Paper Lantern Lampshade 15.75” Hanging Paper Lamp",
   "w": 500,
   "h": 500
  }
 ],
 "gpd-19": [
  {
   "asin": "B0CF215CJQ",
   "title": "JKMAX 2 Pcs High Density Foam Floor Pillow - Upgraded Large Pillows",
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
 "gpd-20": [
  {
   "asin": "B0GCDW1VKJ",
   "title": "Grad Light Up Letters 2026 Graduation Decorations Grad Party Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B077K7PKP1",
   "title": "Pooqla LED Marquee Letter Lights Sign",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Frame the Dessert Table in a Black and Gold Arch",
  "paras": [
   "<p>A balloon arch works best when it frames something, and a dessert table is the obvious choice.</p>",
   "<p>Here the arch mixes black, gold and silver around a Graduation Changes Everything sign, with the sweets directly below it.</p>",
   "<p>Build the arch about two feet wider than the table so the cake stand never touches a balloon, and anchor the base with water-filled bags, not tape.</p>"
  ],
  "key": "gpd-01"
 },
 {
  "n": 2,
  "title": "Hang a Cream Arch with Caps at the Entrance",
  "paras": [
   "<p><strong>An arch over an open doorway tells guests where the party starts before they've seen a single cupcake.</strong></p>",
   "<p>This one is cream balloons with black caps clipped along the curve, plus a strip of bunting across the opening.</p>",
   "<p>Cut the caps from black cardstock and attach them with glue dots so the balloons don't pop. Then tie the whole thing to the door trim from above, not to the frame itself.</p>"
  ],
  "key": "gpd-02"
 },
 {
  "n": 3,
  "title": "Try a Light Curtain When You Don't Want a Wall of Balloons",
  "paras": [
   "<p>Sheer fabric and fairy lights photograph softer than a solid backdrop and it's far cheaper to set up.</p>",
   "<p>A white curtain with a Congrats Grad decal sits behind a loose balloon garland.</p>",
   "<p>Hang the curtain from a tension rod or a stand so you avoid drilling, and leave the lights on a timer so they're warm by the time guests arrive.</p>"
  ],
  "key": "gpd-03"
 },
 {
  "n": 4,
  "title": "Use a Pink Arch Panel for a Softer Palette",
  "paras": [
   "<p>If black and gold feels too formal for the graduate, an arched panel in blush gives the same structure in a gentler mood.</p>",
   "<p>A pink arch here holds a Congrats Grad sign, a diploma and a pastel balloon garland spilling at the base. Rent or buy the panel as a set, and keep the balloon colors to two or three so the pastels don't turn muddy in photos.</p>"
  ],
  "key": "gpd-04"
 },
 {
  "n": 5,
  "title": "Pair a Beige Balloon Arch with a Class Sign",
  "paras": [
   "<p>A neutral arch lets the year on the sign stand out and plays well with any school color you add later.</p>",
   "<p>Beige balloons curve around an arched Class of 2026 sign above a table with a cake and flowers. Order the sign in a matte finish because glossy ones catch the flash in photos. Place the table against a wall so the arch has something to lean on.</p>"
  ],
  "key": "gpd-05"
 },
 {
  "n": 6,
  "title": "Print the Graduate's Name on a Fabric Backdrop",
  "paras": [
   "<p><strong>A printed backdrop is the most personal option, and the one that photographs like a real event wall.</strong></p>",
   "<p>White fabric carries the graduate's name, school and a grad cap pattern across a wall.</p>",
   "<p>Order it at least two weeks ahead since custom printing slips. Steam it on the day, because shipping creases show up badly under flash.</p>"
  ],
  "key": "gpd-06"
 },
 {
  "n": 7,
  "title": "String Lights Through a Garden Arch",
  "paras": [
   "<p>Outdoor parties need the arch to work in daylight and again after dark, and lights handle the second half.</p>",
   "<p>Black, gold and cream balloons wrap a backyard arch here, with string lights, a drink station and a Congrats Grad sign nearby.</p>",
   "<p>Use outdoor-rated lights and weigh the base heavily since wind finds arches. Put the drink station within view, so the setup feels like one corner.</p>"
  ],
  "key": "gpd-07"
 },
 {
  "n": 8,
  "title": "Make a Grad Cap the Centerpiece",
  "paras": [
   "<p>A cap box turns a flat table into something that says graduation at a glance.</p>",
   "<p>A black cap holds white roses and baby's breath with a gold tassel.</p>",
   "<p>Use floral foam inside a cardboard cap base, and keep the flowers below eye level. You want guests to see across the table, not around it.</p>"
  ],
  "key": "gpd-08"
 },
 {
  "n": 9,
  "title": "Set Small Caps at Every Plate",
  "paras": [
   "<p>Mini caps at each seat cost almost nothing and make a long table look intentional.</p>",
   "<p>Black caps sit on each plate between gold candlesticks.</p>",
   "<p>Make them from cupcake liners, cardboard squares and a tassel. Then give each guest's cap a name on the underside so they're tagged as take-homes. Tuck a tassel under each one and they become a take-home favor as well.</p>"
  ],
  "key": "gpd-09"
 },
 {
  "n": 10,
  "title": "Lift the Cake with Gold Balloons",
  "paras": [
   "<p>Desserts look better when something sits above them, and balloons give height without blocking the food. A tiered cake, cupcakes and cookies sit under gold and cream balloons.</p>",
   "<p><strong>Quick tip:</strong> Tie the balloons to weights on the table's back edge so they rise behind the desserts. Keep icing out of direct sun, or it softens within an hour.</p>"
  ],
  "key": "gpd-10"
 },
 {
  "n": 11,
  "title": "Run a Cookie Bar with One Good Sign",
  "paras": [
   "<p>A cookie bar is the easiest dessert table to pull off, because nothing needs plating beyond a tray.</p>",
   "<p>Cookies and candy jars sit under a sign reading A Smart Cookie's Sweet Treats.</p>",
   "<p>Buy three cookie types in different shapes, and add small tongs so guests don't grab with their hands. One sign with a pun is plenty.</p>"
  ],
  "key": "gpd-11"
 },
 {
  "n": 12,
  "title": "Hang Polaroids from a Greenery Arch",
  "paras": [
   "<p><strong>A photo wall doubles as decor and a conversation starter, especially for older guests.</strong></p>",
   "<p>A greenery arch on the wall holds photos on clothespins above the cake table.</p>",
   "<p>Use faux greenery since real stems dry out by the afternoon, and print the photos matte at 4 by 6 inches. Place them at eye level, not above.</p>"
  ],
  "key": "gpd-12"
 },
 {
  "n": 13,
  "title": "Go Navy and Gold for a Photo Table",
  "paras": [
   "<p>A photo table anchors the party and gives people somewhere to pause while the line builds.</p>",
   "<p>A navy tablecloth carries framed photos with a gold balloon arch behind them.</p>",
   "<p>Group frames in odd numbers and mix heights using books or small boxes under the cloth. Frames the same size look like a store display.</p>"
  ],
  "key": "gpd-13"
 },
 {
  "n": 14,
  "title": "Hang Photos from Balloons Overhead",
  "paras": [
   "<p>When floor space is tight, use the ceiling for the photo display.</p>",
   "<p>Navy, gold and white balloons sit against the ceiling with graduate photos hanging from ribbon. Use helium balloons with curling ribbon in three lengths. Tape the photos to the ribbon at the bottom so they hang at eye level without twisting.</p>"
  ],
  "key": "gpd-14"
 },
 {
  "n": 15,
  "title": "Display Black-and-White Portraits with Black Bows",
  "paras": [
   "<p>Black-and-white prints feel more formal and look good in a photo together.</p>",
   "<p>Three portraits hang with black bows above a dessert table. Print at 8 by 10 on heavy stock and mount them on foam board. The bows can be pinned at the top corners so they don't slide. Hang them slightly off-center for a gallery look.</p>"
  ],
  "key": "gpd-15"
 },
 {
  "n": 16,
  "title": "Flank the Welcome Sign with a Balloon Column",
  "paras": [
   "<p><strong>A sign on an easel says welcome, and a column next to it gives it weight.</strong></p>",
   "<p>A welcome sign stands beside a column of sage, cream and gold balloons.</p>",
   "<p>Build the column on a base with a center pole, about five to six feet tall. Keep the sign at chest height so it's readable from the door.</p>"
  ],
  "key": "gpd-16"
 },
 {
  "n": 17,
  "title": "Build a Rustic Wood Backdrop with Greenery",
  "paras": [
   "<p>A wooden backdrop suits a backyard and doesn't depend on the weather.</p>",
   "<p>Wood is wrapped with greenery and string lights over a guest table.</p>",
   "<p>Use pallets or a lattice panel and zip-tie the garland in place. Check the lights at dusk and add a second strand if it looks sparse. It's also quick to take down.</p>"
  ],
  "key": "gpd-17"
 },
 {
  "n": 18,
  "title": "Hang Paper Lanterns over a Long Table",
  "paras": [
   "<p>Lanterns take a plain table and make it an evening table.</p>",
   "<p>Cream and tan paper lanterns hang over a long outdoor table with string lights.</p>",
   "<p>Use three sizes and hang them at different heights, about 24 inches above the table. Skip real candles inside the paper ones and use LED bulbs. Check the wind before you hang them.</p>"
  ],
  "key": "gpd-18"
 },
 {
  "n": 19,
  "title": "Set Up a Backyard Lounge with Poufs",
  "paras": [
   "<p>A low lounge area gives guests a place to sit that isn't a chair.</p>",
   "<p>Floor poufs, a round table, macramé and a banner create a boho corner.</p>",
   "<p>Lay an outdoor rug first to define the space, then add poufs in a few heights. It works best on flat grass or a patio.</p>"
  ],
  "key": "gpd-19"
 },
 {
  "n": 20,
  "title": "Light Up Marquee Letters at Dusk",
  "paras": [
   "<p>Lit letters are the closest you'll get to a party sign that feels like an event. GRAD marquee letters glow in a backyard at dusk with string lights and balloons.</p>",
   "<p><strong>Quick tip:</strong> Rent the letters rather than buy; a set is usually $60 to $120. Plug them in a few hours early to make sure every bulb works.</p>"
  ],
  "key": "gpd-20"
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
<p>A graduation party has one job that most parties don't: it has to work as a photo location. Half of what you put up will appear behind the graduate in pictures that get framed.</p>
<p>So I plan these parties from the camera's point of view first. Where does the graduate stand, what's behind them, and what would look tacky at arm's length?</p>
<p>The twenty setups below come at it from that angle: backdrops, tables and outdoor spaces, with the measurements and timing that keep them from falling apart by two o'clock.</p>
${photo("hero")}

<h2>Decide Where the Photos Happen Before You Buy Anything</h2>
<p>Walk the space and pick one spot with decent light and a plain background. Everything else is support.</p>
<p>Spend most of your budget on that spot, then let the dessert table, sign and seating borrow its colors. It's the only way a party of mixed decorations ends up looking like one event.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>The Timeline I Use for Party Day</h2>
<p>Balloons go up the day before if they're latex and the room is cool; they start losing shine after about twelve hours in a warm house. Fabric backdrops and signs can go up the night before.</p>
<p>Desserts, flowers and anything with frosting come out in the last ninety minutes. Put a printed list of those items on the fridge so whoever helps you knows the order.</p>
<p>If you only have time for three things, make them the backdrop, one full table and a welcome sign. Guests remember those, and nobody counts the napkin rings.</p>
`;

module.exports = { body };
