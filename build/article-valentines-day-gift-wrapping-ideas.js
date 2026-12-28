// Body content for "23 Valentine's Day Gift Wrapping Ideas That Look Pretty and Personal". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-gift-wrapping-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-gift-wrapping-ideas-products";

const PHOTOS = {
 "vwrap-01": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/509469776608799530/",
  "label": "Wrap in Kiss and XO Paper",
  "alt": "Pile of gifts wrapped in red and white paper printed with lips and XO with red ribbon"
 },
 "hero": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/509469776608799530/",
  "label": "Wrap in Kiss and XO Paper",
  "alt": "Pile of gifts wrapped in red and white paper printed with lips and XO with red ribbon"
 },
 "vwrap-02": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/15903404930543365/",
  "label": "Tie a White Satin Bow on Pink Heart Paper",
  "alt": "Pink gift wrapped in paper with small white hearts and tied with a white satin bow"
 },
 "vwrap-03": {
  "w": 768,
  "h": 959,
  "pin": "https://www.pinterest.com/pin/347410558767337362/",
  "label": "Use a Candy-Striped Ribbon on Pink",
  "alt": "Pink gift tied with a red and white striped ribbon and a With Love tag next to red roses"
 },
 "vwrap-04": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/1112318807993762497/",
  "label": "Wrap in Cherry-Print Paper",
  "alt": "Gifts wrapped in cherry-print pink and white paper tied with a pink satin ribbon"
 },
 "vwrap-05": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/457819118388620243/",
  "label": "Layer Heart-Print Paper with a Loose Ribbon",
  "alt": "Box wrapped in pink paper with small red hearts and a loose pink ribbon"
 },
 "vwrap-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4593179147143509888/",
  "label": "Pair Polka Dots with Butter-Yellow Ribbon",
  "alt": "Pink polka-dot gift with a butter-yellow ribbon and a vintage card on a wooden table"
 },
 "vwrap-07": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/4600004934793382784/",
  "label": "Wrap in Peach and Cream Stripes",
  "alt": "Stack of gifts wrapped in peach and cream striped paper with cream ribbons and dried flowers"
 },
 "vwrap-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4603382634831316032/",
  "label": "Tuck a Vintage Postcard onto Pink Dots",
  "alt": "Pink polka-dot gift tied with twine and a vintage postcard tag on lace"
 },
 "vwrap-09": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4592194004797769024/",
  "label": "Use Vintage Stamp Paper with a Dusty-Pink Bow",
  "alt": "Cream gift wrapped in paper printed with roses and stamps tied with a dusty pink bow beside an envelope"
 },
 "vwrap-10": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/262756959507598497/",
  "label": "Tie Love-Letter Paper with a Burgundy Ribbon",
  "alt": "Two stacked gifts wrapped in cream paper printed with envelopes and wax seals tied with burgundy ribbon"
 },
 "vwrap-11": {
  "w": 1019,
  "h": 1526,
  "pin": "https://www.pinterest.com/pin/841962092892351271/",
  "label": "Stitch Felt Hearts on Kraft",
  "alt": "Brown paper gifts tied with twine and decorated with stitched red felt hearts"
 },
 "vwrap-12": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1141099625206651452/",
  "label": "Fold an Origami Heart for Kraft Paper",
  "alt": "Kraft-wrapped gift tied with twine and topped with a red origami heart beside pink paper hearts"
 },
 "vwrap-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4593108796916225344/",
  "label": "Tuck Dried Flowers in Twine on Kraft",
  "alt": "Cream kraft-wrapped gift tied with jute twine and a sprig of dried flowers on a table with petals"
 },
 "vwrap-14": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/262616222021122106/",
  "label": "Dot Pink Paper with Heart Stickers and Rosebuds",
  "alt": "Pink paper gift with twine, a With Love tag, heart stickers, and dried rosebuds on a wooden table"
 },
 "vwrap-15": {
  "w": 736,
  "h": 1026,
  "pin": "https://www.pinterest.com/pin/314477986501323276/",
  "label": "Wrap in Newspaper with a Red Bow",
  "alt": "Gift wrapped in newspaper with a red satin ribbon and a pink heart tag"
 },
 "vwrap-16": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/367536019616320288/",
  "label": "Wrap in Vintage Paper with a Burgundy Ribbon",
  "alt": "Gifts wrapped in aged newsprint paper with burgundy ribbons and a paper bow"
 },
 "vwrap-17": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/552253973081899813/",
  "label": "Tie Red Gingham with a Wooden Heart",
  "alt": "Box wrapped in red gingham paper with twine and a small wooden heart button"
 },
 "vwrap-18": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/4594586538299971072/",
  "label": "Add a Velvet Bow to Linen-Look Paper",
  "alt": "Gift wrapped in linen-textured paper with a pink velvet and white ribbon bow"
 },
 "vwrap-19": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4597612373802790464/",
  "label": "Top a Pink Box with a Rose Bouquet",
  "alt": "Pink wrapped box with a pink satin ribbon and a bouquet of pink and cream roses on top"
 },
 "vwrap-20": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/1100356121491018814/",
  "label": "Wrap Heart-Shaped Boxes in Floral Print",
  "alt": "Heart-shaped gift boxes covered in dusty rose floral paper beside roses and candles"
 },
 "vwrap-21": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/933300722801955802/",
  "label": "Go All-White with a Cream Ribbon",
  "alt": "White gift tied with cream ribbon and dried grasses beside a tag on a table"
 },
 "vwrap-22": {
  "w": 736,
  "h": 1048,
  "pin": "https://www.pinterest.com/pin/314477986501323276/",
  "label": "Seal a Pink Envelope with a Heart Wax Stamp",
  "alt": "Pink envelope sealed with a red heart wax stamp on lace with scattered red hearts"
 },
 "vwrap-23": {
  "w": 1170,
  "h": 1618,
  "pin": "https://www.pinterest.com/pin/1102959765027687997/",
  "label": "Set Up a Wrapping Station in Pink and Red",
  "alt": "Counter with rolls of pink and red paper, ribbons, tape, scissors, and gift bags"
 }
};

