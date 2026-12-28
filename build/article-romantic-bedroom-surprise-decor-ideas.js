// Body content for "20 Cute Bedroom Decor Ideas for a Romantic Valentine's Surprise". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "romantic-bedroom-surprise-decor-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "romantic-bedroom-surprise-decor-ideas-products";

const PHOTOS = {
 "vrbs-01": {
  "w": 960,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/263038434482890815/",
  "label": "Shape a Heart of Petals on a White Bed",
  "alt": "White bed with a heart made of red rose petals, candles on the floor, and a glass of wine"
 },
 "hero": {
  "w": 960,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/263038434482890815/",
  "label": "Shape a Heart of Petals on a White Bed",
  "alt": "White bed with a heart made of red rose petals, candles on the floor, and a glass of wine"
 },
 "vrbs-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/787848528612039528/",
  "label": "Glow a Heart of Tea Lights on the Bedspread",
  "alt": "Bed covered with rose petals and a glowing heart made of small lights, with heart pillows and candles"
 },
 "vrbs-03": {
  "w": 832,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/972988694493572168/",
  "label": "Line the Room with Balloons, Petals and Candles",
  "alt": "Bedroom with red and pink balloons, a carpet of red petals, and candles leading to a bed with a red heart"
 },
 "vrbs-04": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/571605377726698874/",
  "label": "Set Out a Champagne Tray",
  "alt": "Silver tray on a bed with a champagne bottle, two glasses, roses, and pillar candles among petals"
 },
 "vrbs-05": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/985162487544161688/",
  "label": "Place Strawberries and Candles by the Bed",
  "alt": "Gold side tables with candles, champagne flutes, strawberries, and pink roses beside a tufted bed"
 },
 "vrbs-06": {
  "w": 736,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/934637728927398382/",
  "label": "Drape Red Velvet and Hang Petals",
  "alt": "Bed with red velvet bedding, petal strands hanging from sheer curtains, and candles on the floor"
 },
 "vrbs-07": {
  "w": 882,
  "h": 1212,
  "pin": "https://www.pinterest.com/pin/508554982939204049/",
  "label": "Float a Ceiling of Red Balloons",
  "alt": "Cluster of red balloons on the ceiling with long ribbons above a bed with a petal heart and heart foil balloons"
 },
 "vrbs-08": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/321514860917761792/",
  "label": "Tie a Balloon Bouquet with a Handwritten Note",
  "alt": "Bouquet of clear confetti balloons tied with a pink ribbon above a bed with a petal heart"
 },
 "vrbs-09": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1089589703632771244/",
  "label": "Arch Balloons over the Headboard",
  "alt": "Bed with a pink, red, and white balloon arch above it, heart pillows, a teddy bear, and wrapped gifts"
 },
 "vrbs-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/719309371778067279/",
  "label": "Style Pink Gifts and a Curtain of Lights",
  "alt": "Bed with pink wrapped gifts, a bouquet of pink roses, heart foil balloons, and a curtain of fairy lights"
 },
 "vrbs-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/947655946617156692/",
  "label": "Spell LOVE in Boxes of Balloons",
  "alt": "Four white boxes spelling LOVE filled with red and gold balloons on a bed with roses and candles"
 },
 "vrbs-12": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/562738915963823061/",
  "label": "Wrap a Canopy in Lights and Roses",
  "alt": "Four-poster bed with sheer white canopy draped in fairy lights, roses on top, and petals on the floor"
 },
 "vrbs-13": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1121396376008290030/",
  "label": "Set a Tray of Roses and Candles",
  "alt": "White bed with red and pink pillows, a pink knit blanket, and a woven tray with roses and candles"
 },
 "vrbs-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/522347256804565080/",
  "label": "Pile on Fluffy Heart Pillows",
  "alt": "Bed with fluffy red and pink heart pillows, a bouquet of red roses, and heart decorations behind"
 },
 "vrbs-15": {
  "w": 236,
  "h": 277,
  "pin": "https://www.pinterest.com/pin/4603875198077743680/",
  "label": "Hang Heart Garlands Around the Room",
  "alt": "Bedroom with garlands of red hearts hanging from the ceiling and walls, and a heart wreath above the bed"
 },
 "vrbs-16": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/974747913097598623/",
  "label": "Set Roses and Chocolates on the Nightstand",
  "alt": "Nightstand with a vase of red roses, two red candles, and a small dish of chocolates beside a lamp"
 },
 "vrbs-17": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/675680750391512000/",
  "label": "Place a Chocolate Box on a Pink Bed",
  "alt": "Wooden board with chocolates and a pink gift box tied with a ribbon beside a vase of roses on a bed"
 },
 "vrbs-18": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/873346552765360643/",
  "label": "Make a Photo Heart with Fairy Lights",
  "alt": "Wall with a large heart made of photos and notes outlined in fairy lights, with ivy hanging above"
 },
 "vrbs-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/551409548151338495/",
  "label": "Cover the Wall and Bed with Notes",
  "alt": "Bed covered with petals and handwritten notes under a wall of pinned notes, with a shelf and fairy lights"
 },
 "vrbs-20": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/381046818492011640/",
  "label": "Serve Heart Pancakes with a Blank Card",
  "alt": "Wooden breakfast tray on a bed with heart-shaped pancakes, berries, coffee, a blank card, and red roses"
 }
};

