// Body content for "36 Bathroom Tray Decor Ideas That Look Styled and Stay Functional". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "bathroom-tray-decor-ideas";
const PRODUCT_DIR = "bathroom-tray-decor-ideas-products";

const PHOTOS = {
 "bathtray-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/582160689390619315/",
  "label": "Relabel Refills to Match",
  "alt": "Two amber glass pump bottles labeled hand soap and hand lotion sit on a small wood riser tray next to a potted plant and a round wood mirror."
 },
 "bathtray-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/503840277086633902/",
  "label": "Pair Light Bottles with a Heavy Tray",
  "alt": "A dark green marble tray holds two amber apothecary-style pump bottles and a small vase of dried flowers on a white marble bathroom counter."
 },
 "bathtray-03": {
  "w": 736,
  "h": 805,
  "pin": "https://www.pinterest.com/pin/1103804189968769672/",
  "label": "Repeat One Pump Bottle",
  "alt": "A round stone tray on a sunlit stone counter holds three matching amber ribbed glass pump bottles, a small candle, and a folded waffle towel."
 },
 "bathtray-04": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1140747780644604416/",
  "label": "Give Mismatched Bottles One Rule",
  "alt": "A white vase of greenery sits beside two different colored pump bottles on a mirrored tray surface near a bathroom sink."
 },
 "bathtray-05": {
  "w": 736,
  "h": 730,
  "pin": "https://www.pinterest.com/pin/1142436630517798763/",
  "label": "Keep to One Bottle, One Candle, One Tool",
  "alt": "A navy round tray with a beaded trim holds a ribbed ceramic pump bottle, a lit candle, a rolled striped towel, and a wood bristle brush."
 },
 "bathtray-06": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/387168899240811598/",
  "label": "Give Every Toiletry a Compartment",
  "alt": "A sectioned woven rattan tray holds bamboo toothbrushes in a cup, a round woven box, and a folded towel on a bathroom counter near a freestanding tub."
 },
 "bathtray-07": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1071856780167012833/",
  "label": "Let a Woven Tray Hold the Morning Routine",
  "alt": "A woven rattan tray on a marble counter holds two amber glass bottles, rolled striped towels, a soap dish, bamboo toothbrushes, and a small vase of dried pampas grass."
 },
 "bathtray-08": {
  "w": 1600,
  "h": 1484,
  "pin": "https://www.pinterest.com/pin/1144829167824743974/",
  "label": "Use One Dark Tray Instead of Three Dishes",
  "alt": "A round black tray on a light counter holds a cup of toothbrushes, a rolled white towel with a gold stripe, a small vase of greenery, and a black pump bottle."
 },
 "bathtray-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4594305036563224640/",
  "label": "Zone a Geometric Tray",
  "alt": "A brass hexagonal wire tray on a white counter holds a pump bottle, a small tube, a cup of toothbrushes, and a small bowl of smooth stones."
 },
 "bathtray-10": {
  "w": 1254,
  "h": 1254,
  "pin": "https://www.pinterest.com/pin/4602467803173993536/",
  "label": "Dry Soap in a Wire Basket",
  "alt": "A white wire oval basket tray holds an assortment of colored soap bars, a small vase of white flowers, and a pump bottle on a marble counter."
 },
 "bathtray-11": {
  "w": 853,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/4608519536364873024/",
  "label": "Mount a Shelf to Free the Counter",
  "alt": "A wall-mounted brass shelf with a towel bar holds a mug of toothbrushes, a pump bottle, and a small potted plant below a round mirror."
 },
 "bathtray-12": {
  "w": 810,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/495466396532823290/",
  "label": "Tier Skincare to See It All",
  "alt": "A glass and brass two-tier round organizer holds small skincare bottles, droppers, and a jar of cotton swabs near a vase of eucalyptus."
 },
 "bathtray-13": {
  "w": 1600,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/876231671277392225/",
  "label": "Keep Marble Minimal",
  "alt": "A white marble tray on a bathroom counter holds a reed diffuser, pump soap and lotion bottles, and a small folded towel in front of a round mirror."
 },
 "bathtray-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/935482153889144342/",
  "label": "Build the Tray around the Flowers",
  "alt": "A marble tray with brass handles holds a vase of yellow hydrangea and greenery, a gold pump bottle, glass canisters of cotton balls and swabs, and folded striped green towels."
 },
 "bathtray-15": {
  "w": 938,
  "h": 1676,
  "pin": "https://www.pinterest.com/pin/4603664098889451072/",
  "label": "Match Canisters to the Counter",
  "alt": "A round travertine tray on a stone counter holds two matching stone canisters, a glass pump bottle, and a small round dish near an arched doorway."
 },
 "bathtray-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1103804189966938280/",
  "label": "Choose Dark Marble to Hide Marks",
  "alt": "A dark green marble tray with brass handles holds a green glass pump bottle, a lit candle, a small vase of olive branch, and a rolled waffle towel."
 },
 "bathtray-17": {
  "w": 1328,
  "h": 1760,
  "pin": "https://www.pinterest.com/pin/4600004882443022912/",
  "label": "Match the Finish, Not the Shape",
  "alt": "A glass and brass mirrored tray holds a cut-glass pump bottle, a small lidded jar, a cut-glass tumbler, and a scalloped glass bowl on a white counter."
 },
 "bathtray-18": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/1057571925021146582/",
  "label": "Pick One Mood First",
  "alt": "A round stone tray on a marble vanity holds a glass vase of blush and white roses, an amber reed diffuser, a lit candle, and a small ring dish with jewelry."
 },
 "bathtray-19": {
  "w": 1448,
  "h": 1086,
  "pin": "https://www.pinterest.com/pin/153685406030608430/",
  "label": "Measure the Tub before Buying a Caddy",
  "alt": "A live-edge wood caddy spans a bathtub, holding lit candles, a small vase of olive branches, and amber glass bottles above bubbly bathwater."
 },
 "bathtray-20": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/1150740142342342500/",
  "label": "Set a Boundary for Jewelry",
  "alt": "A pink scalloped marble tray holds a reed diffuser, a lit candle, a pearl ring dish with jewelry, a tube of hand cream, and a rolled blush washcloth near fresh peonies."
 },
 "bathtray-21": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/4609575032171173440/",
  "label": "Add Height with Tapers",
  "alt": "A round fluted wood tray on a marble vanity holds two lit white taper candles in ceramic holders, a cup of brushes, and a pump bottle."
 },
 "bathtray-22": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/328692472827929313/",
  "label": "Pair Two Candles from One Scent Family",
  "alt": "A dark wood tray holds two lit amber glass candles, a lotion pump bottle, and a sprig of eucalyptus near a round mirror and a woven basket."
 },
 "bathtray-23": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/558376053822127932/",
  "label": "Stack the Bath Ritual on a Tiered Stand",
  "alt": "A three-tier wood and ceramic stand holds a pillar candle, a small candle, and rolled white towels near a window."
 },
 "bathtray-24": {
  "w": 900,
  "h": 1125,
  "pin": "https://www.pinterest.com/pin/284078688992167581/",
  "label": "Let One Candle Set the Theme",
  "alt": "A scalloped wood tray on a stone counter holds a candle labeled relax, a second lit candle, rolled white towels, and a small vase of greenery."
 },
 "bathtray-25": {
  "w": 2048,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/785948572518393643/",
  "label": "Choose a Mirrored Scalloped Tray",
  "alt": "A round mirrored tray with a gold scalloped rim holds rolled white towels, a perfume bottle, and pump bottles near a gold faucet and a vase of baby's breath."
 },
 "bathtray-26": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/953003971176574502/",
  "label": "Add One Personal Keepsake",
  "alt": "A mirrored rectangular tray on a pink vanity holds a perfume bottle, a small deer figurine, pink roses, and a candle in front of a gold-framed mirror."
 },
 "bathtray-27": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1092404453400496612/",
  "label": "Repeat a Pattern Instead of a Color",
  "alt": "A brass wire caddy holds floral-patterned ceramic jars, a cup of toothbrushes, and a soap dish, with a matching floral towel hanging on a ring above."
 },
 "bathtray-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/60587557484640252/",
  "label": "Soften Pink Stone with Texture",
  "alt": "A pink scalloped marble tray holds a perfume bottle, a small vase of dried pampas grass and bunny tail, and rolled blush pink towels."
 },
 "bathtray-29": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/4592475480961449856/",
  "label": "Use Three Small Vessels",
  "alt": "A mirrored tray with brass handles holds a perfume bottle, a round lidded jar, a jar of cotton swabs, and a small vase of baby's breath."
 },
 "bathtray-30": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/898608931924236686/",
  "label": "Reserve a Clawfoot Tray for Perfume",
  "alt": "A brass clawfoot round tray on a marble counter holds several perfume bottles, a small soap dish, and a rolled white towel near a vintage brass faucet."
 },
 "bathtray-31": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/4593038437540510272/",
  "label": "Show Jewelry on Dark Stone",
  "alt": "A dark bronze marble round tray on a wood vanity holds a round lidded jar, a perfume bottle, and a small ring dish with jewelry."
 },
 "bathtray-32": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/308707749478094490/",
  "label": "Let One Towel Stack Be the Idea",
  "alt": "A dark wood rectangular tray holds four neatly rolled white towels beside a potted white orchid on a bathroom counter."
 },
 "bathtray-33": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/4597401264564012096/",
  "label": "Keep Real Function in a Coastal Tray",
  "alt": "A pale blue scalloped wood tray by a window with an ocean view holds seashells, a small succulent, a candle, a reed diffuser bottle, and a soap dish."
 },
 "bathtray-34": {
  "w": 640,
  "h": 640,
  "pin": "https://www.pinterest.com/pin/806988826968314934/",
  "label": "Use Mason Jars as Organizers",
  "alt": "A pink stone tray holds three mason jars filled with toothbrushes, a pump bottle, and a small bunch of dried hydrangea."
 },
 "bathtray-35": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/719168634290693803/",
  "label": "Seal Wood near a Farmhouse Sink",
  "alt": "A rustic wood tray on a farmhouse sink counter holds amber glass jars, rolled towels, and a small vase of eucalyptus near a shiplap wall."
 },
 "bathtray-36": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/829506825163032132/",
  "label": "Set a Guest Tray with Wrapped Soap",
  "alt": "A woven-edge wood tray holds folded towels, ribbon-wrapped bars of soap, a small vase with a greenery sprig, and a nearby tissue box."
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/582160689390619315/",
  "label": "Relabel Refills to Match",
  "alt": "Two amber glass pump bottles labeled hand soap and hand lotion sit on a small wood riser tray next to a potted plant and a round wood mirror."
 }
};

