// Body content for "16 Heart-Shaped Dessert Ideas for Valentine's Day". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-heart-shaped-dessert-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-day-heart-shaped-dessert-ideas-products";

const PHOTOS = {
 "vhdess-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/187532771963117672/",
  "label": "Pipe Red and Pink Heart Macarons",
  "alt": "Plate of heart-shaped macarons in red and pink with gold leaf flecks"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/187532771963117672/",
  "label": "Pipe Red and Pink Heart Macarons",
  "alt": "Plate of heart-shaped macarons in red and pink with gold leaf flecks"
 },
 "vhdess-02": {
  "w": 600,
  "h": 831,
  "pin": "https://www.pinterest.com/pin/182466222399229071/",
  "label": "Fill Raspberry Heart Macarons",
  "alt": "Pink heart-shaped macarons filled with raspberry jam and topped with a raspberry"
 },
 "vhdess-03": {
  "w": 900,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/1136384918513216881/",
  "label": "Pile Heart Meringue Cookies",
  "alt": "Cake stand piled with pink heart-shaped meringue cookies with swirled edges"
 },
 "vhdess-04": {
  "w": 1600,
  "h": 2400,
  "pin": "https://www.pinterest.com/pin/609463762063427058/",
  "label": "Sandwich Strawberry Heart Cookies",
  "alt": "Pink heart-shaped sandwich cookies filled with cream, with crumbs and a swirl of frosting on marble"
 },
 "vhdess-05": {
  "w": 736,
  "h": 1050,
  "pin": "https://www.pinterest.com/pin/938789484862700212/",
  "label": "Fill Vanilla Hearts with Pink Buttercream",
  "alt": "Plate of golden heart-shaped cookies sandwiched with swirls of pink buttercream"
 },
 "vhdess-06": {
  "w": 784,
  "h": 1168,
  "pin": "https://www.pinterest.com/pin/362821313754232425/",
  "label": "Frost Heart Brownies",
  "alt": "Brownies cut into heart shapes topped with swirls of chocolate frosting and small pink hearts"
 },
 "vhdess-07": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/574209021265898475/",
  "label": "Glaze Mini Chocolate Mousse Cakes",
  "alt": "Heart-shaped chocolate mousse cakes with a glossy glaze topped with edible flowers and gold"
 },
 "vhdess-08": {
  "w": 375,
  "h": 500,
  "pin": "https://www.pinterest.com/pin/919438080163093249/",
  "label": "Mold Pink and White Chocolate Hearts",
  "alt": "White plate of faceted heart-shaped chocolates in pink and white with marshmallows nearby"
 },
 "vhdess-09": {
  "w": 800,
  "h": 1201,
  "pin": "https://www.pinterest.com/pin/28429041390789528/",
  "label": "Fill White Chocolate Raspberry Hearts",
  "alt": "Pink heart-shaped plate with white chocolate hearts, one broken open to show a raspberry filling"
 },
 "vhdess-10": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/804737027211526039/",
  "label": "Layer Strawberry Cream Puff Pastry Hearts",
  "alt": "Heart-shaped puff pastry layered with whipped cream and strawberries, drizzled with chocolate"
 },
 "vhdess-11": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1104648614908177565/",
  "label": "Fill Cherry Heart Hand Pies",
  "alt": "Golden hand pies with a heart cut-out showing cherry filling, on a cooling rack with fresh cherries"
 },
 "vhdess-12": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/800655640054174731/",
  "label": "Fill Puff Pastry Heart Tarts with Berries",
  "alt": "Two heart-shaped puff pastry tarts filled with whipped cream and topped with berries and mint"
 },
 "vhdess-13": {
  "w": 600,
  "h": 1065,
  "pin": "https://www.pinterest.com/pin/4593601341154802752/",
  "label": "Dust Heart Scones with Powdered Sugar",
  "alt": "Board of golden heart-shaped scones dusted with powdered sugar beside a heart cookie cutter"
 },
 "vhdess-14": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/379920918587660194/",
  "label": "Roll a Heart-Shaped Cinnamon Roll",
  "alt": "Cinnamon roll shaped into a heart with icing and heart sprinkles on a pink plate"
 },
 "vhdess-15": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/707909635221910004/",
  "label": "Coat Heart Donuts in Sugar",
  "alt": "Plate of heart-shaped donuts coated in sugar with strawberries nearby"
 },
 "vhdess-16": {
  "w": 724,
  "h": 1086,
  "pin": "https://www.pinterest.com/pin/729160995945467761/",
  "label": "Bake Heart-Shaped Pavlovas with Berries",
  "alt": "Heart-shaped meringue nests topped with whipped cream, raspberries, and blackberries on a cream plate"
 }
};

