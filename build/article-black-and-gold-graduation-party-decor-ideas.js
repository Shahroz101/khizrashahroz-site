// Body content for "34 Black and Gold Graduation Party Decor Ideas That Look Polished". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "black-and-gold-graduation-party-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "black-and-gold-graduation-party-decor-ideas-products";

const PHOTOS = {
 "gbg-01": {
  "w": 736,
  "h": 589,
  "pin": "https://www.pinterest.com/pin/541698661457852978/",
  "label": "Build a Black Arch Around a Welcome Sign",
  "alt": "Black and cream balloon arch around a black backdrop with a welcome sign on an easel and a dessert table"
 },
 "hero": {
  "w": 736,
  "h": 589,
  "pin": "https://www.pinterest.com/pin/541698661457852978/",
  "label": "Build a Black Arch Around a Welcome Sign",
  "alt": "Black and cream balloon arch around a black backdrop with a welcome sign on an easel and a dessert table"
 },
 "gbg-02": {
  "w": 621,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/12173861490346865/",
  "label": "Hang a Silver Curtain Behind a Black and Gold Arch",
  "alt": "Black and gold balloon arch around a curtain of silver strands on a wall"
 },
 "gbg-03": {
  "w": 1638,
  "h": 1638,
  "pin": "https://www.pinterest.com/pin/34410384649375873/",
  "label": "Fill a Hall with a Congrats Grad Arch",
  "alt": "Black arched backdrop with gold script and a black and gold balloon cluster in a gym"
 },
 "gbg-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/706080047873058070/",
  "label": "Personalize a White Arch with a Name and Year",
  "alt": "White arched sign with a name and Class of 2026 and a cream, black, and pearl balloon garland with ribbon bows"
 },
 "gbg-05": {
  "w": 1200,
  "h": 2132,
  "pin": "https://www.pinterest.com/pin/11118330334320111/",
  "label": "Hang a Curtain Backdrop with a Decal",
  "alt": "Sheer curtain wall with fairy lights, black and gold balloon garland, and a Congrats Grad decal"
 },
 "gbg-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/20407004558211107/",
  "label": "Choose a Cream Arch for a Softer Look",
  "alt": "Cream arched sign reading Congratulations Class of 2024 with a gold, black, and ivory balloon garland"
 },
 "gbg-07": {
  "w": 537,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/295830269286331860/",
  "label": "Frame a Black Banner with Balloons",
  "alt": "Black banner reading Congrats Grad with a black, gold, and white balloon frame and guests in caps"
 },
 "gbg-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4590927317399951424/",
  "label": "Hang Gold Stars in a Living Room Arch",
  "alt": "Black, gold, and clear balloon arch with metallic stars hanging on strings in a living room"
 },
 "gbg-09": {
  "w": 2048,
  "h": 1802,
  "pin": "https://www.pinterest.com/pin/1119637157393449427/",
  "label": "Add a Neon Class of Sign",
  "alt": "Neon white Class of 2026 sign on a round frame with a black and gold balloon garland"
 },
 "gbg-10": {
  "w": 1152,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/259731103506751938/",
  "label": "Set a Dessert Table Against a Black Backdrop",
  "alt": "Black backdrop with fairy lights and a balloon garland above a table with black cylinders and gold decor"
 },
 "gbg-11": {
  "w": 1000,
  "h": 1425,
  "pin": "https://www.pinterest.com/pin/847873067397876694/",
  "label": "Clip Photos on a Clothesline Against White Drapes",
  "alt": "White draped wall with black, white, and gold balloons, a photo clothesline, and a cupcake stand"
 },
 "gbg-12": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/930978554231017913/",
  "label": "Spell Congrats Grad in Black Foil Letters",
  "alt": "Black foil letter balloons reading Congrats Grad above a white table with dessert cups and flowers"
 },
 "gbg-13": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4604297426064258368/",
  "label": "Set Up an Advice and Well Wishes Box",
  "alt": "Black sign reading Words for the Next Chapter beside a glass box for advice cards, gold pens, and cream roses"
 },
 "gbg-14": {
  "w": 1750,
  "h": 1750,
  "pin": "https://www.pinterest.com/pin/14425661318096644/",
  "label": "Put a Welcome Easel Beside Black and Gold Balloons",
  "alt": "Black welcome sign with gold sparkle on an easel next to black and gold balloons"
 },
 "gbg-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/57913545203947466/",
  "label": "Try a Gold Drip Border Sign",
  "alt": "Black easel sign with a gold drip border and a gold grad cap reading Welcome to Graduation Party"
 },
 "gbg-16": {
  "w": 736,
  "h": 1017,
  "pin": "https://www.pinterest.com/pin/575897871124618349/",
  "label": "Set a Proud of You Banner Over a Tablescape",
  "alt": "Black Proud of You banner above a table set with gold chargers, black napkins, candles, and gifts"
 },
 "gbg-17": {
  "w": 400,
  "h": 400,
  "pin": "https://www.pinterest.com/pin/522206519316802900/",
  "label": "Light GRAD Letters in a Living Room Corner",
  "alt": "Large lit GRAD letters on a wall in a living room with a sofa and a sign reading The Adventure Begins"
 },
 "gbg-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/187321665747292309/",
  "label": "Dress a Patio Pergola with Curtains and a Neon Sign",
  "alt": "Patio pergola with white curtains, string lights, a neon Congrats Grad sign, and a black table with a gold runner"
 },
 "gbg-19": {
  "w": 1280,
  "h": 1707,
  "pin": "https://www.pinterest.com/pin/383087512078337570/",
  "label": "Light Jars with Fairy Lights and Ribbons",
  "alt": "Glass jars filled with fairy lights and tied with black ribbons and grad cap tags on a table runner"
 },
 "gbg-20": {
  "w": 1200,
  "h": 1803,
  "pin": "https://www.pinterest.com/pin/508695720434021311/",
  "label": "Top a Photo Jar with a Cap",
  "alt": "Large glass jar with a grad cap on top, fairy lights, and clipped photos on a black and gold table"
 },
 "gbg-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/397864948354021797/",
  "label": "Put Photo Picks in a Black Vase",
  "alt": "Black vase with gold ribbons and black-and-white graduate photos on sticks as a centerpiece"
 },
 "gbg-22": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/412572015893366780/",
  "label": "Set Balloon Bouquets Down a Long Table",
  "alt": "Long outdoor table with black table runner, gold chargers, and balloon bouquet centerpieces and a Class of 2026 sign"
 },
 "gbg-23": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/291819250877726002/",
  "label": "Use a Starburst Centerpiece Pick",
  "alt": "Vase with gold confetti and a black and gold centerpiece pick with Class of 2026 on a black table"
 },
 "gbg-24": {
  "w": 400,
  "h": 400,
  "pin": "https://www.pinterest.com/pin/4601060457648808512/",
  "label": "Use a Congrats Grad Table Runner",
  "alt": "Black table runner with gold Congrats Grad and a grad cap on a cream table with gold chairs"
 },
 "gbg-25": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/243757398581770310/",
  "label": "Hang a Tassel Garland Over Candy Jars",
  "alt": "Black, gold, and white tassel garland over a table with candy jars, grad cap decor, and baby's breath"
 },
 "gbg-26": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4604297398146970944/",
  "label": "Stage a Dessert Table on Gold Stands",
  "alt": "Dessert table with a black cake, cupcakes on gold stands, a framed certificate, and a Dream Believe Achieve sign"
 },
 "gbg-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/683210206011050996/",
  "label": "Crown a Cupcake Tower with a Cap Topper",
  "alt": "Tiered cupcake tower in black and gold frosting with a 2025 grad cap topper"
 },
 "gbg-28": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/320248223526169811/",
  "label": "Fan Out Paper Fans Above the Treats",
  "alt": "Black, white, and gold paper fans on a wall above a dessert table with cupcakes"
 },
 "gbg-29": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/242842604903872806/",
  "label": "Label Gold Kisses with Thank-You Stickers",
  "alt": "Gold foil chocolate kisses with black round Thank You labels with a grad cap and a name"
 },
 "gbg-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/541698661457852978/",
  "label": "Make a Grazing Board with Grad Toppers",
  "alt": "Board with cupcakes, strawberries, cookies, cheese, and chocolate boxes with grad cap picks"
 },
 "gbg-31": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4602538191946630464/",
  "label": "Set Up a Favors Table",
  "alt": "Dark table with a sign, gold favors, candles, and succulents for guests to take"
 },
 "gbg-32": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4610419456703447872/",
  "label": "Hang Caps and Stars from the Ceiling",
  "alt": "Black grad caps and gold stars hanging from a white ceiling above a dessert table"
 },
 "gbg-33": {
  "w": 735,
  "h": 905,
  "pin": "https://www.pinterest.com/pin/4592756959348995392/",
  "label": "Toss Cap-Shaped Confetti",
  "alt": "Close view of black and gold confetti shaped like graduation caps"
 },
 "gbg-34": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/56154326599487697/",
  "label": "Wrap White Roses in Black Paper",
  "alt": "Bouquet of white roses wrapped in black paper with gold lettering and a black and gold ribbon"
 }
};

