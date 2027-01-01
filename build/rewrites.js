// Applies build/rewrites/<slug>.json to a rendered article body (runs BEFORE expansions).
// Shape: { "__intro__": {"pre":[html paras]}, "<exact h2 text>": {"heading": "new h2 (optional)", "pre":[...], "post":[...]} }
// pre  = the prose that sits between the h2 and the first photo / recipe button / product grid
//        (or the whole section if it has none).  post = the closing prose after the last photo/grid.
// Sections that have a rewrite are ALSO skipped by expansions.js (the rewrite replaces old text + expansions).
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "rewrites");

function firstMedia(s) {
  const idx = ["<figure", '<p class="recipe-link"', '<div class="product-grid"']
    .map((m) => s.indexOf(m)).filter((i) => i > -1);
  return idx.length ? Math.min(...idx) : -1;
}
const toP = (arr) => arr.map((p) => `<p>${p}</p>`).join("\n") + "\n";

// split a section's inner html (after its h2) into {pre, media, post}
function splitInner(inner) {
  const at = firstMedia(inner);
  if (at === -1) return { pre: inner, media: "", post: "" };
  const pre = inner.slice(0, at);
  const rest = inner.slice(at);
  const m = rest.match(/((?:\s*<p(?: [^>]*)?>(?:(?!<\/p>)[\s\S])*<\/p>)+)\s*$/);
  const lastMediaEnd = Math.max(rest.lastIndexOf("</figure>"), rest.lastIndexOf("</div>"));
  if (m && rest.length - m[0].length >= lastMediaEnd && !/class="recipe-link"/.test(m[0])) {
    return { pre, media: rest.slice(0, rest.length - m[0].length), post: m[0] };
  }
  return { pre, media: rest, post: "" };
}

function headingText(h) { return h.replace(/<[^>]+>/g, "").trim(); }

function loadRewrites(slug) {
  const file = path.join(DIR, slug + ".json");
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
}

function applyRewrites(slug, html) {
  const map = loadRewrites(slug);
  if (!map) return html;
  const parts = html.split(/(?=<h2[^>]*>)/);
  return parts.map((part, i) => {
    const m = part.match(/^(<h2[^>]*>)([\s\S]*?)(<\/h2>)/);
    const key = m ? headingText(m[2]) : i === 0 ? "__intro__" : null;
    const rw = key && map[key];
    if (!rw) return part;
    const head = m ? `${m[1]}${rw.heading || m[2]}${m[3]}` : "";
    const inner = m ? part.slice(m[0].length) : part;
    const { pre, media, post } = splitInner(inner);
    const newPre = rw.pre && rw.pre.length ? "\n" + toP(rw.pre) : pre;
    const newPost = rw.post && rw.post.length ? "\n" + toP(rw.post) : post;
    return head + newPre + media + newPost;
  }).join("");
}

function rewrittenKeys(slug) {
  const map = loadRewrites(slug);
  return map ? new Set(Object.keys(map)) : new Set();
}

module.exports = { applyRewrites, rewrittenKeys, splitInner, headingText, firstMedia };
