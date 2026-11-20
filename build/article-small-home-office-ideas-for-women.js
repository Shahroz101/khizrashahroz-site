// Body content for "31 Small Home Office Ideas for Women That Look Good and Work Hard". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "small-home-office-ideas-for-women";
const PRODUCT_DIR = "small-home-office-ideas-for-women-products";

const PHOTOS = {
 "office-04": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4607182503109806656/",
  "label": "Face the Desk toward the Window",
  "alt": "White desk by a window with a vase of pink peonies"
 },
 "office-01": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/907264287482339659/",
  "label": "Keep Pink Pale and Textured",
  "alt": "Blush pink desk with a boucle chair, pink lamp and laptop"
 },
 "office-02": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/175007135517026728/",
  "label": "Get the Marble-and-Brass Look for Less",
  "alt": "White marble desk with brass legs and a pink velvet chair"
 },
 "office-03": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/1002121354609063400/",
  "label": "Paint Picture Frame Molding Pink",
  "alt": "Pink paneled wall with framed prints above a white desk"
 },
 "office-05": {
  "w": 664,
  "h": 1184,
  "pin": "https://www.pinterest.com/pin/6262886976047788/",
  "label": "Add a Second Chair and Gallery Shelves",
  "alt": "Pink wall with shelves, framed prints and two upholstered chairs"
 },
 "office-06": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4598667881717676096/",
  "label": "Hang Quiet Motivational Art",
  "alt": "White desk with wall prints, a pink chair and a small cart"
 },
 "office-07": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/914862422192467/",
  "label": "Add LED Strips Under the Shelves",
  "alt": "Long white desk with built-in lit shelves and a pink chair"
 },
 "office-08": {
  "w": 1080,
  "h": 1388,
  "pin": "https://www.pinterest.com/pin/4605845500953740864/",
  "label": "Choose a Slim-Legged Writing Desk",
  "alt": "White vintage-style desk with a floral chair and botanical prints"
 },
 "office-09": {
  "w": 670,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/736057132898223728/",
  "label": "Add Slatted Wood to a Pink Room",
  "alt": "Pink corner office with slatted wood panel and lit shelves"
 },
 "office-10": {
  "w": 735,
  "h": 985,
  "pin": "https://www.pinterest.com/pin/211174979633532/",
  "label": "Float an L-Shaped Corner Desk",
  "alt": "Curved corner floating desk with slat wall and warm lights"
 },
 "office-11": {
  "w": 1280,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/1126181450629619007/",
  "label": "Use a Shelf Desk in a Tiny Nook",
  "alt": "Floating corner desk with three oak shelves above it"
 },
 "office-12": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/859835753923533577/",
  "label": "Pin Notes on a Board by the Window",
  "alt": "Wood desk by a window with a pinboard and dome lamp"
 },
 "office-13": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/13862711351082737/",
  "label": "Mark the Work Zone in a Bedroom",
  "alt": "Slim wooden desk with a boucle chair in a bedroom corner"
 },
 "office-14": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/1002121354609120682/",
  "label": "Keep Light Wood Airy with Floating Shelves",
  "alt": "Light wood desk with a monitor and floating shelves"
 },
 "office-15": {
  "w": 1536,
  "h": 2752,
  "pin": "https://www.pinterest.com/pin/320037117294839818/",
  "label": "Mount a Walnut Shelf Desk",
  "alt": "Walnut floating desk with a monitor beside a sunny window"
 },
 "office-16": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4608800989018363456/",
  "label": "Turn a Hallway Alcove into an Office",
  "alt": "Hallway alcove office with shiplap, shelves and a wood chair"
 },
 "office-17": {
  "w": 736,
  "h": 1307,
  "pin": "https://www.pinterest.com/pin/1122381538418939638/",
  "label": "Convert a Closet with a Pegboard",
  "alt": "Closet office with a pegboard, baskets and a wood desktop"
 },
 "office-18": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1145321749023764814/",
  "label": "Build a Nook from Standard Units",
  "alt": "Corner nook with a drawer unit, shelves and a window bench"
 },
 "office-19": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/70437491395926/",
  "label": "Hide the Office with a Fold-Down Desk",
  "alt": "Fold-down wall desk with baskets and open shelves"
 },
 "office-20": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/614178467979513929/",
  "label": "Run the Desk along One Wall of a Narrow Room",
  "alt": "Narrow office with a long desk and an armchair by the window"
 },
 "office-21": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4592545794686467136/",
  "label": "Build One Large Mood Board",
  "alt": "Sage green wall with a cork board and framed prints above a desk"
 },
 "office-22": {
  "w": 704,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4594023595156036672/",
  "label": "Plan a Gallery Wall above the Desk",
  "alt": "Gallery wall of mixed art above a trestle desk"
 },
 "office-23": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1089589703634898314/",
  "label": "Clip Notes to a String",
  "alt": "White desk with a lamp, shelves and notes by a window"
 },
 "office-24": {
  "w": 768,
  "h": 1365,
  "pin": "https://www.pinterest.com/pin/578571883432491386/",
  "label": "Split One Desk into Work and Vanity",
  "alt": "White desk with a monitor on one side and a makeup mirror"
 },
 "office-25": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/878694577322180790/",
  "label": "Paint Built-In Bookcases the Wall Color",
  "alt": "Office with lit built-in bookcases and a window bench"
 },
 "office-26": {
  "w": 1023,
  "h": 1537,
  "pin": "https://www.pinterest.com/pin/5981412002865168/",
  "label": "Swap in Brass Pulls",
  "alt": "Light wood desk with brass pulls beside an olive tree"
 },
 "office-27": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4598175316650326080/",
  "label": "Build a Cream Office with Texture",
  "alt": "Cream room with a boucle chair and a woven shade"
 },
 "office-28": {
  "w": 840,
  "h": 1264,
  "pin": "https://www.pinterest.com/pin/136022851242758719/",
  "label": "Limit Metal to One Gold Finish",
  "alt": "White desk with a gold chair and a gallery wall"
 },
 "office-29": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/927178642070233797/",
  "label": "Pair Oak Shelving with an Olive Chair",
  "alt": "Wood desk with built-in shelves and an olive green chair"
 },
 "office-30": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/1106759677216759136/",
  "label": "Give a Study an Antique Desk",
  "alt": "Sage green study with an antique desk and a patterned rug"
 },
 "office-31": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/1087408272566758138/",
  "label": "Finish with Warm Built-In Lighting",
  "alt": "Cream office with a built-in shelf unit and a wood desk"
 },
 "hero": {
  "w": 768,
  "h": 1376,
  "pin": "https://www.pinterest.com/pin/4607182503109806656/",
  "label": "Face the Desk toward the Window",
  "alt": "White desk by a window with a vase of pink peonies"
 }
};

