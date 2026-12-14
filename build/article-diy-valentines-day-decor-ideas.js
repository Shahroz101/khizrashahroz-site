// Body content for "35 DIY Valentine's Day Decor Ideas You Can Make in a Weekend". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "diy-valentines-day-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "diy-valentines-day-decor-ideas-products";

const PHOTOS = {
 "diydv-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1099722802798747570/",
  "label": "Cut Paper Heart Garlands from Scraps",
  "alt": "Pink and red paper hearts strung on twine with scissors, ribbon, and dried roses on a craft table"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1099722802798747570/",
  "label": "Cut Paper Heart Garlands from Scraps",
  "alt": "Pink and red paper hearts strung on twine with scissors, ribbon, and dried roses on a craft table"
 },
 "diydv-02": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4594375417866352192/",
  "label": "Drape a Heart Garland Across the Mantel",
  "alt": "Red and striped heart garland draped across a fireplace mantel with candles and framed photos"
 },
 "diydv-03": {
  "w": 236,
  "h": 419,
  "pin": "https://www.pinterest.com/pin/4603030742552433984/",
  "label": "String Felt Hearts by a Window",
  "alt": "Garland of red, pink, and cream felt hearts hanging beside a window with candles on a mantel"
 },
 "diydv-04": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/4606408491104527168/",
  "label": "Cross Paper Heart Strings Over the Ceiling",
  "alt": "Strings of pink paper hearts crossing a dining room ceiling above a table set with tulips"
 },
 "diydv-05": {
  "w": 1024,
  "h": 1656,
  "pin": "https://www.pinterest.com/pin/9288742977467687/",
  "label": "Hang a Fabric Heart Garland",
  "alt": "Garland of polka-dot and floral fabric hearts hanging from a mantel with string lights"
 },
 "diydv-06": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4603593722188796736/",
  "label": "Make a Curtain of Hearts on a Branch",
  "alt": "Strings of pink and burgundy paper hearts hanging from a driftwood branch on a white shiplap wall"
 },
 "diydv-07": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/68748566972/",
  "label": "Add Hearts and Lights to a Window Curtain",
  "alt": "Sheer white curtain at a window with red felt hearts and warm fairy lights hanging in strands"
 },
 "diydv-08": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/4599582722822893952/",
  "label": "Build a Balloon Arch Behind a Chair",
  "alt": "Arch of red, pink, and white balloons framing a window above a pink armchair with a heart pillow"
 },
 "diydv-09": {
  "w": 960,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/1110559589384677363/",
  "label": "Float Heart Balloons Up a Window",
  "alt": "Pink and burgundy heart balloons drifting up beside a window above a cream sofa"
 },
 "diydv-10": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4593108753497001856/",
  "label": "Scatter Tissue Pom-Poms on the Floor",
  "alt": "Hot pink, red, and pale pink tissue pom-poms scattered across a floor beside a pink paper lantern"
 },
 "diydv-11": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/844493676570494/",
  "label": "Pair a Balloon Bouquet with a Photo Garland",
  "alt": "Bouquet of red and pink heart balloons beside a photo garland on a wall above a dining table"
 },
 "diydv-12": {
  "w": 1000,
  "h": 1320,
  "pin": "https://www.pinterest.com/pin/24980972929967777/",
  "label": "Hang Love Notes on a Clothesline",
  "alt": "Twine clothesline with pink and burgundy notes clipped with wooden pins above a bed with a candle"
 },
 "diydv-13": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4593812426781382720/",
  "label": "Frame a Photo Clothesline",
  "alt": "Frame on a white wall with twine lines holding photos and small red felt hearts with wooden clips"
 },
 "diydv-14": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/4611193530901082432/",
  "label": "Slip Notes Between Felt Hearts",
  "alt": "Strands of felt hearts holding notes and instant photos against a cream wall in warm light"
 },
 "diydv-15": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4601130777126101824/",
  "label": "Cover a Heart Board with Photos",
  "alt": "Heart-shaped board covered in small photos and fairy lights hung with red ribbon on a white wall"
 },
 "diydv-16": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4599019758210038848/",
  "label": "Fill a Jar with Memories",
  "alt": "Large glass jar filled with instant photos, paper hearts, and fairy lights with a Memories tag"
 },
 "diydv-17": {
  "w": 500,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/4598456776212766272/",
  "label": "Make an Envelope Wall of Daily Notes",
  "alt": "White kitchen wall covered in red and pink mini envelopes with notes tucked in a grid"
 },
 "diydv-18": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/226376318764402430/",
  "label": "Fill Frosted Jars with Lavender and Hearts",
  "alt": "Frosted mason jars with twine holding lavender sprigs, felt hearts, and glowing tea lights on a table"
 },
 "diydv-19": {
  "w": 474,
  "h": 711,
  "pin": "https://www.pinterest.com/pin/808466570643604386/",
  "label": "Wrap a Jar in Twine",
  "alt": "Mason jar wrapped in twine with a red felt heart and a tea light glowing inside"
 },
 "diydv-20": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4598597558638330944/",
  "label": "Cut Hearts in Terracotta Pots",
  "alt": "Pink terracotta pots with heart cutouts glowing with candles on a wooden table"
 },
 "diydv-21": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/705446729175005273/",
  "label": "Cut Hearts from a Paper Lantern",
  "alt": "Hanging round paper lantern with red heart cutouts glowing in a dim room scattered with petals"
 },
 "diydv-22": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4594164302465089856/",
  "label": "Wrap Luminaries in Hearts",
  "alt": "Three white cylindrical luminaries decorated with red hearts glowing on a wooden table"
 },
 "diydv-23": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/114208540547996937/",
  "label": "Lean a Ladder with Lights and Hearts",
  "alt": "Wooden ladder leaning against a wall with fairy lights and red hearts beside a chair"
 },
 "diydv-24": {
  "w": 1149,
  "h": 1706,
  "pin": "https://www.pinterest.com/pin/543950461269322182/",
  "label": "Make a Twig Wreath with Heart Accents",
  "alt": "Dark twig wreath with pink and red felt hearts and berries above red candles on a white mantel"
 },
 "diydv-25": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/442830575883423759/",
  "label": "Wrap a Heart Wreath in Yarn",
  "alt": "Heart-shaped wreath wrapped in pink, red, and white yarn hanging on a white wall"
 },
 "diydv-26": {
  "w": 736,
  "h": 1177,
  "pin": "https://www.pinterest.com/pin/519532507034964999/",
  "label": "Frame the Door with Pom-Poms",
  "alt": "White door framed by a garland of red, pink, and white pom-poms with a pink heart rug"
 },
 "diydv-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/229824387230028291/",
  "label": "Run a Heart Table Runner",
  "alt": "Table with a runner of white and pink wooden hearts beside plates, glasses, and greenery"
 },
 "diydv-28": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4601764104918369920/",
  "label": "Fill Jars with Candy for a Centerpiece",
  "alt": "Glass apothecary jars of candy hearts on a sparkling pink table runner with confetti"
 },
 "diydv-29": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/394135404924362459/",
  "label": "Style a Console with Tulips and Felt",
  "alt": "Wooden console table with a mirror, red and pink tulips, candles, and a felt ball garland"
 },
 "diydv-30": {
  "w": 736,
  "h": 1059,
  "pin": "https://www.pinterest.com/pin/28429041394283489/",
  "label": "Put Blossom Branches with Felt Hearts in a Vase",
  "alt": "White textured vase holding blossom branches with red felt hearts on a kitchen island"
 },
 "diydv-31": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/483925922481372012/",
  "label": "Build a Valentine Tree",
  "alt": "Bare branches in a tall vase with kraft and red hearts hanging from them beside a lamp"
 },
 "diydv-32": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/665618019976004909/",
  "label": "Stack Crates with Painted Hearts",
  "alt": "Stack of wooden crates with painted red hearts beside a mirror, string lights, and dried grasses"
 },
 "diydv-33": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/36380709484751658/",
  "label": "Dress a Mini Tree in a Burlap Pot",
  "alt": "Burlap-wrapped pot with a mini evergreen, red and pink felt hearts, and a gingham bow with lights"
 },
 "diydv-34": {
  "w": 768,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/4607112157254127104/",
  "label": "Hang a Gallery of Heart Prints",
  "alt": "Six framed red and pink heart prints above a sofa with patterned pillows"
 },
 "diydv-35": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4590927358541302912/",
  "label": "Make a Cupid Bow and Arrows from Craft Foam",
  "alt": "Gold bow with red glitter-tipped arrows lying on a white table"
 }
};

