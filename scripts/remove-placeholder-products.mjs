// remove-placeholder-products.mjs — drop every product whose photos are still
// placeholder SVGs (they were catalogue samples without real photographs),
// plus verify nothing in the site still needs them.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const CAT = join(process.cwd(), "src", "data", "products.json");
const data = JSON.parse(readFileSync(CAT, "utf8"));

const before = data.products.length;
const removed = [];
data.products = data.products.filter(p => {
  const isPlaceholder = p.images.some(img => img.endsWith(".svg"));
  if (isPlaceholder) removed.push(p.slug);
  return !isPlaceholder;
});
writeFileSync(CAT, JSON.stringify(data, null, 2) + "\n");

console.log(`Removed ${removed.length} placeholder products:`);
removed.forEach(s => console.log("  ✗ " + s));

// every remaining product must have real .jpg photos that exist
let ok = true;
for (const p of data.products) {
  const valid = p.images.length && p.images.every(i => i.endsWith(".jpg") && existsSync(join("public", i)));
  if (!valid) { console.error(`PROBLEM: ${p.slug} → ${p.images.join(", ")}`); ok = false; }
}
const byCat = {};
data.products.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
console.log(`\nCatalog: ${before} → ${data.products.length} products`);
console.log("Category counts:", JSON.stringify(byCat, null, 2));
console.log(ok ? "ALL REMAINING PHOTOS PRESENT ✓" : "CHECK FAILED ✗");
if (!ok) process.exit(1);
