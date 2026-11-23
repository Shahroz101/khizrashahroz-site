// Body content for "30 Spring Front Door Ideas That Make a Strong First Impression". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "spring-front-door-ideas";
const PRODUCT_DIR = "spring-front-door-ideas-products";

const PHOTOS = {
 "door-01": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/998743654884061213/",
  "label": "Pair a Sage Door with Pink Roses",
  "alt": "Sage green door with a rose and lavender wreath"
 },
 "door-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1148980923701802867/",
  "label": "Let a Wreath Frame the Glass",
  "alt": "White glass-panel door with a pastel wreath beside potted flowers"
 },
 "door-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/35606653299244410/",
  "label": "Keep Pink on Pink with Different Shades",
  "alt": "Pink door with a pink wreath and a vase of tulips beside a wicker chair"
 },
 "door-04": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/233483561928201888/",
  "label": "Hang a Matching Wreath on Each Double Door",
  "alt": "Pale blue double doors with two yellow wreaths"
 },
 "door-05": {
  "w": 1290,
  "h": 1603,
  "pin": "https://www.pinterest.com/pin/308567011991104644/",
  "label": "Put a Hydrangea Wreath on Cream",
  "alt": "Cream door with a blue hydrangea wreath and flowers beside it"
 },
 "door-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1196337404141641/",
  "label": "Match a Strong Door with Strong Flowers",
  "alt": "Turquoise door with a tulip bouquet and a floral pillow on a bench"
 },
 "door-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/943574559445233611/",
  "label": "Wire Pastel Eggs to a Wreath",
  "alt": "Sage door with a pastel egg wreath, lanterns and blossom branches"
 },
 "door-08": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/418412621661456937/",
  "label": "Tie a Gingham Bow on Natural Wood",
  "alt": "Wood door with a greenery wreath and a black-and-white gingham bow"
 },
 "door-09": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4605001123364954752/",
  "label": "Try a Tulip Crescent",
  "alt": "White door with a crescent wreath of pink tulips and an olive tree"
 },
 "door-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/25403185393686305/",
  "label": "Add a Twig Wreath to a Dusty Rose Door",
  "alt": "Dusty rose door with a twig wreath, a burlap bow and pink flowers"
 },
 "door-11": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/325385141855739511/",
  "label": "Hang Eucalyptus on Rustic Wood",
  "alt": "Dark wood door with a round eucalyptus wreath"
 },
 "door-12": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/31103053675164320/",
  "label": "Hang a Lemon and Daisy Wreath",
  "alt": "Wood door with a lemon wreath and a basket of white flowers"
 },
 "door-13": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1196337404141641/",
  "label": "Put Orange on a White Door",
  "alt": "White door with an orange wreath and crates of marigolds"
 },
 "door-14": {
  "w": 1152,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/936889528748917768/",
  "label": "Give a Full Wreath a Big Ribbon",
  "alt": "Lemon and daisy wreath with a yellow gingham bow on a dark door"
 },
 "door-15": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/46373071159395810/",
  "label": "Soften a Vintage Door with Lavender",
  "alt": "Cream door with a lavender and fern wreath beside a wicker chair"
 },
 "door-16": {
  "w": 1118,
  "h": 1680,
  "pin": "https://www.pinterest.com/pin/496310821456750499/",
  "label": "Go Large on Mahogany",
  "alt": "Large white blossom wreath on a dark mahogany double door with lanterns"
 },
 "door-17": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/232920611973707503/",
  "label": "Keep a Green Wreath Quiet on Brown",
  "alt": "Green wreath on a brown door with baskets of ferns and a woven mat"
 },
 "door-18": {
  "w": 1179,
  "h": 1748,
  "pin": "https://www.pinterest.com/pin/292804413297098535/",
  "label": "Let Natural Wood Stand with a Plain Wreath",
  "alt": "Wood door with a leafy wreath, boots and galvanized planters"
 },
 "door-19": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/403001866677835204/",
  "label": "Light the Door after Dark",
  "alt": "White door with a wreath, a boxwood basket, lanterns and hanging lights"
 },
 "door-20": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/1618549865088286/",
  "label": "Hang a Tulip Basket Instead of a Wreath",
  "alt": "Sage green door with a woven basket of tulips and eucalyptus"
 },
 "door-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/652177589836160128/",
  "label": "Hang a Handled Basket on a Mauve Door",
  "alt": "Gray-purple door with a round-handled basket of pink and yellow tulips"
 },
 "door-22": {
  "w": 816,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/984599537317271400/",
  "label": "Hang an Evergreen Basket Year-Round",
  "alt": "Wicker basket of evergreens and eucalyptus hanging on an iron hook"
 },
 "door-23": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4597260534111139904/",
  "label": "Tie One Big Burlap Bow",
  "alt": "Wood door with a large burlap bow and a topiary"
 },
 "door-24": {
  "w": 1179,
  "h": 1766,
  "pin": "https://www.pinterest.com/pin/8022105582555697/",
  "label": "Use a Linen Bow Alone",
  "alt": "Gray-green door with a linen bow framed by climbing roses"
 },
 "door-25": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/506232814388564205/",
  "label": "Fill a Basket with Faux Hydrangeas",
  "alt": "Woven basket of cream hydrangeas with a green gingham bow"
 },
 "door-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1114429870331051887/",
  "label": "Hang a Basket beside a Busy Door",
  "alt": "Woven basket of daisies with a striped ribbon hanging beside a black door"
 },
 "door-27": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/1005569423071228145/",
  "label": "Pair a Yellow Door with Tulips",
  "alt": "Yellow door with a wreath, a galvanized watering can of tulips and a mat"
 },
 "door-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/313774299061088100/",
  "label": "Lean a Welcome Sign beside the Door",
  "alt": "Porch with a wood welcome sign, galvanized pots and a chair"
 },
 "door-29": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4598316049009670208/",
  "label": "Run a Floral Swag down the Frame",
  "alt": "White door with a long swag of roses and eucalyptus down one side"
 },
 "door-30": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4611404626599932224/",
  "label": "Frame the Door with a Flower Garland",
  "alt": "Green door with a spring flower garland and bunny figures on the porch"
 },
 "hero": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/998743654884061213/",
  "label": "Pair a Sage Door with Pink Roses",
  "alt": "Sage green door with a rose and lavender wreath"
 }
};

