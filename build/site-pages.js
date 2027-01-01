// Every non-article page (plus the article wrapper) is generated here from
// the normalized post list, so the homepage, category pages, search index
// and sitemap stay in sync automatically as articles are added.
const fs = require("fs");
const path = require("path");
const {
  SITE,
  CATEGORIES,
  COLOR_IDEAS_SLUGS,
  EDITOR_PICKS,
  CATEGORY_COVERS,
  icons,
  sortNewest,
  pictureFromPath,
  shortDate,
  setFooterPosts,
  page,
} = require("./site-shell.js");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writePage(DIST, slug, html) {
  const dir = slug ? path.join(DIST, slug) : DIST;
  ensureDir(dir);
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// "September 27, 2026" -> "2026-09-27" for sitemap <lastmod>.
function toIsoDate(dateStr) {
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/* ---------------- Shared fragments ---------------- */

const pill = (p) => `<a class="pill" href="/${p.categorySlug}/">${p.category}</a>`;
const readTime = (p) => `<span class="read">${icons.clock}${p.readingTime.replace(/ min read/i, " Min Read")}</span>`;
const dateOf = (p) => (p.date ? `<span class="date">${shortDate(p.date)}</span>` : "");
const titleLink = (p) => `<a href="/${p.slug}/">${p.title}</a>`;

function byline(...extra) {
  return `<p class="byline"><span>By <a href="/about/">${SITE.author}</a></span>${extra.filter(Boolean).join("")}</p>`;
}

function photoLink(p, opts) {
  return `<a href="/${p.slug}/" class="photo" tabindex="-1" aria-hidden="true">${pictureFromPath(p.image, p.alt, opts)}</a>`;
}

// Photo on top, text below. main.js builds the same markup for search results.
function card(p) {
  return `<article class="card">
        ${photoLink(p)}
        <p class="meta">${pill(p)}${dateOf(p)}</p>
        <h3>${titleLink(p)}</h3>
        ${byline(readTime(p))}
      </article>`;
}

// Photo with a white panel cut into its bottom corner.
function cutCard(p, side) {
  const meta = `<p class="meta">${pill(p)}${dateOf(p)}</p>`;
  const title = `<h3>${titleLink(p)}</h3>`;
  return `<article class="cut cut--${side}">
        ${photoLink(p)}
        <div class="cut-panel">
          ${side === "right" ? meta + title : title + meta}
          ${byline(readTime(p))}
        </div>
      </article>`;
}

// Title set in white over a darkened photo.
function overlayCard(p) {
  return `<article class="overlay">
        ${photoLink(p)}
        <div class="overlay-copy">
          <h3>${titleLink(p)}</h3>
          <p class="meta">${pill(p)}${dateOf(p)}${readTime(p)}</p>
        </div>
      </article>`;
}

// Photo left, text right, hairline below.
function row(p) {
  return `<article class="row">
        ${photoLink(p)}
        <div>
          <p class="meta">${pill(p)}${readTime(p)}</p>
          <h3>${titleLink(p)}</h3>
          <p class="excerpt">${p.excerpt}</p>
          ${byline(dateOf(p))}
        </div>
      </article>`;
}

function cardGrid(posts, className = "blog-grid") {
  return `<div class="${className}">
      ${posts.map(card).join("\n      ")}
    </div>`;
}

function sectionHead(id, title, sub, href = "", label = "") {
  return `<div class="section-head">
        <h2 id="${id}">${title}</h2>${sub ? `<p>${sub}</p>` : ""}
        ${href ? `<a href="${href}">${label}</a>` : ""}
      </div>`;
}

function pillCloud(label = "Browse by room or topic") {
  return `<nav class="pill-cloud" aria-label="${label}">
      ${CATEGORIES.concat([{ name: "Color Ideas", slug: "color-ideas" }])
        .map((c) => `<a class="pill" href="/${c.slug}/">${c.name}</a>`)
        .join("\n      ")}
    </nav>`;
}

function pageHero({ heading, lede, extra = "" }) {
  return `<section class="page-hero">
  <div class="wrap">
    <h1>${heading}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ""}
    ${extra}
  </div>
</section>`;
}

function coverFor(posts, slug) {
  const inCat = sortNewest(posts.filter((p) => p.categorySlug === slug));
  return posts.find((p) => p.slug === CATEGORY_COVERS[slug]) || inCat[0];
}

function roomTiles(posts) {
  return `<div class="tiles">
      ${CATEGORIES.map(
        (c) => `<a href="/${c.slug}/" class="tile">${pictureFromPath(coverFor(posts, c.slug).image, "")}<span><strong>${c.name}</strong>${plural(posts.filter((p) => p.categorySlug === c.slug).length, "idea")}</span></a>`
      ).join("\n      ")}
    </div>`;
}

function searchForm(id = "q", { autofocus = false, placeholder = "Try “small bathroom” or “sage green”" } = {}) {
  return `<form class="search-form" action="/search/" method="get" role="search">
      <label for="${id}" class="visually-hidden">Search the site</label>
      <input id="${id}" type="search" name="q" placeholder="${placeholder}" autocomplete="off"${autofocus ? " autofocus" : ""}>
      <button type="submit" class="btn-primary">Search</button>
    </form>`;
}

const searchBox = `<h2>Search</h2>
      ${searchForm("q-side", { placeholder: "Room, color, season" })}`;

function topPosts(posts) {
  return `<h2>Top Posts</h2>
      <div class="side-posts">
      ${posts.map((p) => `<article class="card">${photoLink(p)}<h3>${titleLink(p)}</h3>${byline(readTime(p))}</article>`).join("\n      ")}
      </div>`;
}

const picksFrom = (posts) => EDITOR_PICKS.map((s) => posts.find((p) => p.slug === s)).filter(Boolean);

// Rows with a sidebar. main.js shows them twelve at a time; without
// JavaScript the whole list is there.
function listing(list, posts) {
  const shown = new Set(list.slice(0, 12).map((p) => p.slug));
  return `<section class="listing">
  <div class="wrap with-side">
    <div>
      <div class="rows" data-more>
      ${list.map(row).join("\n      ")}
      </div>
    </div>
    <aside class="side" aria-label="More to browse">
      ${searchBox}
      <h2>Categories</h2>
      ${pillCloud()}
      ${topPosts(picksFrom(posts).filter((p) => !shown.has(p.slug)).slice(0, 2))}
    </aside>
  </div>
</section>`;
}

function aboutBand() {
  return `<section class="about">
  <div class="wrap about-grid">
    <div class="portrait">${pictureFromPath("/images/hero/author-khizra.jpg", "Khizra outdoors, smiling", { loading: "eager" })}</div>
    <div>
      <h1>Decorating should feel exciting, not overwhelming.</h1>
      <p>Hi, I'm Khizra. I believe a beautiful home doesn't have to be complicated, expensive, or perfectly styled all the time.</p>
      <p>I'm here to share the decorating ideas, color combinations, cozy corners, and little details that can make your space feel more like you.</p>
      <p>Whether you're refreshing one room or dreaming up an entirely new home: pretty rooms, practical ideas, and plenty of reasons to redecorate.</p>
    </div>
  </div>
</section>`;
}

/* ---------------- Home ---------------- */

// Newest first, leaving out holiday and party posts (they have their own section).
const HOLIDAY = /valentine|christmas|easter|halloween|thanksgiving|new year|mother'?s day|graduation|elf on/i;
function everyday(posts) {
  return sortNewest(posts).filter((p) => p.categorySlug !== "seasonal-holidays" && !HOLIDAY.test(p.title));
}

function writeHome(DIST, posts) {
  const fresh = everyday(posts);
  const used = new Set();
  const use = (list) => (list.forEach((p) => used.add(p.slug)), list);
  // Every post appears once: hand-picked reads are set aside first, then the
  // other sections take the newest post that is left from each room.
  const reads = picksFrom(posts);
  const picks = use([3, 1, 2, 0, 4, 5].map((i) => reads[i]).filter(Boolean));
  const from = (...slugs) =>
    slugs.map((slug) => use([fresh.find((p) => p.categorySlug === slug && !used.has(p.slug))].filter(Boolean))[0]).filter(Boolean);

  const lead = use([fresh.find((p) => !used.has(p.slug))])[0];
  // The three newest after the lead, each from a different room.
  const trending = [];
  for (const p of fresh) {
    if (trending.length === 3) break;
    if (!used.has(p.slug) && ![lead, ...trending].some((q) => q.category === p.category)) trending.push(p);
  }
  use(trending);
  const rooms = use(["living-room", "bedroom", "kitchen", "bathroom"].map((s) => coverFor(posts, s)).filter((p) => !used.has(p.slug)));
  const weekly = from("decorating", "outdoor-garden", "home-office");
  const [feature] = from("dining-room");
  const season = use(sortNewest(posts.filter((p) => p.categorySlug === "seasonal-holidays")).slice(0, 4));
  const latest = use(fresh.filter((p) => !used.has(p.slug)).slice(0, 5));
  const banner = posts.find((p) => p.slug === "pink-bedroom-ideas");

  const body = `
  <h1 class="visually-hidden">Khizra's Little Home: home decor ideas for every room</h1>
  <section class="wide lead" aria-label="Featured idea">
    ${photoLink(lead, { loading: "eager" })}
    <div class="lead-copy">
      <div>
        <p class="meta">${pill(lead)}${readTime(lead)}</p>
        <h2>${titleLink(lead)}</h2>
        ${byline(dateOf(lead))}
      </div>
      <p class="lead-excerpt">${lead.excerpt}</p>
    </div>
  </section>

  <section class="wide section" aria-labelledby="t-new">
      ${sectionHead("t-new", "Fresh Ideas", "Just added", "/blog/", "Discover All")}
      <div class="grid-3">
      ${trending.map((p) => cutCard(p, "right")).join("\n      ")}
      </div>
  </section>

  <section class="wide section" aria-labelledby="t-selected">
      ${sectionHead("t-selected", "Selected Posts", "Best place to begin", "/start-here/", "See More")}
      <div class="selected">
        <article class="card card--big">
          ${photoLink(picks[0])}
          <p class="meta">${pill(picks[0])}${readTime(picks[0])}</p>
          <h3>${titleLink(picks[0])}</h3>
          ${byline(dateOf(picks[0]))}
        </article>
        ${picks.slice(1, 3).map(overlayCard).join("\n        ")}
      </div>
  </section>

  <section class="section banner-wrap" aria-labelledby="t-color">
    <div class="banner">
      ${pictureFromPath(banner.image, "")}
      <div>
        <h2 id="t-color">Start with a color</h2>
        <p>Whole rooms done in white, sage, pink, blue and black.</p>
        <a href="/color-ideas/" class="btn-white">See color ideas</a>
      </div>
    </div>
  </section>

  <section class="wide section" aria-labelledby="t-weekly">
      ${sectionHead("t-weekly", "Around the House", "Inside and out", "/blog/", "Show All")}
      <div class="grid-3">
      ${weekly.map((p) => cutCard(p, "left")).join("\n      ")}
      </div>
  </section>

  <section class="wide section" aria-labelledby="t-rooms">
      ${sectionHead("t-rooms", "Explore by Room", "Pick where to start")}
      <div class="grid-4 topics">
      ${rooms
        .map(
          (p) => `<article class="card">
        ${photoLink(p)}
        <p class="meta">${pill(p)}${readTime(p)}</p>
        <h3>${titleLink(p)}</h3>
        <a href="/${p.categorySlug}/" class="more">All ${p.category.toLowerCase()} ideas</a>
      </article>`
        )
        .join("\n      ")}
      </div>
  </section>

  <section class="wide section ruled" aria-label="Featured idea">
    <article class="feature">
      ${photoLink(feature)}
      <div class="feature-copy">
        <p class="meta">${pill(feature)}${dateOf(feature)}</p>
        <h2>${titleLink(feature)}</h2>
        <p class="excerpt">${feature.excerpt}</p>
        ${byline(readTime(feature))}
      </div>
    </article>
  </section>

  <section class="wide section" aria-labelledby="t-choice">
      ${sectionHead("t-choice", "Khizra's Choice", "Worth your time", "/start-here/", "See More")}
      <div class="grid-3">
      ${picks.slice(3, 6).map(overlayCard).join("\n      ")}
      </div>
  </section>

  <section class="wide section" aria-labelledby="t-season">
      ${sectionHead("t-season", "In Season", "Holidays and seasonal decor", "/seasonal-holidays/", "See All")}
      ${cardGrid(season, "grid-4")}
  </section>

  <section class="wide section ruled" aria-labelledby="t-latest">
    <div class="with-side">
      <div>
        ${sectionHead("t-latest", "Latest Posts", "More new ideas")}
        <div class="rows">
      ${latest.map(row).join("\n      ")}
        </div>
        <a href="/blog/" class="btn-primary rows-more">See all ideas</a>
      </div>
      <aside class="side" aria-label="About and categories">
        <h2>Hi, I'm Khizra</h2>
        <a href="/about/" class="side-portrait" tabindex="-1" aria-hidden="true">${pictureFromPath("/images/hero/author-khizra.jpg", "")}</a>
        <p>I share decorating ideas, color combinations and little details that make a home feel more like you.</p>
        <a href="/about/" class="more">More about me</a>
        <h2>Categories</h2>
        ${pillCloud()}
        ${topPosts(["kids-dorm-rooms", "entryway"].map((s) => coverFor(posts, s)).filter((p) => !used.has(p.slug)))}
      </aside>
    </div>
  </section>`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        description: SITE.tagline,
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/search/?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#khizra`,
        name: SITE.author,
        jobTitle: "Home Decor Writer & Interior Stylist",
        url: `${SITE.url}/about/`,
        image: `${SITE.url}/images/hero/author-khizra.jpg`,
        ...(SITE.pinterest ? { sameAs: [SITE.pinterest] } : {}),
      },
      {
        "@type": "Blog",
        "@id": `${SITE.url}/#blog`,
        name: "Khizra's Little Home Journal",
        url: `${SITE.url}/blog/`,
        publisher: { "@id": `${SITE.url}/#khizra` },
      },
    ],
  };

  writePage(
    DIST,
    "",
    page({
      title: "Khizra's Little Home — Pretty homes, practical ideas, and a strong point of view",
      description: SITE.description,
      canonical: `${SITE.url}/`,
      current: "/",
      body,
      jsonLd,
    })
  );
}

