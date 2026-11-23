// Body content for "28 Spring Console Table Styling Ideas for a Fresh Entryway". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "spring-console-table-ideas";
const PRODUCT_DIR = "spring-console-table-ideas-products";

const PHOTOS = {
 "console-01": {
  "w": 896,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/8514686791861985/",
  "label": "Go Symmetrical with Twin Tulip Vases",
  "alt": "Black console with two white vases of tulips and blossom branches below a round mirror"
 },
 "console-02": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/934848835169696246/",
  "label": "Use One Pitcher of Tulips and Eucalyptus",
  "alt": "Wood console with a pitcher of tulips, a bunny and a rattan mirror"
 },
 "console-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1106689308461601172/",
  "label": "Set Cherry Blossoms in a Ribbed Vase",
  "alt": "Wood console with cherry blossom branches, a framed print and baskets"
 },
 "console-04": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/421649583889252585/",
  "label": "Lay a Linen Runner under the Bouquet",
  "alt": "Console table with a peach and pink bouquet on a linen runner under a round mirror"
 },
 "console-05": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/2111131072693260/",
  "label": "Let a Fluted Console Carry the Texture",
  "alt": "Fluted console with blossom branches, a lamp, a bowl and books"
 },
 "console-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/3096293491656573/",
  "label": "Group Three Vases in Different Heights",
  "alt": "Wood console with blossom branches, tulips, ranunculus and decorative birds"
 },
 "console-07": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/325385141855415025/",
  "label": "Group Blue and White Ginger Jars",
  "alt": "Dark console with blue and white ginger jars, blossom branches and a gold mirror"
 },
 "console-08": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4595430939508770944/",
  "label": "Pot Daffodils on a Tray",
  "alt": "Wood console with three pots of daffodils on a wooden tray"
 },
 "console-09": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/1100919071887099631/",
  "label": "Flank the Mirror with Matching Lamps",
  "alt": "White console with a window-pane mirror, two lamps and a planter box of white flowers"
 },
 "console-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/801007483774603663/",
  "label": "Fill a Metal-Framed Console with Substance",
  "alt": "Gold-framed console with white flowers and a round mirror"
 },
 "console-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/304204149854453028/",
  "label": "Soften the Corner with a Trailing Plant",
  "alt": "Rattan-front console with a lamp, a trailing plant and a woven mirror"
 },
 "console-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1110278114422808394/",
  "label": "Add a Sconce and Dried Lavender",
  "alt": "Console with lavender stems, candles, a wall sconce and an oval mirror"
 },
 "console-13": {
  "w": 533,
  "h": 800,
  "pin": "https://www.pinterest.com/pin/816770082467802759/",
  "label": "Hang an Arched Mirror with Twin Lamps",
  "alt": "Console with an arched window mirror, two lamps and a planter"
 },
 "console-14": {
  "w": 864,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/276689970852930034/",
  "label": "Frame the Mirror with Candle Sconces",
  "alt": "Arched mirror with wall sconces above a console with branches and eggs"
 },
 "console-15": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/844073155212862198/",
  "label": "Line Up Potted Herbs",
  "alt": "Console with potted ferns and herbs in a tray beneath a round mirror"
 },
 "console-16": {
  "w": 768,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/1087478641302095247/",
  "label": "Paint the Console Mint",
  "alt": "Pale green console table with a pink vase of tulips and a plaid rug"
 },
 "console-17": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/626070785743963672/",
  "label": "Put Lemons in a Glass Jar",
  "alt": "Console with lemons in a tall glass vase, a blue tray and an olive tree"
 },
 "console-18": {
  "w": 1185,
  "h": 1527,
  "pin": "https://www.pinterest.com/pin/550705860706513558/",
  "label": "Cool the Palette with Blue Glass",
  "alt": "Console with blue glass lamp bases, blossom branches and a blue abstract painting"
 },
 "console-19": {
  "w": 575,
  "h": 840,
  "pin": "https://www.pinterest.com/pin/4606478819844961408/",
  "label": "Use Watering Cans as Vases",
  "alt": "Weathered console with lavender, two watering cans and a basket"
 },
 "console-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/432134526767592213/",
  "label": "Stack Books in One Color Family",
  "alt": "Wood console with blue books, a succulent and flowers in a vase"
 },
 "console-21": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/27303141487433892/",
  "label": "Pattern a Narrow Hall with Floral Wallpaper",
  "alt": "Pink console with a bouquet, a lantern and floral art in a wallpapered hall"
 },
 "console-22": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/34340015906766189/",
  "label": "Corral Things on a White Tray",
  "alt": "White tray with tulips, a lantern and a small chalkboard sign on a console"
 },
 "console-23": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/158048268168944803/",
  "label": "Lean a Seasonal Print among the Flowers",
  "alt": "Wood console with tulips, a Hello Spring print, candles and an egg garland"
 },
 "console-24": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/1108941108267598335/",
  "label": "Use One Big Bunny",
  "alt": "Wood console with a bunny statue, a bowl of eggs, taper candles and a basket"
 },
 "console-25": {
  "w": 600,
  "h": 856,
  "pin": "https://www.pinterest.com/pin/28288303907336241/",
  "label": "Garland the Mirror Too",
  "alt": "Console with an oval rattan mirror topped with an egg garland, flowers and baskets"
 },
 "console-26": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/4595430968499800192/",
  "label": "Lean Layered Botanical Art",
  "alt": "Wood console with leaning botanical prints, books and a potted olive"
 },
 "console-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/432134526767592213/",
  "label": "Drape Wood Beads around a Pitcher",
  "alt": "Rustic console with a bouquet in a pitcher, wood beads, a lamp and a basket"
 },
 "console-28": {
  "w": 2748,
  "h": 4096,
  "pin": "https://www.pinterest.com/pin/784048616424179192/",
  "label": "Hang One Bold Painting",
  "alt": "Console with a brass lamp, a bouquet, abstract art and a plant"
 },
 "hero": {
  "w": 896,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/8514686791861985/",
  "label": "Go Symmetrical with Twin Tulip Vases",
  "alt": "Black console with two white vases of tulips and blossom branches below a round mirror"
 }
};

