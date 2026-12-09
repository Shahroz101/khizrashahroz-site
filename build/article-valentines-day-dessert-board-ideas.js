// Body content for "23 Valentine's Day Dessert Board Ideas for a Sweet Celebration". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-dessert-board-ideas";

const PHOTOS = {
 "vdboard-01": {
  "w": 1529,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/383087512077149091/",
  "label": "Ring Dipped Strawberries with Marshmallows",
  "alt": "A round board of chocolate dipped strawberries, marshmallows, blackberries, raspberries, and pretzels."
 },
 "hero": {
  "w": 1529,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/383087512077149091/",
  "label": "Ring Dipped Strawberries with Marshmallows",
  "alt": "A round board of chocolate dipped strawberries, marshmallows, blackberries, raspberries, and pretzels."
 },
 "vdboard-02": {
  "w": 1365,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/206673070398892124/",
  "label": "Put Warm Chocolate in the Middle",
  "alt": "A wood board with bowls of melted chocolate, chopped almonds, and a mix of fresh berries."
 },
 "vdboard-03": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/1098033952934898059/",
  "label": "Pair Brownies with Dipped Berries",
  "alt": "A dark wood board with chocolate dipped strawberries, brownie squares, raspberries, and two chocolate dips."
 },
 "vdboard-04": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/376613587612712248/",
  "label": "Choose a Fresh Berry and Truffle Plate",
  "alt": "A plate of fresh berries, grapes, chocolate truffles, and chocolate dipped strawberries."
 },
 "vdboard-05": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/953426183649668225/",
  "label": "Lead a Breakfast Board with Heart Pancakes",
  "alt": "A breakfast board with heart shaped pancakes, eggs, bacon, avocado, citrus, and berries."
 },
 "vdboard-06": {
  "w": 1707,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/4592827300306538560/",
  "label": "Mix Waffles and Mini Croissants",
  "alt": "A brunch board with waffle wedges, mini croissants, heart cookies, berries, and dips."
 },
 "vdboard-07": {
  "w": 1707,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/4592123592835849088/",
  "label": "Center a Brunch Board on Cinnamon Rolls",
  "alt": "Glazed cinnamon rolls surrounded by strawberries, blueberries, and kiwi cut into hearts."
 },
 "vdboard-08": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4608941761244593472/",
  "label": "Build a Miniature Dessert Table",
  "alt": "A wood board with red velvet cake pops, frosted cupcakes, and crinkle cookies decorated with hearts."
 },
 "vdboard-09": {
  "w": 533,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/4602256712032011776/",
  "label": "Combine Cupcakes, Cookies and Candy Bowls",
  "alt": "A board of pink frosted cupcakes, heart cookies, chocolate bark, and candy hearts."
 },
 "vdboard-10": {
  "w": 896,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/328199891620377818/",
  "label": "Surround Cream Dips with Heart Cookies",
  "alt": "Heart shaped sugar cookies around bowls of pink cream dip, raspberries, and grapes."
 },
 "vdboard-11": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/68745433401/",
  "label": "Fan Cookies and Pretzels into an X",
  "alt": "Chocolate chip cookies, whoopie pies, and chocolate dipped pretzel rods fanned out in an X with strawberries."
 },
 "vdboard-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/3166662233868724/",
  "label": "Serve Cookies with Two Dips",
  "alt": "Chocolate chip cookies around bowls of chocolate and caramel dip with mixed berries."
 },
 "vdboard-13": {
  "w": 825,
  "h": 1100,
  "pin": "https://www.pinterest.com/pin/4604367748156143936/",
  "label": "Pick Items That Hold at Room Temperature",
  "alt": "A round board of heart cookies, pink frosted treats, white chocolate bark, and pretzel rods."
 },
 "vdboard-14": {
  "w": 3456,
  "h": 5184,
  "pin": "https://www.pinterest.com/pin/822892163199743127/",
  "label": "Set Up a Fondue Station",
  "alt": "A pink dessert board with a chocolate fondue pot, marshmallow hearts, bananas, strawberries, and rice krispie treats."
 },
 "vdboard-15": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/142707881940985523/",
  "label": "Serve Cocoa with Cookies",
  "alt": "A mug of hot cocoa with whipped cream next to candy canes, marshmallows, and heart sugar cookies."
 },
 "vdboard-16": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/38773246786194119/",
  "label": "Arrange a Make-Your-Own S'mores Board",
  "alt": "Graham crackers, chocolate bars, marshmallows, and heart cookies arranged around a stand for s'mores."
 },
 "vdboard-17": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/845762005058781123/",
  "label": "Stick to One Pink Color Story",
  "alt": "A tray of pink glazed donuts, wafer sticks, marshmallows, and pink popcorn."
 },
 "vdboard-18": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/7951736837341591/",
  "label": "Fill a Board with Candy and Chocolate",
  "alt": "A round board packed with heart shaped cookies, chocolates, bonbons, wafer sticks, and strawberries."
 },
 "vdboard-19": {
  "w": 2048,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/18084835998450154/",
  "label": "Add Donuts to the Dipped-Fruit Board",
  "alt": "A board of pink and red glazed donuts, chocolate dipped strawberries, heart cookies, and raspberries."
 },
 "vdboard-20": {
  "w": 533,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/589127195015097429/",
  "label": "Lighten It Up with Fruit",
  "alt": "A heart bowl of candy next to watermelon, apple slices, raspberries, mini cupcakes, and pretzels."
 },
 "vdboard-21": {
  "w": 736,
  "h": 1102,
  "pin": "https://www.pinterest.com/pin/504966176983172861/",
  "label": "Build an Ice Cream Sundae Board",
  "alt": "Bowls of ice cream scoops topped with cherries and sprinkles next to candy and cupcakes."
 },
 "vdboard-22": {
  "w": 735,
  "h": 976,
  "pin": "https://www.pinterest.com/pin/1970393581558387/",
  "label": "Line Up Macarons in a Color Gradient",
  "alt": "A tray of purple, pink, and red macarons with raspberries, currants, and cotton candy."
 },
 "vdboard-23": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/600386194123087242/",
  "label": "Glaze Rice Krispie Treats in Pink",
  "alt": "Pink and white glazed rice krispie treat squares topped with small hearts."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Ring Dipped Strawberries with Marshmallows",
  "paras": [
   "<p>Make the dipped fruit the star and let the rest frame it.</p>",
   "<p>White and dark chocolate strawberries sit among marshmallows, berries and pretzels on this round board.</p>",
   "<p>Dip the strawberries the same day so the coating stays crisp.</p>"
  ],
  "key": "vdboard-01"
 },
 {
  "n": 2,
  "title": "Put Warm Chocolate in the Middle",
  "paras": [
   "<p><strong>A bowl of warm chocolate makes the board interactive.</strong></p>",
   "<p>White and dark chocolate bowls sit among berries and chopped almonds on this wood board.</p>",
   "<p>Keep the chocolate just warm enough to pour, and add the nuts at the last minute.</p>"
  ],
  "key": "vdboard-02"
 },
 {
  "n": 3,
  "title": "Pair Brownies with Dipped Berries",
  "paras": [
   "<p>Squares of brownie and glossy fruit balance each other.</p>",
   "<p>Brownie squares, dipped strawberries and raspberries share a dark wood board here, with two chocolate bowls.</p>",
   "<p>Cut the brownies ahead, but arrange the board close to serving.</p>"
  ],
  "key": "vdboard-03"
 },
 {
  "n": 4,
  "title": "Choose a Fresh Berry and Truffle Plate",
  "paras": [
   "<p>A fruit-heavy plate feels light after dinner.</p>",
   "<p>Blackberries, raspberries, grapes and truffles fill this plate, with a few dipped strawberries. It travels well for a picnic if you keep the fruit chilled.</p>"
  ],
  "key": "vdboard-04"
 },
 {
  "n": 5,
  "title": "Lead a Breakfast Board with Heart Pancakes",
  "paras": [
   "<p>A savory-sweet board suits a morning celebration.</p>",
   "<p>Heart pancakes, eggs, bacon, avocado, citrus and berries are laid out here. Cook pancakes and bacon first, hold them warm in a low oven, then arrange.</p>"
  ],
  "key": "vdboard-05"
 },
 {
  "n": 6,
  "title": "Mix Waffles and Mini Croissants",
  "paras": [
   "<p><strong>Two baked items give the base of a brunch board.</strong></p>",
   "<p>Waffle wedges, mini croissants, heart cookies and berries sit around small dip bowls here.</p>",
   "<p>Bake that morning and let everything cool slightly before arranging.</p>"
  ],
  "key": "vdboard-06"
 },
 {
  "n": 7,
  "title": "Center a Brunch Board on Cinnamon Rolls",
  "paras": [
   "<p>Warm rolls make a showpiece.</p>",
   "<p>Glazed cinnamon rolls sit among strawberries, blueberries and heart-cut kiwi here.</p>",
   "<p>Glaze right before serving and add cut fruit last.</p>"
  ],
  "key": "vdboard-07"
 },
 {
  "n": 8,
  "title": "Build a Miniature Dessert Table",
  "paras": [
   "<p>A board can hold what a table would.</p>",
   "<p>Red velvet cake pops, frosted cupcakes and crinkle cookies share this wood board, with a whipped dip.</p>",
   "<p>Bake and frost the day before so assembly is quick.</p>"
  ],
  "key": "vdboard-08"
 },
 {
  "n": 9,
  "title": "Combine Cupcakes, Cookies and Candy Bowls",
  "paras": [
   "<p>Pink cupcakes anchor a candy-colored spread.</p>",
   "<p>Cupcakes with heart toppers sit beside sugar cookies, chocolate bark and small bowls of jelly beans and candy hearts here.</p>",
   "<p>Frost a day ahead, cover them, and add the candy bowls last.</p>"
  ],
  "key": "vdboard-09"
 },
 {
  "n": 10,
  "title": "Surround Cream Dips with Heart Cookies",
  "paras": [
   "<p>Dips make cookies feel like an event. Heart sugar cookies ring bowls of pink, red and white cream, with raspberries and grapes here.</p>",
   "<p><strong>Quick tip:</strong> Bake the cookies a day or two ahead and store them airtight.</p>"
  ],
  "key": "vdboard-10"
 },
 {
  "n": 11,
  "title": "Fan Cookies and Pretzels into an X",
  "paras": [
   "<p>A bold shape needs no extra decoration.</p>",
   "<p>Chocolate chip cookies, whoopie pies and dipped pretzels form an X, with strawberries in the corners here.</p>",
   "<p>Bake the cookies ahead and store them airtight.</p>"
  ],
  "key": "vdboard-11"
 },
 {
  "n": 12,
  "title": "Serve Cookies with Two Dips",
  "paras": [
   "<p><strong>Two dips make a simple stack of cookies feel generous.</strong></p>",
   "<p>Chocolate chip cookies surround bowls of chocolate and caramel here, with marshmallows and berries.</p>",
   "<p>Warm the dips just before guests arrive so they stay pourable.</p>"
  ],
  "key": "vdboard-12"
 },
 {
  "n": 13,
  "title": "Pick Items That Hold at Room Temperature",
  "paras": [
   "<p>A cookie and candy board is the easiest to leave out.</p>",
   "<p>Heart cookies, pink treats, white chocolate bark and meringues fill this round board, with pretzel rods and sprinkles.</p>",
   "<p>Everything here keeps without a fridge, so it can sit for a few hours.</p>"
  ],
  "key": "vdboard-13"
 },
 {
  "n": 14,
  "title": "Set Up a Fondue Station",
  "paras": [
   "<p>Fondue turns dessert into an activity.</p>",
   "<p>A chocolate fondue pot sits on a pink board with marshmallow hearts, banana, strawberries and pretzels here. Keep it warm over low heat so it stays dippable.</p>"
  ],
  "key": "vdboard-14"
 },
 {
  "n": 15,
  "title": "Serve Cocoa with Cookies",
  "paras": [
   "<p>A mug of cocoa can be the centerpiece.</p>",
   "<p>Cocoa topped with whipped cream sits among candy canes, marshmallows, heart cookies and chocolate bars here. Set out the fixings first and pour the cocoa last.</p>"
  ],
  "key": "vdboard-15"
 },
 {
  "n": 16,
  "title": "Arrange a Make-Your-Own S'mores Board",
  "paras": [
   "<p><strong>Guests build their own, so lay everything within reach.</strong></p>",
   "<p>Graham crackers, chocolate bars, marshmallows and heart cookies circle a stand here.</p>",
   "<p>If you toast the marshmallows, keep a small bowl of water nearby.</p>"
  ],
  "key": "vdboard-16"
 },
 {
  "n": 17,
  "title": "Stick to One Pink Color Story",
  "paras": [
   "<p>One color makes a mixed board look planned.</p>",
   "<p>Pink donuts, cookies, wafer sticks, marshmallows and popcorn share this tray.</p>",
   "<p>It holds for a few hours at room temperature, which makes it easy to host.</p>"
  ],
  "key": "vdboard-17"
 },
 {
  "n": 18,
  "title": "Fill a Board with Candy and Chocolate",
  "paras": [
   "<p>A board of store-bought items can still look styled.</p>",
   "<p>Heart cookies, bonbons, wafer sticks, dipped pretzels and strawberries are packed in red, pink and white here.</p>",
   "<p>Buy the ingredients ahead and arrange the board in a few minutes.</p>"
  ],
  "key": "vdboard-18"
 },
 {
  "n": 19,
  "title": "Add Donuts to the Dipped-Fruit Board",
  "paras": [
   "<p>Donuts give the board volume.</p>",
   "<p>Pink and red donuts, dipped strawberries, heart cookies and raspberries fill this board.</p>",
   "<p>Pick up the donuts the morning of for the best texture.</p>"
  ],
  "key": "vdboard-19"
 },
 {
  "n": 20,
  "title": "Lighten It Up with Fruit",
  "paras": [
   "<p>Not every board needs to be heavy. A heart bowl of candy sits among watermelon, apple slices, raspberries, mini cupcakes and pretzels here.</p>",
   "<p><strong>Quick tip:</strong> Cut the apple and watermelon close to serving time so they stay fresh.</p>"
  ],
  "key": "vdboard-20"
 },
 {
  "n": 21,
  "title": "Build an Ice Cream Sundae Board",
  "paras": [
   "<p>Serve the cold part last.</p>",
   "<p>Bowls of ice cream scoops, cherries, sprinkles and candy sit beside frosted cupcakes here.</p>",
   "<p>Scoop at the last minute and keep the ice cream in the freezer until then.</p>"
  ],
  "key": "vdboard-21"
 },
 {
  "n": 22,
  "title": "Line Up Macarons in a Color Gradient",
  "paras": [
   "<p><strong>A row of one item is its own decoration.</strong></p>",
   "<p>Purple, pink and red macarons sit with raspberries, red currants and cotton candy here.</p>",
   "<p>Macarons taste best a day after filling, so buy or bake them ahead.</p>"
  ],
  "key": "vdboard-22"
 },
 {
  "n": 23,
  "title": "Glaze Rice Krispie Treats in Pink",
  "paras": [
   "<p>A no-bake board is the least stressful to host.</p>",
   "<p>Squares glazed in pink and white carry tiny hearts on this board.</p>",
   "<p>Let the glaze set fully before stacking so the pieces don't stick.</p>"
  ],
  "key": "vdboard-23"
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
<p>A dessert board turns a few sweets into a centerpiece everyone can graze on.</p>
<p>The trick is a clear theme, a mix of textures and a plan for what stays cold.</p>
<p>Here are 23 boards, from dipped fruit and brunch spreads to fondue, s'mores and macarons.</p>
${photo("hero")}

<h2>Five Rules for a Dessert Board That Works</h2>
<p><strong>Pick one theme.</strong> Chocolate, cookies, donuts or fruit, but not all at once.</p>
<p><strong>Mix textures.</strong> Pair something crunchy, something soft and something fresh.</p>
<p><strong>Use bowls for loose items.</strong> Dips, candy and sprinkles stay tidy in small dishes.</p>
<p><strong>Prep ahead, assemble late.</strong> Cut, bake and dip early, then arrange close to serving.</p>
<p><strong>Keep cold and warm items apart.</strong> Ice cream and fondue shouldn't share space.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Dessert Board Mistakes (and Fixes)</h2>
<p><strong>Assembling too early.</strong> Fruit weeps and chocolate dulls, so arrange within the hour.</p>
<p><strong>Crowding the board.</strong> Leave small gaps so guests can reach in.</p>
<p><strong>Using only sweets.</strong> Add pretzels, nuts or tart berries to balance.</p>
<p><strong>Forgetting utensils.</strong> Put out small tongs, spoons and napkins.</p>
<p>Start with a theme and one focal item, then fill the rest with colors that repeat. A board that holds a few hours at room temperature is the most relaxed one to serve.</p>
`;

module.exports = { body };
