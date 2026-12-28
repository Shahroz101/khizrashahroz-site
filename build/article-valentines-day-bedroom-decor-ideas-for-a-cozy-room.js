// Body content for "8 Cozy Valentine's Day Bedroom Decor Ideas for a Soft, Romantic Room". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-bedroom-decor-ideas-for-a-cozy-room";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-bedroom-decor-ideas-for-a-cozy-room-products";

const PHOTOS = {
 "vcozy-01": {
  "w": 474,
  "h": 844,
  "pin": "https://www.pinterest.com/pin/24840235439428392/",
  "label": "Fill the Room with Heart Balloons",
  "alt": "Bedroom with pink and red heart foil balloons floating overhead, pink gift boxes, and a round pink rug"
 },
 "hero": {
  "w": 474,
  "h": 844,
  "pin": "https://www.pinterest.com/pin/24840235439428392/",
  "label": "Fill the Room with Heart Balloons",
  "alt": "Bedroom with pink and red heart foil balloons floating overhead, pink gift boxes, and a round pink rug"
 },
 "vcozy-02": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4593531013996389696/",
  "label": "Arch Flowers over the Headboard",
  "alt": "White bed with a garland of pink and white roses arching over the headboard in morning light"
 },
 "vcozy-03": {
  "w": 816,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/556687203961265745/",
  "label": "Build a Blush Canopy with a Floor Lounge",
  "alt": "Bedroom corner with blush sheer canopy, fairy lights, floor cushions, a tray with drinks, and roses"
 },
 "vcozy-04": {
  "w": 864,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/1083749098192376990/",
  "label": "Frame a Mirror with an Envelope Garland",
  "alt": "Full-length mirror outlined by a garland of red and pink paper envelopes, with heart balloons and a felt heart banner"
 },
 "vcozy-05": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4594727272389316160/",
  "label": "Hang a Heart Mobile by the Window",
  "alt": "Mobile of red and patterned paper hearts hanging from a ring beside a window with a lit candle"
 },
 "vcozy-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1151654936002282067/",
  "label": "Wrap the Window in Lights and Hearts",
  "alt": "Bedroom window covered in white fairy lights with red and pink felt hearts, a bouquet, and a heart lamp on the sill"
 },
 "vcozy-07": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1132514637585057506/",
  "label": "Dress the Bed in Soft Pink",
  "alt": "Bed with soft pink bedding and pillows, candles, and scattered petals by a large sunlit window"
 },
 "vcozy-08": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/6403624466928016/",
  "label": "Set Up a Bedroom Tent for Date Night",
  "alt": "Cozy tent made of sheer fabric and lights in a bedroom with cushions, a bouquet, drinks, and pizza"
 }
};

