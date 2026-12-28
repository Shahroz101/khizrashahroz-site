// Body content for "24 Valentine's Day Craft Ideas You Can Make with Paper, Yarn and Jars". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-craft-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-craft-ideas-products";

const PHOTOS = {
 "vcraft-01": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/643311128074338925/",
  "label": "Hang a Paper Pennant Banner",
  "alt": "Garland of red, pink, and gingham paper pennants with cut-out hearts hung across a white mantel"
 },
 "hero": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/643311128074338925/",
  "label": "Hang a Paper Pennant Banner",
  "alt": "Garland of red, pink, and gingham paper pennants with cut-out hearts hung across a white mantel"
 },
 "vcraft-02": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/885801820512904343/",
  "label": "Clip a Clothespin Heart Garland",
  "alt": "Rows of red, pink, and kraft paper hearts clipped to twine with wooden clothespins on a linen backdrop"
 },
 "vcraft-03": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/1136384918513535159/",
  "label": "Link a Patterned Paper Heart Chain",
  "alt": "Long chain of interlocking red patterned paper hearts hanging on a white wall"
 },
 "vcraft-04": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/260012578482180905/",
  "label": "Build an Ombre Paper Heart Mobile",
  "alt": "Branch with strings of paper hearts hanging in a gradient from cream to deep burgundy"
 },
 "vcraft-05": {
  "w": 236,
  "h": 419,
  "pin": "https://www.pinterest.com/pin/4599793815189634624/",
  "label": "Hang a Doily Heart Garland",
  "alt": "White lace paper doily hearts hung on twine with red clothespins on a white shiplap wall"
 },
 "vcraft-06": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/281545414202448201/",
  "label": "Wrap Yarn Hearts",
  "alt": "Red and pink yarn-wrapped hearts hanging from twine against a pale pink wall"
 },
 "vcraft-07": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/4607464020822611776/",
  "label": "Float Hearts in a Jar",
  "alt": "Mason jar with small red paper hearts suspended on thin threads inside it"
 },
 "vcraft-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/557672366385213539/",
  "label": "Bake Salt Dough Heart Ornaments",
  "alt": "Garland of small salt dough hearts hanging on twine from a wooden shelf above white mugs"
 },
 "vcraft-09": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/1099089484122569491/",
  "label": "Make a Petal Heart Wreath",
  "alt": "Heart-shaped wreath made of overlapping red and cream paper petals hanging on a wooden door"
 },
 "vcraft-10": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/1099089484122567793/",
  "label": "Cluster Paper Fans",
  "alt": "Cluster of red, cream, and pink paper fans in different sizes on a wall above a white fireplace"
 },
 "vcraft-11": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/281545414202284531/",
  "label": "Fill a Canvas with Buttons",
  "alt": "White canvas with a heart made of red, pink, and cream buttons beside a bag of buttons and twine"
 },
 "vcraft-12": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/96897829478396504/",
  "label": "Weave a Heart Dreamcatcher",
  "alt": "Heart-shaped dreamcatcher with woven netting and pink feathers hanging by a window"
 },
 "vcraft-13": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/1091911872208251109/",
  "label": "Paint Watercolor Heart Cards",
  "alt": "Set of small cards painted with pink watercolor hearts, a heart tree, and a heart balloon bunch"
 },
 "vcraft-14": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1141099625206708303/",
  "label": "Layer Paper Hearts on Cards",
  "alt": "Handmade cards with layered red, pink, and gold paper hearts on cream card stock beside craft supplies"
 },
 "vcraft-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/821836632069049712/",
  "label": "Compile a Photo Scrapbook of Your Year",
  "alt": "Open scrapbook in red and pink with folded photos, a small envelope, and lace trim"
 },
 "vcraft-16": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/117445502779320862/",
  "label": "Make a Paper Heart Bouquet",
  "alt": "Glass vase holding a bouquet of pink and red paper hearts on dark stems"
 },
 "vcraft-17": {
  "w": 400,
  "h": 600,
  "pin": "https://www.pinterest.com/pin/456622849740054333/",
  "label": "Roll a Paper Rose Bouquet",
  "alt": "Bouquet of pink, red, and yellow paper roses tied with a ribbon beside small heart-shaped gift tags"
 },
 "vcraft-18": {
  "w": 236,
  "h": 354,
  "pin": "https://www.pinterest.com/pin/4592193963404609856/",
  "label": "Add Tassels to Heart Bookmarks",
  "alt": "Open book with pink and red paper heart bookmarks, each with a matching tassel"
 },
 "vcraft-19": {
  "w": 577,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1150177192378503072/",
  "label": "Light Distressed Heart Jar Lanterns",
  "alt": "Glass jars painted in cream and red with heart cut-outs lit from inside, wrapped with jute twine"
 },
 "vcraft-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/84512930504214906/",
  "label": "Fill a Candy Jar with a Heart Tag",
  "alt": "Mason jar of pastel candy hearts with a gingham ribbon and a heart-shaped gift tag"
 },
 "vcraft-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/821836632069031051/",
  "label": "Paint Heart Rocks",
  "alt": "Three smooth gray rocks painted with red and pink hearts on a linen cloth with paints beside them"
 },
 "vcraft-22": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1135821968563883250/",
  "label": "Glue a Pom-Pom Heart",
  "alt": "Heart made of red, pink, and white pom-poms glued onto cardboard beside scissors and ribbon"
 },
 "vcraft-23": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908178171/",
  "label": "Weave Heart Charm Friendship Bracelets",
  "alt": "Stack of red, pink, and white woven friendship bracelets with a gold heart charm on a pink plate"
 },
 "vcraft-24": {
  "w": 735,
  "h": 757,
  "pin": "https://www.pinterest.com/pin/167125836170824054/",
  "label": "Add Photos to Heart Fridge Magnets",
  "alt": "Refrigerator with glossy red heart magnets holding small photos, notes, and a calendar"
 }
};

