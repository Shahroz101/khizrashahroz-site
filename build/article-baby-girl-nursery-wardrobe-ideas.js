// Body content for "41 Baby Girl Nursery Wardrobe Ideas That Are Cute, Safe and Practical". Converted from the Dwelling Dream source in the
// advice-led voice (see memory advice-led-article-voice): all text new, ideas
// regrouped by theme. Photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHOTO_DIR = "baby-girl-nursery-wardrobe-ideas";
const PRODUCT_DIR = "baby-girl-nursery-wardrobe-ideas-products";

const PHOTOS = {
 "wardrobe-01": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/1150740142337685981/",
  "label": "Label the Drawers before You Fill Them",
  "alt": "A pink vintage-style wardrobe stands open with a mirrored door, folded clothes, and drawers labeled hats, gloves, socks, and shoes."
 },
 "wardrobe-02": {
  "w": 736,
  "h": 1180,
  "pin": "https://www.pinterest.com/pin/70437489519467/",
  "label": "Give a Dress-Up Armoire a Weight Limit",
  "alt": "An ornate pink princess armoire with a crown-shaped top stands open, holding sparkly dress-up costumes in a pink bedroom."
 },
 "wardrobe-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/679269556340573702/",
  "label": "Strap Down a Crown-Topped Armoire",
  "alt": "An ornate white and pink armoire with a carved crown top stands open, showing a shelf of pink boxes, a hanging rail of dresses, and drawers."
 },
 "wardrobe-04": {
  "w": 675,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/761319512052219339/",
  "label": "Hand-Paint Doors to Hide Scuffs",
  "alt": "A rustic wood wardrobe is hand-painted with a floral and bluebird mural and stands near a glass door."
 },
 "wardrobe-05": {
  "w": 873,
  "h": 1164,
  "pin": "https://www.pinterest.com/pin/4603171508589581888/",
  "label": "Check the Hardware Twice a Year",
  "alt": "A pink and white wardrobe has bow-shaped drawer pulls, gold trim, and three drawers below closed doors."
 },
 "wardrobe-06": {
  "w": 2000,
  "h": 3000,
  "pin": "https://www.pinterest.com/pin/6544361955535561/",
  "label": "Keep the Theme on the Wardrobe",
  "alt": "A green armoire is hand-painted with a giraffe and hot air balloon mural and stands in a playroom."
 },
 "wardrobe-07": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/981151468837464091/",
  "label": "Save Glass Doors for the Best Outfit",
  "alt": "A pink glass-front vintage cabinet with owl figurines on top displays a hanging dress and books inside."
 },
 "wardrobe-08": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/678636237643659463/",
  "label": "Let a Dollhouse Shape Decorate",
  "alt": "A white dollhouse-shaped open wardrobe with a hanging rail and shelves stands in a pastel nursery with a crib and rainbow wall art."
 },
 "wardrobe-09": {
  "w": 474,
  "h": 632,
  "pin": "https://www.pinterest.com/pin/747738344421722091/",
  "label": "Repeat One Soft Shape",
  "alt": "A small wardrobe with a scalloped cloud-shaped crown sits in a corner beneath a cloud mobile."
 },
 "wardrobe-10": {
  "w": 720,
  "h": 1080,
  "pin": "https://www.pinterest.com/pin/1548181186951359/",
  "label": "Color-Block the Doors",
  "alt": "A built-in wardrobe has pastel scalloped cloud-shaped door panels, star-shaped shelf lights, and a polka dot rug nearby."
 },
 "wardrobe-11": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/1150740142337686158/",
  "label": "Hang a Motivational Sign above the Wardrobe",
  "alt": "A pastel pink, mint, and blue color-blocked wardrobe stands beneath a dream big sign, with teddy bears and a rainbow rug."
 },
 "wardrobe-12": {
  "w": 1000,
  "h": 1234,
  "pin": "https://www.pinterest.com/pin/68744697777/",
  "label": "Teach Tidying with an Open Shelf",
  "alt": "A dollhouse-shaped open shelf unit holds folded clothes beside a pink floor lamp and bunting banner."
 },
 "wardrobe-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1138636718319250919/",
  "label": "Let the Door Shape Carry the Theme",
  "alt": "A cream and pink wardrobe has a house-shaped door panel with a painted moon and cloud, plus star-shaped shelf lighting."
 },
 "wardrobe-14": {
  "w": 1152,
  "h": 2048,
  "pin": "https://www.pinterest.com/pin/834362268515048263/",
  "label": "Anchor a Face-Shaped Wardrobe",
  "alt": "A white wardrobe has a bunny face cut into its top panel and stands open with labeled clothing bins inside."
 },
 "wardrobe-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/3799980931425203/",
  "label": "Plan for Toddlers Reaching the Ears",
  "alt": "A wood wardrobe is shaped like an elephant face, with ear-shaped top corners and a trunk-shaped door handle."
 },
 "wardrobe-16": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/123567583523936618/",
  "label": "Zone a Walk-In Corner",
  "alt": "A built-in corner closet system has lit shelving, two hanging rods of clothes, baskets, drawers, and a pink ottoman."
 },
 "wardrobe-17": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/6614730698444508/",
  "label": "Hang Two Rods in One Wardrobe",
  "alt": "A white arched-top wardrobe stands open with two hanging rods of clothes, a stenciled pattern on the door interiors, and a drawer below."
 },
 "wardrobe-18": {
  "w": 1792,
  "h": 2400,
  "pin": "https://www.pinterest.com/pin/1044272232377446319/",
  "label": "Tuck the Wardrobe into the Corner",
  "alt": "An ornately carved corner wardrobe in beige and gold tones stands in a peach-toned nursery corner with string lights and toys."
 },
 "wardrobe-19": {
  "w": 1024,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4591419919434281024/",
  "label": "Check the Rail on an Open Wardrobe",
  "alt": "A light wood, arched-top open wardrobe with a hanging rod and two drawers stands beside a crib."
 },
 "wardrobe-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/43699058882908818/",
  "label": "Pick a Warm Wood Tone",
  "alt": "An arched wood double-door wardrobe in a warm tone stands in an alcove beside a crib and armchair."
 },
 "wardrobe-21": {
  "w": 735,
  "h": 975,
  "pin": "https://www.pinterest.com/pin/66428163251124517/",
  "label": "Choose Built-In over Freestanding",
  "alt": "An arched built-in wardrobe nook holds woven baskets on top, a hanging rail, and drawers with a wicker basket below."
 },
 "wardrobe-22": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/493003490486179582/",
  "label": "Add Mesh or Glass Door Panels",
  "alt": "A white wardrobe with wire mesh door panels stands open beside an open shelf unit with hooks and a cushioned bench."
 },
 "wardrobe-23": {
  "w": 1536,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/313633561573808106/",
  "label": "Use the Center Niche for Display",
  "alt": "A built-in wall unit has an arched display niche flanked by tall doors with butterfly-shaped pulls and drawers below."
 },
 "wardrobe-24": {
  "w": 900,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/1100074646473836123/",
  "label": "Be Gentle with Woven Doors",
  "alt": "An arched wardrobe with woven rattan doors stands open beside a round rattan bassinet and step stool."
 },
 "wardrobe-25": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/735353445451282330/",
  "label": "Mix an Open Rail with Woven Drawers",
  "alt": "A wood and rattan dresser-wardrobe combo has woven drawer fronts, baskets on top, and an open rail of clothes."
 },
 "wardrobe-26": {
  "w": 800,
  "h": 1200,
  "pin": "https://www.pinterest.com/pin/24980972928165335/",
  "label": "Tie Natural Textures Together with Sage",
  "alt": "A wardrobe with woven rattan doors stands beside a wood dresser topped with baskets against a sage green wall."
 },
 "wardrobe-27": {
  "w": 737,
  "h": 1313,
  "pin": "https://www.pinterest.com/pin/914582636835048621/",
  "label": "Safety-Check an Heirloom Armoire",
  "alt": "An antique reddish-brown wood armoire with a glass door panel stands open, holding baskets, in a bedroom with a chandelier."
 },
 "wardrobe-28": {
  "w": 574,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/133771051427325951/",
  "label": "Treat a Canopy as Decoration",
  "alt": "A pink and cane corner wardrobe stands beneath a draped canopy, beside a changing shelf and round rug."
 },
 "wardrobe-29": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/745697650842715779/",
  "label": "Grow with a Modular System",
  "alt": "A white modular open shelving wardrobe with cubbies, a hanging rod, and drawers stands beside a bassinet."
 },
 "wardrobe-30": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/110197522127971564/",
  "label": "Add a Hook for Tomorrow's Outfit",
  "alt": "A white built-in reach-in closet holds baskets, a teddy bear, hanging onesies, two small drawers, and a wall hook with a bag."
 },
 "wardrobe-31": {
  "w": 2480,
  "h": 3508,
  "pin": "https://www.pinterest.com/pin/1082975041726419986/",
  "label": "Decorate the Closet like the Room",
  "alt": "A reach-in closet holds hanging clothes, rattan baskets on a shelf, and a dresser with rattan drawer fronts below."
 },
 "wardrobe-32": {
  "w": 736,
  "h": 1044,
  "pin": "https://www.pinterest.com/pin/24488391721148602/",
  "label": "Hang Low Hooks",
  "alt": "A built-in closet corner has cubby shelving with folded onesies, a row of hooks, and drawers with under-shelf lighting."
 },
 "wardrobe-33": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/270708627599354961/",
  "label": "Label by Size First",
  "alt": "A built-in pink closet nook holds ribbon-tied boxes labeled by age, a hanging rail of pastel dresses, and baskets labeled bibs, socks, toys, and swaddles."
 },
 "wardrobe-34": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/1150740142337685952/",
  "label": "Put a Reading Nook Next to the Dresser",
  "alt": "A pink armoire stands open with folded clothes on one side, a hanging rail on the other, and open drawers below a window shelf."
 },
 "wardrobe-35": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/302796774970864465/",
  "label": "Use Shaped Bins as a Sorting Game",
  "alt": "A white wardrobe stands open with folded clothes, teddy bears, and drawers holding dinosaur and bear shaped fabric storage bins."
 },
 "wardrobe-36": {
  "w": 736,
  "h": 1261,
  "pin": "https://www.pinterest.com/pin/1107674470876885164/",
  "label": "Keep a Stuffed Animal Shelf Display-Only",
  "alt": "A wardrobe interior is filled with stuffed animals on the top shelf, hanging outfits, string lights, and open drawers of folded toys."
 },
 "wardrobe-37": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/101119954129409018/",
  "label": "Store Bath Basics near the Clothes",
  "alt": "A white wardrobe stands open with a hanging rail of clothes on one side and shelves of towels and toiletries on the other."
 },
 "wardrobe-38": {
  "w": 800,
  "h": 1202,
  "pin": "https://www.pinterest.com/pin/332351647524412788/",
  "label": "Check the Dresser before It Becomes a Changing Table",
  "alt": "A cream dresser doubles as a changing table, with open drawers of folded baby clothes and toiletries beneath an ornate mirror."
 },
 "wardrobe-39": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/981151468836959938/",
  "label": "Use a Center Mirror Panel",
  "alt": "A white and lavender wardrobe has a center mirrored door flanked by a hanging side and lavender drawers."
 },
 "wardrobe-40": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/659636676720695357/",
  "label": "Divide a Deep Drawer into Four",
  "alt": "An open drawer holds folded baby clothes organized with fabric dividers, beneath a window with hanging greenery."
 },
 "wardrobe-41": {
  "w": 800,
  "h": 1202,
  "pin": "https://www.pinterest.com/pin/332351647524412788/",
  "label": "Leave One Drawer Empty",
  "alt": "A dresser has several open drawers of neatly folded pink and white baby clothes beneath an ornate gold mirror and chandelier."
 },
 "hero": {
  "w": 1200,
  "h": 2133,
  "pin": "https://www.pinterest.com/pin/1150740142337685981/",
  "label": "Label the Drawers before You Fill Them",
  "alt": "A pink vintage-style wardrobe stands open with a mirrored door, folded clothes, and drawers labeled hats, gloves, socks, and shoes."
 }
};