const PRODUCTS = {
 "vcozy-01": [
  {
   "asin": "B0G65BPYTB",
   "title": "Red Pink Bow Heart Balloons, 20 PCS for Valentine's Day Wedding Birthday",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D455RLM1",
   "title": "BoShahai 10 PCS Pink Gift Boxes with Lids, 10.6x7.8x3.1 Inch Proposal Boxes",
   "w": 500,
   "h": 500
  }
 ],
 "vcozy-02": [
  {
   "asin": "B0H1C1KH13",
   "title": "FYSUIMU 24Pcs 31.5 Inch Pink White Artificial Rose Vine Garland Faux",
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
 "vcozy-03": [
  {
   "asin": "B0CWGWH3H5",
   "title": "OVZME Blush Pink Sheer Curtains 84 Inches Long 2 Panels - Soft Light",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F8NXLJ1G",
   "title": "1 MIDDLE ONE Floor Pillow Set of 2, Memory Foam Meditation Cushion",
   "w": 500,
   "h": 500
  }
 ],
 "vcozy-04": [
  {
   "asin": "B09JK4CC3M",
   "title": "120 Pack Mini Envelopes Pink Small Envelopes Tiny Pocket with Gummed",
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
 "vcozy-05": [
  {
   "asin": "B09XBCK6MZ",
   "title": "Caydo 3 Pieces 14/16/18Inch Large Round Embroidery Hoops Kit",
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
 "vcozy-06": [
  {
   "asin": "B08YZ3W48D",
   "title": "Dazzle Bright Window Curtain String Lights",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0821ZYMVC",
   "title": "Felt Heart Garland Banner, Pre-Strung",
   "w": 500,
   "h": 500
  }
 ],
 "vcozy-07": [
  {
   "asin": "B09ZPBHL4Y",
   "title": "Bedsure Duvet Cover Queen Size, 3Pcs Double Brushed Bedding Set, Blush Pink",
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
 "vcozy-08": [
  {
   "asin": "B0DNZFDFK1",
   "title": "Sumbababy Extra Large Kids Play Tent Indoor with Star Lights & Flags",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FNQP7DY4",
   "title": "Teepee Tent for Kids with BBQ Pretend Play Toys",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Fill the Room with Heart Balloons",
  "paras": [
   "<p>Foil heart balloons fill a room fast.</p>",
   "<p>Pink and red heart balloons float overhead with pink gift boxes and a round pink rug here.</p>",
   "<p>Tie each balloon to a ribbon and weight the ribbons to the floor.</p>"
  ],
  "key": "vcozy-01"
 },
 {
  "n": 2,
  "title": "Arch Flowers over the Headboard",
  "paras": [
   "<p><strong>A floral arch makes the bed the focal point.</strong></p>",
   "<p>A garland of pink and white roses arches over a white bed headboard in morning light here.</p>",
   "<p>Use faux roses on a wire frame so it lasts all week.</p>"
  ],
  "key": "vcozy-02"
 },
 {
  "n": 3,
  "title": "Build a Blush Canopy with a Floor Lounge",
  "paras": [
   "<p>A canopy turns a corner into a retreat.</p>",
   "<p>A blush sheer canopy, fairy lights, floor cushions, a tray of drinks and roses fill a bedroom corner here.</p>",
   "<p>Hang the sheer fabric from a ceiling hook and add lights behind it.</p>"
  ],
  "key": "vcozy-03"
 },
 {
  "n": 4,
  "title": "Frame a Mirror with an Envelope Garland",
  "paras": [
   "<p>A mirror reflects the decor and doubles it.</p>",
   "<p>A full-length mirror is outlined by a garland of red and pink envelopes with heart balloons and a felt heart here. Tuck notes in the envelopes before you hang them.</p>"
  ],
  "key": "vcozy-04"
 },
 {
  "n": 5,
  "title": "Hang a Heart Mobile by the Window",
  "paras": [
   "<p>A mobile moves with a breeze.</p>",
   "<p>A mobile of red and patterned paper hearts hangs from a ring beside a window with a lit candle here. Use fishing line at different lengths to make it look floating.</p>"
  ],
  "key": "vcozy-05"
 },
 {
  "n": 6,
  "title": "Wrap the Window in Lights and Hearts",
  "paras": [
   "<p><strong>A window of lights glows from outside too.</strong></p>",
   "<p>A bedroom window is covered in white fairy lights with red and pink felt hearts, a bouquet and a heart lamp here.</p>",
   "<p>Run lights in vertical strands and clip hearts to them.</p>"
  ],
  "key": "vcozy-06"
 },
 {
  "n": 7,
  "title": "Dress the Bed in Soft Pink",
  "paras": [
   "<p>Bedding does most of the work.</p>",
   "<p>A bed with soft pink bedding, pillows, candles and scattered petals sits by a large sunlit window here.</p>",
   "<p>Layer two shades of pink and add a cream throw.</p>"
  ],
  "key": "vcozy-07"
 },
 {
  "n": 8,
  "title": "Set Up a Bedroom Tent for Date Night",
  "paras": [
   "<p>A tent makes a night in feel like an event.</p>",
   "<p>A tent of sheer fabric and lights sits in a bedroom with cushions, a bouquet, drinks and pizza here.</p>",
   "<p>Use a clothes rack or ceiling hook to hold the fabric.</p>"
  ],
  "key": "vcozy-08"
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
<p>A romantic bedroom is mostly about softness: warm light, layered fabric and one or two heart details.</p>
<p>You don't need to cover every surface.</p>
<p>These 8 ideas cover balloons, flowers, canopies and lights, with the setup that makes each one feel calm and not cluttered.</p>
${photo("hero")}

<h2>Five Rules for a Cozy Valentine's Bedroom</h2>
<p><strong>Use warm light.</strong> Lamps, fairy lights and candles beat overhead bulbs.</p>
<p><strong>Keep the palette soft.</strong> Blush, cream and one deeper red read calm.</p>
<p><strong>Layer textiles.</strong> Throws, cushions and sheer fabric add comfort.</p>
<p><strong>Choose one focal point.</strong> The bed, a window or a mirror is enough.</p>
<p><strong>Use LED candles.</strong> They're safer near fabric and paper.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Romantic Bedroom Mistakes (and Fixes)</h2>
<p><strong>Using real flames near fabric.</strong> Switch to LED candles around textiles.</p>
<p><strong>Too many decorations.</strong> Remove a third of what you planned.</p>
<p><strong>Harsh lighting.</strong> Dim the lights and add a lamp.</p>
<p><strong>Forgetting comfort.</strong> Add cushions and a throw to anything you set on the floor.</p>
<p>Choose one setup, add warm light and keep the rest calm. A cozy room is built on what you leave out.</p>
`;

module.exports = { body };