const PRODUCTS = {
 "door-01": [],
 "door-02": [],
 "door-03": [],
 "door-04": [],
 "door-05": [],
 "door-06": [],
 "door-07": [],
 "door-08": [],
 "door-09": [],
 "door-10": [],
 "door-11": [],
 "door-12": [],
 "door-13": [],
 "door-14": [],
 "door-15": [],
 "door-16": [],
 "door-17": [],
 "door-18": [],
 "door-19": [],
 "door-20": [],
 "door-21": [],
 "door-22": [],
 "door-23": [],
 "door-24": [],
 "door-25": [],
 "door-26": [],
 "door-27": [],
 "door-28": [],
 "door-29": [],
 "door-30": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Pair a Sage Door with Pink Roses",
  "paras": [
   "A sage door is an excellent partner for pink.",
   "A rose and lavender wreath hangs on this sage green door.",
   "Choose a wreath with roses, ranunculus and a touch of lavender.",
   "Hang it from a wired ribbon loop over the top of the door so the weight rests on the door, not the glass."
  ],
  "key": "door-01"
 },
 {
  "n": 2,
  "title": "Let a Wreath Frame the Glass",
  "paras": [
   "<p><strong>If your door has glass, let the wreath sit over the panels to frame the view inside.</strong> A pastel wreath hangs on a white glass-panel door beside potted flowers here.</p>",
   "Add two or three pots of lavender and pansies at the base.",
   "They ground the display."
  ],
  "key": "door-02"
 },
 {
  "n": 3,
  "title": "Keep Pink on Pink with Different Shades",
  "paras": [
   "A monochrome door and wreath works when the shades differ.",
   "A pink wreath hangs on a pink door beside a vase of tulips and a wicker chair.",
   "<ul><li>Use a paler pink on a deeper door.</li><li>A large crock of tulips and a wicker chair keep the porch relaxed.</li></ul>"
  ],
  "key": "door-03"
 },
 {
  "n": 4,
  "title": "Hang a Matching Wreath on Each Double Door",
  "paras": [
   "Double doors need a wreath on each leaf.",
   "Two yellow wreaths hang on these pale blue double doors.",
   "Choose a pair in the same size and hang them at the same height. Measure from the threshold to the center of each wreath and mark it before hanging."
  ],
  "key": "door-04"
 },
 {
  "n": 5,
  "title": "Put a Hydrangea Wreath on Cream",
  "paras": [
   "Blue hydrangeas look especially rich against cream paint.",
   "A blue hydrangea wreath hangs on this cream door with flowers beside it.",
   "<p><strong>Quick tip:</strong> Add white flowers in a tall pot for balance.</p>",
   "Faux ones fade slowly, so check the label for UV protection."
  ],
  "key": "door-05"
 },
 {
  "n": 6,
  "title": "Match a Strong Door with Strong Flowers",
  "paras": [
   "A strong door color can handle strong flowers. A tulip bouquet and floral pillow sit by this turquoise door.",
   "Orange tulips and red blooms pop against turquoise.",
   "Repeat the colors in a pillow and a rug so the porch feels pulled together."
  ],
  "key": "door-06"
 },
 {
  "n": 7,
  "title": "Wire Pastel Eggs to a Wreath",
  "paras": [
   "Pastel eggs give a wreath a playful look.",
   "A pastel egg wreath hangs on this sage door with lanterns and blossom branches. Make one by wiring plastic eggs to a grapevine base.",
   "Line the steps with lanterns and set blossom branches in tall vases on each side."
  ],
  "key": "door-07"
 },
 {
  "n": 8,
  "title": "Tie a Gingham Bow on Natural Wood",
  "paras": [
   "A checked bow adds a bit of farmhouse style.",
   "A greenery wreath with a black-and-white gingham bow hangs on this wood door.",
   "<ul><li>Tie it on with wired ribbon so the loops keep their shape.</li><li>A black and white mat below continues the pattern.</li></ul>"
  ],
  "key": "door-08"
 },
 {
  "n": 9,
  "title": "Try a Tulip Crescent",
  "paras": [
   "<p><strong>A crescent wreath looks modern.</strong> A crescent of pink tulips hangs on this white door next to an olive tree.</p>",
   "<ul><li>It uses less material and shows off the door color.</li><li>Place a potted olive tree beside the door for a natural counterpoint.</li></ul>"
  ],
  "key": "door-09"
 },
 {
  "n": 10,
  "title": "Add a Twig Wreath to a Dusty Rose Door",
  "paras": [
   "A rough twig wreath contrasts well with a smooth painted door. A twig wreath with a burlap bow and pink blooms hangs on this dusty rose door.",
   "Add a burlap bow and a few pink blooms. Black trim makes the pink look softer, so keep other decor in neutrals."
  ],
  "key": "door-10"
 },
 {
  "n": 11,
  "title": "Hang Eucalyptus on Rustic Wood",
  "paras": [
   "Eucalyptus stays calm against dark, weathered wood.",
   "A round eucalyptus wreath hangs on this dark wood door.",
   "Choose a full round wreath with small white buds.",
   "A faux eucalyptus wreath keeps its color for years and does not drop leaves."
  ],
  "key": "door-11"
 },
 {
  "n": 12,
  "title": "Hang a Lemon and Daisy Wreath",
  "paras": [
   "<p><strong>Lemon wreaths bring color without pink.</strong> A lemon wreath and a basket of white flowers dress this wood door.</p>",
   "They suit a natural wood door especially well.",
   "Add a basket of white flowers on the step and a doormat with a simple message."
  ],
  "key": "door-12"
 },
 {
  "n": 13,
  "title": "Put Orange on a White Door",
  "paras": [
   "Orange pairs with a white door in a fresh way.",
   "An orange wreath and crates of marigolds dress this white door.",
   "<ul><li>Put wooden crates of marigolds on each side.</li><li>Marigolds handle sun, which makes them a safe pick for an open stoop.</li></ul>"
  ],
  "key": "door-13"
 },
 {
  "n": 14,
  "title": "Give a Full Wreath a Big Ribbon",
  "paras": [
   "A wreath this full needs a big ribbon.",
   "A lemon and daisy wreath with a yellow gingham bow hangs on a dark door here.",
   "A wired gingham bow adds shape and color. Dark doors show yellow beautifully, so keep the rest of the entry plain."
  ],
  "key": "door-14"
 },
 {
  "n": 15,
  "title": "Soften a Vintage Door with Lavender",
  "paras": [
   "A faded paint finish suits a soft wreath.",
   "A lavender and fern wreath hangs on this cream door beside a wicker chair.",
   "<p><strong>Quick tip:</strong> Use lavender and fern for a muted purple and green mix.</p>",
   "Add a wicker chair with a lilac pillow beside the door."
  ],
  "key": "door-15"
 },
 {
  "n": 16,
  "title": "Go Large on Mahogany",
  "paras": [
   "Dark wood and white flowers look sophisticated. A large white blossom wreath hangs on this dark mahogany double door.",
   "Use an oversized wreath, up to 30 inches, on a tall double door.",
   "Place two lanterns with battery candles on the step and white hydrangeas on one side."
  ],
  "key": "door-16"
 },
 {
  "n": 17,
  "title": "Keep a Green Wreath Quiet on Brown",
  "paras": [
   "A green wreath on a wood door stays quiet.",
   "A green wreath hangs on this brown door above baskets of ferns and a woven mat. Add two big baskets of ferns and white flowers at the base.",
   "Ferns do best in shade, so they suit a covered porch."
  ],
  "key": "door-17"
 },
 {
  "n": 18,
  "title": "Let Natural Wood Stand with a Plain Wreath",
  "paras": [
   "Natural wood can stand on its own with a plain wreath.",
   "A leafy wreath, boots and galvanized planters dress this wood door.",
   "<ul><li>A ribbon at the top is all it needs.</li><li>Add galvanized buckets of flowers on each side and a pair of boots for a country feel.</li></ul>"
  ],
  "key": "door-18"
 },
 {
  "n": 19,
  "title": "Light the Door after Dark",
  "paras": [
   "<p><strong>Lighting makes a door welcoming after dark.</strong> A wreath, a boxwood basket, lanterns and hanging lights dress this white door.</p>",
   "<ul><li>Hang string lights along the porch ceiling and add lanterns on the floor.</li><li>Use outdoor-rated lights and battery candles in lanterns.</li></ul>"
  ],
  "key": "door-19"
 },
 {
  "n": 20,
  "title": "Hang a Tulip Basket Instead of a Wreath",
  "paras": [
   "A basket of flowers is quicker than a wreath. A woven basket of tulips and eucalyptus hangs on this sage door.",
   "Hang a flat-back basket from an over-door hook. Add water-filled tubes or faux flowers so it lasts the week."
  ],
  "key": "door-20"
 },
 {
  "n": 21,
  "title": "Hang a Handled Basket on a Mauve Door",
  "paras": [
   "A basket with a handle looks like a gift.",
   "A round-handled basket of pink and yellow tulips hangs on this gray-purple door.",
   "Hang it by the handle on a hook and keep the door otherwise plain.",
   "Pastel tulips work best against a muted door color."
  ],
  "key": "door-21"
 },
 {
  "n": 22,
  "title": "Hang an Evergreen Basket Year-Round",
  "paras": [
   "<p><strong>A flat basket with greenery looks great all year.</strong> A wicker basket of evergreens and eucalyptus hangs on an iron hook here.</p>",
   "Use an iron hook and keep the arrangement full.",
   "Change the greens with the seasons and keep the basket."
  ],
  "key": "door-22"
 },
 {
  "n": 23,
  "title": "Tie One Big Burlap Bow",
  "paras": [
   "A big bow on a wood door is a minimalist spring option.",
   "A large burlap bow and a topiary dress this wood door.",
   "<ul><li>Use wired burlap in a 6-inch width.</li><li>Place a small topiary by the door and call it done.</li></ul>"
  ],
  "key": "door-23"
 },
 {
  "n": 24,
  "title": "Use a Linen Bow Alone",
  "paras": [
   "A bow without a wreath is a clean look.",
   "A linen bow on this gray-green door is framed by climbing roses.",
   "Pick linen that matches the door's tone. Train climbing roses around the frame if you have a sunny wall."
  ],
  "key": "door-24"
 },
 {
  "n": 25,
  "title": "Fill a Basket with Faux Hydrangeas",
  "paras": [
   "Faux hydrangeas fill a basket quickly and look rich on a pale door.",
   "A woven basket of cream hydrangeas has a green gingham bow here.",
   "<p><strong>Quick tip:</strong> Tie a gingham bow on the handle to add color.</p>",
   "Choose cream blooms so the basket looks full."
  ],
  "key": "door-25"
 },
 {
  "n": 26,
  "title": "Hang a Basket beside a Busy Door",
  "paras": [
   "If the door is busy, hang the basket beside it. A woven basket of daisies with a striped ribbon hangs by a black door here.",
   "A hook on the wall works.",
   "A striped ribbon keeps the look casual."
  ],
  "key": "door-26"
 },
 {
  "n": 27,
  "title": "Pair a Yellow Door with Tulips",
  "paras": [
   "A yellow door sets a cheerful mood.",
   "A wreath, a galvanized watering can of tulips and a mat dress this yellow door. Put a galvanized can of tulips on the step.",
   "A doormat with a simple message completes the entry."
  ],
  "key": "door-27"
 },
 {
  "n": 28,
  "title": "Lean a Welcome Sign beside the Door",
  "paras": [
   "Leaning a tall sign beside the door adds height.",
   "A wood welcome sign, galvanized pots and a chair sit on this porch.",
   "<ul><li>Anchor the sign with a heavy pot so it does not tip in the wind.</li><li>Group galvanized pots of different sizes around it.</li></ul>"
  ],
  "key": "door-28"
 },
 {
  "n": 29,
  "title": "Run a Floral Swag down the Frame",
  "paras": [
   "<p><strong>A swag along the frame is an alternative to a wreath.</strong> A long swag of roses and eucalyptus hangs down one side of this white door.</p>",
   "<ul><li>Attach it with zip ties and floral wire on the trim.</li><li>Choose roses and eucalyptus in muted colors so it feels natural.</li></ul>"
  ],
  "key": "door-29"
 },
 {
  "n": 30,
  "title": "Frame the Door with a Flower Garland",
  "paras": [
   "A garland framing the door makes it feel like a cottage entry. A spring flower garland and bunny figures dress this green door.",
   "Use faux flowers in pink, white and yellow. Add a few bunny figures by the pots for whimsy."
  ],
  "key": "door-30"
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
<p>The front door is the first thing guests see, so a small change makes a big difference.</p>
<p>Pick a wreath or basket in a color that suits the door, hang it securely and add a pot or two beside it.</p>
<p>Here are 30 spring ideas for doors in every color, with the sizes and hooks that keep them in place.</p>
${photo("hero")}

<h2>Five Rules for a Spring Front Door</h2>
<p><strong>Match the wreath to the door.</strong> Pink on sage, white on navy, yellow on dark wood.</p>
<p><strong>Size it right.</strong> A wreath should cover about two-thirds of the door width.</p>
<p><strong>Use an over-door hook.</strong> It spares the paint and the glass.</p>
<p><strong>Choose weatherproof pieces.</strong> Faux flowers with UV protection survive sun and rain.</p>
<p><strong>Add a pot or two.</strong> Planters at the base ground the display.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Front Door Mistakes (and Fixes)</h2>
<p><strong>Hanging with a nail.</strong> Use an over-door hook or ribbon loop.</p>
<p><strong>Choosing too small a wreath.</strong> Go up a size on tall or double doors.</p>
<p><strong>Using real flowers in full sun.</strong> Choose faux, or move them to a shady spot.</p>
<p><strong>Forgetting the mat.</strong> A new mat finishes the entry.</p>
<p>Choose one wreath or basket, hang it securely and add one planter. A small change at the door is the fastest way to make the whole house look fresh.</p>
`;

module.exports = { body };
