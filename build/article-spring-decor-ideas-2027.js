// Body content for "35 Spring Decor Ideas for 2027 That Feel Fresh, Not Fussy". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "spring-decor-ideas-2027";
const PRODUCT_DIR = "spring-decor-ideas-2027-products";

const PHOTOS = {
 "spring-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/3518505954769601/",
  "label": "Start Spring with Sheer Curtains",
  "alt": "Bright living room with sheer curtains, a pastel sofa and tulips"
 },
 "spring-02": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/4785143351033256/",
  "label": "Use Pastels in Small Doses",
  "alt": "Sofa with pastel pillows, tulips and a bunny figure in a basket"
 },
 "spring-03": {
  "w": 1152,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/645211084161992927/",
  "label": "Let a Floral Rug Set the Palette",
  "alt": "Living room with a pink floral rug, a round wood table and peonies"
 },
 "spring-04": {
  "w": 736,
  "h": 1288,
  "pin": "https://www.pinterest.com/pin/4606901043479516736/",
  "label": "Mix Lavender, Sage and Pink",
  "alt": "White sofa with round pastel cushions, lavender and a wood coffee table"
 },
 "spring-05": {
  "w": 576,
  "h": 905,
  "pin": "https://www.pinterest.com/pin/3518505955606284/",
  "label": "Corral Small Vases on a Tray",
  "alt": "Coffee table with pastel pillows, tulips and floral candles"
 },
 "spring-06": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/5911043262394660/",
  "label": "Hang Botanical Prints in a Grid",
  "alt": "Cottage living room with botanical prints above a wooden sofa"
 },
 "spring-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/384283780726762154/",
  "label": "Top a Woven Tray with Tulips and a Cloche",
  "alt": "Rattan tray with orange tulips, books and a glass cloche"
 },
 "spring-08": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/14777505023106566/",
  "label": "Mix Stems in One Loose Bouquet",
  "alt": "Round tray with tulips, branches and quail eggs on a marble table"
 },
 "spring-09": {
  "w": 735,
  "h": 985,
  "pin": "https://www.pinterest.com/pin/969329519826858622/",
  "label": "Add Scent to the Tray",
  "alt": "Rattan tray with peach roses, a candle and a reed diffuser"
 },
 "spring-10": {
  "w": 800,
  "h": 1203,
  "pin": "https://www.pinterest.com/pin/70437487283721/",
  "label": "Pair a Ginger Jar with Orange Blooms",
  "alt": "Glass coffee table with a blue-and-white jar of orange flowers"
 },
 "spring-11": {
  "w": 1024,
  "h": 1542,
  "pin": "https://www.pinterest.com/pin/240238961370298544/",
  "label": "Put Dried Lavender on the Sideboard",
  "alt": "Wood tray with lavender, a donut vase and candles on a sideboard"
 },
 "spring-12": {
  "w": 736,
  "h": 1309,
  "pin": "https://www.pinterest.com/pin/1100145015261936684/",
  "label": "Keep a Coffee Tray in One Color Family",
  "alt": "Round tray with a green vase, a candle and a matcha cup"
 },
 "spring-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/922393567465701782/",
  "label": "Line Up Colored Glass Vases",
  "alt": "Amber, blue, pink and green glass vases on a console table"
 },
 "spring-14": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/4593108743503615040/",
  "label": "Pair Baby's Breath with Blue-and-White",
  "alt": "Blue-and-white vase with white flowers on a marble mantel"
 },
 "spring-15": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/337699672081905314/",
  "label": "Choose Dried Stems for Zero Upkeep",
  "alt": "Stone vase with dried grass and olive branches on a stool"
 },
 "spring-16": {
  "w": 768,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/568860996707158928/",
  "label": "Use Baskets as Vases",
  "alt": "Wicker baskets with daisies on a white mantel"
 },
 "spring-17": {
  "w": 736,
  "h": 1312,
  "pin": "https://www.pinterest.com/pin/438889926209546706/",
  "label": "Layer Three Greens in a Sage Bedroom",
  "alt": "Bedroom with a sage wall, green bedding and a chunky knit blanket"
 },
 "spring-18": {
  "w": 896,
  "h": 1344,
  "pin": "https://www.pinterest.com/pin/633387443809659/",
  "label": "Brighten the Bed with Buttery Yellow",
  "alt": "Bedroom with a pale yellow wall and linen bedding"
 },
 "spring-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1107533733411563576/",
  "label": "Hang Lace to Keep the Light",
  "alt": "Bedroom with a yellow wall, lace curtain and daisies"
 },
 "spring-20": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/323203710781299413/",
  "label": "Pull a Throw Color from the Quilt",
  "alt": "Bed with a floral quilt and a green knit throw"
 },
 "spring-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/829506825160483160/",
  "label": "Add a Gallery Wall over the Headboard",
  "alt": "Bedroom with blush bedding, a gallery wall and tulips"
 },
 "spring-22": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1111122539354464326/",
  "label": "Choose a Small Floral on Cream",
  "alt": "Bed with a wildflower duvet and a knit throw"
 },
 "spring-23": {
  "w": 667,
  "h": 1000,
  "pin": "https://www.pinterest.com/pin/985231164737308/",
  "label": "Style Open Shelves with Floral Plates",
  "alt": "Kitchen shelves with floral plates, white bowls and flowers"
 },
 "spring-24": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/351912467278590/",
  "label": "Swap Dish Towels for Pastels",
  "alt": "Kitchen with pastel towels on a brass rail and lemons in a bowl"
 },
 "spring-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1118159413765050163/",
  "label": "Keep the Island to One Arrangement",
  "alt": "Kitchen island with tulips, lemons and pastel plaid towels"
 },
 "spring-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/995225217692084497/",
  "label": "Style a Console Near the Door",
  "alt": "Entry console with tulips, baskets and botanical prints"
 },
 "spring-27": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/117938083989314363/",
  "label": "Mount a Hook Rail",
  "alt": "Entry table with a Hello Spring sign, hooks and tulips"
 },
 "spring-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/879046421043020389/",
  "label": "Use Branches for Height",
  "alt": "Entry with a round mirror and cherry blossom branches"
 },
 "spring-29": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/48906345948862459/",
  "label": "Hang a Pastel Wreath on a Dark Door",
  "alt": "Grapevine wreath with eucalyptus and pink flowers on a dark door"
 },
 "spring-30": {
  "w": 736,
  "h": 1472,
  "pin": "https://www.pinterest.com/pin/28358672651102898/",
  "label": "Refresh the Bathroom in Ten Minutes",
  "alt": "Bathroom with tulips, a basket of pastel towels and floral art"
 },
 "spring-31": {
  "w": 900,
  "h": 1349,
  "pin": "https://www.pinterest.com/pin/567031409338969630/",
  "label": "Lay a Narrow Greenery Runner",
  "alt": "Dining table with a greenery runner, candles and linen napkins"
 },
 "spring-32": {
  "w": 736,
  "h": 1051,
  "pin": "https://www.pinterest.com/pin/330381322688064449/",
  "label": "Ground a Pastel Table with Black Candlesticks",
  "alt": "Dining table with a bouquet, black candlesticks and rattan placemats"
 },
 "spring-33": {
  "w": 1340,
  "h": 1785,
  "pin": "https://www.pinterest.com/pin/421719952630627195/",
  "label": "Set a Round Garden Party Table",
  "alt": "Round table with a floral cloth, rose bouquet and pink glasses"
 },
 "spring-34": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/675047431693134104/",
  "label": "Style the Counter with a Tray",
  "alt": "Kitchen counter with a flower bouquet, a candle and fruit on a stone tray"
 },
 "spring-35": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1031113277205000298/",
  "label": "Hang a Woven Pendant over the Table",
  "alt": "Rattan pendant light over a wood table with an olive branch"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/3518505954769601/",
  "label": "Start Spring with Sheer Curtains",
  "alt": "Bright living room with sheer curtains, a pastel sofa and tulips"
 }
};