/* ---------------- Blog hub, categories, collections ---------------- */

function writeBlog(DIST, posts) {
  const all = sortNewest(posts);
  const body = `
${pageHero({
  heading: "All decorating ideas",
  lede: "Every guide, newest first — decor, color, and seasonal inspiration for making your home feel like you.",
})}
${listing(all, posts)}`;
  writePage(
    DIST,
    "blog",
    page({
      title: "All Decorating Ideas — Khizra's Little Home",
      description: "Every home decor article from Khizra's Little Home — decorating guides, color palettes, and seasonal ideas, sorted newest first.",
      canonical: `${SITE.url}/blog/`,
      current: "/blog/",
      body,
    })
  );
}

function writeCategoryPages(DIST, posts) {
  CATEGORIES.forEach((c) => {
    const inCat = sortNewest(posts.filter((p) => p.categorySlug === c.slug));
    const body = `
${pageHero({
  heading: `${c.name} ideas`,
  lede: c.blurb,
})}
${listing(inCat, posts)}`;
    writePage(
      DIST,
      c.slug,
      page({
        title: `${c.name} Ideas — Khizra's Little Home`,
        description: `${c.blurb} ${plural(inCat.length, "decorating guide")} from Khizra's Little Home.`,
        canonical: `${SITE.url}/${c.slug}/`,
        current: `/${c.slug}/`,
        body,
        image: inCat[0] ? inCat[0].image : undefined,
      })
    );
  });
}

