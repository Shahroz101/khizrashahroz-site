// Body content for "19 Wall Molding Ideas That Make Plain Walls Look Custom". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "wall-molding-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "wall-molding-ideas-products";

const PHOTOS = {
 "molding-01": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/707135579032816785/",
  "label": "Frame the Wall Behind the Sofa",
  "alt": "Cream picture-frame molding behind a gray sofa with sconces and art"
 },
 "hero": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/707135579032816785/",
  "label": "Frame the Wall Behind the Sofa",
  "alt": "Cream picture-frame molding behind a gray sofa with sconces and art"
 },
 "molding-02": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/933230354055515491/",
  "label": "Run Tall Panels up a High Wall",
  "alt": "Tall greige vertical wall panels behind a sectional sofa"
 },
 "molding-03": {
  "w": 736,
  "h": 1134,
  "pin": "https://www.pinterest.com/pin/723109283979299159/",
  "label": "Choose Large Squares for a Modern Look",
  "alt": "Cream wall with a grid of large square molding panels beside a dining table"
 },
 "molding-04": {
  "w": 1200,
  "h": 2150,
  "pin": "https://www.pinterest.com/pin/549228117083513405/",
  "label": "Use Two Levels in the Hall",
  "alt": "Cream wall panels with chair rail above a bench and sconce in a hall"
 },
 "molding-05": {
  "w": 735,
  "h": 1105,
  "pin": "https://www.pinterest.com/pin/298504281580220120/",
  "label": "Pair Molding with Wood Slats",
  "alt": "Molded cream wall next to a wood slat panel with a picture light"
 },
 "molding-06": {
  "w": 736,
  "h": 1004,
  "pin": "https://www.pinterest.com/pin/343962490314670044/",
  "label": "Paint the Wainscot Sage",
  "alt": "Sage green wainscoting below a cream wall with framed botanical prints"
 },
 "molding-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/429319777002937477/",
  "label": "Use Beadboard as the Budget Wainscot",
  "alt": "White beadboard wainscot topped by blue floral wallpaper"
 },
 "molding-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/374221050315483577/",
  "label": "Add Crown and Chair Rail Together",
  "alt": "Room with crown molding, chair rail, and wainscoting panels below an armchair"
 },
 "molding-09": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/4593390253541143104/",
  "label": "Paint Entry Beadboard Navy",
  "alt": "Navy beadboard wainscot behind a console table and round mirror"
 },
 "molding-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/333829391154347442/",
  "label": "Paint the Grid the Same Sage",
  "alt": "Sage green wall with a grid of molding panels above a wood cabinet"
 },
 "molding-11": {
  "w": 1078,
  "h": 1459,
  "pin": "https://www.pinterest.com/pin/569916527868488761/",
  "label": "Frame Wallpaper Like Art",
  "alt": "Floral wallpaper panels framed by deep green molding"
 },
 "molding-12": {
  "w": 735,
  "h": 746,
  "pin": "https://www.pinterest.com/pin/2955556003776509/",
  "label": "Go Deep Navy for a Moody Wall",
  "alt": "Deep navy recessed panels on a wall beside an arched window"
 },
 "molding-13": {
  "w": 1080,
  "h": 1247,
  "pin": "https://www.pinterest.com/pin/716776096983391917/",
  "label": "Frame a Mural in Molding",
  "alt": "Chinoiserie wallpaper panels inside molding frames above a dining table"
 },
 "molding-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/350577152266572782/",
  "label": "Add Arched Panels",
  "alt": "Row of arched molding panels behind an armchair and olive tree"
 },
 "molding-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/17873729766900590/",
  "label": "Put Arches Behind the Bed",
  "alt": "Arched molding panels with round lights above a bed"
 },
 "molding-16": {
  "w": 1200,
  "h": 1810,
  "pin": "https://www.pinterest.com/pin/1688918606580407/",
  "label": "Limewash the Arches",
  "alt": "Arched panels in a limewash finish behind a curved sofa"
 },
 "molding-17": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/4608026954405455424/",
  "label": "Angle the Lines for a Modern Wall",
  "alt": "Neutral wall with angled geometric molding lines behind a sofa"
 },
 "molding-18": {
  "w": 640,
  "h": 1136,
  "pin": "https://www.pinterest.com/pin/4603523376605835840/",
  "label": "Use Ornate Appliqués for a Traditional Room",
  "alt": "Ornate French-style applique molding on a cream wall"
 },
 "molding-19": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/1134273856192639645/",
  "label": "Frame Built-In Niche Shelves",
  "alt": "Molded wall with a recessed shelf niche holding vases and plants"
 }
};

