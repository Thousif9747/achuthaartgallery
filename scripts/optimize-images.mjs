#!/usr/bin/env node
/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BUILD-TIME IMAGE OPTIMISATION (sharp)
 *  Runs before `next build` (package.json "build" script). The shop owner
 *  uploads photos straight from a phone via the admin panel — those can be
 *  4000 px wide and 6 MB. This script compresses and resizes any raster image
 *  in /public that is wider than 1600 px OR heavier than 500 KB, in place:
 *    • max width 1600 px (keeps aspect ratio)
 *    • JPEG/WebP → quality 82 (typically 10× smaller with no visible loss)
 *    • PNG → recompressed (transparency preserved)
 *  File names and formats never change, so every path referenced in
 *  products.json / settings.json keeps working. SVGs are vector and skipped.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { readdir, stat } from "node:fs/promises";
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");

const MAX_WIDTH = 1600;
const MAX_BYTES = 500 * 1024; // 500 KB
const JPEG_QUALITY = 82;

const RASTER = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const SKIP_DIRS = new Set(["admin"]); // Decap CMS assets live in /public/admin

/** Recursively yield every raster image under a directory. */
async function* walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      yield* walk(full);
    } else if (RASTER.has(path.extname(entry.name).toLowerCase())) {
      yield full;
    }
  }
}

async function main() {
  if (!existsSync(PUBLIC_DIR)) {
    console.log("optimize-images: no /public directory yet — nothing to do.");
    return;
  }
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch (err) {
    console.error("optimize-images: could not load sharp (" + err.message + "). Run `npm install` first.");
    process.exit(1);
  }

  let processed = 0;
  let skipped = 0;
  let bytesBefore = 0;
  let bytesAfter = 0;

  for await (const file of walk(PUBLIC_DIR)) {
    let info;
    let meta;
    try {
      info = await stat(file);
      meta = await sharp(file).metadata();
    } catch {
      console.warn(`  ⚠ unreadable image, skipped: ${path.relative(PUBLIC_DIR, file)}`);
      continue;
    }

    const needsResize = (meta.width ?? 0) > MAX_WIDTH;
    const tooBig = info.size > MAX_BYTES;
    if (!needsResize && !tooBig) {
      skipped++;
      continue;
    }
    if (tooBig) bytesBefore += info.size;

    const isPng = path.extname(file).toLowerCase() === ".png";
    const hasAlpha = Boolean(meta.hasAlpha);

    try {
      // IMPORTANT: output keeps the SAME file name and format, so paths in
      // products.json / settings.json never break.
      let pipeline = sharp(file).rotate(); // respect EXIF orientation
      if (needsResize) pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });

      if (isPng) {
        pipeline = pipeline.png({ compressionLevel: 9, palette: !hasAlpha });
      } else {
        pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });
      }

      const outBuffer = await pipeline.toBuffer();

      if (outBuffer.byteLength < info.size) {
        writeFileSync(file, outBuffer);
        if (!tooBig) bytesBefore += info.size; // resized-but-small files are counted too
        bytesAfter += outBuffer.byteLength;
        processed++;
        console.log(`  ✓ ${path.relative(PUBLIC_DIR, file)} — ${(info.size / 1024).toFixed(0)} KB → ${(outBuffer.byteLength / 1024).toFixed(0)} KB`);
      } else {
        skipped++;
      }
    } catch (err) {
      console.warn(`  ⚠ failed to optimise ${path.relative(PUBLIC_DIR, file)}: ${err.message}`);
    }
  }

  const saved = bytesBefore - bytesAfter;
  console.log(
    `✓ Image optimisation done — ${processed} file(s) optimised, ${skipped} already fine${
      saved > 0 ? `, ${(saved / 1024).toFixed(0)} KB saved` : ""
    }.`,
  );
}

main();