function writeColorIdeas(DIST, posts) {
  const picked = COLOR_IDEAS_SLUGS.map((s) => posts.find((p) => p.slug === s)).filter(Boolean);
  const body = `
${pageHero({
  heading: "Color ideas",
  lede: "Paint colors, palettes, and the rooms that prove them — from calm neutrals and sage greens to moody blacks and blush pinks.",
})}
${listing(picked, posts)}`;
  writePage(
    DIST,
    "color-ideas",
    page({
      title: "Color Ideas — Khizra's Little Home",
      description: "Paint colors, palettes, and color-led room ideas from Khizra's Little Home — neutrals, greens, pinks, blues, blacks, and the rooms that make them work.",
      canonical: `${SITE.url}/color-ideas/`,
      current: "/color-ideas/",
      body,
      image: picked[0] ? picked[0].image : undefined,
    })
  );
}

/* ---------------- Search ---------------- */

function writeSearch(DIST, posts) {
  const index = sortNewest(posts).map((p) => ({
    s: p.slug,
    t: p.title,
    e: p.excerpt,
    c: p.category,
    cs: p.categorySlug,
    r: p.readingTime,
    i: p.image,
  }));
  fs.writeFileSync(path.join(DIST, "search-index.json"), JSON.stringify(index));

  const body = `
${pageHero({
  heading: "Find an idea",
  lede: "Search every decorating guide by room, color, style, or season.",
  extra: searchForm("q", { autofocus: true }),
})}
<section class="section" data-search-page data-index="/search-index.json">
  <div class="wrap">
    <p class="search-status" data-search-status aria-live="polite">Start typing, or try one of the rooms below.</p>
    <div class="blog-grid" data-search-results></div>
    <noscript><p class="search-status">Search needs JavaScript turned on — browse by room instead:</p></noscript>
    ${pillCloud()}
  </div>
</section>`;
  writePage(
    DIST,
    "search",
    page({
      title: "Search — Khizra's Little Home",
      description: `Search every decorating guide on Khizra's Little Home by room, color, style, or season.`,
      canonical: `${SITE.url}/search/`,
      current: "/search/",
      body,
      extraHead: `<meta name="robots" content="noindex, follow">\n`,
    })
  );
}

