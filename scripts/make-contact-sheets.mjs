// Build numbered contact sheets from product-photos/ so every photo can be
// reviewed in a handful of images. Usage:
//   node make-contact-sheets.mjs [sourceDir] [outDir]
import sharp from "sharp";
import { readdirSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const SRC = process.argv[2] || "product-photos";
const OUT = process.argv[3] || "contact-sheets";
const COLS = 6, ROWS = 4, CELL = 230, LABEL_H = 34;

if (!existsSync(OUT)) mkdirSync(OUT);
const files = readdirSync(SRC).filter(f => /\.(jpe?g|png|webp|heic)$/i.test(f)).sort();
console.log(`Found ${files.length} images`);

const PER_SHEET = COLS * ROWS;
const sheets = [];
for (let i = 0; i < files.length; i += PER_SHEET) sheets.push(files.slice(i, i + PER_SHEET));

for (let s = 0; s < sheets.length; s++) {
  const group = sheets[s];
  const W = COLS * CELL;
  const H = ROWS * (CELL + LABEL_H);
  const composites = [];

  for (let g = 0; g < group.length; g++) {
    const idx = s * PER_SHEET + g + 1;
    const col = g % COLS, row = Math.floor(g / COLS);
    const x = col * CELL, y = row * (CELL + LABEL_H);
    try {
      const thumb = await sharp(join(SRC, group[g])).resize(CELL - 8, CELL - 8, { fit: "cover" }).toBuffer();
      composites.push({ input: thumb, left: x + 4, top: y + 4 });
    } catch (e) {
      console.error(`  ! ${group[g]}: ${e.message}`);
      continue;
    }
    const label = `<svg width="${CELL}" height="${LABEL_H}"><rect width="100%" height="100%" fill="#5B1A18"/><text x="8" y="24" font-size="20" font-family="Arial" font-weight="bold" fill="#FFD54A">#${idx}</text></svg>`;
    composites.push({ input: Buffer.from(label), left: x, top: y + CELL });
  }

  await sharp({ create: { width: W, height: H, channels: 3, background: "#FFF8E7" } })
    .composite(composites)
    .jpeg({ quality: 82 })
    .toFile(join(OUT, `sheet-${s + 1}.jpg`));
  console.log(`sheet-${s + 1}.jpg → #${s * PER_SHEET + 1}..#${s * PER_SHEET + group.length}`);
}
