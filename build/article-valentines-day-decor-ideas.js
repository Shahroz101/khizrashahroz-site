// Body content for "17 Valentine's Day Decor Ideas That Feel Romantic, Not Cheesy". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-decor-ideas";

const PHOTOS = {
 "vday-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4608660295981693248/",
  "label": "Give the Entry One Strong Gesture",
  "alt": "A console table with a round mirror, a basket of pink roses, and a heart tag garland."
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4608660295981693248/",
  "label": "Give the Entry One Strong Gesture",
  "alt": "A console table with a round mirror, a basket of pink roses, and a heart tag garland."
 },
 "vday-02": {
  "w": 714,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/514677063702211941/",
  "label": "Tie Balloons to a Single Spot",
  "alt": "A bundle of pink heart-shaped balloons tied to an armchair in a living room."
 },
 "vday-03": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/721913015314256870/",
  "label": "Stagger Your Paper Heart Garland",
  "alt": "A paper heart garland hung in two staggered rows above a fur-covered reading chair."
 },
 "vday-04": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911495135196/",
  "label": "Let Candles and One Bloom Set the Table",
  "alt": "An outdoor dinner table set for two with tall taper candles, pink florals, and a heart-shaped napkin."
 },
 "vday-05": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1121396376007375645/",
  "label": "Put Pillar Candles in Hurricane Glass",
  "alt": "A dining table with candles in glass hurricanes, roses, and scattered petals on a marble tray."
 },
 "vday-06": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/20547742045435109/",
  "label": "Move the Date Outdoors",
  "alt": "An outdoor picnic table set low with floor cushions, heart plates, and scattered rose petals."
 },
 "vday-07": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4611615778508239808/",
  "label": "Build the Dessert Table in Three Heights",
  "alt": "A tiered Valentine's dessert table with pink and red cupcakes, cake pops, and heart sugar cookies."
 },
 "vday-08": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/17029304837297885/",
  "label": "Swap the Candy Bowl for a Cocoa Bar",
  "alt": "A hot cocoa bar table with a glass dispenser, striped straws, and jars of marshmallows."
 },
 "vday-09": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/982699581218232523/",
  "label": "Cluster Bedroom Candles on One Tray",
  "alt": "A bedroom with red roses in a vase and a cluster of lit candles on a wood chest beside the bed."
 },
 "vday-10": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911495135209/",
  "label": "Keep the Petal Floor Flameless",
  "alt": "Lit votive candles and loose rose petals scattered across a pink fabric surface."
 },
 "vday-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/483925922481372012/",
  "label": "Hang Notes on Bare Branches",
  "alt": "Bare branches in a vase hung with small paper heart tags on a dresser."
 },
 "vday-12": {
  "w": 784,
  "h": 1168,
  "pin": "https://www.pinterest.com/pin/870109590541579981/",
  "label": "Set Up a Little Card Station",
  "alt": "A mint and pink heart-decorated card box surrounded by handwritten Valentine's notes and envelopes."
 },
 "vday-13": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/99571841762332103/",
  "label": "Wrap Roses and Chocolates as One Bouquet",
  "alt": "A bouquet made of pink roses and wrapped chocolates tied with a gold ribbon."
 },
 "vday-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4599019771094940736/",
  "label": "Use a Clear Jar as the Wrapping",
  "alt": "A glass mason jar filled with mini candy bars and tied with a red heart ribbon and gift tag."
 },
 "vday-15": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4607252889558332736/",
  "label": "Give Each Chocolate Its Own Compartment",
  "alt": "A wooden compartment box filled with heart-shaped chocolates and candies with ribbon and confetti nearby."
 },
 "vday-16": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/801429696235226884/",
  "label": "Roll the Cash and Add Real Roses",
  "alt": "A bouquet made of rolled cash bills and pink roses wrapped like a flower bouquet."
 },
 "vday-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/993325261582933774/",
  "label": "Wrap the Whole Basket in Tulle",
  "alt": "A gift basket wrapped in sheer tulle with roses, a teddy bear, and a blank name tag."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Give the Entry One Strong Gesture",
  "paras": [
   "<p>One arrangement near the door tells guests the whole house is ready.</p>",
   "<p>A basket of pink roses sits under a round mirror here, with a small heart-tag garland tucked into the console.</p>",
   "<p>Skip the knickknacks and let the flowers be the only thing on the table.</p>"
  ],
  "key": "vday-01"
 },
 {
  "n": 2,
  "title": "Tie Balloons to a Single Spot",
  "paras": [
   "<p><strong>Balloons look best as one bouquet, not a ceiling scatter.</strong></p>",
   "<p>Pink heart balloons are tied to an armchair in this living room.</p>",
   "<p>Keep it to five or six and trim the ribbons so they don't trail across the floor.</p>"
  ],
  "key": "vday-02"
 },
 {
  "n": 3,
  "title": "Stagger Your Paper Heart Garland",
  "paras": [
   "<p>A straight row of hearts looks bought; two heights look handmade.</p>",
   "<p>A paper garland hangs in uneven strings above a fur-covered reading chair here.</p>",
   "<p>Cut hearts in two sizes and swap colors every third one.</p>",
   "<p>Hang them where no candle or heater sits close.</p>"
  ],
  "key": "vday-03"
 },
 {
  "n": 4,
  "title": "Let Candles and One Bloom Set the Table",
  "paras": [
   "<p>A Valentine's table needs far less than a party store sells.</p>",
   "<p>Tall tapers, pink flowers and a heart-shaped napkin dress this outdoor dinner for two. Cluster tapers at different heights down the middle, and keep paper runners away from the flames.</p>"
  ],
  "key": "vday-04"
 },
 {
  "n": 5,
  "title": "Put Pillar Candles in Hurricane Glass",
  "paras": [
   "<p>A glass chimney stops wax drips and keeps sleeves away from the flame.</p>",
   "<p>Candles in hurricanes sit with roses and scattered petals on a marble tray here. Group three heights on one tray so the whole thing reads as a single centerpiece.</p>"
  ],
  "key": "vday-05"
 },
 {
  "n": 6,
  "title": "Move the Date Outdoors",
  "paras": [
   "<p><strong>The setting does half the decorating for you.</strong></p>",
   "<p>A low picnic table here has floor cushions, heart plates and a scatter of rose petals.</p>",
   "<p>Tie one ribbon bow to each seat rather than hanging a full garland.</p>",
   "<p>Bring a blanket for cool evenings.</p>"
  ],
  "key": "vday-06"
 },
 {
  "n": 7,
  "title": "Build the Dessert Table in Three Heights",
  "paras": [
   "<p>Height turns a pile of sweets into a display.</p>",
   "<p>Pink and red cupcakes, cake pops and heart cookies are arranged on tiers and platters here.</p>",
   "<p>Use a stand at the back, a platter in the middle and small plates in front.</p>",
   "<p>Limit frosting to two colors so the variety still looks calm.</p>"
  ],
  "key": "vday-07"
 },
 {
  "n": 8,
  "title": "Swap the Candy Bowl for a Cocoa Bar",
  "paras": [
   "<p>A cocoa station gives guests something to do and something to photograph.</p>",
   "<p>A glass dispenser, striped straws and jars of marshmallows sit together on this table.</p>",
   "<p>Set mugs and toppings within reach so nobody has to ask where anything is.</p>"
  ],
  "key": "vday-08"
 },
 {
  "n": 9,
  "title": "Cluster Bedroom Candles on One Tray",
  "paras": [
   "<p>Single candles scattered around a bedroom look like leftovers.</p>",
   "<p>A group of lit candles sits on a wood chest beside red roses here.</p>",
   "<p>Keep real flames away from bedding and throws.</p>",
   "<p>Use battery versions on the nightstand.</p>"
  ],
  "key": "vday-09"
 },
 {
  "n": 10,
  "title": "Keep the Petal Floor Flameless",
  "paras": [
   "<p>The petals-and-candles floor is the prettiest scene and the easiest to get wrong. Votives and loose rose petals cover a pink fabric surface here.</p>",
   "<p><strong>Quick tip:</strong> Use flameless votives on anything soft and save real wax for a bare tabletop.</p>"
  ],
  "key": "vday-10"
 },
 {
  "n": 11,
  "title": "Hang Notes on Bare Branches",
  "paras": [
   "<p>Bare branches beat blooms in February because nothing competes with them.</p>",
   "<p>Small paper heart tags hang from branches in a vase on this dresser.</p>",
   "<p>Write a word or short note on each tag and vary the hanging heights.</p>"
  ],
  "key": "vday-11"
 },
 {
  "n": 12,
  "title": "Set Up a Little Card Station",
  "paras": [
   "<p><strong>A table that's already stocked invites people to write.</strong></p>",
   "<p>A heart-covered box surrounds a pile of handwritten notes and envelopes here.</p>",
   "<p>Glue pastel hearts onto the box rather than taping them, so they survive handling.</p>"
  ],
  "key": "vday-12"
 },
 {
  "n": 13,
  "title": "Wrap Roses and Chocolates as One Bouquet",
  "paras": [
   "<p>A gift that looks like an arrangement lands better than a sealed box.</p>",
   "<p>Pink roses and wrapped chocolates are tied together with a gold ribbon here.</p>",
   "<p>Choose foil-wrapped candy on picks, since they hold their shape better than loose pieces.</p>"
  ],
  "key": "vday-13"
 },
 {
  "n": 14,
  "title": "Use a Clear Jar as the Wrapping",
  "paras": [
   "<p>A jar shows the gift before anyone opens it.</p>",
   "<p>Mini chocolate bars fill a mason jar here, finished with a red ribbon and tag.</p>",
   "<ul><li>Layer by size and color so it looks full.</li><li>Skip candy that melts.</li></ul>"
  ],
  "key": "vday-14"
 },
 {
  "n": 15,
  "title": "Give Each Chocolate Its Own Compartment",
  "paras": [
   "<p>Compartments make a modest gift look curated.</p>",
   "<p>A wooden divided box holds hearts, rounds and squares of chocolate here.</p>",
   "<ul><li>Alternate the shapes so no two matching pieces sit together.</li><li>A twelve-count box is plenty.</li></ul>"
  ],
  "key": "vday-15"
 },
 {
  "n": 16,
  "title": "Roll the Cash and Add Real Roses",
  "paras": [
   "<p><strong>Cash alone looks like a trick; roses make it a gift.</strong></p>",
   "<p>Rolled bills sit among pink roses in a wrapped bouquet here.</p>",
   "<p>Roll each bill around a skewer so the curl matches the petals.</p>"
  ],
  "key": "vday-16"
 },
 {
  "n": 17,
  "title": "Wrap the Whole Basket in Tulle",
  "paras": [
   "<p>Sheer tulle makes any basket look like it came from a florist.</p>",
   "<p>Roses, a teddy bear and a blank name tag fill this wrapped basket.</p>",
   "<p>Build height with something soft in the middle, then gather the tulle at the top and tie it off.</p>"
  ],
  "key": "vday-17"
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
<p>Valentine's decor goes wrong the moment every surface gets a heart.</p>
<p>Real flowers, soft candlelight and one handmade touch do more than a shelf of pink plastic.</p>
<p>Here are 17 ideas that show where to spend the effort, room by room, so the house feels warm instead of themed.</p>
${photo("hero")}

<h2>Five Rules for Valentine's Decor That Stays Classy</h2>
<p><strong>Pick one room to lead.</strong> Concentrate the effort in the entry, the table or the bedroom, not all three.</p>
<p><strong>Use real flowers or branches.</strong> Living material makes the paper pieces look intentional.</p>
<p><strong>Limit the palette.</strong> Two shades, such as blush and deep red, keep everything looking related.</p>
<p><strong>Group candles instead of scattering them.</strong> A cluster glows; a single stray candle looks forgotten.</p>
<p><strong>Check every flame and string.</strong> Keep open flame away from paper, fabric and trailing ribbon.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Valentine's Decor Mistakes (and Fixes)</h2>
<p><strong>Hearts on every surface.</strong> Pull half of them away and let one arrangement carry the room.</p>
<p><strong>Open flame near fabric.</strong> Switch to flameless candles over bedding, throws and curtains.</p>
<p><strong>Balloons without a plan.</strong> Tie one small cluster to one spot and trim the ribbons short.</p>
<p><strong>Mixing too many reds and pinks.</strong> Stick to two tones and repeat them.</p>
<p>Start with a single room, one vase of flowers and a cluster of candles. Everything else in the house can stay as it is, and the day will still feel considered.</p>
`;

module.exports = { body };
