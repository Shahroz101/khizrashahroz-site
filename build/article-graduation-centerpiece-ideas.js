// Body content for "17 Graduation Centerpiece Ideas You Can Make in an Afternoon". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-centerpiece-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-centerpiece-ideas-products";

const PHOTOS = {
 "gcp-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4609152867550717504/",
  "label": "Wrap a Jar in Burlap and Lace and Slip in Photos",
  "alt": "Mason jar wrapped in burlap and lace holding black-and-white photos on sticks and baby's breath"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4609152867550717504/",
  "label": "Wrap a Jar in Burlap and Lace and Slip in Photos",
  "alt": "Mason jar wrapped in burlap and lace holding black-and-white photos on sticks and baby's breath"
 },
 "gcp-02": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/508695720434021311/",
  "label": "Fill Milk Bottles and Clip On Photos",
  "alt": "Three glass bottles with black bows and glitter holding photo clips on a wooden tray"
 },
 "gcp-03": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/11118330334320235/",
  "label": "Stack Old Books with a Cap on Top",
  "alt": "Stack of vintage books with a grad cap, a framed photo, a candle, and greenery on a wood slice"
 },
 "gcp-04": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/727683252339410002/",
  "label": "Perch a Cap on a Vintage Globe",
  "alt": "Vintage globe with a black grad cap and gold tassel on a wood slice with greenery"
 },
 "gcp-05": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/4597401234502126912/",
  "label": "Pair Framed Photos with Pampas Grass",
  "alt": "Wood slices holding framed photos, a pillar candle, and a vase of pampas grass on a white table"
 },
 "gcp-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4609152867550717504/",
  "label": "Light a Jar with Photo Picks and Navy Ribbon",
  "alt": "Lit glass jar tied with navy and gold ribbons and photo picks of the graduate with curled ribbon"
 },
 "gcp-07": {
  "w": 683,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/817333032418102383/",
  "label": "Turn a Black Cap Upside Down into a Vase",
  "alt": "Purple and pink roses with greenery arranged on a black grad cap with a gold rim"
 },
 "gcp-08": {
  "w": 1200,
  "h": 1803,
  "pin": "https://www.pinterest.com/pin/508695720434021311/",
  "label": "Fill a Glass Cylinder with Fairy Lights and a Message",
  "alt": "Tall glass cylinder filled with fairy lights and a vinyl message Congrats Olivia Class of 2025 with a black bow and cap tag"
 },
 "gcp-09": {
  "w": 564,
  "h": 827,
  "pin": "https://www.pinterest.com/pin/64598575902038751/",
  "label": "Scroll Diplomas in Mason Jars with Lights",
  "alt": "Mason jars with fairy lights, rolled diplomas, and navy ribbons beside small blue grad caps"
 },
 "gcp-10": {
  "w": 829,
  "h": 1216,
  "pin": "https://www.pinterest.com/pin/319122323618812097/",
  "label": "Stand Ribboned Scrolls in a Vase",
  "alt": "Cream rolled scrolls tied with navy and burgundy ribbons in vases beside white roses"
 },
 "gcp-11": {
  "w": 1024,
  "h": 1536,
  "pin": "https://www.pinterest.com/pin/727683252339410002/",
  "label": "Tuck Baby's Breath Among the Scrolls",
  "alt": "Clear vase holding rolled scrolls tied with black ribbon and baby's breath on a table runner with confetti"
 },
 "gcp-12": {
  "w": 1000,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/19069998418074116/",
  "label": "Arrange Candles on a Mirror Tray",
  "alt": "Mirror tray with pillar candles, a pink bouquet, and a black grad cap on a white table"
 },
 "gcp-13": {
  "w": 593,
  "h": 900,
  "pin": "https://www.pinterest.com/pin/382665299613821786/",
  "label": "Use Stacked Wood Slices for a Candle Stand",
  "alt": "Stacked wood slices holding candles, a log vase of flowers, and a grad cap"
 },
 "gcp-14": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/1407443630241883/",
  "label": "Crown White Lanterns with Caps",
  "alt": "Two white paper lantern boxes with fairy lights topped with black grad caps on a wood table"
 },
 "gcp-15": {
  "w": 576,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/11118330334320235/",
  "label": "Fill a Navy Box with Flowers and a Cap",
  "alt": "Navy box with blue and yellow flowers topped with a black grad cap and Class of 2025 label"
 },
 "gcp-16": {
  "w": 736,
  "h": 1358,
  "pin": "https://www.pinterest.com/pin/235946467972700940/",
  "label": "Top Clear Vases with Caps and Gold Ribbon",
  "alt": "Glass vases with yellow and white flowers topped with black grad caps and gold ribbons on a wood table"
 },
 "gcp-17": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4601482652607001152/",
  "label": "Spell Out the Year with Numbers and Flowers",
  "alt": "White 2020 numbers with red, pink, and cream flowers and greenery on a white table"
 }
};

