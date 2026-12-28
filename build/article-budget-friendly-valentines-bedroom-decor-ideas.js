// Body content for "21 Budget-Friendly Valentine's Bedroom Decor Ideas That Look Planned". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "budget-friendly-valentines-bedroom-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "budget-friendly-valentines-bedroom-decor-ideas-products";

const PHOTOS = {
 "vbbed-01": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4603312253709276480/",
  "label": "Build a Paper Heart Wall Mosaic",
  "alt": "Wall mosaic of folded paper hearts in shades from pale pink to deep red above a bed"
 },
 "hero": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4603312253709276480/",
  "label": "Build a Paper Heart Wall Mosaic",
  "alt": "Wall mosaic of folded paper hearts in shades from pale pink to deep red above a bed"
 },
 "vbbed-02": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1065382855654811285/",
  "label": "Hang Paper Heart Chains",
  "alt": "Long chains of interlocking pink and red paper hearts hanging against a bedroom wall"
 },
 "vbbed-03": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1142014418050307145/",
  "label": "Hang a Ceiling Garland with Honeycomb Balls",
  "alt": "Garland of red and pink hearts, pink honeycomb balls, and balloons hanging from a bedroom ceiling with fairy lights"
 },
 "vbbed-04": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/17873729765589235/",
  "label": "Make a Felt Rose Wreath and Macramé Heart",
  "alt": "Wall display with a wreath of rolled red and white felt roses, a macrame heart hanging, and a frame with hearts"
 },
 "vbbed-05": {
  "w": 1000,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/884394445591137117/",
  "label": "Mount an Envelope Love Note Board",
  "alt": "Wire grid on the wall holding red and pink paper envelopes and hearts with a box of roses underneath"
 },
 "vbbed-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/851110029627222771/",
  "label": "Wrap Wire Hearts in Fairy Lights",
  "alt": "Three heart shapes made of wire and lights hanging above a bed with pink bedding"
 },
 "vbbed-07": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/13088655162926974/",
  "label": "Lean a Ladder with Balloons",
  "alt": "Corner with a decorative ladder, red heart balloons on the wall, candles, and a woven basket on a fluffy rug"
 },
 "vbbed-08": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/269090146482187247/",
  "label": "Decorate a White Tree with Hearts",
  "alt": "White tree with fairy lights and red and pink hearts hanging from the branches beside a sofa"
 },
 "vbbed-09": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/4608026940312536896/",
  "label": "Hang a Heart Garland by the Window",
  "alt": "Bed with a heart garland on the wall, heart pillows, candles on the nightstand, and a jute rug"
 },
 "vbbed-10": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/3166662234267859/",
  "label": "Hang a Heart Wreath and Scatter Petals",
  "alt": "Bed with red and cream blankets, a heart-shaped wreath on the wall, and scattered petals on the rug"
 },
 "vbbed-11": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/1103804189971787776/",
  "label": "Light the Headboard with Pink Bedding",
  "alt": "Bed with blush bedding and pillows, fairy lights along the headboard, and candles at sunset"
 },
 "vbbed-12": {
  "w": 736,
  "h": 1277,
  "pin": "https://www.pinterest.com/pin/963348176544447754/",
  "label": "Mix Heart Pillows with a Red Blanket",
  "alt": "Bed with pink and red heart pillows, a red blanket, framed heart prints, and candles on the nightstand"
 },
 "vbbed-13": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1136807130982452713/",
  "label": "Make a Petal Heart on the Bedspread",
  "alt": "White bed with a heart made of rose petals on a red blanket, red heart pillows, and fairy lights"
 },
 "vbbed-14": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/888405464011465999/",
  "label": "Drape a Red Knit Throw",
  "alt": "Bed with a red knit throw, heart pillows, and a string of lights with a heart garland above the headboard"
 },
 "vbbed-15": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/162129655330367827/",
  "label": "Line Roses and Candles on the Bed",
  "alt": "Bed with a row of roses and pillar candles on the covers, a tufted headboard, and warm side lamps"
 },
 "vbbed-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/279152876900414639/",
  "label": "Hang Glowing Hearts on the Wall",
  "alt": "Wall with a grid of glowing red heart lights above a bed with pink pillows"
 },
 "vbbed-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1149121661220348599/",
  "label": "Build a Photo Grid with Fairy Lights",
  "alt": "Wire grid on the wall holding photos with fairy lights, plants on a shelf, and pink roses by the bed"
 },
 "vbbed-18": {
  "w": 765,
  "h": 957,
  "pin": "https://www.pinterest.com/pin/1083326885406891318/",
  "label": "Serve Breakfast in Bed",
  "alt": "Wooden tray on a bed with champagne, two cups, red roses, and chocolates among scattered petals"
 },
 "vbbed-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/851110029627137218/",
  "label": "Style a Nightstand with a Rose Vase",
  "alt": "Large vase of red roses on a nightstand beside candles, a small gift, and a Valentine's card"
 },
 "vbbed-20": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/958351995706215979/",
  "label": "Fill a Jar with Candy Hearts",
  "alt": "Mason jar filled with red and pink candy hearts with a white ribbon and a wooden heart tag"
 },
 "vbbed-21": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/281543725528143/",
  "label": "Hang Single Roses from Balloons",
  "alt": "White balloons on the ceiling with single red roses hanging on ribbons above a bed with a bouquet"
 }
};

