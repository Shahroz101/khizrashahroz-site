// Body content for "22 Graduation Party Backdrop Ideas for Photos Guests Will Love". Converted from the Dwelling Dream source in the
// advice-led voice: all text new, photos credited to their Pinterest pins. Ends on text.

const { picture } = require("./picture-helper.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PHOTO_DIR = "graduation-party-backdrop-ideas";

const AMAZON_TAG = "dwellingdre0c-20";
function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}
const PRODUCT_DIR = "graduation-party-backdrop-ideas-products";

const PHOTOS = {
 "gbd-01": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/200339883418908698/",
  "label": "Frame a Patio Entrance with a Black, Gold and Cream Arch",
  "alt": "White arched panel with a black, gold, and cream balloon cluster at the entrance of a patio"
 },
 "hero": {
  "w": 1086,
  "h": 1448,
  "pin": "https://www.pinterest.com/pin/200339883418908698/",
  "label": "Frame a Patio Entrance with a Black, Gold and Cream Arch",
  "alt": "White arched panel with a black, gold, and cream balloon cluster at the entrance of a patio"
 },
 "gbd-02": {
  "w": 2000,
  "h": 2000,
  "pin": "https://www.pinterest.com/pin/1042020432564691437/",
  "label": "Glow with a Neon Congratulations Arch",
  "alt": "White arch with a glowing Congratulations sign and a black and gold balloon garland over a dessert table"
 },
 "gbd-03": {
  "w": 1024,
  "h": 1535,
  "pin": "https://www.pinterest.com/pin/721913015316537348/",
  "label": "Stand Giant 2026 Foil Numbers Before a Black Arch",
  "alt": "Large black 2026 foil balloon numbers on a balloon base in front of a black arch with a grad cap"
 },
 "gbd-04": {
  "w": 1638,
  "h": 1638,
  "pin": "https://www.pinterest.com/pin/1688918607325640/",
  "label": "Use a Peach Arch with Dried Flowers",
  "alt": "Peach arched backdrop with Congrats Grads script, dried flowers, and a cream balloon cluster"
 },
 "gbd-05": {
  "w": 1080,
  "h": 1440,
  "pin": "https://www.pinterest.com/pin/292593307066065656/",
  "label": "Hang a White Arch with a Name Sign and Ivory Balloons",
  "alt": "White arch panel with a name sign and black, ivory, and cream balloons scattered at the base"
 },
 "gbd-06": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/11118330334299664/",
  "label": "Write a Name in Navy and Silver on White",
  "alt": "White board with the name Congratulations Mady and a navy, white, and silver balloon garland on a patio"
 },
 "gbd-07": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/387942955425388511/",
  "label": "Stand 25 Marquee Numbers Before a Pink Balloon Arch",
  "alt": "Large white marquee numbers 25 with a pink and peach balloon arch and flowers behind"
 },
 "gbd-08": {
  "w": 1400,
  "h": 1400,
  "pin": "https://www.pinterest.com/pin/8444318047865221/",
  "label": "Mount a Round Pink Backdrop with Greenery",
  "alt": "Round pink backdrop with Grad 2026 text and a pink, peach, and gray balloon garland with greenery"
 },
 "gbd-09": {
  "w": 1200,
  "h": 1600,
  "pin": "https://www.pinterest.com/pin/1688918605958412/",
  "label": "Spell GRAD in Pallet Letters",
  "alt": "Wooden pallet wall with tall white GRAD letters and a blue, navy, and gold balloon garland"
 },
 "gbd-10": {
  "w": 1200,
  "h": 1800,
  "pin": "https://www.pinterest.com/pin/1618549863979917/",
  "label": "Hide a Fence Behind a Hedge Wall and a Garland",
  "alt": "Green hedge wall with a black, gold, and white balloon garland over a table with a grad cap"
 },
 "gbd-11": {
  "w": 735,
  "h": 919,
  "pin": "https://www.pinterest.com/pin/352125264638430527/",
  "label": "Clip Photos on a String Light Wall",
  "alt": "White backdrop with rows of photos clipped on string lights beside a lantern and a plant"
 },
 "gbd-12": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/30962316183288836/",
  "label": "Use a Black Curtain with a Balloon Corner",
  "alt": "Black curtain backdrop with a balloon garland in the corner and a small table with a Congrats Grad sign"
 },
 "gbd-13": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/97531148177054808/",
  "label": "Light a Dark Photo Wall with Strings and a Neon",
  "alt": "Black wall with strings of lights and clipped photos with a Class of 2026 neon and a lightbox sign"
 },
 "gbd-14": {
  "w": 736,
  "h": 736,
  "pin": "https://www.pinterest.com/pin/1010495235133102974/",
  "label": "Hang Sheer Curtains with Fairy Lights on a Lawn",
  "alt": "Sheer curtain with fairy lights, flowers on top, gold balloons at the sides, and lit GRAD letters on grass"
 },
 "gbd-15": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/4592616166657075520/",
  "label": "Mount Navy and Gold Paper Fans and Tassels",
  "alt": "Navy, cream, and gold paper fans and tassels on a white wall above a wicker chair"
 },
 "gbd-16": {
  "w": 1080,
  "h": 1920,
  "pin": "https://www.pinterest.com/pin/722264859035256050/",
  "label": "Drape a Cream Arch with Dried Flowers",
  "alt": "Cream draped fabric with an arch panel reading Congrats and dried flowers above candles"
 },
 "gbd-17": {
  "w": 736,
  "h": 981,
  "pin": "https://www.pinterest.com/pin/915708536748305620/",
  "label": "Use a Photo Board and Number Boxes",
  "alt": "Easel with a black photo board with clipped photos and lights beside stacked boxes spelling 2025 with GRAD on top"
 },
 "gbd-18": {
  "w": 1200,
  "h": 1500,
  "pin": "https://www.pinterest.com/pin/780389441726519949/",
  "label": "Make a Sequin Wall with Silver Balloons and Disco Balls",
  "alt": "Silver sequin wall with silver balloons and disco balls on the floor"
 },
 "gbd-19": {
  "w": 736,
  "h": 1308,
  "pin": "https://www.pinterest.com/pin/28921622602658389/",
  "label": "Place a Gown on a Stand Against a Hedge",
  "alt": "Green hedge wall with a white Congratulations sign, palm leaves, and a graduation gown on a stand"
 },
 "gbd-20": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/443112050858137235/",
  "label": "Flash a Pink Neon Congrats Grad Sign",
  "alt": "Pink neon Congrats Grad sign on a white wall with pampas grass and greenery"
 },
 "gbd-21": {
  "w": 736,
  "h": 1104,
  "pin": "https://www.pinterest.com/pin/629589222950296215/",
  "label": "Arrange Purple Flowers Around a White Arch",
  "alt": "White arch with a graduate's name, flowers in purple and white, and a grad cap"
 },
 "gbd-22": {
  "w": 1161,
  "h": 1745,
  "pin": "https://www.pinterest.com/pin/447897125464290204/",
  "label": "Wall Up Book Pages for a Senior Chapter Arch",
  "alt": "White arch with Senior Chapter Complete text and a wall of book pages with a glowing message and flowers"
 }
};

