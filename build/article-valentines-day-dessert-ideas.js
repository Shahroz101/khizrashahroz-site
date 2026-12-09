// Body content for "22 Valentine's Day Dessert Ideas to Sweeten Your Celebration". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-dessert-ideas";

const PHOTOS = {
 "vdess-01": {
  "w": 1200,
  "h": 1451,
  "pin": "https://www.pinterest.com/pin/4596767977979878976/",
  "label": "Shape Chocolate Chip Cookies into Hearts",
  "alt": "A white plate piled with heart-shaped chocolate chip cookies topped with pink icing hearts."
 },
 "hero": {
  "w": 1200,
  "h": 1451,
  "pin": "https://www.pinterest.com/pin/4596767977979878976/",
  "label": "Shape Chocolate Chip Cookies into Hearts",
  "alt": "A white plate piled with heart-shaped chocolate chip cookies topped with pink icing hearts."
 },
 "vdess-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/943433821962924439/",
  "label": "Ice Sugar Cookies with Short Messages",
  "alt": "Heart and envelope shaped sugar cookies decorated with pink and red royal icing messages."
 },
 "vdess-03": {
  "w": 500,
  "h": 750,
  "pin": "https://www.pinterest.com/pin/4590997705814045248/",
  "label": "Cut Fudgy Brownies into Hearts",
  "alt": "Heart-shaped fudgy brownies topped with small heart sprinkles and powdered sugar."
 },
 "vdess-04": {
  "w": 2732,
  "h": 4096,
  "pin": "https://www.pinterest.com/pin/45599014978374386/",
  "label": "Layer Strawberry Cheesecake Bars",
  "alt": "Stacked layered strawberry cheesecake bars with a chocolate crust."
 },
 "vdess-05": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/976929344221010148/",
  "label": "Break Valentine's Bark by Hand",
  "alt": "Broken pieces of chocolate bark topped with pink and white heart candies and sprinkles."
 },
 "vdess-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/716002040793160365/",
  "label": "Frost Red Velvet Only When It's Cool",
  "alt": "Red velvet cupcakes topped with swirled cream cheese frosting and a small heart sprinkle."
 },
 "vdess-07": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/8725793024983788/",
  "label": "Bake a Small Pink Layer Cake",
  "alt": "A small pink naked layer cake topped with a glossy heart and fresh raspberries."
 },
 "vdess-08": {
  "w": 736,
  "h": 1030,
  "pin": "https://www.pinterest.com/pin/17944098512383934/",
  "label": "Glaze Mini Bundt Cakes",
  "alt": "Mini chocolate bundt cakes drizzled with chocolate and topped with dipped strawberries."
 },
 "vdess-09": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/778208010654871913/",
  "label": "Bake Heart Cheesecakes a Day Ahead",
  "alt": "Four mini heart-shaped cheesecakes topped with strawberry sauce and a heart drizzle on a wood board."
 },
 "vdess-10": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/202943526959897849/",
  "label": "Dip Strawberries and Pretzel Rods Together",
  "alt": "Chocolate and white chocolate dipped strawberries and pretzel rods with pink sprinkles on a wood board."
 },
 "vdess-11": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/4599301242368937536/",
  "label": "Pack Dipped Strawberries in a Heart Box",
  "alt": "A dozen chocolate-dipped strawberries arranged inside a heart shaped gift box."
 },
 "vdess-12": {
  "w": 1500,
  "h": 1875,
  "pin": "https://www.pinterest.com/pin/12596073953299652/",
  "label": "Roll Cake Pops into Strawberry Shapes",
  "alt": "Pink strawberry shaped cake pops on sticks arranged in a box."
 },
 "vdess-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/123215739807935659/",
  "label": "Roll Red Velvet Truffles in White Chocolate",
  "alt": "Red velvet cake truffles dipped in white chocolate with drizzle, one truffle bitten open."
 },
 "vdess-14": {
  "w": 1147,
  "h": 1720,
  "pin": "https://www.pinterest.com/pin/60306082505829154/",
  "label": "Arrange a Dessert Board Near Serving Time",
  "alt": "A Valentine's dessert board with chocolate-dipped pretzel rods, candy hearts, strawberries, and pink roses."
 },
 "vdess-15": {
  "w": 600,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/406801778855997013/",
  "label": "Build Shortcake Parfaits in Jars",
  "alt": "Layered strawberry shortcake parfaits in mason jars topped with whipped cream and strawberries."
 },
 "vdess-16": {
  "w": 736,
  "h": 1027,
  "pin": "https://www.pinterest.com/pin/1152147517220797433/",
  "label": "Chill Mousse for at Least Four Hours",
  "alt": "Chocolate mousse parfaits in glasses topped with strawberries and chocolate shavings."
 },
 "vdess-17": {
  "w": 1500,
  "h": 2250,
  "pin": "https://www.pinterest.com/pin/492649952649734/",
  "label": "Marble a Chocolate Tart with Raspberry",
  "alt": "A sliced chocolate tart with a marbled raspberry swirl topping and fresh raspberries."
 },
 "vdess-18": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4605564012378860096/",
  "label": "Make Red Velvet Heart Waffles",
  "alt": "Heart-shaped red velvet waffles topped with whipped cream on a white plate."
 },
 "vdess-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/28640147625660346/",
  "label": "Shape Cinnamon Rolls into Hearts",
  "alt": "Heart-shaped cinnamon rolls dusted with powdered sugar and topped with a cherry."
 },
 "vdess-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4598879038072104000/",
  "label": "Dip Meringue Kisses in Chocolate",
  "alt": "Pink and chocolate dipped meringue kisses arranged on a baking tray."
 },
 "vdess-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/70437491503516/",
  "label": "Toss Berries with Heart Meringues",
  "alt": "A plate of raspberries, blackberries, and heart-shaped meringue candies."
 },
 "vdess-22": {
  "w": 832,
  "h": 1216,
  "pin": "https://www.pinterest.com/pin/140104238405342139/",
  "label": "Rest Macarons in the Fridge Overnight",
  "alt": "Heart-shaped pink and white macarons drizzled with chocolate on a plate."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Shape Chocolate Chip Cookies into Hearts",
  "paras": [
   "<p>Classic cookies become Valentine's cookies with a simple shape.</p>",
   "<p>Heart cookies topped with pink icing hearts sit piled on a white plate here.</p>",
   "<p>Pull them when the centers still look a little underdone so they set soft.</p>"
  ],
  "key": "vdess-01"
 },
 {
  "n": 2,
  "title": "Ice Sugar Cookies with Short Messages",
  "paras": [
   "<p><strong>Piped words turn plain cookies into little notes.</strong></p>",
   "<p>Hearts and envelopes carry pink and red royal icing here, with messages like love and xoxo.</p>",
   "<p>Let the icing set uncovered for six hours or overnight before stacking.</p>"
  ],
  "key": "vdess-02"
 },
 {
  "n": 3,
  "title": "Cut Fudgy Brownies into Hearts",
  "paras": [
   "<p>Bake the brownies in a sheet pan, then cut the shapes.</p>",
   "<p>Heart brownies are dusted with powdered sugar and sprinkles here.</p>",
   "<p>Pull them when a toothpick shows a few moist crumbs, since overbaking dries them out.</p>"
  ],
  "key": "vdess-03"
 },
 {
  "n": 4,
  "title": "Layer Strawberry Cheesecake Bars",
  "paras": [
   "<p>Bars slice more neatly than a whole cheesecake.</p>",
   "<p>Stacked bars have a chocolate crust and a strawberry swirl here. Keep them chilled and out of the fridge for no more than two hours.</p>"
  ],
  "key": "vdess-04"
 },
 {
  "n": 5,
  "title": "Break Valentine's Bark by Hand",
  "paras": [
   "<p>Bark is the easiest dessert on the list.</p>",
   "<p>Pink and white heart candies and sprinkles top broken chocolate pieces here. Melt the chocolate in short bursts and let it set fully at room temperature before breaking.</p>"
  ],
  "key": "vdess-05"
 },
 {
  "n": 6,
  "title": "Frost Red Velvet Only When It's Cool",
  "paras": [
   "<p><strong>Frosting is the last step, not the middle one.</strong></p>",
   "<p>Red velvet cupcakes have swirled cream cheese frosting and a small heart here.</p>",
   "<p>Wait until they are completely cool, and keep leftovers in the fridge.</p>"
  ],
  "key": "vdess-06"
 },
 {
  "n": 7,
  "title": "Bake a Small Pink Layer Cake",
  "paras": [
   "<p>A petite cake feels special without feeding a crowd.</p>",
   "<p>A mini naked cake with a glossy heart and raspberries sits here.</p>",
   "<p>Chill it briefly between frosting coats so the thin layer holds.</p>"
  ],
  "key": "vdess-07"
 },
 {
  "n": 8,
  "title": "Glaze Mini Bundt Cakes",
  "paras": [
   "<p>Individual cakes need no slicing.</p>",
   "<p>Chocolate bundts are drizzled with glaze and topped with dipped strawberries here.</p>",
   "<p>Let them cool in the pan for ten minutes before turning them out.</p>"
  ],
  "key": "vdess-08"
 },
 {
  "n": 9,
  "title": "Bake Heart Cheesecakes a Day Ahead",
  "paras": [
   "<p>Cheesecake needs a long chill, so plan for it.</p>",
   "<p>Four heart cheesecakes carry strawberry sauce and a drizzle outline here.</p>",
   "<p>Chill at least four hours, ideally overnight.</p>"
  ],
  "key": "vdess-09"
 },
 {
  "n": 10,
  "title": "Dip Strawberries and Pretzel Rods Together",
  "paras": [
   "<p>Salty pretzels balance the sweet berries. Strawberries and pretzel rods are dipped in dark and white chocolate with pink sprinkles here.</p>",
   "<p><strong>Quick tip:</strong> Dip while the chocolate is slightly cooled, and add sprinkles before it sets.</p>"
  ],
  "key": "vdess-10"
 },
 {
  "n": 11,
  "title": "Pack Dipped Strawberries in a Heart Box",
  "paras": [
   "<p>A heart box makes strawberries a gift.</p>",
   "<p>A dozen berries in dark, milk and white chocolate sit in a heart box here.</p>",
   "<p>They are best within a day, so dip them as late as you can.</p>"
  ],
  "key": "vdess-11"
 },
 {
  "n": 12,
  "title": "Roll Cake Pops into Strawberry Shapes",
  "paras": [
   "<p><strong>Cake pops look hardest to make but are mostly rolling.</strong></p>",
   "<p>Pink strawberry-shaped pops with green stems sit in a box here.</p>",
   "<p>Chill the balls before dipping and let the coating set upright.</p>"
  ],
  "key": "vdess-12"
 },
 {
  "n": 13,
  "title": "Roll Red Velvet Truffles in White Chocolate",
  "paras": [
   "<p>Cake crumbs and frosting make an easy truffle.</p>",
   "<p>White-chocolate-dipped truffles with a drizzle are shown here, one bitten open.</p>",
   "<p>Keep them chilled and let them sit out for just ten to fifteen minutes.</p>"
  ],
  "key": "vdess-13"
 },
 {
  "n": 14,
  "title": "Arrange a Dessert Board Near Serving Time",
  "paras": [
   "<p>A shared board makes the sweets look like a centerpiece.</p>",
   "<p>Dipped pretzel rods, candy hearts, strawberries and jelly candies surround fresh roses here. Assemble it close to serving so the chocolate stays crisp.</p>"
  ],
  "key": "vdess-14"
 },
 {
  "n": 15,
  "title": "Build Shortcake Parfaits in Jars",
  "paras": [
   "<p>Mason jars give you portable plated dessert.</p>",
   "<p>Cake, whipped cream and strawberries are layered in jars here. Layer a few hours ahead and add the whipped cream right before serving.</p>"
  ],
  "key": "vdess-15"
 },
 {
  "n": 16,
  "title": "Chill Mousse for at Least Four Hours",
  "paras": [
   "<p><strong>Mousse needs time to set.</strong></p>",
   "<p>Chocolate mousse sits over a crumb base in glasses with strawberries and shavings here.</p>",
   "<p>Keep it refrigerated and don't leave it sitting out.</p>"
  ],
  "key": "vdess-16"
 },
 {
  "n": 17,
  "title": "Marble a Chocolate Tart with Raspberry",
  "paras": [
   "<p>A tart looks impressive with very little work.</p>",
   "<p>A sliced chocolate tart has a swirl of raspberry puree and fresh berries here.</p>",
   "<p>Let the ganache set at room temperature, then chill at least two hours.</p>"
  ],
  "key": "vdess-17"
 },
 {
  "n": 18,
  "title": "Make Red Velvet Heart Waffles",
  "paras": [
   "<p>Dessert can double as breakfast.</p>",
   "<p>Heart waffles with whipped cream sit on a white plate here.</p>",
   "<p>Keep finished waffles warm in a low oven so the whole batch arrives hot.</p>"
  ],
  "key": "vdess-18"
 },
 {
  "n": 19,
  "title": "Shape Cinnamon Rolls into Hearts",
  "paras": [
   "<p>You can do most of the work the night before.</p>",
   "<p>Heart cinnamon rolls are dusted with powdered sugar and topped with a cherry here.</p>",
   "<p>Shape them, refrigerate the unbaked dough and bake fresh in the morning.</p>"
  ],
  "key": "vdess-19"
 },
 {
  "n": 20,
  "title": "Dip Meringue Kisses in Chocolate",
  "paras": [
   "<p>Meringues need patience, not skill. Pink meringue kisses with chocolate-dipped bases sit on a tray here.</p>",
   "<p><strong>Quick tip:</strong> Bake low and slow for an hour or two, then dip and let the chocolate set.</p>"
  ],
  "key": "vdess-20"
 },
 {
  "n": 21,
  "title": "Toss Berries with Heart Meringues",
  "paras": [
   "<p>The easiest plate on the list needs no baking.</p>",
   "<p>Raspberries, blackberries and small pink and white meringue hearts share a plate here.</p>",
   "<p>Combine them right before serving so the meringues stay crisp.</p>"
  ],
  "key": "vdess-21"
 },
 {
  "n": 22,
  "title": "Rest Macarons in the Fridge Overnight",
  "paras": [
   "<p><strong>Macarons improve with a day of waiting.</strong></p>",
   "<p>Heart-shaped pink and white macarons with chocolate drizzle are shown on a plate here.</p>",
   "<p>Fill them, then rest them overnight so the shells soften slightly.</p>"
  ],
  "key": "vdess-22"
 }
];

