// Body content for "27 Graduation Table Centerpiece Ideas for Every Color Scheme and Budget". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-table-centerpiece-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-table-centerpiece-ideas-products";

const PHOTOS = {
 "gtc-01": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/11118330334320235/",
  "label": "Layer Candy in School Colors Inside a Tall Cylinder",
  "alt": "Tall glass cylinder layered with blue, gold, and dark candy and topped with sunflowers and a Congrats Grad cap pick"
 },
 "hero": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/11118330334320235/",
  "label": "Layer Candy in School Colors Inside a Tall Cylinder",
  "alt": "Tall glass cylinder layered with blue, gold, and dark candy and topped with sunflowers and a Congrats Grad cap pick"
 },
 "gtc-02": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4597612383085218112/",
  "label": "Build a Candy Bouquet in a Black Box",
  "alt": "Black box with a bouquet of candy bars, lollipops, and caps tied with a gold ribbon and a scroll"
 },
 "gtc-03": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4603523313449243200/",
  "label": "Top Candy Jars with Caps",
  "alt": "Glass jars filled with pastel candy topped with black grad caps and ribbons on a navy runner"
 },
 "gtc-04": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1618549865154349/",
  "label": "Fill a Bucket with Confetti and a Year Pick",
  "alt": "Metal bucket with navy and gold confetti and a blue glitter 2026 pick on a white table"
 },
 "gtc-05": {
  "w": 1152,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/727683252339410002/",
  "label": "Stand Photos on a Column with a Bouquet",
  "alt": "Tall photo column with graduate pictures and a pink and white bouquet on top at a round table"
 },
 "gtc-06": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/8092474327798615/",
  "label": "Pack Photo Picks and Flowers in a Mason Jar",
  "alt": "Mason jar with twine, a Congrats Grad tag, red flowers, baby's breath, and photo picks on a black base"
 },
 "gtc-07": {
  "w": 587,
  "h": 864,
  "pin": "https://www.pinterest.com/pin/222013456625296130/",
  "label": "Stack Framed Family Photos with Flowers",
  "alt": "Stack of framed family photos topped with pink and white flowers and a grad cap by a fireplace"
 },
 "gtc-08": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/477311260530444483/",
  "label": "Stack Black Books with a Scroll and a Cap",
  "alt": "Stack of black books tied with a red ribbon with a scroll and a cap on a wood slice with daisies"
 },
 "gtc-09": {
  "w": 574,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/300474606411000193/",
  "label": "Display a Cap in a Glass Box with Dried Flowers",
  "alt": "Glass display box with a grad cap, dried flowers, and a scroll on a round table"
 },
 "gtc-10": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/382665299613821786/",
  "label": "Put a Wrought Iron Cap on a Wood Slice",
  "alt": "Iron cap on a stand placed on a wood slice with greenery on a wood table"
 },
 "gtc-11": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/421227371419494835/",
  "label": "Set a Scroll in a Jar at Each Place",
  "alt": "Mason jar with a diploma scroll and a Congrats label on a plate with a cap and a gold tassel"
 },
 "gtc-12": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/11118330334320235/",
  "label": "Tie a Balloon Bouquet in Blue and Gold",
  "alt": "Blue, gold, and black balloons with a Congrats Grad foil on a weighted base with gold ribbons"
 },
 "gtc-13": {
  "w": 1080,
  "h": 1388,
  "pin": "https://www.pinterest.com/pin/322781498315604793/",
  "label": "Weigh a Bronze Balloon Bouquet in a Glitter Can",
  "alt": "Bronze balloons with a black grad cap in a gold glitter can on a wood table"
 },
 "gtc-14": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/727683252339410002/",
  "label": "Hang a Cap Above a Greenery Wreath",
  "alt": "White and gold balloons above a black grad cap with a scroll on a greenery wreath"
 },
 "gtc-15": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/508695720434021311/",
  "label": "Suspend a Paper Lantern with a Cap",
  "alt": "White paper lantern with stars and a grad cap hanging from strings above a Congrats Grad can with baby's breath"
 },
 "gtc-16": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/633387444678215/",
  "label": "Line the Table with Books, Caps and Yellow Flowers",
  "alt": "Stacks of blue and yellow books topped with grad caps along a table with yellow and blue flowers"
 },
 "gtc-17": {
  "w": 693,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/429319777001468243/",
  "label": "Fill a Wooden Crate with Flowers",
  "alt": "Wooden crate filled with colorful flowers and a Graduation tag with a small cap"
 },
 "gtc-18": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4607815873775682368/",
  "label": "Tag a Mason Jar Bouquet with the Class Year",
  "alt": "Glass jar with a burlap tag reading Class of 2024 holding white roses, daisies, and burgundy flowers"
 },
 "gtc-19": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/98164466875417861/",
  "label": "Crown Roses with Gold Year Toppers",
  "alt": "Vases of orange and white roses with gold Class of 2026 toppers and scrolls"
 },
 "gtc-20": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/457185799695963356/",
  "label": "Pack a Black Hatbox with Flowers and Balloons",
  "alt": "Black round box with cream flowers and black, white, and gold balloons labeled Congrats Grad"
 },
 "gtc-21": {
  "w": 816,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/273171533644979203/",
  "label": "Set a Gerbera Jar with a Cap",
  "alt": "Mason jar with a tag, pink and red gerberas, and a black grad cap on a dark wood table"
 },
 "gtc-22": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/421227371419494835/",
  "label": "Wrap Jars in Twine and Fill with Black Candy",
  "alt": "Mason jars wrapped in twine with black candy and tags on a wood slice with white flowers"
 },
 "gtc-23": {
  "w": 736,
  "h": 1246,
  "pin": "https://www.pinterest.com/pin/421227371419494835/",
  "label": "Paint Mason Jars with a Cap and the Year",
  "alt": "Three mason jars painted black and gold with grad cap and 2025 on a wood slice with greenery"
 },
 "gtc-24": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/805862927120917646/",
  "label": "Decorate Jars with Rosettes and Paint",
  "alt": "Painted jars in blue, white, and yellow with flowers and paper rosettes on a wood slice"
 },
 "gtc-25": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/19069998418074116/",
  "label": "Float Candles and Flowers in Tall Cylinders",
  "alt": "Tall glass cylinders with floating candles and flowers inside, with petals and tea lights below"
 },
 "gtc-26": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4608871371172693824/",
  "label": "Fill a Jar with Fairy Lights and a Cap",
  "alt": "Glass jar full of fairy lights with a black grad cap and a gold tassel on a black table runner"
 },
 "gtc-27": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/11118330334320235/",
  "label": "Light a Lantern with Scrolls and a Sign",
  "alt": "Black lantern with a candle on a wood slice surrounded by greenery, scrolls, and a Congrats Grad chalk sign"
 }
};