function writeNotFound(DIST, posts) {
  const body = `
${pageHero({
  heading: "That page isn't here.",
  lede: "It may have moved, or the link had a typo. Search for what you were after, or pick a room below.",
  extra: searchForm("q404"),
})}
<section class="section">
  <div class="wrap">
    ${pillCloud()}
    <div class="section-head">
      <h2>Reader favorites</h2>
    </div>
    ${cardGrid(EDITOR_PICKS.map((s) => posts.find((p) => p.slug === s)).filter(Boolean).slice(0, 3))}
  </div>
</section>`;
  fs.writeFileSync(
    path.join(DIST, "404.html"),
    page({
      title: "Page not found — Khizra's Little Home",
      description: "That page isn't here — search the site or browse by room.",
      canonical: `${SITE.url}/404.html`,
      body,
      extraHead: `<meta name="robots" content="noindex">\n`,
    })
  );
}

/* ---------------- About, Start here, Contact ---------------- */

function writeAbout(DIST, posts) {
  const rooms = CATEGORIES.map((c) => `<li><a href="/${c.slug}/">${c.name}</a></li>`).join("\n        ");
  const body = `
${aboutBand()}
<section class="section prose">
  <div class="wrap narrow">
    <h2>What you'll find here</h2>
    <p>Decorating guides organized room by room and idea by idea. Most posts are numbered lists you can skim in a few minutes and act on over a weekend; the rest are longer how-tos for the projects that need a plan.</p>
    <ul class="link-columns">
        ${rooms}
    </ul>
    <h2>How these guides are written</h2>
    <p>Every idea is illustrated, and photos are credited to their sources. I lean toward what's actually doable — one change at a time, in a real home, on a real budget — rather than rooms that only exist in showrooms.</p>
    <p>New here? The <a href="/start-here/">start here</a> page walks you through the best first reads.</p>
    <h2>Work with me</h2>
    <p>I'm open to collaborating with home and decor brands whose products I'd genuinely use. If that sounds like a fit, <a href="/contact/">get in touch</a> with the details.</p>
  </div>
</section>`;
  writePage(
    DIST,
    "about",
    page({
      title: "About Khizra — Khizra's Little Home",
      description: "Meet Khizra, the home decor writer behind pretty rooms, practical ideas, and a strong point of view.",
      canonical: `${SITE.url}/about/`,
      current: "/about/",
      body,
      image: "/images/hero/author-khizra.jpg",
    })
  );
}