const PRODUCTS = {
 "vhdess-01": [
  {
   "asin": "B0DT46SVK4",
   "title": "Luckyiren Macaron Silicone Baking Mats, 2 Pack Half Sheet Set, Gray/Beige",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BGPG2Y5K",
   "title": "Cobakey Genuine Edible Gold Leaf Flakes - 50mg Edible Gold Flakes",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-02": [
  {
   "asin": "B00AEDS13G",
   "title": "Stonewall Kitchen Seedless Raspberry Jam, Raspberry Jelly, 12.5 Ounces",
   "w": 358,
   "h": 500
  },
  {
   "asin": "B086V2XPRD",
   "title": "Wholesome Yum Premium Fine Blanched Almond Flour For Baking, Keto, Low Carb",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-03": [
  {
   "asin": "B0CGNZ7BGR",
   "title": "Riccle Piping Bags and Tips Set, 11.8 Inch 100 Anti Burst Piping Bags",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01MUZPEHR",
   "title": "Judee's Gluten Free Complete Meringue Powder Mix - Royal Icing Mix",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-04": [
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01GCNUH6U",
   "title": "Duncan Hines Creamy Cream Cheese Flavored Frosting, 16 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-05": [
  {
   "asin": "B0DB6NWCFB",
   "title": "XO Baking Co. Gluten Free Small Batch Shortbread Cookie Mix; Non-GMO",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000VTPFFK",
   "title": "Chefmaster Rose Pink Liqua-Gel® Food Coloring",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-06": [
  {
   "asin": "B0C1NR93QM",
   "title": "SILIVO 2 Pack Heart Shaped Cupcake Pan, Nonstick Heart Shaped Muffin Pans",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B003ZZC0D2",
   "title": "Duncan Hines Creamy Chocolate Flavored Frosting, 16 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-07": [
  {
   "asin": "B0CLNGYSPQ",
   "title": "OCPO Kitchen Heart Silicone Mold for Baking Mousse Cake, 8 Cavities",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07VHTDX72",
   "title": "EDDE Chocolate Mirror Glaze, One 11-Pound Pail",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-08": [
  {
   "asin": "B01HNJF0CI",
   "title": "BAKER DEPOT 6 Holes Heart Shaped Silicone Mold For Chocolate Cake",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H2X3C6J1",
   "title": "Melting Chocolate Wafers",
   "w": 419,
   "h": 500
  }
 ],
 "vhdess-09": [
  {
   "asin": "B0BXC7C32L",
   "title": "2 Pcs Heart Silicone Molds",
   "w": 500,
   "h": 495
  },
  {
   "asin": "B01LYYI8E1",
   "title": "Merckens White Coating Melting Wafers, 5 lb (80 oz)",
   "w": 500,
   "h": 481
  }
 ],
 "vhdess-10": [
  {
   "asin": "B000Q7KAYI",
   "title": "Pepperidge Farm Puff Pastry Sheets Frozen, 17.3 Oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000SKM6WM",
   "title": "Reddi-wip Original Whipped Topping Made with Real Cream, 13 oz.",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-11": [
  {
   "asin": "B0HG1D335F",
   "title": "Mhyfnva 3 Pcs Mini Hand Pie Press Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D1L18W7H",
   "title": "Amazon Grocery, Cherry Pie Filling, 21 Oz",
   "w": 403,
   "h": 500
  }
 ],
 "vhdess-12": [
  {
   "asin": "B08GCVB8S6",
   "title": "Large Heart Cookie Cutter Set-4/6/8 Inch Heart Cake Mold Ring Pancake",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B000Q7KAYI",
   "title": "Pepperidge Farm Puff Pastry Sheets, Frozen",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-13": [
  {
   "asin": "B01JGRDMLQ",
   "title": "Sticky Fingers Scone Mix Variety Pack of 4 (Original, Wild Blueberry, Tart Cherry",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07Z659RDQ",
   "title": "BakingWorld Heart Cookie Cutter Set,9 Piece Heart Shapes Stainless",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-14": [
  {
   "asin": "B000PU3P5M",
   "title": "Pillsbury Cinnamon Rolls with Original Icing, Holiday Baking, 8 Ct, 12.4 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G5ZX8KPT",
   "title": "Sweets Indeed Bulk Mini Heart Sprinkles for Valentine's Day, 1.15 lb",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-15": [
  {
   "asin": "B0CM6H4W5S",
   "title": "Bakeley Heart Donut Pan",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00HPN6FGS",
   "title": "McCormick® Cinnamon Sugar Shaker, 15 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vhdess-16": [
  {
   "asin": "B0B6GQ1PZX",
   "title": "Genie's Dream Premium Meringue Powder, 16oz (1lb) pouch",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B00UJ6963C",
   "title": "Ateco # 828 - Open Star Pastry Tip .63'' Opening Diameter- Stainless Steel",
   "w": 317,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Pipe Red and Pink Heart Macarons",
  "paras": [
   "<p>Macarons are the classic fancy dessert.</p>",
   "<p>A plate of heart-shaped macarons in red and pink has gold leaf flecks here.</p>",
   "<p>Pipe hearts with a template under the parchment.</p>"
  ],
  "key": "vhdess-01"
 },
 {
  "n": 2,
  "title": "Fill Raspberry Heart Macarons",
  "paras": [
   "<p><strong>Raspberry jam adds tartness.</strong></p>",
   "<p>Pink heart-shaped macarons are filled with raspberry jam and topped with a raspberry here.</p>",
   "<p>Fill with buttercream and add a dab of jam.</p>"
  ],
  "key": "vhdess-02"
 },
 {
  "n": 3,
  "title": "Pile Heart Meringue Cookies",
  "paras": [
   "<p>Meringues are light and pretty.</p>",
   "<p>A cake stand holds pink heart-shaped meringue cookies with swirled edges here.</p>",
   "<p>Pipe hearts and bake low and slow.</p>"
  ],
  "key": "vhdess-03"
 },
 {
  "n": 4,
  "title": "Sandwich Strawberry Heart Cookies",
  "paras": [
   "<p>A cream filling makes cookies feel special.</p>",
   "<p>Pink heart-shaped sandwich cookies are filled with cream, with crumbs and a swirl of cream here. Match cookies in pairs and fill with cream.</p>"
  ],
  "key": "vhdess-04"
 },
 {
  "n": 5,
  "title": "Fill Vanilla Hearts with Pink Buttercream",
  "paras": [
   "<p>Buttercream is the easiest filling.</p>",
   "<p>Golden heart-shaped cookies are sandwiched with swirls of pink buttercream here. Pipe the buttercream with a star tip.</p>"
  ],
  "key": "vhdess-05"
 },
 {
  "n": 6,
  "title": "Frost Heart Brownies",
  "paras": [
   "<p><strong>Heart brownies are an easy cut.</strong></p>",
   "<p>Brownies are cut into hearts and topped with chocolate frosting and small decorations here.</p>",
   "<p>Chill the brownies before cutting.</p>"
  ],
  "key": "vhdess-06"
 },
 {
  "n": 7,
  "title": "Glaze Mini Chocolate Mousse Cakes",
  "paras": [
   "<p>A glossy glaze makes mousse look luxe.</p>",
   "<p>Heart-shaped chocolate mousse cakes have a glossy glaze and edible flowers here.</p>",
   "<p>Freeze the mousse before pouring the glaze.</p>"
  ],
  "key": "vhdess-07"
 },
 {
  "n": 8,
  "title": "Mold Pink and White Chocolate Hearts",
  "paras": [
   "<p>Faceted molds make chocolate look like jewels.</p>",
   "<p>A white plate holds faceted heart chocolates in pink and white with marshmallows here.</p>",
   "<p>Use a silicone mold and temper the chocolate.</p>"
  ],
  "key": "vhdess-08"
 },
 {
  "n": 9,
  "title": "Fill White Chocolate Raspberry Hearts",
  "paras": [
   "<p>A hidden filling is a surprise.</p>",
   "<p>A pink heart-shaped plate holds white chocolate hearts, one broken open to show a raspberry filling here.</p>",
   "<p>Fill the mold halfway and add a berry.</p>"
  ],
  "key": "vhdess-09"
 },
 {
  "n": 10,
  "title": "Layer Strawberry Cream Puff Pastry Hearts",
  "paras": [
   "<p>Puff pastry makes dessert effortless. Heart-shaped puff pastry is layered with whipped cream and strawberries and drizzled with chocolate here.</p>",
   "<p><strong>Quick tip:</strong> Bake the pastry flat and layer just before serving.</p>"
  ],
  "key": "vhdess-10"
 },
 {
  "n": 11,
  "title": "Fill Cherry Heart Hand Pies",
  "paras": [
   "<p>A heart cut-out shows the filling.</p>",
   "<p>Golden hand pies have a heart cut-out showing cherry filling on a cooling rack here.</p>",
   "<p>Cut the heart from the top crust and brush with egg wash.</p>"
  ],
  "key": "vhdess-11"
 },
 {
  "n": 12,
  "title": "Fill Puff Pastry Heart Tarts with Berries",
  "paras": [
   "<p><strong>Tarts are quick and impressive.</strong></p>",
   "<p>Two heart-shaped puff pastry tarts are filled with whipped cream and topped with berries here.</p>",
   "<p>Press a shallow border into the pastry before baking.</p>"
  ],
  "key": "vhdess-12"
 },
 {
  "n": 13,
  "title": "Dust Heart Scones with Powdered Sugar",
  "paras": [
   "<p>Scones are the easiest brunch dessert.</p>",
   "<p>A board of golden heart-shaped scones is dusted with powdered sugar beside a heart cookie here.</p>",
   "<p>Cut with a cutter and bake until golden.</p>"
  ],
  "key": "vhdess-13"
 },
 {
  "n": 14,
  "title": "Roll a Heart-Shaped Cinnamon Roll",
  "paras": [
   "<p>A heart roll is a breakfast treat.</p>",
   "<p>A cinnamon roll shaped like a heart has icing and heart sprinkles on a pink plate here. Roll, cut and bend the roll into a heart before baking.</p>"
  ],
  "key": "vhdess-14"
 },
 {
  "n": 15,
  "title": "Coat Heart Donuts in Sugar",
  "paras": [
   "<p>A sugar coating is the simplest finish.</p>",
   "<p>A plate of heart-shaped donuts coated in sugar sits with strawberries nearby here. Toss warm donuts in sugar.</p>"
  ],
  "key": "vhdess-15"
 },
 {
  "n": 16,
  "title": "Bake Heart-Shaped Pavlovas with Berries",
  "paras": [
   "<p><strong>A heart pavlova is a showpiece.</strong></p>",
   "<p>Heart-shaped meringue nests are topped with whipped cream, raspberries and blackberries here.</p>",
   "<p>Trace a heart on parchment and pipe the meringue.</p>"
  ],
  "key": "vhdess-16"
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
<p>A heart-shaped dessert is the simplest way to make dessert feel like a Valentine's gift.</p>
<p>Most of these use ordinary recipes with a different cutter or mold.</p>
<p>These 16 ideas cover cookies, cakes, pastries and meringues, with the shaping tip for each.</p>
${photo("hero")}

<h2>Five Rules for Heart-Shaped Desserts</h2>
<p><strong>Chill before cutting.</strong> Cold dough keeps sharp edges.</p>
<p><strong>Use parchment.</strong> It prevents sticking and tearing.</p>
<p><strong>Match sizes.</strong> Hearts the same size sandwich together neatly.</p>
<p><strong>Decorate cool.</strong> Let desserts cool fully before icing.</p>
<p><strong>Serve on a stand.</strong> Height makes dessert look special.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Dessert Mistakes (and Fixes)</h2>
<p><strong>Spreading too thick.</strong> Thin dough bakes evenly.</p>
<p><strong>Skipping the rest.</strong> Let meringues cool in the oven.</p>
<p><strong>Icing warm cookies.</strong> Wait until they cool.</p>
<p><strong>Overfilling.</strong> Leave a border so fillings stay inside.</p>
<p>Pick one dessert, use a cutter and decorate simply. A neat heart is enough to feel special.</p>
`;

module.exports = { body };
