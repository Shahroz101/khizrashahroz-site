// Body content for "16 Valentine's Day Gift Basket Ideas That Don't Look Store-Bought". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-gift-basket-ideas";

const PHOTOS = {
 "vgift-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592968021190432832/",
  "label": "Pack a Classic Wine and Chocolate Basket",
  "alt": "A wicker basket holds a bottle of wine, a teddy bear, a mug, and wrapped chocolates tied with a red bow."
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592968021190432832/",
  "label": "Pack a Classic Wine and Chocolate Basket",
  "alt": "A wicker basket holds a bottle of wine, a teddy bear, a mug, and wrapped chocolates tied with a red bow."
 },
 "vgift-02": {
  "w": 500,
  "h": 750,
  "pin": "https://www.pinterest.com/pin/4592968045537456704/",
  "label": "Shop the Pantry for a Full-Looking Basket",
  "alt": "A basket holds a wine bottle, a heart-shaped box of chocolates, a teddy bear, and a bag of nuts."
 },
 "vgift-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/744219907230829993/",
  "label": "Layer a Movie Night Basket",
  "alt": "A movie night basket holds a popcorn bucket, a folded blanket, wrapped candies, and canned drinks."
 },
 "vgift-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/17029304839298323/",
  "label": "Give Every Item a Job in a Date Night Basket",
  "alt": "A basket holds two wine glasses, a popcorn bucket, a small wine bottle, and printed date night tickets."
 },
 "vgift-05": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/3659243441677288/",
  "label": "Skip the Mess in a Coffee Basket",
  "alt": "A gift box holds a bag of coffee beans, two mugs, a leather journal, and a candle."
 },
 "vgift-06": {
  "w": 500,
  "h": 750,
  "pin": "https://www.pinterest.com/pin/4598245684711377472/",
  "label": "Choose Battery Candles for a Cocoa Basket",
  "alt": "A basket holds packets of hot cocoa mix, heart-shaped marshmallows, and lit candles."
 },
 "vgift-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/88101736457332074/",
  "label": "Match a Self-Care Basket to How They Relax",
  "alt": "A basket holds an eyeshadow palette, a tumbler, fuzzy slippers, a candle, and a handwritten note card."
 },
 "vgift-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/17029304839298323/",
  "label": "Pack a Full Soak in a Bath Basket",
  "alt": "A basket holds bath bombs, candles, a bottle of lotion, folded towels, and bath salts."
 },
 "vgift-09": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/4601553031690995328/",
  "label": "Check the Size Before Buying Loungewear",
  "alt": "A gift box holds a folded hoodie, a bottle of oil, small snacks, and a candle."
 },
 "vgift-10": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/842173199115224011/",
  "label": "Keep the Breakfast Tray Simple",
  "alt": "A wicker tray on a bed holds pancakes, a bottle of syrup, two mugs, strawberries, and bananas."
 },
 "vgift-11": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/976929344221164469/",
  "label": "Treat the Picnic Basket as a Food-Safety Job",
  "alt": "A picnic basket holds bottles of pink lemonade, strawberries, heart-shaped sandwiches, and candy hearts."
 },
 "vgift-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/17029304839298323/",
  "label": "Check the Recipe Before Wrapping a Baking Kit",
  "alt": "A basket holds a cupcake baking kit, heart-shaped cookie cutters, a bag of flour, and a whisk."
 },
 "vgift-13": {
  "w": 736,
  "h": 1103,
  "pin": "https://www.pinterest.com/pin/458945018300816759/",
  "label": "Wrap a Savory Snack Basket in Cellophane",
  "alt": "A basket holds pretzels, popcorn, and jars of snacks wrapped in cellophane with a red ribbon."
 },
 "vgift-14": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/1020276490593000131/",
  "label": "Choose a Sturdy Box for a Mailed Treat Gift",
  "alt": "A floral patterned box holds an assortment of treats, wrapped in cellophane and tied with a red ribbon bow."
 },
 "vgift-15": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4599301205597837376/",
  "label": "Pick Books They Actually Read",
  "alt": "A basket holds stacked books, candles, mugs, and a few stems of roses."
 },
 "vgift-16": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/1096345103073430893/",
  "label": "Pack Good Paper and Pens",
  "alt": "A gift box holds journals, pens, rolls of patterned tape, and blank cards."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Pack a Classic Wine and Chocolate Basket",
  "paras": [
   "<p>Wine, chocolate and something soft never go out of style.</p>",
   "<p>A wicker basket holds wine, a teddy bear, a mug and wrapped chocolates tied with a red bow here.</p>",
   "<p>Choose a bottle under twenty dollars and spend the savings on presentation.</p>"
  ],
  "key": "vgift-01"
 },
 {
  "n": 2,
  "title": "Shop the Pantry for a Full-Looking Basket",
  "paras": [
   "<p><strong>Pick the basket before the gifts so you know what will fit.</strong></p>",
   "<p>Wine, a heart-shaped chocolate box, a teddy bear and a bag of nuts fill this one.</p>",
   "<p>Mix a few budget bars with one good heart box, and the cost stays near twenty-five dollars.</p>"
  ],
  "key": "vgift-02"
 },
 {
  "n": 3,
  "title": "Layer a Movie Night Basket",
  "paras": [
   "<p>Layering, not volume, makes a night in feel special.</p>",
   "<p>A popcorn bucket, folded blanket, candies and canned drinks sit together here.</p>",
   "<p>Fold a fleece throw into thirds at the back and stack everything else in front.</p>"
  ],
  "key": "vgift-03"
 },
 {
  "n": 4,
  "title": "Give Every Item a Job in a Date Night Basket",
  "paras": [
   "<p>Each item should cover eating, drinking or doing.</p>",
   "<p>Two wine glasses, a popcorn bucket, a small wine and printed date-night tickets fill this basket. Wrap the glasses in tissue and stand them upright in the corners so they can't knock around.</p>"
  ],
  "key": "vgift-04"
 },
 {
  "n": 5,
  "title": "Skip the Mess in a Coffee Basket",
  "paras": [
   "<p>Don't give a gift that creates a cleanup job.</p>",
   "<p>Whole beans, two mugs, a leather journal and a candle sit in this gift box. A resealable bag of beans, two mugs and a candle make a complete set for thirty to forty-five dollars.</p>"
  ],
  "key": "vgift-05"
 },
 {
  "n": 6,
  "title": "Choose Battery Candles for a Cocoa Basket",
  "paras": [
   "<p><strong>Heat and open flame don't belong with a basket that may sit for days.</strong></p>",
   "<p>Cocoa packets, heart marshmallows and candles are grouped in this basket.</p>",
   "<p>Use four to six flavors, a bag of marshmallows and two mugs, and switch to battery candles.</p>"
  ],
  "key": "vgift-06"
 },
 {
  "n": 7,
  "title": "Match a Self-Care Basket to How They Relax",
  "paras": [
   "<p>Decide first whether they are a bath, makeup or couch person.</p>",
   "<p>An eyeshadow palette, a tumbler, fuzzy slippers, a candle and a handwritten note fill this one.</p>",
   "<p>Three or four products is plenty: skincare, a lip product, a candle and a small treat.</p>"
  ],
  "key": "vgift-07"
 },
 {
  "n": 8,
  "title": "Pack a Full Soak in a Bath Basket",
  "paras": [
   "<p>A basket should cover a bath from start to finish.</p>",
   "<p>Bath bombs, candles, lotion, folded towels and salts are collected here.</p>",
   "<p>Use three or four bombs, a soap bar, a jar of salts and a couple of candles.</p>",
   "<p>Add real dried lavender for scent.</p>"
  ],
  "key": "vgift-08"
 },
 {
  "n": 9,
  "title": "Check the Size Before Buying Loungewear",
  "paras": [
   "<p>A hoodie that doesn't fit never gets worn.</p>",
   "<p>A folded hoodie, oil, small snacks and a candle fill this box.</p>",
   "<p>Pick one soft wearable, one candle and two or three small snacks.</p>"
  ],
  "key": "vgift-09"
 },
 {
  "n": 10,
  "title": "Keep the Breakfast Tray Simple",
  "paras": [
   "<p>No one wants an elaborate breakfast before coffee. A wicker tray on the bed holds pancakes, syrup, two mugs, strawberries and bananas.</p>",
   "<p><strong>Quick tip:</strong> Choose food you can make in twenty minutes and a tray about twelve by sixteen inches.</p>"
  ],
  "key": "vgift-10"
 },
 {
  "n": 11,
  "title": "Treat the Picnic Basket as a Food-Safety Job",
  "paras": [
   "<p>Most of what goes in a picnic basket is perishable.</p>",
   "<p>Pink lemonade, strawberries, heart sandwiches and candy hearts sit in this basket.</p>",
   "<p>Keep sandwiches and dairy chilled until an hour before you hand it over.</p>"
  ],
  "key": "vgift-11"
 },
 {
  "n": 12,
  "title": "Check the Recipe Before Wrapping a Baking Kit",
  "paras": [
   "<p><strong>A kit is only a gift if it has every ingredient the recipe calls for.</strong></p>",
   "<p>A cupcake kit, heart cutters, flour and a whisk fill this basket.</p>",
   "<p>Add three to five cutters in different sizes.</p>"
  ],
  "key": "vgift-12"
 },
 {
  "n": 13,
  "title": "Wrap a Savory Snack Basket in Cellophane",
  "paras": [
   "<p>Don't overthink a snack basket.</p>",
   "<p>Pretzels, popcorn and jars of snacks are tied up with a red ribbon here.</p>",
   "<p>Three or four salty items fill a ten-inch basket without needing anything sweet.</p>"
  ],
  "key": "vgift-13"
 },
 {
  "n": 14,
  "title": "Choose a Sturdy Box for a Mailed Treat Gift",
  "paras": [
   "<p>The container depends on the trip: a car ride or the mail.</p>",
   "<p>A floral lidded box holds wrapped treats tied with a red ribbon here. A box with a lid stops items shifting and crushing each other.</p>"
  ],
  "key": "vgift-14"
 },
 {
  "n": 15,
  "title": "Pick Books They Actually Read",
  "paras": [
   "<p>Choose two or three titles in a genre they love.</p>",
   "<p>Stacked books, candles, mugs and a few rose stems fill this basket. Add a candle, a mug and a soft throw or pair of socks so the books stay the focus.</p>"
  ],
  "key": "vgift-15"
 },
 {
  "n": 16,
  "title": "Pack Good Paper and Pens",
  "paras": [
   "<p><strong>Stationery works when you don't know their taste.</strong></p>",
   "<p>Journals, pens, patterned tape and blank cards sit in this box.</p>",
   "<p>Include a journal, three or four pens, a roll of tape and a few blank cards.</p>"
  ],
  "key": "vgift-16"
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
<p>A gift basket looks homemade when every item has a reason to be in it.</p>
<p>Choose the container first, build around one theme and spend the budget on presentation, not filler.</p>
<p>These 16 baskets cover wine, cocoa, spa, movie night, books and more, with the packing details that make them feel considered.</p>
${photo("hero")}

<h2>Five Rules for a Basket That Looks Thoughtful</h2>
<p><strong>Buy the basket first.</strong> Shop with its inside dimensions in mind so nothing is left over.</p>
<p><strong>Choose one theme.</strong> Every item should serve the same evening or mood.</p>
<p><strong>Layer for height.</strong> Put tall items at the back and flat items in front.</p>
<p><strong>Fill the gaps.</strong> Crinkle paper or tissue stops items from shifting.</p>
<p><strong>Match the gift to the person.</strong> Check sizes, tastes and allergies before you buy.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Gift Basket Mistakes (and Fixes)</h2>
<p><strong>Buying too many things.</strong> Three to five well-chosen items look better than a crowded basket.</p>
<p><strong>Ignoring perishables.</strong> Keep food chilled until the last hour and note a use-by day.</p>
<p><strong>Forgetting sizes.</strong> Check the tag on anything wearable before you wrap it.</p>
<p><strong>Skipping the finishing touch.</strong> Add a ribbon, a tag and a handwritten note.</p>
<p>Details do the work, not the price tag. A ribbon, a handwritten note and one item chosen for them in particular will make any basket feel personal.</p>
`;

module.exports = { body };
