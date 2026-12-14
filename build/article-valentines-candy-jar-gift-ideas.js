// Body content for "17 Valentine's Candy Jar Gift Ideas You Can Fill in 10 Minutes". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "valentines-candy-jar-gift-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "valentines-candy-jar-gift-ideas-products";

const PHOTOS = {
 "vcandy-01": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/278097345736595531/",
  "label": "Fill a Mason Jar with Conversation Hearts",
  "alt": "Mason jar filled with pastel conversation hearts tied with a gingham ribbon and a heart tag"
 },
 "hero": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/278097345736595531/",
  "label": "Fill a Mason Jar with Conversation Hearts",
  "alt": "Mason jar filled with pastel conversation hearts tied with a gingham ribbon and a heart tag"
 },
 "vcandy-02": {
  "w": 1440,
  "h": 2560,
  "pin": "https://www.pinterest.com/pin/1004232416949394078/",
  "label": "Add Gummy Hearts and a Handwritten Tag",
  "alt": "Glass jar full of red and pink gummy hearts and lips with a kraft tag tied on with twine"
 },
 "vcandy-03": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4599019762505006144/",
  "label": "Layer Red, White and Pink Candy",
  "alt": "Tall jar with bands of red, pink, and white candy beneath a red-and-white striped twine and a heart tag"
 },
 "vcandy-04": {
  "w": 736,
  "h": 1318,
  "pin": "https://www.pinterest.com/pin/4600497490849824064/",
  "label": "Pack Foil Chocolate Kisses",
  "alt": "Glass jar of red and silver foil-wrapped chocolates with a pink ribbon and wooden heart tag"
 },
 "vcandy-05": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/925278685966558498/",
  "label": "Line Up a Trio of Pastel Jars",
  "alt": "Three glass apothecary jars of pastel candy hearts with pink ribbons and kraft tags"
 },
 "vcandy-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4595923526532773760/",
  "label": "Tie a Satin Bow on Pastel Hearts",
  "alt": "Glass jar of multicolored candy hearts tied with a pink satin bow and wooden tag on a white table"
 },
 "vcandy-07": {
  "w": 1200,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/4594093914710914176/",
  "label": "Fill a Lidded Jar with Red Gummies",
  "alt": "Glass jar with a lid filled with red gummy hearts, tied with a red and white ribbon"
 },
 "vcandy-08": {
  "w": 555,
  "h": 870,
  "pin": "https://www.pinterest.com/pin/77476056065124054/",
  "label": "Make a Cereal Marshmallow Jar",
  "alt": "Mason jar filled with colorful cereal marshmallows tied with cream lace trim and a label"
 },
 "vcandy-09": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/359725089011977657/",
  "label": "Top Cotton Candy with Sprinkles",
  "alt": "Mason jars filled with pink and blue cotton candy topped with colorful candy pearls"
 },
 "vcandy-10": {
  "w": 3092,
  "h": 3085,
  "pin": "https://www.pinterest.com/pin/99923685456760588/",
  "label": "Use a Clear Cup with a Polka-Dot Bow",
  "alt": "Clear cup filled with red and white heart candies and wrapped with a polka-dot ribbon bow"
 },
 "vcandy-11": {
  "w": 3024,
  "h": 4032,
  "pin": "https://www.pinterest.com/pin/9710955427479668/",
  "label": "Add a Pink Lid and a Teacher Tag",
  "alt": "Jar of pink and burgundy chocolate candies with a pink lid, a heart topper, and a ribbon tag"
 },
 "vcandy-12": {
  "w": 608,
  "h": 912,
  "pin": "https://www.pinterest.com/pin/994521530229857695/",
  "label": "Fill a Jar with Truffles and a Cork Lid",
  "alt": "Jar of chocolate truffles topped with a cork lid and a red ribbon beside strawberries"
 },
 "vcandy-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4599019771094940736/",
  "label": "Mix Chocolate Hearts and Candy Bars",
  "alt": "Jar of mini chocolate bars and foil hearts with a polka-dot ribbon and a tag"
 },
 "vcandy-14": {
  "w": 1792,
  "h": 2688,
  "pin": "https://www.pinterest.com/pin/401383385562752518/",
  "label": "Roll Strawberry Cake Truffles",
  "alt": "Glass jar of pink truffles drizzled with white chocolate beside fresh strawberries on a wooden board"
 },
 "vcandy-15": {
  "w": 736,
  "h": 1097,
  "pin": "https://www.pinterest.com/pin/1140395936921675201/",
  "label": "Layer Red Velvet Cake in a Jar",
  "alt": "Jar of red velvet cake layers with cream cheese frosting, raspberries, and edible flowers"
 },
 "vcandy-16": {
  "w": 736,
  "h": 920,
  "pin": "https://www.pinterest.com/pin/983051425012793531/",
  "label": "Arrange a Heart Cookie Bouquet",
  "alt": "Pink vase with a pink bow holding iced heart sugar cookies on sticks"
 },
 "vcandy-17": {
  "w": 572,
  "h": 1024,
  "pin": "https://www.pinterest.com/pin/4597612374495283520/",
  "label": "Build a Candy Bouquet in a Mason Jar",
  "alt": "Mason jar wrapped in kraft paper and twine holding a bouquet of candy bars and lollipops"
 }
};

