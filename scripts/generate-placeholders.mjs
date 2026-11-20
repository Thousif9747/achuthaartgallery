#!/usr/bin/env node
/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PLACEHOLDER IMAGE GENERATOR (one-time scaffolding, safe to re-run — it
 *  never overwrites a real photo).
 *  Creates neutral gradient SVG placeholders in /public/products for every
 *  product, category tile, hero slide and logo strip image so the static
 *  build never 404s. The shop owner replaces them (or uploads JPG/PNG via the
 *  admin panel) and deletes the placeholders.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { writeFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "products");
mkdirSync(OUT_DIR, { recursive: true });

/** Category accent palettes (gradient + motif colour). */
const PALETTES = {
  silver: { from: "#E9EDF2", to: "#B9C4CF", accent: "#5B1A18" },
  "german-silver": { from: "#F3EEE6", to: "#BFB8A8", accent: "#5B1A18" },
  brass: { from: "#FDEBC8", to: "#E0A83C", accent: "#5B1A18" },
  "thanjavur-painting": { from: "#FFE9B8", to: "#D98B16", accent: "#5B1A18" },
  "kerala-mural": { from: "#E7F2E4", to: "#5C8A57", accent: "#FFF8E7" },
  "lighting-photos": { from: "#FFF3D6", to: "#FFD54A", accent: "#5B1A18" },
  "pooja-idols": { from: "#F9EDE4", to: "#C98850", accent: "#5B1A18" },
  gifts: { from: "#FBE7E1", to: "#C26A5E", accent: "#FFF8E7" },
};

const OM_PATH =
  "M 150 92 C 132 88 116 98 112 116 C 109 130 118 142 133 144 C 121 158 124 180 140 190 C 158 202 184 196 192 178 C 196 169 193 158 185 152 C 192 150 198 144 198 136 C 198 122 184 112 170 116 C 160 119 155 128 156 138 M 121 132 C 116 128 110 128 106 132 C 100 137 100 146 106 151 M 165 100 C 171 92 180 90 188 93";
const KALASH_PATH =
  "M 140 90 L 160 90 C 158 108 166 112 172 122 C 180 136 180 158 170 172 C 162 183 138 183 130 172 C 120 158 120 136 128 122 C 134 112 142 108 140 90 Z M 118 96 C 128 88 172 88 182 96 M 128 86 L 172 86 ";
const GOPURAM = (cx, base, w, tiers) => {
  let d = `M ${cx - w} ${base} L ${cx + w} ${base} `;
  for (let i = 0; i < tiers; i++) {
    const tw = w - (w / tiers) * (i + 1) * 0.75;
    const ty = base - ((base - 40) / tiers) * (i + 1);
    d += `L ${cx + tw} ${ty} L ${cx - tw} ${ty} `;
  }
  return d + "Z";
};

function svgTemplate({ title, subtitle, palette, motif = "om", wide = false }) {
  const w = wide ? 960 : 640;
  const h = wide ? 540 : 640;
  const { from, to, accent } = palette;
  const motifEl =
    motif === "om"
      ? `<path d="${OM_PATH}" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" transform="translate(${w / 2 - 155}, ${h / 2 - 155}) scale(1.05)"/>`
      : `<path d="${KALASH_PATH}" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" transform="translate(${w / 2 - 155}, ${h / 2 - 165}) scale(1.05)"/>`;
  const neutron = wide ? 44 : 34;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title} – placeholder image">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <path d="${GOPURAM(w / 2, h - 56, 150, 5)}" fill="${accent}" opacity="0.12"/>
  ${motifEl}
  <text x="${w / 2}" y="${h - 92}" text-anchor="middle" font-family="Georgia, serif" font-size="${neutron + 6}" fill="${accent}" font-weight="bold">${title.slice(0, 44)}</text>
  <text x="${w / 2}" y="${h - 60}" text-anchor="middle" font-family="Verdana, sans-serif" font-size="${neutron - 14}" fill="${accent}" opacity="0.8">${subtitle}</text>
</svg>
`;
}

function safeTitleFromSlug(slug) {
  return slug
    .replace(/^p-/, "")
    .replace(/-\d+$/, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Load products.json for slugs/categories (module used for both scripts). */
function loadProducts() {
  const file = path.join(ROOT, "src", "data", "products.json");
  return JSON.parse(readFileSync(file, "utf8")).products;
}

/* ── 1. Product images (2 per product, numbered) ── */
const products = loadProducts();
let created = 0;
for (const p of products) {
  const palette = PALETTES[p.category] ?? PALETTES.gifts;
  const motif = p.category === "brass" || p.category === "german-silver" ? "kalash" : "om";
  p.images.forEach((imgPath, index) => {
    const file = path.join(ROOT, "public", imgPath);
    if (existsSync(file)) return; // never overwrite real photos
    const svg = svgTemplate({
      slug: p.slug,
      title: index === 0 ? safeTitleFromSlug(p.slug) : safeTitleFromSlug(p.slug) + " — Alt",
      subtitle: `Placeholder • drop real photo as ${imgPath.replace(/^.*products\//, "")}`,
      palette: index % 2 === 0 ? palette : { from: palette.to, to: palette.from, accent: palette.accent },
      motif,
    });
    writeFileSync(file, svg, "utf8");
    created++;
  });
}

/* ── 2. Category tiles used by the "Shop by Category" grid ── */
for (const [slug, palette] of Object.entries(PALETTES)) {
  const file = path.join(OUT_DIR, `cat-${slug}.svg`);
  if (existsSync(file)) continue;
  writeFileSync(
    file,
    svgTemplate({
      slug,
      title: safeTitleFromSlug(slug),
      subtitle: "Category image placeholder",
      palette,
      motif: slug === "brass" || slug === "german-silver" ? "kalash" : "om",
    }),
    "utf8",
  );
  created++;
}

/* ── 3. Hero slides (wide) ── */
const heroes = [
  { title: "Hallmarked Silver Idols", subtitle: "Hero slide 1 — replace with a real photo", palette: PALETTES.silver },
  { title: "Thanjavur Gold-Foil Paintings", subtitle: "Hero slide 2 — replace with a real photo", palette: PALETTES["thanjavur-painting"] },
  { title: "Lighting God Photos", subtitle: "Hero slide 3 — replace with a real photo", palette: PALETTES["lighting-photos"] },
];
heroes.forEach((h, i) => {
  const file = path.join(OUT_DIR, `hero-${i + 1}.svg`);
  if (existsSync(file)) return;
  writeFileSync(file, svgTemplate({ slug: `hero-${i + 1}`, ...h, wide: true, motif: "om" }), "utf8");
  created++;
});

/* ── 4. Gallery strip images (instagram-style) ── */
for (let i = 1; i <= 6; i++) {
  const file = path.join(OUT_DIR, `gallery-${i}.svg`);
  if (existsSync(file)) continue;
  const palette = Object.values(PALETTES)[i % Object.values(PALETTES).length];
  writeFileSync(
    file,
    svgTemplate({
      slug: `gallery-${i}`,
      title: "Achyutha Art Gallery",
      subtitle: `Gallery strip ${i} — replace with a real photo`,
      palette,
      motif: i % 2 ? "om" : "kalash",
    }),
    "utf8",
  );
  created++;
}

console.log(`✓ Placeholder generator done — created ${created} new SVG files in public/products (existing files untouched).`);