const PRODUCTS = {
 "office-04": [],
 "office-01": [],
 "office-02": [],
 "office-03": [],
 "office-05": [],
 "office-06": [],
 "office-07": [],
 "office-08": [],
 "office-09": [],
 "office-10": [],
 "office-11": [],
 "office-12": [],
 "office-13": [],
 "office-14": [],
 "office-15": [],
 "office-16": [],
 "office-17": [],
 "office-18": [],
 "office-19": [],
 "office-20": [],
 "office-21": [],
 "office-22": [],
 "office-23": [],
 "office-24": [],
 "office-25": [],
 "office-26": [],
 "office-27": [],
 "office-28": [],
 "office-29": [],
 "office-30": [],
 "office-31": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Face the Desk toward the Window",
  "paras": [
   "A desk by a window is worth more than any accessory.",
   "A white desk here sits beside a window with a vase of pink peonies.",
   "Natural light cuts eye strain and lifts your mood.",
   "Change the vase water every two days and keep it away from the laptop."
  ],
  "key": "office-04"
 },
 {
  "n": 2,
  "title": "Keep Pink Pale and Textured",
  "paras": [
   "<p><strong>Pink works in an office when it stays soft.</strong> A blush desk, a boucle chair and a rose lamp make this corner calm and not sugary.</p>",
   "Choose dusty blush over bubblegum.",
   "Repeat it only three times: desk, lamp and one accessory."
  ],
  "key": "office-01"
 },
 {
  "n": 3,
  "title": "Get the Marble-and-Brass Look for Less",
  "paras": [
   "A marble-look top on brass-finish legs looks expensive and costs little.",
   "This white marble desk has brass legs and a pink velvet chair.",
   "<ul><li>The shine bounces light around a small room.</li><li>Add a knit throw over the chair back and the corner feels styled.</li></ul>"
  ],
  "key": "office-02"
 },
 {
  "n": 4,
  "title": "Paint Picture Frame Molding Pink",
  "paras": [
   "Paint does more than furniture.",
   "A soft pink wall with wood molding squares sits behind this white desk and framed prints.",
   "The treatment costs under $100 and makes a plain desk look built-in. Pick a warm pink with a gray undertone so it does not turn salmon, and test samples on two walls."
  ],
  "key": "office-03"
 },
 {
  "n": 5,
  "title": "Add a Second Chair and Gallery Shelves",
  "paras": [
   "A second chair turns a work corner into a place for coffee with a client or a friend.",
   "Two upholstered chairs and shelves of framed prints fill this pink wall.",
   "<p><strong>Quick tip:</strong> Choose an armless chair that tucks under the desk.</p>",
   "Space two shelves about 14 inches apart so books and frames do not crowd the wall."
  ],
  "key": "office-05"
 },
 {
  "n": 6,
  "title": "Hang Quiet Motivational Art",
  "paras": [
   "Motivational art works when it is quiet. Wall prints, a pink chair and a small cart surround this white desk.",
   "Use one or two neutral prints with a single quote and let the rest be botanical or abstract.",
   "A small rolling cart beside the desk keeps supplies at hand and rolls away when you finish."
  ],
  "key": "office-06"
 },
 {
  "n": 7,
  "title": "Add LED Strips Under the Shelves",
  "paras": [
   "Under-shelf LED strips give a built-in look for about $20.",
   "Lit shelves and a long white desk fill this pink-chair office. Choose warm white (2700K) and a plug-in strip with a dimmer.",
   "Keep the desktop clear except for the monitor and a lamp."
  ],
  "key": "office-07"
 },
 {
  "n": 8,
  "title": "Choose a Slim-Legged Writing Desk",
  "paras": [
   "A writing desk with slim legs makes a room feel bigger.",
   "A white vintage-style desk, floral chair and botanical prints share this room.",
   "<ul><li>You can see the floor underneath.</li><li>Hang prints in matching frames 2 inches apart and cover the seat in a washable fabric.</li></ul>"
  ],
  "key": "office-08"
 },
 {
  "n": 9,
  "title": "Add Slatted Wood to a Pink Room",
  "paras": [
   "<p><strong>Wood slats add warmth to a pink room.</strong> A slatted wood panel and lit corner shelves dress this pink office.</p>",
   "<ul><li>Peel-and-stick panels work on rented walls and install in an afternoon.</li><li>A warm LED strip behind the shelves doubles as a desk light.</li></ul>"
  ],
  "key": "office-09"
 },
 {
  "n": 10,
  "title": "Float an L-Shaped Corner Desk",
  "paras": [
   "Corners are wasted in most rooms. A curved floating desk follows the walls here, with a slat wall and warm lights.",
   "It uses both walls and leaves the floor open for a chair. Mount it into studs with heavy-duty brackets and keep the top at 29 to 30 inches high."
  ],
  "key": "office-10"
 },
 {
  "n": 11,
  "title": "Use a Shelf Desk in a Tiny Nook",
  "paras": [
   "A tiny nook can hold a real desk.",
   "A floating corner desk with three oak shelves above it fits this nook.",
   "A 36 by 18 inch shelf desk fits a laptop and notebook with no legs to bump.",
   "Space the shelves about 14 inches apart and keep the top one for light objects."
  ],
  "key": "office-11"
 },
 {
  "n": 12,
  "title": "Pin Notes on a Board by the Window",
  "paras": [
   "<p><strong>A pinboard keeps notes off the desk.</strong> A wood desk by a window has a pinboard and a dome lamp.</p>",
   "Cork or linen-covered boards in a neutral tone look polished next to wood.",
   "Put the lamp on the far corner so light falls on your work, not your screen."
  ],
  "key": "office-12"
 },
 {
  "n": 13,
  "title": "Mark the Work Zone in a Bedroom",
  "paras": [
   "A bedroom desk needs a boundary so work does not follow you to bed.",
   "A slim wooden desk with a boucle chair fills this bedroom corner.",
   "<ul><li>A rug under the chair and a tall plant mark the zone.</li><li>Choose a desk with a drawer so papers go out of sight at the end of the day.</li></ul>"
  ],
  "key": "office-13"
 },
 {
  "n": 14,
  "title": "Keep Light Wood Airy with Floating Shelves",
  "paras": [
   "Light wood and white walls keep a small room open.",
   "A light wood desk with a monitor and floating shelves fills this room.",
   "Wall-mounted shelves free the floor around the desk. A basket under the desk holds cables and chargers so nothing trails across the floor."
  ],
  "key": "office-14"
 },
 {
  "n": 15,
  "title": "Mount a Walnut Shelf Desk",
  "paras": [
   "A wall-mounted desk about 20 inches deep fits a monitor.",
   "A walnut floating desk with a monitor sits beside a sunny window.",
   "<p><strong>Quick tip:</strong> Walnut looks richer than laminate and hides scratches.</p>",
   "Clip a monitor light bar on top to save desk space and light the keyboard without a lamp."
  ],
  "key": "office-15"
 },
 {
  "n": 16,
  "title": "Turn a Hallway Alcove into an Office",
  "paras": [
   "Look for dead space such as a wide hallway or a niche. Shiplap, shelves and a wood chair fill this hallway alcove.",
   "An alcove only needs 36 inches of width for a desk.",
   "Install a plug-in strip with a USB port inside so you do not run cords across the floor."
  ],
  "key": "office-16"
 },
 {
  "n": 17,
  "title": "Convert a Closet with a Pegboard",
  "paras": [
   "A closet works because you can shut the doors on a messy day.",
   "A pegboard, baskets and a wood desktop fill this closet office. Remove the rod, cut a shelf at 29 inches for the desktop and add a 15-inch shelf above it.",
   "Drill a hole in the back for cables and add a battery puck light if there is no outlet."
  ],
  "key": "office-17"
 },
 {
  "n": 18,
  "title": "Build a Nook from Standard Units",
  "paras": [
   "Standard storage units can look custom.",
   "A drawer unit, shelves and a window bench fill this corner nook.",
   "<ul><li>Use a white drawer cabinet as the desk base and add a cushioned bench for guests.</li><li>Cover the wall above the desk with a pegboard for scissors, tape and earbuds.</li></ul>"
  ],
  "key": "office-18"
 },
 {
  "n": 19,
  "title": "Hide the Office with a Fold-Down Desk",
  "paras": [
   "<p><strong>If the room has two jobs, use a desk that folds flat.</strong> A fold-down wall desk with baskets and open shelves fits this room.</p>",
   "<ul><li>A drop-leaf desk gives 24 inches of depth for work and none when closed.</li><li>Choose hardware rated for at least 50 pounds and mount into studs.</li></ul>"
  ],
  "key": "office-19"
 },
 {
  "n": 20,
  "title": "Run the Desk along One Wall of a Narrow Room",
  "paras": [
   "Narrow rooms work when you keep a clear 36-inch aisle. A long desk and an armchair by the window fill this narrow office.",
   "Put the desk along one wall and the chair on the other side. A runner rug that follows the length of the room makes it feel wider."
  ],
  "key": "office-20"
 },
 {
  "n": 21,
  "title": "Build One Large Mood Board",
  "paras": [
   "One large board beats a dozen small notes.",
   "A cork board and framed prints hang above this desk on a sage green wall.",
   "A 3 by 4 foot cork panel with a few frames on top looks planned.",
   "Keep the board to two or three colors and change the cards monthly."
  ],
  "key": "office-21"
 },
 {
  "n": 22,
  "title": "Plan a Gallery Wall above the Desk",
  "paras": [
   "<p><strong>A gallery wall adds personality without taking floor space.</strong> Mixed art hangs above this trestle desk.</p>",
   "Lay the frames on the floor first, then trace paper templates on the wall.",
   "Keep two inches between frames and make the group about two-thirds the width of the desk."
  ],
  "key": "office-22"
 },
 {
  "n": 23,
  "title": "Clip Notes to a String",
  "paras": [
   "Students and freelancers both need a visible plan.",
   "A white desk, a lamp, shelves and notes sit beside this window.",
   "<ul><li>Clip note cards to a string with mini clothespins instead of nailing up a board.</li><li>Keep a planner open to the current week and put the rest on a shelf.</li></ul>"
  ],
  "key": "office-23"
 },
 {
  "n": 24,
  "title": "Split One Desk into Work and Vanity",
  "paras": [
   "One long desk can serve work and getting ready.",
   "A white desk here has a monitor on one side and a makeup mirror on the other.",
   "Keep the two sides separate. Use a monitor riser with a drawer for chargers and a small tray for makeup so the surface stays tidy."
  ],
  "key": "office-24"
 },
 {
  "n": 25,
  "title": "Paint Built-In Bookcases the Wall Color",
  "paras": [
   "Floor-to-ceiling shelves feel less heavy in the wall color.",
   "Lit built-in bookcases and a window bench fill this office.",
   "<p><strong>Quick tip:</strong> Add a cushioned bench at one end for reading.</p>",
   "Put the shelf lights on a timer."
  ],
  "key": "office-25"
 },
 {
  "n": 26,
  "title": "Swap in Brass Pulls",
  "paras": [
   "Brass pulls make a basic desk look custom. A light wood desk with brass pulls sits beside an olive tree.",
   "Swapping hardware takes ten minutes and costs about $15.",
   "A rug large enough to hold the chair legs makes the area feel designed."
  ],
  "key": "office-26"
 },
 {
  "n": 27,
  "title": "Build a Cream Office with Texture",
  "paras": [
   "An all-cream office gets interesting through texture.",
   "A boucle chair and woven shade fill this cream room. Combine boucle, jute, linen and wood so the room has depth without color.",
   "A woven roman shade softens daylight and cuts screen glare."
  ],
  "key": "office-27"
 },
 {
  "n": 28,
  "title": "Limit Metal to One Gold Finish",
  "paras": [
   "Gold hardware and frames add shine to a small room.",
   "A white desk, gold chair and gallery wall make this corner.",
   "<ul><li>Stick to one metal finish so it feels deliberate.</li><li>Hang art at eye level when seated, about 40 inches from the floor to the center.</li></ul>"
  ],
  "key": "office-28"
 },
 {
  "n": 29,
  "title": "Pair Oak Shelving with an Olive Chair",
  "paras": [
   "<p><strong>A long shelf unit can replace a bookcase and a desk.</strong> A wood desk with built-in shelves and an olive green chair fill this room.</p>",
   "<ul><li>Oak and olive feel warm together.</li><li>Leave a few shelves partly empty so books do not dominate.</li></ul>"
  ],
  "key": "office-29"
 },
 {
  "n": 30,
  "title": "Give a Study an Antique Desk",
  "paras": [
   "An antique desk gives a small office history. A sage green study here has a vintage desk and a patterned rug.",
   "Look for one under 48 inches wide at a flea market or estate sale. A patterned rug and a woven chair soften the wood, and sage or olive paint ties it together."
  ],
  "key": "office-30"
 },
 {
  "n": 31,
  "title": "Finish with Warm Built-In Lighting",
  "paras": [
   "A built-in unit with warm lighting makes any room feel finished.",
   "A cream office has a built-in shelf unit and a wood desk here.",
   "Fill about two-thirds of the shelves and leave the rest empty.",
   "Place the desk perpendicular to the window so the light falls on your side."
  ],
  "key": "office-31"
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
<p>A small home office has to do two jobs: it should look like a place you want to sit and work like one.</p>
<p>That means good light, a comfortable chair, storage that hides clutter and a few details that make it yours.</p>
<p>Here are 31 ideas, from pink desks and floating corners to closets, nooks and built-ins, with the measurements that make them work.</p>
${photo("hero")}

<h2>Five Rules for a Small Office That Works</h2>
<p><strong>Start with the window.</strong> Put the desk where daylight falls on your work, not your screen.</p>
<p><strong>Invest in the chair.</strong> You sit in it for hours, so comfort matters more than color.</p>
<p><strong>Go vertical.</strong> Shelves and pegboards free the desk and the floor.</p>
<p><strong>Limit your palette.</strong> Two colors plus wood keeps a tiny room calm.</p>
<p><strong>Hide the cables.</strong> A basket or clip under the desk makes everything look tidy.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Small Office Mistakes (and Fixes)</h2>
<p><strong>Putting the desk where you face a wall.</strong> Turn it toward a window or into the room.</p>
<p><strong>Using only overhead light.</strong> Add a task lamp and warm shelf lights.</p>
<p><strong>Overfilling shelves.</strong> Leave a third empty so the wall breathes.</p>
<p><strong>Mounting heavy shelves into drywall.</strong> Find studs or use rated anchors.</p>
<p>Start with the light and the chair, then add storage and one personal touch. A small office with those three things will feel better than a large one without them.</p>
`;

module.exports = { body };