const PRODUCTS = {
 "gtc-01": [
  {
   "asin": "B07GZ76ZZ6",
   "title": "Folinstall Wide Mouth Glass Jar with Airtight Lid, 1/2 Gal Clear Container",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DRPS3BC1",
   "title": "810ct Blue Raspberry Bulk Fruit Chewy Jelly Beans by Just Candy (2.2lb Bag)",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-02": [
  {
   "asin": "B0GZNMJTSG",
   "title": "EQOREIIN 36 Pack Cookie Boxes with Window, 9x6x2.5 Inch Black Bakery Boxes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BC2C83KM",
   "title": "Queen Jax Ultimate Assorted Candy Party Mix 2 lb, Bulk Wrapped Candy",
   "w": 368,
   "h": 500
  }
 ],
 "gtc-03": [
  {
   "asin": "B01EIJ0P6W",
   "title": "Anchor Hocking Heritage Hill 1 Gallon Glass Jar with Lid, Set of 2",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D4YGKCM8",
   "title": "2PCS Graduation Cap Decorations Black Glitter Paper for Grad Cap Topper DIY",
   "w": 500,
   "h": 470
  }
 ],
 "gtc-04": [
  {
   "asin": "B0037XKRRS",
   "title": "American Metalcraft PTUB87 Galvanized Steel Pail with Handle, 1.16 Gallon, 8\" Diameter",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BXD7GZ7Y",
   "title": "Ercadio 30 Pcs 3D 2026 Graduation Cap Cupcake Toppers",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-05": [
  {
   "asin": "B0D475YGXH",
   "title": "FIXSMITH 5x7 Picture Frame Set of 10, Photo Frame Bulk with HD Plexiglass",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYXS751L",
   "title": "Mini Rose Artificial Flowers Bouquet, 2 Pack Faux Silk Pink Rose Bunches",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-06": [
  {
   "asin": "B07GX3Y4WZ",
   "title": "Ball Mason Wide Mouth Jars with Lids and Bands, Set of 4",
   "w": 500,
   "h": 203
  },
  {
   "asin": "B0F83HVGFM",
   "title": "JICYOUP 30 Pack Strong Grip Gold Floral Card Holder Picks (13.4 Inch)",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-07": [
  {
   "asin": "B0H24VM3BF",
   "title": "Pallene Picture Frames Collage Wall Decor Set of 20, Brown",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FN86NBK9",
   "title": "Lyrtrees Artificial Flower Bouquet, Multicolor Blooms Petals for Outdoors",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-08": [
  {
   "asin": "B0HCPHS9R4",
   "title": "UYHDFR Decorative Books, Set of 3 Stackable Fake Book Storage Boxes, Black",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C9YL5616",
   "title": "ibasenice 25Pcs Graduation Scroll Certificate Mini Diploma Models",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-09": [
  {
   "asin": "B0DMVLJSPG",
   "title": "ZEERSHEE Cloche Glass Dome with Wooden Base, 5.5\" x 3.9\" Display Case",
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
 "gtc-10": [
  {
   "asin": "B0FBKHJ81G",
   "title": "EarnedSwag For I Know the Plans I Have for You 2 Graduation Cap Topper",
   "w": 500,
   "h": 357
  },
  {
   "asin": "B0HG9VFWVP",
   "title": "6 Pack 11-13 Inch Large Wood Slices for Centerpieces, Wood Centerpieces",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-11": [
  {
   "asin": "B0FRLBWKCX",
   "title": "8 oz Mason Jars with Airtight Lids, 12 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F53713CR",
   "title": "HEALEEP 10 Mini Rolled Diploma Props for Graduation Dolls and Craft Decor",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-12": [
  {
   "asin": "B0G1LSM9QJ",
   "title": "Blocesa Navy Blue Gold White Sand Balloons Arch Kit, Latex, Party Decor.",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DXQFK6ZB",
   "title": "Chochkees Black Metallic Balloon Weights, 6-Pack Birthday Party Favors, 5.5\" Inches",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-13": [
  {
   "asin": "B0BGQBXDN1",
   "title": "pbf Clear Acrylic Pen Holder for Desk",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CY5JZN5D",
   "title": "4 Pieces 22 Inches Black Graduation Cap Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-14": [
  {
   "asin": "B0CY5HQ9GW",
   "title": "4 Pieces 32 Inches Graduation Cap Balloons Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GHYKRXVW",
   "title": "24\" Lifelike Touch Artificial Eucalyptus Wreath for Front Door Decor(Green)",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-15": [
  {
   "asin": "B0CSP2QJ5F",
   "title": "2 Pcs Black Decorative Metal Lanterns Farmhouse Lantern Decor with Candles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C8NRFKRH",
   "title": "Balloon Weight - Black",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-16": [
  {
   "asin": "B0GKXY24FG",
   "title": "Fveuc Vintage Faux Book Box Set of 3 Brown Linen Decorative Books for Shelves",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07P9Q2C1J",
   "title": "Lvydec 2 Pack Artificial Sunflower Bouquet",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-17": [
  {
   "asin": "B0DKFMHGH6",
   "title": "JUMBO HUMBLE Set of 5 Large Wooden Crates, Nesting Storage Crate with Handles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D97ZQB83",
   "title": "20 Bundles Realistic Artificial Flowers Bulk for Outdoors, UV Resistant",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-18": [
  {
   "asin": "B0FCFSPQGG",
   "title": "6 Pack Glass Mason Jar Vase Set, 6.5 Inch Vintage Vases for Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F8V7XWDG",
   "title": "8 Bundles Artificial Wildflowers Bouquet Silk Daisy Sunflower Floral Stems",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-19": [
  {
   "asin": "B0DCZGRMBH",
   "title": "50PCS Artificial Red Roses Bulk Realistic Silk Fake Flowers with Long Stems",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CC5L5FK6",
   "title": "0-9 Number For Cake Topper",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-20": [
  {
   "asin": "B0DRVD55GD",
   "title": "Hollyone Black Gift Box with Lids Set of 3 Round Nesting Gift Boxes",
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
 "gtc-21": [
  {
   "asin": "B0FZTPQNM9",
   "title": "FOUSUKA 10 Bundles Artificial Daisy Flowers Colorful Real Touch Faux",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GKFHQJT3",
   "title": "TBWIND Mason Jar Vases for Centerpieces, 12PCS Clear Glass Flower Vase",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-22": [
  {
   "asin": "B0CZJPKFDT",
   "title": "Colored Jute String 328 Feet Durable Natural Jute Twine Perfect",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F74MG1C2",
   "title": "Red Vines Black Licorice Twists, Soft Black Licorice Candy, 3.5 lb Jar",
   "w": 469,
   "h": 500
  }
 ],
 "gtc-23": [
  {
   "asin": "B0GQD3FZRD",
   "title": "Ball Glass Mason Jars, Wide Mouth, SureTight Lids, 32 oz, 8-Count",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DD3R847F",
   "title": "TMOL Acrylic Paint Set, 24 Colors (2 oz/Bottle) with 12 Art Brushes",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-24": [
  {
   "asin": "B0BL7ZB86Y",
   "title": "JoyJolt 8 Oz Mason Jars With Lids, Labels and Measures! 6-Pack Wide Mouth Mason Jars",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GRYRJ8RS",
   "title": "Xidouyuer 18Pcs Artificial Ranunculus Flowers Bouquet Fake Pink Peony",
   "w": 329,
   "h": 500
  }
 ],
 "gtc-25": [
  {
   "asin": "B0GZNZJD8W",
   "title": "Centerpieces for Tables 24PCS, Floating Candles, Glass Vases, Pearl Strings",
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
 "gtc-26": [
  {
   "asin": "B07QC3HYY5",
   "title": "LEDIKON 24 Pack Fairy Lights Battery Operated - 3.3ft 20 LED Warm White",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BWM3KGDX",
   "title": "Whaline 50Pcs Grad Caps Cutouts Glitter Black Graduation Hat Cutouts",
   "w": 500,
   "h": 500
  }
 ],
 "gtc-27": [
  {
   "asin": "B07N1JV1LL",
   "title": "Kate Aspen Rustic Farmhouse Decor White Candle Holder Lantern Decorative (5 Inch)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G43YNRPS",
   "title": "MiniInflat Graduation Table Decoration Class of 2026 Metal Sign",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Layer Candy in School Colors Inside a Tall Cylinder",
  "paras": [
   "<p>A tall cylinder filled with candy reads as one strong shape from anywhere in the room.</p>",
   "<p>Blue, gold and dark candy sit in layers, topped with sunflowers and a Congrats Grad cap pick.</p>",
   "<p>Pour the heaviest candy at the bottom and keep each layer about two inches thick. Use a funnel to keep the sides clean, and wrap flower stems in plastic before they touch any candy.</p>"
  ],
  "key": "gtc-01"
 },
 {
  "n": 2,
  "title": "Build a Candy Bouquet in a Black Box",
  "paras": [
   "<p><strong>Candy bouquets are a hit with guests because they can actually take the centerpiece home.</strong></p>",
   "<p>A black box holds candy bars, lollipops and caps tied with a gold ribbon and a scroll.</p>",
   "<p>Glue the candy to skewers and push the skewers into floral foam. Pick bars that are wrapped in your school's colors, or keep it black and gold for a neutral table.</p>"
  ],
  "key": "gtc-02"
 },
 {
  "n": 3,
  "title": "Top Candy Jars with Caps",
  "paras": [
   "<p>Three jars in a row look tidy and the caps give you an obvious graduation signal.</p>",
   "<p>Glass jars filled with pastel candy wear black caps and ribbons on a navy runner.</p>",
   "<p>Use different heights, from short to tall, and fill them to the brim. If the party is outdoors, choose hard candy so nothing melts.</p>"
  ],
  "key": "gtc-03"
 },
 {
  "n": 4,
  "title": "Fill a Bucket with Confetti and a Year Pick",
  "paras": [
   "<p>A metal bucket looks casual and stands up to outdoor tables.</p>",
   "<p>Navy and gold confetti spill around a blue glitter 2026 pick on a white table. Pack the bucket with crumpled tissue first so the confetti stays near the top. Keep the pick at least 10 inches tall so the year reads from the next seat.</p>"
  ],
  "key": "gtc-04"
 },
 {
  "n": 5,
  "title": "Stand Photos on a Column with a Bouquet",
  "paras": [
   "<p>A photo column puts the graduate's whole story at the center of the room.</p>",
   "<p>Graduate pictures wrap a tall column topped with a pink and white bouquet at a round table. Make the column from a tube or stacked boxes covered in white paper. Print the photos at 4 by 6, and tape them on in three rows.</p>"
  ],
  "key": "gtc-05"
 },
 {
  "n": 6,
  "title": "Pack Photo Picks and Flowers in a Mason Jar",
  "paras": [
   "<p><strong>This is a budget piece that carries a lot of warmth with almost no effort.</strong></p>",
   "<p>A mason jar with twine and a Congrats Grad tag holds red flowers, baby's breath and photo picks on a black base.</p>",
   "<p>Use a dab of hot glue to attach the photos to craft sticks. Set the jar on a black riser or a flipped cake pan, so it's lifted off the tablecloth.</p>"
  ],
  "key": "gtc-06"
 },
 {
  "n": 7,
  "title": "Stack Framed Family Photos with Flowers",
  "paras": [
   "<p>A photo stack is for a party where family history matters as much as the graduate's future.</p>",
   "<p>Framed family photos stand in a pile topped with pink and white flowers and a cap by a fireplace.</p>",
   "<p>Keep the frames simple and choose two or three finishes. Put the biggest frame at the bottom and add a small vase on the top, or the stack will look top-heavy.</p>"
  ],
  "key": "gtc-07"
 },
 {
  "n": 8,
  "title": "Stack Black Books with a Scroll and a Cap",
  "paras": [
   "<p>Books say graduation without a single word of text.</p>",
   "<p>A stack of black books is tied with a red ribbon and carries a scroll and a cap on a wood slice with daisies.</p>",
   "<p>Stack three to five books, tie them together, and nest a small jar of flowers on top. A thrift store book haul costs about $6 for a set.</p>"
  ],
  "key": "gtc-08"
 },
 {
  "n": 9,
  "title": "Display a Cap in a Glass Box with Dried Flowers",
  "paras": [
   "<p>A display box makes a cap feel like a keepsake instead of a prop.</p>",
   "<p>A glass box holds a grad cap, dried flowers and a scroll on a round table.</p>",
   "<p>Look for a shadow box or a glass cloche from a craft store. Fill the base with dried flowers first, and add the cap last so it doesn't get crushed.</p>"
  ],
  "key": "gtc-09"
 },
 {
  "n": 10,
  "title": "Put a Wrought Iron Cap on a Wood Slice",
  "paras": [
   "<p>Iron gives an outdoor table some weight, so it won't blow away. An iron cap stands on a wood slice with greenery on a wood table.</p>",
   "<p><strong>Quick tip:</strong> Many garden stores sell cap-shaped stands. Add a string of greenery around the base to soften the look, and keep the surrounding decor to one or two colors.</p>"
  ],
  "key": "gtc-10"
 },
 {
  "n": 11,
  "title": "Set a Scroll in a Jar at Each Place",
  "paras": [
   "<p>If you want the centerpiece to be part of the place setting, this is a way to do it.</p>",
   "<p>A mason jar holds a diploma scroll with a Congrats label on a plate with a cap and a gold tassel.</p>",
   "<p>Use the same jar at each seat and write the guest's name on the scroll with a gold pen. It becomes a favor as well as decor.</p>"
  ],
  "key": "gtc-11"
 },
 {
  "n": 12,
  "title": "Tie a Balloon Bouquet in Blue and Gold",
  "paras": [
   "<p><strong>Balloon bouquets add height to low tables without taking up surface space.</strong></p>",
   "<p>Blue, gold and black balloons with a Congrats Grad foil sit on a weighted base with gold ribbons.</p>",
   "<p>Use helium for the bouquet and attach it to a weight of at least a pound. Tie ribbons in three different lengths so the balloons don't crowd.</p>"
  ],
  "key": "gtc-12"
 },
 {
  "n": 13,
  "title": "Weigh a Bronze Balloon Bouquet in a Glitter Can",
  "paras": [
   "<p>A glitter can turns a plain balloon into something that looks designed.</p>",
   "<p>Bronze balloons with a black cap rise from a gold glitter can on a wood table.</p>",
   "<p>Fill the can with sand or pebbles so it doesn't tip. Tie the balloons at the same length and slip a cap at the top.</p>"
  ],
  "key": "gtc-13"
 },
 {
  "n": 14,
  "title": "Hang a Cap Above a Greenery Wreath",
  "paras": [
   "<p>A wreath is a graduation piece that rests flat and looks wonderful from all sides.</p>",
   "<p>White and gold balloons float above a black cap with a scroll on a greenery wreath. Use a 14-inch faux wreath, and weight the balloons through the center. If the table is outdoors, swap the balloons for a candle.</p>"
  ],
  "key": "gtc-14"
 },
 {
  "n": 15,
  "title": "Suspend a Paper Lantern with a Cap",
  "paras": [
   "<p>A hanging lantern leaves the tabletop open for food.</p>",
   "<p>A white paper lantern with stars hangs above a Congrats Grad can holding baby's breath, with a cap on top. Hang it from a hook or a stand over the table. Choose a lantern about 12 inches wide so it doesn't block views.</p>"
  ],
  "key": "gtc-15"
 },
 {
  "n": 16,
  "title": "Line the Table with Books, Caps and Yellow Flowers",
  "paras": [
   "<p><strong>A row of books is a centerpiece that stretches down a table.</strong></p>",
   "<p>Blue and yellow books topped with caps run along a table with yellow and blue flowers.</p>",
   "<p>Stack the books in groups of three and vary heights. Keep the flowers in small jars between the stacks. A thrift store run usually covers it for under ten dollars.</p>"
  ],
  "key": "gtc-16"
 },
 {
  "n": 17,
  "title": "Fill a Wooden Crate with Flowers",
  "paras": [
   "<p>A crate suits a backyard party and holds several kinds of flowers without a vase.</p>",
   "<p>A wooden crate of colorful flowers carries a Graduation tag and a small cap.</p>",
   "<p>Line the crate with plastic and push wet foam inside. Add a tag in the school color and keep the flowers trimmed to the same height.</p>"
  ],
  "key": "gtc-17"
 },
 {
  "n": 18,
  "title": "Tag a Mason Jar Bouquet with the Class Year",
  "paras": [
   "<p>Simple jar bouquets are useful when you need several quickly.</p>",
   "<p>A glass jar with a burlap tag reading Class of 2024 holds white roses, daisies and burgundy flowers.</p>",
   "<p>Use grocery-store stems and recut them at an angle. One dozen roses and a bunch of daisies usually fills four jars. They also hold up through a two-hour party without drooping.</p>"
  ],
  "key": "gtc-18"
 },
 {
  "n": 19,
  "title": "Crown Roses with Gold Year Toppers",
  "paras": [
   "<p>Toppers are the fastest way to customize a store-bought bouquet.</p>",
   "<p>Vases of orange and white roses wear gold Class of 2026 toppers and scrolls.</p>",
   "<p>Buy the toppers in a set, and stick them into the vase at a slight angle. The scrolls can hold a message for the graduate. Swap the year on the topper when you reuse it next spring.</p>"
  ],
  "key": "gtc-19"
 },
 {
  "n": 20,
  "title": "Pack a Black Hatbox with Flowers and Balloons",
  "paras": [
   "<p>A round box gives flowers and balloons a single base. A black hatbox holds cream flowers and black, white and gold balloons labeled Congrats Grad.</p>",
   "<p><strong>Quick tip:</strong> Choose a box 10 to 12 inches across. Use a small weight and foam inside so balloons and stems stay upright. The lid doubles as a coaster for snacks when it's not in use.</p>"
  ],
  "key": "gtc-20"
 },
 {
  "n": 21,
  "title": "Set a Gerbera Jar with a Cap",
  "paras": [
   "<p>Gerberas are inexpensive and stay open all afternoon.</p>",
   "<p>A mason jar with a tag holds pink and red gerberas and a black cap on a dark wood table.</p>",
   "<p>Give each stem a fresh cut and add water just before the party. The cap goes on last, attached to the jar's lid with a glue dot.</p>"
  ],
  "key": "gtc-21"
 },
 {
  "n": 22,
  "title": "Wrap Jars in Twine and Fill with Black Candy",
  "paras": [
   "<p><strong>Black candy keeps a color palette tight and the jars work for any graduate.</strong></p>",
   "<p>Mason jars wrapped in twine hold black candy with tags on a wood slice with white flowers.</p>",
   "<p>Choose licorice or black jelly beans and wrap twine around the neck three times. Label each jar with the graduate's name.</p>"
  ],
  "key": "gtc-22"
 },
 {
  "n": 23,
  "title": "Paint Mason Jars with a Cap and the Year",
  "paras": [
   "<p>Painted jars are good if you want a keepsake that lasts past the party.</p>",
   "<p>Three mason jars painted black and gold carry a grad cap and 2025 on a wood slice with greenery.</p>",
   "<p>Use a stencil and acrylic paint, and seal with a matte spray. Let each coat dry for an hour before the next.</p>"
  ],
  "key": "gtc-23"
 },
 {
  "n": 24,
  "title": "Decorate Jars with Rosettes and Paint",
  "paras": [
   "<p>Rosettes look handmade in the best way and use paper you probably have.</p>",
   "<p>Painted jars in blue, white and yellow hold flowers and paper rosettes on a wood slice. Fold accordion strips, glue the ends and fan them into circles. Glue one onto each jar, and keep the palette to three colors.</p>"
  ],
  "key": "gtc-24"
 },
 {
  "n": 25,
  "title": "Float Candles and Flowers in Tall Cylinders",
  "paras": [
   "<p>Floating candles add glow and look much fancier than the effort suggests.</p>",
   "<p>Tall glass cylinders hold floating candles and flowers, with petals and tea lights below. Use cylinders 12 to 18 inches tall and fill them with water about two-thirds full. Place LED floating candles if kids are nearby. Refill the water if the party runs past three hours.</p>"
  ],
  "key": "gtc-25"
 },
 {
  "n": 26,
  "title": "Fill a Jar with Fairy Lights and a Cap",
  "paras": [
   "<p><strong>This is the easiest centerpiece on the list and it glows after dark.</strong></p>",
   "<p>A glass jar full of fairy lights holds a black cap and a gold tassel on a black runner.</p>",
   "<p>Use a battery string with 20 to 30 bulbs, and coil it loosely. Rest the cap on top with a glue dot.</p>"
  ],
  "key": "gtc-26"
 },
 {
  "n": 27,
  "title": "Light a Lantern with Scrolls and a Sign",
  "paras": [
   "<p>A lantern is a good centerpiece when you want a table to feel warm and formal.</p>",
   "<p>A black lantern with a candle sits on a wood slice with greenery, scrolls and a Congrats Grad chalk sign.</p>",
   "<p>Use a battery pillar candle inside. Rest scrolls around the base, and let the chalk sign lean against the wood.</p>"
  ],
  "key": "gtc-27"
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
<p>Most graduation centerpieces fail for one of two reasons: they're too tall to see across, or they're so crowded with props that nobody can tell what they are.</p>
<p>The twenty-seven below are sorted loosely by material, so you can pick what fits your table count and your budget.</p>
<p>I've added prices and build times where they matter, because a $4 jar times twelve tables is a very different plan than a $40 balloon stand times twelve.</p>
${photo("hero")}

<h2>Work Out the Budget Per Table First</h2>
<p>Divide your centerpiece budget by the number of tables and add ten percent for things that break. If that number is under $10, the jar, candy and candle ideas are your best bet. Between $10 and $25, balloons, books and flowers open up. Above that, you're usually paying for labor, not materials.</p>
<p>Count guests, too. Eight people share a table of about 60 inches, so one centerpiece is fine. Long banquet tables can take three smaller ones in a row.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>What to Do If a Centerpiece Fails on the Day</h2>
<p>Keep a small emergency bag: extra ribbon, glue dots, a few loose battery candles and a spare cap or two. Almost every table problem at a graduation is one of those.</p>
<p>If flowers wilt, swap in a pot of greenery. If a balloon sags, trade it for a tea light and a name card. A simple fallback is better than apologizing over a broken piece.</p>
<p>And if a centerpiece survives an afternoon, give it to a guest. Family members love leaving with a jar of candy or a photo stack, and you won't have to haul it home.</p>
`;

module.exports = { body };
