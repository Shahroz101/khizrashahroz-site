// Body content for "22 Pink Valentine's Day Decor Ideas for a Soft, Romantic Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "pink-valentines-day-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "pink-valentines-day-decor-ideas-products";

const PHOTOS = {
 "vpink-01": {
  "w": 735,
  "h": 976,
  "pin": "https://www.pinterest.com/pin/1086000897685241304/",
  "label": "Hang a Pink Heart Garland Over the Sofa",
  "alt": "Beige sofa with pink pillows and a throw under a wall garland of pink and red hearts with fairy lights"
 },
 "hero": {
  "w": 735,
  "h": 976,
  "pin": "https://www.pinterest.com/pin/1086000897685241304/",
  "label": "Hang a Pink Heart Garland Over the Sofa",
  "alt": "Beige sofa with pink pillows and a throw under a wall garland of pink and red hearts with fairy lights"
 },
 "vpink-02": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/252553491599180341/",
  "label": "Add Pink Accents to a White Brick Fireplace",
  "alt": "White brick fireplace with a heart garland, pink candles, a vase of roses, and a pink rug and pillows"
 },
 "vpink-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/944630090623274201/",
  "label": "Drape Fabric Hearts on a Rustic Mantel",
  "alt": "Garland of soft pink fabric hearts hanging across a wooden mantel with candles and a vase of flowers"
 },
 "vpink-04": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/852939616975482075/",
  "label": "Tie Pink Bows Along the Mantel",
  "alt": "White mantel with a row of pink and red bows, red taper candles, and a mirror above a lit fireplace"
 },
 "vpink-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4591842127081560128/",
  "label": "Mount Pink Paper Fans on the Wall",
  "alt": "Cluster of pink paper fans in several sizes with gold centers mounted on a white wall"
 },
 "vpink-06": {
  "w": 960,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/513128951315743678/",
  "label": "Build a Balloon Heart over the Bar Cart",
  "alt": "Large heart made of pink and rose gold balloons on a wall above a gold bar cart with champagne flutes"
 },
 "vpink-07": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908178292/",
  "label": "Hang Paper Hearts in the Window",
  "alt": "Pink paper hearts of different sizes hanging in a window beside pink tulips, a candle, and a gift box"
 },
 "vpink-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/912260468314275108/",
  "label": "Make a Heart-Shaped Photo Wall",
  "alt": "Bedroom wall with a large heart made of photos outlined in pink string lights above a bed with pink bedding"
 },
 "vpink-09": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/991988255447542195/",
  "label": "Layer Blush Bedding with Heart Pillows",
  "alt": "Bed with layered blush bedding, heart-shaped pillows, and a breakfast tray with coffee and flowers"
 },
 "vpink-10": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/131659989103185415/",
  "label": "Pair Cream and Pink with a Heart Wreath",
  "alt": "Bed with a cream knit blanket, pink heart-print pillows, and a heart-shaped wreath on the wall"
 },
 "vpink-11": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1134414593683386600/",
  "label": "Add a Canopy with Roses and Fairy Lights",
  "alt": "Bed with a sheer white canopy, trailing greenery, pink roses, fairy lights, and pink bedding"
 },
 "vpink-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/719309371778067279/",
  "label": "Fill the Bed with Balloons and Gifts",
  "alt": "Bed surrounded by pink and white balloons, a curtain of fairy lights, wrapped pink gifts, and a bouquet"
 },
 "vpink-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/226235581279573435/",
  "label": "Set the Table with Heart Plates",
  "alt": "Table set with two pink heart-shaped plates, pink taper candles, wine glasses, and small roses"
 },
 "vpink-14": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/64880050876659038/",
  "label": "Fill Painted Jars with Pink Flowers",
  "alt": "Table runner with mason jars painted pink with hearts, filled with pink flowers, beside heart plates"
 },
 "vpink-15": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4592475460011822208/",
  "label": "Mix Pink and Fuchsia Tapers",
  "alt": "Row of pale pink and hot pink taper candles in brass holders with blush flowers on a pink wall"
 },
 "vpink-16": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/789959590936197666/",
  "label": "Set Up a Pink Cocoa Station",
  "alt": "Tiered pink stand with four pink mugs of cocoa, a jar of marshmallows, and heart-topped straws"
 },
 "vpink-17": {
  "w": 832,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/451345193927379782/",
  "label": "Hang a Rose Heart Wreath on the Door",
  "alt": "Heart-shaped wreath of pale pink roses with a pink bow on a dark front door beside a vase of roses"
 },
 "vpink-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1151654936001331480/",
  "label": "Dress the Porch in Pink",
  "alt": "Porch with a wreath with a pink bow, a heart doormat, a bench with pink pillows, and lanterns"
 },
 "vpink-19": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/4605071481502530368/",
  "label": "Decorate the Patio with Heart Garlands",
  "alt": "Patio with a wall of pink heart garlands, string lights, a pink striped rug, and a sofa with pink cushions"
 },
 "vpink-20": {
  "w": 1440,
  "h": 2160,
  "pin": "https://www.pinterest.com/pin/4605212216566675776/",
  "label": "Set Up a Pink Mailbox of Love Notes",
  "alt": "White shelf with heart garland, a pink envelope with a note, and baskets of pink and red roses"
 },
 "vpink-21": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911495239954/",
  "label": "Spread a Pink Floor Picnic",
  "alt": "Pink floor picnic with velvet cushions, roses, candles, strawberries, and two glasses of pink drink"
 },
 "vpink-22": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4599090143421607040/",
  "label": "Pack a Gingham Picnic on the Lawn",
  "alt": "Pink gingham blanket with a wicker basket, fluffy pink pillows, and a tray of strawberry heart sandwiches"
 }
};

