// Body content for "32 Boho Spring Home Decor Ideas That Feel Light, Not Cluttered". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "boho-spring-home-decor-ideas";

const PHOTOS = {
 "bohos-01": {
  "w": 735,
  "h": 1017,
  "pin": "https://www.pinterest.com/pin/624452304625390678/",
  "label": "Let One Piece Do the Talking",
  "alt": "A boho living room with a round carved wood coffee table, a cream sectional with blush pillows, a macrame wall hanging, and woven pendant lights."
 },
 "hero": {
  "w": 735,
  "h": 1017,
  "pin": "https://www.pinterest.com/pin/624452304625390678/",
  "label": "Let One Piece Do the Talking",
  "alt": "A boho living room with a round carved wood coffee table, a cream sectional with blush pillows, a macrame wall hanging, and woven pendant lights."
 },
 "bohos-02": {
  "w": 1000,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/4609926892177350976/",
  "label": "Corral the Coffee Table in Threes",
  "alt": "A wood coffee table styled with three woven seagrass trays holding books, a small potted plant, and decorative objects, next to a white sofa."
 },
 "bohos-03": {
  "w": 1000,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/3096293489452014/",
  "label": "Trade Rust for Sage",
  "alt": "A cream sofa with sage green, floral, and textured knit pillows, a tan knit throw, and a pair of framed art pieces on the wall above."
 },
 "bohos-04": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/300967187626407433/",
  "label": "Keep the Console to Three Things",
  "alt": "An entryway with a rattan console table, a tall pampas grass arrangement, a round mirror, a woven basket, and a jute runner rug."
 },
 "bohos-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4597682731357912960/",
  "label": "Build a Vignette with Height Variation",
  "alt": "A wood side table styled with a glass vase wrapped in jute rope holding white flowering stems, a small bird figurine, and a woven basket."
 },
 "bohos-06": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1100707965216746534/",
  "label": "Hang Baskets Like Art",
  "alt": "A dining corner with a wood table, rattan chairs, a jute rug, and a wall arrangement of woven baskets and plates above a sideboard."
 },
 "bohos-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1759287349480044/",
  "label": "Dress the Table, Don't Cover It",
  "alt": "A dining table dressed with a macrame table runner and surrounded by rattan chairs, set on a round jute rug under a woven pendant light."
 },
 "bohos-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/634374297565816446/",
  "label": "Keep Rattan Pendants Away from Heat",
  "alt": "A kitchen with woven pendant lights over an island, open wood shelving, a macrame wall hanging, hanging plants, and rattan counter stools."
 },
 "bohos-09": {
  "w": 1080,
  "h": 1560,
  "pin": "https://www.pinterest.com/pin/961096376754107599/",
  "label": "Cap the Coffee Corner at Three Materials",
  "alt": "A kitchen corner coffee station with open wood shelves holding baskets and a pampas stem, hanging mugs, a cane-front cabinet, and a macrame hanging."
 },
 "bohos-10": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/263742121923892715/",
  "label": "Layer the Mantel in Three Heights",
  "alt": "A fireplace mantel styled with a tall pampas grass arrangement, framed art, a candle, a wood bead garland, terracotta pots, and a potted plant."
 },
 "bohos-11": {
  "w": 896,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/15551561209553621/",
  "label": "Let the Mirror Finish the Mantel",
  "alt": "A white brick fireplace mantel with a round mirror, woven baskets used as vases, a draped macrame garland, eucalyptus greenery, and pampas grass."
 },
 "bohos-12": {
  "w": 832,
  "h": 1248,
  "pin": "https://www.pinterest.com/pin/217439488256064018/",
  "label": "Fill the Firebox in Spring",
  "alt": "A white fireplace mantel with hydrangea stems and candles, and a woven basket filled with ferns and white flowering branches set on the hearth."
 },
 "bohos-13": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/327144360453762232/",
  "label": "Turn a Tiered Tray to Spring",
  "alt": "A wood tiered stand styled with ranunculus and baby's breath in white pitchers, pastel eggs in a bowl, and a draped pink napkin."
 },
 "bohos-14": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/464504149094627825/",
  "label": "Anchor the Coffee Table with Terracotta",
  "alt": "A wood bench coffee table styled with terracotta pots of succulents, a wood bead garland, tassels, and a candle on a diamond pattern rug."
 },
 "bohos-15": {
  "w": 736,
  "h": 1311,
  "pin": "https://www.pinterest.com/pin/706431891599564024/",
  "label": "Keep the Centerpiece Under Fourteen Inches",
  "alt": "A dining table set for spring with a macrame runner, woven placemats, terracotta pots of flowers down the center, and taper candles."
 },
 "bohos-16": {
  "w": 768,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/759419555961489863/",
  "label": "Give Dried Arrangements a Permanent Home",
  "alt": "A low wood dough bowl filled with dried pampas grass, palm fronds, eucalyptus, and thistle, set on a stack of books with a macrame coaster."
 },
 "bohos-17": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/645211084162008805/",
  "label": "Hang Bedroom Planters from the Joist",
  "alt": "A bedroom with a sage green accent wall, a macrame wall hanging and woven pendant light, hanging plants, a rattan headboard, and white bedding with a green throw."
 },
 "bohos-18": {
  "w": 1122,
  "h": 1402,
  "pin": "https://www.pinterest.com/pin/15621929953116074/",
  "label": "Hang Fiber Art in Place of a Frame",
  "alt": "A macrame wall hanging shaped like layered leaves in cream and green fiber, displayed on a plain wall beside a white vase."
 },
 "bohos-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/646970302809313399/",
  "label": "Cluster Planters at One Window",
  "alt": "A window with a cluster of hanging macrame planters holding trailing plants, backed by a sheer embroidered curtain."
 },
 "bohos-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/378232068727474308/",
  "label": "Stop at Three Hangers",
  "alt": "Three hanging macrame planters with trailing vine plants in front of a window with sheer curtains, beside an armchair and a lantern."
 },
 "bohos-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/107030928642851069/",
  "label": "Build a Corner That Does Nothing Else",
  "alt": "A rattan loveseat reading nook with cream pillows, a macrame moon hanging strung with lights, a macrame wall hanging, and a round rattan side table."
 },
 "bohos-22": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/1150740142338881665/",
  "label": "Place the Lamp Where the Light Falls on the Book",
  "alt": "A reading corner with a cream sofa, a blush pillow, a round rattan side table, a macrame wall hanging, a floor lamp, and a textured stucco wall."
 },
 "bohos-23": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/40602834138619473/",
  "label": "Turn the Windowsill Plant Weekly",
  "alt": "A windowsill styled with a trailing plant in a pot, a candle, a crystal, and books, beside a macrame wall hanging and a bench seat with a yellow throw."
 },
 "bohos-24": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/856950635396820084/",
  "label": "Break Up Baskets with Mirrors",
  "alt": "A wall arrangement of woven baskets, plates, and round mirrors above a console table with books, candles, and a tall pampas grass vase."
 },
 "bohos-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/829506825161937723/",
  "label": "Repeat the Same Basket Shape on Shelves",
  "alt": "A wall of open wood shelves lined with woven baskets, plates, trays, and terracotta pots of succulents in natural window light."
 },
 "bohos-26": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/1145673592743820658/",
  "label": "Find the Thread Before Hanging a Gallery",
  "alt": "A gallery wall of vintage-style botanical prints in gold and ornate frames, with candles and a stack of books on a table below."
 },
 "bohos-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/873909502721573982/",
  "label": "Check Humidity Tolerance for a Bathroom Plant",
  "alt": "A bathroom counter with a round mirror framed by a hanging plant, a woven tray holding a candle and small plants, brass fixtures, and a fringed hand towel."
 },
 "bohos-28": {
  "w": 800,
  "h": 1100,
  "pin": "https://www.pinterest.com/pin/3377768468823179/",
  "label": "Use a Ladder for Towels",
  "alt": "A leaning wood ladder used as a towel rack, holding rolled towels, small macrame plant hangers with a succulent, and a woven basket at its base."
 },
 "bohos-29": {
  "w": 784,
  "h": 1168,
  "pin": "https://www.pinterest.com/pin/41799102786673809/",
  "label": "Weatherproof Outdoor Macramé",
  "alt": "An outdoor porch with hanging macrame flower baskets, a peacock-back rattan chair with colorful pillows, terracotta potted plants, and string lights."
 },
 "bohos-30": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/1122100063467929801/",
  "label": "Rate the Anchor for a Person",
  "alt": "A sunroom corner with a hanging rattan egg chair with a pink cushion, potted ferns and monstera on the floor and hanging, a macrame wall hanging, and an exposed brick wall."
 },
 "bohos-31": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/1688918606241767/",
  "label": "Choose Rattan for Sunny Rooms",
  "alt": "A bright bay window conservatory with rattan swivel chairs, hanging plant baskets, a faux fur rug, and large windows."
 },
 "bohos-32": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/4610067652370778432/",
  "label": "Tack the Stair Runner at Every Step",
  "alt": "A staircase lined with woven baskets and macrame hangings along the wall, a patterned runner on the stairs, floor poufs, and pendant lights."
 }
};