const PRODUCTS = {
 "vrbs-01": [
  {
   "asin": "B0GQ2WBP4M",
   "title": "Sukh 12oz Dried Rose Petals - Red Pink Flower Petals for Soap Candle Crafts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07K7RF81J",
   "title": "Nancia 100PACK Flameless LED Tea Lights Candles Battery-Powered",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-02": [
  {
   "asin": "B0D4DPFF8Q",
   "title": "Candlium LED Tea Lights - 12 Pack Flameless Battery Operated Candles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H79Q6DR7",
   "title": "3 Pcs Valentine's Day Heart Throw Pillows, Flocked Velvet, Ruffled Style",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-03": [
  {
   "asin": "B0B67YFYZQ",
   "title": "Roomsily Flameless Battery Operated Flickering Candles:3PACK Red Real",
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
 "vrbs-04": [
  {
   "asin": "B0GWLQWYRZ",
   "title": "Silver Serving Tray with Handles Silver Platter Silver Trays for Serving",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B078JLQJJR",
   "title": "JoyJolt Champagne Glasses Layla Collection, Set of 4",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-05": [
  {
   "asin": "B0H7X86JWN",
   "title": "TrueyEssence Gold Nesting Tables",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CMRZMWV8",
   "title": "KooK Stemless Champagne Flutes Glass, Mimosa & Champagne Glasses, 9.5 oz",
   "w": 500,
   "h": 458
  }
 ],
 "vrbs-06": [
  {
   "asin": "B0HMHVZCQM",
   "title": "Ivellow Velvet Duvet Cover Queen Set, 3 Pcs Red, Zipper Corner Ties",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B3544GYM",
   "title": "OWENIE White Sheer Curtains 84 inches Long 2 Panels Set for Living Room",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-07": [
  {
   "asin": "B0H4QXVNGY",
   "title": "SHIME NUNU Red Latex Balloons 12 Inch 100 Pack Birthday Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07KJZD5KK",
   "title": "BEISHIDA 500 Yards Silver Ribbon Curling Crimped",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-08": [
  {
   "asin": "B0HBX6CXYM",
   "title": "GLINTARI 12 Inch Clear Confetti Balloons, 50 Count, Rose Gold",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H6WT71RK",
   "title": "6 PCS White Balloon Weights Helium Balloon Weights with 6 Rolls Ribbon",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-09": [
  {
   "asin": "B0GQM5T8B5",
   "title": "Red Cherry Balloon Garland Arch Kit",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CKSP67DY",
   "title": "XVTRU Hot Pink Heart Pillows, Cute Heart Decorative Pillow",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-10": [
  {
   "asin": "B0HH7FSMW7",
   "title": "RUSPEPA Pink Valentines Day Wrapping Paper Roll, Gold Foil Red Heart Design",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FFTTRTBW",
   "title": "Geettcaifu 12 Pcs 18 Inch Pink Heart Foil Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-11": [
  {
   "asin": "B0DQC2H9PN",
   "title": "4 Pieces Love Transparent Balloons Boxes with Letters, Valentine’s Day Balloon Box",
   "w": 422,
   "h": 500
  },
  {
   "asin": "B0DMVRLC72",
   "title": "60pcs Red and Gold Balloons 12inch with Confetti Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-12": [
  {
   "asin": "B01EW8F9AQ",
   "title": "NICETOWN Sheer Canopy Bed Curtains Panels 216 - Home Decoration Sheer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BM7KJ56G",
   "title": "Linentalks Sheer Canopy Bed Curtains for King, Queen, Full and Twin Bed",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-13": [
  {
   "asin": "B0DNDTS6N6",
   "title": "Coffee Table Tray Round Rattan Ottoman Tray Woven Serving Trays",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DY76NZZP",
   "title": "Soft Chunky Knit Throw Blanket for Couch, Cozy Warm Knitted Blankets",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-14": [
  {
   "asin": "B0FFH6DF7D",
   "title": "Wucidici Burgundy Heart Throw Pillow, Decorative Faux Fur Pillows for Bed",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F9YG8D8H",
   "title": "Auihiay 60Pcs Red Roses Artificial Flowers, Faux Roses, Velvet Silk",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-15": [
  {
   "asin": "B0HKRBVDL2",
   "title": "Valentines Day Decorations, Red Hearts Garland Banner,Valentines Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09X2LFWGX",
   "title": "DKHDBD Adhesive Hooks 32 Pack 33lb Transparent Reusable Removable",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-16": [
  {
   "asin": "B0FMN4LVRG",
   "title": "Stonebriar Unscented Pillar Candles",
   "w": 500,
   "h": 352
  },
  {
   "asin": "B0H74T1S66",
   "title": "5 Pcs Mini Glass Rose Bouquet with Vase Tiny Artificial Flowers Lady Gift",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-17": [
  {
   "asin": "B08VJJQDPT",
   "title": "Whitman's Valentines Sampler Heart, 10.3 Ounce",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DW2ZWNBK",
   "title": "Jutieuo Pink Ribbon 1-1/2 Inch x 100 Yards, Satin Ribbon",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-18": [
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0196H75KA",
   "title": "Lighting EVER Fairy Lights Plug in, 33ft 100 LED String Lights with Switch",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-19": [
  {
   "asin": "B0G7F1Q8DV",
   "title": "60 Blank Note Cards And Envelopes, DIY Love Notes Valentines Day Gifts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
   "w": 500,
   "h": 500
  }
 ],
 "vrbs-20": [
  {
   "asin": "B0000DDVWK",
   "title": "Norpro Nonstick Heart Pancake/Egg Rings, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DN6HH7TQ",
   "title": "Fibogollo 2 Pack Bamboo Bed Tray Table with Folding Legs,Breakfast",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Shape a Heart of Petals on a White Bed",
  "paras": [
   "<p>A petal heart is the classic bedroom surprise.</p>",
   "<p>A white bed has a heart of red rose petals, candles on the floor and a glass of wine here.</p>",
   "<p>Outline the heart with string first and fill it in.</p>"
  ],
  "key": "vrbs-01"
 },
 {
  "n": 2,
  "title": "Glow a Heart of Tea Lights on the Bedspread",
  "paras": [
   "<p><strong>A glowing heart makes the bed the center.</strong></p>",
   "<p>A bed has rose petals and a glowing heart of small lights with heart pillows and candles here.</p>",
   "<p>Use LED tea lights to keep it safe.</p>"
  ],
  "key": "vrbs-02"
 },
 {
  "n": 3,
  "title": "Line the Room with Balloons, Petals and Candles",
  "paras": [
   "<p>An aisle sets the mood before they reach the bed.</p>",
   "<p>A bedroom has red and pink balloons, a carpet of red petals and candles leading to a bed here.</p>",
   "<p>Keep the path clear by lining petals along the edges.</p>"
  ],
  "key": "vrbs-03"
 },
 {
  "n": 4,
  "title": "Set Out a Champagne Tray",
  "paras": [
   "<p>A tray is the easiest way to add luxury.</p>",
   "<p>A silver tray holds a champagne bottle, two glasses, roses and pillar candles among petals here. Chill the bottle just before they arrive.</p>"
  ],
  "key": "vrbs-04"
 },
 {
  "n": 5,
  "title": "Place Strawberries and Candles by the Bed",
  "paras": [
   "<p>Side tables make an easy dessert spot.</p>",
   "<p>Gold side tables hold candles, champagne flutes, strawberries and pink roses beside a tufted bed here. Set strawberries on a plate and keep them cold.</p>"
  ],
  "key": "vrbs-05"
 },
 {
  "n": 6,
  "title": "Drape Red Velvet and Hang Petals",
  "paras": [
   "<p><strong>Red velvet gives a bedroom drama.</strong></p>",
   "<p>A bed has red velvet bedding, petal strands hanging from sheer curtains and candles on the floor here.</p>",
   "<p>Thread petals on fishing line to hang from the curtain.</p>"
  ],
  "key": "vrbs-06"
 },
 {
  "n": 7,
  "title": "Float a Ceiling of Red Balloons",
  "paras": [
   "<p>Balloons on the ceiling fill the empty space.</p>",
   "<p>A cluster of red balloons on the ceiling has long ribbons above a bed with a petal heart and heart foil balloons here.</p>",
   "<p>Use helium and long ribbons.</p>"
  ],
  "key": "vrbs-07"
 },
 {
  "n": 8,
  "title": "Tie a Balloon Bouquet with a Handwritten Note",
  "paras": [
   "<p>Clear balloons make a bed look light.</p>",
   "<p>A bouquet of clear confetti balloons is tied with pink ribbon above a bed with a petal heart here.</p>",
   "<p>Put a small note on the ribbon.</p>"
  ],
  "key": "vrbs-08"
 },
 {
  "n": 9,
  "title": "Arch Balloons over the Headboard",
  "paras": [
   "<p>A balloon arch frames the bed.</p>",
   "<p>A bed has a pink, red and white balloon arch above it with heart pillows, a teddy bear and wrapped gifts here.</p>",
   "<p>Build the arch on a strip so it holds its shape.</p>"
  ],
  "key": "vrbs-09"
 },
 {
  "n": 10,
  "title": "Style Pink Gifts and a Curtain of Lights",
  "paras": [
   "<p>Gifts and lights make a bed look festive. A bed has pink wrapped gifts, a bouquet of pink roses, heart foil balloons and a curtain of fairy lights here.</p>",
   "<p><strong>Quick tip:</strong> Hang the lights behind the headboard.</p>"
  ],
  "key": "vrbs-10"
 },
 {
  "n": 11,
  "title": "Spell LOVE in Boxes of Balloons",
  "paras": [
   "<p>Letter boxes are a great photo moment.</p>",
   "<p>Four white boxes spell LOVE and hold red and gold balloons on a bed with roses and candles here.</p>",
   "<p>Use boxes with lids and fill each with balloons.</p>"
  ],
  "key": "vrbs-11"
 },
 {
  "n": 12,
  "title": "Wrap a Canopy in Lights and Roses",
  "paras": [
   "<p><strong>A canopy bed feels instantly romantic.</strong></p>",
   "<p>A four-poster bed has a sheer white canopy draped in fairy lights, roses on top and petals on the floor here.</p>",
   "<p>Use faux roses on the canopy so they last.</p>"
  ],
  "key": "vrbs-12"
 },
 {
  "n": 13,
  "title": "Set a Tray of Roses and Candles",
  "paras": [
   "<p>A tray gathers everything in one place.</p>",
   "<p>A white bed has red and pink pillows, a pink knit blanket and a woven tray with roses and candles here.</p>",
   "<p>Use a woven tray and keep candles LED.</p>"
  ],
  "key": "vrbs-13"
 },
 {
  "n": 14,
  "title": "Pile on Fluffy Heart Pillows",
  "paras": [
   "<p>Pillows add softness and color.</p>",
   "<p>A bed has fluffy red and pink heart pillows and a bouquet of red roses with heart decorations behind here. Use two heart pillows and several solids.</p>"
  ],
  "key": "vrbs-14"
 },
 {
  "n": 15,
  "title": "Hang Heart Garlands Around the Room",
  "paras": [
   "<p>Garlands pull the whole room together.</p>",
   "<p>A bedroom has garlands of red hearts hanging from the ceiling and walls with a heart wreath above the bed here. Hang garlands in a loop around the bed wall.</p>"
  ],
  "key": "vrbs-15"
 },
 {
  "n": 16,
  "title": "Set Roses and Chocolates on the Nightstand",
  "paras": [
   "<p><strong>A nightstand is a quiet place for a gift.</strong></p>",
   "<p>A nightstand has a vase of red roses, two red candles and a small dish of chocolates beside a lamp here.</p>",
   "<p>Place a small card in front of the vase.</p>"
  ],
  "key": "vrbs-16"
 },
 {
  "n": 17,
  "title": "Place a Chocolate Box on a Pink Bed",
  "paras": [
   "<p>A wrapped box on the bed is the first thing they open.</p>",
   "<p>A wooden board holds chocolates and a pink gift box tied with ribbon beside a vase of roses on a bed here.</p>",
   "<p>Put the gift in the center of the bed.</p>"
  ],
  "key": "vrbs-17"
 },
 {
  "n": 18,
  "title": "Make a Photo Heart with Fairy Lights",
  "paras": [
   "<p>A photo heart is a gift you can see.</p>",
   "<p>A wall has a large heart made of photos and notes outlined in fairy lights, with ivy hanging above here.</p>",
   "<p>Use tape to outline the heart and fill with photos.</p>"
  ],
  "key": "vrbs-18"
 },
 {
  "n": 19,
  "title": "Cover the Wall and Bed with Notes",
  "paras": [
   "<p>Notes can turn a bedroom into a love letter.</p>",
   "<p>A bed is covered with petals and handwritten notes under a wall of pinned notes with fairy lights here.</p>",
   "<p>Write each note by hand and pin them in rows.</p>"
  ],
  "key": "vrbs-19"
 },
 {
  "n": 20,
  "title": "Serve Heart Pancakes with a Blank Card",
  "paras": [
   "<p>Breakfast in bed finishes the surprise. A breakfast tray holds heart pancakes, berries, coffee, a blank card and red roses on a bed here.</p>",
   "<p><strong>Quick tip:</strong> Leave the card blank and write when they wake.</p>"
  ],
  "key": "vrbs-20"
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
<p>A bedroom surprise is about what they see when the door opens, so build the scene toward the bed.</p>
<p>Petals, balloons and a few candles tell the whole story.</p>
<p>These 20 ideas cover petal hearts, balloons, trays, canopies and notes, with the setup that keeps it safe and polished.</p>
${photo("hero")}

<h2>Five Rules for a Romantic Bedroom Surprise</h2>
<p><strong>Build toward the bed.</strong> Everything should lead the eye there.</p>
<p><strong>Use soft light.</strong> LED candles and fairy lights glow without risk.</p>
<p><strong>Choose one focal element.</strong> A petal heart, a balloon arch or a canopy is plenty.</p>
<p><strong>Prep the day before.</strong> Make notes, inflate balloons and arrange trays ahead.</p>
<p><strong>Keep the floor clear.</strong> Leave a safe path to walk.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Bedroom Surprise Mistakes (and Fixes)</h2>
<p><strong>Using real flames.</strong> Choose LED candles around bedding.</p>
<p><strong>Scattering too many petals.</strong> Concentrate them in one shape.</p>
<p><strong>Over-inflating balloons.</strong> Leave them slightly soft so they don't pop.</p>
<p><strong>Forgetting the note.</strong> Add a handwritten line in the middle of the bed.</p>
<p>Pick one focal piece, light it softly and leave a note. The simpler setup is the one that feels sincere.</p>
`;

module.exports = { body };