const PRODUCTS = {
 "bathtray-01": [],
 "bathtray-02": [],
 "bathtray-03": [],
 "bathtray-04": [],
 "bathtray-05": [],
 "bathtray-06": [],
 "bathtray-07": [],
 "bathtray-08": [],
 "bathtray-09": [],
 "bathtray-10": [],
 "bathtray-11": [],
 "bathtray-12": [],
 "bathtray-13": [],
 "bathtray-14": [],
 "bathtray-15": [],
 "bathtray-16": [],
 "bathtray-17": [],
 "bathtray-18": [],
 "bathtray-19": [],
 "bathtray-20": [],
 "bathtray-21": [],
 "bathtray-22": [],
 "bathtray-23": [],
 "bathtray-24": [],
 "bathtray-25": [],
 "bathtray-26": [],
 "bathtray-27": [],
 "bathtray-28": [],
 "bathtray-29": [],
 "bathtray-30": [],
 "bathtray-31": [],
 "bathtray-32": [],
 "bathtray-33": [],
 "bathtray-34": [],
 "bathtray-35": [],
 "bathtray-36": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Relabel Refills to Match",
  "paras": [
   "Refillable bottles look styled only when the labels match.",
   "Two amber glass pump bottles labeled hand soap and hand lotion sit on a small wood riser tray here.",
   "Pick one typeface and replace every old sticker at once.",
   "Fill each bottle to the same level."
  ],
  "key": "bathtray-01"
 },
 {
  "n": 2,
  "title": "Pair Light Bottles with a Heavy Tray",
  "paras": [
   "<p><strong>A heavy tray grounds lightweight bottles.</strong> A dark green marble tray holds two amber apothecary bottles and a vase of dried flowers.</p>",
   "Dark tones hide fingerprints better than white marble.",
   "Stick to two matching bottles and one small accent."
  ],
  "key": "bathtray-02"
 },
 {
  "n": 3,
  "title": "Repeat One Pump Bottle",
  "paras": [
   "Repetition does the styling work for you.",
   "A round stone tray holds three matching amber ribbed pump bottles and a small candle here.",
   "<ul><li>Buy one pump style for soap, lotion and conditioner.</li><li>Cluster them and refill before they fall below a quarter.</li></ul>"
  ],
  "key": "bathtray-03"
 },
 {
  "n": 4,
  "title": "Give Mismatched Bottles One Rule",
  "paras": [
   "Mismatched bottles need one thing in common.",
   "A white vase of greenery stands beside two different-colored pump bottles on a mirrored tray.",
   "Match color family, cap finish or shape. The mirror helps unify the look."
  ],
  "key": "bathtray-04"
 },
 {
  "n": 5,
  "title": "Keep to One Bottle, One Candle, One Tool",
  "paras": [
   "One bottle, one candle and one tool keep a tray calm.",
   "A navy round tray holds a ribbed ceramic pump, a lit candle and a rolled striped towel here.",
   "<p><strong>Quick tip:</strong> Choose a colored tray that hides water spots.</p>",
   "Ceramic or ribbed glass beats plastic."
  ],
  "key": "bathtray-05"
 },
 {
  "n": 6,
  "title": "Give Every Toiletry a Compartment",
  "paras": [
   "A sectioned caddy works when each section has one job. A woven rattan tray here holds toothbrushes in a cup, a round box and a folded towel.",
   "Rattan handles make it easy to lift and wipe.",
   "Wipe it twice a week so it does not sit in a damp ring."
  ],
  "key": "bathtray-06"
 },
 {
  "n": 7,
  "title": "Let a Woven Tray Hold the Morning Routine",
  "paras": [
   "A woven tray earns its keep when it holds the whole routine.",
   "A rattan tray on a marble counter holds amber bottles, rolled towels and a soap dish. Give each item a clear spot.",
   "Add a dried stem that needs no water."
  ],
  "key": "bathtray-07"
 },
 {
  "n": 8,
  "title": "Use One Dark Tray Instead of Three Dishes",
  "paras": [
   "One dark matte tray cuts visual clutter.",
   "A round black tray here holds a cup of toothbrushes, a rolled towel and a pump bottle.",
   "<ul><li>Three objects are enough for this size.</li><li>Matte black hides toothpaste splatter.</li></ul>"
  ],
  "key": "bathtray-08"
 },
 {
  "n": 9,
  "title": "Zone a Geometric Tray",
  "paras": [
   "<p><strong>A wire tray needs a floor plan.</strong> A brass hexagonal wire tray holds a pump bottle, a small tube, a cup of toothbrushes and a dish here.</p>",
   "<ul><li>Assign each corner a job.</li><li>Brass or gold wire holds up better than painted metal.</li></ul>"
  ],
  "key": "bathtray-09"
 },
 {
  "n": 10,
  "title": "Dry Soap in a Wire Basket",
  "paras": [
   "An open wire basket dries soap and displays it. A white wire oval tray holds colored soap bars, a vase of white flowers and a pump bottle.",
   "Air circulates under every bar. Rotate which one sits in front."
  ],
  "key": "bathtray-10"
 },
 {
  "n": 11,
  "title": "Mount a Shelf to Free the Counter",
  "paras": [
   "A wall shelf can replace a second tray.",
   "A brass wall shelf with a towel bar holds a mug of toothbrushes, a pump bottle and a small plant.",
   "Mount it about chin height.",
   "Keep the load light and check anchors twice a year."
  ],
  "key": "bathtray-11"
 },
 {
  "n": 12,
  "title": "Tier Skincare to See It All",
  "paras": [
   "<p><strong>Skincare minis need height.</strong> A glass and brass two-tier organizer holds small bottles, droppers and cotton swabs here.</p>",
   "Put daily items on top and backups below.",
   "Glass shows grime, which keeps you wiping."
  ],
  "key": "bathtray-12"
 },
 {
  "n": 13,
  "title": "Keep Marble Minimal",
  "paras": [
   "Marble does not need company to look finished.",
   "A white marble tray holds a reed diffuser, pump bottles and a small folded towel.",
   "<ul><li>Stop at three or four objects.</li><li>Seal marble every 6 to 12 months and wipe perfume spills fast.</li></ul>"
  ],
  "key": "bathtray-13"
 },
 {
  "n": 14,
  "title": "Build the Tray around the Flowers",
  "paras": [
   "Let the flowers set the palette.",
   "A marble tray with brass handles holds yellow hydrangea, a gold pump bottle and glass canisters.",
   "Match bottle finishes to the flowers. Lidded glass canisters keep cotton dry."
  ],
  "key": "bathtray-14"
 },
 {
  "n": 15,
  "title": "Match Canisters to the Counter",
  "paras": [
   "Stone canisters can match the vanity.",
   "A round travertine tray holds two stone canisters and a glass pump bottle on a stone counter.",
   "<p><strong>Quick tip:</strong> Use one for toothbrushes and one for swabs.</p>",
   "The sandy tone hides water spots."
  ],
  "key": "bathtray-15"
 },
 {
  "n": 16,
  "title": "Choose Dark Marble to Hide Marks",
  "paras": [
   "Dark stone forgives more than white. A dark green marble tray with brass handles holds a green glass pump bottle, a lit candle and olive stems.",
   "Water spots and toothpaste show less.",
   "Keep the candle away from the towel."
  ],
  "key": "bathtray-16"
 },
 {
  "n": 17,
  "title": "Match the Finish, Not the Shape",
  "paras": [
   "Matching finish beats matching shape.",
   "A cut-glass pump bottle, a lidded jar, a tumbler and a bowl share a mirrored tray here. Use the same brass tone on every cap and rim.",
   "Keep the mirror for shine, not storage."
  ],
  "key": "bathtray-17"
 },
 {
  "n": 18,
  "title": "Pick One Mood First",
  "paras": [
   "Choose one mood and shop for it.",
   "A round stone tray holds blush roses, an amber reed diffuser and a candle on this vanity.",
   "<ul><li>Soft and romantic means roses and a ring dish.</li><li>Do not run a diffuser and a scented candle together.</li></ul>"
  ],
  "key": "bathtray-18"
 },
 {
  "n": 19,
  "title": "Measure the Tub before Buying a Caddy",
  "paras": [
   "<p><strong>A caddy that is too short slides.</strong> A live-edge wood caddy spans a tub with candles, olive branches and amber bottles here.</p>",
   "<ul><li>Choose rubber feet or a non-slip underside.</li><li>Use battery candles over water.</li></ul>"
  ],
  "key": "bathtray-19"
 },
 {
  "n": 20,
  "title": "Set a Boundary for Jewelry",
  "paras": [
   "Jewelry next to open skincare ends up sticky. A pink scalloped marble tray holds a reed diffuser, a candle, a pearl ring dish and a tube of hand cream.",
   "Give jewelry a small lipped dish at the opposite end. Dial down one scent so they do not compete."
  ],
  "key": "bathtray-20"
 },
 {
  "n": 21,
  "title": "Add Height with Tapers",
  "paras": [
   "Height does more than one more small object.",
   "A fluted wood tray holds two lit white tapers in ceramic holders and a cup of brushes here.",
   "Trim wicks to a quarter inch.",
   "Light them only while you are in the room."
  ],
  "key": "bathtray-21"
 },
 {
  "n": 22,
  "title": "Pair Two Candles from One Scent Family",
  "paras": [
   "<p><strong>Two candles from one family layer well.</strong> A dark wood tray holds two lit amber candles, a lotion pump and eucalyptus here.</p>",
   "Burn one at a time for the first hour.",
   "Dark wood hides wax drips."
  ],
  "key": "bathtray-22"
 },
 {
  "n": 23,
  "title": "Stack the Bath Ritual on a Tiered Stand",
  "paras": [
   "A tiered stand holds candles and towels in one footprint.",
   "A three-tier wood and ceramic stand holds a pillar candle, a small candle and rolled towels.",
   "<ul><li>Put the heaviest item on the bottom.</li><li>Keep the top tier light.</li></ul>"
  ],
  "key": "bathtray-23"
 },
 {
  "n": 24,
  "title": "Let One Candle Set the Theme",
  "paras": [
   "One labeled candle can set the whole mood.",
   "A scalloped wood tray holds a candle labeled relax, a second candle and rolled white towels.",
   "Keep everything else neutral. Keep the flame a few inches from the towels."
  ],
  "key": "bathtray-24"
 },
 {
  "n": 25,
  "title": "Choose a Mirrored Scalloped Tray",
  "paras": [
   "A mirrored tray looks dressed up empty.",
   "A round mirrored tray with a gold scalloped rim holds rolled towels, perfume and pump bottles.",
   "<p><strong>Quick tip:</strong> Stop at four or five objects.</p>",
   "Match the rim to a brass faucet."
  ],
  "key": "bathtray-25"
 },
 {
  "n": 26,
  "title": "Add One Personal Keepsake",
  "paras": [
   "A vanity tray needs one object you cannot buy. A mirrored rectangular tray on a pink vanity holds perfume, a deer figurine and pink roses.",
   "The keepsake keeps it from reading as a store display.",
   "Skip a second fragrance if you wear perfume daily."
  ],
  "key": "bathtray-26"
 },
 {
  "n": 27,
  "title": "Repeat a Pattern Instead of a Color",
  "paras": [
   "One floral pattern can unify the tray.",
   "A brass wire caddy holds floral ceramic jars, a toothbrush cup and a soap dish with a matching towel. Repeat the pattern on every piece you can.",
   "Hand-wash patterned ceramic so the glaze lasts."
  ],
  "key": "bathtray-27"
 },
 {
  "n": 28,
  "title": "Soften Pink Stone with Texture",
  "paras": [
   "Pink stone needs softer styling than white marble.",
   "A pink scalloped marble tray holds perfume, dried pampas grass, bunny tail and rolled towels.",
   "<ul><li>Use rolled towels and muted stems instead of hard glass and chrome.</li><li>Dried stems never wilt.</li></ul>"
  ],
  "key": "bathtray-28"
 },
 {
  "n": 29,
  "title": "Use Three Small Vessels",
  "paras": [
   "<p><strong>Three small vessels beat one big one.</strong> A mirrored tray with brass handles holds perfume, a lidded jar and a swab jar here.</p>",
   "<ul><li>Keep lids on anything absorbent.</li><li>Brass handles make the whole set easy to lift.</li></ul>"
  ],
  "key": "bathtray-29"
 },
 {
  "n": 30,
  "title": "Reserve a Clawfoot Tray for Perfume",
  "paras": [
   "Ornate hardware deserves ornate contents. A brass clawfoot tray holds perfume bottles, a soap dish and a rolled towel on this marble counter.",
   "Group perfumes by height, tallest at the back. Lift the tray rather than drag it so the brass does not scratch the stone."
  ],
  "key": "bathtray-30"
 },
 {
  "n": 31,
  "title": "Show Jewelry on Dark Stone",
  "paras": [
   "Bright jewelry vanishes on a bright tray.",
   "A dark bronze marble tray holds a lidded jar, a perfume bottle and a ring dish on a wood vanity.",
   "Dark stone gives gold and pearl contrast.",
   "Choose a shallow, wide ring dish."
  ],
  "key": "bathtray-31"
 },
 {
  "n": 32,
  "title": "Let One Towel Stack Be the Idea",
  "paras": [
   "<p><strong>Not every tray needs five objects.</strong> A dark wood tray holds four rolled white towels beside a potted orchid here.</p>",
   "Roll tightly and tuck the loose edge under.",
   "Keep the plant beside the tray, not on it."
  ],
  "key": "bathtray-32"
 },
 {
  "n": 33,
  "title": "Keep Real Function in a Coastal Tray",
  "paras": [
   "A coastal theme should not crowd out soap.",
   "A pale blue scalloped wood tray holds shells, a succulent and a candle by a window with an ocean view.",
   "<ul><li>Use two or three shells.</li><li>A succulent handles bathroom humidity.</li></ul>"
  ],
  "key": "bathtray-33"
 },
 {
  "n": 34,
  "title": "Use Mason Jars as Organizers",
  "paras": [
   "You do not need matching ceramic to organize well.",
   "Three mason jars hold toothbrushes beside a pump bottle and dried flowers on a pink stone tray.",
   "Tie twine around each neck. Give each jar one task."
  ],
  "key": "bathtray-34"
 },
 {
  "n": 35,
  "title": "Seal Wood near a Farmhouse Sink",
  "paras": [
   "Rustic does not mean low-maintenance.",
   "A weathered wood tray holds amber jars, rolled towels and eucalyptus by a farmhouse sink here.",
   "<p><strong>Quick tip:</strong> Seal or oil raw wood before it touches the counter.</p>",
   "Amber glass hides soap residue."
  ],
  "key": "bathtray-35"
 },
 {
  "n": 36,
  "title": "Set a Guest Tray with Wrapped Soap",
  "paras": [
   "Wrapped soap makes a guest bath feel considered. A woven-edge tray holds folded towels, ribbon-wrapped soap, a greenery sprig and more here.",
   "Wrap two or three bars in paper and ribbon.",
   "Keep a separate bar at the sink for daily use."
  ],
  "key": "bathtray-36"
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
<p>A bathroom tray makes a counter look styled, but only if it still works.</p>
<p>The trick is one job per object, one repeated finish and a tray that hides water spots.</p>
<p>Here are 36 ideas, from marble and rattan to mirrored and wood trays, with the upkeep tips that keep them looking good.</p>
${photo("hero")}

<h2>Five Rules for a Bathroom Tray</h2>
<p><strong>Limit it to three or four objects.</strong> More turns it into clutter.</p>
<p><strong>Repeat one finish.</strong> Matching caps or rims make mixed bottles look like a set.</p>
<p><strong>Choose a forgiving tray.</strong> Dark stone and woven materials hide spots.</p>
<p><strong>Add one living or dried element.</strong> A stem or sprig softens the hard surfaces.</p>
<p><strong>Wipe it often.</strong> A weekly wipe-down keeps rings from setting.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Bathroom Tray Mistakes (and Fixes)</h2>
<p><strong>Mixing too many scents.</strong> Use one diffuser or candle.</p>
<p><strong>Leaving real flames near towels.</strong> Keep candles a few inches away or use battery ones.</p>
<p><strong>Neglecting the sealant.</strong> Seal marble and oil wood regularly.</p>
<p><strong>Overfilling the tray.</strong> Stop at four or five pieces.</p>
<p>Pick one tray, three objects and one finish to repeat. A tray that is easy to wipe and easy to refill will always look intentional.</p>
`;

module.exports = { body };