const PRODUCTS = {
 "gbd-01": [
  {
   "asin": "B0CLLR9G82",
   "title": "YMSZ Black and Gold Balloons Arch Kit, 134pcs Graduation, New Year Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CH4W8XZY",
   "title": "KARLURE Black Gold Balloons Arch Kit Garland with 22Inch Gold Star Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-02": [
  {
   "asin": "B0FC1W6BP3",
   "title": "Congrats Grad Mortarboard Neon Sign 14.5x8.6in LED Graduation Party Light",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F7XJSW3X",
   "title": "2 Pack Arch Backdrop Stand (7.2FT/6FT), Balloon Arch Stand",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-03": [
  {
   "asin": "B0FN6VP1BV",
   "title": "KALOR 16 Inch 2026 Blue Foil Number Balloons",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0B1T9ZZ84",
   "title": "Smlpuame 40 Inch Gold Number 2 Balloon, 2nd Birthday Decoration Boys Girls",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-04": [
  {
   "asin": "B0G3X1TRKH",
   "title": "Hot Pink Purple Balloon Arch Double Stuffed Balloons Artificial",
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
 "gbd-05": [
  {
   "asin": "B0H67KN6YR",
   "title": "Black Gold White Ivory Balloon Arch Kit, 134 Pcs Black Gold Balloon Garland",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0F9L4WYTR",
   "title": "Pureegg Arch Backdrop Stand and Cover Set, Metal, 7.2 ft, White",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-06": [
  {
   "asin": "B09B95QDCM",
   "title": "Zesliwy Navy Blue Silver Balloons Garland Kit, White Confetti, Party decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CWPB4277",
   "title": "Kigley 8 Pcs Custom Wooden Name Sign 8 Letter Block 78 Letter Name(Wood)",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-07": [
  {
   "asin": "B0H5Q5F724",
   "title": "Pooqla 4FT Marquee Numbers, Large Light Up Number 16th Birthday Party Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0CNWXQLBC",
   "title": "Amandir 153pcs Pink Balloon Garland Arch Kit Different Sizes 18 12 10 5inch",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-08": [
  {
   "asin": "B0D3YBRRVP",
   "title": "7.2ft Pink Arch Backdrop Cover",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0D6G5H7LT",
   "title": "135pcs Pastel Balloon Garland Arch Kit",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-09": [
  {
   "asin": "B08HR6YVP2",
   "title": "Creative Hobbies 10x10 Inch Unfinished Wood Hanging Plaque - DIY Pallet Sign",
   "w": 433,
   "h": 500
  },
  {
   "asin": "B0FGX94CG3",
   "title": "LANGASQUE Blue Silver Balloon Garland Arch Kit for Birthday Decorations",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-10": [
  {
   "asin": "B0CCKV2KB8",
   "title": "Skloopearg Artificial Grass Wall Panels",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0C5LR6TSH",
   "title": "YEPVIE Electric Balloon Pump",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-11": [
  {
   "asin": "B0FPX36N53",
   "title": "100 Pcs Wooden Clothespins for Photo Hanging Display, Mini Clothes Pins with String",
   "w": 500,
   "h": 490
  },
  {
   "asin": "B0DD6Z94FX",
   "title": "Backdrop Stand Kit - 6 Widths",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-12": [
  {
   "asin": "B0CQT8BMNF",
   "title": "10x8ft Black Backdrop Background for Photography",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H6RJQS1T",
   "title": "Black and Gold Balloon Arch Kit,129 Pcs Black Gold Birthday Balloons",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-13": [
  {
   "asin": "B0895DDN47",
   "title": "HXWEIYE 120LEDs Photo Clips String Light, 40Ft USB, Remote, 8 Modes & Timer",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07GPK3CNK",
   "title": "LECLSTAR 50 LED Photo Clips String Lights",
   "w": 407,
   "h": 500
  }
 ],
 "gbd-14": [
  {
   "asin": "B0B3544GYM",
   "title": "OWENIE White Sheer Curtains 84 inches Long 2 Panels Set for Living Room",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07D5T6DZW",
   "title": "MIULEE 2 Panels White Sheer Curtains for Living Room 54 X 84 Inches",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-15": [
  {
   "asin": "B0GF7NY44G",
   "title": "Meiduo 34 Pcs Blue Gold Party Decorations, Paper Fans Lanterns Pom Poms Set",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BWXJ9K3S",
   "title": "NICROLANDEE 15 PCS Navy Blue Gold Tissue Paper Pom Poms for Men Birthday",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-16": [
  {
   "asin": "B0DK6T125P",
   "title": "Xiomot Wedding Arch Draping Fabric 1 Panel Ivory Sheer Backdrop Drapes",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H4LJJD7W",
   "title": "Milimot 3 Rolls Ivory Ribbon,Cream Frayed Chiffon Ribbon,1 Inch x 24 Yards",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-17": [
  {
   "asin": "B0HKHCSDHV",
   "title": "Datyiiha 2027 Set Cardboard Number for Charcuterie",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B07P8TXWYH",
   "title": "Amazon Basics Easel Display Stand, Instant Floor Poster, Lightweight",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-18": [
  {
   "asin": "B0B187TRQ9",
   "title": "COKAOBE LiteGrid Series Shimmer Wall Backdrop - 24Pcs Silver",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B08FH5BP4D",
   "title": "Bezente Silver Metallic Chrome Latex Round Helium Balloons 100 Pack 12 inch",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-19": [
  {
   "asin": "B0GH6K3VPZ",
   "title": "Congrats Grad Sign",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0FH1ZN4TJ",
   "title": "Ogrmar 24 PCS Artificial Boxwood Panels, 20x20 in",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-20": [
  {
   "asin": "B0D56LKB3Z",
   "title": "LED Acrylic Congrats Grad Neon Sign Dimmable Congrats Grad Banner",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H6MCSG1K",
   "title": "GNDR 9 PCS 45\" Artificial Pampas Grass Dark Brown & Beige & Brown",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-21": [
  {
   "asin": "B0F2HCNFXG",
   "title": "RAINFLOW 8 PCS Artificial Lavender Flowers - Faux Lavender Plants Outdoor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0BTCTRMYY",
   "title": "Findosom 5Pcs Total 36FT Wisteria Artificial Flowers Garland for Decoration",
   "w": 500,
   "h": 500
  }
 ],
 "gbd-22": [
  {
   "asin": "B0GRVRH3WG",
   "title": "Star Garland Paper Chain Garland, 4 Pack Vintage Book Page Star Hanging Decor",
   "w": 500,
   "h": 500
  },
  {
   "asin": "B0H985ZY4J",
   "title": "Gifcomda 2 Pack Arch Backdrop Stand (7.2FT/6FT), Metal Arch Backdrop Stand",
   "w": 500,
   "h": 500
  }
 ]
};

const IDEAS = [
 {
  "n": 1,
  "title": "Frame a Patio Entrance with a Black, Gold and Cream Arch",
  "paras": [
   "<p>A panel arch at an entrance catches guests first and sets the party's tone.</p>",
   "<p>A white arched panel holds a black, gold and cream balloon cluster at the edge of a patio.</p>",
   "<p>Clip the cluster to the top left corner rather than the center, so the panel looks relaxed. Weight the bottom with sandbags.</p>"
  ],
  "key": "gbd-01"
 },
 {
  "n": 2,
  "title": "Glow with a Neon Congratulations Arch",
  "paras": [
   "<p><strong>Neon doubles as a light source, which is useful for an evening photo spot.</strong></p>",
   "<p>A white arch holds a glowing Congratulations sign and a black and gold balloon garland above a dessert table.</p>",
   "<p>Rent the sign from an event shop, about $60 to $120 for the day. Place it near an outlet and hide the cord behind the arch.</p>"
  ],
  "key": "gbd-02"
 },
 {
  "n": 3,
  "title": "Stand Giant 2026 Foil Numbers Before a Black Arch",
  "paras": [
   "<p>Big numbers tell the year without needing any words.</p>",
   "<p>Large black 2026 foil numbers rest on a balloon base in front of a black arch with a grad cap.</p>",
   "<p>Buy 34-inch numbers and fill them with air, not helium, so they stand. Tape them to a backing so they don't flip in a breeze.</p>"
  ],
  "key": "gbd-03"
 },
 {
  "n": 4,
  "title": "Use a Peach Arch with Dried Flowers",
  "paras": [
   "<p>Warm peach is gentle for daytime photos and flatters nearly everyone.</p>",
   "<p>A peach arched backdrop has Congrats Grads script, dried flowers and a cream balloon cluster. Place the dried flowers on the left side and the balloons at the base. Use a matte balloon so the color stays soft in photos. Dried stems also survive heat better than fresh ones, which matters on a sunny patio.</p>"
  ],
  "key": "gbd-04"
 },
 {
  "n": 5,
  "title": "Hang a White Arch with a Name Sign and Ivory Balloons",
  "paras": [
   "<p>If you want minimal, a plain arch and a few balloons can be enough.</p>",
   "<p>A white arch panel carries a name sign and black, ivory and cream balloons scattered at its base. Scatter the balloons in loose clusters of three to five and vary sizes. A name sign should be large enough to read in a photo.</p>"
  ],
  "key": "gbd-05"
 },
 {
  "n": 6,
  "title": "Write a Name in Navy and Silver on White",
  "paras": [
   "<p><strong>A name board takes almost no setup and gives a graduate's photo a target.</strong></p>",
   "<p>A white board reads Congratulations Mady beside a navy, white and silver balloon garland on a patio.</p>",
   "<p>Order a board about 3 feet wide so the name fills the frame. Use navy letters for good contrast. Spell-check the name against the invitation before you pay for printing, since it can't be fixed later.</p>"
  ],
  "key": "gbd-06"
 },
 {
  "n": 7,
  "title": "Stand 25 Marquee Numbers Before a Pink Balloon Arch",
  "paras": [
   "<p>Lit numbers make the year feel like an event.</p>",
   "<p>Large white marquee numbers 25 stand in front of a pink and peach balloon arch and flowers.</p>",
   "<p>Rent the numbers at about 4 feet tall, and place them on the floor leaning on a wall. Fill gaps with real or faux flowers. Check the batteries the night before, because dead marquee bulbs are the most common small failure.</p>"
  ],
  "key": "gbd-07"
 },
 {
  "n": 8,
  "title": "Mount a Round Pink Backdrop with Greenery",
  "paras": [
   "<p>A round panel is a change from the usual arch and it looks modern.</p>",
   "<p>A round pink backdrop with Grad 2026 text has a pink, peach and gray balloon garland and greenery.</p>",
   "<p>Use a round frame about 6 feet across and lash the balloons with wire. Add greenery to soften the edges.</p>"
  ],
  "key": "gbd-08"
 },
 {
  "n": 9,
  "title": "Spell GRAD in Pallet Letters",
  "paras": [
   "<p>A pallet wall is the cheapest backdrop you can build, and it suits an outdoor party.</p>",
   "<p>A wooden pallet wall holds tall white GRAD letters and a blue, navy and gold balloon garland.</p>",
   "<p>Screw the letters into the pallet from behind so they don't shift. Use a paint pen for any touch-ups.</p>"
  ],
  "key": "gbd-09"
 },
 {
  "n": 10,
  "title": "Hide a Fence Behind a Hedge Wall and a Garland",
  "paras": [
   "<p>A hedge wall gives you a backdrop that looks like it's part of the yard. A green hedge wall holds a black, gold and white balloon garland above a table with a grad cap.</p>",
   "<p><strong>Quick tip:</strong> Buy panels that snap together, about 3 by 3 feet each. Tie the garland in at the top and set a table in front.</p>"
  ],
  "key": "gbd-10"
 },
 {
  "n": 11,
  "title": "Clip Photos on a String Light Wall",
  "paras": [
   "<p>A photo wall is a backdrop and an activity.</p>",
   "<p>A white backdrop has rows of photos clipped to string lights beside a lantern and a plant.</p>",
   "<p>Pick about 30 photos, and hang them in rows about 8 inches apart. Use warm white lights with a timer. Put a small lamp or lantern beside it so the photos don't fall into shadow after sunset, and leave a few clothespins free so guests can add their own pictures during the party.</p>"
  ],
  "key": "gbd-11"
 },
 {
  "n": 12,
  "title": "Use a Black Curtain with a Balloon Corner",
  "paras": [
   "<p><strong>Black curtains hide a messy wall and are easy to hang.</strong></p>",
   "<p>A black curtain backdrop has a balloon garland in one corner and a small table with a Congrats Grad sign.</p>",
   "<p>Buy or rent a curtain 8 feet tall, and hang it from a rod or pipe-and-drape frame. Steam it before the party.</p>"
  ],
  "key": "gbd-12"
 },
 {
  "n": 13,
  "title": "Light a Dark Photo Wall with Strings and a Neon",
  "paras": [
   "<p>Dark walls make photos and lights pop, and they feel like a lounge.</p>",
   "<p>A black wall holds strings of lights, clipped photos, a Class of 2026 neon and a lightbox sign.</p>",
   "<p>Mount a black board or cloth on the wall, and clip photos on wire. Keep the neon off to one side.</p>"
  ],
  "key": "gbd-13"
 },
 {
  "n": 14,
  "title": "Hang Sheer Curtains with Fairy Lights on a Lawn",
  "paras": [
   "<p>This works on grass, where there's no wall to lean on.</p>",
   "<p>A sheer curtain with fairy lights, flowers on top and gold balloons at the sides stands beside lit GRAD letters on grass. Use a freestanding frame with weighted bases, and stake the legs if it's breezy. Light it at dusk. Shoot a test photo in the light you'll have at the party and move the lights if they flare.</p>"
  ],
  "key": "gbd-14"
 },
 {
  "n": 15,
  "title": "Mount Navy and Gold Paper Fans and Tassels",
  "paras": [
   "<p>Paper fans are inexpensive and look handmade in the best way.</p>",
   "<p>Navy, cream and gold paper fans and tassels hang on a white wall above a wicker chair. Mount the fans in a fan-shaped cluster and use removable tape. A chair below gives people a place to sit. A wicker chair or bench beneath it turns the corner into a seat for grandparents, and keeps the setup from feeling like a wall of paper.</p>"
  ],
  "key": "gbd-15"
 },
 {
  "n": 16,
  "title": "Drape a Cream Arch with Dried Flowers",
  "paras": [
   "<p><strong>Draped fabric softens a hard arch and photographs beautifully.</strong></p>",
   "<p>Cream draped fabric surrounds an arch panel reading Congrats with dried flowers above candles.</p>",
   "<p>Use two yards of chiffon or linen, and pin it to the top corners. Let it fall in loose swoops. Steam or iron the fabric the night before, as wrinkles show up badly in flash photos.</p>"
  ],
  "key": "gbd-16"
 },
 {
  "n": 17,
  "title": "Use a Photo Board and Number Boxes",
  "paras": [
   "<p>A board and boxes are simple to make and can be reused at another party.</p>",
   "<p>An easel holds a black photo board with clipped photos and lights beside stacked boxes spelling 2025 with GRAD on top.</p>",
   "<p>Paint cardboard boxes white and stencil the numbers. Use a clip board for photos and lights.</p>"
  ],
  "key": "gbd-17"
 },
 {
  "n": 18,
  "title": "Make a Sequin Wall with Silver Balloons and Disco Balls",
  "paras": [
   "<p>A sequin wall is the right choice for a night party.</p>",
   "<p>A silver sequin wall has silver balloons and disco balls on the floor.</p>",
   "<p>Buy a sequin panel about 6 by 8 feet, and add disco balls in two sizes. Light it with a spotlight. Spotlights from both sides create even sparkle without glare, and a fan nearby will make the sequins shimmer a little, but keep the disco balls on the ground where guests can't knock them over.</p>"
  ],
  "key": "gbd-18"
 },
 {
  "n": 19,
  "title": "Place a Gown on a Stand Against a Hedge",
  "paras": [
   "<p>A gown gives the backdrop a focal object.</p>",
   "<p>A green hedge wall holds a white Congratulations sign, palm leaves and a graduation gown on a stand.</p>",
   "<p>Steam the gown and use a dress form or a coat stand. Add palm leaves for height. A friend can hold the gown's hem for a moment if you're shooting outdoors in wind, and a weighted base keeps the stand from tipping when the breeze shifts.</p>"
  ],
  "key": "gbd-19"
 },
 {
  "n": 20,
  "title": "Flash a Pink Neon Congrats Grad Sign",
  "paras": [
   "<p>A neon sign is the quickest way to update a plain wall. A pink neon Congrats Grad sign hangs on a white wall beside pampas grass and greenery.</p>",
   "<p><strong>Quick tip:</strong> Choose a sign about 24 inches wide and hang it at about 5 feet high. Add pampas for contrast. Mount it with clear hooks so you don't leave holes in the wall, and unplug it when the party is over.</p>"
  ],
  "key": "gbd-20"
 },
 {
  "n": 21,
  "title": "Arrange Purple Flowers Around a White Arch",
  "paras": [
   "<p>Florals give a backdrop a calmer, more formal look.</p>",
   "<p>A white arch shows a graduate's name, purple and white flowers and a grad cap.</p>",
   "<p>Use faux flowers for a long party, or real ones if it's a few hours. Attach them with zip ties at the corners. Keep the flower colors to two, since three or more make the arch look busy.</p>"
  ],
  "key": "gbd-21"
 },
 {
  "n": 22,
  "title": "Wall Up Book Pages for a Senior Chapter Arch",
  "paras": [
   "<p><strong>A wall of pages ties the theme to a literal chapter, and it's cheap to make.</strong></p>",
   "<p>A white arch reads Senior Chapter Complete over a wall of book pages with a glowing message and flowers.</p>",
   "<p>Glue pages to foam board, and overlap them like shingles. Add a light strand behind the message.</p>"
  ],
  "key": "gbd-22"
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
<p>The backdrop is the one decoration that every guest will be photographed in front of. It shows up in the announcement, the Instagram posts and the framed print on the grandparents' mantel.</p>
<p>So it deserves more planning than the napkins. Below are twenty-two setups, from a single arch panel to a full wall, with the sizes and lighting details that decide whether the photos look professional.</p>
${photo("hero")}

<h2>Size, Lighting and Distance Decide the Photo</h2>
<p>A backdrop should be at least 6 feet wide and 7 feet tall for a single person, and 8 by 8 if you want groups. Anything smaller and you'll see the edges of the wall in every photo.</p>
<p>Put the backdrop where daylight reaches it but not directly. A spot near a window works, facing the light. Stand the guests about four feet in front of the backdrop so the background stays soft.</p>

${IDEAS.map(ideaBlock).join("\n\n")}

<h2>Anchoring It So It Lasts the Party</h2>
<p>Every backdrop falls over at some point, usually when a child runs past. Use sandbags on stand bases, and weigh arch panels with a brick hidden behind them. Tape balloon garlands to the wall in at least three spots.</p>
<p>Outdoors, check the wind before you start. A light arch can tip over in a 10 mph gust, and a fabric backdrop turns into a sail. If it's breezy, move the setup against a wall or fence.</p>
<p>Keep a small repair kit nearby: zip ties, tape, safety pins and a few spare balloons. You'll use at least two things from it before dessert.</p>
`;

module.exports = { body };
