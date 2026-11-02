// Body content for "24 Christmas Wrapping Paper Ideas That Make Every Gift Look Styled". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "christmas-wrapping-paper-ideas";
const PRODUCT_DIR = "christmas-wrapping-paper-ideas-products";

const PHOTOS = {
 "wrap-05": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/4592686559200405376/",
  "label": "Set Up a Wrapping Station Before You Start",
  "alt": "Wrapping table with holly paper, ribbon spools and scissors"
 },
 "wrap-01": {
  "w": 3000,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/166773992447288046/",
  "label": "Pair Candy Stripes with a Thin Gold Ribbon",
  "alt": "Red and white striped gift with a gold ribbon"
 },
 "wrap-02": {
  "w": 1500,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1120692688536825777/",
  "label": "Let Foil Tree Paper Stand Alone",
  "alt": "Red wrapping paper stamped with gold trees"
 },
 "wrap-03": {
  "w": 1145,
  "h": 1374,
  "pin": "https://www.pinterest.com/pin/4608449157239776832/",
  "label": "Match Tartan Edges to the Box",
  "alt": "Green tartan gift with a green satin bow"
 },
 "wrap-04": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1140958886884723764/",
  "label": "Calm a Holly Print with Dark Velvet",
  "alt": "Holly-print gift with a dark green velvet ribbon"
 },
 "wrap-06": {
  "w": 2853,
  "h": 4279,
  "pin": "https://www.pinterest.com/pin/159033430587616630/",
  "label": "Keep Retro Candy Cane Prints Restrained",
  "alt": "Red argyle candy cane gift with glitter ribbon and Santa tag"
 },
 "wrap-07": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4603101115861227776/",
  "label": "Use Black Paper to Make Gold Look Rich",
  "alt": "Black gift wrap with gold trees and a white satin bow"
 },
 "wrap-08": {
  "w": 2025,
  "h": 2835,
  "pin": "https://www.pinterest.com/pin/4598738255552976960/",
  "label": "Treat Blue Toile Like Fine China",
  "alt": "Blue toile wrapping paper with a navy ribbon and two ornaments"
 },
 "wrap-09": {
  "w": 1440,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/57983913949290390/",
  "label": "Repeat One Toile Across a Whole Pile",
  "alt": "Stack of gifts in black and cream toile with blue ribbon"
 },
 "wrap-10": {
  "w": 1600,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/4597049423572675200/",
  "label": "Pair Snowflake Paper with Twine and Plain Tags",
  "alt": "Blue wrapping paper with white snowflakes and twine tags"
 },
 "wrap-11": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/671106782014603135/",
  "label": "Choose Wired Ribbon for Metallic Wraps",
  "alt": "Blue patterned gifts with a silver glitter ribbon"
 },
 "wrap-12": {
  "w": 766,
  "h": 716,
  "pin": "https://www.pinterest.com/pin/4609363943559728704/",
  "label": "Keep a Scenic Paper's Decoration Light",
  "alt": "Blue ski-scene gifts with a dusty blue velvet bow"
 },
 "wrap-13": {
  "w": 735,
  "h": 685,
  "pin": "https://www.pinterest.com/pin/4603523324736457984/",
  "label": "Match Print Scale to Box Size",
  "alt": "Light blue paper with a Christmas village pattern and white ribbon"
 },
 "wrap-14": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4607886222773260864/",
  "label": "Tame Folk Prints with Cream Velvet",
  "alt": "Red and navy folk reindeer gifts with cream ribbon and greenery"
 },
 "wrap-15": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4610771343541917760/",
  "label": "Add Texture with Jute Twine",
  "alt": "Navy Scandinavian folk paper tied with jute twine"
 },
 "wrap-16": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4596556864126627328/",
  "label": "Finish Character Paper with White Satin",
  "alt": "Nutcracker wrapping paper with a white satin bow"
 },
 "wrap-17": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/58265388935856824/",
  "label": "Pair Kraft Paper with One Rich Ribbon",
  "alt": "Kraft gift with a burgundy velvet bow and greenery"
 },
 "wrap-18": {
  "w": 4659,
  "h": 6212,
  "pin": "https://www.pinterest.com/pin/4610771359688519744/",
  "label": "Layer Ribbons on Neutral Paper",
  "alt": "Cream gift with brown satin and gold ribbons"
 },
 "wrap-19": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4605986239632386624/",
  "label": "Replace the Bow with Dried Wheat",
  "alt": "Reindeer-print kraft gift tied with twine and dried wheat"
 },
 "wrap-20": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/417286721740266572/",
  "label": "Stamp Your Own Kraft Paper",
  "alt": "Kraft gifts stamped in white with cardboard-tube shapes"
 },
 "wrap-21": {
  "w": 400,
  "h": 700,
  "pin": "https://www.pinterest.com/pin/4599160459867803264/",
  "label": "Tape Burlap from the Inside",
  "alt": "Burlap gifts tied with orange ribbon and pine sprigs"
 },
 "wrap-22": {
  "w": 736,
  "h": 1311,
  "pin": "https://www.pinterest.com/pin/109845678408781295/",
  "label": "Tag Gifts with Dried Orange and Cinnamon",
  "alt": "Kraft gift with dried orange slice, cinnamon sticks and pine"
 },
 "wrap-23": {
  "w": 1320,
  "h": 1651,
  "pin": "https://www.pinterest.com/pin/370350769380537384/",
  "label": "Try Pink and Burgundy for a Softer Palette",
  "alt": "Pink striped and floral gifts with burgundy velvet bows and tags"
 },
 "wrap-24": {
  "w": 1320,
  "h": 1643,
  "pin": "https://www.pinterest.com/pin/624030092161871942/",
  "label": "Mix Patterns by Changing Scale",
  "alt": "Stack of pink striped, floral and script gifts with burgundy bows"
 },
 "hero": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/4592686559200405376/",
  "label": "Set Up a Wrapping Station Before You Start",
  "alt": "Wrapping table with holly paper, ribbon spools and scissors"
 }
};