function writeStartHere(DIST, posts) {
  const picks = EDITOR_PICKS.map((s) => posts.find((p) => p.slug === s)).filter(Boolean).slice(0, 5);
  const body = `
${pageHero({
  heading: "Start here.",
  lede: "A short path through the site if you've just arrived: pick your room, read a handful of guides, and leave with one thing to actually do this weekend.",
})}
<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>Pick the room you're thinking about</h2><p>Each room has its own collection of guides, newest first.</p>
    </div>
    ${roomTiles(posts)}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>Read these five first</h2><p>They cover the thinking — color, proportion, restraint — that the rest of the site builds on.</p>
    </div>
    ${cardGrid(picks, "blog-grid")}
  </div>
</section>
<section class="section prose">
  <div class="wrap narrow">
    <h2>After that, do one thing</h2>
    <p>Don't try to redo a whole room from one article. Pick a single idea — a new lamp, a rearranged shelf, a different paint color — and finish that. Small, finished changes add up faster than big, half-started ones.</p>
    <h2>Looking for something specific?</h2>
    <p>Use the <a href="/search/">search page</a> for a room, color, style, or season, or browse <a href="/color-ideas/">color ideas</a> and <a href="/seasonal-holidays/">seasonal decorating</a> directly.</p>
  </div>
</section>`;
  writePage(
    DIST,
    "start-here",
    page({
      title: "Start Here — Khizra's Little Home",
      description: "New to Khizra's Little Home? Pick your room, read five foundational guides, and leave with one thing to do this weekend.",
      canonical: `${SITE.url}/start-here/`,
      current: "/start-here/",
      body,
    })
  );
}