const PRODUCTS = {
 "vwrap-01": [
  {
   "asin": "B0DKDZ7YVF",
   "title": "JarThenaAMCS 9 Sheet Valentine's Day Wrapping Paper -Not Roll- Red",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CWQC4B9T",
   "title": "CLUEWR Red Satin Ribbon, 1-1/2 Inches, 50 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-02": [
  {
   "asin": "B0FWKC46MV",
   "title": "MAYPLUSS Pink Wrapping Paper",
   "w": 400,
   "h": 500
  },
  {
   "asin": "B091GPVGYX",
   "title": "Ribbli Double Faced White Satin Ribbon,1” x Continuous 25 Yards,Use",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-03": [
  {
   "asin": "B0FNM5PPZZ",
   "title": "Pink Wrapping Paper, Baby Girl Shower Gift Wrap,Matte Wrapping Paper Roll",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DSW2FS5Q",
   "title": "FAKILO Cute Stripe Ribbon for Gift Cake Present Wrapping Craft DIY",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-04": [
  {
   "asin": "B0FKH3H3CX",
   "title": "WRAPAHOLIC Cherry Wrapping Paper Roll - Pink Bow Wrapping Paper for Girls",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0929GGJMZ",
   "title": "Reliant Ribbon 92575W-222-40F Satin Value Wired Edge Ribbon, 2-1/2 Inch X 10 Yards",
   "w": 500,
   "h": 333
  }
 ],
 "vwrap-05": [
  {
   "asin": "B0FP4L7DZY",
   "title": "RUSPEPA Kraft Valentine's Day Wrapping Paper Roll, Pink Red Heart Gift Wrap",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CS59KQ52",
   "title": "Ribbli Pink Satin Ribbon 3/8 Inch x 4 Rolls Total 40 Yards- White",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-06": [
  {
   "asin": "B0GKFBCV5F",
   "title": "3 Rolls Pink Valentine's Day Gift Wrapping Paper -17 In x 120 In Per Roll",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GCNN1JW8",
   "title": "CLUEWR Cream Yellow Double Faced Satin Ribbon, 1-1/2 Inches, 50 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-07": [
  {
   "asin": "B0H83ZH6X2",
   "title": "RUSPEPA Gold Foil Striped Wrapping Paper Roll, Peach Stripe",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D9J6J896",
   "title": "Ribbli Ivory Velvet Ribbon 2 Inch for Gift Wrapping",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-08": [
  {
   "asin": "B0C3YRGTTN",
   "title": "LCLAIDYDY 100 PCS Vintage Postcard Set,Post Cards for Mailing 4x6",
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
 "vwrap-09": [
  {
   "asin": "B0GHRH5YSN",
   "title": "WRAPAHOLIC Kraft Vintage Floral Wrapping Paper - Mini Roll - 17 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DNXWBCSD",
   "title": "VATIN Dusty Rose Satin Wired Ribbon 2-1/2\" Dusty Rose Satin Wired",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-10": [
  {
   "asin": "B0CVVT9SQ4",
   "title": "Wax Seal Stamp Kit with 24 Colors Wax Seal Beads 600pcs",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07PF71H7N",
   "title": "10 Yards Burgundy Velvet Ribbon Spool (Wine, 5/8\")",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-11": [
  {
   "asin": "B07KKP6D3Z",
   "title": "Large Brown Kraft Paper Roll - 36\" x 1200\" (100 ft) - Made in USA - Ideal for Gift Wrapping",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DM8Y6X68",
   "title": "BOUBONI 20 Pcs Red Felt Fabric Sheet 8\" x 12\" Assorted Color Felt",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-12": [
  {
   "asin": "B0C8C2492J",
   "title": "50 Mulberry Paper Sheets Plain Colors Origami Design Craft Hand Made",
   "w": 500,
   "h": 405
  },
  {
   "asin": "B0F1N8JZM5",
   "title": "PerkDecor 2Pack 2mm Natural Jute Twine String 1600 Feet Long Twine",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-13": [
  {
   "asin": "B0D5CS38M9",
   "title": "xin's convey DIY Natural Dried Flower Set, Bulk Dried Flowers for Vase",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01767EKXC",
   "title": "SALLYFASHION 100PCS Gift Tags with String Attached, Kraft Paper Hang Tags",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-14": [
  {
   "asin": "B0CNGK1Y9B",
   "title": "JarThenaAMCS 3150Pcs Valentine's Day Mini Heart Stickers Red Pink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CJ5HMJY1",
   "title": "OneDove Dried Rose Petals and Rose Buds, 1 Pound",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-15": [
  {
   "asin": "B0CXXD644N",
   "title": "Flezoo 25 Yards 1-1/2\" Red Satin Ribbon for Crafts Gift Wrapping Wedding",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CQ42PX39",
   "title": "100 Pcs Red Gift Tags Valentine Heart Shaped Paper Tags Blank Heart",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-16": [
  {
   "asin": "B0DJLWJZZQ",
   "title": "Larcenciel 100 Sheet Vintage Newspaper Tissue Paper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FSD93TH1",
   "title": "CLUEWR Burgundy Satin Ribbon, 1-1/2 Inches, 50 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-17": [
  {
   "asin": "B0H74S2664",
   "title": "Merture Gingham Wrapping Paper Roll,17in X 33ft Red Plaid Gift Wrap",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08L3B29WM",
   "title": "RDEXP 100PCS Wooden Buttons Heart-Shaped Natural Wooden Button for Sewing Craft Decoration",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-18": [
  {
   "asin": "B07T1SDMVZ",
   "title": "10 Yards Velvet Ribbon Spool (Pink, 1\")",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B094MLKMPD",
   "title": "Ribbli White Double Faced Satin Ribbon,1-1/2” x Continuous 25",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-19": [
  {
   "asin": "B0GYXS751L",
   "title": "Mini Rose Artificial Flowers Bouquet, 2 Pack Faux Silk Pink Rose Bunches",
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
 "vwrap-20": [
  {
   "asin": "B0GT7VNJCR",
   "title": "Kenaoeo 4 Pcs Heart Shaped Box for Flowers Set with Clear Lids",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F83T6Q8D",
   "title": "TUXIYA 200 Pcs Pink Tissue Paper for Gift Bags,14\"X20\" Tissue Paper Bulk",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-21": [
  {
   "asin": "B0C743LQ3M",
   "title": "White Wrapping Paper Craft Kraft Paper Roll 15\" x 450\",Bulletin Board Paper",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09KQBSP1R",
   "title": "Donghome 120pcs 17\" Bunny Tails Dried Flowers Brown Pampas Grass",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-22": [
  {
   "asin": "B0D49B8BSB",
   "title": "Electric Wax Seal Warmer Kit - Complete Set with Heart Stamp, 600 Wax Beads",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B52ZNVT8",
   "title": "50 Packs 5x7 Envelopes, A7 5x7 Envelopes for Invitations",
   "w": 500,
   "h": 500
  }
 ],
 "vwrap-23": [
  {
   "asin": "B0035LXTYU",
   "title": "Scotch Double-Sided Tape, 1/2 in x 250 in (12.7 mm x 6.35 m), 3 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B001BKHHGS",
   "title": "Scotch 8\" Precision Scissors Great for Everyday Use",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Wrap in Kiss and XO Paper",
  "paras": [
   "<p>Bold print is a statement.</p>",
   "<p>A pile of gifts is wrapped in red and white paper printed with lips and XO with red ribbons here.</p>",
   "<p>Pair loud paper with a plain ribbon.</p>"
  ],
  "key": "vwrap-01"
 },
 {
  "n": 2,
  "title": "Tie a White Satin Bow on Pink Heart Paper",
  "paras": [
   "<p><strong>White ribbon looks fresh on pink.</strong></p>",
   "<p>A pink gift is wrapped in paper with small white hearts and tied with a white satin bow here.</p>",
   "<p>Choose satin for a soft finish.</p>"
  ],
  "key": "vwrap-02"
 },
 {
  "n": 3,
  "title": "Use a Candy-Striped Ribbon on Pink",
  "paras": [
   "<p>Stripes add a playful pop.</p>",
   "<p>A pink gift is tied with a red and white striped ribbon and a With Love tag next to roses here.</p>",
   "<p>Use a ribbon with bold stripes.</p>"
  ],
  "key": "vwrap-03"
 },
 {
  "n": 4,
  "title": "Wrap in Cherry-Print Paper",
  "paras": [
   "<p>Cherry prints feel retro.</p>",
   "<p>Gifts are wrapped in cherry-print pink and white paper tied with pink satin ribbon here. Tie with a ribbon in a soft pink.</p>"
  ],
  "key": "vwrap-04"
 },
 {
  "n": 5,
  "title": "Layer Heart-Print Paper with a Loose Ribbon",
  "paras": [
   "<p>A loose ribbon feels relaxed.</p>",
   "<p>A box is wrapped in pink paper with small red hearts and a loose pink ribbon here. Tie a simple bow and leave long tails.</p>"
  ],
  "key": "vwrap-05"
 },
 {
  "n": 6,
  "title": "Pair Polka Dots with Butter-Yellow Ribbon",
  "paras": [
   "<p><strong>Yellow ribbon is an unexpected twist.</strong></p>",
   "<p>A pink polka-dot gift has a butter-yellow ribbon and a vintage card on a wooden table here.</p>",
   "<p>Choose a soft yellow that matches a vintage card.</p>"
  ],
  "key": "vwrap-06"
 },
 {
  "n": 7,
  "title": "Wrap in Peach and Cream Stripes",
  "paras": [
   "<p>Soft stripes feel calm.</p>",
   "<p>A stack of gifts is wrapped in peach and cream striped paper with cream ribbons and dried flowers here.</p>",
   "<p>Tie each gift with the same ribbon.</p>"
  ],
  "key": "vwrap-07"
 },
 {
  "n": 8,
  "title": "Tuck a Vintage Postcard onto Pink Dots",
  "paras": [
   "<p>A postcard makes a great tag.</p>",
   "<p>A pink polka-dot gift is tied with twine and a vintage postcard tag on lace here.</p>",
   "<p>Use a postcard as the tag.</p>"
  ],
  "key": "vwrap-08"
 },
 {
  "n": 9,
  "title": "Use Vintage Stamp Paper with a Dusty-Pink Bow",
  "paras": [
   "<p>Stamp paper gives a gift character.</p>",
   "<p>A cream gift is wrapped in paper printed with roses and stamps and tied with a dusty pink bow here.</p>",
   "<p>Pair vintage paper with muted ribbon.</p>"
  ],
  "key": "vwrap-09"
 },
 {
  "n": 10,
  "title": "Tie Love-Letter Paper with a Burgundy Ribbon",
  "paras": [
   "<p>Letter print feels romantic. Two stacked gifts are wrapped in cream paper printed with envelopes and wax seals tied with burgundy ribbon here.</p>",
   "<p><strong>Quick tip:</strong> Choose a deep ribbon for contrast.</p>"
  ],
  "key": "vwrap-10"
 },
 {
  "n": 11,
  "title": "Stitch Felt Hearts on Kraft",
  "paras": [
   "<p>Felt hearts add a handmade feel.</p>",
   "<p>Brown paper gifts are tied with twine and decorated with stitched red felt hearts here.</p>",
   "<p>Glue felt hearts or stitch with embroidery thread.</p>"
  ],
  "key": "vwrap-11"
 },
 {
  "n": 12,
  "title": "Fold an Origami Heart for Kraft Paper",
  "paras": [
   "<p><strong>An origami heart is a tiny gift on top.</strong></p>",
   "<p>A kraft-wrapped gift is tied with twine and topped with a red origami heart beside pine here.</p>",
   "<p>Fold a heart from red paper and glue it on.</p>"
  ],
  "key": "vwrap-12"
 },
 {
  "n": 13,
  "title": "Tuck Dried Flowers in Twine on Kraft",
  "paras": [
   "<p>Dried flowers make kraft feel soft.</p>",
   "<p>A cream kraft gift is tied with jute twine and a sprig of dried flowers on a table here.</p>",
   "<p>Slide the stems under the twine.</p>"
  ],
  "key": "vwrap-13"
 },
 {
  "n": 14,
  "title": "Dot Pink Paper with Heart Stickers and Rosebuds",
  "paras": [
   "<p>Stickers are a quick detail.</p>",
   "<p>A pink paper gift has twine, a With Love tag, heart stickers and dried rosebuds here. Add a small cluster of rosebuds and a tag.</p>"
  ],
  "key": "vwrap-14"
 },
 {
  "n": 15,
  "title": "Wrap in Newspaper with a Red Bow",
  "paras": [
   "<p>Newspaper is cheap and chic.</p>",
   "<p>A gift is wrapped in newspaper with a red satin ribbon and a pink heart tag here. Choose a red ribbon for contrast.</p>"
  ],
  "key": "vwrap-15"
 },
 {
  "n": 16,
  "title": "Wrap in Vintage Paper with a Burgundy Ribbon",
  "paras": [
   "<p><strong>Aged paper has instant charm.</strong></p>",
   "<p>Gifts are wrapped in aged newsprint paper with burgundy ribbons and a paper bow here.</p>",
   "<p>Tie with a wide ribbon.</p>"
  ],
  "key": "vwrap-16"
 },
 {
  "n": 17,
  "title": "Tie Red Gingham with a Wooden Heart",
  "paras": [
   "<p>Gingham feels sweet.</p>",
   "<p>A box is wrapped in red gingham paper with twine and a small wooden heart button here.</p>",
   "<p>Add a wooden button for charm.</p>"
  ],
  "key": "vwrap-17"
 },
 {
  "n": 18,
  "title": "Add a Velvet Bow to Linen-Look Paper",
  "paras": [
   "<p>Velvet adds richness.</p>",
   "<p>A gift is wrapped in linen-textured paper with a pink velvet and white ribbon bow here.</p>",
   "<p>Layer two ribbons for dimension.</p>"
  ],
  "key": "vwrap-18"
 },
 {
  "n": 19,
  "title": "Top a Pink Box with a Rose Bouquet",
  "paras": [
   "<p>Flowers turn a box into a bouquet.</p>",
   "<p>A pink wrapped box has a pink satin ribbon and a bouquet of pink and cream roses here.</p>",
   "<p>Glue the bouquet or tuck it under the ribbon.</p>"
  ],
  "key": "vwrap-19"
 },
 {
  "n": 20,
  "title": "Wrap Heart-Shaped Boxes in Floral Print",
  "paras": [
   "<p>Heart boxes are a gift in themselves. Heart-shaped gift boxes are covered in dusty rose floral paper beside roses and candles here.</p>",
   "<p><strong>Quick tip:</strong> Choose boxes with lids that fit.</p>"
  ],
  "key": "vwrap-20"
 },
 {
  "n": 21,
  "title": "Go All-White with a Cream Ribbon",
  "paras": [
   "<p>All white feels serene.</p>",
   "<p>A white gift is tied with cream ribbon and dried grasses beside a tag here.</p>",
   "<p>Use textured white paper.</p>"
  ],
  "key": "vwrap-21"
 },
 {
  "n": 22,
  "title": "Seal a Pink Envelope with a Heart Wax Stamp",
  "paras": [
   "<p><strong>A wax seal makes a letter special.</strong></p>",
   "<p>A pink envelope is sealed with a red heart wax stamp on lace with scattered red hearts here.</p>",
   "<p>Use sealing wax and a heart stamp.</p>"
  ],
  "key": "vwrap-22"
 },
 {
  "n": 23,
  "title": "Set Up a Wrapping Station in Pink and Red",
  "paras": [
   "<p>A wrapping station makes it easy.</p>",
   "<p>A counter has rolls of pink and red paper, ribbons, tape, scissors and gift bags here.</p>",
   "<p>Keep all supplies together so wrapping takes minutes.</p>"
  ],
  "key": "vwrap-23"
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
<p>Great wrapping is mostly about the paper, the ribbon and one small detail.</p>
<p>You don't need to spend more; you need to match them well.</p>
<p>These 23 ideas cover printed paper, kraft, vintage looks and finishing touches, with the ribbon and tag pairings for each.</p>
${photo("hero")}

<h2>Five Rules for Pretty Gift Wrapping</h2>
<p><strong>Use sharp scissors.</strong> Clean cuts make everything look neater.</p>
<p><strong>Match ribbon to paper.</strong> Pick a ribbon in a shade from the print.</p>
<p><strong>Keep folds crisp.</strong> Press each crease flat.</p>
<p><strong>Choose one detail.</strong> A tag, a flower or a charm.</p>
<p><strong>Hide the tape.</strong> Use double-sided tape on the inside.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Gift Wrapping Mistakes (and Fixes)</h2>
<p><strong>Cutting too much paper.</strong> Leave about two inches of overlap.</p>
<p><strong>Using flimsy ribbon.</strong> Choose a ribbon with some body.</p>
<p><strong>Over-decorating.</strong> One detail is enough.</p>
<p><strong>Skipping the tag.</strong> A handwritten tag makes it personal.</p>
<p>Choose one paper and one ribbon, then add a tag. A neat fold and a thoughtful tag beat any amount of decoration.</p>
`;

module.exports = { body };
