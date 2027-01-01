// Body content for "24 Graduation Welcome Sign Ideas That Greet Guests in Style". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-welcome-sign-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-welcome-sign-ideas-products";

const PHOTOS = {
 "gws-01": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/591308626123563341/",
  "label": "Choose a Cap Pattern Sign Beside Pampas Grass",
  "alt": "Cream welcome sign with a graduation cap pattern beside pampas grass and a rose on a gold easel"
 },
 "hero": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/591308626123563341/",
  "label": "Choose a Cap Pattern Sign Beside Pampas Grass",
  "alt": "Cream welcome sign with a graduation cap pattern beside pampas grass and a rose on a gold easel"
 },
 "gws-02": {
  "w": 1670,
  "h": 2304,
  "pin": "https://www.pinterest.com/pin/834151162282991918/",
  "label": "Print the Graduate's Photo on an Arch Sign",
  "alt": "White arch sign with a graduate photo and the name and school with greenery behind"
 },
 "gws-03": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/3940718420068864/",
  "label": "Paint a Wildflower Border",
  "alt": "White sign with a script welcome and a watercolor wildflower border on a wooden easel"
 },
 "gws-04": {
  "w": 644,
  "h": 644,
  "pin": "https://www.pinterest.com/pin/37436240649887002/",
  "label": "Try a Clear Acrylic Sign with a Cap",
  "alt": "Clear acrylic sign with a black grad cap and script welcome on an easel with white balloons behind"
 },
 "gws-05": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/32228953579125168/",
  "label": "Tie a Black Bow Beside a Balloon Column",
  "alt": "White sign with a watercolor black bow and She Did It text next to a white balloon column with black bows"
 },
 "gws-06": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/231161393373126523/",
  "label": "Sparkle with a Red Glitter Sign",
  "alt": "Red glitter sign with white script They Did It and a white cap on an easel"
 },
 "gws-07": {
  "w": 2000,
  "h": 2000,
  "pin": "https://www.pinterest.com/pin/4593953219505619776/",
  "label": "Display a Photo Collage on an A-Frame",
  "alt": "White A-frame sign with a photo collage of graduate pictures and a welcome message"
 },
 "gws-08": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/50384089575949215/",
  "label": "Set a Navy Cap Pattern Beside a Plant",
  "alt": "White sign with navy caps and navy lettering Welcome to a Graduation Party beside a plant"
 },
 "gws-09": {
  "w": 570,
  "h": 855,
  "pin": "https://www.pinterest.com/pin/68746321743/",
  "label": "Drape Eucalyptus and Cheesecloth over an Easel",
  "alt": "White landscape sign with a script name and cap, with eucalyptus and cheesecloth draped over an easel"
 },
 "gws-10": {
  "w": 735,
  "h": 1103,
  "pin": "https://www.pinterest.com/pin/1337074888928118/",
  "label": "Frame a Sign with a Gold Easel and Greenery",
  "alt": "Gold easel with a white sign and a garland of green leaves and blush flowers across the top"
 },
 "gws-11": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4610841675528194368/",
  "label": "Write in Gold on a Black Chalkboard Style Sign",
  "alt": "Black sign with a gold floral outline reading Graduation Celebration on an easel in a backyard"
 },
 "gws-12": {
  "w": 2214,
  "h": 2951,
  "pin": "https://www.pinterest.com/pin/6262886978119129/",
  "label": "Hang a Leaf Garland Around a Wood Sign",
  "alt": "Wooden welcome sign with white script and a leaf garland frame at an entrance"
 },
 "gws-13": {
  "w": 2436,
  "h": 3719,
  "pin": "https://www.pinterest.com/pin/844493669641112/",
  "label": "Mount a Mirrored Acrylic Sign with Flowers",
  "alt": "Mirror-style acrylic sign with white script and a floral spray at the top in a silver frame"
 },
 "gws-14": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4603382603146856768/",
  "label": "Choose a Pastel Wooden Sign on the Lawn",
  "alt": "Light wood sign with white graduation lettering and flowers on a lawn with pampas grass"
 },
 "gws-15": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4594445805680397888/",
  "label": "Use a Rustic Welcome Graduates Sign with Tassels",
  "alt": "Rustic wood sign with Welcome Graduates in white and jute tassels and a black bow on a garden path"
 },
 "gws-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/80924124550268210/",
  "label": "Hang a Greenery Garland on a Navy Arch Sign",
  "alt": "Navy arch sign with gold script and a garland of white roses and eucalyptus beside a basket of programs"
 },
 "gws-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4151824653249611/",
  "label": "Top a Blush Floral Arch Sign with a Cap",
  "alt": "White arch sign with gold name lettering and a blush rose arrangement and a grad cap on an easel"
 },
 "gws-18": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/985231164392957/",
  "label": "Decorate a Linen-Look Sign with Eucalyptus",
  "alt": "Cream fabric-look sign with a script Graduation Party and eucalyptus and flowers at the corners"
 },
 "gws-19": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/12033124000581368/",
  "label": "Add a Gold Name to Pink Acrylic",
  "alt": "Pink acrylic sign with a gold mirrored name and flowers and pink balloons beside it"
 },
 "gws-20": {
  "w": 682,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/68468856830389813/",
  "label": "Stand a White Sign Among Black and Gold Balloons",
  "alt": "White welcome sign on an easel with black, gold, and white balloons at the base"
 },
 "gws-21": {
  "w": 3648,
  "h": 5472,
  "pin": "https://www.pinterest.com/pin/594123375890383232/",
  "label": "Pair a Burgundy Sign with Navy Balloons",
  "alt": "Burgundy wavy sign with white text beside a column of navy, red, and white balloons with flowers"
 },
 "gws-22": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/588845720085676097/",
  "label": "Hang a White Sign in a Black Metal Frame",
  "alt": "White sign hanging in a black metal frame with a yellow balloon cluster and black balloons below"
 },
 "gws-23": {
  "w": 3000,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/5136987071263476/",
  "label": "Print a Newspaper-Style Sign Called The Graduation Times",
  "alt": "Newspaper-style sign called The Graduation Times with photos of the graduate and a Welcome headline on an easel"
 },
 "gws-24": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/633387444576228/",
  "label": "Post a Dinner Sign Beside a Photo Hallway",
  "alt": "Graduation dinner sign on an easel beside number blocks reading 2026 and a hallway of lights and photos"
 }
};