const PRODUCTS = {
 "gbg-01": [
  {
   "asin": "B0DKXD1R1K",
   "title": "Custom Graduation Party Signs, Black And Gold Graduation Welcome Sign",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GSW3LRT6",
   "title": "Black Gold Graduation Welcome Sign Poster",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-02": [
  {
   "asin": "B0FDFPZCHX",
   "title": "3 Pack Foil Curtain Backdrop 3.3x6.6 ft Tinsel Fringe Curtains",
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
 "gbg-03": [
  {
   "asin": "B0GT9YQ9VG",
   "title": "Graduation Decorations ，6.6 Ft Graduation Backdrop Kit，Graduation",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G2RTB747",
   "title": "Graduation Backdrop Banner - 72 x 44 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-04": [
  {
   "asin": "B0HG5J6R7V",
   "title": "Custom Arch Backdrop Cover by BCB, Personalized Photo Arch Cover 7.2x3.9ft",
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
 "gbg-05": [
  {
   "asin": "B0GY6X6PYC",
   "title": "Capiont She Did It Decal,Black Bow Graduation Party Decor Stickers",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DK2VCQRN",
   "title": "Xiomot Tulle Backdrop Curtain with Lights 10x8FT Champagne Sheer Curtains",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-06": [
  {
   "asin": "B0C81811FJ",
   "title": "Black White Gold Balloon Garland Double Stuffed",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FQCB5FFZ",
   "title": "Black Gold White Sand Clear Balloons Arch Kit, Latex, New Year Party Decor.",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-07": [
  {
   "asin": "B0G5YS6JHP",
   "title": "Graduation Backdrop 6x4ft with Ribbon",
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
 "gbg-08": [
  {
   "asin": "B0CJQ9JNZ7",
   "title": "Black and Gold Balloon Arch Kit with Black Gold Confetti Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B2ZTBRSQ",
   "title": "RUBFAC Black and Gold Balloon Arch Garland Kit, 130 Pcs, 4 Sizes",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-09": [
  {
   "asin": "B0CXJ76D9N",
   "title": "Congrats Grad You Did It Neon Sign Class of 2026 Graduation Party Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYWHD2WW",
   "title": "Ajoyferris Congrats Grad Neon Sign with Graduation Cap",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-10": [
  {
   "asin": "B0DSZQF18Q",
   "title": "Artoid Mode Black Gold Gauze Table Runner 120 Inch 10FT",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DR8S214V",
   "title": "24 Pcs Class of 2026 Congrats Grad Table Centerpieces",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-11": [
  {
   "asin": "B09P2NYZ4P",
   "title": "10ft x 10ft White Chiffon Backdrop Curtains",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FPX36N53",
   "title": "100 Pcs Wooden Clothespins for Photo Hanging Display, Mini Clothes Pins with String",
   "w": 500,
   "h": 490
  }
 ],
 "gbg-12": [
  {
   "asin": "B0CYZXVWX9",
   "title": "KALOR 16 Inch Black Congrats Grad Banner Balloons, Black Congrats Grad Letters Sign",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F8QBHBYR",
   "title": "BEISHIDA 116 PCS A-Z DIY Letter Custom Banner Kit Birthday Party Decor",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-13": [
  {
   "asin": "B0G25GSM2J",
   "title": "ZYLORI Graduation Advice Cards 2026 with Decorative Wood Box - 60",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07TBHQLKR",
   "title": "50 Graduation Party Advice Wishes Cards for Graduate Class of 2025 College, High School",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-14": [
  {
   "asin": "B0DR8SLRQ5",
   "title": "DJAR 63\" Wooden Easel Stand for Sign, Adjustable Height, Natural",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H6RJQS1T",
   "title": "Black and Gold Balloon Arch Kit,129 Pcs Black Gold Birthday Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-15": [
  {
   "asin": "B07KBDDKCZ",
   "title": "Fun Express Gold Welcome Table Décor Sign, 1 Piece",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GT57WGQT",
   "title": "Custom Graduation Party Welcome Sign with Photo",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-16": [
  {
   "asin": "B0GJCYDPF7",
   "title": "2026 Graduation Decorations 2027 Door Porch Banner, Graduation Party Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYL6LCDG",
   "title": "WDF Partyware 350Piece Gold Dinnerware Set for 50 Guests -Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-17": [
  {
   "asin": "B0HG15M4ZW",
   "title": "Graduation Decorations 2027 - Grad 2027 LED Lights Graduation Party Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GG98L5JK",
   "title": "Large Floor Pillow for Adults, 22x22\" Memory Foam Floor Cushion with Corduroy Cover",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-18": [
  {
   "asin": "B0FC1W6BP3",
   "title": "Congrats Grad Mortarboard Neon Sign 14.5x8.6in LED Graduation Party Light",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08Y88W77Q",
   "title": "BONZER White Outdoor Sheer Curtains for Patio Waterproof 2 Panels",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-19": [
  {
   "asin": "B07QC3HYY5",
   "title": "LEDIKON 24 Pack Fairy Lights Battery Operated - 3.3ft 20 LED Warm White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BW8Q6KH2",
   "title": "Ribbli Black Satin Ribbon Double Faced Satin 1/2 inch x Continuous 50",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-20": [
  {
   "asin": "B016V20I7U",
   "title": "Royal Imports Glass Cylinder Flower Vase 4\" Wide x 4\" Tall, Clear",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-21": [
  {
   "asin": "B0FN845SBY",
   "title": "Hotop 30 Pcs Flower Card Holder Picks Metal Wire Picture Holders, Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYJHVH4C",
   "title": "FYSUIMU 200 Pcs Graduation Cocktail Picks Black Grad Hat and Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-22": [
  {
   "asin": "B0BLXWZ5K4",
   "title": "JOYYPOP 4 Sets Balloon Stand Kit For Table, Balloon Sticks with Bases",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FCXJBKXG",
   "title": "6pcs Balloon Stands Kit Table Centerpiece Table Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-23": [
  {
   "asin": "B010TNV74U",
   "title": "Super Z Outlet Diamond Table Confetti, Vase Filler, Party Decorations for Weddings",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C3D9F3N7",
   "title": "AiFanS 8700 PCS Iridescent Diamond Table Confetti,Vase Fillers",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-24": [
  {
   "asin": "B0GJSFZRKG",
   "title": "Class of 2026 Graduation Table Runner - Congrats Grad Decoration",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GR9RB7KL",
   "title": "6 Pcs Plastic Graduation Table Runners, Black and Gold",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-25": [
  {
   "asin": "B0BJPCWDK9",
   "title": "Navy-Blue White-Yellow Party-Decorations Tassel-Garland -15pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01EIJ0P6W",
   "title": "Anchor Hocking Heritage Hill 1 Gallon Glass Jar with Lid, Set of 2",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-26": [
  {
   "asin": "B0GF7X1R4J",
   "title": "Jaevorite 12 Set of Gold Cake Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYJH962Y",
   "title": "Trlyc 2 Pack 6FT Black Spandex Table Cloth 72 x 30 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-27": [
  {
   "asin": "B0C9935V13",
   "title": "ABuff 3 Tiered Gold Cupcake Stand 2 Pack Stainless Steel Gold Tiered",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F195XZ9X",
   "title": "Graduation Hat Cap Cupcake Toppers",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-28": [
  {
   "asin": "B075YFSQVQ",
   "title": "Recosis Black and Gold Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09K7ZJGRF",
   "title": "Party Hanging Paper Fan Set, Paper Flower Balls, Birthday Parties, Wedding Events",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-29": [
  {
   "asin": "B0HTH44441",
   "title": "Almond Kisses Bulk Candy, 2 lb, Individually Wrapped Chocolate in Gold Foil",
   "w": 425,
   "h": 500
  },
  {
   "asin": "B0CZ39P2ZR",
   "title": "500 PCS Thank You Sticker Labels Roll, 1.5 Inch Round Gold Foil",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-30": [
  {
   "asin": "B0FHB3HGFV",
   "title": "Acacia Wood Large Charcuterie Board 36x12 Inch with Cheese Knife Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B092ZM4L17",
   "title": "30 PCS Graduation Cupcake Toppers 2026 Diploma Grad Cap Cake Toppers",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-31": [
  {
   "asin": "B0F54162LM",
   "title": "Acrylic Wedding Sign, Bridal Shower Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYF53TD8",
   "title": "LWBDD 20 Pack Black Thank You Gift Bags with Handles, 5.9x3.15x8.26",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-32": [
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
 "gbg-33": [
  {
   "asin": "B0F4KM66CN",
   "title": "Vofrise 200PC Black Grad Cap Graduation Confetti for Table Glitter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FQ5F85W7",
   "title": "MOWO Gold Black and Silver Confetti Table Decoration, 1.2'', 200pc",
   "w": 500,
   "h": 500
  }
 ],
 "gbg-34": [
  {
   "asin": "B0D3F4NHRV",
   "title": "Duyasurs 20 Sheets Floral Wrapping Paper, Waterproof Bouquet Wrapping, 22.8x22.8IN",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYWTBTMM",
   "title": "Gold Puffy Letter Stickers 1 inch Gold 3D Alphabet Letter Number Stickers",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Build a Black Arch Around a Welcome Sign",
  "paras": [
   "<p>Guests should know where to go the second they walk in, and an arch beside a sign does that.</p>",
   "<p>A black and cream balloon arch frames a black backdrop, with a welcome sign on an easel and the dessert table behind it.</p>",
   "<p>Make the arch about 6 feet wide to fit a standard panel, and place the easel at the left so the sign is read before the dessert table. Anchor everything.</p>"
  ],
  "key": "gbg-01"
 },
 {
  "n": 2,
  "title": "Hang a Silver Curtain Behind a Black and Gold Arch",
  "paras": [
   "<p><strong>Metallic fringe is the quickest way to make a wall look festive.</strong></p>",
   "<p>A curtain of silver strands hangs behind a black and gold balloon arch, catching the light from every direction.</p>",
   "<p>Use a tension rod or ceiling hook, and hang the curtain about 7 feet high. It shows well in photos and you can reuse it.</p>"
  ],
  "key": "gbg-02"
 },
 {
  "n": 3,
  "title": "Fill a Hall with a Congrats Grad Arch",
  "paras": [
   "<p>When the venue is a gym or a hall, you need a backdrop that reads from far away.</p>",
   "<p>A black arched backdrop carries gold script and a black and gold balloon cluster against a plain wall.</p>",
   "<p>Hang a fabric drape behind it to hide the wall, and add two spotlights aimed at the arch. Keep the script large enough to read from fifty feet.</p>"
  ],
  "key": "gbg-03"
 },
 {
  "n": 4,
  "title": "Personalize a White Arch with a Name and Year",
  "paras": [
   "<p>A name on the arch turns the decor into a keepsake.</p>",
   "<p>A white arched sign carries a name and Class of 2026 with a cream, black and pearl balloon garland and ribbon bows. Order the sign at least two weeks ahead and check the spelling twice. Pearl balloons add softness against the black.</p>"
  ],
  "key": "gbg-04"
 },
 {
  "n": 5,
  "title": "Hang a Curtain Backdrop with a Decal",
  "paras": [
   "<p>A sheer curtain and lights are the easiest backdrop to take down and reuse.</p>",
   "<p>A curtain wall glows with fairy lights, black and gold balloons and a Congrats Grad decal. Stick the decal to the wall first, then hang the curtain in front of it so the decal shows through. Use a dimmer if you have one.</p>"
  ],
  "key": "gbg-05"
 },
 {
  "n": 6,
  "title": "Choose a Cream Arch for a Softer Look",
  "paras": [
   "<p><strong>Cream keeps black and gold from feeling heavy, and it flatters most skin tones in photos.</strong></p>",
   "<p>A cream arched sign reads Congratulations Class of 2024 with a gold, black and ivory balloon garland.</p>",
   "<p>Balance the garland so the gold sits mostly at the top, and keep black balloons in the lower half.</p>"
  ],
  "key": "gbg-06"
 },
 {
  "n": 7,
  "title": "Frame a Black Banner with Balloons",
  "paras": [
   "<p>Banners are the classic for a reason, and a balloon frame modernizes them.</p>",
   "<p>A black Congrats Grad banner sits inside a black, gold and white balloon frame while guests pose in caps.</p>",
   "<p>Use a banner at least 5 feet wide. Tie balloons around a hula hoop or frame, and leave space in the middle for people.</p>"
  ],
  "key": "gbg-07"
 },
 {
  "n": 8,
  "title": "Hang Gold Stars in a Living Room Arch",
  "paras": [
   "<p>At a small house party, a smaller arch plus a few hanging details is enough.</p>",
   "<p>A black, gold and clear balloon arch sits in a living room with metallic stars hanging on strings.</p>",
   "<p>Use fishing line so the stars seem to float, and hang them at different heights. Keep clear balloons in the mix for lightness.</p>"
  ],
  "key": "gbg-08"
 },
 {
  "n": 9,
  "title": "Add a Neon Class of Sign",
  "paras": [
   "<p>A neon sign is the fastest way to make a party look modern.</p>",
   "<p>A white neon Class of 2026 sign hangs on a round frame with a black and gold balloon garland.</p>",
   "<p>Rent or buy an LED version, about $40 to $80, and place it where the guests will pose. Use a dimmer in a bright room.</p>"
  ],
  "key": "gbg-09"
 },
 {
  "n": 10,
  "title": "Set a Dessert Table Against a Black Backdrop",
  "paras": [
   "<p>A black backdrop makes sweets look richer, and it hides any wall issues. A black wall with fairy lights and a balloon garland rises above a table of black cylinders and gold decor.</p>",
   "<p><strong>Quick tip:</strong> Hang the lights about 18 inches behind the table. Keep the cylinders at different heights to create a skyline.</p>"
  ],
  "key": "gbg-10"
 },
 {
  "n": 11,
  "title": "Clip Photos on a Clothesline Against White Drapes",
  "paras": [
   "<p>A white wall calms down a black and gold palette.</p>",
   "<p>White drapes carry black, white and gold balloons, a photo clothesline and a cupcake stand.</p>",
   "<p>Use twine with mini clothespins and leave about an inch between photos. Hang it at eye level, about 5 feet from the floor. Leave room for about twelve photos per strand, and print them the same size.</p>"
  ],
  "key": "gbg-11"
 },
 {
  "n": 12,
  "title": "Spell Congrats Grad in Black Foil Letters",
  "paras": [
   "<p><strong>Foil letters are a quick, high-impact sign.</strong></p>",
   "<p>Black foil letter balloons read Congrats Grad above a white table with dessert cups and flowers.</p>",
   "<p>Inflate them with air rather than helium if they'll hang from a wall. Tape them at the top corner so the letters lie flat. Mix two sizes of letters if you want a bit of playfulness, but keep the color uniform.</p>"
  ],
  "key": "gbg-12"
 },
 {
  "n": 13,
  "title": "Set Up an Advice and Well Wishes Box",
  "paras": [
   "<p>Guests want to do something, and notes for the graduate give them a job.</p>",
   "<p>A black sign reads Words for the Next Chapter beside a glass box for advice cards, gold pens and cream roses.</p>",
   "<p>Put a stack of cards and a pair of pens on a tray. Set the box on a small table near the door, so people drop notes as they arrive.</p>"
  ],
  "key": "gbg-13"
 },
 {
  "n": 14,
  "title": "Put a Welcome Easel Beside Black and Gold Balloons",
  "paras": [
   "<p>A welcome sign makes the party feel hosted.</p>",
   "<p> A black sign with gold sparkle stands on an easel beside black and gold balloons. Choose an easel at least 5 feet tall, and write the graduate's name in the same script as the rest of the party. It's the first photo spot. Put it just inside the door where guests slow down.</p>"
  ],
  "key": "gbg-14"
 },
 {
  "n": 15,
  "title": "Try a Gold Drip Border Sign",
  "paras": [
   "<p>A drip border adds a hand-painted detail, which is easy to replicate.</p>",
   "<p>A black easel sign with a gold drip border and a gold grad cap reads Welcome to Graduation Party. Paint the drips with a gold paint marker and a steady hand. Let it dry overnight before you put the sign on an easel.</p>"
  ],
  "key": "gbg-15"
 },
 {
  "n": 16,
  "title": "Set a Proud of You Banner Over a Tablescape",
  "paras": [
   "<p><strong>A banner over a table ties the tablescape to the wall behind it.</strong></p>",
   "<p>A black Proud of You banner hangs above a table set with gold chargers, black napkins, candles and gifts.</p>",
   "<p>Hang it about 12 inches above the tallest centerpiece, and keep the gifts at one end so the table looks uncluttered.</p>"
  ],
  "key": "gbg-16"
 },
 {
  "n": 17,
  "title": "Light GRAD Letters in a Living Room Corner",
  "paras": [
   "<p>Lit letters work indoors too, and they give a cozy room a party feeling.</p>",
   "<p>Large lit GRAD letters stand on a wall beside a sofa with a sign reading The Adventure Begins.</p>",
   "<p>Set them on a console or mantel and plug them in a few hours early. Use a cord cover so the wire doesn't show.</p>"
  ],
  "key": "gbg-17"
 },
 {
  "n": 18,
  "title": "Dress a Patio Pergola with Curtains and a Neon Sign",
  "paras": [
   "<p>A pergola is a ready-made frame, and curtains turn it into a backdrop.</p>",
   "<p>White curtains and string lights hang from a patio pergola with a neon Congrats Grad sign and a black table with a gold runner.</p>",
   "<p>Use outdoor curtains and clips, and tie them back when the wind picks up. Keep the table under the pergola so the lights are above it.</p>"
  ],
  "key": "gbg-18"
 },
 {
  "n": 19,
  "title": "Light Jars with Fairy Lights and Ribbons",
  "paras": [
   "<p>Fairy light jars are cheap, and they look gorgeous after sunset.</p>",
   "<p>Glass jars filled with fairy lights are tied with black ribbons and grad cap tags on a table runner.</p>",
   "<p>Use battery strings with a timer, and vary the jar sizes. Tie the ribbons with a double knot so they stay put.</p>"
  ],
  "key": "gbg-19"
 },
 {
  "n": 20,
  "title": "Top a Photo Jar with a Cap",
  "paras": [
   "<p>A photo jar gives the table a focal point that's personal. A large glass jar with a grad cap on top, fairy lights and clipped photos sits on a black and gold table.</p>",
   "<p><strong>Quick tip:</strong> Clip photos to a string and coil it inside the jar with the lights. The cap goes on top of the lid as a finishing touch.</p>"
  ],
  "key": "gbg-20"
 },
 {
  "n": 21,
  "title": "Put Photo Picks in a Black Vase",
  "paras": [
   "<p>A black vase makes black-and-white photos look like art.</p>",
   "<p>A black vase with gold ribbons holds black-and-white graduate photos on sticks as a centerpiece.</p>",
   "<p>Use 4 by 6 prints on wooden skewers. Choose photos from different ages, so it reads as a timeline. Add a few sprigs of greenery or baby's breath behind the photos to give the arrangement some fullness, and press the skewers into floral foam so they stay at the angle you set.</p>"
  ],
  "key": "gbg-21"
 },
 {
  "n": 22,
  "title": "Set Balloon Bouquets Down a Long Table",
  "paras": [
   "<p><strong>A row of balloon bouquets creates rhythm on a long table.</strong></p>",
   "<p>A long outdoor table has a black runner, gold chargers and balloon bouquet centerpieces.</p>",
   "<p>Space the bouquets about 4 feet apart, and weight them with small sandbags. Check the wind before you place them. If the table is very long, put a taller bouquet in the middle and shorter ones at each end.</p>"
  ],
  "key": "gbg-22"
 },
 {
  "n": 23,
  "title": "Use a Starburst Centerpiece Pick",
  "paras": [
   "<p>A pick in a vase is the cheapest way to look finished.</p>",
   "<p>A vase with gold confetti holds a black and gold centerpiece pick with Class of 2026 on a black table.</p>",
   "<p>Fill the vase with confetti and a little water to hold the pick. Scatter more confetti around the base. Place it where the light hits it.</p>"
  ],
  "key": "gbg-23"
 },
 {
  "n": 24,
  "title": "Use a Congrats Grad Table Runner",
  "paras": [
   "<p>A printed runner does the decorating in one step.</p>",
   "<p>A black runner with gold Congrats Grad and a grad cap lies on a cream table with gold chairs. Choose a runner the same length as the table, and add a single candle or cap at the center. Iron the runner beforehand, because fold lines stand out against a dark cloth. Tuck a few small caps along the edge as place markers if you want one per seat.</p>"
  ],
  "key": "gbg-24"
 },
 {
  "n": 25,
  "title": "Hang a Tassel Garland Over Candy Jars",
  "paras": [
   "<p>Tassels are a great graduation symbol and they look good on a garland.</p>",
   "<p>A black, gold and white tassel garland hangs over a table with candy jars, grad cap decor and baby's breath. Make the garland from paper or yarn, and hang it at the front edge of the table. Fill the jars with candy in the three colors.</p>"
  ],
  "key": "gbg-25"
 },
 {
  "n": 26,
  "title": "Stage a Dessert Table on Gold Stands",
  "paras": [
   "<p><strong>Gold stands lift desserts and make them look like a bakery display.</strong></p>",
   "<p>A black cake and cupcakes sit on gold stands with a framed certificate and a Dream Believe Achieve sign.</p>",
   "<p>Use three to five stands in different heights and add a framed certificate or photo at the back. The certificate frame should stand at the back and face forward.</p>"
  ],
  "key": "gbg-26"
 },
 {
  "n": 27,
  "title": "Crown a Cupcake Tower with a Cap Topper",
  "paras": [
   "<p>A tower is the best way to display a lot of cupcakes in a small space.</p>",
   "<p>A tiered cupcake tower in black and gold frosting carries a 2025 grad cap topper.</p>",
   "<p>Use a tower for 24 to 36 cupcakes, and frost in two shades. Make or buy the topper, and keep it flat on top.</p>"
  ],
  "key": "gbg-27"
 },
 {
  "n": 28,
  "title": "Fan Out Paper Fans Above the Treats",
  "paras": [
   "<p>Fans add a graphic element without any added cost.</p>",
   "<p>Black, white and gold paper fans hang on a wall above a dessert table with cupcakes.</p>",
   "<p>Fold accordion paper and glue the ends. Hang them in a cluster of three sizes, and use removable tape. Fold the paper in a tight accordion, about three quarters of an inch per pleat, then fan it out and glue the center. They look best in groups of five to seven, overlapping slightly, and leave a gap of six inches between the top of the table and the lowest fan.</p>"
  ],
  "key": "gbg-28"
 },
 {
  "n": 29,
  "title": "Label Gold Kisses with Thank-You Stickers",
  "paras": [
   "<p>Favors with a label feel designed and cost pennies per person.</p>",
   "<p>Gold foil chocolate kisses have black round Thank You labels with a grad cap and a name.</p>",
   "<p>Print stickers on a home printer and place one on each chocolate. Pour them into a bowl or bag to give out at the door.</p>"
  ],
  "key": "gbg-29"
 },
 {
  "n": 30,
  "title": "Make a Grazing Board with Grad Toppers",
  "paras": [
   "<p>A board gives guests something to nibble and it looks generous. A board holds cupcakes, strawberries, cookies, cheese and chocolate boxes with grad cap picks.</p>",
   "<p><strong>Quick tip:</strong> Put the big items down first and fill the gaps with small ones. Add cap picks only to the sweet items. Refill as the board empties.</p>"
  ],
  "key": "gbg-30"
 },
 {
  "n": 31,
  "title": "Set Up a Favors Table",
  "paras": [
   "<p>A favors table gives guests a way to say thank you.</p>",
   "<p>A dark table holds a sign, gold favors, candles and succulents for guests to take.</p>",
   "<p>Stack the favors in rows so they're easy to grab. Add a sign with a short thank-you from the graduate. Wrap small succulents in foil so guests can take them home without mess, and put a tray of paper bags nearby for carrying favors.</p>"
  ],
  "key": "gbg-31"
 },
 {
  "n": 32,
  "title": "Hang Caps and Stars from the Ceiling",
  "paras": [
   "<p><strong>Ceilings are often forgotten and they're the best free space you have.</strong></p>",
   "<p>Black grad caps and gold stars hang from a white ceiling above a dessert table.</p>",
   "<p>Use fishing line and tape, and hang the pieces at three lengths. Keep them above the table so the tops don't brush the food. Measure the table first so nothing hangs lower than the tallest centerpiece.</p>"
  ],
  "key": "gbg-32"
 },
 {
  "n": 33,
  "title": "Toss Cap-Shaped Confetti",
  "paras": [
   "<p>Confetti is the easiest way to theme the table.</p>",
   "<p>A close view shows black and gold confetti shaped like graduation caps.</p>",
   "<p>Use a small handful per table and scatter it lightly. Sweep after the party, since it gets everywhere. A small bowl of it beside the guest book is enough for a cozy setup, and a few pieces slipped into the thank-you cards make a nice detail. Since it is tiny and light, use it outside only on windless days, and never near the dessert table where it might end up in a cupcake.</p>"
  ],
  "key": "gbg-33"
 },
 {
  "n": 34,
  "title": "Wrap White Roses in Black Paper",
  "paras": [
   "<p>A bouquet in black paper makes a quiet gift for the graduate.</p>",
   "<p>White roses are wrapped in black paper with gold lettering and a black and gold ribbon. Wrap the stems in damp paper towels first, and keep the bouquet in a vase until the presentation. Tie the ribbon in a generous bow and trim the stems to the same length so the bouquet stands up in a vase without flopping.</p>"
  ],
  "key": "gbg-34"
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
<p>Black and gold is the easiest graduation palette to pull off and the easiest to get wrong. Done well it looks expensive. Done carelessly it looks like a Halloween store in July.</p>
<p>The difference comes down to proportions: mostly black with small amounts of gold, and a third neutral like cream or white to keep your eyes from tiring.</p>
<p>Here are thirty-four setups that get that balance right, from arches and signs to favors and ceilings.</p>
${photo("hero")}

<h2>The Ratio That Keeps Black and Gold Classy</h2>
<p>Aim for about sixty percent black, twenty-five percent a neutral (white, cream or silver), and fifteen percent gold. Gold works like jewelry, and it looks best in small, shiny doses.</p>
<p>Use matte black, not glossy, wherever you can. Glossy black reflects flash and turns party photos into a smear of highlights. Matte cloths and matte balloons hold their detail.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Where to Spend and Where to Save</h2>
<p>Spend on the backdrop and the dessert table, because they're in every photo. Save on napkins, cups and party favors, where a plain black version with a gold sticker looks the same from three feet away.</p>
<p>Rent anything large, like lit letters or a neon sign. It costs less than buying and you won't store it afterward.</p>
<p>If you're working with a limited budget, pick one hero area. A great backdrop with an average table beats ten average spots, and it's what people remember.</p>
`;

module.exports = { body };
