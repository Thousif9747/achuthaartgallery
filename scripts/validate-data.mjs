#!/usr/bin/env node
/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BUILD-TIME DATA VALIDATION
 *  Runs before `next build` (see package.json "build" script) and fails the
 *  build with a clear, human-readable message when:
 *    • duplicates: two products share a slug or an id
 *    • price: missing, non-numeric or negative
 *    • category: not one of the known categories
 *    • images: empty array
 *    • slug: not lowercase-letters/numbers-with-dashes
 *  …plus assorted sanity checks on settings.json.
 *  Exit code 1 = invalid data (build blocked), 0 = all good.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const CATEGORY_VALUES = new Set([
  "silver",
  "german-silver",
  "brass",
  "thanjavur-painting",
  "kerala-mural",
  "pooja-idols",
  "pooja-essentials",
  "devotional-frames",
  "gifts",
]);

const DEITY_VALUES = new Set([
  "lakshmi",
  "venkateswara",
  "ganesha",
  "shiva",
  "krishna",
  "murugan",
  "other",
]);

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validImageCrop(crop) {
  return Array.isArray(crop) && crop.length === 4 &&
    crop.every((value) => Number.isFinite(value) && value >= 0) &&
    crop[0] + crop[2] < 100 && crop[1] + crop[3] < 100;
}

/** @returns {string[]} list of human-readable problems for one product. @also used by tests */
function validateProduct(p, index, seenSlugs = new Set(), seenIds = new Set()) {
  const errors = [];
  const label = p?.slug ? `slug "${p.slug}"` : `products[${index}]`;

  // ── Duplicate ids / slugs (only non-empty ids participate) ──
  if (p.slug) {
    if (seenSlugs.has(p.slug)) errors.push(`duplicate slug "${p.slug}" — slugs must be unique`);
    seenSlugs.add(p.slug);
  }
  if (p.id) {
    if (seenIds.has(p.id)) errors.push(`duplicate id "${p.id}" (${label}) — ids must be unique`);
    seenIds.add(p.id);
  }

  // ── Slug format ──
  if (!p.slug || typeof p.slug !== "string") {
    errors.push(`missing slug (${label})`);
  } else if (!SLUG_REGEX.test(p.slug)) {
    errors.push(`invalid slug "${p.slug}" — use lowercase letters, numbers and dashes only (e.g. brass-ganesha-idol)`);
  }

  // ── Name / material / descriptions ──
  if (!p.name || !String(p.name).trim()) errors.push(`missing name (${label})`);
  if (!p.material || !String(p.material).trim()) errors.push(`missing material (${label})`);
  if (!p.shortDescription || !String(p.shortDescription).trim()) errors.push(`missing shortDescription (${label})`);
  if (!p.description || !String(p.description).trim()) errors.push(`missing description (${label})`);

  // ── Category / deity ──
  if (!CATEGORY_VALUES.has(p.category)) {
    errors.push(
      `unknown category "${p.category}" (${label}) — category must be one of: ${[...CATEGORY_VALUES].join(", ")}`,
    );
  }
  if (p.deity && !DEITY_VALUES.has(p.deity)) {
    errors.push(
      `unknown deity "${p.deity}" (${label}) — must be one of: ${[...DEITY_VALUES].join(", ")} (or leave it out)`,
    );
  }

  // ── Price / MRP (required, numeric, non-negative) ──
  if (p.price === undefined || p.price === null || p.price === "") {
    errors.push(`missing price (${label}) — price in rupees is required`);
  } else if (typeof p.price !== "number" || Number.isNaN(p.price)) {
    errors.push(`price must be a number (${label}), got: ${JSON.stringify(p.price)}`);
  } else if (p.price < 0) {
    errors.push(`price cannot be negative (${label}), got ${p.price}`);
  }
  if (p.mrp !== undefined && (typeof p.mrp !== "number" || Number.isNaN(p.mrp) || p.mrp < 0)) {
    errors.push(`mrp must be a non-negative number (${label}), got: ${JSON.stringify(p.mrp)}`);
  }

  // ── Images ──
  if (!Array.isArray(p.images) || p.images.length === 0) {
    errors.push(`empty images array (${label}) — add at least one image path like "/products/my-idol.svg"`);
  } else if (p.images.some((img) => !img || typeof img !== "string")) {
    errors.push(`images array contains an empty or non-string entry (${label})`);
  }

  // ── Sizes (optional) ──
  if (p.sizes !== undefined) {
    if (!Array.isArray(p.sizes)) {
      errors.push(`sizes must be a list of { label, price } objects (${label})`);
    } else if (
      p.sizes.some((s) => !s || !String(s.label).trim() || typeof s.price !== "number" || s.price < 0)
    ) {
      errors.push(`each size needs a non-empty label and a non-negative numeric price (${label})`);
    }
  }

  // ── Stock / flags / createdAt ──
  if (typeof p.inStock !== "boolean") errors.push(`inStock must be true or false (${label})`);
  if (p.samplePrice !== undefined && typeof p.samplePrice !== "boolean") {
    errors.push(`samplePrice must be true or false (${label})`);
  }
  if (p.imageCrop !== undefined && !validImageCrop(p.imageCrop)) {
    errors.push(`imageCrop must leave part of the image visible (${label})`);
  }
  if (p.imageCrops !== undefined && (
    !Array.isArray(p.imageCrops) || p.imageCrops.length !== p.images?.length ||
    !p.imageCrops.every(validImageCrop)
  )) errors.push(`imageCrops must contain one valid crop per image (${label})`);
  if (!p.createdAt || !String(p.createdAt).trim()) errors.push(`missing createdAt (${label}) — use an ISO date like 2026-11-01`);

  return errors;
}