const PRODUCTS = {
 "molding-01": [
  {
   "asin": "B0F1MTTLYM",
   "title": "Peel and Stick Wall Molding Kit, Set of 6 Frames",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GVXVMJMS",
   "title": "Flexible Paintable Molding Trim, 2.25 Inch x 8 Ft",
   "w": 500,
   "h": 500
  }
 ],
 "molding-02": [
  {
   "asin": "B0FXLS85WY",
   "title": "Peel and Stick Wainscoting Panels, 3 Set, 20 x 27 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GN7KRWZ7",
   "title": "Interior Paint and Primer, Flat, Natural Beige, 1 Gallon",
   "w": 500,
   "h": 499
  }
 ],
 "molding-03": [
  {
   "asin": "B0D473GLW3",
   "title": "Flexible Wall Molding Trim, 20 Ft x 1.6 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B010FYZJFQ",
   "title": "Heavy Duty Construction Adhesive, Gap Filling, 9 oz",
   "w": 500,
   "h": 500
  }
 ],
 "molding-04": [
  {
   "asin": "B0HBPCLR3T",
   "title": "Premade Board and Batten Wainscoting Kit, Paintable",
   "w": 346,
   "h": 500
  },
  {
   "asin": "B0BKFWG4M2",
   "title": "Dimmable Plug-In Wall Sconces, Set of 2, Brushed Brass",
   "w": 500,
   "h": 500
  }
 ],
 "molding-05": [
  {
   "asin": "B0FDLFB63X",
   "title": "Peel and Stick Wood Slat Wall Panel, 118 x 15.75 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B1HKQZZ5",
   "title": "Plug-In LED Picture Light, 14 Inch, Antique Brass",
   "w": 500,
   "h": 500
  }
 ],
 "molding-06": [
  {
   "asin": "B00KZKYAFQ",
   "title": "Waterproof PVC Wainscoting Trim Kit, Chair Rail and Base",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FX91M8F8",
   "title": "All-In-One Paint and Primer, Sage Green, Satin",
   "w": 500,
   "h": 500
  }
 ],
 "molding-07": [
  {
   "asin": "B0HJ1J6SJZ",
   "title": "Paintable Beadboard Wainscoting Panels, White",
   "w": 375,
   "h": 500
  },
  {
   "asin": "B0G586KK8V",
   "title": "Navy Blue Floral Peel and Stick Wallpaper",
   "w": 500,
   "h": 500
  }
 ],
 "molding-08": [
  {
   "asin": "B0G7YP1D1Y",
   "title": "Polystyrene Crown Molding, 8-Pack, 8 Ft Each",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CWB77R2T",
   "title": "Solid Wood Chair Rail Moulding, 3 Inch",
   "w": 500,
   "h": 500
  }
 ],
 "molding-09": [
  {
   "asin": "B0FH6Q5LX2",
   "title": "Beadboard Wainscoting Wall Panel Kit, Paintable",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CKMKM4PL",
   "title": "Gold Round Wall Mirror, 24 Inch, Brushed Metal Frame",
   "w": 500,
   "h": 500
  }
 ],
 "molding-10": [
  {
   "asin": "B0D9WVV3XC",
   "title": "Interior Paint, Silverado Sage, 1 Gallon",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GXV45L5Y",
   "title": "Peel and Stick Wall Molding Box Trim Set",
   "w": 500,
   "h": 402
  }
 ],
 "molding-11": [
  {
   "asin": "B0DK6JGTMY",
   "title": "Vintage Green Bird Peel and Stick Wallpaper, Chinoiserie",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GDW7TVJ7",
   "title": "Wall Molding 3 Pack, Wainscoting Panel Kit, White",
   "w": 500,
   "h": 500
  }
 ],
 "molding-12": [
  {
   "asin": "B0GN6D9SFL",
   "title": "Interior Paint and Primer, Flat, Deep Blue, 1 Gallon",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DL9X2FM9",
   "title": "Persian-Inspired Washable Area Rug, 5x7, Blue",
   "w": 500,
   "h": 500
  }
 ],
 "molding-13": [
  {
   "asin": "B0GJ4ZKBTQ",
   "title": "Beige Chinoiserie Bird Wall Mural, Peel and Stick",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GS8ZX5DN",
   "title": "Pre-Cut Wall Molding Kit, 6 Pieces, Wainscoting Panels",
   "w": 500,
   "h": 500
  }
 ],
 "molding-14": [
  {
   "asin": "B0HF4VQGCK",
   "title": "Premade Arch Board and Batten Wall Panel Kit, 3 Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DPZNRLF8",
   "title": "Faux Olive Tree, 6 Ft, Artificial Indoor",
   "w": 500,
   "h": 500
  }
 ],
 "molding-15": [
  {
   "asin": "B0GHNHS518",
   "title": "Solid Wood Round Plug-In Wall Sconce, 11.8 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H1WJGSL2",
   "title": "Matte Flexible Self Adhesive Wall Molding Trim, DIY Arch",
   "w": 500,
   "h": 500
  }
 ],
 "molding-16": [
  {
   "asin": "B0C3BH7VZB",
   "title": "Lime Wash Paint, Natural Matte Finish",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H1WKZT3V",
   "title": "DIY Arch Paneling, Paintable Peel and Stick Molding",
   "w": 500,
   "h": 500
  }
 ],
 "molding-17": [
  {
   "asin": "B0F7R6SLVC",
   "title": "3D Wall Panels, 20 Pack, PVC, 11.8 Inch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000BQWD12",
   "title": "Delicate Surface Painter's Tape, 1 Inch",
   "w": 500,
   "h": 251
  }
 ],
 "molding-18": [
  {
   "asin": "B0GMH5TXGZ",
   "title": "Decorative Corner Molding, French Style, 4 Pieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FCRV1RF4",
   "title": "Corner Wall Molding, French Wainscoting Panel, 4 Pieces",
   "w": 500,
   "h": 500
  }
 ],
 "molding-19": [
  {
   "asin": "B0DK1BWQKR",
   "title": "Oak Floating Shelves, 36 Inch, 2 Pack",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DZ256CQG",
   "title": "LED Wall Sconces, Set of Two, Black",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Frame the Wall Behind the Sofa",
  "paras": [
   "<p>Picture-frame molding is the easiest way to make a plain wall look custom.</p>",
   "<p>Thin cream rectangles surround sconces and art behind a gray sofa here.</p>",
   "<p>Keep the margin from floor, ceiling and corners equal, usually three to six inches, and tape the layout first.</p>"
  ],
  "key": "molding-01"
 },
 {
  "n": 2,
  "title": "Run Tall Panels up a High Wall",
  "paras": [
   "<p><strong>Narrow vertical panels draw the eye up and make a tall wall feel deliberate.</strong></p>",
   "<p>Greige panels rise behind a sectional here.</p>",
   "<p>Keep each panel eighteen to thirty inches wide and make the gap match the trim width.</p>"
  ],
  "key": "molding-02"
 },
 {
  "n": 3,
  "title": "Choose Large Squares for a Modern Look",
  "paras": [
   "<p>Bigger squares read modern; smaller ones read traditional.</p>",
   "<p>A grid of large squares covers a cream wall beside a dining table here.</p>",
   "<p>Aim for squares at least twenty-four inches wide and use adhesive plus brad nails.</p>"
  ],
  "key": "molding-03"
 },
 {
  "n": 4,
  "title": "Use Two Levels in the Hall",
  "paras": [
   "<p>Hall walls take scuffs, and panels hide wear.</p>",
   "<p>Cream panels and a chair rail sit above a bench and sconce here. Use satin or semi-gloss on the lower panels and a flat finish above.</p>"
  ],
  "key": "molding-04"
 },
 {
  "n": 5,
  "title": "Pair Molding with Wood Slats",
  "paras": [
   "<p>A second texture adds depth.</p>",
   "<p>A molded cream wall sits next to a wood slat panel with a picture light here. Let one texture lead and the other support, about two to one.</p>"
  ],
  "key": "molding-05"
 },
 {
  "n": 6,
  "title": "Paint the Wainscot Sage",
  "paras": [
   "<p><strong>A two-tone wall adds color without overwhelming a room.</strong></p>",
   "<p>Sage wainscoting sits below a cream wall with framed botanical prints here.</p>",
   "<p>Place the top rail at about one-third of the wall height, thirty-two to thirty-six inches in an eight-foot room.</p>"
  ],
  "key": "molding-06"
 },
 {
  "n": 7,
  "title": "Use Beadboard as the Budget Wainscot",
  "paras": [
   "<p>Beadboard comes in sheets, so it's faster than individual boards.</p>",
   "<p>White beadboard sits below blue floral wallpaper here.</p>",
   "<p>Prime well, caulk the top edge and add a cap rail.</p>",
   "<p>In a bathroom, choose moisture-resistant panels.</p>"
  ],
  "key": "molding-07"
 },
 {
  "n": 8,
  "title": "Add Crown and Chair Rail Together",
  "paras": [
   "<p>Molding at ceiling and chair height frames the wall like a picture.</p>",
   "<p>Crown, a chair rail and wainscoting panels surround an armchair here.</p>",
   "<p>Choose crown three to four inches deep for an eight-foot ceiling and five or more above nine feet.</p>",
   "<p>Paint it the wall color for a soft look.</p>"
  ],
  "key": "molding-08"
 },
 {
  "n": 9,
  "title": "Paint Entry Beadboard Navy",
  "paras": [
   "<p>Dark lower walls hide scuffs from shoes, bags and umbrellas.</p>",
   "<p>Navy beadboard stands behind a console table and a round mirror here.</p>",
   "<p>Use satin or semi-gloss and hang the mirror's center at fifty-seven to sixty inches.</p>"
  ],
  "key": "molding-09"
 },
 {
  "n": 10,
  "title": "Paint the Grid the Same Sage",
  "paras": [
   "<p>Monochrome paneling lets texture do the talking. A grid of molding panels sits on a sage wall above a wood cabinet here.</p>",
   "<p><strong>Quick tip:</strong> Use the same color and finish on the wall and the molding.</p>"
  ],
  "key": "molding-10"
 },
 {
  "n": 11,
  "title": "Frame Wallpaper Like Art",
  "paras": [
   "<p>A framed panel lets you try a bold print in a small area.</p>",
   "<p>Floral wallpaper panels sit inside deep green molding here.</p>",
   "<p>Hang the paper first, then install the molding over its edges to hide the seams.</p>"
  ],
  "key": "molding-11"
 },
 {
  "n": 12,
  "title": "Go Deep Navy for a Moody Wall",
  "paras": [
   "<p><strong>Dark color makes the shadows around molding look deeper.</strong></p>",
   "<p>Deep navy recessed panels sit beside an arched window here.</p>",
   "<p>Choose matte or eggshell to avoid glare, and plan sconces and lamps before painting.</p>"
  ],
  "key": "molding-12"
 },
 {
  "n": 13,
  "title": "Frame a Mural in Molding",
  "paras": [
   "<p>A framed mural looks like a painting from an old house.</p>",
   "<p>Chinoiserie wallpaper fills molding frames above a dining table here.</p>",
   "<p>Cut each panel an inch larger than the opening and trim it on the wall.</p>"
  ],
  "key": "molding-13"
 },
 {
  "n": 14,
  "title": "Add Arched Panels",
  "paras": [
   "<p>Curves soften a room full of straight lines.</p>",
   "<p>A row of arched molding panels stands behind an armchair and an olive tree here. Trace each arch with a string-and-pencil compass and keep them all the same width.</p>"
  ],
  "key": "molding-14"
 },
 {
  "n": 15,
  "title": "Put Arches Behind the Bed",
  "paras": [
   "<p>The wall behind the bed is the natural spot for a statement.</p>",
   "<p>Arched panels with round lights hang above a bed here. Size the arches around the headboard and center a sconce in each one.</p>"
  ],
  "key": "molding-15"
 },
 {
  "n": 16,
  "title": "Limewash the Arches",
  "paras": [
   "<p><strong>A limewash finish makes arches feel handcrafted.</strong></p>",
   "<p>Arched panels in a plaster-look finish sit behind a curved sofa here.</p>",
   "<p>Apply two thin coats with a wide brush in crisscross strokes, and test on a scrap first.</p>"
  ],
  "key": "molding-16"
 },
 {
  "n": 17,
  "title": "Angle the Lines for a Modern Wall",
  "paras": [
   "<p>Geometric molding is the modern take on trim.</p>",
   "<p>Angled lines run across a neutral wall behind a sofa here.</p>",
   "<p>Lay them out with painter's tape and a laser level, and use three angles or fewer.</p>"
  ],
  "key": "molding-17"
 },
 {
  "n": 18,
  "title": "Use Ornate Appliqués for a Traditional Room",
  "paras": [
   "<p>Decorative pieces dress a flat wall in classic French style.</p>",
   "<p>Cream appliqué molding decorates this wall.</p>",
   "<p>Choose lightweight polyurethane: it glues on, takes paint and cuts easily.</p>"
  ],
  "key": "molding-18"
 },
 {
  "n": 19,
  "title": "Frame Built-In Niche Shelves",
  "paras": [
   "<p>Trim around a niche makes it look architectural.</p>",
   "<p>A molded wall surrounds a recessed shelf holding vases and plants here.</p>",
   "<p>Make niches four to six inches deep with shelves ten to twelve inches apart, and paint the inside a shade darker.</p>"
  ],
  "key": "molding-19"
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
<p>A flat wall has no shadows, and a room without shadows can feel unfinished.</p>
<p>Molding adds lines that catch the light and makes an ordinary room look tailored.</p>
<p>These 19 ideas cover frames, wainscoting, arches, color and geometry, with the measurements that decide whether trim looks built in or stuck on.</p>
${photo("hero")}

<h2>Five Rules for Wall Molding That Looks Built In</h2>
<p><strong>Plan the layout in tape first.</strong> Stick it on the wall and step back before you cut anything.</p>
<p><strong>Keep margins equal.</strong> The same gap from ceiling, floor and corners looks deliberate.</p>
<p><strong>Paint trim and wall together.</strong> One color and finish lets the shadows do the work.</p>
<p><strong>Caulk every seam.</strong> Filled joints and nail holes are what make it look custom.</p>
<p><strong>Use a durable finish low.</strong> Satin or semi-gloss on the lower wall wipes clean.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Wall Molding Mistakes (and Fixes)</h2>
<p><strong>Uneven spacing.</strong> Measure twice and mark the layout with painter's tape.</p>
<p><strong>Skipping caulk.</strong> Fill gaps and nail holes before you paint.</p>
<p><strong>Choosing the wrong scale.</strong> Match crown and panel size to the ceiling height.</p>
<p><strong>Molding every wall.</strong> Start with one and let it be the feature.</p>
<p>Start with the first wall you see when you walk in. One finished wall will show you whether you want to keep going, and you can add more later.</p>
`;

module.exports = { body };
