// Body content for "33 Breakfast Nook Ideas That Make a Small Corner Feel Like a Cafe". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "breakfast-nook-ideas";
const PRODUCT_DIR = "breakfast-nook-ideas-products";

const PHOTOS = {
 "nook-01": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1068690186602893181/",
  "label": "Wrap a Curved Bench around a Pedestal Table",
  "alt": "Pedestal table with a curved cushioned bench under a wall of windows"
 },
 "nook-02": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1068690186602877699/",
  "label": "Round Out an Alcove with a Jute Rug",
  "alt": "Rounded alcove with a bench, a Windsor chair and a round jute rug"
 },
 "nook-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1028720739903757710/",
  "label": "Dress a Painted Bench in Blue and White",
  "alt": "Painted white banquette with blue-and-white pillows and a pedestal table"
 },
 "nook-04": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/354799276919664156/",
  "label": "Hide Storage inside a Window Seat",
  "alt": "Corner window seat with a round table and drawers below"
 },
 "nook-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1142788474391009767/",
  "label": "Clad One Wall in Reclaimed Wood",
  "alt": "Reclaimed wood wall behind a bench with a pedestal table and a pendant"
 },
 "nook-06": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4593249527659912256/",
  "label": "Add Drawers to the Bench End",
  "alt": "Green cushioned bench with open drawers of books beside a plank table"
 },
 "nook-07": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/411164641007836241/",
  "label": "Light the Bench with Sconces and a Roman Shade",
  "alt": "Banquette beneath a window with a Roman shade, sconces and hydrangeas"
 },
 "nook-08": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/4608097340720129600/",
  "label": "Seat a Crowd at a Trestle Table",
  "alt": "Cross-leg wood table beside a bench with pink and green pillows"
 },
 "nook-09": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/817262663678434228/",
  "label": "Soften a Bay with Sheer Curtains",
  "alt": "Bay window nook with sheer curtains and a round table"
 },
 "nook-10": {
  "w": 720,
  "h": 1280,
  "pin": "https://www.pinterest.com/pin/872502127829367916/",
  "label": "Choose a Small Table over a Big Bench",
  "alt": "Tall windows with a cushioned bench and a small round table"
 },
 "nook-11": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1134836806149834263/",
  "label": "Make a Tiny Nook with a Bench and Stool Table",
  "alt": "Bench under a window with a small round wood table and a mug"
 },
 "nook-12": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/70437489443519/",
  "label": "Build a Wraparound Bench in the Bay",
  "alt": "Curved bay window bench with a round table and hydrangeas"
 },
 "nook-13": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1142858842977483731/",
  "label": "Keep a Breakfast Tray Ready",
  "alt": "Bay window bench with a round table, croissants and flowers"
 },
 "nook-14": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/180918110028102923/",
  "label": "Shade a Sunroom Nook",
  "alt": "Sunroom with rattan chairs, a round table and a fiddle leaf fig"
 },
 "nook-15": {
  "w": 1179,
  "h": 1742,
  "pin": "https://www.pinterest.com/pin/1759287349441235/",
  "label": "Line the Nook Up with the Island",
  "alt": "Kitchen nook with a round table, bench and a rattan pendant"
 },
 "nook-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/5136987071480096/",
  "label": "Paint the Bench Base Darker than the Walls",
  "alt": "Sage green built-in bench with a round table and a green pendant"
 },
 "nook-17": {
  "w": 1024,
  "h": 1820,
  "pin": "https://www.pinterest.com/pin/844493675473489/",
  "label": "Use Paneling with a Marble Table",
  "alt": "Sage paneled nook with a marble round table and a brass pendant"
 },
 "nook-18": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1078330704551497534/",
  "label": "Hang a Thrifted Landscape",
  "alt": "Green paneled nook with a landscape painting and a wooden table"
 },
 "nook-19": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/774124931877027/",
  "label": "Paper the Nook in Toile",
  "alt": "Toile wallpaper nook with a skirted round table"
 },
 "nook-20": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1068690186602890706/",
  "label": "Hang Botanical Prints with Ivy",
  "alt": "Botanical prints beside a dark-framed window with a round table"
 },
 "nook-21": {
  "w": 940,
  "h": 1411,
  "pin": "https://www.pinterest.com/pin/532409987224732948/",
  "label": "Pair a Dark Table with a Bold Print",
  "alt": "Navy round table with orange chairs and a large geometric print"
 },
 "nook-22": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1068690186602892990/",
  "label": "Go Gingham in One Color",
  "alt": "Red gingham curtains and bench cushions beside a round table"
 },
 "nook-23": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/724587027593062628/",
  "label": "Mix Blue Toile with Stripes",
  "alt": "Cottage corner with a toile bench, a small table and a wrought iron chandelier"
 },
 "nook-24": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1042794488742723809/",
  "label": "Layer a Curtain, a Pendant and Cushions",
  "alt": "Round wood table with a bench, a rattan pendant and a gauze curtain"
 },
 "nook-25": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1033083602075779789/",
  "label": "Brighten a Dark Floor with a White Table",
  "alt": "White pedestal table with wishbone chairs on a round jute rug"
 },
 "nook-26": {
  "w": 512,
  "h": 768,
  "pin": "https://www.pinterest.com/pin/1068690186602881601/",
  "label": "Use Rough Textures in a Coastal Corner",
  "alt": "Driftwood-style table with a striped bench and a rattan pendant"
 },
 "nook-27": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/1091419290981330236/",
  "label": "Pick a Pendant That Sets the Mood",
  "alt": "Pendant light over a wood round table with tulips and a bench"
 },
 "nook-28": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/875739090067626298/",
  "label": "Warm a White Base with a Plaid Pad",
  "alt": "Plaid bench with a pedestal table, a spindle chair and orange flowers"
 },
 "nook-29": {
  "w": 768,
  "h": 1152,
  "pin": "https://www.pinterest.com/pin/435652963976384057/",
  "label": "Float Corner Shelves above the Table",
  "alt": "White corner shelves above a bench and table with a bowl of fruit"
 },
 "nook-30": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/260716265925960005/",
  "label": "Layer Neutrals with Linen and Boucle",
  "alt": "Cream banquette with a round table, upholstered chairs and linen curtains"
 },
 "nook-31": {
  "w": 896,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/229965124721416740/",
  "label": "Match the Table to the Counters",
  "alt": "Marble pedestal table with upholstered chairs beside a white kitchen"
 },
 "nook-32": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/323625923246305383/",
  "label": "Squeeze a Nook into a City Apartment",
  "alt": "Small table with a gray bench by a brick wall and a large window"
 },
 "nook-33": {
  "w": 736,
  "h": 1103,
  "pin": "https://www.pinterest.com/pin/563018699838295/",
  "label": "Run a Straight Bench along a Long Wall",
  "alt": "Striped bench seating with woven chairs along a cream wall"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/817262663678434228/",
  "label": "Soften a Bay with Sheer Curtains",
  "alt": "Bay window nook with sheer curtains and a round table"
 }
};

