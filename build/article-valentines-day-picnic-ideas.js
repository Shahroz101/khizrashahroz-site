// Body content for "25 Valentine's Day Picnic Ideas That Actually Hold Up Outdoors". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-day-picnic-ideas";

const PHOTOS = {
 "vpic-01": {
  "w": 736,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/831336412511280682/",
  "label": "Choose the Blanket First",
  "alt": "A red and white gingham picnic blanket with a heart shaped box of chocolates, red roses, and chocolate dipped strawberries."
 },
 "hero": {
  "w": 736,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/831336412511280682/",
  "label": "Choose the Blanket First",
  "alt": "A red and white gingham picnic blanket with a heart shaped box of chocolates, red roses, and chocolate dipped strawberries."
 },
 "vpic-02": {
  "w": 1224,
  "h": 1632,
  "pin": "https://www.pinterest.com/pin/365002744817826538/",
  "label": "Add Playful Details, Not More Props",
  "alt": "A pink gingham picnic spread with heart shaped sandwiches, bowls of strawberries, sunglasses, red sneakers, and an XOXO banner."
 },
 "vpic-03": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/804737027210954607/",
  "label": "Anchor Balloons to Something Heavy",
  "alt": "A bouquet of heart shaped balloons tied above a gingham picnic blanket in an open field with a basket and pillow."
 },
 "vpic-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/865465253419423220/",
  "label": "Time the Golden Hour",
  "alt": "A picnic blanket in a foggy meadow at sunrise with a basket, two wine glasses, an open book, and loose rose stems scattered nearby."
 },
 "vpic-05": {
  "w": 768,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/910641987204571338/",
  "label": "Light the Candles Last",
  "alt": "A low wooden table set among trees at golden hour with candlesticks, a champagne bucket, and a charcuterie spread on cushions."
 },
 "vpic-06": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/828943875204340262/",
  "label": "Check the Tide Before You Pick the Spot",
  "alt": "A beach picnic at sunset with wine glasses, a bottle, fruit, cheese, bread, and candles set on a blanket near the waves."
 },
 "vpic-07": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/492299803056746306/",
  "label": "Set Up Under a Willow",
  "alt": "A picnic basket and pink blanket set up under a willow tree beside a lake, with peonies and wine glasses."
 },
 "vpic-08": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/86975836550065879/",
  "label": "Match the Basket to the Meadow",
  "alt": "A picnic in a wildflower meadow with a ribbon tied basket, pink gingham blanket, tiered mini cakes, strawberries, and tea cups."
 },
 "vpic-09": {
  "w": 1120,
  "h": 2240,
  "pin": "https://www.pinterest.com/pin/4596064239300821312/",
  "label": "Hide a Handwritten Note",
  "alt": "A park picnic under a maple tree with a basket, baguette, flowers, candy, and a handwritten note card."
 },
 "vpic-10": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/972144269589833490/",
  "label": "Give a Rooftop Real Seating",
  "alt": "A rooftop picnic at dusk with a hanging egg chair holding a heart pillow, string lights, lanterns, and a low table with wine."
 },
 "vpic-11": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/386394843053990821/",
  "label": "Decorate the Backyard Anyway",
  "alt": "A backyard picnic with a heart garland, balloons, picnic baskets, pillows, and a decorated cake."
 },
 "vpic-12": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/6966574420803895/",
  "label": "Bring a Small Table",
  "alt": "A backyard garden picnic with a small low table, roses, pillows, hanging planters, and overhead string lights."
 },
 "vpic-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/6403624465781604/",
  "label": "Light the Tent Before You Style It",
  "alt": "A teepee style picnic tent at dusk strung with lights, with a low bench, basket, and pillows inside."
 },
 "vpic-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4574037118527122/",
  "label": "Anchor a Beach Tent in Sand",
  "alt": "A lighted a-frame tent on a beach bluff at sunset with flowing drapery, candle lanterns, and palm trees nearby."
 },
 "vpic-15": {
  "w": 768,
  "h": 1408,
  "pin": "https://www.pinterest.com/pin/4595290193359169600/",
  "label": "Hang Lanterns at Different Heights",
  "alt": "A lantern lit picnic nook with pastel pillows, flowers, a chilled bottle, and a small charcuterie spread."
 },
 "vpic-16": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/884675920583947337/",
  "label": "Wrap the Trunk as Well as the Branches",
  "alt": "A tree wrapped in string lights at dusk with a picnic basket, champagne, strawberries, and macarons beneath it."
 },
 "vpic-17": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4605704759580206400/",
  "label": "Keep Stargazing Lights Far Away",
  "alt": "A nighttime picnic under a starry sky with string lit trees, a basket, candles, and wine on a blanket."
 },
 "vpic-18": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/702702348154794845/",
  "label": "Spell a Word with Lit Letters",
  "alt": "A woods picnic at dusk with a low pallet table, candles, roses, and lit marquee letters spelling out a message on the ground."
 },
 "vpic-19": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/804737027211435811/",
  "label": "Plan the Setup Before the Film",
  "alt": "An outdoor movie night picnic with a projector screen, string lights, lanterns, floor cushions, pizza, and wine."
 },
 "vpic-20": {
  "w": 564,
  "h": 881,
  "pin": "https://www.pinterest.com/pin/111464159512332313/",
  "label": "Let One Landmark Be the Backdrop",
  "alt": "A picnic blanket with a basket, peonies, wine, cheese, and a red white and blue layered cake set up within view of the Eiffel Tower."
 },
 "vpic-21": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/822821794469170008/",
  "label": "Use a Decorated Truck as the Backdrop",
  "alt": "A golden hour field picnic with a flower decorated vintage pickup truck, stacked crates, heart pillows, and a Be Mine sign."
 },
 "vpic-22": {
  "w": 816,
  "h": 1456,
  "pin": "https://www.pinterest.com/pin/910641987204797330/",
  "label": "Build a Heart Board from the Dry Ingredients Out",
  "alt": "A heart shaped charcuterie board with cheese, prosciutto, grapes, and herbs arranged on a wooden tray in the sand."
 },
 "vpic-23": {
  "w": 1134,
  "h": 2016,
  "pin": "https://www.pinterest.com/pin/467952217545936319/",
  "label": "Choose One Small Cake",
  "alt": "A hand holding a small heart shaped cake iced with a love you message, next to macarons and flowers on a picnic blanket."
 },
 "vpic-24": {
  "w": 736,
  "h": 923,
  "pin": "https://www.pinterest.com/pin/1118370519992794010/",
  "label": "Make Six Small Boards",
  "alt": "Six heart shaped charcuterie boards arranged flat on a wooden table, each with a different mix of meats, cheese, fruit, and nuts."
 },
 "vpic-25": {
  "w": 559,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4594023549327482432/",
  "label": "Leave a Written Invitation in the Basket",
  "alt": "A picnic basket with a handwritten invitation card, champagne, candles, grapes, and a cheese board set among cushions."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Choose the Blanket First",
  "paras": [
   "<p>Build the whole picnic backward from the blanket.</p>",
   "<p>A red and white gingham throw holds a heart box of chocolates and red roses here.</p>",
   "<p>Keep every other color tied to the blanket so nothing needs explaining.</p>"
  ],
  "key": "vpic-01"
 },
 {
  "n": 2,
  "title": "Add Playful Details, Not More Props",
  "paras": [
   "<p><strong>A few small touches beat a crowded flat lay.</strong></p>",
   "<p>Heart-shaped sandwiches, strawberries and sunglasses sit on this pink gingham spread.</p>",
   "<p>Use a cookie cutter on ordinary bread and bring a few wipes.</p>"
  ],
  "key": "vpic-02"
 },
 {
  "n": 3,
  "title": "Anchor Balloons to Something Heavy",
  "paras": [
   "<p>Loose balloons on an open field will not stay where you tied them.</p>",
   "<p>A heart balloon bouquet floats above a gingham blanket here.</p>",
   "<p>Weigh the strings down with a full basket or a tent stake.</p>",
   "<p>Six to eight balloons in two shades is plenty.</p>"
  ],
  "key": "vpic-03"
 },
 {
  "n": 4,
  "title": "Time the Golden Hour",
  "paras": [
   "<p>A golden-hour picnic depends more on timing than styling.</p>",
   "<p>Wine glasses, a book and loose lights sit on a blanket in misty morning meadow light here.</p>",
   "<ul><li>Look up sunset for your date and arrive forty-five minutes early.</li><li>Edge the blanket with battery string lights.</li></ul>"
  ],
  "key": "vpic-04"
 },
 {
  "n": 5,
  "title": "Light the Candles Last",
  "paras": [
   "<p>Rushing the setup after the good light is gone is the easiest way to ruin a picnic.</p>",
   "<p>Candlesticks and a champagne bucket stand on a low wood table among trees here. Arrange food first and strike matches only when guests or photos are minutes away.</p>"
  ],
  "key": "vpic-05"
 },
 {
  "n": 6,
  "title": "Check the Tide Before You Pick the Spot",
  "paras": [
   "<p><strong>A beach picnic is lovely if you respect the water and wind.</strong></p>",
   "<p>Wine, fruit and candles sit on a blanket at sunset here.</p>",
   "<p>Read both the tide chart and the sunset time and use glass-covered candles.</p>"
  ],
  "key": "vpic-06"
 },
 {
  "n": 7,
  "title": "Set Up Under a Willow",
  "paras": [
   "<p>Choose a tree with low, wide branches and sit at the edge of its shade.</p>",
   "<p>A pink blanket and basket rest beneath a willow by a lake here, with peonies and wine glasses.</p>",
   "<p>Stay a few feet back from the water's edge.</p>"
  ],
  "key": "vpic-07"
 },
 {
  "n": 8,
  "title": "Match the Basket to the Meadow",
  "paras": [
   "<p>A few matching details tie the picnic to its setting.</p>",
   "<p>A ribbon on the basket, a jar of wildflowers and mini tiered cakes sit on a gingham blanket here.</p>",
   "<p>Small tiered cakes hold up better outdoors than a large one.</p>"
  ],
  "key": "vpic-08"
 },
 {
  "n": 9,
  "title": "Hide a Handwritten Note",
  "paras": [
   "<p>Bring one small surprise that isn't food.</p>",
   "<p>A baguette, flowers and candy rest under a maple tree, with a handwritten note nearby.</p>",
   "<p>Tuck the note where it'll be found partway through the meal.</p>"
  ],
  "key": "vpic-09"
 },
 {
  "n": 10,
  "title": "Give a Rooftop Real Seating",
  "paras": [
   "<p>Rooftops rarely have comfortable seats, so bring your own. A hanging egg chair with a heart pillow sits among string lights and lanterns at dusk here.</p>",
   "<p><strong>Quick tip:</strong> Hang the lights before dark and keep a bench or chair as the main seat.</p>"
  ],
  "key": "vpic-10"
 },
 {
  "n": 11,
  "title": "Decorate the Backyard Anyway",
  "paras": [
   "<p>A familiar yard is easy to skip, so give it a plan.</p>",
   "<p>A heart garland, balloons and a decorated cake fill this backyard picnic.</p>",
   "<p>Hang the garland at eye level across a fence so it reads from the ground.</p>",
   "<p>Add two or three pillows.</p>"
  ],
  "key": "vpic-11"
 },
 {
  "n": 12,
  "title": "Bring a Small Table",
  "paras": [
   "<p><strong>A low folding table keeps plates and glasses level.</strong></p>",
   "<p>Roses, pillows and overhead string lights sit around a small table in a garden here.</p>",
   "<p>Set it under hanging planters or near a trellis so the greenery decorates for free.</p>"
  ],
  "key": "vpic-12"
 },
 {
  "n": 13,
  "title": "Light the Tent Before You Style It",
  "paras": [
   "<p>The tent structure becomes your main light source after dark.</p>",
   "<p>A teepee-style tent glows with string lights, a low bench and pillows here.</p>",
   "<p>Use battery or solar lights, not indoor plug-in strands.</p>",
   "<p>Drape the poles first, then add everything else.</p>"
  ],
  "key": "vpic-13"
 },
 {
  "n": 14,
  "title": "Anchor a Beach Tent in Sand",
  "paras": [
   "<p>Sand does not hold standard stakes the way soil does.</p>",
   "<p>An A-frame tent on a beach bluff has flowing drapes and candle lanterns here.</p>",
   "<ul><li>Use sand-specific stakes or bury a sandbag at each corner.</li><li>Weave string lights through the frame.</li></ul>"
  ],
  "key": "vpic-14"
 },
 {
  "n": 15,
  "title": "Hang Lanterns at Different Heights",
  "paras": [
   "<p>Different heights create depth a single row cannot.</p>",
   "<p>Lanterns on the ground and above surround pastel pillows, flowers and a small charcuterie spread here. Pick two or three pillow shades and keep a chilled bottle nearby.</p>"
  ],
  "key": "vpic-15"
 },
 {
  "n": 16,
  "title": "Wrap the Trunk as Well as the Branches",
  "paras": [
   "<p><strong>Lights wound around the trunk glow from more angles than a strip overhead.</strong></p>",
   "<p>A tree glows above a basket, champagne and macarons at dusk here.</p>",
   "<p>Use a battery pack with a timer so the lights turn on as the sun sets.</p>"
  ],
  "key": "vpic-16"
 },
 {
  "n": 17,
  "title": "Keep Stargazing Lights Far Away",
  "paras": [
   "<p>A stargazing picnic is the one setup where less is better.</p>",
   "<p>String-lit trees glow in the background while a blanket, candles and wine sit under a starry sky here.</p>",
   "<p>Hang lights farther off so your eyes can adjust to the dark.</p>",
   "<p>Use battery candles only.</p>"
  ],
  "key": "vpic-17"
 },
 {
  "n": 18,
  "title": "Spell a Word with Lit Letters",
  "paras": [
   "<p>Lit letters make a setup photograph itself.</p>",
   "<p>Marquee letters glow behind a low pallet table with roses and candles in the woods here.</p>",
   "<p>Choose letters that need no other props and keep real candle flame at a distance.</p>"
  ],
  "key": "vpic-18"
 },
 {
  "n": 19,
  "title": "Plan the Setup Before the Film",
  "paras": [
   "<p>Pick the spot and screen first, then choose the movie.</p>",
   "<p>A projector, lanterns, floor cushions and pizza are laid out for an outdoor movie here.</p>",
   "<p>Test the screen in daylight so you can judge glare and sightlines before dark.</p>"
  ],
  "key": "vpic-19"
 },
 {
  "n": 20,
  "title": "Let One Landmark Be the Backdrop",
  "paras": [
   "<p>A destination picnic works because of a single view. A blanket with a basket, peonies and a layered cake faces a famous landmark here.</p>",
   "<p><strong>Quick tip:</strong> Choose a spot where you can see it while seated, not only for photos.</p>",
   "<p><strong>Quick tip:</strong> Check local rules on alcohol and open flames.</p>"
  ],
  "key": "vpic-20"
 },
 {
  "n": 21,
  "title": "Use a Decorated Truck as the Backdrop",
  "paras": [
   "<p>One styled vehicle can replace an entire rented setup.</p>",
   "<p>A vintage pickup with flowers in the bed anchors this golden-hour field, with crates and heart pillows.</p>",
   "<p>Stack crates as side tables instead of bringing furniture.</p>"
  ],
  "key": "vpic-21"
 },
 {
  "n": 22,
  "title": "Build a Heart Board from the Dry Ingredients Out",
  "paras": [
   "<p><strong>Assembly order decides whether the shape survives.</strong></p>",
   "<p>Cheese, prosciutto, grapes and herbs form a heart on a wooden tray here.</p>",
   "<p>Place the drier items first and fill the gaps with juicier fruit last.</p>"
  ],
  "key": "vpic-22"
 },
 {
  "n": 23,
  "title": "Choose One Small Cake",
  "paras": [
   "<p>A single small cake can be the thing everyone remembers.</p>",
   "<p>A hand holds a heart cake piped with a love message beside macarons and flowers here.</p>",
   "<p>Write the message directly on the cake instead of bringing a card.</p>"
  ],
  "key": "vpic-23"
 },
 {
  "n": 24,
  "title": "Make Six Small Boards",
  "paras": [
   "<p>Small boards work harder than one giant spread.</p>",
   "<p>Six heart-shaped boards, each with a different mix, sit side by side on a wood table here. Each couple or guest gets their own, which cuts down on shared utensils.</p>"
  ],
  "key": "vpic-24"
 },
 {
  "n": 25,
  "title": "Leave a Written Invitation in the Basket",
  "paras": [
   "<p>An invitation in the basket makes the picnic an occasion before the food is out.</p>",
   "<p>A handwritten card stands near champagne, candles, grapes and a cheese board here. Use sturdy cardstock so it stands against a bottle instead of curling.</p>"
  ],
  "key": "vpic-25"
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
<p>A good picnic is planned around wind, light and timing as much as around the food.</p>
<p>Pick the setting, anchor everything and light it last, and even a simple spread looks styled.</p>
<p>Here are 25 Valentine's picnic setups, from a gingham blanket to a lit tent, with the practical notes that keep them working.</p>
${photo("hero")}

<h2>Five Rules for a Picnic That Goes Smoothly</h2>
<p><strong>Start with the blanket.</strong> Choose it first and keep the rest to two or three colors that live in it.</p>
<p><strong>Anchor everything.</strong> Balloons, tents and tablecloths need weight before the wind tests them.</p>
<p><strong>Check sunset and weather.</strong> Arrive early so the setup is finished when the light turns gold.</p>
<p><strong>Choose battery lights.</strong> They are safer than flame near fabric and easier to run outdoors.</p>
<p><strong>Light last.</strong> Candles and string lights go on when you are ready for guests or photos.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Picnic Mistakes (and Fixes)</h2>
<p><strong>Loose balloons.</strong> Tie them to a heavy basket or a stake, never to the blanket.</p>
<p><strong>Flame near fabric.</strong> Use flameless candles around cushions and blankets.</p>
<p><strong>Setting up after the light is gone.</strong> Arrive forty-five minutes ahead of sunset.</p>
<p><strong>Skipping the tide and weather check.</strong> Look at both before you pick the spot.</p>
<p>The setup matters more than the scenery. Choose a spot, bring a blanket you love and anchor every light and balloon, and the rest will fall into place.</p>
`;

module.exports = { body };