function photo(key) {
  const p = PHOTOS[key];
  return `<figure>
      ${picture({ dir: PHOTO_DIR, src: key, alt: esc(p.alt), w: p.w, h: p.h, className: "article-photo" })}
      <figcaption>Photo via <a href="${p.pin}" target="_blank" rel="nofollow noopener">Pinterest &mdash; ${esc(p.label)}</a></figcaption>
    </figure>`;
}

function ideaBlock(idea) {
  return `<h2>${idea.n}. ${idea.title}</h2>
${idea.paras.map((t) => (t.startsWith("<") ? t : `<p>${t}</p>`)).join("\n")}
${photo(idea.key)}`;
}

const body = `
<p>The best Valentine's dessert is one you can mostly finish the day before.</p>
<p>Cookies, cakes, dipped fruit, plated sweets and no-bake treats all have a make-ahead step.</p>
<p>Here are 22 desserts, with the timing and storage notes that help each one turn out.</p>
${photo("hero")}

<h2>Five Rules for Valentine's Desserts That Work</h2>
<p><strong>Bake ahead.</strong> Cheesecake, mousse and truffles need hours to set.</p>
<p><strong>Cool completely before frosting.</strong> Warm cake melts the topping.</p>
<p><strong>Keep dairy chilled.</strong> Cream cheese frosting and fillings belong in the fridge until serving.</p>
<p><strong>Let chocolate set fully.</strong> Dipped pieces need time on parchment before you pack them.</p>
<p><strong>Pick two or three.</strong> A small spread looks better than a crowded table.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Dessert Mistakes (and Fixes)</h2>
<p><strong>Overbaking brownies and cookies.</strong> Pull them while the centers are slightly soft.</p>
<p><strong>Frosting warm cupcakes.</strong> Wait until they are cool to the touch.</p>
<p><strong>Rushing set-time.</strong> Give mousse and cheesecake the full chill.</p>
<p><strong>Dipping damp fruit.</strong> Dry strawberries well so the chocolate sticks.</p>
<p>Choose one showstopper and one easy treat, and plan the bake the day before. A dessert that's ready when you are lets you actually enjoy the evening.</p>
`;

module.exports = { body };