const PRODUCTS = {
 "gws-01": [
  {
   "asin": "B0GXP715CC",
   "title": "Celebration Congrats Grad Welcome Sign for Front Door Porch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09H5JZC97",
   "title": "Dried Pampas Grass Decor, 100 Stems Pampas Grass Contains Bunny Tails Dried Flowers",
   "w": 500,
   "h": 433
  }
 ],
 "gws-02": [
  {
   "asin": "B0HDK228JD",
   "title": "22x34 Custom Foam Board Sign - Wedding Welcome & Trade Show Poster Print",
   "w": 400,
   "h": 500
  },
  {
   "asin": "B0HJW3M9M5",
   "title": "CalmVerve Family Picture Frames Family Photo Hanging Display Wall Decor",
   "w": 500,
   "h": 500
  }
 ],
 "gws-03": [
  {
   "asin": "B0D97ZQB83",
   "title": "20 Bundles Realistic Artificial Flowers Bulk for Outdoors, UV Resistant",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B092ZJLLP8",
   "title": "Rustic Wood Welcome Sign - Farmhouse Porch Decor, Hanging Plaque for Holidays",
   "w": 500,
   "h": 500
  }
 ],
 "gws-04": [
  {
   "asin": "B0GT4JBDVM",
   "title": "Milostelom 57.1\" Gold Easel Stand for Sign,Tall Heavy Duty Display Easel",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GV7S2DRK",
   "title": "YIXAXKAO DIY Graduation Cap Decorations Kit Graduation Cap Topper",
   "w": 500,
   "h": 500
  }
 ],
 "gws-05": [
  {
   "asin": "B0D4YH5B77",
   "title": "FYIMUYI Silky Satin Oversized Long-tail Bow Clip, Large Black Hair Bow for Women Girl",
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
 "gws-06": [
  {
   "asin": "B0FFSYYVHT",
   "title": "Pre-Strung Welcome Home Banner Sign Decorations, Glitter Red Black Paper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GHDT8THD",
   "title": "Blopee Class of 2026 Banner Red Graduation Decorations Prestrung 2026",
   "w": 500,
   "h": 500
  }
 ],
 "gws-07": [
  {
   "asin": "B089SS5LY6",
   "title": "Bikoney Picture Frames Collage Photo Hanging Display with Chalkboard",
   "w": 278,
   "h": 500
  },
  {
   "asin": "B07GPK3CNK",
   "title": "LECLSTAR 50 LED Photo Clips String Lights",
   "w": 407,
   "h": 500
  }
 ],
 "gws-08": [
  {
   "asin": "B0G6Z3MKC9",
   "title": "Navy Blue Graduation Decorations Glitter Congrats Grad Banner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CQ3W4QZ9",
   "title": "Navy Blue Congrats Grad Banner with Graduation Cap Sign",
   "w": 500,
   "h": 500
  }
 ],
 "gws-09": [
  {
   "asin": "B07MB3BTMG",
   "title": "DearHouse 5.5ft Seeded Eucalyptus Garland",
   "w": 500,
   "h": 446
  },
  {
   "asin": "B0GG5VNQ9B",
   "title": "8 Pack Brown Cheesecloth Table Runner 17x108 inch Boho Gauze Cheese",
   "w": 500,
   "h": 500
  }
 ],
 "gws-10": [
  {
   "asin": "B0F9LGTCZ9",
   "title": "dakewang 18'' Adjustable Tabletop Easel Stand, Gold Easel for Display",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BYVSTNKT",
   "title": "Sggvecsy Artificial Eucalyptus Garland 8 Pack Fake Eucalyptus",
   "w": 500,
   "h": 500
  }
 ],
 "gws-11": [
  {
   "asin": "B0G1SG24X3",
   "title": "1 Pack Framed Tabletop Chalkboard Sign 7 x 10 in Rustic Frame, Arch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07P8TXWYH",
   "title": "Amazon Basics Easel Display Stand, Instant Floor Poster, Lightweight",
   "w": 500,
   "h": 500
  }
 ],
 "gws-12": [
  {
   "asin": "B0H26VD4SF",
   "title": "Congrats Grad Wooden Sign, Graduation Backdrop Decoration, 17x13 inches",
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
 "gws-13": [
  {
   "asin": "B0GWDDQZF9",
   "title": "JarThenaAMCS 10 Sheets Wedding Mirror Decal Sign, Vintage Script",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GVDYYBKT",
   "title": "Ns Jymb Gold Easel Stand for Welcome Sign",
   "w": 500,
   "h": 500
  }
 ],
 "gws-14": [
  {
   "asin": "B0B55TPQXF",
   "title": "Perfnique Interchangeable Welcome sign for front porch standing",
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
 "gws-15": [
  {
   "asin": "B0GSZT374M",
   "title": "HAQCO Rustic Graduation Welcome Sign, Boho Floral Poster, Elegant Party Decoration",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C1NSGSTV",
   "title": "Graduation Decorations Class of 2027 Pre-Strung Congrats Grad Banner",
   "w": 500,
   "h": 237
  }
 ],
 "gws-16": [
  {
   "asin": "B0CZNT5NQ1",
   "title": "Udoula Artificial Navy Blue Wedding Arch Flower Floral Swags Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07PHFVRM2",
   "title": "DearHouse Faux Eucalyptus Garland Plant",
   "w": 500,
   "h": 500
  }
 ],
 "gws-17": [
  {
   "asin": "B0F8BHYBB6",
   "title": "Ling's moment Wedding Artificial Flowers Swag, Growing Blush",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B075PQBKPY",
   "title": "Duovlo 7 Branch 21 Mini Rose Heads Artificial Flowers Bouquet Wedding",
   "w": 500,
   "h": 445
  }
 ],
 "gws-18": [
  {
   "asin": "B0GL2QNRNN",
   "title": "Welcome Banner Decorations, Hanging Banner Wall Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B094MY5HH4",
   "title": "DearHouse 6 Pack Faux Eucalyptus Garland Plant",
   "w": 500,
   "h": 500
  }
 ],
 "gws-19": [
  {
   "asin": "B0CS6M13LC",
   "title": "Welcome Door Sign, Flower Decor Wooden Sign Round Decorative Wall Plaque",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F174KN27",
   "title": "6 Inch Letter Stickers, Vinyl Self Adhesive Symbol Sticker,14 Sheets Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gws-20": [
  {
   "asin": "B0GTFDPMLN",
   "title": "Personalized Graduation Party Welcome Sign with Photo",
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
 "gws-21": [
  {
   "asin": "B0H14RCKNF",
   "title": "Easel Stand for Sign, 63 Inch Portable, Black Metal",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09SCY661Y",
   "title": "Navy Blue Balloons Arch Garland Kit 119pcs Chrome Gold Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gws-22": [
  {
   "asin": "B071WDG8WV",
   "title": "Americanflat 24x36 Poster Frame - Engineered Wood - Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G24T2F3W",
   "title": "155pcs Black and White Balloon Arch Kit with Black and White Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gws-23": [
  {
   "asin": "B0H26VD4SF",
   "title": "Congrats Grad Wooden Sign, 17x13 inches",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08V53GP19",
   "title": "Black We are So Proud of You Banner for 2026 Graduation Party Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "gws-24": [
  {
   "asin": "B0BGMN6BGG",
   "title": "Better Office Products Framed Tabletop Chalkboard Sign, 9.5\" x 14\", Rustic Wood Frame",
   "w": 389,
   "h": 500
  },
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Choose a Cap Pattern Sign Beside Pampas Grass",
  "paras": [
   "<p>A patterned sign feels designed without being loud, which suits a calm party.</p>",
   "<p>A cream welcome sign with a graduation cap pattern stands beside pampas grass and a rose on a gold easel.</p>",
   "<p>Choose a sign about 24 by 36 inches and keep the pampas in a tall vase on the left. The gold easel gives it polish.</p>"
  ],
  "key": "gws-01"
 },
 {
  "n": 2,
  "title": "Print the Graduate's Photo on an Arch Sign",
  "paras": [
   "<p><strong>Guests love seeing a photo of the graduate, and it makes the sign a keepsake.</strong></p>",
   "<p>A white arch sign shows a graduate photo with the name and school, with greenery behind.</p>",
   "<p>Choose a photo where the face is large and well lit. Print it on a rigid board so it doesn't bend.</p>"
  ],
  "key": "gws-02"
 },
 {
  "n": 3,
  "title": "Paint a Wildflower Border",
  "paras": [
   "<p>A watercolor border is a soft way to welcome people, and it suits a spring party.</p>",
   "<p>A white sign has a script welcome and a watercolor wildflower border on a wooden easel.</p>",
   "<p>Use a wooden easel at least 5 feet tall, and keep the script large enough to read from the door.</p>"
  ],
  "key": "gws-03"
 },
 {
  "n": 4,
  "title": "Try a Clear Acrylic Sign with a Cap",
  "paras": [
   "<p>Acrylic looks modern and it lets the background show through.</p>",
   "<p>A clear acrylic sign has a black cap and a script welcome on an easel with white balloons behind. Place the sign in front of something light, because clear acrylic can vanish against a dark background. Use white lettering for contrast. Check it from the driveway before the party starts.</p>"
  ],
  "key": "gws-04"
 },
 {
  "n": 5,
  "title": "Tie a Black Bow Beside a Balloon Column",
  "paras": [
   "<p>A bow adds a soft touch to a sign and ties in with balloons.</p>",
   "<p>A white sign has a watercolor black bow and She Did It text next to a white balloon column with black bows. Tie the bows on the balloon column in the same style as the sign's bow. Keep both at the same height.</p>"
  ],
  "key": "gws-05"
 },
 {
  "n": 6,
  "title": "Sparkle with a Red Glitter Sign",
  "paras": [
   "<p><strong>A glitter sign stands out in daylight and at night, and it suits school colors of red and white.</strong></p>",
   "<p>A red glitter sign has white script They Did It and a white cap on an easel.</p>",
   "<p>Buy glitter vinyl or glue glitter on a board. Tilt the sign slightly away from direct sun to reduce glare.</p>"
  ],
  "key": "gws-06"
 },
 {
  "n": 7,
  "title": "Display a Photo Collage on an A-Frame",
  "paras": [
   "<p>An A-frame stands without an easel and gives you two sides to decorate.</p>",
   "<p>A white A-frame sign shows a photo collage of graduate pictures and a welcome message.</p>",
   "<p>Print 15 to 20 photos, and arrange them in a grid around the message. Use double-sided tape to hold them. Write the welcome message at the top in bold so it reads first, and use the photos as a border that guests can browse while they wait.</p>"
  ],
  "key": "gws-07"
 },
 {
  "n": 8,
  "title": "Set a Navy Cap Pattern Beside a Plant",
  "paras": [
   "<p>A navy sign reads well against a green plant, and it's classic.</p>",
   "<p>A white sign has navy caps and navy lettering reading Welcome to a Graduation Party beside a plant.</p>",
   "<p>Keep the plant at least as tall as the sign, and choose one with large leaves. Place the sign on the left.</p>"
  ],
  "key": "gws-08"
 },
 {
  "n": 9,
  "title": "Drape Eucalyptus and Cheesecloth over an Easel",
  "paras": [
   "<p>Draped fabric and greenery make a sign look like it belongs in the garden.</p>",
   "<p>A white landscape sign has a script name and cap with eucalyptus and cheesecloth draped over an easel.</p>",
   "<p>Use fresh eucalyptus for scent, and drape the cheesecloth loosely. Tape the fabric to the back of the easel. Tie the drape with a loose knot so wind doesn't pull it off.</p>"
  ],
  "key": "gws-09"
 },
 {
  "n": 10,
  "title": "Frame a Sign with a Gold Easel and Greenery",
  "paras": [
   "<p>Adding a garland to an easel is the fastest way to make it look special. A gold easel holds a white sign with a garland of green leaves and blush flowers across the top.</p>",
   "<p><strong>Quick tip:</strong> Use faux leaves and attach them with wire. The garland should cover about a third of the sign's top edge.</p>"
  ],
  "key": "gws-10"
 },
 {
  "n": 11,
  "title": "Write in Gold on a Black Chalkboard Style Sign",
  "paras": [
   "<p>Black with gold looks formal, and it reads well outside.</p>",
   "<p>A black sign with a gold floral outline reads Graduation Celebration on an easel in a backyard.</p>",
   "<p>Use a gold paint pen on a black board. Choose block letters for the main words. Draw a pencil outline first, then fill it in with the pen in one pass, because gold ink streaks if you go over it twice. Seal the board with a matte spray if there's a chance of rain.</p>"
  ],
  "key": "gws-11"
 },
 {
  "n": 12,
  "title": "Hang a Leaf Garland Around a Wood Sign",
  "paras": [
   "<p><strong>Wood and leaves feel natural, and they suit a garden party.</strong></p>",
   "<p>A wooden welcome sign with white script has a leaf garland frame at an entrance.</p>",
   "<p>Hang the sign at eye level on a fence or wall. Use a garland long enough to surround it. Choose a faux garland if the sign will hang in the sun all day, and fasten it with floral wire so it stays in the same shape for the whole party.</p>"
  ],
  "key": "gws-12"
 },
 {
  "n": 13,
  "title": "Mount a Mirrored Acrylic Sign with Flowers",
  "paras": [
   "<p>A mirrored sign reflects the party, and it gives a room more light.</p>",
   "<p>A mirror-style acrylic sign has white script and a floral spray at the top in a silver frame.</p>",
   "<p>Place it where it won't reflect the sun into guests' eyes. Fix the flowers with wire. Angle it slightly so it reflects the party and not the driveway, and wipe the surface just before guests arrive because fingerprints show on mirrored panels.</p>"
  ],
  "key": "gws-13"
 },
 {
  "n": 14,
  "title": "Choose a Pastel Wooden Sign on the Lawn",
  "paras": [
   "<p>A light wood sign suits a backyard and it doesn't fight with the greenery.</p>",
   "<p>A light wood sign shows white graduation lettering and flowers on a lawn with pampas grass. Place the sign on the grass, and fix it with stakes. Tuck flowers around the base. Anchor it with stakes at the back so wind can't flip it into the flower bed, and keep the pampas sprayed with hairspray so the plumes don't shed all over the lawn.</p>"
  ],
  "key": "gws-14"
 },
 {
  "n": 15,
  "title": "Use a Rustic Welcome Graduates Sign with Tassels",
  "paras": [
   "<p>Jute tassels bring the school tradition to a rustic piece.</p>",
   "<p>A rustic wood sign says Welcome Graduates in white with jute tassels and a black bow on a garden path. Hang the sign from a post or a tree. Tie tassels at the corners and a bow in the center. A garden path is a good spot for it, as guests will slow down to read the words, and a small lantern beside it makes the sign easy to find if the party runs into the evening.</p>"
  ],
  "key": "gws-15"
 },
 {
  "n": 16,
  "title": "Hang a Greenery Garland on a Navy Arch Sign",
  "paras": [
   "<p><strong>A navy sign with gold script is formal, and it pairs well with white flowers.</strong></p>",
   "<p>A navy arch sign has gold script and a garland of white roses and eucalyptus beside a basket of programs.</p>",
   "<p>Set a basket of programs on a table beside the sign. Use faux roses if it's outdoors.</p>"
  ],
  "key": "gws-16"
 },
 {
  "n": 17,
  "title": "Top a Blush Floral Arch Sign with a Cap",
  "paras": [
   "<p>A floral arch gives a sign a romantic feeling.</p>",
   "<p>A white arch sign has gold name lettering and a blush rose arrangement and a cap on an easel.</p>",
   "<p>Place the flowers at the top and angle them to the left. Tuck the cap into the flowers. Make sure the arrangement is light enough not to tip the easel, and tie the cap on with a thin ribbon so it doesn't slip when somebody bumps the stand.</p>"
  ],
  "key": "gws-17"
 },
 {
  "n": 18,
  "title": "Decorate a Linen-Look Sign with Eucalyptus",
  "paras": [
   "<p>A fabric-look sign has a soft finish and photographs without glare.</p>",
   "<p>A cream fabric-look sign says Graduation Party in script with eucalyptus and flowers at the corners.</p>",
   "<p>Use a fabric-look board rather than glossy, and add eucalyptus at two corners. Keep the text in the center. Let the eucalyptus hang over the corners instead of pinning it flat, because that gives it the relaxed look of something picked from the garden that morning.</p>"
  ],
  "key": "gws-18"
 },
 {
  "n": 19,
  "title": "Add a Gold Name to Pink Acrylic",
  "paras": [
   "<p>Pink acrylic is cheerful, and a gold name makes it look custom.</p>",
   "<p>A pink acrylic sign has a gold mirrored name with flowers and pink balloons beside it.</p>",
   "<p>Order the name in mirrored vinyl. Place balloons and flowers at the base to frame it. Acrylic scratches easily, so keep a soft cloth on hand and carry the sign flat, not by the edges, when you set it up and take it down after the party.</p>"
  ],
  "key": "gws-19"
 },
 {
  "n": 20,
  "title": "Stand a White Sign Among Black and Gold Balloons",
  "paras": [
   "<p>A plain white sign works when balloons do the decorating. A white welcome sign stands on an easel with black, gold and white balloons at its base.</p>",
   "<p><strong>Quick tip:</strong> Use a mix of balloon sizes, with the largest behind the sign. Tie the balloons together at the base. Tape the balloon cluster to the easel legs so it doesn't drift, and keep white balloons closest to the sign so the text stays readable against the gold and black.</p>"
  ],
  "key": "gws-20"
 },
 {
  "n": 21,
  "title": "Pair a Burgundy Sign with Navy Balloons",
  "paras": [
   "<p>A burgundy wavy sign gives a party some personality.</p>",
   "<p>A burgundy wavy sign with white text stands beside a column of navy, red and white balloons with flowers.</p>",
   "<p>Keep the white text large and balance the sign with a column of balloons. Add flowers at the base. Burgundy sits well against navy, but keep the flowers in a neutral cream or white so the three colors don't fight, and anchor the balloon column with a weighted base.</p>"
  ],
  "key": "gws-21"
 },
 {
  "n": 22,
  "title": "Hang a White Sign in a Black Metal Frame",
  "paras": [
   "<p><strong>A black metal frame gives a sign a modern edge.</strong></p>",
   "<p>A white sign hangs in a black metal frame with a yellow balloon cluster and black balloons below.</p>",
   "<p>Use a frame at least 24 by 36 inches. Tie the balloons at the base for a burst of color. Set the frame on a sturdy easel and add a small weight to the legs so the sign doesn't swing, and double check that the balloon cluster doesn't cover the lower text.</p>"
  ],
  "key": "gws-22"
 },
 {
  "n": 23,
  "title": "Print a Newspaper-Style Sign Called The Graduation Times",
  "paras": [
   "<p>A newspaper sign is a playful way to show the graduate's story.</p>",
   "<p>A newspaper-style sign called The Graduation Times has photos of the graduate and a Welcome headline on an easel.</p>",
   "<p>Fill it with photos and short captions, and print it at 24 by 36 inches. Use a serif font for the look.</p>"
  ],
  "key": "gws-23"
 },
 {
  "n": 24,
  "title": "Post a Dinner Sign Beside a Photo Hallway",
  "paras": [
   "<p>If the party has a dinner, a sign tells guests where to go next.</p>",
   "<p>A graduation dinner sign stands on an easel beside number blocks reading 2026 and a hallway of lights and photos. Use number blocks and lights to guide guests. Place the sign where the hallway begins. A strand of fairy lights along the hallway guides people to the food, so leave the lights on a timer and put a second sign at the turn if the route has more than one corner.</p>"
  ],
  "key": "gws-24"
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
<p>A welcome sign is the first thing guests read and the last piece most hosts plan. It should tell people they're in the right place, and it should be readable from a car window or the end of a driveway.</p>
<p>The twenty-four designs below cover acrylic, wood, chalk, fabric and photo signs. I've added the size, lettering and placement details that decide whether a sign works.</p>
${photo("hero")}

<h2>Size, Lettering and Placement That Actually Read</h2>
<p>A 24 by 36 inch sign is the usual size for an easel, big enough to read from about 15 feet. If guests arrive by car, go to 30 by 40 or bigger. Letters should be at least two inches tall for every ten feet of viewing distance.</p>
<p>Script fonts look elegant but shrink in legibility. Use script for the name and a simple sans for the words guests need to read quickly, like Welcome or Graduation Party.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Putting the Sign Where It Works</h2>
<p>Set the sign at the entrance, slightly to one side of the door so it doesn't block traffic. Tilt the easel back a few degrees and put a small weight on the legs, because wind will find a sign.</p>
<p>If guests are parking on the street, add a second, smaller sign with an arrow at the corner. It's the cheapest way to keep people from wandering to the neighbor's.</p>
<p>Keep the sign's color close to the party's palette, and let it be the one big word on the front of the house. The rest of your decorations can be quiet.</p>
`;

module.exports = { body };
