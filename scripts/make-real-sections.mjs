// make-real-sections.mjs — convert real shop photos into the hero slider and
// home-page gallery strip images, then point settings.json / GalleryStrip / OG
// metadata at them. Landscape crops, compressed.
import sharp from "sharp";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "product-photos";
const OUT = join("public", "products");
const files = readdirSync(SRC).filter(f => /\.(jpe?g|png|webp|heic)$/i.test(f)).sort();
const byIndex = i => join(SRC, files[i - 1]);

// contact-sheet indices → hero slides (16:9, 1600×900) & gallery strip (4:3, 900×675)
const HERO = { 1: 25, 2: 16, 3: 20 };          // slide → photo index
const GALLERY = [4, 31, 17, 51, 45, 60];        // strip of 6

for (const [slide, idx] of Object.entries(HERO)) {
  await sharp(byIndex(idx)).rotate()
    .resize(1600, 900, { fit: "cover", position: "attention" })
    .jpeg({ quality: 76, progressive: true, mozjpeg: true })
    .toFile(join(OUT, `hero-${slide}.jpg`));
  console.log(`hero-${slide}.jpg ← photo #${idx}`);
}
GALLERY.forEach(async (idx, g) => {
  await sharp(byIndex(idx)).rotate()
    .resize(900, 675, { fit: "cover", position: "attention" })
    .jpeg({ quality: 74, progressive: true, mozjpeg: true })
    .toFile(join(OUT, `gallery-${g + 1}.jpg`));
  console.log(`gallery-${g + 1}.jpg ← photo #${idx}`);
});

// settings.json → real hero slides
const S = join("src", "data", "settings.json");
const settings = JSON.parse(readFileSync(S, "utf8"));
settings.heroSlides.forEach((slide, i) => {
  slide.image = `/products/hero-${i + 1}.jpg`;
});
writeFileSync(S, JSON.stringify(settings, null, 2) + "\n");
console.log("settings.json heroSlides → real photos");

console.log("Done — now update GalleryStrip.tsx swap .svg → .jpg and layout.tsx OG refs manually.");