const PRODUCTS = {
 "vbbed-01": [
  {
   "asin": "B0G6ZS6J7L",
   "title": "25 Sheets 5 Pink Colors Cardstock 250gsm/92lb Construction Paper 8.5\"x11\"",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DN5R8J52",
   "title": "D-NYX Double Sided Tape Adhesive Dots Stickers Removable Round Putty",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-02": [
  {
   "asin": "B0G5896VG7",
   "title": "BOUBONI 600 Pieces Valentine's Day Paper Chains Paper Strips 1 x 7",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B079ZV4V3C",
   "title": "Amazon Basics Office Stapler with 1000 Staples, 25 Sheet Capacity, Non-Slip, Black",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-03": [
  {
   "asin": "B0CNRHTF27",
   "title": "Valentines Day Decorations - Red Felt Heart Garland Hanging String",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FN72BVFL",
   "title": "Pink Paper Honeycomb Balls,6 and 10 inch Hanging Tissue Pompoms,12 Pack Party Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-04": [
  {
   "asin": "B0DHL2MLY9",
   "title": "XSEINO 13 Rolls 8\"x35\" 1.4mm Thick Soft Felt Fabric Sheet 13 Assorted",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D3BSFWVV",
   "title": "FGDTREE Elegant Macrames Woven Wall Hangings Tapestrys Tassels Cotton",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-05": [
  {
   "asin": "B07ZK2HZPX",
   "title": "Kakivan Wire Wall Grid Panel for Photo Display",
   "w": 500,
   "h": 462
  },
  {
   "asin": "B09JK4CC3M",
   "title": "120 Pack Mini Envelopes Pink Small Envelopes Tiny Pocket with Gummed",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-06": [
  {
   "asin": "B0196H75KA",
   "title": "Lighting EVER Fairy Lights Plug in, 33ft 100 LED String Lights with Switch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CYXF6Q1S",
   "title": "Wanowa Wire Hangers Bulk 16\" Caped Clothing Hangers for Dry Cleaners or Home (Heart, 50)",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-07": [
  {
   "asin": "B0CCYSBM36",
   "title": "5-Tier Blanket Ladder Wooden, 5.3FT(63'') Blanket Quilt Holder Rack Decorative Ladders",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B096RKCLFV",
   "title": "10Pcs Red Heart Balloons 18 Inch Foil Red Heart Shaped Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-08": [
  {
   "asin": "B0DYY2V5PT",
   "title": "200 Pieces Hearts Cutouts Paper Heart Shapes 4 Inch Red Pink Heart",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BHP6FTDG",
   "title": "Geyee 108 Pcs 3.5 Inch Paper Hearts Cut Outs for Bulletin Board(Multicolor)",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-09": [
  {
   "asin": "B0821ZYMVC",
   "title": "Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D266SGW",
   "title": "Vinkor Flameless Candles Battery Operated Candles Real Wax Pillar LED",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-10": [
  {
   "asin": "B0HPM838XY",
   "title": "Lslefu 20-Inch Valentine's Day Heart Wreath for Front Door",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08F9NG19H",
   "title": "VKshop 4500 Pack Red Rose Petals,Artificial Roses Flower Petals",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-11": [
  {
   "asin": "B0C4L3HJTM",
   "title": "Weigelia Pink Comforter Set Queen Size, All Season Lightweight Bedding Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B7JTK189",
   "title": "BEDELITE Fleece Queen Comforter Set, Fluffy Bed Set, Pink",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-12": [
  {
   "asin": "B0H79Q6DR7",
   "title": "3 Pcs Valentine's Day Heart Throw Pillows, Flocked Velvet, Ruffled Style",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B6RJTL4G",
   "title": "Red Fleece Plush Throw Blanket 50\"x60\"for Couch Sofa Fuzzy Cozy Flannel",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-13": [
  {
   "asin": "B0DK8DC5RG",
   "title": "Valentines Day Decorations 3 Plush Ribbed Valentines Heart Throw Pillows",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G5N8SH7V",
   "title": "Anwyll 3000Pcs Dark-Red Rose Petals - Artificial Faux Flowers Fake",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-14": [
  {
   "asin": "B0DJ7451WW",
   "title": "Bigacogo Chunky Knit Throw Blanket for Couch, 40x60 inches, Red",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FFH6DF7D",
   "title": "Wucidici Burgundy Heart Throw Pillow, Decorative Faux Fur Pillows for Bed",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-15": [
  {
   "asin": "B07MGH8QN5",
   "title": "Flojery 10pcs Artificial Rose Flowers Long Stem Fake Silk Roses",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BW33BV1T",
   "title": "Nimiko Flameless Candles with Remote, Battery Operated Flickering Flameless Candles",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-16": [
  {
   "asin": "B07K1YP7QY",
   "title": "BOHON Valentine Day Decorations 13 ft 40 LEDs String Lights with Remote",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00004Z4CP",
   "title": "ScotchBlue Original Multi-Surface Painters Tape, 1 Inch Wide (0.94 in. x 60 Yds), 1 Roll",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-17": [
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B9JLBQDL",
   "title": "C&AHOME Photo Wall Display Set of 2, Wall Grid Panel, 17.7\" x 25.6\", Black",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-18": [
  {
   "asin": "B0DN6HH7TQ",
   "title": "Fibogollo 2 Pack Bamboo Bed Tray Table with Folding Legs,Breakfast",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B06XG2DPFC",
   "title": "CODE FLORIST 2200 PCS Dark-Red Silk Rose Petals for Romantic",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-19": [
  {
   "asin": "B078YZ3DP8",
   "title": "Royal Imports Glass Cylinder Flower Vase 12\" Tall, 6\" Opening, Clear",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B087LWMBHK",
   "title": "Tifuly 12pcs Red Roses Artificial Flowers,Realistic Long Stem Fake",
   "w": 500,
   "h": 500
  }
 ],
 "vbbed-20": [
  {
   "asin": "B0CYGR9SRT",
   "title": "Showvigor 2 Pack Regular Mouth Mason Jars 16oz Glass Canning Jars",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GFPNGDG1",
   "title": "Valentine's Candy Conversation Hearts Bulk, 2 Lbs",
   "w": 373,
   "h": 500
  }
 ],
 "vbbed-21": [
  {
   "asin": "B0D4PGG32S",
   "title": "White Balloons 12 inch, White Latex 50pcs Party Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00YY0B2DG",
   "title": "LG LOUIS GARDEN Red Rose Artificial Flowers",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Build a Paper Heart Wall Mosaic",
  "paras": [
   "<p>A mosaic of hearts turns paper into a headboard.</p>",
   "<p>Folded paper hearts in shades from pale pink to deep red cover the wall above a bed here.</p>",
   "<p>Fold all hearts from the same square and tape in rows with removable tape.</p>"
  ],
  "key": "vbbed-01"
 },
 {
  "n": 2,
  "title": "Hang Paper Heart Chains",
  "paras": [
   "<p><strong>Chains are the easiest craft for a big effect.</strong></p>",
   "<p>Long chains of interlocking pink and red paper hearts hang against a bedroom wall here.</p>",
   "<p>Hang chains in different lengths for movement.</p>"
  ],
  "key": "vbbed-02"
 },
 {
  "n": 3,
  "title": "Hang a Ceiling Garland with Honeycomb Balls",
  "paras": [
   "<p>A ceiling garland fills the empty space above the bed.</p>",
   "<p>Red and pink hearts, honeycomb balls and balloons hang from a bedroom ceiling here.</p>",
   "<p>Use clear tape or small hooks and vary the heights.</p>"
  ],
  "key": "vbbed-03"
 },
 {
  "n": 4,
  "title": "Make a Felt Rose Wreath and Macramé Heart",
  "paras": [
   "<p>Felt roses look handmade and soft.</p>",
   "<p>A wreath of rolled red and white felt roses hangs with a macramé heart beside a frame here. Roll felt strips into roses and glue them on a wreath base.</p>"
  ],
  "key": "vbbed-04"
 },
 {
  "n": 5,
  "title": "Mount an Envelope Love Note Board",
  "paras": [
   "<p>A grid is an easy way to display notes.</p>",
   "<p>A wire grid holds red and pink envelopes and hearts above a box of roses here. Tuck small notes in the envelopes and clip them to the grid.</p>"
  ],
  "key": "vbbed-05"
 },
 {
  "n": 6,
  "title": "Wrap Wire Hearts in Fairy Lights",
  "paras": [
   "<p><strong>Glowing hearts work as a headboard.</strong></p>",
   "<p>Three heart shapes made of wire and lights hang above a bed with pink bedding here.</p>",
   "<p>Shape wire hearts and wind a string of lights around each.</p>"
  ],
  "key": "vbbed-06"
 },
 {
  "n": 7,
  "title": "Lean a Ladder with Balloons",
  "paras": [
   "<p>A decorative ladder makes a corner look styled.</p>",
   "<p>A decorative ladder stands with red heart balloons on the wall, candles and a woven basket on a floor here.</p>",
   "<p>Hang a throw over the ladder and place the basket below.</p>"
  ],
  "key": "vbbed-07"
 },
 {
  "n": 8,
  "title": "Decorate a White Tree with Hearts",
  "paras": [
   "<p>A small tree is a calm focal point.</p>",
   "<p>A white tree with fairy lights and red and pink hearts stands beside a sofa here.</p>",
   "<p>Clip hearts on the branches with tiny wire loops.</p>"
  ],
  "key": "vbbed-08"
 },
 {
  "n": 9,
  "title": "Hang a Heart Garland by the Window",
  "paras": [
   "<p>A garland ties a bed to the window.</p>",
   "<p>A heart garland hangs on the wall behind a bed with heart pillows, candles and a jute rug here.</p>",
   "<p>Keep the garland low so it's visible from the bed.</p>"
  ],
  "key": "vbbed-09"
 },
 {
  "n": 10,
  "title": "Hang a Heart Wreath and Scatter Petals",
  "paras": [
   "<p>A single wreath is enough. A bed has red and cream blankets and a heart-shaped wreath on the wall with petals on the rug here.</p>",
   "<p><strong>Quick tip:</strong> Scatter petals only on the rug, not the bed.</p>"
  ],
  "key": "vbbed-10"
 },
 {
  "n": 11,
  "title": "Light the Headboard with Pink Bedding",
  "paras": [
   "<p>Soft bedding and a string of lights do a lot.</p>",
   "<p>A bed has blush bedding and pillows with fairy lights along the headboard and candles at sunset here.</p>",
   "<p>Tape lights behind the headboard for a glow.</p>"
  ],
  "key": "vbbed-11"
 },
 {
  "n": 12,
  "title": "Mix Heart Pillows with a Red Blanket",
  "paras": [
   "<p><strong>Pillows and a blanket change the bed in minutes.</strong></p>",
   "<p>A bed has pink and red heart pillows, a red blanket, framed heart prints and candles here.</p>",
   "<p>Use two heart pillows and the rest in solid colors.</p>"
  ],
  "key": "vbbed-12"
 },
 {
  "n": 13,
  "title": "Make a Petal Heart on the Bedspread",
  "paras": [
   "<p>A petal heart is the classic.</p>",
   "<p>A white bed has a heart made of rose petals on a red blanket with red heart pillows and fairy lights here.</p>",
   "<p>Outline the heart with string first and fill it in.</p>"
  ],
  "key": "vbbed-13"
 },
 {
  "n": 14,
  "title": "Drape a Red Knit Throw",
  "paras": [
   "<p>A throw adds color and warmth.</p>",
   "<p>A bed has a red knit throw, heart pillows and a string of lights with a heart garland above the headboard here. Fold the throw across the foot of the bed.</p>"
  ],
  "key": "vbbed-14"
 },
 {
  "n": 15,
  "title": "Line Roses and Candles on the Bed",
  "paras": [
   "<p>A row of roses makes the bed look set.</p>",
   "<p>A bed has a row of roses and pillar candles on the covers with a tufted headboard and side lamps here. Use LED pillar candles and keep roses on a tray.</p>"
  ],
  "key": "vbbed-15"
 },
 {
  "n": 16,
  "title": "Hang Glowing Hearts on the Wall",
  "paras": [
   "<p><strong>A grid of glowing hearts is a ready-made headboard.</strong></p>",
   "<p>A wall holds a grid of glowing red heart lights above a bed with pink pillows here.</p>",
   "<p>Use battery lights and place them in a neat grid.</p>"
  ],
  "key": "vbbed-16"
 },
 {
  "n": 17,
  "title": "Build a Photo Grid with Fairy Lights",
  "paras": [
   "<p>A photo wall tells your story.</p>",
   "<p>A wire grid holds photos and fairy lights with plants on a shelf and pink roses by the bed here.</p>",
   "<p>Clip photos with mini pins and weave lights through the grid.</p>"
  ],
  "key": "vbbed-17"
 },
 {
  "n": 18,
  "title": "Serve Breakfast in Bed",
  "paras": [
   "<p>A tray is a gift in itself.</p>",
   "<p>A wooden tray on a bed holds champagne, two cups, red roses and chocolates among petals here.</p>",
   "<p>Prepare the tray in advance so it's ready when they wake.</p>"
  ],
  "key": "vbbed-18"
 },
 {
  "n": 19,
  "title": "Style a Nightstand with a Rose Vase",
  "paras": [
   "<p>A nightstand is the easiest place to add a gift.</p>",
   "<p>A large vase of red roses sits beside candles, a small gift and a Valentine's card here.</p>",
   "<p>Put the card in front so it's the first thing seen.</p>"
  ],
  "key": "vbbed-19"
 },
 {
  "n": 20,
  "title": "Fill a Jar with Candy Hearts",
  "paras": [
   "<p>Candy hearts add color and a little sweetness. A mason jar of red and pink candy hearts has a white ribbon and a wooden heart tag here.</p>",
   "<p><strong>Quick tip:</strong> Choose a jar with a wide mouth and fill it to the top.</p>"
  ],
  "key": "vbbed-20"
 },
 {
  "n": 21,
  "title": "Hang Single Roses from Balloons",
  "paras": [
   "<p>Roses hanging above the bed feel romantic.</p>",
   "<p>White balloons on the ceiling hold single red roses on ribbons above a bed with a bouquet here.</p>",
   "<p>Use helium balloons and tie each rose on a ribbon.</p>"
  ],
  "key": "vbbed-21"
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
<p>A Valentine's bedroom works when everything points at the bed.</p>
<p>Paper, lights and a handful of roses do the job for very little money.</p>
<p>These 21 ideas cover walls, ceilings, bedding, lights and little gifts, with the low-cost tricks behind each.</p>
${photo("hero")}

<h2>Five Rules for a Budget Valentine's Bedroom</h2>
<p><strong>Focus on the bed wall.</strong> It's what you see when you walk in.</p>
<p><strong>Use soft light.</strong> Fairy lights and LED candles flatter any decor.</p>
<p><strong>Limit the palette.</strong> Red, blush and cream.</p>
<p><strong>Keep surfaces clear.</strong> Leave the nightstands for candles and one vase.</p>
<p><strong>Choose reusable pieces.</strong> Pillows, garlands and lights can come out again.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Budget Bedroom Mistakes (and Fixes)</h2>
<p><strong>Putting real candles near fabric.</strong> Use LED candles.</p>
<p><strong>Overfilling the bed.</strong> Leave enough room to sleep.</p>
<p><strong>Scattering petals everywhere.</strong> Keep them to one heart or one path.</p>
<p><strong>Using sticky tape on paint.</strong> Use removable tape or adhesive strips.</p>
<p>Choose the wall above the bed, add lights, then stop. A single well-lit focal point is what makes the room look planned.</p>
`;

module.exports = { body };
