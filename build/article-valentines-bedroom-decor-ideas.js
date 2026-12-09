// Body content for "18 Valentine's Bedroom Decor Ideas for a Romantic Night at Home". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-bedroom-decor-ideas";

const PHOTOS = {
 "vbed-01": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/982699581218232523/",
  "label": "Give Candles a Hard Surface",
  "alt": "A rustic wood trunk at the foot of a bed holding a vase of red roses and a cluster of lit candles at different heights."
 },
 "hero": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/982699581218232523/",
  "label": "Give Candles a Hard Surface",
  "alt": "A rustic wood trunk at the foot of a bed holding a vase of red roses and a cluster of lit candles at different heights."
 },
 "vbed-02": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/417005246774804560/",
  "label": "Turn Shelves into Candle Ledges",
  "alt": "A bed beneath floating shelves lined with candles and photo frames, with a row of votive candles on the floor and a vase of roses."
 },
 "vbed-03": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/258534834857455941/",
  "label": "Line the Floor with Battery Tea Lights",
  "alt": "A bed flanked by vases of red roses and rows of lit candles on the floor, with scattered petals and a red heart pillow."
 },
 "vbed-04": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/918593655266734180/",
  "label": "Lay a Petal Trail to the Bed",
  "alt": "Rose petals scattered across the floor leading to a red ribboned gift box on a bed, with a lit lamp and roses nearby."
 },
 "vbed-05": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/768074911494994285/",
  "label": "Pair Petals with Warm Lights",
  "alt": "A corner bedroom nook with string lights on the wall, scattered rose petals, lit candles, and a vase of red roses on a cane nightstand."
 },
 "vbed-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/925278685966558498/",
  "label": "Trace a Heart in String Lights",
  "alt": "A bed below a large heart shape made of string lights on the wall, with a tray of lit candles resting on the blanket."
 },
 "vbed-07": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4610067652558093632/",
  "label": "Hang Lights on the Window",
  "alt": "A window nook with a curtain strung with small lit heart-shaped fairy lights beside a lamp and a red heart pillow."
 },
 "vbed-08": {
  "w": 768,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/670332725828394427/",
  "label": "Drape Light Strands Behind the Bed",
  "alt": "A wall hung with vertical strings of lights threaded with small paper hearts, above a bed scattered with rose petals."
 },
 "vbed-09": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4595008710475425856/",
  "label": "Float Foil Heart Balloons",
  "alt": "Red heart-shaped foil balloons floating near the ceiling above a bed with burgundy pillows and a small plate of strawberries."
 },
 "vbed-10": {
  "w": 1792,
  "h": 2688,
  "pin": "https://www.pinterest.com/pin/471189179788125948/",
  "label": "Let One Neon Heart Be the Decoration",
  "alt": "A red neon heart sign glowing on a dark wall above a bed with rose petals scattered across the sheets."
 },
 "vbed-11": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/335729347246966933/",
  "label": "Layer Pillows in Three Tones",
  "alt": "A bed layered with burgundy, blush, and cream pillows under string lights, with a rose bouquet, a notecard, and a small candlelit tray."
 },
 "vbed-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1141099625183674012/",
  "label": "Let a Heart-Print Duvet Carry the Theme",
  "alt": "A bed with a white heart-print duvet, red and white heart throw pillows, and a framed love sign above an arched string of lights."
 },
 "vbed-13": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/24347654232701432/",
  "label": "Make a Felt Heart Garland",
  "alt": "A headboard strung with a garland of felt hearts and stars, above a bed with red and white patterned pillows."
 },
 "vbed-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4607534399895279168/",
  "label": "Tie Satin into a Bow at the Foot",
  "alt": "A bed with satin bedding tied into a loose bow at the foot, a blush heart pillow, and a draped canopy curtain."
 },
 "vbed-15": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/602989837657478091/",
  "label": "Build a Canopy with Fabric Panels",
  "alt": "A canopy bed with pink curtains and a fresh floral arch of roses and greenery over the headboard, with a bench at the foot."
 },
 "vbed-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1067493917948499074/",
  "label": "Serve a Tray on the Bed",
  "alt": "A canopy bed strung with lights, topped with a tray holding candles, champagne glasses, and scattered rose petals."
 },
 "vbed-17": {
  "w": 557,
  "h": 941,
  "pin": "https://www.pinterest.com/pin/1098104321678200294/",
  "label": "Paint One Wall and Change One Light",
  "alt": "A pink paneled bedroom with a brass pendant light, a vase of pink roses, a small candle, and a folded knit throw."
 },
 "vbed-18": {
  "w": 768,
  "h": 1333,
  "pin": "https://www.pinterest.com/pin/91620173666831890/",
  "label": "Add a Vintage Clock",
  "alt": "A bed with a tufted pink headboard, a vintage brass alarm clock, a small vase of roses, and a lit candle on the nightstand."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Give Candles a Hard Surface",
  "paras": [
   "<p>Every candle grouping needs a heat-safe place to sit.</p>",
   "<p>A wood trunk at the foot of the bed holds red roses and a cluster of lit candles here.</p>",
   "<p>Use five to seven candles of different heights, tallest at the back.</p>"
  ],
  "key": "vbed-01"
 },
 {
  "n": 2,
  "title": "Turn Shelves into Candle Ledges",
  "paras": [
   "<p><strong>Floating shelves can host candles for one night.</strong></p>",
   "<p>Candles sit between photo frames on the shelves above this bed.</p>",
   "<p>Put three on each shelf, short in front and tall behind.</p>",
   "<p>Keep frames a foot from any flame.</p>"
  ],
  "key": "vbed-02"
 },
 {
  "n": 3,
  "title": "Line the Floor with Battery Tea Lights",
  "paras": [
   "<p>Candle rows beside the bed give a hotel-suite look for very little.</p>",
   "<p>Rows of lights run along the floor with roses and scattered petals here.</p>",
   "<p>Use battery lights at floor level and keep real flames for the nightstand.</p>"
  ],
  "key": "vbed-03"
 },
 {
  "n": 4,
  "title": "Lay a Petal Trail to the Bed",
  "paras": [
   "<p>A narrow trail builds anticipation before anyone reaches the room.</p>",
   "<p>Petals lead from the doorway to a ribboned gift box on this bed. Keep the line one petal wide so no one slips, and buy the petals that day.</p>"
  ],
  "key": "vbed-04"
 },
 {
  "n": 5,
  "title": "Pair Petals with Warm Lights",
  "paras": [
   "<p>Petals alone look sparse once the candles burn down.</p>",
   "<p>A short string of lights, petals and candles share a corner nook here. Add a strand along the windowsill so the glow keeps catching the petals.</p>"
  ],
  "key": "vbed-05"
 },
 {
  "n": 6,
  "title": "Trace a Heart in String Lights",
  "paras": [
   "<p><strong>A light heart above the bed beats any store-bought decal.</strong></p>",
   "<p>Warm lights form a large heart on the wall behind this bed, with a candle tray below.</p>",
   "<p>Use a low-voltage, fire-rated set and pin the shape with small hooks every few inches.</p>",
   "<p>Make it about three feet wide.</p>"
  ],
  "key": "vbed-06"
 },
 {
  "n": 7,
  "title": "Hang Lights on the Window",
  "paras": [
   "<p>Most people light the headboard and forget the curtain.</p>",
   "<p>Small heart lights run along the curtain rod beside a lamp and roses here.</p>",
   "<p>A battery or USB set avoids hunting for an outlet.</p>"
  ],
  "key": "vbed-07"
 },
 {
  "n": 8,
  "title": "Drape Light Strands Behind the Bed",
  "paras": [
   "<p>Vertical strands make a curtain of light without a single shape to hang.</p>",
   "<p>Several strings threaded with tiny paper hearts hang above this bed.</p>",
   "<p>Check the label for indoor rating before you plug anything in.</p>"
  ],
  "key": "vbed-08"
 },
 {
  "n": 9,
  "title": "Float Foil Heart Balloons",
  "paras": [
   "<p>A few balloons near the ceiling add height without touching the walls.</p>",
   "<p>Red foil hearts float above burgundy pillows here.</p>",
   "<p>Buy them helium-filled the day you use them, and tie the ribbons short so they can't trail down.</p>"
  ],
  "key": "vbed-09"
 },
 {
  "n": 10,
  "title": "Let One Neon Heart Be the Decoration",
  "paras": [
   "<p>A glowing sign can replace five smaller props. A red neon heart lights up a dark wall above rose petals on the sheets here.</p>",
   "<p><strong>Quick tip:</strong> Choose an LED version since it runs cooler near bedding, and hang it at headboard height.</p>"
  ],
  "key": "vbed-10"
 },
 {
  "n": 11,
  "title": "Layer Pillows in Three Tones",
  "paras": [
   "<p>Five or six pillows in three shades look richer than a matching set.</p>",
   "<p>Burgundy, blush and cream pillows sit under string lights here, near a bouquet.</p>",
   "<p>Put sleeping pillows in back, then a euro square, a lumbar and one accent in front.</p>"
  ],
  "key": "vbed-11"
 },
 {
  "n": 12,
  "title": "Let a Heart-Print Duvet Carry the Theme",
  "paras": [
   "<p><strong>One patterned layer can do the work of a dozen props.</strong></p>",
   "<p>A white heart-print duvet with red and white pillows sits below a framed love sign here.</p>",
   "<p>Stick to one heart motif and keep the rest of the bedding plain.</p>"
  ],
  "key": "vbed-12"
 },
 {
  "n": 13,
  "title": "Make a Felt Heart Garland",
  "paras": [
   "<p>Felt outlasts fresh flowers by weeks.</p>",
   "<p>A garland of felt hearts and stars hangs across this headboard.</p>",
   "<p>Cut shapes from scraps in two or three pinks and reds, thread them on ribbon and hang along the headboard top.</p>",
   "<p>Keep it clear of candles.</p>"
  ],
  "key": "vbed-13"
 },
 {
  "n": 14,
  "title": "Tie Satin into a Bow at the Foot",
  "paras": [
   "<p>A big bow across the bed reads like a stylist's trick.</p>",
   "<p>Satin bedding is knotted at the foot of this bed, with a blush heart pillow nearby. Use a runner or throw you already own, and layer a faux fur underneath for texture.</p>"
  ],
  "key": "vbed-14"
 },
 {
  "n": 15,
  "title": "Build a Canopy with Fabric Panels",
  "paras": [
   "<p>You can get the canopy look without a new bed frame.</p>",
   "<p>Pink curtains and a floral arch of roses and greenery frame this headboard. Mount a curtain rod or two brackets above the bed and let sheer panels pool on either side.</p>"
  ],
  "key": "vbed-15"
 },
 {
  "n": 16,
  "title": "Serve a Tray on the Bed",
  "paras": [
   "<p><strong>A tray turns breakfast in bed into an evening version.</strong></p>",
   "<p>Candles, champagne glasses and a few petals sit on a tray on this canopy bed.</p>",
   "<p>Light the candles only after the tray is steady, and keep the petals around it, not under it.</p>"
  ],
  "key": "vbed-16"
 },
 {
  "n": 17,
  "title": "Paint One Wall and Change One Light",
  "paras": [
   "<p>If you want a lasting change, start with paint and a fixture.</p>",
   "<p>Blush paneling and a brass pendant carry this room, with pink roses and a small candle.</p>",
   "<p>A statement pendant costs far less than new furniture.</p>"
  ],
  "key": "vbed-17"
 },
 {
  "n": 18,
  "title": "Add a Vintage Clock",
  "paras": [
   "<p>Not every romantic touch needs to be scented or lit.</p>",
   "<p>A brass clock sits beside a small vase of roses and a candle by this tufted pink headboard.</p>",
   "<p>Place the pieces close enough to photograph together but far enough apart to stay safe.</p>"
  ],
  "key": "vbed-18"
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
<p>A romantic bedroom is mostly light, texture and a few small surprises.</p>
<p>You don't need a big budget, only a plan for where the flames, cords and petals go.</p>
<p>These 18 ideas cover candles, lights, textiles and finishing touches, with the safety notes built in.</p>
${photo("hero")}

<h2>Five Rules for a Romantic Bedroom That's Still Safe</h2>
<p><strong>Put real flames on hard surfaces.</strong> Wood, stone and metal are fine; mattresses and rugs are not.</p>
<p><strong>Use battery candles at floor level.</strong> They sit close to bedding, bare feet and pets.</p>
<p><strong>Keep cords out of the walkway.</strong> Plan where each light plugs in before you hang it.</p>
<p><strong>Buy petals and balloons the same day.</strong> Both look tired within a day or two.</p>
<p><strong>Choose one focal point.</strong> A neon sign, a canopy or a light heart is enough.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Valentine's Bedroom Mistakes (and Fixes)</h2>
<p><strong>Candles on the bed.</strong> Move them to a trunk, tray or shelf and use battery lights over fabric.</p>
<p><strong>Too many themes at once.</strong> Pick lights, petals or balloons as the lead and keep the rest quiet.</p>
<p><strong>Trailing cords and ribbons.</strong> Tape cords along the wall and trim balloon strings short.</p>
<p><strong>Petals down too early.</strong> Scatter them just before the evening so they stay fresh.</p>
<p>Good bedroom styling is mostly about the base. Fresh sheets, layered pillows and warm light carry the mood long after the candles are blown out.</p>
`;

module.exports = { body };