const PRODUCTS = {
 "wardrobe-01": [],
 "wardrobe-02": [],
 "wardrobe-03": [],
 "wardrobe-04": [],
 "wardrobe-05": [],
 "wardrobe-06": [],
 "wardrobe-07": [],
 "wardrobe-08": [],
 "wardrobe-09": [],
 "wardrobe-10": [],
 "wardrobe-11": [],
 "wardrobe-12": [],
 "wardrobe-13": [],
 "wardrobe-14": [],
 "wardrobe-15": [],
 "wardrobe-16": [],
 "wardrobe-17": [],
 "wardrobe-18": [],
 "wardrobe-19": [],
 "wardrobe-20": [],
 "wardrobe-21": [],
 "wardrobe-22": [],
 "wardrobe-23": [],
 "wardrobe-24": [],
 "wardrobe-25": [],
 "wardrobe-26": [],
 "wardrobe-27": [],
 "wardrobe-28": [],
 "wardrobe-29": [],
 "wardrobe-30": [],
 "wardrobe-31": [],
 "wardrobe-32": [],
 "wardrobe-33": [],
 "wardrobe-34": [],
 "wardrobe-35": [],
 "wardrobe-36": [],
 "wardrobe-37": [],
 "wardrobe-38": [],
 "wardrobe-39": [],
 "wardrobe-40": [],
 "wardrobe-41": []
};