function writeContact(DIST) {
  const body = `
${pageHero({
  heading: "Get in touch",
  lede: "Questions about a post, collaboration ideas, or just want to say hi? Email is the best way to reach me.",
})}
<section class="section prose">
  <div class="wrap narrow">
    <div class="contact-card">
      <p class="contact-label">Email</p>
      <a class="contact-email" href="mailto:${SITE.email}">${SITE.email}</a>
      <a href="mailto:${SITE.email}?subject=Hello%20from%20khizraslittlehome.com" class="btn-primary">Write to me <span class="arrow" aria-hidden="true">→</span></a>
      ${SITE.pinterest ? `<p class="contact-alt">You can also find me on <a href="${SITE.pinterest}" rel="me noopener" target="_blank">Pinterest</a>.</p>` : ""}
    </div>
    <h2>Brands and collaborations</h2>
    <p>I'm open to working with home and decor brands whose products I'd genuinely use in my own space. Email me with what you have in mind and I'll get back to you if it's a fit.</p>
    <h2>Found a mistake?</h2>
    <p>If a photo credit is wrong, a link is broken, or something in a guide doesn't add up, let me know — I'd rather fix it than leave it.</p>
  </div>
</section>`;
  writePage(
    DIST,
    "contact",
    page({
      title: "Contact — Khizra's Little Home",
      description: "Get in touch with Khizra's Little Home — questions, collaboration ideas, corrections, or just to say hi.",
      canonical: `${SITE.url}/contact/`,
      current: "/contact/",
      body,
    })
  );
}

/* ---------------- Legal ---------------- */

const LEGAL_UPDATED = "October 2026";

function writePrivacy(DIST) {
  const body = `
${pageHero({ heading: "Privacy Policy", lede: `Last updated ${LEGAL_UPDATED}.` })}
<section class="section prose">
  <div class="wrap narrow">
    <p>This site is a personal home decor blog. It collects as little information as it can while still working properly. This page explains what is collected, why, and the choices you have.</p>

    <h2>What this site collects</h2>
    <h3>Analytics</h3>
    <p>khizraslittlehome.com uses Google Analytics to understand which pages are read and how visitors find the site. Google Analytics sets cookies and collects standard, non-identifying information such as the pages you visit, how long you stay, the type of device and browser you use, and your approximate (city-level) location. This data is aggregated and is not used to identify you personally.</p>
    <h3>Email</h3>
    <p>If you email me through the <a href="/contact/">contact page</a>, I'll have your email address and whatever you choose to write. It's used only to reply to you and is never added to a mailing list or shared.</p>
    <h3>Nothing else</h3>
    <p>There are no accounts, no newsletter, no comments, and no forms that store information on this site.</p>

    <h2>Cookies</h2>
    <p>Cookies on this site come from two places:</p>
    <ul>
      <li><strong>Google Analytics</strong> cookies, used for the anonymous usage statistics described above.</li>
      <li><strong>Amazon</strong> cookies, which Amazon may set in your browser when you click an Amazon affiliate link on this site so that qualifying purchases can be credited. Those cookies are controlled by Amazon, not by this site. See the <a href="/disclosure/">disclosure page</a> for how affiliate links work here.</li>
    </ul>
    <p>You can block or delete cookies in your browser settings. Doing so won't stop the site from working.</p>

    <h2>Third parties</h2>
    <p>The services that handle data on this site's behalf are Google (analytics), Amazon (affiliate links you choose to click), and the web host that serves the site, which keeps standard server logs for security and reliability. Each operates under its own privacy policy.</p>

    <h2>Your choices</h2>
    <ul>
      <li>Install Google's <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" target="_blank">Analytics opt-out browser add-on</a> or block analytics cookies in your browser.</li>
      <li>Avoid clicking affiliate links if you'd rather Amazon didn't set a cookie — every product is also easy to find directly.</li>
      <li>Email me to ask what, if anything, I hold about you, or to have it deleted.</li>
    </ul>

    <h2>Children</h2>
    <p>This site is written for a general audience and doesn't knowingly collect information from children under 13.</p>

    <h2>Changes</h2>
    <p>If this policy changes, the date at the top of this page will be updated. Continued use of the site after a change means you accept the updated policy.</p>

    <h2>Contact</h2>
    <p>Questions about privacy on this site: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  </div>
</section>`;
  writePage(
    DIST,
    "privacy",
    page({
      title: "Privacy Policy — Khizra's Little Home",
      description: "What khizraslittlehome.com collects, how it's used, and the choices you have.",
      canonical: `${SITE.url}/privacy/`,
      current: "/privacy/",
      body,
    })
  );
}