const PRODUCTS = {
 "vcandy-01": [
  {
   "asin": "B0G27CR6ZW",
   "title": "Large Conversation Hearts Candy, 1LB Bulk Bag, Valentine’s Day Candy Hearts",
   "w": 419,
   "h": 500
  },
  {
   "asin": "B0CN3CXBRB",
   "title": "PINIWON Mason Jars 16 oz with Lids and Bands, 15 Pack Pint Canning Jars",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-02": [
  {
   "asin": "B0DN28THC7",
   "title": "Cherry JuJu Hearts Jujubes, Gummy Candy, Heart Shaped, Valentines, 1 lb",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01LZBECKU",
   "title": "300 Feet Natural Jute Twine and 100pcs Kraft Paper Gift Tags with String",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-03": [
  {
   "asin": "B09LY8PZNK",
   "title": "M&M'S Valentine's Day Milk Chocolate Candy, Red, Pink, White, 2 lb Bulk Bag",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B01EIJ0P6W",
   "title": "Anchor Hocking Heritage Hill 1 Gallon Glass Jar with Lid, Set of 2",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-04": [
  {
   "asin": "B0H6KV295D",
   "title": "Hershey's Kisses Milk Chocolate Valentine's Day Candy Bag, 9 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0GWM2WY52",
   "title": "3 Pcs Glass Apothecary Jars with Lid, Decorative Candy Jar, Clear Style",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-05": [
  {
   "asin": "B08S19JYQS",
   "title": "Conversation Hearts, Assorted Pastel Colors, Sweet Fruity Flavors, The Snackery - 2 lb Bag",
   "w": 500,
   "h": 460
  },
  {
   "asin": "B012QA7CLQ",
   "title": "MyGift Clear Glass Apothecary Jars With Lid Footed Vase Set of 3",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-06": [
  {
   "asin": "B0GFPNGDG1",
   "title": "Valentine's Candy Conversation Hearts, 2 lb Bulk Bag, Small Pastel Hearts",
   "w": 373,
   "h": 500
  },
  {
   "asin": "B0FF51WFFS",
   "title": "Meanplan 2 Pack Glass Candy Jar Storage Containers with Airtight Lid",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-07": [
  {
   "asin": "B0DN2GXYFR",
   "title": "Cherry JuJu Hearts Jujubes, Gummy Candy, Heart Shaped, Valentines, 1 lb",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07GZ76ZZ6",
   "title": "Folinstall Wide Mouth Glass Jar with Airtight Lid, 1/2 Gal Clear Container",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-08": [
  {
   "asin": "B08DL2R1W7",
   "title": "Burlap Ribbons,8 Rolls Burlap Lace Burlap Wedding Ribbon Natural Jute",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G8QYQ8W2",
   "title": "Jet-Puffed Marshmallow Bits, Rainbow, 3 oz",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-09": [
  {
   "asin": "B006ZOUI2U",
   "title": "Gold Medal 3202 Pink Vanilla Flossugar, 1/2 Gallon Carton",
   "w": 212,
   "h": 500
  },
  {
   "asin": "B0GS41VVZW",
   "title": "Popping Candy, Popping Rocks Candy Individually Wrapped, 40 Mini Packs",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-10": [
  {
   "asin": "B0FP43FWPH",
   "title": "Sweets Indeed Jumbo Heart Sprinkle Mix, 3.1 oz",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B079YWPSC3",
   "title": "RG Ribbon 1.5 Inch Wired Polka Dot Ribbon, Red and White,10 Yards for Bows, Wreaths",
   "w": 264,
   "h": 500
  }
 ],
 "vcandy-11": [
  {
   "asin": "B0HCLXKS1S",
   "title": "Bedgeta Regular Mouth Mason Jar Lids 8 Pack Pink",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0G42JB6Y4",
   "title": "6 Rolls Valentine’s Day Ribbons Total 60 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-12": [
  {
   "asin": "B09G9H4RG3",
   "title": "Lindt Gourmet Truffles Assorted Chocolate Candy Gift Box, 6.8 oz.",
   "w": 500,
   "h": 498
  },
  {
   "asin": "B07VR196PK",
   "title": "Syntic 40 Pack 7oz Small Glass Jars with Cork Lids,Mason Jars",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-13": [
  {
   "asin": "B0GWKM2SDV",
   "title": "FERRERO Rocher T6 Heart Box",
   "w": 500,
   "h": 454
  },
  {
   "asin": "B00WWBBPMC",
   "title": "Morex Ribbon Wired Holiday Dots Polyester Ribbon, 1-1/2\"/50 yd, Red/White",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-14": [
  {
   "asin": "B0DXMFZ5Z3",
   "title": "Corven Chocolate Melting Wafers Bulk Bag Perfect For Dipping, Deserts",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B082RZ8Z61",
   "title": "Leecogo Jute Twine 328 Feet 2mm 3Ply Heavy Duty Jute Rope String",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-15": [
  {
   "asin": "B0D7ZFXP4N",
   "title": "ComSaf 8 oz Mason Jars, 6 Pack Small Regular Mouth Glass Jars with Lids",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C48DC3N1",
   "title": "Betty Crocker Delights Super Moist Red Velvet Cake Mix, 13.25 oz, 12 Pack",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-16": [
  {
   "asin": "B0DKDK3T5T",
   "title": "5-Piece Stainless Steel Heart Cookie Cutter Set - Valentine's Day, Birthday",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H2XYW68M",
   "title": "Cute Pink Ceramic Bud Vase, Ribbed Modern Flower Vase",
   "w": 500,
   "h": 500
  }
 ],
 "vcandy-17": [
  {
   "asin": "B003WECB5S",
   "title": "Charms Blow Pop Lollipops, Assorted Flavors, 100 Count, 4lb 1oz Box",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CZJPKFDT",
   "title": "Colored Jute String 328 Feet Durable Natural Jute Twine Perfect",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Fill a Mason Jar with Conversation Hearts",
  "paras": [
   "<p>Conversation hearts are the classic that always works.</p>",
   "<p>A mason jar of pastel hearts is tied with gingham ribbon and a heart tag here.</p>",
   "<p>Choose a jar with a wide mouth so the hearts show.</p>"
  ],
  "key": "vcandy-01"
 },
 {
  "n": 2,
  "title": "Add Gummy Hearts and a Handwritten Tag",
  "paras": [
   "<p><strong>Gummies add color and chew.</strong></p>",
   "<p>A glass jar of red and pink gummy hearts and lips has a kraft tag tied on with twine here.</p>",
   "<p>Write a short joke on the tag to make it personal.</p>"
  ],
  "key": "vcandy-02"
 },
 {
  "n": 3,
  "title": "Layer Red, White and Pink Candy",
  "paras": [
   "<p>Layers turn candy into decor.</p>",
   "<p>A tall jar holds bands of red, pink and white candy under a striped twine and ribbon here.</p>",
   "<p>Use a funnel and add each color slowly.</p>"
  ],
  "key": "vcandy-03"
 },
 {
  "n": 4,
  "title": "Pack Foil Chocolate Kisses",
  "paras": [
   "<p>Foil kisses shine through glass.</p>",
   "<p>A jar of red and silver foil-wrapped chocolates has a pink ribbon and wooden heart tag here. Choose two foil colors and fill the jar to the neck.</p>"
  ],
  "key": "vcandy-04"
 },
 {
  "n": 5,
  "title": "Line Up a Trio of Pastel Jars",
  "paras": [
   "<p>A set of three looks like a display.</p>",
   "<p>Three apothecary jars of pastel hearts have pink ribbons and kraft tags here. Use different sizes and tie each with the same ribbon.</p>"
  ],
  "key": "vcandy-05"
 },
 {
  "n": 6,
  "title": "Tie a Satin Bow on Pastel Hearts",
  "paras": [
   "<p><strong>Satin makes a simple jar feel dressy.</strong></p>",
   "<p>A glass jar of multicolored hearts is tied with a pink satin bow and a wooden tag here.</p>",
   "<p>Use a wide ribbon and a wooden tag for contrast.</p>"
  ],
  "key": "vcandy-06"
 },
 {
  "n": 7,
  "title": "Fill a Lidded Jar with Red Gummies",
  "paras": [
   "<p>A tight lid keeps gummies fresh.</p>",
   "<p>A lidded glass jar of red gummy hearts is tied with red and white ribbon here.</p>",
   "<p>Choose a jar with a rubber seal for storage.</p>"
  ],
  "key": "vcandy-07"
 },
 {
  "n": 8,
  "title": "Make a Cereal Marshmallow Jar",
  "paras": [
   "<p>Cereal marshmallows are a fun gift for a big kid.</p>",
   "<p>A mason jar of colorful marshmallows is tied with cream lace and a label here.</p>",
   "<p>Sort the marshmallows by color for a rainbow look.</p>"
  ],
  "key": "vcandy-08"
 },
 {
  "n": 9,
  "title": "Top Cotton Candy with Sprinkles",
  "paras": [
   "<p>Cotton candy is the lightest jar you can give.</p>",
   "<p>Mason jars of pink and blue cotton candy are topped with candy pearls here.</p>",
   "<p>Fill at the last minute because humidity melts it.</p>"
  ],
  "key": "vcandy-09"
 },
 {
  "n": 10,
  "title": "Use a Clear Cup with a Polka-Dot Bow",
  "paras": [
   "<p>A clear cup is a great quick packaging for a small group. A cup of red and white heart candies is wrapped with a polka-dot bow here.</p>",
   "<p><strong>Quick tip:</strong> Cover the top with cellophane and tie it with ribbon.</p>"
  ],
  "key": "vcandy-10"
 },
 {
  "n": 11,
  "title": "Add a Pink Lid and a Teacher Tag",
  "paras": [
   "<p>A jar with a custom tag is a classroom gift.</p>",
   "<p>A jar of pink and burgundy chocolates has a pink lid, a heart topper and a ribbon tag here.</p>",
   "<p>Write a thank-you note on the tag.</p>"
  ],
  "key": "vcandy-11"
 },
 {
  "n": 12,
  "title": "Fill a Jar with Truffles and a Cork Lid",
  "paras": [
   "<p><strong>Truffles make a jar feel upscale.</strong></p>",
   "<p>A jar of chocolate truffles is topped with a cork lid and red ribbon beside strawberries here.</p>",
   "<p>Choose a cork-lid jar and keep it cool.</p>"
  ],
  "key": "vcandy-12"
 },
 {
  "n": 13,
  "title": "Mix Chocolate Hearts and Candy Bars",
  "paras": [
   "<p>Mini bars are a big hit with chocolate fans.</p>",
   "<p>A jar of mini chocolate bars and foil hearts has a polka-dot ribbon and a tag here.</p>",
   "<p>Choose bars with different flavors for variety.</p>"
  ],
  "key": "vcandy-13"
 },
 {
  "n": 14,
  "title": "Roll Strawberry Cake Truffles",
  "paras": [
   "<p>Cake truffles feel homemade and fancy.</p>",
   "<p>A jar of pink truffles drizzled with white chocolate sits beside strawberries here. Chill the truffles and pack them with parchment between layers.</p>"
  ],
  "key": "vcandy-14"
 },
 {
  "n": 15,
  "title": "Layer Red Velvet Cake in a Jar",
  "paras": [
   "<p>A cake jar is a dessert you can give away.</p>",
   "<p>A jar holds red velvet layers with cream cheese frosting, raspberries and edible flowers here. Keep it refrigerated and give it within two days.</p>"
  ],
  "key": "vcandy-15"
 },
 {
  "n": 16,
  "title": "Arrange a Heart Cookie Bouquet",
  "paras": [
   "<p><strong>A cookie bouquet is a gift that looks like flowers.</strong></p>",
   "<p>A pink vase with a bow holds iced heart sugar cookies on sticks here.</p>",
   "<p>Insert sticks before baking and wrap each cookie in cellophane.</p>"
  ],
  "key": "vcandy-16"
 },
 {
  "n": 17,
  "title": "Build a Candy Bouquet in a Mason Jar",
  "paras": [
   "<p>A candy bouquet is a gift with a garden look.</p>",
   "<p>A mason jar wrapped in kraft paper and twine holds a bouquet of candy bars and lollipops here.</p>",
   "<p>Hot-glue or tape the candy to skewers and stand them in jar fill.</p>"
  ],
  "key": "vcandy-17"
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
<p>A candy jar is the fastest Valentine's gift that still looks like you planned it.</p>
<p>Fill a jar, add a ribbon and a tag, and you're done in the time it takes to wrap a card.</p>
<p>These 17 ideas cover classic hearts, gummies, chocolate, cake jars and bouquets, with tips for filling, tying and gifting each one.</p>
${photo("hero")}

<h2>Five Rules for a Candy Jar That Looks Bought</h2>
<p><strong>Use clean, dry jars.</strong> Any moisture makes candy sticky and cloudy.</p>
<p><strong>Fill to the top.</strong> A full jar looks generous; a half-empty one looks sad.</p>
<p><strong>Layer colors.</strong> Bands of red, pink and white look deliberate.</p>
<p><strong>Tie a ribbon and a tag.</strong> Use twine and kraft for rustic, satin for sweet.</p>
<p><strong>Check allergies.</strong> Add a note when nuts are present.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Common Candy Jar Mistakes (and Fixes)</h2>
<p><strong>Mixing candy and food-safe items poorly.</strong> Keep homemade treats in separate sealed jars.</p>
<p><strong>Letting chocolate melt.</strong> Keep it cool and give it the same day.</p>
<p><strong>Choosing a lid that doesn't seal.</strong> Choose a jar with a tight lid or cork.</p>
<p><strong>Overdoing the decorations.</strong> One ribbon and one tag are enough.</p>
<p>Pick one candy, one jar and one ribbon, and write a short note on the tag. The simple version is the one people remember.</p>
`;

module.exports = { body };