const PRODUCTS = {
 "diydv-01": [
  {
   "asin": "B0HHF975GB",
   "title": "Epakh 321 Pcs Valentine's Day Paper Chains with Heart Garland Kit",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CLLRJPV6",
   "title": "Whaline 30 Sheets Valentine's Day Colored Card Stock 8.5 x 11 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-02": [
  {
   "asin": "B0FXGQZTY8",
   "title": "4Pcs Valentines Day Decorations Red Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BN337WQB",
   "title": "4Pcs Valentines Felt Heart Garland Banner- NO DIY- Valentines",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-03": [
  {
   "asin": "B0FWJMPQPP",
   "title": "Whaline 11.5 Ft Felt Banner Pink Red White Heart Hanging Garland",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HC3H8F6B",
   "title": "Conelist 2 Pcs 5.9\" Red Heart Pillar Candles Valentine's Day Pillar Candles",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-04": [
  {
   "asin": "B0FQB1HH7V",
   "title": "Faccito 300 Pcs Pink Heart Paper Chain Strips for Valentine's Day Garland",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GZMG1YHJ",
   "title": "QGG 20 Pack 14 Inch Pink Artificial Tulips, Real Touch Flowers for Vase",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-05": [
  {
   "asin": "B0HH88N86L",
   "title": "6.6ft Vintage Valentine's Day Heart Garland Quilted Fabric Heart Banner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HMHF35R2",
   "title": "CrystalSylara Valentine's Day Heart Garland 3D Fabric Decor for Home",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-06": [
  {
   "asin": "B09Q2XJBY7",
   "title": "72 Pcs 6 Inch Large Heart Paper Cutouts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DQCXWZYM",
   "title": "BYHER 15-Inch Driftwood Wall Hanging Jewelry Hanger - Rustic Wood",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-07": [
  {
   "asin": "B08YZ3W48D",
   "title": "Dazzle Bright Window Curtain String Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CY1YWRS2",
   "title": "PPhtony Felt Hearts Cutout for Valentine’s Day Wedding Decoration",
   "w": 500,
   "h": 400
  }
 ],
 "diydv-08": [
  {
   "asin": "B0G1GG9H5S",
   "title": "YMSZ Red and Pink Balloons Arch Kit, Valentines Balloons Arch Kit",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FFPMJ5SL",
   "title": "Geettcaifu 12 Pcs 18 Inch Red Heart Foil Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-09": [
  {
   "asin": "B0DF6C2CPY",
   "title": "80Pcs 5inch Mini Red Pink Heart Foil Balloons for Valentine Day Party",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DK6V7PH4",
   "title": "LONG CREATE Chenille Throw Blanket for Couch 50\" x 60\", Rose Pink",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-10": [
  {
   "asin": "B00E3PT8TC",
   "title": "10pcs Tissue Hanging Paper Pom-poms Flower Ball Wedding Party Outdoor Decoration",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D235JNWX",
   "title": "GAKA Pink Paper Lanterns Decorative,12pcs,4 inch 6 inch 8 inch 10",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-11": [
  {
   "asin": "B0CLLPHCWV",
   "title": "TONIFUL 6Pcs 32 Inch Red Heart Balloons Valentine’s Day Heart Shape",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08RZ7NPT5",
   "title": "128 Pcs Mini Transparent Plastic Clear Clips,Photo Clips, Clothespins Clip",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-12": [
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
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
 "diydv-13": [
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYT48KTL",
   "title": "Vittanly 15 Pack Picture Frames Collage Wall Decor, Wall/Tabletop Display",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-14": [
  {
   "asin": "B0G2LP3GC7",
   "title": "Red Felt Heart Garland Bulk, 144 Heart, Pre-Strung NO DIY 6 Strands",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07R44DBG2",
   "title": "33Ft Photo Clip Fairy Lights with 50 Clips - LECLSTAR 100 LED String",
   "w": 334,
   "h": 500
  }
 ],
 "diydv-15": [
  {
   "asin": "B08TWK5SNW",
   "title": "Valentine Love Hanging Photo Display, Heart Wall Decor with Clips and String",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B076ZTFGGC",
   "title": "Command Small Clear Wire Hooks, 10 Hooks, 12 Strips",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-16": [
  {
   "asin": "B0928V83CQ",
   "title": "yeuago Solar Mason Jar Lid Lights 12 Pack 30 LED Waterproof Outdoor Decor",
   "w": 496,
   "h": 500
  },
  {
   "asin": "B08R62GH7Q",
   "title": "Ruibytree 320 Pockets Album for Instax Mini & Polaroid 2x3\" Pictures, Pink",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-17": [
  {
   "asin": "B0791LT1RS",
   "title": "100 Pack Mini Kraft Envelopes, 4\" x 2.7\", Small Gift Card & notes envelopes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08L5PB8N6",
   "title": "Mr. Pen- Washi Tape Set, 21 Rolls, Assorted Sizes, Floral",
   "w": 417,
   "h": 500
  }
 ],
 "diydv-18": [
  {
   "asin": "B0F8NTPZ62",
   "title": "2 Pcs Mason Jar Candle Holder Insert, Rustic Iron Candle Hooks, 2qt, 3 x 7",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CPDHGBTL",
   "title": "Dried Lavender 2 Bunches 100% Fresh Natural Purple Bouquet Flowers",
   "w": 500,
   "h": 474
  }
 ],
 "diydv-19": [
  {
   "asin": "B0F4831ZMF",
   "title": "Otoolling 6 Sets Mason Jar Tea Candle Holder Lid Inserts with Mouth Rings",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CY1XK8N7",
   "title": "PPhtony Felt Hearts Cutout for Valentine’s Day Wedding Decoration",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-20": [
  {
   "asin": "B0B4HVN7DZ",
   "title": "Orceler 4 Inch Terracotta Pots with Saucer - 6 Pack Small Clay Plant",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CM29XYT6",
   "title": "Kosrtuny 3 Inch Terracotta Pots with Saucer-20 Pack Succulent Cactus",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-21": [
  {
   "asin": "B085NQF7SR",
   "title": "Paper Lantern Lights Battery Operated Hanging LED Lights Super Bright",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09872VT7M",
   "title": "DiCUNO Pendant Light Cord, for Hanging Paper Lantern, 13 Ft, White, 2-Pack",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-22": [
  {
   "asin": "B08DQK4S6R",
   "title": "Homemory 12 Pack Flameless LED Votive Tealight Candles with 6 H Auto Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08R8KCSD4",
   "title": "Homemory 2\"x2\" Real Wax Flameless LED Votive Candles, 6H Timer, 6 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-23": [
  {
   "asin": "B0CCYSBM36",
   "title": "5-Tier Blanket Ladder Wooden, 5.3FT(63'') Blanket Quilt Holder Rack Decorative Ladders",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DQ4LVSNY",
   "title": "Blanket Ladder for the Living Room 6-Tier, Wooden Decorative Quilt Holder for Bed room",
   "w": 421,
   "h": 500
  }
 ],
 "diydv-24": [
  {
   "asin": "B0BRNW6JYW",
   "title": "4E's Novelty Valentines Day Wreath - 15\" Heart Grapevine Wreath",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07H4HHNQK",
   "title": "Sattiyrch 15 Inch Steel Wreath Hanger for Front Door, Over the Door Hook",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-25": [
  {
   "asin": "B0DCLZZS96",
   "title": "Red Heart Mega Craft Kit, Yarn for Crocheting and Knitting",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYZQYMXX",
   "title": "5 PCS 7.8 Inches Foam Wreath Heart, White Styrofoam Heart Wreath",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-26": [
  {
   "asin": "B0G2LPG8F8",
   "title": "Yxtwaeh 3 Pcs Wool Felt Ball Garland 19.68 Ft Pom Pom Garland with 96 Balls",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G3W4QGH9",
   "title": "BitKAM Welcome Love Heart Coco Coir Doormat Door Welcome Mat for Home Entrance Front Door",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-27": [
  {
   "asin": "B0FV87X7FT",
   "title": "Valentines Table Runner, Valentines Day Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C6F91C7R",
   "title": "Samhita Acacia Wood Heart Shape Coaster Set of 4 with Iron Holder",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-28": [
  {
   "asin": "B012QA7CLQ",
   "title": "MyGift Clear Glass Apothecary Jars With Lid Footed Vase Set of 3",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYS7VTZW",
   "title": "Disco Party Decorations - Pink Glitter Disco Table Runner",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-29": [
  {
   "asin": "B06VS9FG9W",
   "title": "Artificial Tulips 10Pcs Real Touch PU Tulip Fake Flowers Red",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DDXMP6XS",
   "title": "Colorful Wool Felt Ball Banner Garland, Handmade Rainbow Pom Pom Garland",
   "w": 500,
   "h": 431
  }
 ],
 "diydv-30": [
  {
   "asin": "B0D4537YMT",
   "title": "Ceramic Vase for Flowers",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FRS4Y91D",
   "title": "Hahafelt 12 Pcs Valentine's Day Heart Picks Fabric & Felt Valentines",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-31": [
  {
   "asin": "B0CVXBB5Z1",
   "title": "30Pcs Real Dried Birch Twigs - 16” Decorative 100% Natural Birch Branches",
   "w": 444,
   "h": 500
  },
  {
   "asin": "B08R353GHQ",
   "title": "Creaides Wooden Heart Shaped Hanging Ornaments Heart Wood DIY Crafts",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-32": [
  {
   "asin": "B0G2JX3KTL",
   "title": "JIANGRENMU Rustic Vintage Brown Wooden Storage Crates Set, 2 Pack ",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D72ZYY2G",
   "title": "Unfinished Wood Heart Border Silhouette - Hollow Heart Cutouts",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-33": [
  {
   "asin": "B0HK3NZWY9",
   "title": "Yookeer Rustic Valentine's Day Felt Heart Potted Tabletop Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FHCXKYWS",
   "title": "40\" x 5 Feet Burlap Fabric Roll",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-34": [
  {
   "asin": "B0GZKDTJ5L",
   "title": "Minimalist Heart Wall Art Set of 2, Framed Red Love Canvas Prints",
   "w": 500,
   "h": 417
  },
  {
   "asin": "B0DFMDFYB7",
   "title": "FIXSMITH 8x10 Picture Frame Set of 2, Photo Frame with HD Plexiglass",
   "w": 500,
   "h": 500
  }
 ],
 "diydv-35": [
  {
   "asin": "B0HPK94ZMB",
   "title": "Cupid Mini Bow and Heart Arrow Set for Valentine's Day Cupid Costume (Red)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H2V6T3WJ",
   "title": "100Pcs Glitter Foam Heart Stickers",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Cut Paper Heart Garlands from Scraps",
  "paras": [
   "<p>Scrap paper is the cheapest decor there is.</p>",
   "<p>Pink and red paper hearts hang on twine here with ribbon and dried roses on a craft table.</p>",
   "<p>Fold paper once and cut half a heart so every shape matches.</p>"
  ],
  "key": "diydv-01"
 },
 {
  "n": 2,
  "title": "Drape a Heart Garland Across the Mantel",
  "paras": [
   "<p><strong>A mantel is the easiest place to make a garland count.</strong></p>",
   "<p>A red and striped heart garland hangs over a fireplace beside candles and framed photos here.</p>",
   "<p>Let it sag in a gentle curve and anchor the ends with tape or small nails.</p>"
  ],
  "key": "diydv-02"
 },
 {
  "n": 3,
  "title": "String Felt Hearts by a Window",
  "paras": [
   "<p>Felt hearts hold their shape and don't curl.</p>",
   "<p>Red, pink and cream felt hearts hang beside a window here, with candles on the mantel.</p>",
   "<p>Sew them on a long thread with a needle, spacing each about six inches apart.</p>"
  ],
  "key": "diydv-03"
 },
 {
  "n": 4,
  "title": "Cross Paper Heart Strings Over the Ceiling",
  "paras": [
   "<p>Hanging decor over a table turns dinner into an event.</p>",
   "<p>Strings of pink paper hearts cross a dining room ceiling above a tulip-set table here. Tape the strings to the ceiling at slightly different lengths for a full look.</p>"
  ],
  "key": "diydv-04"
 },
 {
  "n": 5,
  "title": "Hang a Fabric Heart Garland",
  "paras": [
   "<p>Fabric scraps give a garland a cozy, vintage feel.</p>",
   "<p>Polka-dot and floral fabric hearts hang from a mantel with string lights here. Cut two hearts per piece, stitch around the edge and stuff lightly.</p>"
  ],
  "key": "diydv-05"
 },
 {
  "n": 6,
  "title": "Make a Curtain of Hearts on a Branch",
  "paras": [
   "<p><strong>A branch makes a rustic hanger for paper strands.</strong></p>",
   "<p>Pink and burgundy paper hearts hang from a driftwood branch against white shiplap here.</p>",
   "<p>Use thread at different lengths and hang the branch from two nails.</p>"
  ],
  "key": "diydv-06"
 },
 {
  "n": 7,
  "title": "Add Hearts and Lights to a Window Curtain",
  "paras": [
   "<p>Sheer curtains are made for glowing decor.</p>",
   "<p>Red felt hearts and warm fairy lights hang in strands over a white curtain here.</p>",
   "<p>Clip the hearts onto the lights with tiny clothespins so you can change them.</p>"
  ],
  "key": "diydv-07"
 },
 {
  "n": 8,
  "title": "Build a Balloon Arch Behind a Chair",
  "paras": [
   "<p>A balloon arch frames a corner in minutes.</p>",
   "<p>Red, pink and white balloons arch over a window above a pink armchair here.</p>",
   "<p>Use a strip of balloon tape, tie each balloon in clusters and vary the sizes.</p>"
  ],
  "key": "diydv-08"
 },
 {
  "n": 9,
  "title": "Float Heart Balloons Up a Window",
  "paras": [
   "<p>Heart balloons look best when they seem to drift.</p>",
   "<p>Pink and burgundy heart balloons rise beside a window over a cream sofa here.</p>",
   "<p>Weight the ribbons to the floor with small bags so they don't wander.</p>"
  ],
  "key": "diydv-09"
 },
 {
  "n": 10,
  "title": "Scatter Tissue Pom-Poms on the Floor",
  "paras": [
   "<p>Pom-poms bring color down to floor level. Hot pink, red and pale pink tissue pom-poms sit by a pink paper heart here.</p>",
   "<p><strong>Quick tip:</strong> Fold, bind and fluff six sheets of tissue to make each one.</p>"
  ],
  "key": "diydv-10"
 },
 {
  "n": 11,
  "title": "Pair a Balloon Bouquet with a Photo Garland",
  "paras": [
   "<p>Balloons and photos make a quick party backdrop.</p>",
   "<p>A bouquet of red and pink heart balloons stands by a photo garland above a dining table here.</p>",
   "<p>Clip photos to twine and tie balloons at the same corner for balance.</p>"
  ],
  "key": "diydv-11"
 },
 {
  "n": 12,
  "title": "Hang Love Notes on a Clothesline",
  "paras": [
   "<p><strong>Notes on a line are decor and a gift at once.</strong></p>",
   "<p>Pink and burgundy notes hang from twine on wooden pins above a bed here.</p>",
   "<p>Write a short note for each day of the week and clip them in order.</p>"
  ],
  "key": "diydv-12"
 },
 {
  "n": 13,
  "title": "Frame a Photo Clothesline",
  "paras": [
   "<p>A frame turns a clothesline into a gallery.</p>",
   "<p>A white-wall frame holds twine lines with photos and small red felt hearts here.</p>",
   "<p>Stretch twine between nails across the inside and clip photos on.</p>"
  ],
  "key": "diydv-13"
 },
 {
  "n": 14,
  "title": "Slip Notes Between Felt Hearts",
  "paras": [
   "<p>Hearts can hold your messages for you.</p>",
   "<p>Strands of felt hearts hold notes and instant photos against a cream wall in warm light here. Cut a small slit in each heart and tuck in a folded note.</p>"
  ],
  "key": "diydv-14"
 },
 {
  "n": 15,
  "title": "Cover a Heart Board with Photos",
  "paras": [
   "<p>A heart-shaped collage holds your memories in one piece.</p>",
   "<p>A board covered in small photos and fairy lights hangs on a ribbon here. Cut the shape from cardboard, glue photos edge to edge and wind lights around it.</p>"
  ],
  "key": "diydv-15"
 },
 {
  "n": 16,
  "title": "Fill a Jar with Memories",
  "paras": [
   "<p><strong>A memory jar is decor that gets better the more you add.</strong></p>",
   "<p>A large glass jar filled with instant photos, paper hearts and fairy lights has a label reading Memories here.</p>",
   "<p>Use battery lights with a thin wire so they fit in the neck.</p>"
  ],
  "key": "diydv-16"
 },
 {
  "n": 17,
  "title": "Make an Envelope Wall of Daily Notes",
  "paras": [
   "<p>A grid of envelopes turns a plain wall into a countdown.</p>",
   "<p>Red and pink mini envelopes with notes cover a white kitchen wall here.</p>",
   "<p>Number each envelope and tape them in a neat grid.</p>"
  ],
  "key": "diydv-17"
 },
 {
  "n": 18,
  "title": "Fill Frosted Jars with Lavender and Hearts",
  "paras": [
   "<p>Frosted glass makes tea lights glow softly.</p>",
   "<p>Mason jars with twine hold lavender sprigs, felt hearts and tea lights here.</p>",
   "<p>Dab the jars with frosted spray paint or a light coat of Epsom salt and glue.</p>"
  ],
  "key": "diydv-18"
 },
 {
  "n": 19,
  "title": "Wrap a Jar in Twine",
  "paras": [
   "<p>A twine-wrapped jar is the simplest candle holder.</p>",
   "<p>A twine-wrapped mason jar holds a red felt heart and a glowing tea light here.</p>",
   "<p>Wrap tightly, tie a bow and use an LED tea light for safety.</p>"
  ],
  "key": "diydv-19"
 },
 {
  "n": 20,
  "title": "Cut Hearts in Terracotta Pots",
  "paras": [
   "<p>Pots turn candles into patterned light. Pink terracotta pots with heart cutouts glow with candles on a wooden table here.</p>",
   "<p><strong>Quick tip:</strong> Use pre-drilled pots or paint a plain pot and let the heart stay unpainted.</p>"
  ],
  "key": "diydv-20"
 },
 {
  "n": 21,
  "title": "Cut Hearts from a Paper Lantern",
  "paras": [
   "<p>A paper lantern with cutouts throws hearts on the walls.</p>",
   "<p>A hanging round lantern with heart cutouts glows in a dim room beside scattered petals here.</p>",
   "<p>Cut with a craft knife and use an LED bulb to keep the paper safe.</p>"
  ],
  "key": "diydv-21"
 },
 {
  "n": 22,
  "title": "Wrap Luminaries in Hearts",
  "paras": [
   "<p><strong>Luminaries are easy to make in batches.</strong></p>",
   "<p>Three white cylinders decorated with red hearts glow on a wooden table here.</p>",
   "<p>Use paper bags or card cylinders and place an LED light inside each.</p>"
  ],
  "key": "diydv-22"
 },
 {
  "n": 23,
  "title": "Lean a Ladder with Lights and Hearts",
  "paras": [
   "<p>A ladder gives you a tall, narrow display.</p>",
   "<p>A wooden ladder leans on a wall with fairy lights and red hearts beside a chair here.</p>",
   "<p>Wrap lights around the rungs and hang hearts from the steps.</p>"
  ],
  "key": "diydv-23"
 },
 {
  "n": 24,
  "title": "Make a Twig Wreath with Heart Accents",
  "paras": [
   "<p>A bare twig wreath makes a moody Valentine's shape.</p>",
   "<p>A dark twig wreath with pink and red felt hearts and berries hangs above candles here. Glue the hearts and berries to one side and keep the rest of the wreath bare.</p>"
  ],
  "key": "diydv-24"
 },
 {
  "n": 25,
  "title": "Wrap a Heart Wreath in Yarn",
  "paras": [
   "<p>Yarn gives a wreath color and softness.</p>",
   "<p>A heart-shaped wreath wrapped in pink, red and white yarn hangs on a white wall here. Wrap tightly in alternating colors and secure the ends with hot glue.</p>"
  ],
  "key": "diydv-25"
 },
 {
  "n": 26,
  "title": "Frame the Door with Pom-Poms",
  "paras": [
   "<p><strong>A pom-pom garland makes the door the focal point.</strong></p>",
   "<p>A white door is framed by red, pink and white pom-poms above a pink heart rug here.</p>",
   "<p>Tape the garland in a curved line around the frame and add a heart rug.</p>"
  ],
  "key": "diydv-26"
 },
 {
  "n": 27,
  "title": "Run a Heart Table Runner",
  "paras": [
   "<p>A runner makes a simple table feel special.</p>",
   "<p>A runner of white and pink wooden hearts sits beside plates, glasses and greenery here.</p>",
   "<p>Space the hearts evenly and leave room for plates and candles.</p>"
  ],
  "key": "diydv-27"
 },
 {
  "n": 28,
  "title": "Fill Jars with Candy for a Centerpiece",
  "paras": [
   "<p>Candy jars double as decor and dessert.</p>",
   "<p>Glass apothecary jars of candy hearts stand on a sparkling pink runner with confetti here.</p>",
   "<p>Use jars in different heights and group them in odd numbers.</p>"
  ],
  "key": "diydv-28"
 },
 {
  "n": 29,
  "title": "Style a Console with Tulips and Felt",
  "paras": [
   "<p>A console table is the first thing guests see.</p>",
   "<p>A wooden console holds a mirror, red and pink tulips, candles and a felt ball garland here.</p>",
   "<p>Anchor the display with a mirror and place tulips on one side to balance candles.</p>"
  ],
  "key": "diydv-29"
 },
 {
  "n": 30,
  "title": "Put Blossom Branches with Felt Hearts in a Vase",
  "paras": [
   "<p>Branches add height without much cost. A white textured vase holds blossom branches with red felt hearts on a kitchen island here.</p>",
   "<p><strong>Quick tip:</strong> Use floral wire to attach the hearts and cut branches at different lengths.</p>"
  ],
  "key": "diydv-30"
 },
 {
  "n": 31,
  "title": "Build a Valentine Tree",
  "paras": [
   "<p>Bare branches turn into a seasonal tree.</p>",
   "<p>Kraft and red hearts hang from bare branches in a tall vase beside a lamp here.</p>",
   "<p>Anchor the branches with stones or marbles in the vase.</p>"
  ],
  "key": "diydv-31"
 },
 {
  "n": 32,
  "title": "Stack Crates with Painted Hearts",
  "paras": [
   "<p><strong>Crates give you instant rustic shelves.</strong></p>",
   "<p>A stack of wooden crates with painted red hearts stands beside a mirror and string lights here.</p>",
   "<p>Paint hearts with a stencil and fill the crates with dried grasses.</p>"
  ],
  "key": "diydv-32"
 },
 {
  "n": 33,
  "title": "Dress a Mini Tree in a Burlap Pot",
  "paras": [
   "<p>A mini evergreen can carry Valentine's decor too.</p>",
   "<p>A burlap-wrapped pot holds a mini evergreen with red and pink felt hearts and a gingham bow here.</p>",
   "<p>Hang the hearts on thread and tie a bow at the base.</p>"
  ],
  "key": "diydv-33"
 },
 {
  "n": 34,
  "title": "Hang a Gallery of Heart Prints",
  "paras": [
   "<p>Prints give you art you can swap each year.</p>",
   "<p>Six framed red and pink heart prints hang above a sofa with patterned pillows here. Print them at home and frame them in matching frames.</p>"
  ],
  "key": "diydv-34"
 },
 {
  "n": 35,
  "title": "Make a Cupid Bow and Arrows from Craft Foam",
  "paras": [
   "<p>Cupid props make a fun photo and tabletop piece.</p>",
   "<p>A gold bow and red glitter-tipped arrows lie on a white table here. Cut the foam, paint it gold and glue glitter on the tips.</p>"
  ],
  "key": "diydv-35"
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
<p>Handmade Valentine's decor looks best when it's simple, repeated and made from things you already own.</p>
<p>A pile of paper, some twine and a few candles can fill a whole room by Friday night.</p>
<p>These 35 ideas cover garlands, balloons, photo displays, candles, wreaths and tabletops, with the craft tips that make each one look intentional.</p>
${photo("hero")}

<h2>Five Rules for DIY Valentine's Decor That Looks Planned</h2>
<p><strong>Pick two or three colors.</strong> Red, pink and cream look cohesive; a fourth color looks accidental.</p>
<p><strong>Repeat one shape.</strong> Hearts everywhere read as a theme, not clutter.</p>
<p><strong>Vary the heights.</strong> Mix something hanging, something on the wall and something on a surface.</p>
<p><strong>Add warm light.</strong> Fairy lights and candles make handmade paper look richer.</p>
<p><strong>Finish edges neatly.</strong> Crisp cuts and tidy knots separate crafts from clutter.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common DIY Valentine's Decor Mistakes (and Fixes)</h2>
<p><strong>Using too many colors.</strong> Stick to a short palette and repeat it.</p>
<p><strong>Hanging garlands too tight.</strong> Let them sag in a soft curve so they look relaxed.</p>
<p><strong>Putting real flame near paper.</strong> Use LED tea lights inside paper lanterns and luminaries.</p>
<p><strong>Decorating every surface.</strong> Choose three focal spots and leave the rest calm.</p>
<p>Start with one garland and one candle display, then add what you enjoy making. A few repeated colors will tie it all together.</p>
`;

module.exports = { body };
