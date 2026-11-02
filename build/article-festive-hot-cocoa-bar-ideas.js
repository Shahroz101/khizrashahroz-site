// Body content for "22 Festive Hot Cocoa Bar Ideas for Parties, Movie Nights and Small Counters". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "festive-hot-cocoa-bar-ideas";
const PRODUCT_DIR = "festive-hot-cocoa-bar-ideas-products";

const PHOTOS = {
 "cocoa-05": {
  "w": 1080,
  "h": 1414,
  "pin": "https://www.pinterest.com/pin/513832638761033080/",
  "label": "Use a Rolling Cart with Three Levels",
  "alt": "Black and wood rolling cart styled as a Christmas cocoa bar"
 },
 "cocoa-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/971862794622455119/",
  "label": "Build the Whole Bar on One Tray",
  "alt": "Hot cocoa station tray with jars, mugs and candy canes"
 },
 "cocoa-02": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/143481938126940362/",
  "label": "Add Height with a Tiered Tray",
  "alt": "Tiered tray with mug, candy canes and cocoa bar sign"
 },
 "cocoa-03": {
  "w": 736,
  "h": 1311,
  "pin": "https://www.pinterest.com/pin/410179478584911569/",
  "label": "Stand a Crate on Its Side for Mugs",
  "alt": "Wooden crate holding mugs under jars and a chalkboard sign"
 },
 "cocoa-04": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/4608871350785006656/",
  "label": "Let Novelty Mugs Do the Decorating",
  "alt": "Santa mugs with a wooden tray of cinnamon sticks and marshmallows"
 },
 "cocoa-06": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/121526889940456525/",
  "label": "Fill the Big Jars All the Way",
  "alt": "Metal cart with glass jars, mugs and fairy lights"
 },
 "cocoa-07": {
  "w": 620,
  "h": 827,
  "pin": "https://www.pinterest.com/pin/231442868343294196/",
  "label": "Keep Marshmallows Soft in Lidded Jars",
  "alt": "Gold bar cart with glass apothecary jars and glass mugs of cocoa"
 },
 "cocoa-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/749145719316498452/",
  "label": "Choose a Spigot Dispenser over a Pot",
  "alt": "Cocoa station with a chalkboard sign and a spigot dispenser"
 },
 "cocoa-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/559290847498110074/",
  "label": "Repeat One Theme Across Every Item",
  "alt": "Gingerbread-themed hot cocoa bar with chalkboard sign and jars"
 },
 "cocoa-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/559290847498110074/",
  "label": "Stay in White, Silver and Pale Blue",
  "alt": "White and pale blue winter hot cocoa bar with snowflake sign"
 },
 "cocoa-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/559290847498110074/",
  "label": "Use Gold Sparingly",
  "alt": "Gold and cream hot cocoa bar with garland and framed signs"
 },
 "cocoa-12": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/292241463340667828/",
  "label": "Build a Peppermint Bar for Almost Nothing",
  "alt": "Red and white peppermint hot cocoa bar with candy jars"
 },
 "cocoa-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/114490015524853754/",
  "label": "Hang the Mugs to Free the Table",
  "alt": "Woodland hot cocoa bar with hanging mugs, banner and pinecones"
 },
 "cocoa-14": {
  "w": 620,
  "h": 620,
  "pin": "https://www.pinterest.com/pin/4604086293714838080/",
  "label": "Write the Recipe on a Chalkboard",
  "alt": "Vintage cocoa bar with a recipe chalkboard and hanging stockings"
 },
 "cocoa-15": {
  "w": 1080,
  "h": 1350,
  "pin": "https://www.pinterest.com/pin/434667801560290434/",
  "label": "Serve a Crowd from a Slow Cooker",
  "alt": "Slow cooker hot chocolate station with build-your-own sign"
 },
 "cocoa-16": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/985231163891893/",
  "label": "Start with a Bold Tablecloth",
  "alt": "Red snowflake tablecloth cocoa bar with jars of toppings"
 },
 "cocoa-17": {
  "w": 851,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/70437489077181/",
  "label": "Build a Hot Chocolate Board",
  "alt": "Round board of marshmallows, peppermints, cookies and chocolate"
 },
 "cocoa-18": {
  "w": 674,
  "h": 1201,
  "pin": "https://www.pinterest.com/pin/303852306129793431/",
  "label": "Put Toppings in Small Square Bowls",
  "alt": "White bowls of marshmallows, sprinkles and chocolate beside mugs of cocoa"
 },
 "cocoa-19": {
  "w": 675,
  "h": 1202,
  "pin": "https://www.pinterest.com/pin/3237030977442869/",
  "label": "Portion Marshmallows into Ramekins",
  "alt": "Ramekins of marshmallows and sprinkles with pinecones and a sign"
 },
 "cocoa-20": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/297589487898645494/",
  "label": "Garnish One Mug Like a Cafe Drink",
  "alt": "Mug of peppermint mocha with whipped cream and a candy cane"
 },
 "cocoa-21": {
  "w": 516,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/3729612232049896/",
  "label": "Theme a Skinny Tree around Cocoa",
  "alt": "Skinny Christmas tree decorated with a hot cocoa bar theme"
 },
 "cocoa-22": {
  "w": 3000,
  "h": 4498,
  "pin": "https://www.pinterest.com/pin/560698222382366317/",
  "label": "Add Height with Stands and Nutcrackers",
  "alt": "Tiered dessert stand with chocolates and nutcrackers beside mugs"
 },
 "hero": {
  "w": 1080,
  "h": 1414,
  "pin": "https://www.pinterest.com/pin/513832638761033080/",
  "label": "Use a Rolling Cart with Three Levels",
  "alt": "Black and wood rolling cart styled as a Christmas cocoa bar"
 }
};