const PRODUCTS = {
 "console-01": [],
 "console-02": [],
 "console-03": [],
 "console-04": [],
 "console-05": [],
 "console-06": [],
 "console-07": [],
 "console-08": [],
 "console-09": [],
 "console-10": [],
 "console-11": [],
 "console-12": [],
 "console-13": [],
 "console-14": [],
 "console-15": [],
 "console-16": [],
 "console-17": [],
 "console-18": [],
 "console-19": [],
 "console-20": [],
 "console-21": [],
 "console-22": [],
 "console-23": [],
 "console-24": [],
 "console-25": [],
 "console-26": [],
 "console-27": [],
 "console-28": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Go Symmetrical with Twin Tulip Vases",
  "paras": [
   "Symmetry makes a console look formal.",
   "Two white vases of tulips and blossom branches sit under a round mirror on this black console.",
   "Use two identical vases, one at each end, with matching bunches.",
   "Fill the shelf below with lined baskets and a folded throw so it looks styled and useful."
  ],
  "key": "console-01"
 },
 {
  "n": 2,
  "title": "Use One Pitcher of Tulips and Eucalyptus",
  "paras": [
   "<p><strong>A single pitcher is cheaper and more natural than three vases.</strong> A pitcher of tulips, a bunny and a rattan mirror dress this wood console.</p>",
   "Keep the stems loose.",
   "A basket underneath holds a rolled blanket, and the rattan mirror adds warm texture."
  ],
  "key": "console-02"
 },
 {
  "n": 3,
  "title": "Set Cherry Blossoms in a Ribbed Vase",
  "paras": [
   "Branches add height for little money.",
   "Cherry blossom branches, a framed print and baskets sit on this wood console.",
   "<ul><li>Cut three to five long stems and set them in a textured vase.</li><li>Add a small framed print and a couple of books for a second layer.</li></ul>"
  ],
  "key": "console-03"
 },
 {
  "n": 4,
  "title": "Lay a Linen Runner under the Bouquet",
  "paras": [
   "A linen runner softens a wooden top and protects it from drips.",
   "A peach and pink bouquet sits on a linen runner under a round mirror here.",
   "Choose a runner about 12 inches wide. Place the bouquet slightly off center and balance it with a small dish for keys."
  ],
  "key": "console-04"
 },
 {
  "n": 5,
  "title": "Let a Fluted Console Carry the Texture",
  "paras": [
   "A fluted console has enough texture that the top needs less.",
   "Blossom branches, a lamp, a bowl and books dress this fluted piece.",
   "<p><strong>Quick tip:</strong> Add branches, one lamp and a ceramic bowl.</p>",
   "Use a lamp 24 to 28 inches tall with a shade that clears the branches."
  ],
  "key": "console-05"
 },
 {
  "n": 6,
  "title": "Group Three Vases in Different Heights",
  "paras": [
   "Three vases of different sizes look collected. Blossom branches, tulips and ranunculus fill three vases on this wood console, with decorative birds nearby.",
   "Place the tallest at the back and the shortest in front.",
   "Add a small stack of linen-wrapped books and a ceramic bird for texture."
  ],
  "key": "console-06"
 },
 {
  "n": 7,
  "title": "Group Blue and White Ginger Jars",
  "paras": [
   "A set of blue and white jars looks like an heirloom for a few dollars.",
   "Ginger jars and blossom branches sit under a gold mirror on this dark console. Group three in different sizes.",
   "Dark wood makes the blossoms stand out, and a blue rug underneath ties the palette together."
  ],
  "key": "console-07"
 },
 {
  "n": 8,
  "title": "Pot Daffodils on a Tray",
  "paras": [
   "Potted bulbs last longer than cut flowers and cost less.",
   "Three pots of daffodils sit on a wooden tray on this console.",
   "<ul><li>Set three clay pots on the tray and water them lightly.</li><li>Move them to a cool spot at night to keep the blooms.</li></ul>"
  ],
  "key": "console-08"
 },
 {
  "n": 9,
  "title": "Flank the Mirror with Matching Lamps",
  "paras": [
   "<p><strong>Twin lamps frame a console and light the entry in the evening.</strong> A window-pane mirror, two lamps and a planter box of white flowers dress this white console.</p>",
   "<ul><li>Keep the lamps matching in height and shade.</li><li>A planter box of small bud vases between them makes a tidy spring centerpiece.</li></ul>"
  ],
  "key": "console-09"
 },
 {
  "n": 10,
  "title": "Fill a Metal-Framed Console with Substance",
  "paras": [
   "A metal-framed console feels light, so the surface can hold substantial objects. White flowers and a round mirror sit on this gold-framed console.",
   "Use a large bouquet on top. Use the open shelf for a basket and two vases."
  ],
  "key": "console-10"
 },
 {
  "n": 11,
  "title": "Soften the Corner with a Trailing Plant",
  "paras": [
   "A trailing plant on one side softens the corner.",
   "A lamp, a trailing plant and a woven mirror dress this rattan-front console.",
   "Choose one that tolerates indoor light, like pothos.",
   "A lamp with a ceramic base and linen shade warms the entry at night."
  ],
  "key": "console-11"
 },
 {
  "n": 12,
  "title": "Add a Sconce and Dried Lavender",
  "paras": [
   "<p><strong>A sconce above the console frees up table space.</strong> Lavender stems, candles and an oval mirror sit under a wall sconce here.</p>",
   "Use a plug-in version if you cannot wire one in.",
   "Dried lavender lasts all season. Put it in a tall vase and add a couple of votives."
  ],
  "key": "console-12"
 },
 {
  "n": 13,
  "title": "Hang an Arched Mirror with Twin Lamps",
  "paras": [
   "An arched mirror brings a window feel to a wall without windows.",
   "An arched window mirror, two lamps and a planter dress this console.",
   "<ul><li>Choose a mirror as wide as the console.</li><li>Put a plant in a ceramic pot on one side and keep books to a short stack.</li></ul>"
  ],
  "key": "console-13"
 },
 {
  "n": 14,
  "title": "Frame the Mirror with Candle Sconces",
  "paras": [
   "Sconces on either side of a mirror give a formal feel.",
   "An arched mirror with wall sconces hangs above branches and eggs here.",
   "Use battery candles for safety. Add a bowl of eggs and a cluster of tapers for height."
  ],
  "key": "console-14"
 },
 {
  "n": 15,
  "title": "Line Up Potted Herbs",
  "paras": [
   "Potted herbs are practical and pretty.",
   "Ferns and herbs in a tray sit under a round mirror on this console.",
   "<p><strong>Quick tip:</strong> Line up three in a long tray so water does not mark the wood.</p>",
   "Rotate the pots every few days so they grow evenly toward the window."
  ],
  "key": "console-15"
 },
 {
  "n": 16,
  "title": "Paint the Console Mint",
  "paras": [
   "A painted console can be the color of the season. A pale green console holds a pink vase of tulips and sits above a plaid rug.",
   "Pale mint with a pink vase is lively but not loud.",
   "Add a basket of lemons on the lower shelf and a rug in the same colors."
  ],
  "key": "console-16"
 },
 {
  "n": 17,
  "title": "Put Lemons in a Glass Jar",
  "paras": [
   "Lemons in a glass vase are cheap and cheerful.",
   "Lemons fill a tall glass vase beside a blue tray and an olive tree here. Add a few leaves and a bit of water to keep them fresh.",
   "A blue and white tray ties them to the palette."
  ],
  "key": "console-17"
 },
 {
  "n": 18,
  "title": "Cool the Palette with Blue Glass",
  "paras": [
   "Blue glass is the fast way to cool a console palette.",
   "Blue glass lamp bases, blossom branches and a blue abstract painting dress this console.",
   "<ul><li>A lamp and two bottles are enough.</li><li>Add white blossoms for contrast.</li></ul>"
  ],
  "key": "console-18"
 },
 {
  "n": 19,
  "title": "Use Watering Cans as Vases",
  "paras": [
   "<p><strong>Watering cans make good vases and give the display a garden feel.</strong> Lavender in two watering cans and a basket sit on this weathered console.</p>",
   "<ul><li>Use two cans in different sizes.</li><li>Place lavender in a basket on the floor to echo the colors.</li></ul>"
  ],
  "key": "console-19"
 },
 {
  "n": 20,
  "title": "Stack Books in One Color Family",
  "paras": [
   "Stacked books add color and height. Blue books, a succulent and flowers dress this wood console.",
   "Choose books with spines in the same color family. A succulent in a ceramic pot on top adds a living detail."
  ],
  "key": "console-20"
 },
 {
  "n": 21,
  "title": "Pattern a Narrow Hall with Floral Wallpaper",
  "paras": [
   "A narrow hall can take a pattern if the rest stays calm.",
   "A pink console, a bouquet and a lantern sit under floral art in this wallpapered hall.",
   "Use floral wallpaper with a painted console.",
   "Hang four small prints above and place a bouquet below."
  ],
  "key": "console-21"
 },
 {
  "n": 22,
  "title": "Corral Things on a White Tray",
  "paras": [
   "<p><strong>A tray groups small items so they look styled.</strong> A white tray holds tulips, a lantern and a small chalkboard sign on this console.</p>",
   "Use a white distressed tray for a cottage feel.",
   "A small chalkboard lets you change the message with the season."
  ],
  "key": "console-22"
 },
 {
  "n": 23,
  "title": "Lean a Seasonal Print among the Flowers",
  "paras": [
   "Seasonal signs work best as part of a vignette.",
   "A Hello Spring print leans among tulips and candles with an egg garland on this console.",
   "<ul><li>Lean the print against the wall in front of the flowers.</li><li>Use a garland of eggs across the table as a runner.</li></ul>"
  ],
  "key": "console-23"
 },
 {
  "n": 24,
  "title": "Use One Big Bunny",
  "paras": [
   "A single large figure beats a crowd of small ones.",
   "A bunny statue, a bowl of eggs, tapers and a basket sit on this wood console.",
   "Put a ceramic bunny beside the eggs. Keep candles in tall holders and away from branches."
  ],
  "key": "console-24"
 },
 {
  "n": 25,
  "title": "Garland the Mirror Too",
  "paras": [
   "Decorate the mirror as well as the table.",
   "An egg garland tops an oval rattan mirror above flowers and baskets here.",
   "<p><strong>Quick tip:</strong> A garland of eggs and greenery around the frame ties the wall together.</p>",
   "Fill baskets on the shelf with plush bunnies and throws for a family-friendly entry."
  ],
  "key": "console-25"
 },
 {
  "n": 26,
  "title": "Lean Layered Botanical Art",
  "paras": [
   "Leaning art is easier than hanging it. Botanical prints lean on a wood console with books and a potted olive.",
   "Stack three frames of different sizes and let them overlap.",
   "Add books and a small plant to fill the gaps."
  ],
  "key": "console-26"
 },
 {
  "n": 27,
  "title": "Drape Wood Beads around a Pitcher",
  "paras": [
   "Wood beads add texture and a handmade feel.",
   "A bouquet in a pitcher, wood beads, a lamp and a basket dress this rustic console. Drape a strand around the base of the vase.",
   "A basket with a throw beneath keeps the look relaxed."
  ],
  "key": "console-27"
 },
 {
  "n": 28,
  "title": "Hang One Bold Painting",
  "paras": [
   "A bold painting makes a small console feel like a gallery.",
   "A brass lamp, a bouquet, abstract art and a plant sit on this console.",
   "<ul><li>Pull a color from the art into the flowers.</li><li>Use a brass lamp for warmth and a small plant for life.</li></ul>"
  ],
  "key": "console-28"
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
<p>A console table is the first thing people see when they come in.</p>
<p>So the styling should be quick to grasp: a mirror or art above, light on one side and something living on the table.</p>
<p>Here are 28 spring ideas with the heights and spacing that keep a console looking styled, not cluttered.</p>
${photo("hero")}

<h2>Five Rules for Styling a Spring Console</h2>
<p><strong>Think in a triangle.</strong> Place the tallest piece on one side and step down toward the other.</p>
<p><strong>Add light.</strong> A lamp or sconce makes the entry useful at night.</p>
<p><strong>Use something living.</strong> Branches, tulips or a potted plant freshen the whole space.</p>
<p><strong>Leave room for keys.</strong> Keep a dish or tray clear on the surface.</p>
<p><strong>Use the shelf below.</strong> Baskets and books hide clutter and add layers.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Console Styling Mistakes (and Fixes)</h2>
<p><strong>Making everything the same height.</strong> Vary tall, medium and short pieces.</p>
<p><strong>Filling the whole surface.</strong> Leave a third of the table clear.</p>
<p><strong>Hanging a mirror too high.</strong> Center it at 57 to 60 inches.</p>
<p><strong>Using scented candles with flowers.</strong> Pick unscented ones so they do not compete.</p>
<p>Start with the mirror and the lamp, add one bouquet or branch and a basket below. A console styled in three moves looks better than one crowded with ten.</p>
`;

module.exports = { body };
