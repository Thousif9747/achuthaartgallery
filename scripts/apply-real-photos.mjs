// ────────────────────────────────────────────────────────────────────────────────
//  apply-real-photos.mjs — replace placeholder SVGs with the owner's real photos
//  1. Photos live in product-photos/ (unsorted WhatsApp names), identified by the
//     numbered contact sheets (scripts/make-contact-sheets.mjs).
//  2. Everything is resized/compressed with sharp into public/products/<slug>-N.jpg
//  3. products.json is updated: existing products get real image paths, and new
//     inventory items (visible in the photos but missing from the catalogue) are added.
//  Products the photos don't cover keep their placeholder SVGs — safer than a
//  mismatched image.
// ────────────────────────────────────────────────────────────────────────────────
import sharp from "sharp";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SRC = "product-photos";
const OUT_DIR = join("public", "products");
const CAT = join("src", "data", "products.json");

const files = readdirSync(SRC).filter(f => /\.(jpe?g|png|webp|heic)$/i.test(f)).sort();

/** index (1-based, as shown on the contact sheets) → product slug + slot order */
const MAPPING = {
  // existing products getting real photos
  "venkateswara-thanjavur-gold-foil": [1],
  "ganesha-kerala-mural": [23],
  "krishna-kerala-mural": [24],
  "brass-radha-krishna-pair": [4, 39, 52, 40],
  "brass-ganesha-idol": [7, 12, 14],
  "brass-kalash-pot": [35, 34, 31],
  "fiber-venkateswara-idol": [57],
  "silver-ganesha-frame": [5, 47],
  "silver-balaji-idol": [51],
  // new products added below
  "brass-cow-calf": [58, 46],
  "brass-ganesha-wall-hanging": [9, 13],
  "brass-urli-decor-bowl": [30, 6, 45],
  "brass-ashtalakshmi-plate": [17],
  "brass-krishna-with-cow": [49, 42, 48],
  "brass-lakshmi-kubera-pair": [53],
  "brass-annapakshi-lamp-pair": [55, 59],
};

const NEW_PRODUCTS = [
  {
    id: "B20", slug: "brass-cow-calf",
    name: "Brass Cow with Calf – Kamadhenu Idol",
    category: "brass", deity: "other", price: 6800, mrp: 7900,
    material: "Solid brass with antique gold finish and embossed kambam artwork",
    dimensions: "About 24 cm long, 18 cm tall",
    weight: "1.6 kg",
    shortDescription: "Kamadhenu — the divine cow of plenty — with her calf, in richly embossed solid brass.",
    description: "Kamadhenu with her calf standing under an ornately carved kambam (canopy), finished in warm antique gold. A favourite Vastu piece for the north-east corner and a beautiful Makaravilakku-season gift.",
    tags: ["cow", "kamadhenu", "vastu", "brass", "gau mata"],
    featured: false, bestSeller: true, inStock: true, createdAt: "2026-11-09",
  },
  {
    id: "B21", slug: "brass-ganesha-wall-hanging",
    name: "Brass Ganesha Wall Hanging with Bell",
    category: "brass", deity: "ganesha", price: 3200, mrp: 3600,
    material: "Solid brass with antique patina and attached temple bell",
    dimensions: "About 38 cm tall including the hanging bell",
    weight: "900 g",
    shortDescription: "Intricate brass Ganesha plaque for the entrance wall, finished with a swinging temple bell.",
    description: "A finely chased brass Ganesha head-and-bell wall hanging. Hang it beside the main door or the pooja room entrance so the soft chime greets every visitor. Works beautifully as a wedding or house-warming gift.",
    tags: ["wall hanging", "ganesha", "entrance", "bell", "door decor"],
    featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09",
  },
  {
    id: "B22", slug: "brass-urli-decor-bowl",
    name: "Brass Urli Decor Bowl – Floating Flowers",
    category: "brass", deity: "other", price: 3800, mrp: 4400,
    material: "Heavy-gauge solid brass, hand-engraved rim",
    dimensions: "31 cm mouth diameter, 12 cm deep",
    weight: "2.8 kg",
    shortDescription: "Classic brass urli for floating roses, marigolds and tealights at the entrance.",
    description: "The welcome-first-sight of a Kerala home: fill the urli with water, float rose petals and two tealights, and place it by the door or on the centre table. Hand-engraved body with a braided-rim finish; also a generous fruit bowl during festivals.",
    tags: ["urli", "bowl", "entrance", "onam", "decor"],
    featured: true, bestSeller: true, inStock: true, createdAt: "2026-11-09",
  },
  {
    id: "B23", slug: "brass-ashtalakshmi-plate",
    name: "Ashtalakshmi Brass Wall Plate (30 cm)",
    category: "brass", deity: "lakshmi", price: 6400,
    material: "Brass deities mounted on a lacquer-finished round panel",
    dimensions: "30 cm diameter round panel",
    weight: "1.9 kg",
    shortDescription: "All eight forms of Goddess Lakshmi engraved in relief on one collectible wall plate.",
    description: "Adi, Dhana, Dhanya, Gaja, Santana, Veera, Vijaya and Vidya Lakshmi — the Ashta Lakshmi — rendered in raised brass on a deep-coffee round panel. Comes ready to hang; a treasured Griha Pravesham and Dhanteras gift.",
    tags: ["ashtalakshmi", "lakshmi", "wall plate", "dhanteras", "wealth"],
    featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09",
  },
  {
    id: "B24", slug: "brass-krishna-with-cow",
    name: "Brass Krishna with Cow Statue",
    category: "brass", deity: "krishna", price: 7600, mrp: 8800,
    material: "Solid brass with colourful bead-work garland",
    dimensions: "About 34 cm tall including the cow",
    weight: "2.4 kg",
    shortDescription: "Flute-playing Krishna beside his loveable cow — Gokulam in brass on your altar.",
    description: "Krishna stands playing his flute with Kamadhenu at his feet, draped with a hand-strung bead garland. Janmashtami's favourite centrepiece; pairs beautifully with the brass Radha-Krishna pair and vilakku lamps from our brass shelf.",
    tags: ["krishna", "cow", "janmashtami", "gokulam", "brass"],
    featured: true, bestSeller: true, inStock: true, createdAt: "2026-11-09",
  },
  {
    id: "B25", slug: "brass-lakshmi-kubera-pair",
    name: "Brass Lakshmi & Kubera Idol Pair",
    category: "brass", deity: "lakshmi", price: 8200,
    material: "Two-piece solid brass set with fine antique detailing",
    dimensions: "About 30 cm tall each piece",
    weight: "3.1 kg (the pair)",
    shortDescription: "Goddess Lakshmi with Kubera, the treasurer of the gods — a power couple for prosperity.",
    description: "Widely kept in business counters and cash cupboards during Dhanteras and Deepavali, this Lakshmi–Kubera pair in ornate antique brass is believed to invite and guard wealth. Sold as a matched set of two statues.",
    tags: ["lakshmi", "kubera", "dhanteras", "wealth", "brass"],
    featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09",
  },
  {
    id: "B26", slug: "brass-annapakshi-lamp-pair",
    name: "Brass Annapakshi Vilakku Lamp Pair",
    category: "brass", deity: "other", price: 5400, mrp: 6200,
    material: "Solid brass pair with peacock-crowned annam finials",
    dimensions: "About 36 cm tall each lamp",
    weight: "2.2 kg (the pair)",
    shortDescription: "Twin brass lamps crowned with the auspicious annapakshi bird — perfect for weddings and Navaratri kolu.",
    description: "The mythical annam (swan) is said to separate milk from water — wisdom from noise. These twin deepams, cast in solid brass with peacock finials, carry that symbolism. Sold as a pair, sized for kolu steps, wedding return gifts and new homes.",
    tags: ["annapakshi", "lamp", "vilakku", "navaratri", "wedding"],
    featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09",
  },
];