const PRODUCTS = {
 "cocoa-05": [],
 "cocoa-01": [],
 "cocoa-02": [],
 "cocoa-03": [],
 "cocoa-04": [],
 "cocoa-06": [],
 "cocoa-07": [],
 "cocoa-08": [],
 "cocoa-09": [],
 "cocoa-10": [],
 "cocoa-11": [],
 "cocoa-12": [],
 "cocoa-13": [],
 "cocoa-14": [],
 "cocoa-15": [],
 "cocoa-16": [],
 "cocoa-17": [],
 "cocoa-18": [],
 "cocoa-19": [],
 "cocoa-20": [],
 "cocoa-21": [],
 "cocoa-22": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Use a Rolling Cart with Three Levels",
  "paras": [
   "A cart gives you three shelves and lets you move the party.",
   "This black and wood cart is styled with a dispenser on top and mugs and toppings below.",
   "Put the dispenser at the back of the top shelf where it cannot be pulled over, and keep refills on the bottom.",
   "Lock the wheels once it is in place, and park it where people will not brush past a hot urn."
  ],
  "key": "cocoa-05"
 },
 {
  "n": 2,
  "title": "Build the Whole Bar on One Tray",
  "paras": [
   "<p><strong>A single tray makes a cocoa bar portable.</strong> Jars, mugs, a bowl of whipped cream and candy canes sit together on this wooden tray.</p>",
   "A tray about 16 by 24 inches holds a full set and lifts off the counter when you need the space back.",
   "Tie a kraft tag to each jar so guests do not have to ask what's in it. Keep dairy out no longer than two hours."
  ],
  "key": "cocoa-01"
 },
 {
  "n": 3,
  "title": "Add Height with a Tiered Tray",
  "paras": [
   "A tiered tray is the cheapest way to add height to a small counter.",
   "Mugs and candy canes sit on top of this stand, with a bar sign on the lowest rim.",
   "<ul><li>Put heavy jars low and light items high so a bump cannot send it over.</li><li>Wipe the trays before starting. Sticky candy leaves rings that are hard to remove.</li></ul>"
  ],
  "key": "cocoa-02"
 },
 {
  "n": 4,
  "title": "Stand a Crate on Its Side for Mugs",
  "paras": [
   "A crate is mug storage and a display shelf in one.",
   "Mugs sit inside this wooden crate, with jars and a small chalkboard on top.",
   "Sand any rough edges so mugs do not snag. Set jars on a board or parchment if the wood is raw, because sticky lids stain it."
  ],
  "key": "cocoa-03"
 },
 {
  "n": 5,
  "title": "Let Novelty Mugs Do the Decorating",
  "paras": [
   "When the mugs are fun, everything else should stay quiet.",
   "Santa mugs here sit beside a narrow wooden tray of marshmallows, shaved chocolate and cinnamon sticks.",
   "<p><strong>Quick tip:</strong> Choose one mug style and three small containers.</p>",
   "Cinnamon sticks hold up as stirrers much longer than a candy cane, which melts away within minutes."
  ],
  "key": "cocoa-04"
 },
 {
  "n": 6,
  "title": "Fill the Big Jars All the Way",
  "paras": [
   "Clear jars make toppings the decoration, but only when they're full. A metal cart here holds glass jars, mugs and a strand of fairy lights.",
   "Keep a refill bag nearby, because a half-empty jar looks sad.",
   "Give every jar its own scoop or tongs, and let a battery strand light the lower shelf."
  ],
  "key": "cocoa-06"
 },
 {
  "n": 7,
  "title": "Keep Marshmallows Soft in Lidded Jars",
  "paras": [
   "Lidded jars keep marshmallows soft for a party that runs all afternoon.",
   "This gold bar cart holds glass apothecary jars and clear mugs of cocoa. An open bowl dries marshmallows out in about an hour.",
   "Set out only four or five mugs at a time and soften the metal with a low garland on the bottom shelf."
  ],
  "key": "cocoa-07"
 },
 {
  "n": 8,
  "title": "Choose a Spigot Dispenser over a Pot",
  "paras": [
   "A dispenser holds the heat and serves in seconds.",
   "This station pairs a spigot dispenser with a chalkboard sign for toppings.",
   "<ul><li>Guests pour for themselves without spills.</li><li>Use a chalk marker instead of stick chalk so the sign does not smudge, and put a tray under the spigot.</li></ul>"
  ],
  "key": "cocoa-08"
 },
 {
  "n": 9,
  "title": "Repeat One Theme Across Every Item",
  "paras": [
   "<p><strong>A theme works when every item points the same way.</strong> This gingerbread bar has cookies, cinnamon, toffee bits and ginger-spiced cocoa, with a chalkboard sign and jars.</p>",
   "<ul><li>Bake the cookies two days ahead and store them airtight so they stay crisp enough to dunk.</li><li>Hang a gingerbread-man garland above the table for height.</li></ul>"
  ],
  "key": "cocoa-09"
 },
 {
  "n": 10,
  "title": "Stay in White, Silver and Pale Blue",
  "paras": [
   "A tight palette makes a bar look like fresh snow. White mugs, flocked trees and snowflake tags on clear jars carry this winter bar.",
   "Peppermint bark and white chocolate chips keep the toppings in the same colors. Scatter fake snow only away from the food, since it is not edible."
  ],
  "key": "cocoa-10"
 },
 {
  "n": 11,
  "title": "Use Gold Sparingly",
  "paras": [
   "Gold reads as formal, so a little goes a long way.",
   "This bar uses gold spoons, gold-rimmed mugs and one gold sign against a cream background.",
   "Keep everything else cream.",
   "String lights at 2700K make the gold glow instead of glare."
  ],
  "key": "cocoa-11"
 },
 {
  "n": 12,
  "title": "Build a Peppermint Bar for Almost Nothing",
  "paras": [
   "<p><strong>Red and white stripes are an easy theme to build.</strong> Paper straws, peppermint sticks and striped napkins do the work on this bar.</p>",
   "Crush candy canes in a zip bag with a rolling pin and serve them from a shaker.",
   "They stay loose in a humid kitchen, where a bowl of crushed candy turns into one sticky lump."
  ],
  "key": "cocoa-12"
 },
 {
  "n": 13,
  "title": "Hang the Mugs to Free the Table",
  "paras": [
   "Hanging mugs gives you back table space.",
   "This woodland bar hangs mugs from a rack, with a banner and pinecones around it.",
   "<ul><li>A pipe frame or rack with hooks keeps mugs overhead.</li><li>Use battery tea lights near dry greenery and paper cups, never open flames.</li></ul>"
  ],
  "key": "cocoa-13"
 },
 {
  "n": 14,
  "title": "Write the Recipe on a Chalkboard",
  "paras": [
   "A hand-lettered recipe sign makes a bar feel like a family tradition.",
   "This vintage bar shows the recipe on a chalkboard, with knit stockings above.",
   "Guests can copy it for home. Hang the stockings from a rail well clear of candles or the hot urn, and keep small bowls on a wooden tray so they do not slide."
  ],
  "key": "cocoa-14"
 },
 {
  "n": 15,
  "title": "Serve a Crowd from a Slow Cooker",
  "paras": [
   "A slow cooker is the simplest way to serve 15 or more.",
   "This station has a slow cooker of hot chocolate and a build-your-own sign.",
   "<p><strong>Quick tip:</strong> Make the batch on the stove, pour it in and set it on warm. A 6-quart model serves about 20 mugs.</p>",
   "Stir every 30 minutes, because cocoa settles and milk skins over. Keep a ladle on a plate and napkins nearby."
  ],
  "key": "cocoa-15"
 },
 {
  "n": 16,
  "title": "Start with a Bold Tablecloth",
  "paras": [
   "A bold cloth is the fastest bar decoration. A red snowflake tablecloth turns this table into a party before anything is set out.",
   "Add wafer cookies, pretzel sticks and chocolate-dipped spoons for dipping.",
   "Cover the cloth with clear vinyl if children will be pouring."
  ],
  "key": "cocoa-16"
 },
 {
  "n": 17,
  "title": "Build a Hot Chocolate Board",
  "paras": [
   "Skip the jars and build a board instead.",
   "Marshmallows, peppermints, cookies, chocolate squares and pretzels are clustered on this round board, with candy canes filling the gaps. A round tray about 18 inches wide is plenty.",
   "Keep any liqueur or flavored creamers on a labeled tray so children do not pour them by mistake."
  ],
  "key": "cocoa-17"
 },
 {
  "n": 18,
  "title": "Put Toppings in Small Square Bowls",
  "paras": [
   "Small bowls let guests see their choices.",
   "White bowls of sprinkles, chocolate chips, mini marshmallows and shaved chocolate sit beside mugs of cocoa here.",
   "<ul><li>They look tidy and refill quickly.</li><li>Place the bowls within arm's reach of the mugs so nobody carries a full cup across the table.</li></ul>"
  ],
  "key": "cocoa-18"
 },
 {
  "n": 19,
  "title": "Portion Marshmallows into Ramekins",
  "paras": [
   "<p><strong>Ramekins portion out toppings so nothing goes soggy.</strong> Marshmallows and sprinkles sit in small dishes here, with pinecones and a sign.</p>",
   "<ul><li>Six-ounce ramekins hold enough for a small party and can be topped up from a bag.</li><li>Raise one bowl on a wood slice, and bake wild pinecones at 200°F for 45 minutes before bringing them near food.</li></ul>"
  ],
  "key": "cocoa-19"
 },
 {
  "n": 20,
  "title": "Garnish One Mug Like a Cafe Drink",
  "paras": [
   "One good garnish changes a mug. This peppermint mocha has whipped cream, a drizzle of chocolate, crushed peppermint and a candy cane.",
   "Drizzle the sauce inside the glass first, then pour the cocoa for streaks. Peppermint extract is strong, so a quarter teaspoon per mug is plenty."
  ],
  "key": "cocoa-20"
 },
 {
  "n": 21,
  "title": "Theme a Skinny Tree around Cocoa",
  "paras": [
   "If you lack table space, decorate the tree.",
   "Candy cane ornaments, peppermint ribbon and a cocoa banner turn this slim tree into the focal point of the bar.",
   "Use plastic candy ornaments, not real ones.",
   "Real candy melts near lights and attracts ants."
  ],
  "key": "cocoa-21"
 },
 {
  "n": 22,
  "title": "Add Height with Stands and Nutcrackers",
  "paras": [
   "<p><strong>Stands add height without using more table.</strong> A two-tier dessert stand holds chocolates beside the mugs here, with nutcrackers at the back.</p>",
   "Choose treats that hold at room temperature, such as peppermint bark, chocolate pretzels and shortbread.",
   "That way you are not refilling a melted tray."
  ],
  "key": "cocoa-22"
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
<p>A hot cocoa bar works because guests make their own drinks, and you stay out of the kitchen.</p>
<p>The trick is to plan the layout so the hot part stays safe, the toppings stay fresh and the setup fits your space.</p>
<p>Here are 22 ideas, from a single tray to a rolling cart and a slow cooker for a crowd, with the details that keep it running.</p>
${photo("hero")}

<h2>Five Rules for a Cocoa Bar That Runs Itself</h2>
<p><strong>Keep hot drinks away from the edge.</strong> A dispenser or pot belongs at the back.</p>
<p><strong>Label everything.</strong> Small tags save you from answering the same question.</p>
<p><strong>Use lids for toppings.</strong> Marshmallows and sprinkles stay fresh for hours.</p>
<p><strong>Offer a dairy-free option.</strong> A carton of oat milk is enough.</p>
<p><strong>Put out a trash bowl.</strong> Wrappers and stir sticks need somewhere to go.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Cocoa Bar Mistakes (and Fixes)</h2>
<p><strong>Letting dairy sit out.</strong> Keep it cold and bring it out for no more than two hours.</p>
<p><strong>Putting the pot where kids pass.</strong> Place it at the back or on a cart you can park out of the way.</p>
<p><strong>Forgetting napkins.</strong> Keep a stack and a small tray for drips.</p>
<p><strong>Running out of mugs.</strong> Plan one mug per guest, plus a few spares.</p>
<p>Choose a layout, prep the toppings the night before and test the dispenser once. After that, the bar mostly runs itself, and you get to sit down with a mug.</p>
`;

module.exports = { body };