function writeTerms(DIST) {
  const body = `
${pageHero({ heading: "Terms of Use", lede: `Last updated ${LEGAL_UPDATED}.` })}
<section class="section prose">
  <div class="wrap narrow">
    <p>By using khizraslittlehome.com you agree to these terms. They're short and in plain English on purpose.</p>

    <h2>Using the content</h2>
    <p>You're welcome to read, link to, and share the articles here for personal, non-commercial use. Please don't republish full articles, or reproduce the text or original images, without permission. Short quotes with a link back are always fine.</p>

    <h2>Photos and credits</h2>
    <p>Photos credited to Pinterest or another source remain the property of their original owners and are shown here with a visible credit and link. If you own a photo on this site and would like it credited differently or removed, <a href="/contact/">contact me</a> and I'll sort it out quickly.</p>

    <h2>Decorating advice</h2>
    <p>Everything here is offered as inspiration and general guidance, not professional design, construction, or safety advice. Results depend on your space, materials, and budget. For anything structural, electrical, or load-bearing, hire a qualified professional.</p>

    <h2>Affiliate links</h2>
    <p>Some links are affiliate links, which may earn this site a small commission at no extra cost to you. How that works is explained on the <a href="/disclosure/">disclosure page</a>.</p>

    <h2>Links to other sites</h2>
    <p>This site links to other websites. I'm not responsible for their content, availability, or privacy practices.</p>

    <h2>No guarantees</h2>
    <p>The site is provided as-is. I do my best to keep everything accurate and working, but can't promise it will always be available or error-free, and I'm not liable for any loss arising from its use.</p>

    <h2>Changes</h2>
    <p>These terms may be updated from time to time; the date at the top will change when they are.</p>

    <h2>Contact</h2>
    <p>Questions about these terms: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  </div>
</section>`;
  writePage(
    DIST,
    "terms",
    page({
      title: "Terms of Use — Khizra's Little Home",
      description: "The plain-English terms for using khizraslittlehome.com.",
      canonical: `${SITE.url}/terms/`,
      current: "/terms/",
      body,
    })
  );
}

function writeDisclosure(DIST) {
  const body = `
${pageHero({ heading: "Affiliate Disclosure", lede: `Last updated ${LEGAL_UPDATED}.` })}
<section class="section prose">
  <div class="wrap narrow">
    <p><strong>As an Amazon Associate, I earn from qualifying purchases.</strong></p>
    <p>Some articles on khizraslittlehome.com include links to products on Amazon. If you click one of those links and buy something, Amazon may pay this site a small commission. The price you pay is exactly the same whether you use the link or not.</p>

    <h2>How to spot them</h2>
    <p>Affiliate links appear as product links or "shop" buttons inside articles. They always lead to a retailer's site. Plain links to other articles, Pinterest sources, or other websites are not affiliate links.</p>

    <h2>What it doesn't change</h2>
    <p>Commissions don't influence which ideas are included or how they're described. Products are mentioned because they fit the idea being discussed, and you can always find the same or similar items elsewhere.</p>

    <h2>Why it's here</h2>
    <p>This site is free to read. Affiliate commissions help cover the cost of running it. Thank you for supporting it when you choose to use a link.</p>

    <h2>Questions</h2>
    <p>If anything about this is unclear, email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  </div>
</section>`;
  writePage(
    DIST,
    "disclosure",
    page({
      title: "Affiliate Disclosure — Khizra's Little Home",
      description: "How affiliate links work on khizraslittlehome.com, and what they do and don't change.",
      canonical: `${SITE.url}/disclosure/`,
      current: "/disclosure/",
      body,
    })
  );
}

/* ---------------- Articles ---------------- */

// Adds ids to the article's h2s and returns a contents list for them.
function withToc(bodyHtml) {
  const seen = new Set(["main"]);
  const items = [];
  const html = bodyHtml.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const base = text.replace(/&[#\w]+;/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "section";
    let id = base;
    for (let n = 2; seen.has(id); n++) id = `${base}-${n}`;
    seen.add(id);
    items.push(`<li><a href="#${id}">${text}</a></li>`);
    return `<h2 id="${id}">${inner}</h2>`;
  });
  if (items.length < 3) return { html, toc: "" };
  return {
    html,
    toc: `<details class="toc" data-toc><summary>In this post</summary><ol>${items.join("")}</ol></details>`,
  };
}

