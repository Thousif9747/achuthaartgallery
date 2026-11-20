# Product Photos

Drop the shop's **real photos** in this folder.

## Recommended

- **Format:** JPG or PNG (WebP also works). Placeholders are SVG and can simply be deleted once the real photo with the same file name exists — keep the file name identical to what `products.json` / the admin panel expects, e.g. `silver-lakshmi-idol-1.jpg` (the extension does not need to match; the site resolves `.svg` placeholders as fallback).
- **Size:** up to **1600 px on the long edge, under 1 MB**. Square or 4:3 landscape works best.
- **Background:** plain, light-coloured background (a sheet or piece of cream cloth). Put the item in daylight, near a window — no flash needed.
- **Ratings:** 2–3 angles per product max: full view, front detail, back/side.

Filenames like `hero-1.jpg`, `hero-2.jpg`, `cat-silver.jpg` (and the `gallery-*.jpg` strip) replace the home-page images.

**The build (`npm run build`) automatically compresses anything larger than 500 KB or wider than 1600 px**, so slightly oversized phone photos are fine.

Anything uploaded through the admin panel (/admin) lands in this folder too.