const PRODUCTS = {
 "gcp-01": [
  {
   "asin": "B0BY3H8T2D",
   "title": "Ashland Burlap with Lace Wrap",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B9KJYK9F",
   "title": "100 Pcs Clear Photo Clips - Mini Transparent Plastic Clips for Clothes Line",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-02": [
  {
   "asin": "B07K7732NW",
   "title": "QAPPDA 12 oz Glass Milk Bottles with Lids, 20 Pack Vintage Juice Bottles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GCF3NZFG",
   "title": "bskkw 10PCS White Wooden Cube Base Memo Clip Holders",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-03": [
  {
   "asin": "B0GKXY24FG",
   "title": "Fveuc Vintage Faux Book Box Set of 3 Brown Linen Decorative Books for Shelves",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GV7S2DRK",
   "title": "YIXAXKAO DIY Graduation Cap Decorations Kit Graduation Cap Topper",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-04": [
  {
   "asin": "B0H7XDSVYY",
   "title": "Sexacohu 6'' Globe for Kids Small World Globe with Antique Bronze Stand",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BWM3KGDX",
   "title": "Whaline 50Pcs Grad Caps Cutouts Glitter Black Graduation Hat Cutouts",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-05": [
  {
   "asin": "B0DYSSHDKM",
   "title": "Vittanly 15 Pack Picture Frames Collage Wall Decor, Wall/Tabletop Display",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B09H5JZC97",
   "title": "Dried Pampas Grass Decor, 100 Stems Pampas Grass Contains Bunny Tails Dried Flowers",
   "w": 500,
   "h": 433
  }
 ],
 "gcp-06": [
  {
   "asin": "B0CDQ29K5Z",
   "title": "Galssmagic Mason Jars 32 oz,12 Pack Quart Wide Mouth Mason Jar",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C77WGMRR",
   "title": "Qjaiune Navy Blue Satin Ribbon - 1 Inch x 25 Yards, Wedding Bouquet Ribbon",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-07": [
  {
   "asin": "B0GL7K5K4H",
   "title": "Black and Gold Grad Cap Diploma Cake Topper Bouquet Centerpiece Sticks",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CGR9WDBS",
   "title": "Fake Artificial Flowers Bouquet for Decoration",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-08": [
  {
   "asin": "B0C9WSSSLN",
   "title": "TBWIND 12pcs 6 Inch Clear Glass Cylinder Vases for Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07S3TCC4P",
   "title": "Ariceleo LED Fairy Lights Battery Operated, 2 Packs",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-09": [
  {
   "asin": "B07SJSSSMN",
   "title": "Mason Jar Solar Lights for Outside, 12 Pack 30 LED Fairy Lights(NO JARS)",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C9YL5616",
   "title": "ibasenice 25Pcs Graduation Scroll Certificate Mini Diploma Models",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-10": [
  {
   "asin": "B0DJ8CZ4HG",
   "title": "DYMFADFB 12pcs Glass Cylinder Vases for Centerpieces - 6 Inch Tall",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FHWWCZF8",
   "title": "Morex Curling Ribbon 3/16\" 500 Yds for Gift Wrapping, Balloon String, Birthday Parties",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-11": [
  {
   "asin": "B07RS1S6PB",
   "title": "Gumolutin 9 Pack Artificial Baby's Breath Flowers, 21\" Faux Gypsophila Stems",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08TP5NQFN",
   "title": "Nearly Natural 10 in Tuscan Ceramic Green Scroll Pitcher Vase",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-12": [
  {
   "asin": "B0DZXBNNVF",
   "title": "12PCS Round Mirror Plates for Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B075X3CCGW",
   "title": "Stonebriar Unscented White Tall Pillar Candles, 65 Hour Burning Candle Pillars",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-13": [
  {
   "asin": "B0HG9VFWVP",
   "title": "6 Pack 11-13 Inch Large Wood Slices for Centerpieces, Wood Centerpieces",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D266SGW",
   "title": "Vinkor Flameless Candles Battery Operated Candles Real Wax Pillar LED",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-14": [
  {
   "asin": "B0CSP2QJ5F",
   "title": "2 Pcs Black Decorative Metal Lanterns with Candles",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D4YGKCM8",
   "title": "2PCS Graduation Cap Decorations Black Glitter Paper for Grad Cap Topper DIY",
   "w": 500,
   "h": 470
  }
 ],
 "gcp-15": [
  {
   "asin": "B0HBBZNGX6",
   "title": "FUQUUON 20 Pack Picture Centerpieces for Table, Photo Display Box, Blue",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0DF6CJ388",
   "title": "Peauley 16-inch Artificial Faux Flowers Bouquet, Table Arrangements with Roses",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-16": [
  {
   "asin": "B09X34SFQF",
   "title": "8 Inch Clear Glass Vase for Flowers, Modern Boho Table Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D5CY8CK1",
   "title": "Isaspire 500 Yards Metallic Shiny Curling Ribbon with Spool",
   "w": 500,
   "h": 500
  }
 ],
 "gcp-17": [
  {
   "asin": "B0FJR3P2FT",
   "title": "Number Balloon 40 Inch Gold Number 2027 for Anniversary Decorations",
   "w": 500,
   "h": 375
  },
  {
   "asin": "B0FFBGJFHF",
   "title": "2026 Balloons, 2026 Number Balloons Gold",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Wrap a Jar in Burlap and Lace and Slip in Photos",
  "paras": [
   "<p>This is the centerpiece I'd pick if the party is rustic and you want something that doubles as a keepsake.</p>",
   "<p>A mason jar wrapped in burlap and lace holds black-and-white photos on sticks, with baby's breath tucked between them.</p>",
   "<p>Print the photos at 3 by 5 inches on matte paper and tape them to wooden skewers. Then put a layer of dried beans or rice at the bottom to hold them upright.</p>"
  ],
  "key": "gcp-01"
 },
 {
  "n": 2,
  "title": "Fill Milk Bottles and Clip On Photos",
  "paras": [
   "<p><strong>Glass milk bottles are the cleanest way to show photos without a frame.</strong></p>",
   "<p>Three bottles with black bows and glitter stand on a wooden tray, each holding a photo clip.</p>",
   "<p>Buy the clips in a pack of twelve and keep the bottles the same height. A tray keeps them grouped, so the table reads as one arrangement.</p>"
  ],
  "key": "gcp-02"
 },
 {
  "n": 3,
  "title": "Stack Old Books with a Cap on Top",
  "paras": [
   "<p>Books are the right prop for a graduation and free if you raid a used shelf.</p>",
   "<p>A stack of vintage books carries a grad cap, framed photo, candle and greenery on a wood slice.</p>",
   "<p>Choose hardcovers in two or three coordinating colors. Put the largest on the bottom, and anchor the stack with a dot of museum putty so it doesn't slide.</p>"
  ],
  "key": "gcp-03"
 },
 {
  "n": 4,
  "title": "Perch a Cap on a Vintage Globe",
  "paras": [
   "<p>A globe makes a quiet, more adult centerpiece, and it suits a college grad heading somewhere new.</p>",
   "<p>Here a vintage globe wears a black cap with a gold tassel on a wood slice, with greenery at the base. Look for a tabletop globe under 12 inches across; they run $15 to $30 at thrift shops. Tuck the tassel to one side so it hangs in the photo.</p>"
  ],
  "key": "gcp-04"
 },
 {
  "n": 5,
  "title": "Pair Framed Photos with Pampas Grass",
  "paras": [
   "<p>Pampas grass gives height and texture without filling the table.</p>",
   "<p>Wood slices hold framed photos and a pillar candle beside a vase of pampas on a white table. Spray pampas with hairspray and shake it outside so it doesn't shed onto the food. Keep frames at 5 by 7 or smaller. Swap in dried flowers for a longer shelf life.</p>"
  ],
  "key": "gcp-05"
 },
 {
  "n": 6,
  "title": "Light a Jar with Photo Picks and Navy Ribbon",
  "paras": [
   "<p><strong>A glowing jar works at dusk and looks good when the room is dim.</strong></p>",
   "<p>A lit glass jar is tied with navy and gold ribbon and photo picks of the graduate on curled ribbon.</p>",
   "<p>Use a battery string light with a small timer so nobody has to fiddle with switches. Tie ribbon around the neck in two colors only.</p>"
  ],
  "key": "gcp-06"
 },
 {
  "n": 7,
  "title": "Turn a Black Cap Upside Down into a Vase",
  "paras": [
   "<p>A cap held upside down makes the most literal centerpiece, and it's easier than it sounds.</p>",
   "<p>Purple and pink roses with greenery sit inside a black cap with a gold rim.</p>",
   "<p>Use a plastic bowl lined with foam inside the cap to hold the water. Choose flowers in the graduate's favorite color, not school colors.</p>"
  ],
  "key": "gcp-07"
 },
 {
  "n": 8,
  "title": "Fill a Glass Cylinder with Fairy Lights and a Message",
  "paras": [
   "<p>This one is pure light and personalization, and it doesn't need a single flower.</p>",
   "<p>A tall glass cylinder holds fairy lights and a vinyl message that reads Congrats Olivia Class of 2025, topped with a black bow and cap.</p>",
   "<p>Order the vinyl lettering from a craft supplier and apply it with a squeegee. Use warm-white lights so the glass glows instead of glaring.</p>"
  ],
  "key": "gcp-08"
 },
 {
  "n": 9,
  "title": "Scroll Diplomas in Mason Jars with Lights",
  "paras": [
   "<p>Rolled scrolls stand in for diplomas and give you a craft idea in a few minutes.</p>",
   "<p>Mason jars hold fairy lights, rolled diplomas and navy ribbons beside small blue caps.</p>",
   "<p>Roll printed paper around a dowel, tie it, and slide it out. Each scroll could hold a note or a photo from a guest.</p>"
  ],
  "key": "gcp-09"
 },
 {
  "n": 10,
  "title": "Stand Ribboned Scrolls in a Vase",
  "paras": [
   "<p>Scrolls in a tall vase look elegant and come together in fifteen minutes. Cream scrolls tied with navy and burgundy ribbons stand in glass vases beside white roses.</p>",
   "<p><strong>Quick tip:</strong> Keep the scroll paper light, because heavy stock fans out and looks stiff. Tie with a double knot and cut the ribbon tails on an angle.</p>"
  ],
  "key": "gcp-10"
 },
 {
  "n": 11,
  "title": "Tuck Baby's Breath Among the Scrolls",
  "paras": [
   "<p>A minimal take that works on a long table and with any color palette.</p>",
   "<p>A clear vase holds rolled scrolls with black ribbon and baby's breath on a runner with confetti.</p>",
   "<p>Trim the baby's breath short so the scrolls stay visible. Scatter a few handfuls of confetti on the runner, then stop before it turns messy.</p>"
  ],
  "key": "gcp-11"
 },
 {
  "n": 12,
  "title": "Arrange Candles on a Mirror Tray",
  "paras": [
   "<p><strong>A mirror tray doubles the glow and looks more expensive than it is.</strong></p>",
   "<p>Pillar candles, a pink bouquet and a black cap sit on a mirror tray on a white table.</p>",
   "<p>Use battery candles if kids are around. Keep the tray at least a foot from a wall so the reflection doesn't get lost.</p>"
  ],
  "key": "gcp-12"
 },
 {
  "n": 13,
  "title": "Use Stacked Wood Slices for a Candle Stand",
  "paras": [
   "<p>Wood slices give a rustic table instant layers.</p>",
   "<p>Stacked wood slices hold candles, a log vase of flowers and a cap.</p>",
   "<p>Buy slices in three diameters and stack the biggest at the bottom. A hot glue dot on the base keeps them from shifting. It reads well from across the room, and it holds a lot of candles without tipping. Put the tallest slice in the center and the shortest at the edges, so the candles step down toward guests.</p>"
  ],
  "key": "gcp-13"
 },
 {
  "n": 14,
  "title": "Crown White Lanterns with Caps",
  "paras": [
   "<p>Paper lantern boxes are the easiest light source you can buy for a party.</p>",
   "<p>Two white paper lantern boxes with fairy lights wear black caps on a wood table. Hot-glue the caps to the top flaps and use battery lights only. Place them on opposite sides of a long table for balance.</p>"
  ],
  "key": "gcp-14"
 },
 {
  "n": 15,
  "title": "Fill a Navy Box with Flowers and a Cap",
  "paras": [
   "<p>A small box makes flowers look structured instead of loose.</p>",
   "<p>A navy box of blue and yellow flowers is topped with a black cap and a Class of 2025 label. Line the box with plastic and use floral foam so the stems stay upright. The label can be printed on sticker paper.</p>"
  ],
  "key": "gcp-15"
 },
 {
  "n": 16,
  "title": "Top Clear Vases with Caps and Gold Ribbon",
  "paras": [
   "<p><strong>Caps on vases is the lowest-effort idea here, and it looks like you planned it.</strong></p>",
   "<p>Glass vases with yellow and white flowers are topped with black caps and gold ribbons on a wood table.</p>",
   "<p>Put the cap over a flat foam disk sitting in the vase's mouth. Use the same flowers in every vase for a tidy rhythm.</p>"
  ],
  "key": "gcp-16"
 },
 {
  "n": 17,
  "title": "Spell Out the Year with Numbers and Flowers",
  "paras": [
   "<p>A large number says the year at a glance and photographs well from across a room.</p>",
   "<p>White 2020 numbers hold red, pink and cream flowers with greenery on a white table.</p>",
   "<p>Buy cardboard or wood numbers at about 12 inches tall, then wire flowers on with floral tape. Change the year and the flowers for any class.</p>"
  ],
  "key": "gcp-17"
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
<p>Buying ten centerpieces for a graduation party adds up fast, and they all look like the same store display by the second table.</p>
<p>Every idea below is made from a jar, a stack of books or a few cheap supplies, and most take under an hour for the first one and ten minutes for each after.</p>
<p>I've noted the heights, because the number one centerpiece mistake at parties is a tall arrangement that blocks the person across from you.</p>
${photo("hero")}

<h2>Keep Table Arrangements Under Twelve Inches</h2>
<p>Guests at a round table need to see each other, which means anything in the middle should stay below about twelve inches or be so slim you can look around it. Tall cylinders and balloon sticks are the exception, and only on tables where people aren't seated on every side.</p>
<p>Measure your table before you pick a design. A 60-inch round table holds one large centerpiece; a long table works better with three small ones spaced a foot apart.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Making Several at Once</h2>
<p>Set up an assembly line on a folding table: jars in one row, ribbon cut to length in another, photos printed and cropped before you start. You'll finish six in the time it takes to do two without a system.</p>
<p>Make one sample first and photograph it. If it looks off, you'll fix it once instead of six times, and the leftover supplies tell you how much to buy for the rest.</p>
<p>Whatever you make, keep the colors tied to the school's palette and let one element per table carry the graduate's name or year. The rest can be quiet.</p>
`;

module.exports = { body };