const PRODUCTS = {
 "spring-01": [],
 "spring-02": [],
 "spring-03": [],
 "spring-04": [],
 "spring-05": [],
 "spring-06": [],
 "spring-07": [],
 "spring-08": [],
 "spring-09": [],
 "spring-10": [],
 "spring-11": [],
 "spring-12": [],
 "spring-13": [],
 "spring-14": [],
 "spring-15": [],
 "spring-16": [],
 "spring-17": [],
 "spring-18": [],
 "spring-19": [],
 "spring-20": [],
 "spring-21": [],
 "spring-22": [],
 "spring-23": [],
 "spring-24": [],
 "spring-25": [],
 "spring-26": [],
 "spring-27": [],
 "spring-28": [],
 "spring-29": [],
 "spring-30": [],
 "spring-31": [],
 "spring-32": [],
 "spring-33": [],
 "spring-34": [],
 "spring-35": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Start Spring with Sheer Curtains",
  "paras": [
   "Light is the first spring decor.",
   "Sheers, a pastel sofa and tulips brighten this living room before any other change.",
   "Hang sheers 4 to 6 inches above the window and the room lifts at once.",
   "Pair a tall branch arrangement on a side table with a lower bunch of tulips on the coffee table."
  ],
  "key": "spring-01"
 },
 {
  "n": 2,
  "title": "Use Pastels in Small Doses",
  "paras": [
   "<p><strong>Pastels look sweet only when there is too much of them.</strong> Pastel pillows, tulips and a bunny figure in a basket dress this sofa.</p>",
   "Stick to three pillows, one throw and one bouquet.",
   "Pair a single figure with something real, like eggs in a basket or a small plant."
  ],
  "key": "spring-02"
 },
 {
  "n": 3,
  "title": "Let a Floral Rug Set the Palette",
  "paras": [
   "A patterned rug can do all the color work.",
   "A pink floral rug anchors this living room, with a round wood table and peonies on top.",
   "<ul><li>Choose one with a pink and cream border and keep the sofa and walls neutral.</li><li>Pick a size that reaches under the front legs of the sofa, about 8 by 10 feet in most rooms.</li></ul>"
  ],
  "key": "spring-03"
 },
 {
  "n": 4,
  "title": "Mix Lavender, Sage and Pink",
  "paras": [
   "Lavender stems are cheap and last for weeks.",
   "A white sofa with round pastel cushions and lavender in a vase fills this room.",
   "Repeat the vase color in a single pillow. Choose round cushions in two sizes so they look collected, not matched."
  ],
  "key": "spring-04"
 },
 {
  "n": 5,
  "title": "Corral Small Vases on a Tray",
  "paras": [
   "A tray makes a coffee table look styled, not scattered.",
   "Tulips, pastel pillows and floral candles share this table.",
   "<p><strong>Quick tip:</strong> Use three heights: a tall bouquet, a medium pitcher and a short candle.</p>",
   "Leave the rest of the table clear."
  ],
  "key": "spring-05"
 },
 {
  "n": 6,
  "title": "Hang Botanical Prints in a Grid",
  "paras": [
   "Four botanical prints are spring decor you can leave up all year. A cottage living room here has a grid of prints above a wooden sofa.",
   "Use matching frames and hang them 2 inches apart.",
   "A rattan pendant ties the wood and weave together."
  ],
  "key": "spring-06"
 },
 {
  "n": 7,
  "title": "Top a Woven Tray with Tulips and a Cloche",
  "paras": [
   "Tulips keep growing after you cut them, which makes arranging easy.",
   "Orange tulips, books and a glass cloche sit on this rattan tray. Trim an inch and stand the stems in cool water for a fuller bouquet.",
   "A cloche over a few small eggs or a figure adds a quiet focal point."
  ],
  "key": "spring-07"
 },
 {
  "n": 8,
  "title": "Mix Stems in One Loose Bouquet",
  "paras": [
   "Several types of stems look natural together.",
   "Tulips, branches and quail eggs share a round tray on this marble table.",
   "<ul><li>Combine tulips, ranunculus and branches for a wild feel.</li><li>Keep eggs and candles at the edge so the flowers stay the center.</li></ul>"
  ],
  "key": "spring-08"
 },
 {
  "n": 9,
  "title": "Add Scent to the Tray",
  "paras": [
   "<p><strong>Spring decor can be smelled as well as seen.</strong> Peach roses, a candle and a reed diffuser sit on this rattan tray.</p>",
   "<ul><li>Choose a light scent such as linen or citrus.</li><li>Heavy florals compete with real flowers.</li></ul>"
  ],
  "key": "spring-09"
 },
 {
  "n": 10,
  "title": "Pair a Ginger Jar with Orange Blooms",
  "paras": [
   "A blue and white jar is a classic spring vase. Orange flowers add contrast on this glass coffee table.",
   "A wooden tray adds warmth and a place to set things down. The jar does the pattern, so keep the rest plain."
  ],
  "key": "spring-10"
 },
 {
  "n": 11,
  "title": "Put Dried Lavender on the Sideboard",
  "paras": [
   "Dried lavender lasts all season.",
   "A bud vase of lavender, a donut vase and candles sit on this wood tray.",
   "Group a few stems with a pillar candle.",
   "A round mirror behind the tray doubles the glow and the greenery."
  ],
  "key": "spring-11"
 },
 {
  "n": 12,
  "title": "Keep a Coffee Tray in One Color Family",
  "paras": [
   "<p><strong>A single color family keeps a tray calm.</strong> A green vase, a candle and a matcha cup share this round tray.</p>",
   "Choose two ceramics in slightly different greens and add a white flower.",
   "Stack two books under the vase to give it height."
  ],
  "key": "spring-12"
 },
 {
  "n": 13,
  "title": "Line Up Colored Glass Vases",
  "paras": [
   "Colored glass adds spring color quickly.",
   "Amber, blue, pink and green vases stand together on this console.",
   "<ul><li>Group four of different heights and fill only one with flowers.</li><li>Keep the surrounding decor neutral so the colors stand out.</li></ul>"
  ],
  "key": "spring-13"
 },
 {
  "n": 14,
  "title": "Pair Baby's Breath with Blue-and-White",
  "paras": [
   "A bouquet of baby's breath and a few blue stems costs under $10.",
   "This blue-and-white vase on a marble mantel holds white flowers.",
   "Pair it with patterned porcelain for a traditional look. Trim stems to half the height of the vase so the shape holds."
  ],
  "key": "spring-14"
 },
 {
  "n": 15,
  "title": "Choose Dried Stems for Zero Upkeep",
  "paras": [
   "Dried stems are the spring decor you will not throw out in two weeks.",
   "Pampas grass and olive branches stand in a stone vase on this stool.",
   "<p><strong>Quick tip:</strong> Mix grass with olive in a matte vase and set it on stacked books beside a candle.</p>",
   "Dust the stems with a hair dryer on low."
  ],
  "key": "spring-15"
 },
 {
  "n": 16,
  "title": "Use Baskets as Vases",
  "paras": [
   "A basket can be a vase if you add a liner. Wicker baskets of daisies line this white mantel.",
   "Slip a glass jar inside each so the water stays put.",
   "Group three in different sizes and add a stack of small bowls for balance."
  ],
  "key": "spring-16"
 },
 {
  "n": 17,
  "title": "Layer Three Greens in a Sage Bedroom",
  "paras": [
   "Sage is the easiest spring bedroom color.",
   "A sage wall, green bedding and a chunky knit blanket fill this room. Keep walls soft and layer bedding in three greens from light to deep.",
   "Choose a cotton knit. Wool feels heavy by April."
  ],
  "key": "spring-17"
 },
 {
  "n": 18,
  "title": "Brighten the Bed with Buttery Yellow",
  "paras": [
   "Yellow lifts a room more than any other spring color.",
   "A pale yellow wall and linen bedding fill this bedroom.",
   "<ul><li>Use a creamy shade on the wall or just on the bedding.</li><li>Linen softens with each wash, so buy a set you will use all season.</li></ul>"
  ],
  "key": "spring-18"
 },
 {
  "n": 19,
  "title": "Hang Lace to Keep the Light",
  "paras": [
   "<p><strong>A lace curtain gives privacy without blocking the sun.</strong> A yellow wall, lace curtain and daisies make this bedroom.</p>",
   "<ul><li>Hang it on a thin rod so it flutters when the window is open.</li><li>Change the daisy water daily.</li></ul>"
  ],
  "key": "spring-19"
 },
 {
  "n": 20,
  "title": "Pull a Throw Color from the Quilt",
  "paras": [
   "A floral quilt is spring in a single piece. This bed has a floral quilt and a green knit throw.",
   "Pick a throw in a color from the pattern so it looks pulled together. Frame a few small prints in matching frames to carry the pattern up the wall."
  ],
  "key": "spring-20"
 },
 {
  "n": 21,
  "title": "Add a Gallery Wall over the Headboard",
  "paras": [
   "A gallery wall makes the headboard wall feel finished.",
   "Blush bedding, a gallery wall and tulips make up this bedroom.",
   "Use white and light wood frames and mix floral prints with simple line art.",
   "Keep a fresh bunch of tulips on the nightstand each week."
  ],
  "key": "spring-21"
 },
 {
  "n": 22,
  "title": "Choose a Small Floral on Cream",
  "paras": [
   "<p><strong>A small-scale floral reads as a pattern from a distance and a texture up close.</strong> This bed has a wildflower duvet and a knit throw.</p>",
   "Go with a cream ground, not white.",
   "Pair it with one solid sage pillow and a jute rug."
  ],
  "key": "spring-22"
 },
 {
  "n": 23,
  "title": "Style Open Shelves with Floral Plates",
  "paras": [
   "A few patterned plates make open shelves look styled.",
   "Floral plates, white bowls and flowers fill these kitchen shelves.",
   "<ul><li>Stand two plates on edge behind stacks of white bowls.</li><li>Keep daily dishes within reach and the pretty ones up high.</li></ul>"
  ],
  "key": "spring-23"
 },
 {
  "n": 24,
  "title": "Swap Dish Towels for Pastels",
  "paras": [
   "Towels are the cheapest spring swap.",
   "Pastel striped towels hang on a brass rail here, with lemons in a bowl.",
   "Wash new towels before use, since the first wash removes the finish and makes them absorbent. Lemons add color for pennies."
  ],
  "key": "spring-24"
 },
 {
  "n": 25,
  "title": "Keep the Island to One Arrangement",
  "paras": [
   "A kitchen island needs one flower arrangement and nothing else.",
   "Tulips, lemons and pastel plaid towels sit on this island.",
   "<p><strong>Quick tip:</strong> Use a clear vase so you can watch the water level.</p>",
   "Fold two towels over the edge for color and keep fruit in a bowl nearby."
  ],
  "key": "spring-25"
 },
 {
  "n": 26,
  "title": "Style a Console Near the Door",
  "paras": [
   "A console near the door sets the mood for the rest of the house. Tulips, baskets and botanical prints dress this entry console.",
   "Keep baskets underneath for shoes and throws.",
   "Add three framed prints, a lamp and a bouquet, and stop."
  ],
  "key": "spring-26"
 },
 {
  "n": 27,
  "title": "Mount a Hook Rail",
  "paras": [
   "A hook rail makes an entry work.",
   "A Hello Spring sign, hooks and tulips fill this entry table. Mount four hooks about 60 inches from the floor.",
   "A low wire basket under the bench holds slippers or shoes."
  ],
  "key": "spring-27"
 },
 {
  "n": 28,
  "title": "Use Branches for Height",
  "paras": [
   "Branches give height without bulk.",
   "Cherry blossom branches stand by a round mirror in this entry.",
   "<ul><li>Cut a few cherry or forsythia stems and place them in a tall vase.</li><li>Hang the mirror opposite a window to bounce light into the hall.</li></ul>"
  ],
  "key": "spring-28"
 },
 {
  "n": 29,
  "title": "Hang a Pastel Wreath on a Dark Door",
  "paras": [
   "<p><strong>A dark door makes a pastel wreath stand out.</strong> A grapevine wreath with eucalyptus and pink flowers hangs on this door.</p>",
   "<ul><li>Choose a grapevine base with eucalyptus and soft pink blooms.</li><li>Use an over-the-door hook and keep it out of direct rain.</li></ul>"
  ],
  "key": "spring-29"
 },
 {
  "n": 30,
  "title": "Refresh the Bathroom in Ten Minutes",
  "paras": [
   "A bathroom can get a spring refresh quickly. Tulips, a basket of pastel towels and floral art fill this bathroom.",
   "Swap towels for pastels and put a bunch of tulips by the sink. Keep rolled hand towels in a basket under the vanity for guests."
  ],
  "key": "spring-30"
 },
 {
  "n": 31,
  "title": "Lay a Narrow Greenery Runner",
  "paras": [
   "A greenery runner makes a table look set without effort.",
   "Olive branches, pillar candles and linen napkins dress this dining table.",
   "Lay a few branches down the center and add candles at different heights.",
   "Keep the runner about 12 inches wide so guests can reach across."
  ],
  "key": "spring-31"
 },
 {
  "n": 32,
  "title": "Ground a Pastel Table with Black Candlesticks",
  "paras": [
   "<p><strong>Black candlesticks keep a pastel table from feeling sweet.</strong> A bouquet, black tapers and rattan placemats set this table.</p>",
   "Use tall tapers and a white vase.",
   "Rattan adds texture, and linen napkins look relaxed."
  ],
  "key": "spring-32"
 },
 {
  "n": 33,
  "title": "Set a Round Garden Party Table",
  "paras": [
   "A round table is friendlier for conversation.",
   "A floral cloth, a rose bouquet and pink glasses dress this round table.",
   "<ul><li>Keep the centerpiece low enough to see across.</li><li>Pink glassware and brass candlesticks make it feel dressy for an afternoon.</li></ul>"
  ],
  "key": "spring-33"
 },
 {
  "n": 34,
  "title": "Style the Counter with a Tray",
  "paras": [
   "A tray defines a styled counter.",
   "A peony bouquet, a candle and fruit sit on this stone tray.",
   "Put a bouquet, a candle and a bowl of fruit together and keep everything else off. Choose fruit you will actually eat."
  ],
  "key": "spring-34"
 },
 {
  "n": 35,
  "title": "Hang a Woven Pendant over the Table",
  "paras": [
   "A woven pendant adds warmth without a single flower.",
   "A rattan pendant hangs over this wood table beside an olive branch.",
   "<p><strong>Quick tip:</strong> Hang it 30 to 34 inches above the table.</p>",
   "Pair it with a small vase of olive stems and a woven mat."
  ],
  "key": "spring-35"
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
<p>Spring decor goes wrong when it turns into a pile of pastel things.</p>
<p>The fix is light, a few fresh stems and one or two soft colors, repeated on purpose.</p>
<p>Here are 35 ideas, from living rooms and bedrooms to kitchens, entries and dining tables, with the sizes and care tips that keep each one fresh.</p>
${photo("hero")}

<h2>Five Rules for a Spring Refresh That Lasts</h2>
<p><strong>Start with light.</strong> Sheer curtains and clean windows do more than any accessory.</p>
<p><strong>Pick two soft colors.</strong> Repeat them three times each so the room looks planned.</p>
<p><strong>Use one real thing per scene.</strong> Fresh flowers or a plant make pastel decor feel alive.</p>
<p><strong>Group in threes and vary height.</strong> A tall, a medium and a short piece look styled.</p>
<p><strong>Swap, don't add.</strong> Replace heavy winter pieces so the room feels lighter, not fuller.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Spring Decor Mistakes (and Fixes)</h2>
<p><strong>Too many pastels at once.</strong> Use two and let the rest stay neutral.</p>
<p><strong>Keeping winter textures.</strong> Swap wool for cotton and linen.</p>
<p><strong>Overfilling the table.</strong> Leave half the surface open.</p>
<p><strong>Forgetting the water.</strong> Change fresh flower water every day or two.</p>
<p>Start with the windows and one bouquet, then add two or three pastel touches. A spring room should feel lighter than winter, not busier.</p>
`;

module.exports = { body };
