// Body content for "37 Baby Girl Nursery Ideas With Safe, Beautiful Details". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "baby-girl-nursery-ideas";
const PRODUCT_DIR = "baby-girl-nursery-ideas-products";

const PHOTOS = {
 "girlnursery-01": {
  "w": 735,
  "h": 672,
  "pin": "https://www.pinterest.com/pin/1103170871261063427/",
  "label": "Build a Gallery Wall above the Dresser",
  "alt": "A pink floral nursery with a rattan pendant light, a white crib with pink ribbon bedding, a cream armchair, and a gallery wall reading baby above the dresser."
 },
 "girlnursery-02": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/776308054565200012/",
  "label": "Treat a Canopy Like Hardware",
  "alt": "A floral wallpaper nursery with a sheer pink canopy over a white crib, a cream pouf, and a jute rug with pink accents near the window."
 },
 "girlnursery-03": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/296815431715463800/",
  "label": "Give the Bassinet Floor Space",
  "alt": "A floral wallpaper nursery with a flower crown canopy over a white crib and a white wicker swan-shaped bassinet lined with a pink blanket in the foreground."
 },
 "girlnursery-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1337074890503749/",
  "label": "Match the Light to the Wallpaper Scale",
  "alt": "A pink bow-print wallpaper nursery with a floral chandelier, a white crib with a pink skirt, a white dresser with a mirror, and a cream rug."
 },
 "girlnursery-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/278801033179284298/",
  "label": "Plan around an Oval Crib",
  "alt": "A sage green nursery with an oval wood crib, a brass multi-globe chandelier, an arched built-in shelf with books, and a rust-colored accent chair."
 },
 "girlnursery-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/14425661318887926/",
  "label": "Test a Toile Mural First",
  "alt": "A vintage-style blue-gray nursery with a hand-painted countryside toile mural, a crystal chandelier, a cream crib, and a muted patterned area rug."
 },
 "girlnursery-07": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/107030928643106954/",
  "label": "Check Hardware on Ornate Furniture",
  "alt": "A vintage pastel blue-green nursery with an ornate cream crib, a hand-painted countryside mural, a crystal chandelier, and an upholstered glider chair."
 },
 "girlnursery-08": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1006484216749743825/",
  "label": "Build the Room around One Color Family",
  "alt": "A lavender hydrangea wallpaper nursery with a crystal chandelier, a white crib with lavender bedding, a framed bunny print, and a cream pouf."
 },
 "girlnursery-09": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/2111131073832093/",
  "label": "Repeat a Motif Quietly",
  "alt": "A subtly patterned pink nursery with framed ballet dancer prints, a dark wood crib, a flush-mount ceiling light, and a muted patterned rug."
 },
 "girlnursery-10": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/2814818513362772/",
  "label": "Make a Tree Shelf Earn Its Keep",
  "alt": "A whimsical reading corner with a tree-shaped wall shelf holding books and stuffed animals, woven with string lights, a white armchair, and a pink pouf."
 },
 "girlnursery-11": {
  "w": 564,
  "h": 1002,
  "pin": "https://www.pinterest.com/pin/695032155040910045/",
  "label": "Hang a Mobile High",
  "alt": "A woodland-themed nursery with a hand-painted forest mural, a felt fairy mobile hanging above a white crib, and a soft pink crib skirt."
 },
 "girlnursery-12": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/422281211827323/",
  "label": "Let One Wall Be Loud",
  "alt": "A woodland fairy mural nursery with string lights woven into painted trees, a wood crib, a green velvet chair, and a cream pouf."
 },
 "girlnursery-13": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/100557004176515915/",
  "label": "Keep Stools Away from Furniture",
  "alt": "A whimsical garden-themed nursery with a pink flower-shaped pendant light, mushroom stools on the floor, an oval crib with a sheer canopy, and a scalloped floral rug."
 },
 "girlnursery-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/880946377165014428/",
  "label": "Scatter Butterflies",
  "alt": "A floral meadow mural nursery with painted butterflies, a wood crib, a rattan pendant light, a cream glider, and a pastel scalloped rug."
 },
 "girlnursery-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/613122936813162814/",
  "label": "Keep the Floor Plain under a Busy Mural",
  "alt": "An ornate carousel-mural nursery in blue and pink tones, with a scalloped-skirt crib, a vintage patterned rug, and a pink velvet chair."
 },
 "girlnursery-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1114429870331872083/",
  "label": "Use Texture, Not Pattern, in a Boho Room",
  "alt": "A boho natural-wood nursery with a terracotta accent arch, a woven macrame wall hanging, a wood slat crib, a cream armchair, and a diamond-pattern rug."
 },
 "girlnursery-17": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/3096293491780990/",
  "label": "Let a Rainbow Set the Palette",
  "alt": "A boho nursery with a soft pastel rainbow mural above the crib, a scalloped rattan pendant light, a round jute rug with a sun motif, and a basket of wood toys."
 },
 "girlnursery-18": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/3025924747197703/",
  "label": "Paint an Ombre Wall in a Weekend",
  "alt": "A nursery with a painted terracotta ombre accent wall, a bunny print, a round paper pendant light, a wood crib, and a dresser set up as a changing station."
 },
 "girlnursery-19": {
  "w": 897,
  "h": 1196,
  "pin": "https://www.pinterest.com/pin/14073817581658424/",
  "label": "Keep a Theme on a Shelf",
  "alt": "A neutral nursery with a framed You Are My Sunshine print, a wood shelf holding small gnome and mushroom figures, and greenery near the window."
 },
 "girlnursery-20": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/328833210316656102/",
  "label": "Test Yellow before You Commit",
  "alt": "A sunny yellow nursery with a white crib and yellow bedding, a rattan pendant light, a wood dresser, a rocking chair, and a gallery wall of sun motifs."
 },
 "girlnursery-21": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/121034308733168375/",
  "label": "Cool Down a Warm Wall",
  "alt": "A peachy orange nursery with gold star wall decals, a gold-accented wood crib, a terracotta accent chair, a shelf of bunny figures, and sheer curtains."
 },
 "girlnursery-22": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/1118229782513257446/",
  "label": "Treat an LED Moon Like a Nightlight",
  "alt": "A gray nursery with an illuminated moon and clouds wall light above the crib, a white crib with star-patterned bedding, and a gray glider chair."
 },
 "girlnursery-23": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/530932243596691735/",
  "label": "Use Gray as a Flexible Base",
  "alt": "A gray nursery with an illuminated moon and clouds wall decoration, a crib with star and moon patterned bedding, a gray glider, and a round cream rug."
 },
 "girlnursery-24": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1090715603540521005/",
  "label": "Paint Clouds in Pink",
  "alt": "A pink nursery with a clouds and stars mural, a low shelf of stuffed animals and framed art, a pink and white crib, and a round pastel rug."
 },
 "girlnursery-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/844493676996015/",
  "label": "Build an Arched Alcove",
  "alt": "A cream nursery with an arched built-in alcove holding plush toys and framed art, a cloud-shaped ceiling light, scattered star wall decals, and a cream glider."
 },
 "girlnursery-26": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/824792119304841099/",
  "label": "Use One Statement Sign",
  "alt": "A sage green and pink storybook nursery with a brass chandelier, a floral vine mural with a Little Dreamers Grow Here sign, a canopy crib, and a changing table with baskets."
 },
 "girlnursery-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1114429870333617785/",
  "label": "Use Gingham on the Biggest Surface",
  "alt": "A gingham green nursery with a wicker pendant light, a natural wood spindle crib, a low bookshelf, a glider chair, and an arched window."
 },
 "girlnursery-28": {
  "w": 900,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/1131810950141139774/",
  "label": "Rethink String Lights inside a Canopy",
  "alt": "A pink nursery with a Little Princess wall sign, a canopy over the crib lit with warm string lights, a pink pouf and chair, and a round pink rug."
 },
 "girlnursery-29": {
  "w": 848,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/844493675205234/",
  "label": "Make a Castle Nook Earn Its Space",
  "alt": "A storybook nursery corner with a carved castle-shaped reading nook with turrets, a tufted glider chair, star wall decals, and a canopy over the crib."
 },
 "girlnursery-30": {
  "w": 940,
  "h": 1672,
  "pin": "https://www.pinterest.com/pin/139822763427259148/",
  "label": "Keep a Novelty Rug the Only Novelty",
  "alt": "A gingham green nursery with a round bear-face novelty rug, a natural wood spindle crib, a bookshelf, and a glider chair near an arched window."
 },
 "girlnursery-31": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1149473504911299288/",
  "label": "Buy a Matching Set to Save Time",
  "alt": "A neutral pink nursery with a matching crib and dresser furniture set, a gallery wall of animal prints, a pendant light, a cream glider, and baskets of plush toys."
 },
 "girlnursery-32": {
  "w": 736,
  "h": 1132,
  "pin": "https://www.pinterest.com/pin/419186677839834252/",
  "label": "Soften a Safari Mural with Pink",
  "alt": "A pink safari-themed nursery with a palm tree, elephant, and giraffe mural, a white oval crib with pink bedding, sheer curtains with gold hardware, and an armchair with a pink pouf."
 },
 "girlnursery-33": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/237916792811840904/",
  "label": "Choose a Fruit Theme That Ages Well",
  "alt": "A strawberry-themed nursery with framed strawberry prints, a pink crib with a strawberry-patterned blanket, a novelty strawberry-shaped rug, and a pink chair."
 },
 "girlnursery-34": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/682787993551693056/",
  "label": "Show the Same Theme Quietly",
  "alt": "A cream nursery with a small framed strawberry gallery wall, a pink crib with a heart-patterned throw on the rail, a pink glider, and a round neutral rug."
 },
 "girlnursery-35": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1096063628109341028/",
  "label": "Store by Reach, Not by Room",
  "alt": "A nursery organization wall with wicker baskets on open shelves, a pegboard, a wood changing table and dresser, a crib, and a hanging mobile."
 },
 "girlnursery-36": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/684265737180979416/",
  "label": "Go Vertical with Wall Baskets",
  "alt": "A nursery wall with a row of vertical wicker storage baskets holding stuffed bunnies and books, a potted plant, and a floor basket of books nearby."
 },
 "girlnursery-37": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/29062360091705573/",
  "label": "Edit the Closet Nook",
  "alt": "A nursery organization nook with a wood shelf of folded clothes, a hanging rod of baby clothes, a pink dresser used as a changing station, and storage baskets."
 },
 "hero": {
  "w": 735,
  "h": 672,
  "pin": "https://www.pinterest.com/pin/1103170871261063427/",
  "label": "Build a Gallery Wall above the Dresser",
  "alt": "A pink floral nursery with a rattan pendant light, a white crib with pink ribbon bedding, a cream armchair, and a gallery wall reading baby above the dresser."
 }
};