const PRODUCTS = {
 "wrap-05": [],
 "wrap-01": [],
 "wrap-02": [],
 "wrap-03": [],
 "wrap-04": [],
 "wrap-06": [],
 "wrap-07": [],
 "wrap-08": [],
 "wrap-09": [],
 "wrap-10": [],
 "wrap-11": [],
 "wrap-12": [],
 "wrap-13": [],
 "wrap-14": [],
 "wrap-15": [],
 "wrap-16": [],
 "wrap-17": [],
 "wrap-18": [],
 "wrap-19": [],
 "wrap-20": [],
 "wrap-21": [],
 "wrap-22": [],
 "wrap-23": [],
 "wrap-24": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Set Up a Wrapping Station Before You Start",
  "paras": [
   "Wrapping goes twice as fast when every tool is within reach.",
   "Scissors, ribbon spools and holly paper sit together on this table, so nothing interrupts the work.",
   "Put double-sided tape, tags and a ruler on a tray first.",
   "Wrap in batches, all big boxes in one paper and then the small ones in the next. Each change of paper costs you time."
  ],
  "key": "wrap-05"
 },
 {
  "n": 2,
  "title": "Pair Candy Stripes with a Thin Gold Ribbon",
  "paras": [
   "<p><strong>Stripes expose every crooked fold, so use them on boxes with clean edges.</strong> A red and white striped gift here wears a slim gold ribbon that adds shine without fighting the pattern.</p>",
   "Run the stripes in the same direction on every side and match them with a ruler at the seam.",
   "Keep the ribbon narrow and metallic. A wide one would compete."
  ],
  "key": "wrap-01"
 },
 {
  "n": 3,
  "title": "Let Foil Tree Paper Stand Alone",
  "paras": [
   "Foil-stamped paper is already dressed up, so skip the oversized bow.",
   "Red paper stamped with gold trees takes a plain crossing of ribbon here.",
   "<ul><li>Foil cracks if you crease it hard, so fold gently.</li><li>Close the seam with double-sided tape for a flat finish.</li></ul>"
  ],
  "key": "wrap-02"
 },
 {
  "n": 4,
  "title": "Match Tartan Edges to the Box",
  "paras": [
   "Plaid hides small mistakes, but only if its lines follow the box.",
   "This green tartan gift is topped with a satin bow in the same green.",
   "Cut along a line of the pattern for a straight fold. A cream ribbon would look lighter and more modern than green."
  ],
  "key": "wrap-03"
 },
 {
  "n": 5,
  "title": "Calm a Holly Print with Dark Velvet",
  "paras": [
   "Busy patterns need a quiet ribbon.",
   "A holly-print gift here is tied with dark green velvet about an inch and a half wide.",
   "<p><strong>Quick tip:</strong> Cut the ends in a V so they hang evenly and resist fraying.</p>",
   "The velvet ties it together without adding another color."
  ],
  "key": "wrap-04"
 },
 {
  "n": 6,
  "title": "Keep Retro Candy Cane Prints Restrained",
  "paras": [
   "Bold retro paper needs only one finishing touch. This red argyle candy cane wrap carries a glitter ribbon and one Santa tag.",
   "Mix it with plain red and green gifts in the same pile.",
   "That way the stack does not fight for attention."
  ],
  "key": "wrap-06"
 },
 {
  "n": 7,
  "title": "Use Black Paper to Make Gold Look Rich",
  "paras": [
   "Dark paper gives metallic motifs a glow.",
   "Black wrap with gold trees is finished here with a wide white satin bow for contrast. Black shows tape and fingerprints, so use double-sided tape.",
   "Wrap with clean, dry hands for a flawless surface."
  ],
  "key": "wrap-07"
 },
 {
  "n": 8,
  "title": "Treat Blue Toile Like Fine China",
  "paras": [
   "A single-color toile feels refined, especially with a matching ribbon.",
   "This blue toile gift is tied with navy ribbon and carries two ornaments.",
   "<ul><li>Skip the paper tag and tie one ornament into the bow.</li><li>Attach it with a loop of ribbon, not glue, so it can hang on a tree later.</li></ul>"
  ],
  "key": "wrap-08"
 },
 {
  "n": 9,
  "title": "Repeat One Toile Across a Whole Pile",
  "paras": [
   "<p><strong>A single pattern on varied box sizes looks deliberate.</strong> A stack of black and cream toile gifts here is united by blue ribbon.</p>",
   "<ul><li>Keep the bows a similar size so the pile balances.</li><li>Add a small tag to each so recipients can find their own.</li></ul>"
  ],
  "key": "wrap-09"
 },
 {
  "n": 10,
  "title": "Pair Snowflake Paper with Twine and Plain Tags",
  "paras": [
   "White on blue is one of the easiest pairings to coordinate. This blue paper with white snowflakes is tied with twine and finished with tags.",
   "Cut tags from cardstock with a punch. Write names with a white gel pen so they stay readable."
  ],
  "key": "wrap-10"
 },
 {
  "n": 11,
  "title": "Choose Wired Ribbon for Metallic Wraps",
  "paras": [
   "Metallic paper catches the light, and every fingerprint too.",
   "Blue patterned gifts are finished with a silver glitter ribbon here.",
   "Handle the sheets by the edges and pick a wired ribbon so the bow holds its shape.",
   "Tape the bow to the box underneath, since glitter ribbon slides."
  ],
  "key": "wrap-11"
 },
 {
  "n": 12,
  "title": "Keep a Scenic Paper's Decoration Light",
  "paras": [
   "<p><strong>A paper that tells a story needs little extra.</strong> These blue ski-scene gifts are tied with dusty blue velvet bows.</p>",
   "Add a sprig of greenery and one small jingle bell.",
   "Press the bow flat if you plan to stack the gifts."
  ],
  "key": "wrap-12"
 },
 {
  "n": 13,
  "title": "Match Print Scale to Box Size",
  "paras": [
   "Small patterns suit small boxes, and big prints belong on large ones.",
   "A light blue village paper with a white ribbon is perfect for children's gifts here.",
   "<ul><li>Plain white ribbon keeps the busy pattern as the star.</li><li>The print reads better when it is not cropped across a tiny box.</li></ul>"
  ],
  "key": "wrap-13"
 },
 {
  "n": 14,
  "title": "Tame Folk Prints with Cream Velvet",
  "paras": [
   "The secret to a busy folk pattern is a neutral ribbon.",
   "Red and navy reindeer gifts are tied here with cream velvet and a sprig of greenery.",
   "The ribbon lets the pattern stay clear. Use fresh greenery only when gifts go under the tree within a day or two, because needles drop as they dry."
  ],
  "key": "wrap-14"
 },
 {
  "n": 15,
  "title": "Add Texture with Jute Twine",
  "paras": [
   "Twine adds texture without adding color.",
   "Navy Scandinavian folk paper is tied here with jute and a small bow.",
   "<p><strong>Quick tip:</strong> Wrap the twine twice around the box before tying.</p>",
   "A drop of glue under the knot holds it on glossy paper."
  ],
  "key": "wrap-15"
 },
 {
  "n": 16,
  "title": "Finish Character Paper with White Satin",
  "paras": [
   "Character prints are fun for kids and hostess gifts. Nutcracker wrap gets a white satin bow in this picture.",
   "The bow polishes the look without competing with the figures.",
   "Satin slides, so tape the ribbon under the knot first."
  ],
  "key": "wrap-16"
 },
 {
  "n": 17,
  "title": "Pair Kraft Paper with One Rich Ribbon",
  "paras": [
   "Kraft plus a single velvet ribbon is the classic budget wrap.",
   "This kraft gift wears a burgundy velvet bow and a bit of greenery. Use ribbon about an inch and a half wide and tie a double bow.",
   "To measure, wrap the ribbon around the box both ways and add 12 inches for the bow."
  ],
  "key": "wrap-17"
 },
 {
  "n": 18,
  "title": "Layer Ribbons on Neutral Paper",
  "paras": [
   "Neutral on neutral looks luxe when ribbons are layered.",
   "A cream gift here carries a wide brown satin ribbon under a narrow gold one.",
   "<ul><li>Keep both ribbons in the same warm tone.</li><li>Trim the ends at an angle for a clean finish.</li></ul>"
  ],
  "key": "wrap-18"
 },
 {
  "n": 19,
  "title": "Replace the Bow with Dried Wheat",
  "paras": [
   "<p><strong>Natural touches can stand in for ribbon.</strong> A reindeer-print kraft gift is tied with twine and a small bunch of dried wheat.</p>",
   "<ul><li>Tuck the stems under the twine and knot over them.</li><li>Dried stems shed, so wrap gifts close to the day you give them.</li></ul>"
  ],
  "key": "wrap-19"
 },
 {
  "n": 20,
  "title": "Stamp Your Own Kraft Paper",
  "paras": [
   "You can make wrapping paper in about ten minutes. These kraft gifts are stamped in white with shapes made from cardboard tubes.",
   "Pinch the end of a tube into a heart or petal, dip it in white acrylic paint and press. Let the sheets dry for 20 minutes before wrapping, then add a sprig and a kraft tag."
  ],
  "key": "wrap-20"
 },
 {
  "n": 21,
  "title": "Tape Burlap from the Inside",
  "paras": [
   "Burlap sheds and resists creasing, so it needs help.",
   "Burlap gifts here are tied with orange ribbon and pine sprigs.",
   "Tape the corners from the inside and hold the edges with fabric glue.",
   "Choose wired ribbon so the bows stay full."
  ],
  "key": "wrap-21"
 },
 {
  "n": 22,
  "title": "Tag Gifts with Dried Orange and Cinnamon",
  "paras": [
   "<p><strong>A dried orange slice makes a tag that smells good.</strong> This kraft gift carries an orange slice, cinnamon sticks and a sprig of pine.</p>",
   "Slice oranges a quarter inch thick and bake at 200°F for three to four hours, then cool completely.",
   "The slices keep all season and make the gift smell like the holidays."
  ],
  "key": "wrap-22"
 },
 {
  "n": 23,
  "title": "Try Pink and Burgundy for a Softer Palette",
  "paras": [
   "Pink and burgundy is a softer alternative to red and green.",
   "Pink striped and floral gifts here have burgundy velvet bows and matching tags.",
   "<ul><li>Choose one striped paper and one velvet ribbon for each box.</li><li>Seal cut velvet ends with a dab of fray-stop liquid so the edges stay neat.</li></ul>"
  ],
  "key": "wrap-23"
 },
 {
  "n": 24,
  "title": "Mix Patterns by Changing Scale",
  "paras": [
   "Patterns mix well when the color family stays fixed and only the scale changes.",
   "This stack pairs pink stripes, a small floral and a script print under burgundy bows.",
   "Use the same ribbon on every box so the mix reads as a set. Keep the ribbon color the only constant across the pile."
  ],
  "key": "wrap-24"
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
<p>Good wrapping is mostly about restraint: one paper, one ribbon and clean folds.</p>
<p>The paper sets the mood, and the ribbon finishes the story. Busy paper wants a quiet ribbon, and plain paper can take something rich.</p>
<p>Here are 24 combinations, from classic red and green to blue toile, kraft and pink, with the small details that make them look professional.</p>
${photo("hero")}

<h2>Five Rules for Gifts That Look Professionally Wrapped</h2>
<p><strong>Pair busy with calm.</strong> A bold print gets a plain ribbon, and plain paper can take velvet or layers.</p>
<p><strong>Match patterns to the box.</strong> Line up stripes and plaid with the edges before you cut.</p>
<p><strong>Use double-sided tape.</strong> It hides seams and works on delicate or dark papers.</p>
<p><strong>Choose one color story.</strong> A pile in one palette looks planned even with mixed prints.</p>
<p><strong>Wrap in batches.</strong> Finish every box in one paper before switching to the next.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Wrapping Mistakes (and Fixes)</h2>
<p><strong>Adding too much to a busy paper.</strong> One ribbon and one tag is enough.</p>
<p><strong>Creasing foil or metallic paper.</strong> Fold gently and tape from the inside.</p>
<p><strong>Using loose bows on slippery gifts.</strong> Tape the ribbon underneath before tying.</p>
<p><strong>Wrapping with fresh greenery too early.</strong> Needles drop, so add it close to gifting.</p>
<p>Pick one color story, set up your table and wrap everything in a single sitting. A pile of gifts that matches will look finished before you add anything else.</p>
`;

module.exports = { body };