// ── build the picture plan ────────────────────────────────────────────────────
const plan = []; // { idx, file, from, to, slug, relPath }
for (const [slug, indexes] of Object.entries(MAPPING)) {
  indexes.forEach((idx, slot) => {
    const file = files[idx - 1];
    if (!file) throw new Error(`No file for contact-sheet index #${idx}`);
    plan.push({
      idx,
      file,
      from: join(SRC, file),
      to: join(OUT_DIR, `${slug}-${slot + 1}.jpg`),
      slug,
      relPath: `/products/${slug}-${slot + 1}.jpg`,
    });
  });
}
console.log(`Processing ${plan.length} photos …`);

for (const p of plan) {
  const img = sharp(p.from).rotate(); // obey EXIF orientation
  const meta = await img.metadata();
  const w = Math.min(meta.width || 1600, 1200); // never upscale
  await img
    .resize({ width: w, withoutEnlargement: true })
    .jpeg({ quality: 78, progressive: true, mozjpeg: true })
    .toFile(p.to);
}

// ── update products.json ─────────────────────────────────────────────────────
const data = JSON.parse(readFileSync(CAT, "utf8"));
let added = 0, updated = 0;
for (const slug of Object.keys(MAPPING)) {
  const paths = plan.filter(p => p.slug === slug).map(p => p.relPath);
  let product = data.products.find(p => p.slug === slug);
  if (!product) {
    const def = { ...NEW_PRODUCTS.find(p => p.slug === slug) };
    if (!def) throw new Error(`No definition for new product ${slug}`);
    if (!def.mrp) delete def.mrp; // keep genuine discounts, drop empties
    data.products.push(def);
    added++;
    product = def;
  }
  product.images = paths;
  updated++;
}
writeFileSync(CAT, JSON.stringify(data, null, 2) + "\n");

// ── sanity: every referenced image must exist on disk ────────────────────────
let ok = true;
for (const p of data.products) {
  for (const image of p.images) {
    if (!existsSync(join("public", image))) {
      console.error(`MISSING: ${image} (${p.slug})`);
      ok = false;
    }
  }
}
console.log(`Products updated: ${updated}, added: ${added}, catalog size: ${data.products.length}`);
console.log(ok ? "ALL IMAGES PRESENT ✓" : "IMAGE CHECK FAILED ✗");
if (!ok) process.exit(1);
