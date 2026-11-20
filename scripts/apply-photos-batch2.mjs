// apply-photos-batch2.mjs — second photo batch:
//  • maps remaining real shop photos onto placeholder products & new items
//  • generates clear real-photo tiles for every "Shop by Category" card
//  • verifies all referenced images exist
import sharp from "sharp";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SRC = join(process.cwd(), "product-photos");
const OUT = join(process.cwd(), "public", "products");
const CAT = join(process.cwd(), "src", "data", "products.json");
const files = readdirSync(SRC).filter(f => /\.(jpe?g|png|webp|heic)$/i.test(f)).sort();
const srcPath = idx => join(SRC, files[idx - 1]);

// ── A. products getting EXTRA image slots (append; existing slots stay) ──────
const APPEND = {
  "brass-radha-krishna-pair": [41, 21],   // → images 5, 6
  "brass-cow-calf": [27],                  // → 3
  "brass-kalash-pot": [37, 38],            // → 4, 5
  "fiber-venkateswara-idol": [54],         // → 2
  "brass-ganesha-wall-hanging": [56],      // → 3
  "brass-ganesha-idol": [11],              // → 4
};

// ── B. placeholder products that now get real photos (replacing SVGs) ─────────
const REPLACE = {
  "silver-lakshmi-idol": [32],
  "marble-dust-lakshmi-idol": [28],
  "brass-kuthu-vilakku": [22],
};

