// Body content for "17 Valentine's Day Picnic Food Ideas for a Romantic Outdoor Date". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-picnic-food-ideas";

const PHOTOS = {
 "vpfood-01": {
  "w": 1144,
  "h": 1812,
  "pin": "https://www.pinterest.com/pin/947163365449059275/",
  "label": "Shape Mini Pizzas into Hearts",
  "alt": "Heart-shaped mini pizzas topped with pepperoni, mozzarella, and fresh basil."
 },
 "hero": {
  "w": 1144,
  "h": 1812,
  "pin": "https://www.pinterest.com/pin/947163365449059275/",
  "label": "Shape Mini Pizzas into Hearts",
  "alt": "Heart-shaped mini pizzas topped with pepperoni, mozzarella, and fresh basil."
 },
 "vpfood-02": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1097330265494092778/",
  "label": "Thread Caprese onto Skewers",
  "alt": "Caprese skewers with mozzarella balls, cherry tomatoes, and basil leaves on a platter."
 },
 "vpfood-03": {
  "w": 640,
  "h": 960,
  "pin": "https://www.pinterest.com/pin/4610700948072463680/",
  "label": "Bake Caprese Puff Pastry Hearts",
  "alt": "Heart-shaped puff pastry tarts topped with cherry tomatoes, mozzarella, and a balsamic drizzle."
 },
 "vpfood-04": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/970807263448629552/",
  "label": "Fill Croissants with Chicken Salad",
  "alt": "Chicken salad croissant sandwiches served with fresh grapes."
 },
 "vpfood-05": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/153826143519094547/",
  "label": "Roll Pesto and Bacon Pastry Pinwheels",
  "alt": "Heart-shaped puff pastry pinwheels filled with pesto, mozzarella, and bacon."
 },
 "vpfood-06": {
  "w": 3024,
  "h": 4032,
  "pin": "https://www.pinterest.com/pin/383157880816900117/",
  "label": "Build a Heart Charcuterie Board",
  "alt": "A heart-shaped charcuterie board with brie, salami, crackers, fresh fruit, and a jam bowl at the center."
 },
 "vpfood-07": {
  "w": 550,
  "h": 825,
  "pin": "https://www.pinterest.com/pin/730498002074339809/",
  "label": "Pack Pasta Salad in Jars",
  "alt": "Pasta salad with tomatoes and peppers packed into mason jars."
 },
 "vpfood-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1407443630597840/",
  "label": "Set Out a Small Dessert Board",
  "alt": "A Valentine's dessert board with frosted heart cookies, macarons, and chocolate-covered pretzels."
 },
 "vpfood-09": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/179581103892695844/",
  "label": "Make Strawberry Shortcake Tea Sandwiches",
  "alt": "Heart-shaped strawberry shortcake tea sandwiches with a whipped cream filling on a pink plate."
 },
 "vpfood-10": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4605704779604068928/",
  "label": "Dip Strawberries the Same Morning",
  "alt": "A box of chocolate-covered strawberries dipped in dark and white chocolate, set beside roses and champagne glasses."
 },
 "vpfood-11": {
  "w": 620,
  "h": 930,
  "pin": "https://www.pinterest.com/pin/294422894405860905/",
  "label": "Bake Cream Cheese Danishes",
  "alt": "Strawberry cream cheese danish pastries topped with a glossy strawberry glaze."
 },
 "vpfood-12": {
  "w": 735,
  "h": 490,
  "pin": "https://www.pinterest.com/pin/231583605831627187/",
  "label": "Portion Cheesecake into Bites",
  "alt": "Mini strawberry cheesecake bites topped with a glossy strawberry sauce and fresh berries."
 },
 "vpfood-13": {
  "w": 750,
  "h": 1125,
  "pin": "https://www.pinterest.com/pin/307300374597077258/",
  "label": "Layer a Strawberry Parfait",
  "alt": "A layered strawberry yogurt parfait with walnuts in a glass."
 },
 "vpfood-14": {
  "w": 600,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/774124930770335/",
  "label": "Skewer Strawberries and Marshmallows",
  "alt": "Strawberries and marshmallows dipped in chocolate and threaded onto skewers."
 },
 "vpfood-15": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/4596767964324841024/",
  "label": "Ice Heart Sugar Cookies",
  "alt": "Heart-shaped sugar cookies iced in pink and topped with sprinkles."
 },
 "vpfood-16": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/70437489746891/",
  "label": "Bake Brownie Bites in a Muffin Tin",
  "alt": "Mini chocolate brownie bites cooling on a wire rack."
 },
 "vpfood-17": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/341147740546576407/",
  "label": "Top Red Velvet Cupcakes with a Raspberry",
  "alt": "Red velvet cupcakes topped with cream cheese frosting, a raspberry, and a heart topper."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Shape Mini Pizzas into Hearts",
  "paras": [
   "<p>Heart-shaped dough rounds make a handheld main everyone wants seconds of.</p>",
   "<p>Pepperoni, melted mozzarella and fresh basil top these mini pizzas.</p>",
   "<p>Bake until the cheese bubbles, then cool fully before wrapping.</p>"
  ],
  "key": "vpfood-01"
 },
 {
  "n": 2,
  "title": "Thread Caprese onto Skewers",
  "paras": [
   "<p><strong>Skewers turn a salad into a bite that needs no plate.</strong></p>",
   "<p>Mozzarella balls, cherry tomatoes and basil sit on small sticks on a platter here.</p>",
   "<p>Pack the oil and seasoning separately and keep the skewers chilled.</p>"
  ],
  "key": "vpfood-02"
 },
 {
  "n": 3,
  "title": "Bake Caprese Puff Pastry Hearts",
  "paras": [
   "<p>Puff pastry gives you a savory tart you can eat by hand.</p>",
   "<p>Heart pastries are topped with cherry tomatoes, mozzarella and a balsamic drizzle here.</p>",
   "<p>Bake until golden, cool completely and stack them with paper between layers.</p>"
  ],
  "key": "vpfood-03"
 },
 {
  "n": 4,
  "title": "Fill Croissants with Chicken Salad",
  "paras": [
   "<p>Croissants make a sandwich feel a little more special.</p>",
   "<p>Chicken salad croissants are served with fresh grapes here. The filling uses mayo, so keep these in the cooler with ice packs until it's time to eat.</p>"
  ],
  "key": "vpfood-04"
 },
 {
  "n": 5,
  "title": "Roll Pesto and Bacon Pastry Pinwheels",
  "paras": [
   "<p>A small package can hold a lot of flavor.</p>",
   "<p>Heart-shaped pinwheels hold pesto, mozzarella and crisp bacon here. Bake until deeply golden and cool fully, since bacon and cheese get greasy if packed hot.</p>"
  ],
  "key": "vpfood-05"
 },
 {
  "n": 6,
  "title": "Build a Heart Charcuterie Board",
  "paras": [
   "<p><strong>A board looks like a centerpiece but eats like finger food.</strong></p>",
   "<p>Brie, salami, crackers, fruit and nuts form a heart with a bowl of jam in the middle here.</p>",
   "<p>Add a honey drizzle and bring a small knife.</p>"
  ],
  "key": "vpfood-06"
 },
 {
  "n": 7,
  "title": "Pack Pasta Salad in Jars",
  "paras": [
   "<p>Jars give everyone their own portion and their own container.</p>",
   "<p>Rotini with tomatoes, peppers and green onion fills the mason jars here.</p>",
   "<p>Keep the jars cold in a cooler, since dressed pasta salad is best served chilled.</p>"
  ],
  "key": "vpfood-07"
 },
 {
  "n": 8,
  "title": "Set Out a Small Dessert Board",
  "paras": [
   "<p>One shareable board covers the sweet side.</p>",
   "<p>Frosted heart cookies, macarons and chocolate pretzels sit in small heart dishes here.</p>",
   "<p>These hold at room temperature, so no cooler space is needed.</p>"
  ],
  "key": "vpfood-08"
 },
 {
  "n": 9,
  "title": "Make Strawberry Shortcake Tea Sandwiches",
  "paras": [
   "<p>Hand-held shortcake is the easiest way to serve it outdoors.</p>",
   "<p>Soft white bread hearts are filled with whipped strawberry cream on a pink plate here.</p>",
   "<p>Top with a strawberry half and keep the sandwiches chilled.</p>"
  ],
  "key": "vpfood-09"
 },
 {
  "n": 10,
  "title": "Dip Strawberries the Same Morning",
  "paras": [
   "<p>Chocolate strawberries say Valentine's without extra effort. Dark and white chocolate drizzle covers berries in a box beside roses here.</p>",
   "<p><strong>Quick tip:</strong> Dip them the morning of so the coating stays firm, and pack the box flat.</p>"
  ],
  "key": "vpfood-10"
 },
 {
  "n": 11,
  "title": "Bake Cream Cheese Danishes",
  "paras": [
   "<p>A bakery-style pastry is easy with puff pastry rounds.</p>",
   "<p>Strawberry cream cheese danishes have a glossy glaze here.</p>",
   "<p>They hold at room temperature briefly, but the filling is dairy, so keep them chilled for longer outings.</p>"
  ],
  "key": "vpfood-11"
 },
 {
  "n": 12,
  "title": "Portion Cheesecake into Bites",
  "paras": [
   "<p><strong>Individual cheesecakes give you the flavor without the fork.</strong></p>",
   "<p>Mini strawberry cheesecakes with a glossy sauce and fresh berries sit on a platter here.</p>",
   "<p>Pack them in a cooler with ice packs and serve them cold.</p>"
  ],
  "key": "vpfood-12"
 },
 {
  "n": 13,
  "title": "Layer a Strawberry Parfait",
  "paras": [
   "<p>A lighter dessert balances the richer treats.</p>",
   "<p>Pink yogurt, sliced strawberries and walnuts are layered in a glass here.</p>",
   "<p>Seal the yogurt layers in a cup and add the nuts just before serving.</p>"
  ],
  "key": "vpfood-13"
 },
 {
  "n": 14,
  "title": "Skewer Strawberries and Marshmallows",
  "paras": [
   "<p>Chocolate on a stick gives you fondue without the mess.</p>",
   "<p>Dipped strawberries and marshmallows are threaded onto skewers here. Dip them the morning of and keep them cold until serving, since chocolate can soften in the sun.</p>"
  ],
  "key": "vpfood-14"
 },
 {
  "n": 15,
  "title": "Ice Heart Sugar Cookies",
  "paras": [
   "<p>Everyone expects at least one classic cookie.</p>",
   "<p>Pink-iced heart sugar cookies with sprinkles are shown here. They keep at room temperature, so they're the easiest sweet to pack.</p>"
  ],
  "key": "vpfood-15"
 },
 {
  "n": 16,
  "title": "Bake Brownie Bites in a Muffin Tin",
  "paras": [
   "<p><strong>Pre-portioned brownies need no cutting on site.</strong></p>",
   "<p>Small round brownies with crackly tops cool on a wire rack here.</p>",
   "<p>They travel well and often taste better the next day, so bake them ahead.</p>"
  ],
  "key": "vpfood-16"
 },
 {
  "n": 17,
  "title": "Top Red Velvet Cupcakes with a Raspberry",
  "paras": [
   "<p>Cupcakes are the neat way to end a picnic.</p>",
   "<p>Red velvet cupcakes with cream cheese frosting, a raspberry and a heart topper are shown here.</p>",
   "<p>The frosting is dairy-based, so keep them in the cooler until you're ready to serve.</p>"
  ],
  "key": "vpfood-17"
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
<p>The best picnic food travels well, eats without a fork and survives a few hours in the open.</p>
<p>Savory bites, shareable boards and small sweets hit that mark.</p>
<p>Here are 17 Valentine's picnic foods with the packing and timing notes that keep them tasting fresh.</p>
${photo("hero")}

<h2>Five Rules for Picnic Food That Travels</h2>
<p><strong>Choose handheld food.</strong> Skewers, sandwiches and bites need no plates.</p>
<p><strong>Keep dairy cold.</strong> Cream cheese, cheesecake and mayo fillings belong in the cooler.</p>
<p><strong>Cool baked items fully.</strong> Packing warm pastry steams it soggy.</p>
<p><strong>Pack dressings and sauces separately.</strong> Add them at the picnic.</p>
<p><strong>Bring wipes and napkins.</strong> Sticky strawberries and chocolate need cleanup.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Picnic Food Mistakes (and Fixes)</h2>
<p><strong>Packing warm food.</strong> Cool everything on a rack before it goes into a container.</p>
<p><strong>Leaving dairy out too long.</strong> Keep it on ice and serve it within an hour or two.</p>
<p><strong>Dressing salads early.</strong> Carry sauce separately and toss on site.</p>
<p><strong>Dipping chocolate too early.</strong> Do it the morning of so the coating stays crisp.</p>
<p>Pick two savory bites, one board and two sweets, and keep the cooler close. A short menu you can pack well beats a long one that spills in transit.</p>
`;

module.exports = { body };