const PRODUCTS = {
 "vcraft-01": [
  {
   "asin": "B0G6ZS6J7L",
   "title": "25 Sheets 5 Pink Colors Cardstock 250gsm/92lb Construction Paper 8.5\"x11\"",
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
 "vcraft-02": [
  {
   "asin": "B01FVZSVHC",
   "title": "DECORA Sturdy 1 Inch Mini Wooden Craft Clothespins 100pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BKTJD927",
   "title": "200 Pieces Hearts Cutouts Paper Heart Shapes 4 Inch Red Heart Shape",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-03": [
  {
   "asin": "B0CLL15JR3",
   "title": "Whaline 24 Sheets Valentine's Day Pattern Paper Boho Scrapbook",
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
 "vcraft-04": [
  {
   "asin": "B0CP2C4DH2",
   "title": "50 Sheets Pink Cardstock 8.5\" x 11\", 65lb/180gsm Colored Cardstock Paper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B1VDK9CX",
   "title": "DIY Baby Wooden Mobile Hanger Round",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-05": [
  {
   "asin": "B0FZVZ6895",
   "title": "108 Pcs Heart Shaped Paper Doilies 3 Colors 3 Sizes Valentines Lace",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0768WTR7B",
   "title": "100pcs Mini Colored Spring Wood Clips, Red",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-06": [
  {
   "asin": "B0CVX2GMKB",
   "title": "HOMBYS Chunky Tie Dye Mix Chenille Yarn for Hand Knitting",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DMNXQ6YZ",
   "title": "30Pcs Valentine‘s Hainging Heart Wreath Paper Heart Craft Wreaths",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-07": [
  {
   "asin": "B07GX3Y4WZ",
   "title": "Ball Mason Wide Mouth Jars with Lids and Bands, Set of 4",
   "w": 500,
   "h": 203
  },
  {
   "asin": "B0CM3PGYN3",
   "title": "MixTeach 72 Pcs Large Red Heart Cutouts, 15 x 15 cm/5.9 x 5.9 inches",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-08": [
  {
   "asin": "B08H5BXCVZ",
   "title": "Hidreas 40 Pcs Unfinished Wooden Ornaments DIY Craft Kit",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-09": [
  {
   "asin": "B0CYZNJ59T",
   "title": "3 PCS 11.8 Inches Foam Wreath Hearts, White Styrofoam Heart Wreath",
   "w": 357,
   "h": 354
  },
  {
   "asin": "B0BC878ZRG",
   "title": "Krightlink Mini Hot Glue Gun Kit with 30 Glue Sticks 20w Fast Preheating",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-10": [
  {
   "asin": "B0GVTH9PXH",
   "title": "iwlorys 15 Pcs Paper Fans Decorations Set-14/10/8 Inches Tissue Paper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H82XBRL7",
   "title": "Ekkogo 96 Pack Double Sided Mounting Tape Tabs for Acoustic Wall Panels",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-11": [
  {
   "asin": "B0BJZYCQV3",
   "title": "Simetufy 12 Pack 8x10 Canvas Boards for Painting,Art Painting Supplies",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B076FLR6X1",
   "title": "500-700 PCS Assorted Mixed Color Resin Buttons, 2 and 4 Holes Round Craft",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-12": [
  {
   "asin": "B09763W6DV",
   "title": "DIY Dream Catcher kit,Crafts for Adults,Moon Design Dream",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D95D4DGQ",
   "title": "Lamar 300 Pcs Light Pink Craft Feathers 3-4 inches",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-13": [
  {
   "asin": "B084Z5LP56",
   "title": "Arches Watercolor Paper Pad 140 lb. Cold Press 10x14",
   "w": 361,
   "h": 500
  },
  {
   "asin": "B0GZY7XXZ9",
   "title": "ARTISTRO 50 Colors Watercolor Paint Set with Palette & Brush Pens",
   "w": 486,
   "h": 500
  }
 ],
 "vcraft-14": [
  {
   "asin": "B0CJP5K2W9",
   "title": "LOVEINUSA 3PCS Pink Heart Shape Hole Punch Set, High Precision Design",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DPJ2R82M",
   "title": "Xthrotsenk 10 Sheet Foam Dots Double-Sided 1000 Pcs Round Adhesive 3D",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-15": [
  {
   "asin": "B0FVFPJQGZ",
   "title": "Scrapbook Kit - 80 Pages Photo Album DIY Scrapbook - Can Contain Over 300 Photos",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07JQH1G55",
   "title": "360 Count Self-Adhesive Acid Free Photo Corners for Scrapbooks Memory Books (Multicolor)",
   "w": 500,
   "h": 488
  }
 ],
 "vcraft-16": [
  {
   "asin": "B081VC6S5H",
   "title": "Coorabey 200 Pieces Red and Pink Paper Straws Biodegradable Drinking",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DYY2V5PT",
   "title": "200 Pieces Hearts Cutouts Paper Heart Shapes 4 Inch Red Pink Heart",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-17": [
  {
   "asin": "B0BCWNHQR3",
   "title": "Henoyso 28 Pcs Paper Flower Templates Kit DIY Paper Flower Decorations",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GYNNM4T8",
   "title": "Lsnisni 100 Pcs Kraft Gift Tags with String 2.4\" x 2.6\", Paper Heart Tag",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-18": [
  {
   "asin": "B093XRTZHH",
   "title": "MSCFTFB 120 Pieces 5 Inch Silk Floss Tassels with Hang Loops",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H45X9KB3",
   "title": "8.5\" x 11\" Pink Cardstock Paper, 180 GSM / 65 LB Card Stock Paper",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-19": [
  {
   "asin": "B0DD3R847F",
   "title": "TMOL Acrylic Paint Set, 24 Colors (2 oz/Bottle) with 12 Art Brushes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G79ZW94B",
   "title": "12 PCS Love Heart Stencils for Painting - Different Size Love red",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-20": [
  {
   "asin": "B0GFPNGDG1",
   "title": "Valentine's Candy Conversation Hearts Bulk, 2 Lbs",
   "w": 373,
   "h": 500
  },
  {
   "asin": "B0CNVV9C4K",
   "title": "VGOODALL Pink Gingham Ribbon, 3/8 inch X 50 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-21": [
  {
   "asin": "B08HD89CX6",
   "title": "Rock Painting Kit- Glow in The Dark Rock Kit, Arts and Crafts for Kids Ages 6-12",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BYDHRZWF",
   "title": "Coogert 36 Colors Fine Tip Acrylic Paint Markers, 0.7mm Paint Pens",
   "w": 380,
   "h": 500
  }
 ],
 "vcraft-22": [
  {
   "asin": "B0BNTMF4H8",
   "title": "Phinus 900 PCS Pom Poms, Multicolor Bulk Pom Poms Arts and Crafts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00178KLEY",
   "title": "Aleene's Original Tacky Glue, All-Purpose Craft Adhesive, 8 fl oz",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-23": [
  {
   "asin": "B07W2WGXF3",
   "title": "Friendship Bracelet Kit Embroidery Floss",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F83VRVJ3",
   "title": "MARFOREVER 120 Pcs Heart Charms Valentines Day Charms for Jewelry Making",
   "w": 500,
   "h": 500
  }
 ],
 "vcraft-24": [
  {
   "asin": "B0BFJ38XCY",
   "title": "Weewooday 72 Pieces Valentine's Day Heart Magnets Heart Gems",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00EB4ADQW",
   "title": "FUJIFILM Instax Mini Instant Film Twin Pack (White), 20 Photos",
   "w": 284,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Hang a Paper Pennant Banner",
  "paras": [
   "<p>A pennant banner dresses a mantel quickly.</p>",
   "<p>Red, pink and gingham paper pennants with cut-out hearts hang across a white mantel here.</p>",
   "<p>Cut pennants from cardstock and punch two holes for twine.</p>"
  ],
  "key": "vcraft-01"
 },
 {
  "n": 2,
  "title": "Clip a Clothespin Heart Garland",
  "paras": [
   "<p><strong>Clothespins make a garland you can rearrange.</strong></p>",
   "<p>Rows of red, pink and kraft paper hearts are clipped to twine with wooden clothespins here.</p>",
   "<p>Paint the pins red or white for a custom look.</p>"
  ],
  "key": "vcraft-02"
 },
 {
  "n": 3,
  "title": "Link a Patterned Paper Heart Chain",
  "paras": [
   "<p>A chain is a fast way to fill a wall.</p>",
   "<p>A long chain of interlocking red patterned paper hearts hangs on a white wall here.</p>",
   "<p>Cut strips and loop them into hearts as you go.</p>"
  ],
  "key": "vcraft-03"
 },
 {
  "n": 4,
  "title": "Build an Ombre Paper Heart Mobile",
  "paras": [
   "<p>Ombre looks polished with simple paper.</p>",
   "<p>A branch has strings of paper hearts in a gradient from cream to deep burgundy here. Use paint chips or cardstock for the shades.</p>"
  ],
  "key": "vcraft-04"
 },
 {
  "n": 5,
  "title": "Hang a Doily Heart Garland",
  "paras": [
   "<p>Doilies make delicate hearts.</p>",
   "<p>White lace paper doily hearts hang on twine with red clothespins on shiplap here. Cut hearts from the doilies and clip them on.</p>"
  ],
  "key": "vcraft-05"
 },
 {
  "n": 6,
  "title": "Wrap Yarn Hearts",
  "paras": [
   "<p><strong>Yarn hearts add softness.</strong></p>",
   "<p>Red and pink yarn-wrapped hearts hang from twine against a pale pink wall here.</p>",
   "<p>Wrap yarn around cardboard hearts and tie off the ends.</p>"
  ],
  "key": "vcraft-06"
 },
 {
  "n": 7,
  "title": "Float Hearts in a Jar",
  "paras": [
   "<p>Hanging hearts in a jar look magical.</p>",
   "<p>A mason jar holds small red paper hearts suspended on thin threads here.</p>",
   "<p>Tape the threads inside the lid.</p>"
  ],
  "key": "vcraft-07"
 },
 {
  "n": 8,
  "title": "Bake Salt Dough Heart Ornaments",
  "paras": [
   "<p>Salt dough is the easiest clay.</p>",
   "<p>A garland of small salt dough hearts hangs on twine from a wooden shelf above white mugs here.</p>",
   "<p>Bake low and slow until the hearts are fully dry.</p>"
  ],
  "key": "vcraft-08"
 },
 {
  "n": 9,
  "title": "Make a Petal Heart Wreath",
  "paras": [
   "<p>Overlapping petals make a full wreath.</p>",
   "<p>A heart wreath of overlapping red and cream paper petals hangs on a wooden door here.</p>",
   "<p>Cut petals and glue them in overlapping rows.</p>"
  ],
  "key": "vcraft-09"
 },
 {
  "n": 10,
  "title": "Cluster Paper Fans",
  "paras": [
   "<p>Paper fans make wall art for pennies. A cluster of red, cream and pink paper fans in different sizes hangs above a white fireplace here.</p>",
   "<p><strong>Quick tip:</strong> Fold an accordion and glue the ends together.</p>"
  ],
  "key": "vcraft-10"
 },
 {
  "n": 11,
  "title": "Fill a Canvas with Buttons",
  "paras": [
   "<p>Buttons make instant art.</p>",
   "<p>A white canvas has a heart of red, pink and cream buttons beside a bag of buttons here.</p>",
   "<p>Draw the heart lightly in pencil and glue buttons inside.</p>"
  ],
  "key": "vcraft-11"
 },
 {
  "n": 12,
  "title": "Weave a Heart Dreamcatcher",
  "paras": [
   "<p><strong>A dreamcatcher is a fun twist.</strong></p>",
   "<p>A heart-shaped dreamcatcher with woven netting and pink feathers hangs by a window here.</p>",
   "<p>Use a wire heart and thin thread for the web.</p>"
  ],
  "key": "vcraft-12"
 },
 {
  "n": 13,
  "title": "Paint Watercolor Heart Cards",
  "paras": [
   "<p>A watercolor card is quick and personal.</p>",
   "<p>A set of small cards is painted with pink watercolor hearts, a heart tree and a balloon here.</p>",
   "<p>Paint with a wet brush and let it dry flat.</p>"
  ],
  "key": "vcraft-13"
 },
 {
  "n": 14,
  "title": "Layer Paper Hearts on Cards",
  "paras": [
   "<p>Layers add depth to a simple card.</p>",
   "<p>Handmade cards have layered red, pink and gold paper hearts on cream cardstock here. Glue hearts from largest to smallest.</p>"
  ],
  "key": "vcraft-14"
 },
 {
  "n": 15,
  "title": "Compile a Photo Scrapbook of Your Year",
  "paras": [
   "<p>A scrapbook is a gift of memories.</p>",
   "<p>An open scrapbook in red and pink has folded photos, a small envelope and lace trim here. Pick one photo per month to keep it manageable.</p>"
  ],
  "key": "vcraft-15"
 },
 {
  "n": 16,
  "title": "Make a Paper Heart Bouquet",
  "paras": [
   "<p><strong>A paper bouquet never wilts.</strong></p>",
   "<p>A glass vase holds a bouquet of pink and red paper hearts on dark stems here.</p>",
   "<p>Glue hearts onto wire or skewers.</p>"
  ],
  "key": "vcraft-16"
 },
 {
  "n": 17,
  "title": "Roll a Paper Rose Bouquet",
  "paras": [
   "<p>Paper roses look surprisingly real.</p>",
   "<p>A bouquet of pink, red and yellow paper roses is tied with a ribbon beside small heart tags here.</p>",
   "<p>Cut a spiral from paper and roll it into a rose.</p>"
  ],
  "key": "vcraft-17"
 },
 {
  "n": 18,
  "title": "Add Tassels to Heart Bookmarks",
  "paras": [
   "<p>Bookmarks make quick gifts.</p>",
   "<p>An open book has pink and red paper heart bookmarks, each with a matching tassel here.</p>",
   "<p>Cut hearts from cardstock and attach a tassel with a hole punch.</p>"
  ],
  "key": "vcraft-18"
 },
 {
  "n": 19,
  "title": "Light Distressed Heart Jar Lanterns",
  "paras": [
   "<p>A jar lantern glows through a cut-out.</p>",
   "<p>Glass jars painted cream and red with heart cut-outs are lit from inside and wrapped with jute here.</p>",
   "<p>Paint the jar and sand edges for a worn look.</p>"
  ],
  "key": "vcraft-19"
 },
 {
  "n": 20,
  "title": "Fill a Candy Jar with a Heart Tag",
  "paras": [
   "<p>A candy jar is the simplest gift. A mason jar of pastel candy hearts has a gingham ribbon and a heart-shaped gift tag here.</p>",
   "<p><strong>Quick tip:</strong> Write a short note on the tag.</p>"
  ],
  "key": "vcraft-20"
 },
 {
  "n": 21,
  "title": "Paint Heart Rocks",
  "paras": [
   "<p>Rocks make cute paperweights.</p>",
   "<p>Three smooth gray rocks are painted with red and pink hearts on a linen cloth beside paints here.</p>",
   "<p>Seal with clear spray when dry.</p>"
  ],
  "key": "vcraft-21"
 },
 {
  "n": 22,
  "title": "Glue a Pom-Pom Heart",
  "paras": [
   "<p><strong>Pom-poms make a fluffy heart.</strong></p>",
   "<p>A heart of red, pink and white pom-poms is glued onto cardboard beside scissors and ribbon here.</p>",
   "<p>Glue pom-poms in rows from the outside in.</p>"
  ],
  "key": "vcraft-22"
 },
 {
  "n": 23,
  "title": "Weave Heart Charm Friendship Bracelets",
  "paras": [
   "<p>Bracelets are the best gift for a friend.</p>",
   "<p>A stack of red, pink and white woven friendship bracelets has a gold heart charm on pink here.</p>",
   "<p>Knot a charm on the end of each bracelet.</p>"
  ],
  "key": "vcraft-23"
 },
 {
  "n": 24,
  "title": "Add Photos to Heart Fridge Magnets",
  "paras": [
   "<p>Magnets turn a fridge into a gallery.</p>",
   "<p>A refrigerator has glossy red heart magnets holding small photos, notes and a calendar here. Cut photos to fit and glue them onto magnets.</p>"
  ],
  "key": "vcraft-24"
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
<p>The best Valentine's crafts are the ones you finish in an evening and still enjoy afterward.</p>
<p>Paper, yarn, jars and a glue gun cover almost everything.</p>
<p>These 24 ideas cover garlands, wall decor, cards, gifts and small keepsakes, with the supplies and tips for each.</p>
${photo("hero")}

<h2>Five Rules for Crafts That Look Finished</h2>
<p><strong>Gather supplies first.</strong> Lay everything out before you start.</p>
<p><strong>Pick one palette.</strong> Red, pink and cream keep every project cohesive.</p>
<p><strong>Use good glue.</strong> A glue gun for fabric and wood, craft glue for paper.</p>
<p><strong>Make a template.</strong> Trace one good heart and reuse it.</p>
<p><strong>Finish the edges.</strong> Trim, tuck and tie to make it look neat.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Craft Mistakes (and Fixes)</h2>
<p><strong>Rushing the cut.</strong> Use scissors sharp enough to make clean edges.</p>
<p><strong>Using thin paper for large pieces.</strong> Choose cardstock for anything that hangs.</p>
<p><strong>Too much glue.</strong> Use dots and let it dry flat.</p>
<p><strong>Starting too many projects.</strong> Finish one, then begin the next.</p>
<p>Choose one craft, finish it, and give it away or hang it up. A small thing made by hand beats a big thing left half done.</p>
`;

module.exports = { body };