/** @returns {string[]} problems for settings.json @also used by tests */
function validateSettings(s) {
  const errors = [];
  if (!s.announcement || !String(s.announcement).trim()) {
    errors.push("announcement: the announcement bar text cannot be empty");
  }
  if (!Array.isArray(s.heroSlides) || s.heroSlides.length === 0) {
    errors.push("heroSlides: add at least one hero slide { image, heading, subheading, link }");
  } else {
    s.heroSlides.forEach((h, i) => {
      for (const field of ["image", "heading", "subheading", "link"]) {
        if (!h?.[field] || !String(h[field]).trim()) {
          errors.push(`heroSlides[${i}]: missing "${field}"`);
        }
      }
    });
  }
  if (!Array.isArray(s.testimonials)) {
    errors.push("testimonials: must be a list of { name, text }");
  } else {
    s.testimonials.forEach((t, i) => {
      if (!t?.name || !String(t.name).trim()) errors.push(`testimonials[${i}]: missing "name"`);
      if (!t?.text || !String(t.text).trim()) errors.push(`testimonials[${i}]: missing "text"`);
    });
  }
  return errors;
}

function readJson(file) {
  try {
    const raw = readFileSync(file, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`\n✗ Could not read/parse ${path.relative(ROOT, file)}`);
    console.error(`  ${err.message}\n`);
    console.error("  Fix the JSON syntax (missing comma? trailing comma?) and try again.");
    return null;
  }
}

export function runValidation({ log = console } = {}) {
  let failed = false;

  // ── products.json ──
  const products = readJson(path.join(ROOT, "src/data/products.json"));
  if (products === null) {
    return false;
  }
  if (!Array.isArray(products.products)) {
    log.error("\n✗ src/data/products.json is malformed: it must be { \"products\": [ ... ] }\n");
    return false;
  }
  const seenSlugs = new Set();
  const seenIds = new Set();
  const problems = [];
  products.products.forEach((p, index) => {
    problems.push(...validateProduct(p, index, seenSlugs, seenIds));
  });

  if (problems.length > 0) {
    failed = true;
    log.error(`\n✗ Found ${problems.length} problem${problems.length === 1 ? "" : "s"} in src/data/products.json:\n`);
    problems.forEach((msg) => log.error(`  • ${msg}`));
    log.error("");
  }

  // ── settings.json ──
  const settings = readJson(path.join(ROOT, "src/data/settings.json"));
  if (settings !== null) {
    const settingsProblems = validateSettings(settings);
    if (settingsProblems.length > 0) {
      failed = true;
      log.error(`\n✗ Found ${settingsProblems.length} problem${settingsProblems.length === 1 ? "" : "s"} in src/data/settings.json:\n`);
      settingsProblems.forEach((msg) => log.error(`  • ${msg}`));
      log.error("");
    }
  } else {
    failed = true;
  }

  if (!failed) {
    log.log(
      `✓ Data looks good — ${products.products.length} products and all settings validated.`,
    );
  }
  return !failed;
}

export { validateProduct, validateSettings };

// ── CLI entry: only runs when executed directly (`node scripts/validate-data.mjs`),
//    not when imported by the Vitest test suite. ──
import { pathToFileURL } from "node:url";

const invokedDirectly =
  process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  const ok = runValidation();
  // RUN-CASE: exit code drives the npm build chain (`&& npm run validate-data`)
  process.exit(ok ? 0 : 1);
}