const PRODUCTS = {
 "vpink-01": [
  {
   "asin": "B0821ZYMVC",
   "title": "Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FWJMPQPP",
   "title": "Whaline 11.5 Ft Felt Banner Pink Red White Heart Hanging Garland",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-02": [
  {
   "asin": "B0FXGQZTY8",
   "title": "4Pcs Valentines Day Decorations Red Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HGQ38KRL",
   "title": "Taper Candles 4 Pack, 10 Inch Dripless Smokeless Unscented Candlesticks",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-03": [
  {
   "asin": "B0HNJV8XKG",
   "title": "HunnmingRe Valentine's Day Garland Heart and Bow Hanging Banner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYRBR7Q6",
   "title": "MOZEAL Pearl Blush Unscented Pillar Candles, 3\"x4\", 3-Pack",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-04": [
  {
   "asin": "B0HPY626BM",
   "title": "LANGFON 2 Strings Pink Red Satin Bow Garland Banner for Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07H8V4KB9",
   "title": "14 Pack Red Taper Candles - Taper Candles 12 Inch Dripless",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-05": [
  {
   "asin": "B0FH2SF7NC",
   "title": "Pink and Orange Party Decorations 9 Pcs, Paper Flowers Decorations for Wall (Pink)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0753NHZVQ",
   "title": "Command Large White Hooks, 7 Hooks, 12 Strips",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-06": [
  {
   "asin": "B0HKF7SWH5",
   "title": "7 Pcs Red Rose Balloons Flower and Heart Foil Balloon Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09Q33XQLN",
   "title": "Balloon Arch Decorating Kit - 2 Rolls Tape Strips for Garlands",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-07": [
  {
   "asin": "B0HJ7LZB46",
   "title": "12 Pcs Valentine's Day Honeycomb Heart Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GH1TZH4Z",
   "title": "KLASIT Fishing Line 788FT,Invisible Monofilament Fishing Wire",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-08": [
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07GPK3CNK",
   "title": "LECLSTAR 50 LED Photo Clips String Lights",
   "w": 407,
   "h": 500
  }
 ],
 "vpink-09": [
  {
   "asin": "B0FN6RTJ23",
   "title": "16 Inch Pink Heart Pillow Cute Fluffy Decorative Throw Pillows for Bed",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09ZPBHL4Y",
   "title": "Bedsure Duvet Cover Queen Size, 3Pcs Double Brushed Bedding Set, Blush Pink",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-10": [
  {
   "asin": "B0BKGDK9N9",
   "title": "JINGHONG Valentine’s Day Wreath,13 Inch Artificial Heart-Shaped",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CJV25VWT",
   "title": "Chunky Knit Blanket Throw for Couch, 51\"x63\" Chunky Yarn Knitted Blankets",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-11": [
  {
   "asin": "B01EW8F9AQ",
   "title": "NICETOWN Sheer Canopy Bed Curtains Panels 216 - Home Decoration Sheer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B082K965X1",
   "title": "CQURE24 Pack 168Ft Artificial Ivy Fake Vines,Ivy Garland Greenery",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-12": [
  {
   "asin": "B0GG96KMRY",
   "title": "125 Pcs Pink and White Balloon Garland Arch Kit",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H2JMSP5K",
   "title": "HJIJIAY Pink Wrapping Paper Roll, Pearly Lustre, 17 Inches X 32.8 Feet",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-13": [
  {
   "asin": "B0CFKMP9CJ",
   "title": "Suclain 12 Pcs Valentine Heart Shaped Plates Ceramic 7.4 Inch, Pink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B097F6X26F",
   "title": "Hyoola Tall Taper Candles - 10 Inch Light Pink Unscented Dripless",
   "w": 430,
   "h": 500
  }
 ],
 "vpink-14": [
  {
   "asin": "B0DNMPT2DL",
   "title": "6 Pcs Valentines Day Table Decorative Mason Jar Centerpiece for Tables",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CP3P8YXV",
   "title": "Artoid Mode Ture Love Heart Valentine's Table Runner Home Decor 13x72 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-15": [
  {
   "asin": "B0FNXBXDG6",
   "title": "Leor & Lair Hot Pink Taper Candles, 4 Pack, 10\" Hot Pink Candles, Unscented",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GX81YZ9F",
   "title": "12 Pcs Gold Candlestick Holders, Vintage Metal Candle Holders Taper Candle Stands",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-16": [
  {
   "asin": "B0F9KQ87XC",
   "title": "zuduoeoa Coffee Mugs Set of 6, 12oz Pink Ceramic Coffee Cups with Handle",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09S6VHZYW",
   "title": "BTaT- Floral 3 Tier Cake Stand, Porcelain, Pastel Pink with Pink Roses & Gold Trim",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-17": [
  {
   "asin": "B0HNP1HVX2",
   "title": "17 in Valentine's Day Heart Shaped Wreath for Front Door with Pink Rose",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09XHS535G",
   "title": "MEEDEE Pink Striped Burlap Ribbon - 2.5 Inch Wired Ribbon for Baby Girl Wreaths & Cakes",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-18": [
  {
   "asin": "B0CKSY2DL4",
   "title": "Valentine's Day Coir Doormat 16.5 x 29 in, Red Pink White Heart Welcome Mat",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CSP2QJ5F",
   "title": "2 Pcs Black Decorative Metal Lanterns Farmhouse Lantern Decor with Candles",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-19": [
  {
   "asin": "B0GZ3MD9Q3",
   "title": "Moucuny Valentines Pink and White Vertical Stripe Outdoor Rug 2'4'' X 3'7''",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0HMS3KB5F",
   "title": "Valentines Day Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-20": [
  {
   "asin": "B0D261FTPL",
   "title": "Dmevkic 2 Cube Organizer Bookshelves DIY Variable Stackable Cube",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H8D2RY9P",
   "title": "100 Pcs Pink Fake Roses Artificial Flowers Bulk Fake Flowers Wedding Decor",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-21": [
  {
   "asin": "B09CMGQ2FP",
   "title": "CONRUSER Stretch Cushion Cover",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07VT2MF16",
   "title": "Kishome Large Floor Pillow Kids Round Floor Cushion Seating Pink",
   "w": 500,
   "h": 500
  }
 ],
 "vpink-22": [
  {
   "asin": "B0DRJR3BQ8",
   "title": "Picnic Blankets Outdoor Blanket Waterproof",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CSYH4X8R",
   "title": "Crustless Sandwich Cutter for Kids Lunch,Sandwich Cutter & Sealer,PBJ Maker",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang a Pink Heart Garland Over the Sofa",
  "paras": [
   "<p>A garland over a sofa is the simplest focal point.</p>",
   "<p>A beige sofa with pink pillows and a throw sits under a wall garland of pink and red hearts with fairy lights here.</p>",
   "<p>Keep the sofa neutral and let the garland carry the color.</p>"
  ],
  "key": "vpink-01"
 },
 {
  "n": 2,
  "title": "Add Pink Accents to a White Brick Fireplace",
  "paras": [
   "<p><strong>White brick is the perfect backdrop for pink.</strong></p>",
   "<p>A white brick fireplace has a heart garland, pink candles, a vase of roses and a pink rug and pillow here.</p>",
   "<p>Keep the pink to about three pieces.</p>"
  ],
  "key": "vpink-02"
 },
 {
  "n": 3,
  "title": "Drape Fabric Hearts on a Rustic Mantel",
  "paras": [
   "<p>Wood and pink make a warm pair.</p>",
   "<p>A garland of soft pink fabric hearts hangs on a wooden mantel with candles and flowers here.</p>",
   "<p>Use fabric hearts in two or three shades.</p>"
  ],
  "key": "vpink-03"
 },
 {
  "n": 4,
  "title": "Tie Pink Bows Along the Mantel",
  "paras": [
   "<p>Bows are an easy way to dress a mantel.</p>",
   "<p>A white mantel has a row of pink and red bows, red taper candles and a mirror above a lit fireplace here. Tie bows from wide ribbon and hang them evenly.</p>"
  ],
  "key": "vpink-04"
 },
 {
  "n": 5,
  "title": "Mount Pink Paper Fans on the Wall",
  "paras": [
   "<p>Paper fans make wall art for pennies.</p>",
   "<p>A cluster of pink paper fans in several sizes with gold centers is mounted on a white wall here. Group fans in odd numbers and mix sizes.</p>"
  ],
  "key": "vpink-05"
 },
 {
  "n": 6,
  "title": "Build a Balloon Heart over the Bar Cart",
  "paras": [
   "<p><strong>A balloon heart makes a party corner.</strong></p>",
   "<p>A large heart of pink and rose gold balloons hangs above a gold bar cart with champagne flutes here.</p>",
   "<p>Use a heart frame and fill with balloons in two shades.</p>"
  ],
  "key": "vpink-06"
 },
 {
  "n": 7,
  "title": "Hang Paper Hearts in the Window",
  "paras": [
   "<p>A window is a free display space.</p>",
   "<p>Pink paper hearts of different sizes hang in a window beside pink tulips, a candle and a gift box here.</p>",
   "<p>Hang them on thread at several lengths.</p>"
  ],
  "key": "vpink-07"
 },
 {
  "n": 8,
  "title": "Make a Heart-Shaped Photo Wall",
  "paras": [
   "<p>A photo heart is a gift you can live with.</p>",
   "<p>A bedroom wall has a large heart of photos outlined in pink string lights above a bed here.</p>",
   "<p>Outline the heart with tape first, then add photos.</p>"
  ],
  "key": "vpink-08"
 },
 {
  "n": 9,
  "title": "Layer Blush Bedding with Heart Pillows",
  "paras": [
   "<p>Blush bedding is the base of a pink bedroom.</p>",
   "<p>A bed has layered blush bedding, heart-shaped pillows and a breakfast tray with coffee and flowers here.</p>",
   "<p>Layer two shades of pink and finish with a tray.</p>"
  ],
  "key": "vpink-09"
 },
 {
  "n": 10,
  "title": "Pair Cream and Pink with a Heart Wreath",
  "paras": [
   "<p>Cream tones down pink. A bed has a cream knit blanket, pink heart-print pillows and a heart-shaped wreath on the wall here.</p>",
   "<p><strong>Quick tip:</strong> Choose one patterned pillow and keep the rest plain.</p>"
  ],
  "key": "vpink-10"
 },
 {
  "n": 11,
  "title": "Add a Canopy with Roses and Fairy Lights",
  "paras": [
   "<p>A canopy turns a bed into a retreat.</p>",
   "<p>A bed has a sheer white canopy, trailing greenery, pink roses, fairy lights and pink bedding here.</p>",
   "<p>Use real or faux greenery to keep the canopy from feeling too sweet.</p>"
  ],
  "key": "vpink-11"
 },
 {
  "n": 12,
  "title": "Fill the Bed with Balloons and Gifts",
  "paras": [
   "<p><strong>A bed surrounded by balloons is a ready surprise.</strong></p>",
   "<p>A bed is surrounded by pink and white balloons, a curtain of lights, wrapped gifts and a bouquet here.</p>",
   "<p>Tie balloons to the bed frame with ribbon.</p>"
  ],
  "key": "vpink-12"
 },
 {
  "n": 13,
  "title": "Set the Table with Heart Plates",
  "paras": [
   "<p>Heart plates make a simple dinner special.</p>",
   "<p>A table has two pink heart-shaped plates, pink taper candles, wine glasses and small roses here.</p>",
   "<p>Keep glasses and flatware clear so the plates stand out.</p>"
  ],
  "key": "vpink-13"
 },
 {
  "n": 14,
  "title": "Fill Painted Jars with Pink Flowers",
  "paras": [
   "<p>Painted jars are cheap and charming.</p>",
   "<p>A runner holds mason jars painted pink with hearts and filled with pink flowers beside heart plates here. Paint jars with a stencil and group them in threes.</p>"
  ],
  "key": "vpink-14"
 },
 {
  "n": 15,
  "title": "Mix Pink and Fuchsia Tapers",
  "paras": [
   "<p>Different pinks make a table look layered.</p>",
   "<p>A row of pale pink and hot pink tapers sit in brass holders with blush flowers on a pink wall here. Use brass holders and vary the candle heights.</p>"
  ],
  "key": "vpink-15"
 },
 {
  "n": 16,
  "title": "Set Up a Pink Cocoa Station",
  "paras": [
   "<p><strong>A cocoa station is part decor, part treat.</strong></p>",
   "<p>A tiered pink stand holds four pink mugs of cocoa, a jar of marshmallows and heart-topped straws here.</p>",
   "<p>Use a tiered stand to save counter space.</p>"
  ],
  "key": "vpink-16"
 },
 {
  "n": 17,
  "title": "Hang a Rose Heart Wreath on the Door",
  "paras": [
   "<p>A door wreath welcomes everyone.</p>",
   "<p>A heart-shaped wreath of pale pink roses with a pink bow hangs on a dark door beside a vase of roses here.</p>",
   "<p>A dark door makes pale pink stand out.</p>"
  ],
  "key": "vpink-17"
 },
 {
  "n": 18,
  "title": "Dress the Porch in Pink",
  "paras": [
   "<p>A porch can carry the theme outdoors.</p>",
   "<p>A porch has a wreath with a pink bow, a heart doormat, a bench with pink pillows and lanterns here.</p>",
   "<p>Add a heart doormat and a pair of lanterns.</p>"
  ],
  "key": "vpink-18"
 },
 {
  "n": 19,
  "title": "Decorate the Patio with Heart Garlands",
  "paras": [
   "<p>A patio garland works with string lights.</p>",
   "<p>A patio has a wall of pink heart garlands, string lights, a pink striped rug and a sofa with pink cushions here.</p>",
   "<p>Hang garlands in rows against a wall.</p>"
  ],
  "key": "vpink-19"
 },
 {
  "n": 20,
  "title": "Set Up a Pink Mailbox of Love Notes",
  "paras": [
   "<p>A mailbox is a sweet way to hold notes. A white shelf has a heart garland, a pink envelope with a note and baskets of pink and red roses here.</p>",
   "<p><strong>Quick tip:</strong> Write notes ahead and tuck one in each envelope.</p>"
  ],
  "key": "vpink-20"
 },
 {
  "n": 21,
  "title": "Spread a Pink Floor Picnic",
  "paras": [
   "<p>A floor picnic feels romantic and relaxed.</p>",
   "<p>A pink floor picnic has velvet cushions, roses, candles, strawberries and two glasses of pink drink here.</p>",
   "<p>Use cushions and a low table.</p>"
  ],
  "key": "vpink-21"
 },
 {
  "n": 22,
  "title": "Pack a Gingham Picnic on the Lawn",
  "paras": [
   "<p><strong>A gingham blanket is the classic picnic base.</strong></p>",
   "<p>A pink gingham blanket has a wicker basket, fluffy pink pillows and a tray of strawberry heart sandwiches here.</p>",
   "<p>Cut sandwiches with a heart cutter.</p>"
  ],
  "key": "vpink-22"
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
<p>Pink can look sweet or sophisticated; the difference is how many shades you use.</p>
<p>Stick to blush, rose and one deeper accent, and the whole home feels romantic.</p>
<p>These 22 ideas cover mantels, bedrooms, tables and outdoor spaces, with the pairings that keep pink looking grown-up.</p>
${photo("hero")}

<h2>Five Rules for Pink Decor That Feels Elegant</h2>
<p><strong>Use three shades.</strong> Blush, rose and a deeper berry look layered.</p>
<p><strong>Add a neutral.</strong> Cream, white or wood keeps pink from taking over.</p>
<p><strong>Include one metal.</strong> Gold or brass adds warmth.</p>
<p><strong>Repeat the color.</strong> Echo the pink in at least three places.</p>
<p><strong>Choose one real flower.</strong> Fresh roses or tulips make pink look natural.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Pink Decor Mistakes (and Fixes)</h2>
<p><strong>Using only hot pink.</strong> Mix softer blush shades with it.</p>
<p><strong>Skipping neutrals.</strong> Add cream or wood to balance it.</p>
<p><strong>Matching everything.</strong> Vary the textures, not just the color.</p>
<p><strong>Overdoing hearts.</strong> Use hearts in a few places and plain pieces elsewhere.</p>
<p>Pick three pinks and one neutral, and repeat them in every room you decorate. That restraint keeps the look romantic, not sugary.</p>
`;

module.exports = { body };