const PRODUCTS = {
 "nook-01": [],
 "nook-02": [],
 "nook-03": [],
 "nook-04": [],
 "nook-05": [],
 "nook-06": [],
 "nook-07": [],
 "nook-08": [],
 "nook-09": [],
 "nook-10": [],
 "nook-11": [],
 "nook-12": [],
 "nook-13": [],
 "nook-14": [],
 "nook-15": [],
 "nook-16": [],
 "nook-17": [],
 "nook-18": [],
 "nook-19": [],
 "nook-20": [],
 "nook-21": [],
 "nook-22": [],
 "nook-23": [],
 "nook-24": [],
 "nook-25": [],
 "nook-26": [],
 "nook-27": [],
 "nook-28": [],
 "nook-29": [],
 "nook-30": [],
 "nook-31": [],
 "nook-32": [],
 "nook-33": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Wrap a Curved Bench around a Pedestal Table",
  "paras": [
   "A round table and a curved bench use a corner without wasting an inch.",
   "The bench hugs the wall of windows here, and the pedestal base keeps knees free.",
   "Add a couple of narrow shelves above the window for plants.",
   "The greenery frames the view and takes up no table space."
  ],
  "key": "nook-01"
 },
 {
  "n": 2,
  "title": "Round Out an Alcove with a Jute Rug",
  "paras": [
   "<p><strong>A round table wants a round rug.</strong> A rounded alcove holds a bench, a Windsor chair and a woven jute rug.</p>",
   "Choose a rug that reaches 24 inches past the table edge so chair legs stay on it when you pull out.",
   "Pick flat-weave jute, since deep pile traps crumbs and catches chair feet."
  ],
  "key": "nook-02"
 },
 {
  "n": 3,
  "title": "Dress a Painted Bench in Blue and White",
  "paras": [
   "Blue and white is the safest nook palette, and it hides spills well.",
   "A white banquette here carries blue-and-white pillows beside a pedestal table.",
   "<ul><li>Mix a stripe, a small print and a solid.</li><li>Hang a rope or wicker chandelier for texture without adding color.</li></ul>"
  ],
  "key": "nook-03"
 },
 {
  "n": 4,
  "title": "Hide Storage inside a Window Seat",
  "paras": [
   "A bench is wasted if it only holds people.",
   "This corner window seat has drawers below the cushion and a round table in front.",
   "Use lift-up lids or drawers for table linens and seasonal dishes. Put the opening on the side facing the room so you can reach it without moving the table."
  ],
  "key": "nook-04"
 },
 {
  "n": 5,
  "title": "Clad One Wall in Reclaimed Wood",
  "paras": [
   "One wood wall changes a whole nook.",
   "Reclaimed planks run behind this bench, with a pedestal table and pendant in front.",
   "<p><strong>Quick tip:</strong> Plank paneling costs less than tile and wipes clean with a damp cloth.</p>",
   "Seal the boards with matte polyurethane so crumbs and steam do not stain them."
  ],
  "key": "nook-05"
 },
 {
  "n": 6,
  "title": "Add Drawers to the Bench End",
  "paras": [
   "In a tight nook, drawers beat lids because nothing needs lifting off first. Open drawers of cookbooks sit at the end of a green cushioned bench by a plank table.",
   "Pull-out drawers hold cookbooks and placemats.",
   "A green cushion with a few neutral pillows keeps the corner calm."
  ],
  "key": "nook-06"
 },
 {
  "n": 7,
  "title": "Light the Bench with Sconces and a Roman Shade",
  "paras": [
   "Sconces on both sides of the window light the bench and free the tabletop.",
   "Hydrangeas, a woven Roman shade and wall sconces dress this banquette. Use plug-in sconces if you cannot open the wall.",
   "The shade filters morning light so you can eat without squinting."
  ],
  "key": "nook-07"
 },
 {
  "n": 8,
  "title": "Seat a Crowd at a Trestle Table",
  "paras": [
   "An X-leg or trestle table seats more people than a pedestal because the legs sit at the ends.",
   "A cross-leg wood table sits beside a bench with pink and green pillows here.",
   "<ul><li>It suits families who eat in shifts.</li><li>Pastel pillows and a striped runner give the corner a spring feel without a new purchase.</li></ul>"
  ],
  "key": "nook-08"
 },
 {
  "n": 9,
  "title": "Soften a Bay with Sheer Curtains",
  "paras": [
   "<p><strong>A bay is the best nook location, so do not block it.</strong> Sheer panels frame a bay window and a round table in this nook.</p>",
   "<ul><li>Hang the panels outside the frame so they border the view instead of covering glass.</li><li>Add a pendant with a 12 to 16 inch shade to fix the light at night.</li></ul>"
  ],
  "key": "nook-09"
 },
 {
  "n": 10,
  "title": "Choose a Small Table over a Big Bench",
  "paras": [
   "A tight corner needs a small table and two chairs. Tall windows, a cushioned bench and a small round table share this corner.",
   "A 30-inch round table leaves room to move. Put the tallest piece, such as a plant, in the opposite corner to keep the window clear."
  ],
  "key": "nook-10"
 },
 {
  "n": 11,
  "title": "Make a Tiny Nook with a Bench and Stool Table",
  "paras": [
   "You do not need a dining table to have a nook.",
   "A narrow bench, a small round wood table and a mug sit under this window.",
   "A 24-inch table is enough for coffee and a newspaper.",
   "Use a washable linen pillow cover in muted blue or sage and toss it in the wash weekly."
  ],
  "key": "nook-11"
 },
 {
  "n": 12,
  "title": "Build a Wraparound Bench in the Bay",
  "paras": [
   "<p><strong>Custom benches fit bay windows best.</strong> A curved bench wraps this bay, with a round table and hydrangeas.</p>",
   "A ready-made curved cushion on a plywood base gets close for far less.",
   "Hold the seat at 18 inches and add a thin back cushion so people stay longer."
  ],
  "key": "nook-12"
 },
 {
  "n": 13,
  "title": "Keep a Breakfast Tray Ready",
  "paras": [
   "Make the nook the place you start the day by keeping it ready.",
   "Croissants and flowers sit on a round table by this bay window bench.",
   "<ul><li>A tray with plates and napkins beats clearing the table each morning.</li><li>Leave a throw blanket on the bench for cold mornings.</li></ul>"
  ],
  "key": "nook-13"
 },
 {
  "n": 14,
  "title": "Shade a Sunroom Nook",
  "paras": [
   "Sun is lovely until noon.",
   "Rattan chairs, a round table and a fiddle leaf fig fill this sunroom spot.",
   "Add a roller shade if the nook gets full light. Rattan chairs are light enough to move, and the cushions are easy to swap."
  ],
  "key": "nook-14"
 },
 {
  "n": 15,
  "title": "Line the Nook Up with the Island",
  "paras": [
   "When a nook sits beside an island, align the table with the island edge so traffic keeps moving.",
   "A round table, a bench and a rattan pendant fill this kitchen corner.",
   "<p><strong>Quick tip:</strong> The pendant softens a hard stone floor.</p>",
   "A runner beneath the table reduces echo."
  ],
  "key": "nook-15"
 },
 {
  "n": 16,
  "title": "Paint the Bench Base Darker than the Walls",
  "paras": [
   "A darker base makes a nook look built-in even if it is not. A sage green banquette sits with a round table and a green pendant here.",
   "A pedestal table with a black base looks sharp against sage.",
   "It also keeps legs out of the way."
  ],
  "key": "nook-16"
 },
 {
  "n": 17,
  "title": "Use Paneling with a Marble Table",
  "paras": [
   "Wainscoting is a quick way to add depth.",
   "Sage paneling, a marble round table and a brass pendant fill this nook. Paint the top sage and keep the lower panel white.",
   "Marble wipes clean in seconds, but use placemats to protect it from acidic juice."
  ],
  "key": "nook-17"
 },
 {
  "n": 18,
  "title": "Hang a Thrifted Landscape",
  "paras": [
   "Old paintings give a nook character for little money.",
   "A landscape in a dark frame hangs over a wooden table here.",
   "<ul><li>A thrift-shop piece suits sage walls.</li><li>Hang art about 57 inches from the floor to its center, a bit lower since you are seated.</li></ul>"
  ],
  "key": "nook-18"
 },
 {
  "n": 19,
  "title": "Paper the Nook in Toile",
  "paras": [
   "<p><strong>Wallpaper works well in a nook because the area is small.</strong> Toile wallpaper surrounds a skirted round table in this corner.</p>",
   "<ul><li>One or two rolls cover it and the pattern feels intentional.</li><li>A table skirt hides the base and gives you a place to tuck a basket of napkins.</li></ul>"
  ],
  "key": "nook-19"
 },
 {
  "n": 20,
  "title": "Hang Botanical Prints with Ivy",
  "paras": [
   "Botanical prints in matching frames look curated. Botanical prints sit beside a dark-framed window with a round table.",
   "Place them in a grid with 2 inches between frames. A trailing ivy on the ledge adds living green, but check its watering rhythm first."
  ],
  "key": "nook-20"
 },
 {
  "n": 21,
  "title": "Pair a Dark Table with a Bold Print",
  "paras": [
   "A dark table and a big graphic print give a nook a modern edge.",
   "A navy round table, orange chairs and a large geometric print fill this corner.",
   "Keep the rest of the palette warm with rust chairs and a striped rug.",
   "A narrow stripe hides crumbs."
  ],
  "key": "nook-21"
 },
 {
  "n": 22,
  "title": "Go Gingham in One Color",
  "paras": [
   "<p><strong>Gingham is a classic cafe look, and one color is plenty.</strong> Red gingham curtains and bench cushions sit beside a round table here.</p>",
   "Match the curtains and bench cushions to make it a theme.",
   "A black pendant keeps the look from turning too sweet."
  ],
  "key": "nook-22"
 },
 {
  "n": 23,
  "title": "Mix Blue Toile with Stripes",
  "paras": [
   "A mix of blue and white toile and stripes looks collected, not matched.",
   "A cottage corner has a toile bench, a small table and a wrought iron chandelier.",
   "<ul><li>Vary the pattern scale from one piece to the next.</li><li>A small chandelier adds drama, but the ceiling should be at least 8 feet.</li></ul>"
  ],
  "key": "nook-23"
 },
 {
  "n": 24,
  "title": "Layer a Curtain, a Pendant and Cushions",
  "paras": [
   "Soft window light plus a warm bulb makes the nook glow in the evening.",
   "A rattan pendant and a gauze curtain surround a wood round table here.",
   "Pick a 2700K bulb for the pendant. Hang the linen curtain slightly wider than the window to make it look larger."
  ],
  "key": "nook-24"
 },
 {
  "n": 25,
  "title": "Brighten a Dark Floor with a White Table",
  "paras": [
   "A white table lightens a dark floor.",
   "A white pedestal table and wishbone chairs sit on a round jute rug here.",
   "<p><strong>Quick tip:</strong> The pedestal means no one has to straddle a leg.</p>",
   "Wishbone chairs tuck in fully, so the walkway stays open."
  ],
  "key": "nook-25"
 },
 {
  "n": 26,
  "title": "Use Rough Textures in a Coastal Corner",
  "paras": [
   "Coastal nooks can handle rough textures. A driftwood-style table, striped bench and woven pendant make this corner.",
   "Pair whitewashed wood with blue-striped cushions.",
   "Skip delicate fabrics, because sun and sea air fade cotton fast. Choose outdoor-rated stripes."
  ],
  "key": "nook-26"
 },
 {
  "n": 27,
  "title": "Pick a Pendant That Sets the Mood",
  "paras": [
   "A pendant does most of the mood work in a nook.",
   "A ceramic-shaded pendant hangs over a wood round table with tulips. Hang it low enough to feel intimate but high enough that tall guests do not hit it.",
   "Use a dimmer, since breakfast and a late tea need different brightness."
  ],
  "key": "nook-27"
 },
 {
  "n": 28,
  "title": "Warm a White Base with a Plaid Pad",
  "paras": [
   "A plaid bench pad warms up a white base.",
   "A plaid bench, a pedestal table and a spindle chair share this nook.",
   "<ul><li>Pick a pattern with warm tones so it blends with wood.</li><li>A spindle-back chair opposite the bench is slim and easy to move.</li></ul>"
  ],
  "key": "nook-28"
 },
 {
  "n": 29,
  "title": "Float Corner Shelves above the Table",
  "paras": [
   "<p><strong>Floating corner shelves turn a bare wall into storage.</strong> White corner shelves rise above a bench and table with a bowl of fruit here.</p>",
   "<ul><li>Stagger the heights and keep each shelf about 10 inches deep.</li><li>Display things you use, like mugs and bread boards, so they stay handy.</li></ul>"
  ],
  "key": "nook-29"
 },
 {
  "n": 30,
  "title": "Layer Neutrals with Linen and Boucle",
  "paras": [
   "A neutral nook looks rich when you layer textures. A cream banquette, round table and upholstered chairs sit behind linen curtains here.",
   "Combine linen curtains, a boucle cushion and a stoneware bowl. Upholstered chairs are comfortable, but choose performance fabric so spills wipe off."
  ],
  "key": "nook-30"
 },
 {
  "n": 31,
  "title": "Match the Table to the Counters",
  "paras": [
   "In an open kitchen, match the nook table to the counters so it does not look like it landed there.",
   "A marble pedestal table with upholstered chairs sits beside a white kitchen here.",
   "Add a jute rug to anchor the area.",
   "The rug also separates the nook from the kitchen."
  ],
  "key": "nook-31"
 },
 {
  "n": 32,
  "title": "Squeeze a Nook into a City Apartment",
  "paras": [
   "<p><strong>A tiny apartment can have a nook too.</strong> A small table and a gray bench sit by a brick wall and large window here.</p>",
   "Fit a 24-inch table, a slim bench and two stools by a window.",
   "Track lighting along the ceiling adds light without drilling for a pendant."
  ],
  "key": "nook-32"
 },
 {
  "n": 33,
  "title": "Run a Straight Bench along a Long Wall",
  "paras": [
   "A long, narrow wall suits a straight bench with chairs opposite.",
   "Striped bench seating and woven chairs line a cream wall here.",
   "<ul><li>It seats four in a small footprint.</li><li>A table about 30 inches wide keeps the aisle open.</li></ul>"
  ],
  "key": "nook-33"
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
<p>A breakfast nook works when it is cozy, not crowded.</p>
<p>The best ones pair a bench, a small table and good light, with storage hidden inside the seat.</p>
<p>Here are 33 ideas, from bay windows and banquettes to city corners, with the measurements that make each one comfortable.</p>
${photo("hero")}

<h2>Five Rules for a Breakfast Nook That Works</h2>
<p><strong>Start with the window.</strong> Put the table where daylight lands, and keep the glass clear.</p>
<p><strong>Choose the right table.</strong> A 30-inch round table seats two comfortably, and a pedestal leaves legs free.</p>
<p><strong>Use the bench for storage.</strong> Drawers or lift-up lids hold linens, placemats and cookbooks.</p>
<p><strong>Light it twice.</strong> A pendant over the table plus a sconce or lamp makes evenings feel warm.</p>
<p><strong>Pick wipeable fabric.</strong> Performance cushions and flat-weave rugs forgive spills.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Breakfast Nook Mistakes (and Fixes)</h2>
<p><strong>Choosing a table that is too big.</strong> Leave about 36 inches around it so chairs can slide out.</p>
<p><strong>Using a deep-pile rug.</strong> Crumbs get trapped and chair legs catch. Choose flat-weave jute.</p>
<p><strong>Hanging a pendant too low.</strong> Keep it high enough that tall guests do not hit it.</p>
<p><strong>Skipping storage.</strong> Build it into the bench so the table stays clear.</p>
<p>Pick one corner, measure it and start with the bench and the light. A small nook with a good seat and a warm pendant will get used every day.</p>
`;

module.exports = { body };
