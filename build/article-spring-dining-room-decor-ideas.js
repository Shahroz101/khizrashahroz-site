// Body content for "30 Spring Dining Room Decor Ideas to Welcome the Season In". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "spring-dining-room-decor-ideas";

const PHOTOS = {
 "sdine-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1005076841860304377/",
  "label": "Keep the Centerpiece Low Enough to Talk Over",
  "alt": "A bright dining room with a round wood table set with a white vase of peach and pink roses under a woven rattan pendant light."
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1005076841860304377/",
  "label": "Keep the Centerpiece Low Enough to Talk Over",
  "alt": "A bright dining room with a round wood table set with a white vase of peach and pink roses under a woven rattan pendant light."
 },
 "sdine-02": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/12103492742842075/",
  "label": "Choose Flowering Branches for Height",
  "alt": "A bright kitchen and dining space with a long wood table, a floral table runner, and a pitcher of white branch blossoms."
 },
 "sdine-03": {
  "w": 1440,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/3166662233267704/",
  "label": "Add a Bowl of Fruit Beside the Vase",
  "alt": "A white pitcher filled with daisies and eucalyptus next to a basket and loose lemons on a wood table."
 },
 "sdine-04": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/302796774971197202/",
  "label": "Re-Cut Hydrangeas Before You Arrange Them",
  "alt": "A close-up of a blush pink glass vase filled with pink and white hydrangea blooms on a wood table."
 },
 "sdine-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/995506692636365348/",
  "label": "Line Up Five or Seven Tapers",
  "alt": "A table runner with a woven basket of pink roses and eucalyptus in front of a row of blush taper candles."
 },
 "sdine-06": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/25825397860554361/",
  "label": "Build Candles into the Arrangement",
  "alt": "A close-up of tall white taper candles beside a lush centerpiece of pink roses, purple blooms, and eucalyptus."
 },
 "sdine-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/673569688064943044/",
  "label": "Use a Dough Bowl to Save Space",
  "alt": "A wood dough bowl filled with hydrangea and roses surrounded by brass candlesticks on a rustic table."
 },
 "sdine-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592264380582287424/",
  "label": "Repeat One Color Three Times",
  "alt": "A round table with a yellow runner, a pitcher of yellow and white tulips, gold taper candlesticks, and a bowl of lemons."
 },
 "sdine-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1033083602075246752/",
  "label": "Split Mismatched Flowers into Two Vases",
  "alt": "A table with yellow tulips in a dark swirled vase and olive branches in a white vase on a woven jute runner."
 },
 "sdine-10": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1112037333036494114/",
  "label": "Style the Sideboard Too",
  "alt": "A round dining table with a white pitcher of flowers and a taper candle, with a sideboard holding its own floral arrangement in the background."
 },
 "sdine-11": {
  "w": 736,
  "h": 1103,
  "pin": "https://www.pinterest.com/pin/379076493658312370/",
  "label": "Choose Blue and White",
  "alt": "A dining room with a blue and white chandelier, blue gingham slipcovered chairs, and a blue and white pitcher of flowers."
 },
 "sdine-12": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/368591550774894802/",
  "label": "Add One Playful Object",
  "alt": "A table set with pink and yellow tulips in glass vases, a runner, and a small bunny figurine."
 },
 "sdine-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1118863101210002690/",
  "label": "Let the Runner Hang Past the Ends",
  "alt": "A wood table with a green and white gingham table runner and a pitcher of small white flowers."
 },
 "sdine-14": {
  "w": 736,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/890586895079062364/",
  "label": "Swap in Softer Dishes for Spring",
  "alt": "A bay window dining nook with woven placemats, pink and green dishware, and a vase of pink tulips."
 },
 "sdine-15": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/959126051919770210/",
  "label": "Serve What the Runner Suggests",
  "alt": "A table set with a lemon print runner, a pitcher of yellow and white flowers, and a board of bread."
 },
 "sdine-16": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/1129207306681407646/",
  "label": "Keep the Centerpiece Plain on a Patterned Cloth",
  "alt": "An oval wood table covered with a floral printed vintage tablecloth and a fresh pitcher of flowers."
 },
 "sdine-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/889672101413787859/",
  "label": "Paint a Branch Mural Behind the Chairs",
  "alt": "A dining nook with a painted pink cherry blossom branch mural on the wall above a table set with a pink tablecloth."
 },
 "sdine-18": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/844493676062493/",
  "label": "Use Tall Vases with a Few Branches",
  "alt": "An elaborate pink tablescape with two tall vases of cherry blossom branches and blush taper candles in gold holders."
 },
 "sdine-19": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/637118678580351484/",
  "label": "Hang Flowers When the Table Is Full",
  "alt": "A cascading garland of faux wisteria flowers hanging over a small boho dining corner with cane furniture."
 },
 "sdine-20": {
  "w": 1086,
  "h": 1358,
  "pin": "https://www.pinterest.com/pin/1099863540278188356/",
  "label": "Let a Single Branch Carry a Minimal Room",
  "alt": "A modern dining room with a linear chandelier and a single flowering branch in a stone vase."
 },
 "sdine-21": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/867083734525532895/",
  "label": "Hang the Fixture at the Right Height",
  "alt": "A farmhouse dining room with exposed wood beams, two woven pendant lights, and a long table set with linen slipcover chairs."
 },
 "sdine-22": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/516365913553367083/",
  "label": "Choose a Chandelier with Many Small Lights",
  "alt": "A dining room with a multi-light globe chandelier over a table set with a peach and pink floral centerpiece."
 },
 "sdine-23": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/115193702965107309/",
  "label": "Dress a Chandelier with Greenery",
  "alt": "A chandelier draped with cascading pink and purple flowers and greenery over a rustic farmhouse table."
 },
 "sdine-24": {
  "w": 736,
  "h": 983,
  "pin": "https://www.pinterest.com/pin/1104226402451056094/",
  "label": "Let the Pendant Set the Era",
  "alt": "A bright breakfast nook with a scalloped milk glass pendant light, blue painted chairs, and a pitcher of pink roses."
 },
 "sdine-25": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/4595290230946716224/",
  "label": "Soften a Dramatic Chandelier with Loose Flowers",
  "alt": "A dining room with a sculptural alabaster chandelier, a long wood table, and a pitcher of yellow and white flowers."
 },
 "sdine-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/349029039904901830/",
  "label": "Paint the Furniture First",
  "alt": "A sage green painted dining table and chairs with blue gingham seat ties in front of a matching green buffet."
 },
 "sdine-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/391883605098030094/",
  "label": "Style the Console Like the Table",
  "alt": "A console table with a round mirror above it, styled with a pitcher of pink roses and taper candles."
 },
 "sdine-28": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/1133710906233780632/",
  "label": "Switch to Sheer Curtains",
  "alt": "A dining room with sheer embroidered curtains framing french doors that open to a garden."
 },
 "sdine-29": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4592405054946236480/",
  "label": "Hang Botanical Prints",
  "alt": "A dining nook with a gallery wall of framed botanical prints and ferns hanging from the ceiling."
 },
 "sdine-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4607534376762398272/",
  "label": "Anchor Hanging Plants into a Joist",
  "alt": "Macrame plant hangers holding trailing greenery in front of a window above a wood bench table."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Keep the Centerpiece Low Enough to Talk Over",
  "paras": [
   "<p>A centerpiece earns its spot only if guests can still see each other.</p>",
   "<p>Peach and pink roses in a white vase sit low on a round wood table here.</p>",
   "<p>Stay under fourteen inches, or go tall and narrow with branches.</p>"
  ],
  "key": "sdine-01"
 },
 {
  "n": 2,
  "title": "Choose Flowering Branches for Height",
  "paras": [
   "<p><strong>Branches give height without bulk.</strong></p>",
   "<p>A pitcher of white blooms sits on a long wood table with a floral runner here.</p>",
   "<p>Look for stems with tight buds so they open at the table.</p>"
  ],
  "key": "sdine-02"
 },
 {
  "n": 3,
  "title": "Add a Bowl of Fruit Beside the Vase",
  "paras": [
   "<p>A vase alone can look lonely on a long table.</p>",
   "<p>A pitcher of daisies and eucalyptus sits beside a basket and loose lemons here.</p>",
   "<p>Lemons, clementines or green apples pick up the colors in the flowers.</p>"
  ],
  "key": "sdine-03"
 },
 {
  "n": 4,
  "title": "Re-Cut Hydrangeas Before You Arrange Them",
  "paras": [
   "<p>Hydrangeas wilt fast because their stems seal over.</p>",
   "<p>Pink and white hydrangeas fill a blush glass vase on a wood table here. Trim each stem under running water right before it goes in the vase.</p>"
  ],
  "key": "sdine-04"
 },
 {
  "n": 5,
  "title": "Line Up Five or Seven Tapers",
  "paras": [
   "<p>A single tall candle gets lost on a long table.</p>",
   "<p>A row of blush tapers stands behind a basket of roses and eucalyptus here. Stagger the heights by an inch or two so the flames don't align.</p>"
  ],
  "key": "sdine-05"
 },
 {
  "n": 6,
  "title": "Build Candles into the Arrangement",
  "paras": [
   "<p><strong>Candles shouldn't feel like an afterthought.</strong></p>",
   "<p>White tapers rise beside pink roses, purple blooms and eucalyptus here.</p>",
   "<p>Tuck brass or glass holders into the greenery so flame and flowers sit at the same height.</p>"
  ],
  "key": "sdine-06"
 },
 {
  "n": 7,
  "title": "Use a Dough Bowl to Save Space",
  "paras": [
   "<p>A low bowl stays out of elbows and serving dishes.</p>",
   "<p>A wood dough bowl holds hydrangeas and roses among brass candlesticks here.</p>",
   "<p>Surround it with a few candlesticks and keep the center clear.</p>"
  ],
  "key": "sdine-07"
 },
 {
  "n": 8,
  "title": "Repeat One Color Three Times",
  "paras": [
   "<p>One color repeated makes a table feel planned.</p>",
   "<p>A yellow runner, yellow and white tulips and gold tapers pull this round table together.</p>",
   "<p>Use the color in the linens, the flowers and one more object like a bowl of lemons.</p>"
  ],
  "key": "sdine-08"
 },
 {
  "n": 9,
  "title": "Split Mismatched Flowers into Two Vases",
  "paras": [
   "<p>Flowers with different needs shouldn't share a container.</p>",
   "<p>Yellow tulips in a swirled vase and olive branches in a white vase sit on a jute runner here.</p>",
   "<p>Use different heights so the pairing looks deliberate.</p>"
  ],
  "key": "sdine-09"
 },
 {
  "n": 10,
  "title": "Style the Sideboard Too",
  "paras": [
   "<p>Most people decorate the table and forget the room. A white pitcher and taper candle on the table are echoed by a sideboard here.</p>",
   "<p><strong>Quick tip:</strong> A short vase and a candlestick are enough.</p>"
  ],
  "key": "sdine-10"
 },
 {
  "n": 11,
  "title": "Choose Blue and White",
  "paras": [
   "<p>Blue and white reads classic in any season.</p>",
   "<p>A blue and white chandelier hangs over blue gingham slipcovered chairs here.</p>",
   "<p>Use gingham or checks on the chairs for a lived-in look.</p>"
  ],
  "key": "sdine-11"
 },
 {
  "n": 12,
  "title": "Add One Playful Object",
  "paras": [
   "<p><strong>All flowers and linen can start to feel like a showroom.</strong></p>",
   "<p>Pink and yellow tulips in glass vases share a table with a small bunny figurine here.</p>",
   "<p>Keep the object small, so it reads as a surprise.</p>"
  ],
  "key": "sdine-12"
 },
 {
  "n": 13,
  "title": "Let the Runner Hang Past the Ends",
  "paras": [
   "<p>A runner that stops flush looks too short.</p>",
   "<p>A green and white gingham runner drapes over the edge here, with a pitcher of small white flowers.</p>",
   "<p>Let it fall six to twelve inches past each end.</p>"
  ],
  "key": "sdine-13"
 },
 {
  "n": 14,
  "title": "Swap in Softer Dishes for Spring",
  "paras": [
   "<p>Pale dishes read lighter than winter stoneware.</p>",
   "<p>Pink and green plates, woven placemats and pink tulips sit in a bay window nook here. Even switching just the salad plates helps.</p>"
  ],
  "key": "sdine-14"
 },
 {
  "n": 15,
  "title": "Serve What the Runner Suggests",
  "paras": [
   "<p>A themed runner invites matching food.</p>",
   "<p>A lemon-print runner, yellow and white flowers and a board of bread are laid out here. Put citrus in a bowl, a pitcher or on a board.</p>"
  ],
  "key": "sdine-15"
 },
 {
  "n": 16,
  "title": "Keep the Centerpiece Plain on a Patterned Cloth",
  "paras": [
   "<p><strong>A busy cloth already decorates the table.</strong></p>",
   "<p>A pitcher of fresh flowers in one color sits on a vintage floral cloth here.</p>",
   "<p>Two competing patterns make the table feel noisy.</p>"
  ],
  "key": "sdine-16"
 },
 {
  "n": 17,
  "title": "Paint a Branch Mural Behind the Chairs",
  "paras": [
   "<p>Sometimes the boldest statement is on the wall.</p>",
   "<p>A hand-painted pink cherry blossom mural fills the wall above this table.</p>",
   "<p>It needs no water, and you can pair it with a simple table setting.</p>"
  ],
  "key": "sdine-17"
 },
 {
  "n": 18,
  "title": "Use Tall Vases with a Few Branches",
  "paras": [
   "<p>Height does the work that quantity usually does.</p>",
   "<p>Two tall vases of cherry blossom branches flank pink tapers on this table.</p>",
   "<p>Place one matching vase at each end for balance.</p>"
  ],
  "key": "sdine-18"
 },
 {
  "n": 19,
  "title": "Hang Flowers When the Table Is Full",
  "paras": [
   "<p>If there's no room left on the table, look up.</p>",
   "<p>A garland of faux wisteria hangs over a small dining corner with cane furniture here.</p>",
   "<p>Faux is the practical choice overhead, since fresh stems drop.</p>"
  ],
  "key": "sdine-19"
 },
 {
  "n": 20,
  "title": "Let a Single Branch Carry a Minimal Room",
  "paras": [
   "<p>Not every spring table needs a full arrangement. One flowering branch sits in a stone vase beneath a linear chandelier here.</p>",
   "<p><strong>Quick tip:</strong> In an uncluttered room, restraint reads as confidence.</p>"
  ],
  "key": "sdine-20"
 },
 {
  "n": 21,
  "title": "Hang the Fixture at the Right Height",
  "paras": [
   "<p>The correct height is thirty to thirty-four inches above the table.</p>",
   "<p>Two woven pendants hang over a long table beneath wood beams here.</p>",
   "<p>Hang them higher and the light washes out the ceiling instead of the table.</p>"
  ],
  "key": "sdine-21"
 },
 {
  "n": 22,
  "title": "Choose a Chandelier with Many Small Lights",
  "paras": [
   "<p><strong>Several small shades spread light down the table.</strong></p>",
   "<p>A multi-light globe chandelier hangs over a peach and pink floral centerpiece here.</p>",
   "<p>The even light flatters food and faces.</p>"
  ],
  "key": "sdine-22"
 },
 {
  "n": 23,
  "title": "Dress a Chandelier with Greenery",
  "paras": [
   "<p>Try wrapping the fixture you already own.</p>",
   "<p>A chandelier here is draped with pink and purple flowers and greenery over a rustic table.</p>",
   "<p>Secure stems with floral wire and keep fresh ones away from hot bulbs.</p>"
  ],
  "key": "sdine-23"
 },
 {
  "n": 24,
  "title": "Let the Pendant Set the Era",
  "paras": [
   "<p>One fixture can change a room's style more than almost anything.</p>",
   "<p>A scalloped milk-glass pendant hangs over blue chairs in this breakfast nook. A vintage-style shade pushes the nook toward cottage, even if everything else is simple.</p>"
  ],
  "key": "sdine-24"
 },
 {
  "n": 25,
  "title": "Soften a Dramatic Chandelier with Loose Flowers",
  "paras": [
   "<p>A sculptural fixture can feel cold in a hard-surfaced room.</p>",
   "<p>An alabaster chandelier hangs over a long wood table with a pitcher of yellow flowers here. Choose a loosely gathered bouquet underneath.</p>"
  ],
  "key": "sdine-25"
 },
 {
  "n": 26,
  "title": "Paint the Furniture First",
  "paras": [
   "<p><strong>Paint changes a room more than seasonal styling does.</strong></p>",
   "<p>A sage green table and chairs with blue gingham ties sit before a matching wall here.</p>",
   "<p>A muted color gives a plain wood set a new personality.</p>"
  ],
  "key": "sdine-26"
 },
 {
  "n": 27,
  "title": "Style the Console Like the Table",
  "paras": [
   "<p>A console deserves the same attention as the table.</p>",
   "<p>Pink roses and tapers sit under a round mirror on this console.</p>",
   "<p>Repeat the same vase shape or candle color from the table.</p>"
  ],
  "key": "sdine-27"
 },
 {
  "n": 28,
  "title": "Switch to Sheer Curtains",
  "paras": [
   "<p>Heavy drapes block the light spring is offering.</p>",
   "<p>Sheer embroidered curtains frame French doors opening to a garden here.</p>",
   "<p>Layer the sheers over a rod and hang them wide.</p>"
  ],
  "key": "sdine-28"
 },
 {
  "n": 29,
  "title": "Hang Botanical Prints",
  "paras": [
   "<p>Prints don't wilt.</p>",
   "<p>A gallery of framed botanical prints and hanging ferns brightens this nook.</p>",
   "<p>Mix frame sizes and subjects instead of matching everything.</p>"
  ],
  "key": "sdine-29"
 },
 {
  "n": 30,
  "title": "Anchor Hanging Plants into a Joist",
  "paras": [
   "<p>A watered pot is heavier than it looks. Macramé hangers hold trailing greenery before a window above a wood bench table here.</p>",
   "<p><strong>Quick tip:</strong> Find the joist with a stud finder and use a proper hook.</p>"
  ],
  "key": "sdine-30"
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
<p>A spring dining room comes together on the table, over it and around it.</p>
<p>Start with a centerpiece people can talk over, add soft light and let the room's windows and walls do the rest.</p>
<p>Here are 30 ideas, from flowers and candles to chandeliers and painted furniture, with the measurements that make them work.</p>
${photo("hero")}

<h2>Five Rules for a Spring Dining Room That Works</h2>
<p><strong>Keep centerpieces low or see-through.</strong> Under fourteen inches, or branches guests can look past.</p>
<p><strong>Repeat one color three times.</strong> Linens, flowers and one object make the table read as planned.</p>
<p><strong>Use real light.</strong> Tapers, dimmable chandeliers and open curtains beat a bright ceiling bulb.</p>
<p><strong>Limit pattern.</strong> A patterned cloth wants a plain centerpiece.</p>
<p><strong>Anchor anything hanging.</strong> Plants and fixtures need a joist, not just a nail.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Spring Dining Mistakes (and Fixes)</h2>
<p><strong>Tall, bulky arrangements.</strong> Trim stems or switch to branches so everyone can see across the table.</p>
<p><strong>Competing patterns.</strong> Choose either a bold cloth or a bold centerpiece, not both.</p>
<p><strong>Fixtures hung at the wrong height.</strong> Set pendants thirty to thirty-four inches above the tabletop.</p>
<p><strong>Forgetting the room.</strong> Style the sideboard and windows so the table doesn't stand alone.</p>
<p>You don't need to redo the whole room. A low arrangement, a repeated color and lighter curtains will change the feel, and the rest can wait until you want more.</p>
`;

module.exports = { body };