const IDEAS = [
 {
  "n": 1,
  "title": "Label the Drawers before You Fill Them",
  "paras": [
   "Label every drawer so nobody digs at six in the morning.",
   "A pink vintage-style wardrobe stands open with a mirrored door and drawers labeled hats, gloves and more.",
   "Give hats, gloves, socks and shoes each their own drawer.",
   "Screw or clip the mirror to the door so a toddler cannot pull it free."
  ],
  "key": "wardrobe-01"
 },
 {
  "n": 2,
  "title": "Give a Dress-Up Armoire a Weight Limit",
  "paras": [
   "<p><strong>A costume armoire has to be as sturdy as it is pretty.</strong> An ornate pink princess armoire with a crown top holds sparkly costumes in this playroom.</p>",
   "Anchor it to a wall stud like any tall, top-heavy piece.",
   "Keep garment bags and dry-cleaning plastic out of it entirely."
  ],
  "key": "wardrobe-02"
 },
 {
  "n": 3,
  "title": "Strap Down a Crown-Topped Armoire",
  "paras": [
   "A carved crown on top is the first thing a climber reaches for.",
   "A white and pink armoire with a carved crown shows a shelf of pink boxes and a hanging rail here.",
   "<ul><li>Bolt an anti-tip strap into a wall stud before anything goes on the rod.</li><li>Then group the shelf boxes by size.</li></ul>"
  ],
  "key": "wardrobe-03"
 },
 {
  "n": 4,
  "title": "Hand-Paint Doors to Hide Scuffs",
  "paras": [
   "Painted doors hide scuffs better than plain paint.",
   "A rustic wood wardrobe has a floral and bluebird mural beside a glass door.",
   "Seal it with a water-based topcoat so sticky fingers wipe clean. Keep it out of direct afternoon sun, which fades paint."
  ],
  "key": "wardrobe-04"
 },
 {
  "n": 5,
  "title": "Check the Hardware Twice a Year",
  "paras": [
   "Skip hardware a toddler can twist off.",
   "A pink and white wardrobe here has bow-shaped pulls, gold trim and three drawers below.",
   "<p><strong>Quick tip:</strong> Check that every screw is tight, because loose hardware is a choking hazard.</p>",
   "A plain wall lets the piece be the focal point."
  ],
  "key": "wardrobe-05"
 },
 {
  "n": 6,
  "title": "Keep the Theme on the Wardrobe",
  "paras": [
   "A theme works best when it lives on one piece. A green armoire is painted with a giraffe and hot air balloon mural in this playroom.",
   "It carries the playful note in an otherwise plain room.",
   "Painted furniture also hides crayon marks well."
  ],
  "key": "wardrobe-06"
 },
 {
  "n": 7,
  "title": "Save Glass Doors for the Best Outfit",
  "paras": [
   "Glass doors turn a wardrobe into a display case.",
   "A pink glass-front vintage cabinet shows a hanging dress and books, with owl figurines on top. Reserve the visible rod for the special-occasion outfit.",
   "Keep anything on top light and unbreakable."
  ],
  "key": "wardrobe-07"
 },
 {
  "n": 8,
  "title": "Let a Dollhouse Shape Decorate",
  "paras": [
   "A dollhouse silhouette does the decorating so the walls do not have to.",
   "A white dollhouse-shaped open wardrobe stands in a pastel nursery with a crib.",
   "<ul><li>Keep wall art to one print and a soft garland.</li><li>Use open shelving on one side and a hanging rail on the other.</li></ul>"
  ],
  "key": "wardrobe-08"
 },
 {
  "n": 9,
  "title": "Repeat One Soft Shape",
  "paras": [
   "<p><strong>One repeated shape beats three competing patterns.</strong> A small wardrobe with a scalloped cloud crown sits under a cloud mobile in this corner.</p>",
   "<ul><li>The wardrobe echoes the mobile instead of adding a new theme.</li><li>Leave clearance around it in the corner.</li></ul>"
  ],
  "key": "wardrobe-09"
 },
 {
  "n": 10,
  "title": "Color-Block the Doors",
  "paras": [
   "Color-blocked doors become landmarks a toddler can point to. Pastel scalloped door panels and star-shaped shelf lights dress this built-in wardrobe.",
   "Mint, pink and soft yellow help her learn where things go. Keep any wired fixture on a dimmer or warm low-wattage bulb."
  ],
  "key": "wardrobe-10"
 },
 {
  "n": 11,
  "title": "Hang a Motivational Sign above the Wardrobe",
  "paras": [
   "A sign gives the eye somewhere to land.",
   "A pastel pink, mint and blue color-blocked wardrobe stands beneath a dream big sign.",
   "Three drawer pull colors double as a sorting system.",
   "Assign socks to blue and pajamas to pink."
  ],
  "key": "wardrobe-11"
 },
 {
  "n": 12,
  "title": "Teach Tidying with an Open Shelf",
  "paras": [
   "<p><strong>An open dollhouse shelf has no door to forget closing.</strong> A dollhouse-shaped open shelf holds folded clothes beside a pink floor lamp and bunting.</p>",
   "Give each cubby one job, like socks or bags.",
   "A floor lamp and bunting finish the corner."
  ],
  "key": "wardrobe-12"
 },
 {
  "n": 13,
  "title": "Let the Door Shape Carry the Theme",
  "paras": [
   "A house-shaped door with a painted moon and cloud is already a complete idea.",
   "A cream and pink wardrobe has star-shaped shelf lights beside it.",
   "<ul><li>Skip stickers and decals on top.</li><li>Keep lights on a plug-in dimmer rather than taped wiring.</li></ul>"
  ],
  "key": "wardrobe-13"
 },
 {
  "n": 14,
  "title": "Anchor a Face-Shaped Wardrobe",
  "paras": [
   "A face on the furniture is also a handle.",
   "A white wardrobe with a bunny face cut into its top stands open with labeled bins inside.",
   "Anchor it to a wall stud, since the ears are a ledge for climbers. Labeled bins for T-shirts, pajamas and socks are worth copying."
  ],
  "key": "wardrobe-14"
 },
 {
  "n": 15,
  "title": "Plan for Toddlers Reaching the Ears",
  "paras": [
   "Toddlers reach for the ears first.",
   "A wood elephant-face wardrobe has ear-shaped corners and a trunk-shaped handle here.",
   "<p><strong>Quick tip:</strong> It needs to be anchored to the wall.</p>",
   "A drawer below sorts socks in pairs."
  ],
  "key": "wardrobe-15"
 },
 {
  "n": 16,
  "title": "Zone a Walk-In Corner",
  "paras": [
   "A walk-in corner earns its space only if you zone it. A built-in corner closet has lit shelving, two hanging rods, baskets and drawers beside a pink chair.",
   "Give one rod to everyday clothes and one to special-occasion pieces.",
   "Use warm dimmable LEDs and put drawers at the base."
  ],
  "key": "wardrobe-16"
 },
 {
  "n": 17,
  "title": "Hang Two Rods in One Wardrobe",
  "paras": [
   "Two rods double your hanging space without adding footprint.",
   "A white arched wardrobe stands open with two rods of clothes and a stenciled interior. Hang the lower rod at a height she can reach by about eighteen months.",
   "An arched top makes it heavier up high, so anchor it."
  ],
  "key": "wardrobe-17"
 },
 {
  "n": 18,
  "title": "Tuck the Wardrobe into the Corner",
  "paras": [
   "Corner placement frees a full wall for the crib.",
   "An ornately carved beige and gold wardrobe stands in the corner of this peach nursery with string lights.",
   "<ul><li>Have it anchored professionally into studs.</li><li>Keep string-light transformers off the floor.</li></ul>"
  ],
  "key": "wardrobe-18"
 },
 {
  "n": 19,
  "title": "Check the Rail on an Open Wardrobe",
  "paras": [
   "<p><strong>Open-front does not mean unsafe, but the rules differ.</strong> A light wood arched open wardrobe has a hanging rod and two drawers beside a crib.</p>",
   "<ul><li>Check that the shelf and rail are rated for the load.</li><li>Anchor it, since open styles can tip more easily.</li></ul>"
  ],
  "key": "wardrobe-19"
 },
 {
  "n": 20,
  "title": "Pick a Warm Wood Tone",
  "paras": [
   "A warm wood tone hides fingerprints better than paint. An arched wood double-door wardrobe stands in an alcove beside a crib and armchair.",
   "Ribbed or paneled doors add texture without decals. Keep any pendant cord well clear of the wardrobe."
  ],
  "key": "wardrobe-20"
 },
 {
  "n": 21,
  "title": "Choose Built-In over Freestanding",
  "paras": [
   "A built-in is attached to the house, not balanced on four feet.",
   "An arched built-in nook holds woven baskets, a hanging rail and drawers here.",
   "Secure any open shelf unit next to it.",
   "Keep the top shelf for light items."
  ],
  "key": "wardrobe-21"
 },
 {
  "n": 22,
  "title": "Add Mesh or Glass Door Panels",
  "paras": [
   "<p><strong>Door panels let you spot-check without opening anything.</strong> A white wardrobe with wire mesh door panels stands beside an open shelf with hooks and a bench.</p>",
   "They keep dust off folded stacks.",
   "Hang tomorrow's outfit on a hook the night before."
  ],
  "key": "wardrobe-22"
 },
 {
  "n": 23,
  "title": "Use the Center Niche for Display",
  "paras": [
   "Reserve the center niche for display and let the doors do the storage.",
   "An arched display niche sits between tall doors with butterfly pulls in this built-in wall.",
   "<ul><li>A plant and framed photos give the unit a focal point.</li><li>Run a finger over the pulls to check for sharp edges.</li></ul>"
  ],
  "key": "wardrobe-23"
 },
 {
  "n": 24,
  "title": "Be Gentle with Woven Doors",
  "paras": [
   "Cane and rattan doors need a gentler grip.",
   "An arched wardrobe with woven rattan doors stands beside a round rattan bassinet and step stool.",
   "Look for soft-close hinges. Teach the swing-and-catch motion early."
  ],
  "key": "wardrobe-24"
 },
 {
  "n": 25,
  "title": "Mix an Open Rail with Woven Drawers",
  "paras": [
   "An open rail plus woven drawers covers two needs.",
   "A wood and rattan dresser and wardrobe combo has baskets on top and an open rail of clothes.",
   "<p><strong>Quick tip:</strong> Keep the open rail to current sizes.</p>",
   "Check the weave for loose strands that could catch a finger."
  ],
  "key": "wardrobe-25"
 },
 {
  "n": 26,
  "title": "Tie Natural Textures Together with Sage",
  "paras": [
   "Natural textures can look mismatched on a stark wall. A wardrobe with woven rattan doors stands beside a wood dresser with baskets against a sage wall.",
   "Sage ties cane, rattan and wood into one palette.",
   "Stack the daily basket on top."
  ],
  "key": "wardrobe-26"
 },
 {
  "n": 27,
  "title": "Safety-Check an Heirloom Armoire",
  "paras": [
   "An antique predates anti-tip hardware.",
   "An antique reddish-brown armoire with a glass panel stands open with baskets here. Have it anchored to a stud.",
   "Check that the glass frame is secure and uncracked."
  ],
  "key": "wardrobe-27"
 },
 {
  "n": 28,
  "title": "Treat a Canopy as Decoration",
  "paras": [
   "A canopy is decoration, never structure.",
   "A pink and cane corner wardrobe stands under a draped canopy beside a changing shelf.",
   "<ul><li>Let the fabric hang loose, not taut.</li><li>A two-tone wardrobe adds texture without taking over.</li></ul>"
  ],
  "key": "wardrobe-28"
 },
 {
  "n": 29,
  "title": "Grow with a Modular System",
  "paras": [
   "<p><strong>A modular system grows with her, one cube at a time.</strong> A white modular shelving wardrobe with cubbies, a rod and drawers stands beside a bassinet.</p>",
   "<ul><li>Start with more cubbies than drawers in year one.</li><li>Swap a cube for a drawer unit later.</li></ul>"
  ],
  "key": "wardrobe-29"
 },
 {
  "n": 30,
  "title": "Add a Hook for Tomorrow's Outfit",
  "paras": [
   "One hook by the closet saves a dozen trips. A white reach-in closet holds baskets, hanging onesies and a wall hook here.",
   "Hang tomorrow's outfit the night before. Keep daily baskets low and extras on top."
  ],
  "key": "wardrobe-30"
 },
 {
  "n": 31,
  "title": "Decorate the Closet like the Room",
  "paras": [
   "A reach-in closet can be decorated like the rest of the room.",
   "A reach-in closet holds hanging clothes, rattan baskets and a rattan dresser beneath the rod.",
   "A patterned rug, print and plant make it worth looking at.",
   "Use folded items below and hanging above."
  ],
  "key": "wardrobe-31"
 },
 {
  "n": 32,
  "title": "Hang Low Hooks",
  "paras": [
   "<p><strong>Low hooks teach independence before she can reach the rod.</strong> A built-in closet corner has cubbies, a row of hooks and drawers with under-shelf lights.</p>",
   "Hang one outfit per hook.",
   "Give each cubby one job."
  ],
  "key": "wardrobe-32"
 },
 {
  "n": 33,
  "title": "Label by Size First",
  "paras": [
   "Label by size first, and everything else is a bonus.",
   "A pink built-in closet nook holds ribbon-tied boxes labeled by age, pastel dresses and baskets.",
   "<ul><li>Sort into 0 to 3 months and 3 to 6 months.</li><li>Use separate baskets for bibs, socks, toys and swaddles.</li></ul>"
  ],
  "key": "wardrobe-33"
 },
 {
  "n": 34,
  "title": "Put a Reading Nook Next to the Dresser",
  "paras": [
   "A book buys you cooperation during a clothing change.",
   "A pink armoire stands open beside a window shelf and lamp in this nook.",
   "Use soft-close glides on the drawers. A basket nearby catches the books."
  ],
  "key": "wardrobe-34"
 },
 {
  "n": 35,
  "title": "Use Shaped Bins as a Sorting Game",
  "paras": [
   "Shaped bins double as a sorting game.",
   "A white wardrobe holds folded clothes, teddy bears and drawers with dinosaur and bear bins here.",
   "<p><strong>Quick tip:</strong> Give each shape one kind of item.</p>",
   "Stick to two or three shapes at most."
  ],
  "key": "wardrobe-35"
 },
 {
  "n": 36,
  "title": "Keep a Stuffed Animal Shelf Display-Only",
  "paras": [
   "A shelf of stuffed animals is sweet until it becomes a ladder. A wardrobe interior holds stuffed animals up top with hanging outfits and string lights.",
   "Move playthings to a basket she can reach.",
   "Use battery low-heat string lights, not plugged-in cords."
  ],
  "key": "wardrobe-36"
 },
 {
  "n": 37,
  "title": "Store Bath Basics near the Clothes",
  "paras": [
   "Bath time runs faster when towels and clothes share a shelf.",
   "A white wardrobe holds a hanging rail on one side and towels and toiletries on the other. Keep a folded towel and the next outfit together.",
   "Sew any hanging toy on securely."
  ],
  "key": "wardrobe-37"
 },
 {
  "n": 38,
  "title": "Check the Dresser before It Becomes a Changing Table",
  "paras": [
   "A dresser-top changer only works if the dresser can take it.",
   "A cream dresser doubles as a changing table with open drawers of clothes and toiletries.",
   "<ul><li>Use a pad with a strap and never step away.</li><li>Sort the drawers by category.</li></ul>"
  ],
  "key": "wardrobe-38"
 },
 {
  "n": 39,
  "title": "Use a Center Mirror Panel",
  "paras": [
   "<p><strong>A center mirror panel doubles as a dressing mirror.</strong> A white and lavender wardrobe has a center mirrored door flanked by a hanging side and lavender drawers.</p>",
   "<ul><li>Secure the mirror with a backing or clips rated for its weight.</li><li>A door, mirror and drawers split function without clutter.</li></ul>"
  ],
  "key": "wardrobe-39"
 },
 {
  "n": 40,
  "title": "Divide a Deep Drawer into Four",
  "paras": [
   "Dividers turn one deep drawer into four useful ones. An open drawer of folded baby clothes with fabric dividers sits below a window with hanging greenery.",
   "Fabric dividers need no tools. Sort by type within each section."
  ],
  "key": "wardrobe-40"
 },
 {
  "n": 41,
  "title": "Leave One Drawer Empty",
  "paras": [
   "A full dresser still needs one empty drawer.",
   "Open drawers of folded pink and white baby clothes sit below an ornate gold mirror here.",
   "Keep one empty for the next size up.",
   "Stand clothes on edge so you can see every item, and anchor the mirror securely."
  ],
  "key": "wardrobe-41"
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
<p>A nursery wardrobe is the biggest piece of furniture in the room, so it has to be cute and safe.</p>
<p>Anchor it first, then think about layout: what hangs, what folds and what she will reach for herself.</p>
<p>Here are 41 ideas for armoires, built-ins, open wardrobes and dressers, with the details that make them last.</p>
${photo("hero")}

<h2>Five Rules for a Nursery Wardrobe</h2>
<p><strong>Anchor it first.</strong> Use an anti-tip strap into a wall stud before you load it.</p>
<p><strong>Plan zones.</strong> Hanging, folded and daily-use drawers each get a place.</p>
<p><strong>Check hardware.</strong> Tighten pulls and knobs twice a year.</p>
<p><strong>Keep it light on top.</strong> Display only soft, unbreakable items.</p>
<p><strong>Think ahead.</strong> Add low hooks and open cubbies as she grows.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Nursery Wardrobe Mistakes (and Fixes)</h2>
<p><strong>Skipping the anti-tip strap.</strong> Anchor every tall piece the day it arrives.</p>
<p><strong>Using decorative pulls that loosen.</strong> Check them regularly.</p>
<p><strong>Storing heavy items up high.</strong> Keep the weight low.</p>
<p><strong>Leaving cords inside.</strong> Use battery lights.</p>
<p>Anchor the wardrobe, zone the inside and keep the top light. A well-planned wardrobe will serve through every size she grows into.</p>
`;

module.exports = { body };