const IDEAS = [
 {
  "n": 1,
  "title": "Let One Piece Do the Talking",
  "paras": [
   "<p>A boho living room feels calm when one piece carries the craftsmanship.</p>",
   "<p>A round carved wood coffee table sits before a cream sectional with blush pillows here.</p>",
   "<p>Keep the sofa and walls simple around it.</p>"
  ],
  "key": "bohos-01"
 },
 {
  "n": 2,
  "title": "Corral the Coffee Table in Threes",
  "paras": [
   "<p><strong>Catch-alls look styled when they sit in baskets.</strong></p>",
   "<p>Three seagrass trays hold books and a small plant on this wood coffee table.</p>",
   "<p>Use different sizes and keep one for remotes and coasters.</p>"
  ],
  "key": "bohos-02"
 },
 {
  "n": 3,
  "title": "Trade Rust for Sage",
  "paras": [
   "<p>Spring is when the deep rust pillows go into storage.</p>",
   "<p>Sage, floral and knit pillows with a tan throw sit on a cream sofa here.</p>",
   "<p>Sage reads boho without the weight of autumn.</p>"
  ],
  "key": "bohos-03"
 },
 {
  "n": 4,
  "title": "Keep the Console to Three Things",
  "paras": [
   "<p>Height, art and one living or textural piece finish a console.</p>",
   "<p>A rattan console holds tall pampas grass under a round mirror here. The pampas adds height without blocking the mirror.</p>"
  ],
  "key": "bohos-04"
 },
 {
  "n": 5,
  "title": "Build a Vignette with Height Variation",
  "paras": [
   "<p>Height does most of the work in a side-table vignette.</p>",
   "<p>A jute-wrapped glass vase with white stems sits on a wood side table here. Put a lamp at the back, tall stems just in front and a small object beside them.</p>"
  ],
  "key": "bohos-05"
 },
 {
  "n": 6,
  "title": "Hang Baskets Like Art",
  "paras": [
   "<p><strong>A basket wall follows the same rules as a gallery wall.</strong></p>",
   "<p>Woven baskets decorate the wall of a dining corner with rattan chairs and a jute rug here.</p>",
   "<p>Start with the largest at eye level and build outward in a loose triangle.</p>"
  ],
  "key": "bohos-06"
 },
 {
  "n": 7,
  "title": "Dress the Table, Don't Cover It",
  "paras": [
   "<p>A macramé runner breaks up the table without hiding the grain.</p>",
   "<p>A macramé runner stretches across a dining table surrounded by rattan chairs here.</p>",
   "<p>Let the fringe hang a few inches past each edge.</p>"
  ],
  "key": "bohos-07"
 },
 {
  "n": 8,
  "title": "Keep Rattan Pendants Away from Heat",
  "paras": [
   "<p>Woven shades scorch and discolor faster than you'd think.</p>",
   "<p>Woven pendants hang over a kitchen island with open shelving here.</p>",
   "<p>Keep the shade at least twelve inches from any hood or heat source.</p>"
  ],
  "key": "bohos-08"
 },
 {
  "n": 9,
  "title": "Cap the Coffee Corner at Three Materials",
  "paras": [
   "<p>Wood, cane and one woven texture is the limit.</p>",
   "<p>Open shelves hold baskets and a pampas stem above a cane-front cabinet here.</p>",
   "<p>Fill the shelf with ceramics and little else.</p>"
  ],
  "key": "bohos-09"
 },
 {
  "n": 10,
  "title": "Layer the Mantel in Three Heights",
  "paras": [
   "<p>Back, middle and front layers make a mantel look full. A tall pampas stem, framed art and a candle sit along the mantel here.</p>",
   "<p><strong>Quick tip:</strong> Put the tall piece at the back, a frame in the middle and small items in front.</p>"
  ],
  "key": "bohos-10"
 },
 {
  "n": 11,
  "title": "Let the Mirror Finish the Mantel",
  "paras": [
   "<p>Keep garlands a safe distance from candles.</p>",
   "<p>A round mirror hangs above woven baskets used as vases and a draped macramé piece on this brick mantel.</p>",
   "<p>Hang the mirror four to six inches above the mantel.</p>"
  ],
  "key": "bohos-11"
 },
 {
  "n": 12,
  "title": "Fill the Firebox in Spring",
  "paras": [
   "<p><strong>An unused fireplace needs attention too.</strong></p>",
   "<p>Hydrangeas and candles top the mantel, while a woven basket of ferns fills the firebox here.</p>",
   "<p>Pack the basket with ferns and flowering branches.</p>"
  ],
  "key": "bohos-12"
 },
 {
  "n": 13,
  "title": "Turn a Tiered Tray to Spring",
  "paras": [
   "<p>Swap candles and pinecones for pastel eggs and fresh stems.</p>",
   "<p>A wood tiered stand holds ranunculus and baby's breath in white pitchers here.</p>",
   "<p>Put the tallest pitcher at the back of the top tier.</p>"
  ],
  "key": "bohos-13"
 },
 {
  "n": 14,
  "title": "Anchor the Coffee Table with Terracotta",
  "paras": [
   "<p>Natural clay works with every spring palette.</p>",
   "<p>Terracotta pots of succulents, a wood bead garland and tassels sit on a bench coffee table here. Group two or three pots of different heights.</p>"
  ],
  "key": "bohos-14"
 },
 {
  "n": 15,
  "title": "Keep the Centerpiece Under Fourteen Inches",
  "paras": [
   "<p>Guests should see each other across the table.</p>",
   "<p>Terracotta pots of flowers run down the center of a table set with a macramé runner here. Repeat the same pot with a different flower in each.</p>"
  ],
  "key": "bohos-15"
 },
 {
  "n": 16,
  "title": "Give Dried Arrangements a Permanent Home",
  "paras": [
   "<p><strong>A dried arrangement can live in a room all year.</strong></p>",
   "<p>A low wood bowl holds pampas, palm fronds, eucalyptus and thistle here.</p>",
   "<p>Use a wide, low bowl rather than a tall vase.</p>"
  ],
  "key": "bohos-16"
 },
 {
  "n": 17,
  "title": "Hang Bedroom Planters from the Joist",
  "paras": [
   "<p>Wet soil weighs more than the hanger suggests.</p>",
   "<p>A macramé wall hanging, a woven pendant and a hanging planter decorate this bedroom with a sage accent wall.</p>",
   "<p>Use a stud finder with a joist setting.</p>"
  ],
  "key": "bohos-17"
 },
 {
  "n": 18,
  "title": "Hang Fiber Art in Place of a Frame",
  "paras": [
   "<p>Fiber adds texture a print can't.</p>",
   "<p>A macramé wall hanging shaped like layered leaves in cream and green hangs on a plain wall here.</p>",
   "<p>Use it where you want warmth without another photo.</p>"
  ],
  "key": "bohos-18"
 },
 {
  "n": 19,
  "title": "Cluster Planters at One Window",
  "paras": [
   "<p>Repetition makes a plant wall look styled.</p>",
   "<p>Several macramé planters with trailing vines hang before a sheer curtain here.</p>",
   "<p>Stagger their lengths.</p>"
  ],
  "key": "bohos-19"
 },
 {
  "n": 20,
  "title": "Stop at Three Hangers",
  "paras": [
   "<p>Three planters feature the window without blocking light. Three macramé planters with trailing vines hang before a sheer-curtained window here.</p>",
   "<p><strong>Quick tip:</strong> Pothos and string of pearls both do well hanging.</p>"
  ],
  "key": "bohos-20"
 },
 {
  "n": 21,
  "title": "Build a Corner That Does Nothing Else",
  "paras": [
   "<p>Every boho home needs one corner that only holds a chair and light.</p>",
   "<p>A rattan loveseat with cream pillows and a macramé moon strung with lights fills this reading nook.</p>",
   "<p>Add a woven throw and a small side table.</p>"
  ],
  "key": "bohos-21"
 },
 {
  "n": 22,
  "title": "Place the Lamp Where the Light Falls on the Book",
  "paras": [
   "<p><strong>Choose the lamp spot for the page, not the outlet.</strong></p>",
   "<p>A cream sofa, a blush pillow, a rattan side table and a macramé hanging make up this reading corner.</p>",
   "<p>Place the lamp slightly behind and beside your shoulder.</p>"
  ],
  "key": "bohos-22"
 },
 {
  "n": 23,
  "title": "Turn the Windowsill Plant Weekly",
  "paras": [
   "<p>A quarter turn keeps trailing plants from growing lopsided.</p>",
   "<p>A trailing plant, a candle, a crystal and books sit on this windowsill.</p>",
   "<p>Stack a few books under a small pot to vary the heights.</p>"
  ],
  "key": "bohos-23"
 },
 {
  "n": 24,
  "title": "Break Up Baskets with Mirrors",
  "paras": [
   "<p>Mirrors bounce light back and relieve a wall of brown circles.</p>",
   "<p>Baskets, plates and round mirrors share a wall above a console table with books here. Vary the diameters.</p>"
  ],
  "key": "bohos-24"
 },
 {
  "n": 25,
  "title": "Repeat the Same Basket Shape on Shelves",
  "paras": [
   "<p>Repetition makes open shelves look designed.</p>",
   "<p>Woven baskets, plates and trays fill open wood shelves with terracotta pots here. Leave some space empty.</p>"
  ],
  "key": "bohos-25"
 },
 {
  "n": 26,
  "title": "Find the Thread Before Hanging a Gallery",
  "paras": [
   "<p><strong>Without a theme, a gallery wall looks like leftovers.</strong></p>",
   "<p>Vintage botanical prints in gold, ornate frames cover this wall with candles and a plant below.</p>",
   "<p>Match the mats, the theme or the frame finish.</p>"
  ],
  "key": "bohos-26"
 },
 {
  "n": 27,
  "title": "Check Humidity Tolerance for a Bathroom Plant",
  "paras": [
   "<p>Steam rules out many plants.</p>",
   "<p>A hanging plant frames a round mirror above a woven tray with a candle here.</p>",
   "<p>Pothos and most ferns handle bathroom humidity well.</p>"
  ],
  "key": "bohos-27"
 },
 {
  "n": 28,
  "title": "Use a Ladder for Towels",
  "paras": [
   "<p>A leaning ladder gives storage without built-in shelves.</p>",
   "<p>A wood ladder holds rolled towels and small macramé plant hangers here.</p>",
   "<p>Roll towels rather than folding them flat.</p>"
  ],
  "key": "bohos-28"
 },
 {
  "n": 29,
  "title": "Weatherproof Outdoor Macramé",
  "paras": [
   "<p>Cotton rope fades and rots outside in a season or two.</p>",
   "<p>Hanging macramé baskets and a rattan chair with colorful pillows fill this porch.</p>",
   "<p>Choose polyester or treated jute for outdoors.</p>"
  ],
  "key": "bohos-29"
 },
 {
  "n": 30,
  "title": "Rate the Anchor for a Person",
  "paras": [
   "<p>Never hang a chair from a planter anchor. A rattan egg chair with a pink cushion hangs in a sunroom corner with ferns and a monstera.</p>",
   "<p><strong>Quick tip:</strong> Use a ceiling mount rated for at least 300 pounds, set into a joist.</p>"
  ],
  "key": "bohos-30"
 },
 {
  "n": 31,
  "title": "Choose Rattan for Sunny Rooms",
  "paras": [
   "<p>Woven furniture fades less than upholstery.</p>",
   "<p>Rattan swivel chairs, hanging baskets and a faux fur rug fill this bay window room.</p>",
   "<p>Add soft cushions you can wash.</p>"
  ],
  "key": "bohos-31"
 },
 {
  "n": 32,
  "title": "Tack the Stair Runner at Every Step",
  "paras": [
   "<p><strong>A loose runner on stairs is a fall risk.</strong></p>",
   "<p>A patterned runner and baskets and macramé along the wall decorate this staircase.</p>",
   "<p>Fix the runner at every step and keep wall items out of the walkway.</p>"
  ],
  "key": "bohos-32"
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
<p>Boho decor looks best when it's edited.</p>
<p>Pick a few natural materials, repeat them room to room and give each space one standout piece.</p>
<p>These 32 ideas bring in spring with woven textures, plants and soft color, with the safety notes for anything you hang.</p>
${photo("hero")}

<h2>Five Rules for Boho Spring Decor That Stays Fresh</h2>
<p><strong>Limit materials to three.</strong> Wood, cane and one woven texture is plenty per corner.</p>
<p><strong>Group in odd numbers.</strong> Three baskets or pots look styled; four look scattered.</p>
<p><strong>Swap heavy tones out.</strong> Replace rust and burnt orange with sage, cream and blush.</p>
<p><strong>Give every room one hero piece.</strong> Let it speak and keep the rest plain.</p>
<p><strong>Anchor what hangs.</strong> Planters, chairs and shelves need joists, not drywall alone.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Boho Spring Mistakes (and Fixes)</h2>
<p><strong>Mixing too many textures.</strong> Pull back to three materials and repeat them.</p>
<p><strong>Hanging heavy plants on drywall.</strong> Find a joist and use a proper hook.</p>
<p><strong>Leaving fringe near flames.</strong> Keep macramé and garlands away from candles.</p>
<p><strong>Using indoor cord outside.</strong> Choose polyester or treated jute for porches.</p>
<p>Boho spring is about breathing room. Choose one hero piece per space, keep the palette soft and let the plants add the color.</p>
`;

module.exports = { body };