const PRODUCTS = {
 "girlnursery-01": [],
 "girlnursery-02": [],
 "girlnursery-03": [],
 "girlnursery-04": [],
 "girlnursery-05": [],
 "girlnursery-06": [],
 "girlnursery-07": [],
 "girlnursery-08": [],
 "girlnursery-09": [],
 "girlnursery-10": [],
 "girlnursery-11": [],
 "girlnursery-12": [],
 "girlnursery-13": [],
 "girlnursery-14": [],
 "girlnursery-15": [],
 "girlnursery-16": [],
 "girlnursery-17": [],
 "girlnursery-18": [],
 "girlnursery-19": [],
 "girlnursery-20": [],
 "girlnursery-21": [],
 "girlnursery-22": [],
 "girlnursery-23": [],
 "girlnursery-24": [],
 "girlnursery-25": [],
 "girlnursery-26": [],
 "girlnursery-27": [],
 "girlnursery-28": [],
 "girlnursery-29": [],
 "girlnursery-30": [],
 "girlnursery-31": [],
 "girlnursery-32": [],
 "girlnursery-33": [],
 "girlnursery-34": [],
 "girlnursery-35": [],
 "girlnursery-36": [],
 "girlnursery-37": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Build a Gallery Wall above the Dresser",
  "paras": [
   "A gallery wall carries more charm per square foot than one big print.",
   "A rattan pendant, white crib with pink ribbon bedding and a cream armchair surround this wall of art.",
   "Mix a name sign, a small floral and one framed photo.",
   "Keep the lowest frame a few inches above the dresser top so nothing hangs where a hand reaches."
  ],
  "key": "girlnursery-01"
 },
 {
  "n": 2,
  "title": "Treat a Canopy Like Hardware",
  "paras": [
   "<p><strong>A canopy is pretty, but it needs a real mount.</strong> A sheer pink canopy hangs over a white crib in this floral wallpaper nursery.</p>",
   "Mount the frame or hoop to a ceiling joist, not drywall anchors.",
   "Clip the panels back behind the head end so nothing trails across the mattress."
  ],
  "key": "girlnursery-02"
 },
 {
  "n": 3,
  "title": "Give the Bassinet Floor Space",
  "paras": [
   "A bassinet works best near the glider, not in a corner.",
   "A white wicker swan bassinet sits beneath a flower crown canopy in this nursery.",
   "<ul><li>Keep it within arm's reach for late-night feeds.</li><li>Line it with a thin firm pad and a fitted sheet only.</li></ul>"
  ],
  "key": "girlnursery-03"
 },
 {
  "n": 4,
  "title": "Match the Light to the Wallpaper Scale",
  "paras": [
   "A small print can carry a bigger fixture.",
   "A floral chandelier hangs in this pink bow-print nursery with a white crib and dresser.",
   "Have an electrician hang it on a rated ceiling box. Center it over open floor, never directly above the crib."
  ],
  "key": "girlnursery-04"
 },
 {
  "n": 5,
  "title": "Plan around an Oval Crib",
  "paras": [
   "An oval crib has no flat back to push against the wall.",
   "An oval wood crib stands in a sage green nursery with a brass chandelier and arched shelf.",
   "<p><strong>Quick tip:</strong> Leave a few inches on both sides so you can reach in.</p>",
   "Sage reads elegant and can become a reading nook later."
  ],
  "key": "girlnursery-05"
 },
 {
  "n": 6,
  "title": "Test a Toile Mural First",
  "paras": [
   "A hand-painted toile mural is a commitment of years. A blue-gray nursery here has a countryside mural, a crystal chandelier and a cream crib.",
   "Test a sample on the wall before you sign off with a muralist.",
   "Keep furniture simple and light so the mural stays the star."
  ],
  "key": "girlnursery-06"
 },
 {
  "n": 7,
  "title": "Check Hardware on Ornate Furniture",
  "paras": [
   "A vintage-style crib looks sturdier than it may be.",
   "An ornate cream crib sits beside a countryside mural in this pastel blue-green nursery. Check every joint and screw, and make sure the mattress support sits flush.",
   "Choose a performance fabric for the glider."
  ],
  "key": "girlnursery-07"
 },
 {
  "n": 8,
  "title": "Build the Room around One Color Family",
  "paras": [
   "A single color family takes the guesswork out of later purchases.",
   "Lavender hydrangea wallpaper, a crystal chandelier and a white crib with lavender bedding fill this room.",
   "<ul><li>Let the wallpaper carry the pattern and keep the bedding solid.</li><li>One framed print becomes the focal point because it is the only art.</li></ul>"
  ],
  "key": "girlnursery-08"
 },
 {
  "n": 9,
  "title": "Repeat a Motif Quietly",
  "paras": [
   "<p><strong>A small repeated motif beats one shouting mural.</strong> Framed ballet prints hang above a dark wood crib in this subtly patterned pink room.</p>",
   "<ul><li>Pick ballet, bows or stars and repeat at small scale.</li><li>A dark wood crib grounds a pale room and hides scuffs.</li></ul>"
  ],
  "key": "girlnursery-09"
 },
 {
  "n": 10,
  "title": "Make a Tree Shelf Earn Its Keep",
  "paras": [
   "A tree shelf works only if each branch holds something useful. A tree-shaped wall shelf with books, stuffed animals and string lights fills this reading corner.",
   "Face books out and keep toys away from the edge. Run the lights on a timer with warm white bulbs."
  ],
  "key": "girlnursery-10"
 },
 {
  "n": 11,
  "title": "Hang a Mobile High",
  "paras": [
   "A mobile is for looking, not reaching.",
   "A felt fairy mobile hangs above a white crib against a hand-painted forest mural here.",
   "Hang it high enough that it is out of reach once she pushes up, usually by three to four months.",
   "Clip it to a ceiling hook or stand, not the crib rail."
  ],
  "key": "girlnursery-11"
 },
 {
  "n": 12,
  "title": "Let One Wall Be Loud",
  "paras": [
   "<p><strong>Let the mural wall carry the whimsy and keep the rest quiet.</strong> String lights weave through a painted fairy forest mural beside a wood crib and green velvet chair.</p>",
   "Choose a plain wood crib, a solid chair and simple bedding.",
   "Run lights on a timer so they are not at full brightness all night."
  ],
  "key": "girlnursery-12"
 },
 {
  "n": 13,
  "title": "Keep Stools Away from Furniture",
  "paras": [
   "Decorative stools are not step ladders.",
   "Mushroom stools and a flower-shaped pendant fill this whimsical garden nursery.",
   "<ul><li>Keep a few feet between any stool and tall furniture.</li><li>Have an electrician hang the pendant on a rated box.</li></ul>"
  ],
  "key": "girlnursery-13"
 },
 {
  "n": 14,
  "title": "Scatter Butterflies",
  "paras": [
   "Butterflies work better scattered than stacked.",
   "Painted butterflies drift across a floral meadow mural beside a wood crib in this nursery.",
   "Scattering mimics real meadows and keeps the eye moving. A rattan pendant adds texture without competing."
  ],
  "key": "girlnursery-14"
 },
 {
  "n": 15,
  "title": "Keep the Floor Plain under a Busy Mural",
  "paras": [
   "A detailed carousel mural needs a quiet floor.",
   "A scalloped-skirt crib and a vintage rug sit under this carousel mural in blue and pink.",
   "<p><strong>Quick tip:</strong> Choose a muted rug so the wall stays the loudest element.</p>",
   "Check that the crib skirt does not pool on the floor."
  ],
  "key": "girlnursery-15"
 },
 {
  "n": 16,
  "title": "Use Texture, Not Pattern, in a Boho Room",
  "paras": [
   "A boho nursery gets warmth from texture. A terracotta arch, macrame hanging and wood slat crib dress this natural nursery.",
   "Use a knit throw and jute or wool rug instead of prints.",
   "Mount the macrame well out of reach of the crib."
  ],
  "key": "girlnursery-16"
 },
 {
  "n": 17,
  "title": "Let a Rainbow Set the Palette",
  "paras": [
   "A pastel rainbow does the work of about five accents.",
   "A soft rainbow mural and scalloped rattan pendant sit above this crib, with a round jute rug below. Pull the rug and curtains from colors in the arc.",
   "Use a grip pad under the rug."
  ],
  "key": "girlnursery-17"
 },
 {
  "n": 18,
  "title": "Paint an Ombre Wall in a Weekend",
  "paras": [
   "An ombre wall costs a weekend, not a renovation.",
   "A terracotta ombre accent wall, a bunny print and a round paper pendant dress this nursery.",
   "<ul><li>Paint the darker shade low and let it fade upward.</li><li>Use zero-VOC paint and finish two weeks before the due date.</li></ul>"
  ],
  "key": "girlnursery-18"
 },
 {
  "n": 19,
  "title": "Keep a Theme on a Shelf",
  "paras": [
   "<p><strong>A theme can live on a shelf instead of a whole wall.</strong> A You Are My Sunshine print and a shelf of gnome and mushroom figures dress this neutral nursery.</p>",
   "<ul><li>Float the shelf above an adult's shoulder height.</li><li>Anchor it into studs.</li></ul>"
  ],
  "key": "girlnursery-19"
 },
 {
  "n": 20,
  "title": "Test Yellow before You Commit",
  "paras": [
   "Yellow shifts more than almost any other color. A sunny yellow nursery with a white crib, rattan pendant and wood dresser shows the look.",
   "Paint a sample and watch it for a full day. Choose a soft, muted shade that ages better."
  ],
  "key": "girlnursery-20"
 },
 {
  "n": 21,
  "title": "Cool Down a Warm Wall",
  "paras": [
   "A peach wall works best with cooler accents.",
   "Gold star decals, a gold-accented wood crib and a terracotta chair fill this peach nursery.",
   "Cool it with a cream rug, white trim or pale bedding.",
   "Place the stars by eye, not in a grid."
  ],
  "key": "girlnursery-21"
 },
 {
  "n": 22,
  "title": "Treat an LED Moon Like a Nightlight",
  "paras": [
   "<p><strong>A glowing moon is still a nightlight.</strong> An illuminated moon and clouds wall light hangs above a crib with star bedding here.</p>",
   "Pick warm white and make sure it stays cool to the touch.",
   "Mount it high and route the cord behind furniture."
  ],
  "key": "girlnursery-22"
 },
 {
  "n": 23,
  "title": "Use Gray as a Flexible Base",
  "paras": [
   "Gray is the easiest base to update later.",
   "A gray nursery with a moon-and-clouds light and moon-and-star bedding shows the look.",
   "<ul><li>Let the bedding be the one playful note.</li><li>A round cream rug breaks up the gray.</li></ul>"
  ],
  "key": "girlnursery-23"
 },
 {
  "n": 24,
  "title": "Paint Clouds in Pink",
  "paras": [
   "A cloud-and-stars mural works in pink too.",
   "A pink clouds-and-stars mural sits above a low shelf of stuffed animals and framed prints.",
   "Secure the shelf to studs. Keep heavier items toward the back."
  ],
  "key": "girlnursery-24"
 },
 {
  "n": 25,
  "title": "Build an Arched Alcove",
  "paras": [
   "An arched alcove reads as architecture, not an add-on.",
   "An arched built-in alcove holds plush toys and framed art in this cream nursery, under a cloud light.",
   "<p><strong>Quick tip:</strong> Line it with warm LED strips.</p>",
   "Strips spread light evenly and run cooler than a bulb."
  ],
  "key": "girlnursery-25"
 },
 {
  "n": 26,
  "title": "Use One Statement Sign",
  "paras": [
   "Choose one spot for a sign and do not add a second. A brass chandelier and a floral vine mural with a Little Dreamers sign dress this sage and pink room.",
   "The mural carries the storybook feel.",
   "Hang the chandelier on a rated ceiling box."
  ],
  "key": "girlnursery-26"
 },
 {
  "n": 27,
  "title": "Use Gingham on the Biggest Surface",
  "paras": [
   "Gingham is forgiving, so use it on the biggest surface.",
   "A gingham green nursery has a wicker pendant, a spindle crib and a low bookshelf. A natural wood crib keeps it from looking too country.",
   "Place the bookshelf where a toddler can reach it."
  ],
  "key": "girlnursery-27"
 },
 {
  "n": 28,
  "title": "Rethink String Lights inside a Canopy",
  "paras": [
   "Lights inside a canopy change the safety picture.",
   "A pink nursery has a Little Princess sign and a canopy lit with warm string lights over the crib.",
   "<ul><li>Use battery or USB LED strings that stay cool.</li><li>Run the cord over the frame, never down into the crib.</li></ul>"
  ],
  "key": "girlnursery-28"
 },
 {
  "n": 29,
  "title": "Make a Castle Nook Earn Its Space",
  "paras": [
   "<p><strong>A carved castle nook is a serious build.</strong> A storybook corner has a turreted castle reading nook, a tufted glider and star decor.</p>",
   "<ul><li>Use it for storage or seating, not only a backdrop.</li><li>Keep any climbable ledge low or blocked off.</li></ul>"
  ],
  "key": "girlnursery-29"
 },
 {
  "n": 30,
  "title": "Keep a Novelty Rug the Only Novelty",
  "paras": [
   "A novelty rug works only if it is the one playful piece. A round bear-face rug sits in a gingham green nursery with a spindle crib and bookshelf.",
   "Keep walls, furniture and bedding calm. Check the edges for curling and use a grip pad."
  ],
  "key": "girlnursery-30"
 },
 {
  "n": 31,
  "title": "Buy a Matching Set to Save Time",
  "paras": [
   "A matching crib and dresser simplifies shopping.",
   "A pink nursery has a matching furniture set and a gallery wall of animal prints.",
   "Anchor the dresser to the wall the day it arrives.",
   "Animal prints keep the room neutral."
  ],
  "key": "girlnursery-31"
 },
 {
  "n": 32,
  "title": "Soften a Safari Mural with Pink",
  "paras": [
   "<p><strong>A safari mural does not need bold color.</strong> A palm, elephant and giraffe mural in pinks and creams fills this nursery with a white oval crib.</p>",
   "Pink bedding keeps the palette cohesive.",
   "Gold curtain hardware elevates simple sheers."
  ],
  "key": "girlnursery-32"
 },
 {
  "n": 33,
  "title": "Choose a Fruit Theme That Ages Well",
  "paras": [
   "A fruit motif reads as playful but not babyish.",
   "Framed strawberry prints hang above a pink crib with a strawberry blanket in this nursery.",
   "<ul><li>Hang prints on the side wall, not over the mattress.</li><li>A strawberry rug needs a grip pad like any shaped rug.</li></ul>"
  ],
  "key": "girlnursery-33"
 },
 {
  "n": 34,
  "title": "Show the Same Theme Quietly",
  "paras": [
   "The same theme looks different on a quiet backdrop.",
   "A small strawberry gallery sits on a cream wall above a pink crib with a heart throw.",
   "Swap a shaped rug for a plain round one to make the theme a detail. A pink glider keeps the palette soft."
  ],
  "key": "girlnursery-34"
 },
 {
  "n": 35,
  "title": "Store by Reach, Not by Room",
  "paras": [
   "Sort storage by who needs to reach it.",
   "Wicker baskets on open shelves, a pegboard and a changing table dresser organize this wall.",
   "<p><strong>Quick tip:</strong> Keep diapers and wipes within arm's reach of the changing table.</p>",
   "Put off-season clothes and bulk supplies on top."
  ],
  "key": "girlnursery-35"
 },
 {
  "n": 36,
  "title": "Go Vertical with Wall Baskets",
  "paras": [
   "Wall baskets free up floor space. A row of vertical wicker baskets holds stuffed bunnies and books above a plant here.",
   "Mount each bracket into a stud and stagger the row.",
   "Keep the lowest basket at a height a toddler can reach."
  ],
  "key": "girlnursery-36"
 },
 {
  "n": 37,
  "title": "Edit the Closet Nook",
  "paras": [
   "An open closet nook works like a tiny boutique.",
   "A wood shelf of folded clothes and a hanging rod sit beside a pink dresser here. Keep the rod to current sizes only.",
   "Box up the next size in labeled bins elsewhere."
  ],
  "key": "girlnursery-37"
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
<p>A nursery should be pretty, but safety and storage decide whether it works.</p>
<p>So the best ideas pair a look, such as florals, murals or a single color family, with a practical tip: mount it into a stud, hang it out of reach or keep the lighting warm.</p>
<p>Here are 37 baby girl nursery ideas with those details built in.</p>
${photo("hero")}

<h2>Five Rules for a Beautiful, Safe Nursery</h2>
<p><strong>Anchor everything tall.</strong> Dresser, shelves and wardrobes go into wall studs.</p>
<p><strong>Hang things out of reach.</strong> Mobiles, canopies and lights should be above arm's reach.</p>
<p><strong>Pick one star.</strong> Let one wall, one rug or one light fixture carry the theme.</p>
<p><strong>Use warm light.</strong> Warm white bulbs and dimmers help late-night feeds.</p>
<p><strong>Plan storage by reach.</strong> Daily items low, bulk and off-season higher.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Nursery Mistakes (and Fixes)</h2>
<p><strong>Hanging a mobile too low.</strong> Keep it above reach and off the crib rail.</p>
<p><strong>Adding too many themes.</strong> Choose one and repeat it quietly.</p>
<p><strong>Skipping the grip pad under a rug.</strong> Use one on every rug.</p>
<p><strong>Placing a light over the crib.</strong> Center fixtures over open floor.</p>
<p>Pick one wall or one fixture to be the star, anchor every tall piece and keep the lighting warm. A nursery that is calm and safe will feel beautiful long after the theme changes.</p>
`;

module.exports = { body };