// ── C. brand-new inventory items from the remaining photos ───────────────────
const NEW = [
  { idx: [8, 10], def: {
    id: "B27", slug: "brass-ganesha-jhula",
    name: "Brass Ganesha Jhula (Swing) Statue",
    category: "brass", deity: "ganesha", price: 11400, mrp: 12800,
    material: "Solid brass mandap with hanging chains, two bells and sheltering peacocks",
    dimensions: "About 40 cm tall, 24 cm wide",
    weight: "2.7 kg",
    shortDescription: "Lord Ganesha swaying on a grand temple swing under a peacock-carved canopy.",
    description: "A showstopper of the brass shelf: Ganesha seated on an intricately cast jhula hung from twin pillars, with chains, bells and hamsa motifs around. A statement piece for the pooja room and one of the best Diwali gifts in our collection.",
    tags: ["ganesha", "jhula", "swing", "brass", "diwali"], featured: true, bestSeller: true, inStock: true, createdAt: "2026-11-09" } },
  { idx: [29], def: {
    id: "B28", slug: "brass-murugan-peacock",
    name: "Brass Murugan with Peacock Statue",
    category: "brass", deity: "murugan", price: 9800,
    material: "Solid brass, antique coffee finish",
    dimensions: "About 28 cm tall including peacock vahana",
    weight: "1.8 kg",
    shortDescription: "Lord Murugan on his peacock vahana, vel in hand — Aadi season favourite.",
    description: "Hand-cast brass Murugan with his vel and peacock; ideal for Aadi Krithigai, Skanda Sashti and Thai Poosam gifting. Sizes on display limited; WhatsApp us for a variant currently out of display.",
    tags: ["murugan", "peacock", "aadi", "skanda sashti", "brass"], featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09" } },
  { idx: [2], def: {
    id: "B29", slug: "thanjavur-shiva-parivar",
    name: "Thanjavur Shiva Parivar Painting – Gold Foil",
    category: "thanjavur-painting", deity: "shiva", price: 16500, mrp: 18500,
    material: "22 kt gold foil on gesso-painted wood panel with teak frame",
    dimensions: "12 x 9 inch artwork (plus teak frame)",
    weight: "1.2 kg",
    shortDescription: "Lord Shiva with Parvati, Ganesha and Murugan together — a full divine family in gold.",
    description: "The Shiva Parivar rendered in classical Thanjavur style: 22 kt gold foil over hand-worked gesso embossing, glass-faced in a solid teak frame. Blessings of completeness — suited to wedding and Griha Pravesham gifting.",
    tags: ["shiva", "parvati", "thanjavur", "gold foil", "wedding gift"], featured: true, bestSeller: false, inStock: true, createdAt: "2026-11-09" } },
  { idx: [3], def: {
    id: "B30", slug: "venkateswara-thayar-black-idol",
    name: "Venkateswara with Thayar Idol – Black Finish",
    category: "pooja-idols", deity: "venkateswara", price: 12500,
    material: "Fine black body with gold face, Sridevi and Bhudevi on the chest",
    dimensions: "About 30 cm tall",
    weight: "3.4 kg",
    shortDescription: "A commanding Balaji in black and gold, Sridevi and Bhudevi on the chest.",
    description: "Kaliyuga Pratyaksha Daivam in elegant black stone-finish with a serene gold face, hands raised in abhaya-mudra and Shankha–Chakra in gold. A grand home-temple centrepiece.",
    tags: ["balaji", "venkateswara", "tirupati", "black idol", "pooja"], featured: false, bestSeller: true, inStock: true, createdAt: "2026-11-09" } },
  { idx: [33], def: {
    id: "B31", slug: "gs-kalash-trio",
    name: "German Silver Kalash Trio (Set of 3)",
    category: "german-silver", deity: "other", price: 2600, mrp: 3200,
    material: "German silver, engraved deity panels",
    dimensions: "Nesting sizes roughly 9 / 12 / 15 cm tall",
    weight: "1.1 kg (the set)",
    shortDescription: "Three graduated kalash pots with Lakshmi–Narayana engraved panels.",
    description: "A nested trio of A1-grade silver-tone kalash, each engraved with Lakshmi Narayana panels. Use the set for Griha Pravesham kalasha sthapana, Navaratri kolu arrangement, or as a coffee-table accent with flowers.",
    tags: ["kalash", "german silver", "navaratri", "griha pravesham", "set"], featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09" } },
  { idx: [44], def: {
    id: "B32", slug: "silver-radha-krishna-arch",
    name: "Silver Radha-Krishna Arch Idol",
    category: "silver", deity: "krishna", price: 12500, mrp: 14000,
    material: "92.5 silver finish over brass, ornate prabhavali arch",
    dimensions: "About 30 cm tall on rosewood-polished base",
    weight: "1.7 kg",
    shortDescription: "Radha-Krishna in shimmering silver under a hand-worked arch: wedding gift favourite.",
    description: "Radha leaning into Krishna's flute, in lustrous 92.5 silver finish with a kirtimukh-topped prabhavali. An enduring shelf piece our customers gift at weddings and anniversaries.",
    tags: ["radha krishna", "silver", "arch", "wedding gift", "anniversary"], featured: true, bestSeller: true, inStock: true, createdAt: "2026-11-09" } },
  { idx: [18], def: {
    id: "B33", slug: "wooden-mantapa-perumal",
    name: "Teak Mantapa with Perumal – Wooden Temple",
    category: "pooja-idols", deity: "venkateswara", price: 18500,
    material: "Solid teak wood with deity facade and gopuram top",
    dimensions: "About 45 cm tall, 26 cm wide",
    weight: "4.6 kg",
    shortDescription: "A miniature temple in solid teak: gopuram, deepa sthambam and a deity inner shrine.",
    description: "Traditional South Indian temple carpentry scaled for your shelf — carved gopuram crown, twin deepa pillars and the inner sanctum facade of Lord Venkateswara. Kept beside pooja cabinets; also presented to temples during Sankrama puja.",
    tags: ["teak", "mantapa", "temple wood", "gopuram", "pooja"], featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09" } },
  { idx: [36], def: {
    id: "B34", slug: "brass-money-tree",
    name: "Brass Kalpavriksha Money Tree in Bowl",
    category: "gifts", deity: "other", price: 4200, mrp: 4800,
    material: "Brass tree on a solid round urli-style bowl",
    dimensions: "About 20 cm tall including the round bowl (19 cm dia)",
    weight: "1.4 kg",
    shortDescription: "The wish-fulfilling Kalpavriksha tree — office desk and shop-counter favourite.",
    description: "Glittering brass Kalpavriksha (the celestial wish-fulfilling tree) cast on its own water-bowl base. Place it on business counters for prosperity and gifting at new ventures; wraps beautifully for corporate gifting.",
    tags: ["kalpavriksha", "money tree", "corporate gift", "prosperity", "brass"], featured: false, bestSeller: true, inStock: true, createdAt: "2026-11-09" } },
  { idx: [43], def: {
    id: "B35", slug: "brass-lakshmi-kalash-set",
    name: "Lakshmi Kalash Pooja Set – Coconut & Mango Leaf",
    category: "pooja-idols", deity: "lakshmi", price: 2900,
    material: "Brass kalash with coconut, mango-leaf toran and kumkum finish",
    dimensions: "About 22 cm tall, assembled",
    weight: "1.2 kg",
    shortDescription: "Ready-assembled kalash set prepared just as tradition requires — coconut, leaves and all.",
    description: "The Griha Pravesham / Varalakshmi Vratam ritual centrepiece, conveniently assembled: embossed brass kalash dressed with a swasthika-backed coconut and five mango-leaf toran. Message on WhatsApp to confirm the day's seasonal decoration.",
    tags: ["kalash", "varalakshmi", "griha pravesham", "pooja set", "lakshmi"], featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09" } },
  { idx: [26], def: {
    id: "B36", slug: "brass-shubh-labh-door-hanging",
    name: "Brass Shubh–Labh Door Hanging Pair",
    category: "gifts", deity: "other", price: 1600,
    material: "Solid brass castings with a deep red velvet backing",
    dimensions: "About 30 cm drop each piece",
    weight: "300 g (the pair)",
    shortDescription: "Shubh and Labh in brass with their torans — welcome prosperity at the doorway.",
    description: "Deepavali's door-hanging brothers: Shubh (goodness) and Labh (profit) in solid brass handiwork on a deep-red velvet backdrop, ready to hang at the entrance. One of our most repeated festival gifts.",
    tags: ["shubh labh", "door hanging", "diwali", "festival gift", "brass"], featured: false, bestSeller: false, inStock: true, createdAt: "2026-11-09" } },
];

// ── D. real-photo tiles for every Shop by Category card ──────────────────────
const CATEGORY_TILES = {
  "silver": 51, "german-silver": 37, "brass": 12, "thanjavur-painting": 1,
  "kerala-mural": 23, "lighting-photos": 17, "pooja-idols": 57, "gifts": 36,
};

// ── process product photos ────────────────────────────────────────────────────
const catData = JSON.parse(readFileSync(CAT, "utf8"));
let touched = 0;

for (const [slug, idxs] of Object.entries(APPEND)) {
  const product = catData.products.find(p => p.slug === slug);
  if (!product) throw new Error(`Not found: ${slug}`);
  const base = product.images.length;
  for (const [i, idx] of idxs.entries()) {
    const file = `${slug}-${base + i + 1}.jpg`;
    await sharp(srcPath(idx)).rotate().resize({ width: 1200, withoutEnlargement: true })
      .jpeg({ quality: 78, progressive: true, mozjpeg: true }).toFile(join(OUT, file));
    product.images.push(`/products/${file}`);
    touched++;
  }
  console.log(`${slug}: now ${product.images.length} images`);
}
for (const [slug, idxs] of Object.entries(REPLACE)) {
  const product = catData.products.find(p => p.slug === slug);
  if (!product) throw new Error(`Not found: ${slug}`);
  product.images = [];
  for (const [i, idx] of idxs.entries()) {
    const file = `${slug}-${i + 1}.jpg`;
    await sharp(srcPath(idx)).rotate().resize({ width: 1200, withoutEnlargement: true })
      .jpeg({ quality: 78, progressive: true, mozjpeg: true }).toFile(join(OUT, file));
    product.images.push(`/products/${file}`);
    touched++;
  }
  console.log(`${slug}: replaced with real photo`);
}
for (const { idx, def } of NEW) {
  if (catData.products.some(p => p.slug === def.slug)) throw new Error(`Slug exists: ${def.slug}`);
  if (catData.products.some(p => p.id === def.id)) throw new Error(`ID exists: ${def.id}`);
  const images = [];
  for (const [i, id] of idx.entries()) {
    const file = `${def.slug}-${i + 1}.jpg`;
    await sharp(srcPath(id)).rotate().resize({ width: 1200, withoutEnlargement: true })
      .jpeg({ quality: 78, progressive: true, mozjpeg: true }).toFile(join(OUT, file));
    images.push(`/products/${file}`);
    touched++;
  }
  catData.products.push({ ...def, images });
  console.log(`Added: ${def.slug} (${images.length} photo${images.length > 1 ? "s" : ""})`);
}
writeFileSync(CAT, JSON.stringify(catData, null, 2) + "\n");

// ── process category tiles (square cover crop, crisp) ────────────────────────
for (const [slug, idx] of Object.entries(CATEGORY_TILES)) {
  await sharp(srcPath(idx)).rotate().resize(760, 760, { fit: "cover", position: "attention" })
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toFile(join(OUT, `cat-${slug}.jpg`));
}
console.log(`Category tiles: ${Object.keys(CATEGORY_TILES).length} real photos written`);

// ── final sanity for the whole catalogue ──────────────────────────────────────
let ok = true;
for (const p of catData.products) {
  for (const image of p.images) {
    if (!existsSync(join("public", image))) { console.error(`MISSING: ${image} (${p.slug})`); ok = false; }
  }
}
console.log(`Touched slots: ${touched}, catalog: ${catData.products.length} products`);
console.log(ok ? "ALL IMAGES PRESENT ✓" : "IMAGE CHECK FAILED ✗");
if (!ok) process.exit(1);
