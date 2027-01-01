// Applies per-article idea expansions (build/expansions/<slug>.json) to a rendered article body.
// File shape: { "<exact h2 text>": ["paragraph html", ...], ... }. Paragraphs are inserted inside
// the matching idea section, before its first photo (or at the section end if the photo comes first).
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "expansions");
const { rewrittenKeys } = require("./rewrites.js");

function applyExpansions(slug, html) {
  const file = path.join(DIR, slug + ".json");
  if (!fs.existsSync(file)) return html;
  const map = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const k of rewrittenKeys(slug)) delete map[k];
  const parts = html.split(/(?=<h2[^>]*>)/);
  const out = parts.map((part) => {
    const m = part.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/);
    if (!m) return part;
    const heading = m[1].replace(/<[^>]+>/g, "").trim();
    const extra = map[heading];
    if (!extra || !extra.length) return part;
    const block = extra.map((p) => `<p>${p}</p>`).join("\n") + "\n";
    const fig = part.indexOf("<figure");
    const rec = part.indexOf('<p class="recipe-link"');
    const figAt = rec > -1 && (fig === -1 || rec < fig) ? rec : fig;
    const hasPBefore = figAt > -1 && /<p>/.test(part.slice(m[0].length, figAt));
    if (figAt > -1 && hasPBefore) return part.slice(0, figAt).replace(/\s*$/, "\n") + block + part.slice(figAt);
    return part.replace(/\s*$/, "\n") + block;
  });
  return out.join("");
}

module.exports = { applyExpansions };
