// Body content for "30 Spring Porch Swing Decor Ideas for a Cozy, Colorful Porch". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "spring-porch-swing-decor-ideas";

const PHOTOS = {
 "pswing-01": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4596697604898609216/",
  "label": "Train a Flowering Vine over the Swing",
  "alt": "A mint green porch swing with floral pillows hangs under a white pergola covered in flowering vines, with a lush cottage garden and a watering can below."
 },
 "hero": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4596697604898609216/",
  "label": "Train a Flowering Vine over the Swing",
  "alt": "A mint green porch swing with floral pillows hangs under a white pergola covered in flowering vines, with a lush cottage garden and a watering can below."
 },
 "pswing-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/998954761119489251/",
  "label": "Add a Tray for Tea and Books",
  "alt": "A white swing bench hangs from a white arch covered in pink climbing roses, styled with pink and gray gingham pillows and a small tea tray."
 },
 "pswing-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/327073991711995713/",
  "label": "Echo the Roses in Your Textiles",
  "alt": "A wood tone swing bench with pink and cream pillows and a pink throw sits along a porch lined with climbing pink roses."
 },
 "pswing-04": {
  "w": 1280,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/3237030978034699/",
  "label": "Match the Cushion to What's Blooming",
  "alt": "A white painted swing bench with a pink and white floral cushion sits beneath a window framed by climbing pink roses."
 },
 "pswing-05": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/34762228370330904/",
  "label": "Give the Arch Strong Footing",
  "alt": "A wood swing bench with cream floral pillows hangs from a rustic wood arch covered in climbing roses, with potted tulips at the base."
 },
 "pswing-06": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4606689932921991744/",
  "label": "Mix Pastel Solids",
  "alt": "A white porch swing with solid sage, blue, pink, and lavender pillows sits on a wood deck surrounded by pots of purple, yellow, and white pansies."
 },
 "pswing-07": {
  "w": 736,
  "h": 724,
  "pin": "https://www.pinterest.com/pin/31806741113593636/",
  "label": "Pick a Cushion That Echoes the Vine",
  "alt": "A white swing bench with lavender gingham pillows hangs beneath clusters of purple wisteria blooms against a white house wall."
 },
 "pswing-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1106337464741710096/",
  "label": "Limit Patterns to Two",
  "alt": "A white swing bench with blue and white gingham and floral pillows and a cream throw sits beside a basket of white hydrangeas."
 },
 "pswing-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/88312842690967111/",
  "label": "Use One Pillow and a Heavy Throw",
  "alt": "A mint green swing bench holds a single white textured pillow and a white knit throw, beneath a trailing vine."
 },
 "pswing-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/240731542577619735/",
  "label": "Plan Around a Rug That Fades",
  "alt": "A wicker swing bench with pink pillows and a pink throw sits over a pink outdoor rug with lantern candles nearby."
 },
 "pswing-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/23643966789782160/",
  "label": "Give an Egg Chair Its Own Swivel Hook",
  "alt": "A sage green rounded hanging egg chair with a matching cushion hangs beneath baskets of ferns."
 },
 "pswing-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/290693350972266419/",
  "label": "Make a Curved Seat a Nest",
  "alt": "A pink wicker hanging egg chair with pink pillows hangs surrounded by flowering pink cherry blossom branches."
 },
 "pswing-13": {
  "w": 575,
  "h": 840,
  "pin": "https://www.pinterest.com/pin/396246467237494970/",
  "label": "Check Wicker Every Spring",
  "alt": "A wicker hanging egg chair with a lavender and pink cushion hangs on a porch with green shutters and potted tulips nearby."
 },
 "pswing-14": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/156851999518497749/",
  "label": "Test a Tree Limb Before Hanging a Pod",
  "alt": "A macrame wrapped rattan pod swing with southwestern patterned pillows hangs from a tree branch overlooking a sunset landscape."
 },
 "pswing-15": {
  "w": 736,
  "h": 805,
  "pin": "https://www.pinterest.com/pin/953426183638495840/",
  "label": "Keep String Lights Away from Leaves",
  "alt": "A white swing hangs inside a small gazebo covered in pink roses and string lights, with lanterns lining a stone path at dusk."
 },
 "pswing-16": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/631770654016967706/",
  "label": "Let the View Do the Work",
  "alt": "A white daybed style porch swing with white cushions sits at the end of a long covered porch, lit by golden hour sunset light."
 },
 "pswing-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/88312842690967111/",
  "label": "Don't Trust a Decorative Post",
  "alt": "A white swing with a lavender cushion and floral pillows hangs from a carved white porch post, lit by string lights and lanterns at dusk."
 },
 "pswing-18": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/240731542577619730/",
  "label": "Plant Dwarf Lemons on Each Side",
  "alt": "A dark wood porch swing with yellow pillows stands between potted lemon trees, with a lemon wreath and a pitcher of lemonade nearby."
 },
 "pswing-19": {
  "w": 864,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/622200504822429776/",
  "label": "Repot Citrus a Little at a Time",
  "alt": "A white fringed macrame style porch swing with yellow pillows sits between two potted lemon trees and a basket of fresh lemons at sunset."
 },
 "pswing-20": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/895231232206751211/",
  "label": "Layer the Swing Like a Bed",
  "alt": "A white hanging daybed swing with sage, mauve, and cream pillows and a draped white throw sits surrounded by lush green vines."
 },
 "pswing-21": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/322851867060698617/",
  "label": "Let a Patchwork Quilt Forgive Mistakes",
  "alt": "A swing bed with a colorful patchwork quilt and bold mismatched pillows hangs under a lush, jungle like porch ceiling."
 },
 "pswing-22": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/665899494950286678/",
  "label": "Use One Wall Sign",
  "alt": "A wood and rattan swing bench with olive pillows and a blanket hangs near a wall sign and trailing vines."
 },
 "pswing-23": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/19914423347752339/",
  "label": "Add Crochet for Texture",
  "alt": "A wood swing bench with cream and pink floral pillows and a cream crochet throw sits in dappled sunlight beside a potted hydrangea."
 },
 "pswing-24": {
  "w": 1152,
  "h": 1728,
  "pin": "https://www.pinterest.com/pin/220465344254841634/",
  "label": "Line Hanging Baskets to Hold Moisture",
  "alt": "A white porch swing with a pale blue pillow holds a cat, with potted pink roses and hanging flower baskets nearby."
 },
 "pswing-25": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/790029959676373550/",
  "label": "Add a Beam Under a Vine Ceiling",
  "alt": "A white swing bench sits beneath a porch ceiling densely covered in trailing ivy vines, with a jute rug below."
 },
 "pswing-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4606689907274566720/",
  "label": "Let Clashing Colors Match the Garden",
  "alt": "A white picket style swing bench with bold coral, teal, and floral pillows hangs beneath baskets of ferns, over a striped rug."
 },
 "pswing-27": {
  "w": 828,
  "h": 1410,
  "pin": "https://www.pinterest.com/pin/410249847330311233/",
  "label": "Repeat One Flower Color Across Baskets",
  "alt": "A white swing bench with blue floral pillows and a blue knit throw sits near hanging baskets of blue and white hydrangeas."
 },
 "pswing-28": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/875739090066402375/",
  "label": "Use Sheer Curtains Around a Swing",
  "alt": "A white daybed swing draped in sheer white curtains holds blue and white pillows, with rattan side tables nearby."
 },
 "pswing-29": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/281543725226735/",
  "label": "Save Novelty Pillows for One Holiday",
  "alt": "A wood bench swing holds a pastel plaid blanket, pink and blue bunny shaped pillows, and a floral garland draped on the chains."
 },
 "pswing-30": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/383298618308602034/",
  "label": "Limit Seasonal Touches to Two or Three",
  "alt": "A wood bench swing with pastel pillows and a white throw hangs beneath climbing roses and a floral garland, with a small rabbit figurine nearby."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Train a Flowering Vine over the Swing",
  "paras": [
   "<p>A climbing vine frames the seat and gives shade by midsummer.</p>",
   "<p>Floral pillows sit on a mint swing under a white pergola covered in blooms here.</p>",
   "<p>Train the canes while they're flexible, using soft ties instead of wire.</p>"
  ],
  "key": "pswing-01"
 },
 {
  "n": 2,
  "title": "Add a Tray for Tea and Books",
  "paras": [
   "<p><strong>A swing without a flat surface rarely gets used.</strong></p>",
   "<p>Pink and gray pillows share a white swing under a rose arch, with a tray beside it.</p>",
   "<p>Choose a tray with a lip so cups stay put as the swing moves.</p>"
  ],
  "key": "pswing-02"
 },
 {
  "n": 3,
  "title": "Echo the Roses in Your Textiles",
  "paras": [
   "<p>One color repeated in two places finishes a porch.</p>",
   "<p>Pink and cream pillows and a pink throw sit on a wood swing beside climbing roses here.</p>",
   "<p>Choose a throw a shade lighter than the roses.</p>"
  ],
  "key": "pswing-03"
 },
 {
  "n": 4,
  "title": "Match the Cushion to What's Blooming",
  "paras": [
   "<p>Choose the cushion after you see the blooms, not before.</p>",
   "<p>A pink and white floral cushion sits on a white swing beneath a rose-framed window here. With that match, you need little else.</p>"
  ],
  "key": "pswing-04"
 },
 {
  "n": 5,
  "title": "Give the Arch Strong Footing",
  "paras": [
   "<p>A rose arch looks like a years-long project, but a fast climber can cover it in two seasons.</p>",
   "<p>A wood swing with cream floral pillows hangs from a rustic arch of roses here. Feed it in spring and water it through summer, and anchor the arch well.</p>"
  ],
  "key": "pswing-05"
 },
 {
  "n": 6,
  "title": "Mix Pastel Solids",
  "paras": [
   "<p><strong>Solid colors let you mix four or five shades without clashing.</strong></p>",
   "<p>Sage, blue, blush and lavender pillows sit on a white swing here.</p>",
   "<p>Because none have patterns, they read as a set.</p>"
  ],
  "key": "pswing-06"
 },
 {
  "n": 7,
  "title": "Pick a Cushion That Echoes the Vine",
  "paras": [
   "<p>A single bloom color overhead pulls the area together.</p>",
   "<p>Lavender gingham pillows hang beneath wisteria clusters on a white swing here.</p>",
   "<p>Match the cushion to the wisteria instead of picking a color first.</p>"
  ],
  "key": "pswing-07"
 },
 {
  "n": 8,
  "title": "Limit Patterns to Two",
  "paras": [
   "<p>Calm porches mix only a few prints.</p>",
   "<p>Blue and white gingham and one floral pillow sit with a cream throw here.</p>",
   "<p>Gingham reads clearly from across the yard, while small details disappear.</p>"
  ],
  "key": "pswing-08"
 },
 {
  "n": 9,
  "title": "Use One Pillow and a Heavy Throw",
  "paras": [
   "<p>Fewer pillows leave room to sit down.</p>",
   "<p>One white textured pillow and a knit throw rest on a mint swing beneath trailing vines here.</p>",
   "<p>A mint or sage frame photographs well against green.</p>"
  ],
  "key": "pswing-09"
 },
 {
  "n": 10,
  "title": "Plan Around a Rug That Fades",
  "paras": [
   "<p>A rug under the swing fades first. Pink pillows, a throw and lanterns sit over a pink rug on this wicker swing.</p>",
   "<p><strong>Quick tip:</strong> Buy the thickest outdoor rug you can and turn it 180 degrees each season.</p>"
  ],
  "key": "pswing-10"
 },
 {
  "n": 11,
  "title": "Give an Egg Chair Its Own Swivel Hook",
  "paras": [
   "<p>A hanging egg chair loads its hook differently from a flat bench.</p>",
   "<p>A sage egg chair with a matching cushion hangs under fern baskets here.</p>",
   "<p>Use a swivel-rated hook sunk into a joist and load-test it.</p>"
  ],
  "key": "pswing-11"
 },
 {
  "n": 12,
  "title": "Make a Curved Seat a Nest",
  "paras": [
   "<p><strong>A curve invites you to curl up.</strong></p>",
   "<p>A pink wicker egg chair with pink pillows hangs among cherry blossoms here.</p>",
   "<p>Pile in one more pillow than a flat swing would need.</p>"
  ],
  "key": "pswing-12"
 },
 {
  "n": 13,
  "title": "Check Wicker Every Spring",
  "paras": [
   "<p>Sun makes natural wicker brittle faster than painted wood.</p>",
   "<p>A wicker egg chair with a lavender and pink cushion hangs on a porch with green shutters here.</p>",
   "<p>Run a hand along the weave before the first sit of the season.</p>"
  ],
  "key": "pswing-13"
 },
 {
  "n": 14,
  "title": "Test a Tree Limb Before Hanging a Pod",
  "paras": [
   "<p>A limb that holds a bird feeder may not hold a swinging adult.</p>",
   "<p>A macramé-wrapped rattan pod swing with patterned pillows hangs from a branch here. Have an arborist confirm the limb can take moving weight.</p>"
  ],
  "key": "pswing-14"
 },
 {
  "n": 15,
  "title": "Keep String Lights Away from Leaves",
  "paras": [
   "<p>Lights look romantic in a rose gazebo but trapped heat is a fire risk.</p>",
   "<p>A white swing hangs in a gazebo covered in roses and string lights, with lanterns lining the floor here. Keep bulbs and wiring a foot from dense foliage.</p>"
  ],
  "key": "pswing-15"
 },
 {
  "n": 16,
  "title": "Let the View Do the Work",
  "paras": [
   "<p><strong>A long porch doesn't need much when the light is good.</strong></p>",
   "<p>A white daybed swing with white cushions sits at the end of a covered porch here.</p>",
   "<p>Choose simple cushions and let the sunset be the feature.</p>"
  ],
  "key": "pswing-16"
 },
 {
  "n": 17,
  "title": "Don't Trust a Decorative Post",
  "paras": [
   "<p>A carved post can look sturdy and not be structural.</p>",
   "<p>A white swing with a lavender cushion hangs from a carved white post here.</p>",
   "<p>Tie the chain into the porch's main beam, not the trim.</p>"
  ],
  "key": "pswing-17"
 },
 {
  "n": 18,
  "title": "Plant Dwarf Lemons on Each Side",
  "paras": [
   "<p>Citrus trees in pots bring a theme to life quickly.</p>",
   "<p>A dark wood swing with yellow pillows stands between potted lemon trees and a lemon wreath here.</p>",
   "<p>Dwarf varieties fruit in containers within two or three years.</p>"
  ],
  "key": "pswing-18"
 },
 {
  "n": 19,
  "title": "Repot Citrus a Little at a Time",
  "paras": [
   "<p>Young citrus trees put on root growth faster than top growth.</p>",
   "<p>A white macramé-style swing with yellow pillows sits between two lemon trees here.</p>",
   "<p>Repot every year into a pot just two inches wider.</p>"
  ],
  "key": "pswing-19"
 },
 {
  "n": 20,
  "title": "Layer the Swing Like a Bed",
  "paras": [
   "<p>Think base cushion, pillows and a loose throw. Sage, mauve and cream pillows and a draped throw sit on a white daybed swing here.</p>",
   "<p><strong>Quick tip:</strong> Pick tones in the same family so they sit together easily.</p>"
  ],
  "key": "pswing-20"
 },
 {
  "n": 21,
  "title": "Let a Patchwork Quilt Forgive Mistakes",
  "paras": [
   "<p>A quilt hides stains and mismatched colors better than a solid fabric.</p>",
   "<p>A colorful patchwork quilt and bold pillows cover a swing bed under hanging greenery here.</p>",
   "<p>Skip the coordinated set and choose a few bold pillows.</p>"
  ],
  "key": "pswing-21"
 },
 {
  "n": 22,
  "title": "Use One Wall Sign",
  "paras": [
   "<p><strong>A sign is a statement; too many become clutter.</strong></p>",
   "<p>A wood and rattan swing with olive pillows hangs near a single wall sign and trailing vines here.</p>",
   "<p>Use one small sign and let the plants do the rest.</p>"
  ],
  "key": "pswing-22"
 },
 {
  "n": 23,
  "title": "Add Crochet for Texture",
  "paras": [
   "<p>An open-weave throw adds warmth without adding pattern.</p>",
   "<p>A cream crochet throw sits with cream and pink floral pillows on a wood swing here.</p>",
   "<p>Pair it with pillows in one floral print.</p>"
  ],
  "key": "pswing-23"
 },
 {
  "n": 24,
  "title": "Line Hanging Baskets to Hold Moisture",
  "paras": [
   "<p>Porch wind dries baskets out fast.</p>",
   "<p>A white swing with a pale blue pillow and a cat sits beside pink roses and hanging flowers here. Use a liner that holds water longer than plain coir and check the soil daily.</p>"
  ],
  "key": "pswing-24"
 },
 {
  "n": 25,
  "title": "Add a Beam Under a Vine Ceiling",
  "paras": [
   "<p>Trailing ivy overhead is dramatic and cheap, if you give it time.</p>",
   "<p>A white swing sits beneath a ceiling covered in ivy here, over a jute rug. Train ivy along wire flat against the ceiling and check that the beam is solid.</p>"
  ],
  "key": "pswing-25"
 },
 {
  "n": 26,
  "title": "Let Clashing Colors Match the Garden",
  "paras": [
   "<p><strong>A garden in bloom has every color in it.</strong></p>",
   "<p>Coral, teal and floral pillows brighten a white swing beneath hanging baskets here.</p>",
   "<p>A bold mix can look more natural than a careful neutral palette.</p>"
  ],
  "key": "pswing-26"
 },
 {
  "n": 27,
  "title": "Repeat One Flower Color Across Baskets",
  "paras": [
   "<p>One color family makes a porch look planned.</p>",
   "<p>Blue floral pillows and a blue throw sit on a white swing near hydrangea baskets here.</p>",
   "<p>Repeat the hue in two or three baskets.</p>"
  ],
  "key": "pswing-27"
 },
 {
  "n": 28,
  "title": "Use Sheer Curtains Around a Swing",
  "paras": [
   "<p>Curtains turn open porch space into a private room.</p>",
   "<p>A white daybed swing is draped in sheer curtains, with blue and white pillows and rattan tables here.</p>",
   "<p>Treat curtains as decor, not safety fabric, and keep any light nearby battery-powered.</p>"
  ],
  "key": "pswing-28"
 },
 {
  "n": 29,
  "title": "Save Novelty Pillows for One Holiday",
  "paras": [
   "<p>A theme this specific stops looking fresh within a couple of weeks.</p>",
   "<p>Pink and blue bunny pillows and a pastel plaid blanket sit on a wood swing here.</p>",
   "<p>Swap them out right after the holiday.</p>"
  ],
  "key": "pswing-29"
 },
 {
  "n": 30,
  "title": "Limit Seasonal Touches to Two or Three",
  "paras": [
   "<p>A few touches make a plain swing feel like an occasion. Pastel pillows, a white throw and a floral garland decorate a wood swing beneath roses here.</p>",
   "<p><strong>Quick tip:</strong> Add a garland and one figurine, then stop.</p>"
  ],
  "key": "pswing-30"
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
<p>A spring porch swing is a place to sit, so it should feel soft and look good from the yard.</p>
<p>Pick a color story, add one or two textures and check the hardware before you fill it with cushions.</p>
<p>Here are 30 ideas, from rose arches to egg chairs, with safety notes next to the styling.</p>
${photo("hero")}

<h2>Five Rules for a Porch Swing That's Safe and Inviting</h2>
<p><strong>Check the hardware first.</strong> Hooks, chains and beams carry the load, not the decor.</p>
<p><strong>Repeat one color.</strong> Echo a bloom, a vine or a rug in your pillows.</p>
<p><strong>Leave room to sit.</strong> One or two pillows plus a throw beats a crowded seat.</p>
<p><strong>Use outdoor fabrics.</strong> Sun and damp fade everything else quickly.</p>
<p><strong>Keep flames away.</strong> Use battery lights near curtains, vines and cushions.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Porch Swing Mistakes (and Fixes)</h2>
<p><strong>Trusting a decorative post.</strong> Anchor to a structural beam, not turned trim.</p>
<p><strong>Stacking too many pillows.</strong> Cut to two or three and add a throw.</p>
<p><strong>Mixing too many patterns.</strong> Limit it to two and keep the rest solid.</p>
<p><strong>Ignoring weather.</strong> Bring cushions in during storms or choose water-resistant ones.</p>
<p>A swing earns its place by being comfortable and safe. Check the hook, pick one color and add two or three touches, and you'll use it all spring.</p>
`;

module.exports = { body };