// The opening photo moves up under the title; everything else stays in order.
function splitCover(bodyHtml) {
  const firstHeading = bodyHtml.search(/<h2|<div class="idea-heading/);
  const fig = bodyHtml.match(/<figure[\s\S]*?<\/figure>/);
  if (!fig || fig.index > firstHeading) return { cover: "", rest: bodyHtml };
  return {
    cover: fig[0].replace('loading="lazy"', 'loading="eager"'),
    rest: bodyHtml.slice(0, fig.index) + bodyHtml.slice(fig.index + fig[0].length),
  };
}

// Three neighbours from the same category, so every post links onward.
function related(post, posts) {
  const inCat = sortNewest(posts.filter((p) => p.categorySlug === post.categorySlug));
  const at = inCat.findIndex((p) => p.slug === post.slug);
  const next = [1, 2, 3].map((n) => inCat[(at + n) % inCat.length]).filter((p, i, a) => p.slug !== post.slug && a.indexOf(p) === i);
  return `<section class="related" aria-labelledby="related-title">
  <div class="wrap">
    ${sectionHead("related-title", "Related Posts", "", `/${post.categorySlug}/`, `All ${post.category.toLowerCase()} ideas`)}
    ${cardGrid(next, "grid-3")}
  </div>
</section>`;
}

function writeLongPost(DIST, post, posts) {
  const { cover, rest } = splitCover(post.bodyHtml);
  const { html, toc } = withToc(rest);
  const body = `
<article class="wrap post prose">
  <header class="post-head">
    ${pill(post)}
    <h1>${post.title}</h1>
    <p class="lede">${post.excerpt}</p>
    <div class="author">
      <a href="/about/" class="avatar" tabindex="-1" aria-hidden="true">${pictureFromPath("/images/hero/author-khizra.jpg", "", { loading: "eager" })}</a>
      <p><a href="/about/">${SITE.author}</a><span>${post.date ? `${post.date} • ` : ""}${post.readingTime}</span></p>
    </div>
    ${cover ? `<div class="cover">${cover}</div>` : ""}
  </header>
  ${toc}
  <div class="article-body">
    ${html}
  </div>
  <aside class="side" aria-label="Search and categories">
      ${searchBox}
      <h2>Categories</h2>
      ${pillCloud()}
  </aside>
</article>
${related(post, posts)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE.url}${post.image}`,
    url: `${SITE.url}/${post.slug}/`,
    mainEntityOfPage: `${SITE.url}/${post.slug}/`,
    author: { "@type": "Person", name: SITE.author, url: `${SITE.url}/about/` },
    publisher: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/` },
  };
  writePage(
    DIST,
    post.slug,
    page({
      title: `${post.title} — Khizra's Little Home`,
      description: post.metaDescription || post.excerpt,
      canonical: `${SITE.url}/${post.slug}/`,
      body,
      image: post.image,
      jsonLd,
    })
  );
}

/* ---------------- Sitemap / robots ---------------- */

const STATIC_PAGE_SLUGS = ["", "blog", "about", "start-here", "contact", "color-ideas", "search", "privacy", "terms", "disclosure"];

function writeSitemap(DIST, posts) {
  const today = new Date().toISOString().slice(0, 10);
  const staticUrls = STATIC_PAGE_SLUGS.concat(CATEGORIES.map((c) => c.slug)).map((slug) => ({
    loc: `${SITE.url}/${slug ? slug + "/" : ""}`,
    lastmod: today,
  }));
  const postUrls = posts.map((p) => ({ loc: `${SITE.url}/${p.slug}/`, lastmod: p.date ? toIsoDate(p.date) : null }));
  const urls = staticUrls.concat(postUrls);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}
  </url>`
  )
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(DIST, "sitemap.xml"), xml);
}

function writeRobots(DIST) {
  fs.writeFileSync(
    path.join(DIST, "robots.txt"),
    `User-agent: *
Allow: /
Disallow: /search/

Sitemap: ${SITE.url}/sitemap.xml
`
  );
}

// The three hand-made articles keep their text in build/external/<slug>.html
// and go through the same template as every other post.
function withExternalBody(post) {
  const raw = fs.readFileSync(path.join(__dirname, "external", `${post.slug}.html`), "utf8");
  const [, metaDescription] = raw.match(/^<!-- description: ([\s\S]*?) -->/);
  return { ...post, metaDescription, bodyHtml: raw.replace(/^<!--[\s\S]*?-->\s*/, "") };
}

/* ---------------- Orchestration ---------------- */

function build({ DIST, allPosts, externalSlugs }) {
  ensureDir(DIST);
  setFooterPosts(everyday(allPosts).slice(0, 3));
  allPosts.forEach((p) => writeLongPost(DIST, externalSlugs.has(p.slug) ? withExternalBody(p) : p, allPosts));
  writeHome(DIST, allPosts);
  writeBlog(DIST, allPosts);
  writeCategoryPages(DIST, allPosts);
  writeColorIdeas(DIST, allPosts);
  writeSearch(DIST, allPosts);
  writeNotFound(DIST, allPosts);
  writeAbout(DIST, allPosts);
  writeStartHere(DIST, allPosts);
  writeContact(DIST);
  writePrivacy(DIST);
  writeTerms(DIST);
  writeDisclosure(DIST);
  writeSitemap(DIST, allPosts);
  writeRobots(DIST);
}

module.exports = { build };
