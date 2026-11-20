# 🛕 Achyutha Art Gallery — Website

A complete, **fully static** online shop for Achyutha Art Gallery, Kolar — Hindu god idols,
pooja items, devotional wall art and home decor. There is **no server, no database and no
payment gateway**: customers browse, fill a cart, and send the order to the owner's WhatsApp
in one tap.

**Stack:** Next.js 15 (App Router, `output: 'export'`) · TypeScript · Tailwind CSS v4 ·
Zustand (localStorage cart) · Framer Motion · Fuse.js search · react-hook-form + zod ·
Decap CMS admin panel · Vitest · sharp · Google Fonts (Playfair Display + Poppins).

---

## 📖 Owner Guide (for the shop, not the computer!)

Your website has its own admin panel at **`yourdomain.com/admin`**. You log in with a
GitHub.com account (one will be created for you — see the Developer section below if you
need to set it up first).

### 1. Log in

1. Open `https://yourdomain.com/admin` in any browser (phone is fine).
2. Press **Sign in with GitHub** and enter the login details given to you.
3. You will see the dashboard: **Products** and **Site Settings**.

### 2. Add a new product

1. Click **Products → Product Catalogue**, then **Add product** in the products list.
2. Fill the fields — every box has a friendly hint under it:
   - **Product name** e.g. “Silver Lakshmi Idol on Lotus – 92.5 Hallmarked”
   - **URL slug** (lowercase-with-dashes) e.g. `silver-lakshmi-idol-2`
   - **Category** pick the shelf it belongs on
   - **Price in rupees, numbers only** (e.g. `12900`)
   - Optional: **MRP** (old price), **sizes** (each with its own price), weight, dimensions
3. Upload 2–3 photos: **Use photos under 1 MB, landscape or square, plain background.**
4. Click **Publish** at the top. That's it!

### 3. Change a price

1. Open the product in **Products → Product Catalogue**.
2. Change the **Price** (and **MRP** if it had a strike-through old price).
3. Click **Publish**.

### 4. Mark an item out of stock (or sell out + restock it)

1. Open the product.
2. Turn **In stock?** OFF (or back ON when it returns).
3. Click **Publish**. Sold-out items show an “Out of Stock” badge and cannot be added to carts.

### 5. Delete a product

1. Open the product in the catalogue.
2. Click the item's **⋮ menu → Delete**, then **Publish**.
3. If you only want it hidden during festivals, prefer turning **In stock?** off — the page
   keeps its address and Google listing.

### 6. Edit the announcement bar, hero banners and testimonials

1. Click **Site Settings → Homepage & Notices**.
2. Edit the **announcement bar** text (top strip on every page), the three **hero slides**
   (photo, heading, subheading, link) or the **customer testimonials**.
3. Click **Publish**.

### ⏱️ Please allow 1–2 minutes

After you press **Publish**, the website rebuilds itself automatically. Changes take about
**1–2 minutes** to appear on the public site — this is normal for this type of website
(it's why it is so fast and so cheap to run).

---

## 💻 Developer Guide

### Project structure

```
├─ public/
│  ├─ logo.svg                ← brand logo (swap this file to replace the logo)
│  ├─ admin/                  ← Decap CMS panel (index.html + config.yml)
│  └─ products/               ← product / hero / category images (see README inside)
├─ src/
│  ├─ app/                    ← App Router pages (home, shop, product/[slug], checkout…)
│  ├─ components/             ← reusable UI (Header, CartDrawer, ProductCard, …)
│  ├─ config/site.ts          ← ⭐ ALL business details in ONE place
│  ├─ data/products.json      ← product catalogue (validated at build)
│  ├─ data/settings.json      ← announcement, hero slides, testimonials
│  ├─ lib/                    ← types, zod schemas, product helpers, whatsapp.ts
│  └─ store/cart.ts           ← Zustand cart (localStorage)
├─ scripts/
│  ├─ validate-data.mjs       ← build gate: fails on bad products/settings
│  ├─ optimize-images.mjs     ← sharp: resizes anything >1600 px or >500 KB
│  └─ generate-placeholders.mjs ← one-time SVG placeholder art
└─ tests/                     ← Vitest unit tests (whatsapp builder, validation, catalogue)
```

### Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Vitest unit tests
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # validates data → optimizes images → exports ./out
```

### Editing products.json by hand

`src/data/products.json` is `{ "products": [...] }`. Each product follows the documented
shape in `src/lib/types.ts`. Run `npm run validate-data` after hand edits — it prints
human-readable problems (duplicate slug/id, missing/negative price, unknown category,
empty images, invalid slug) and exits non-zero so a bad change never ships.

### Replacing images and the logo

- **Product photos:** drop JPG/PNG files into `public/products/` and update the `images`
  paths in `products.json` (or upload via the admin panel). Anything over 500 KB / 1600 px
  is auto-compressed by the pre-build optimiser. SVG placeholders can simply be deleted.
- **Logo:** replace `public/logo.svg` (golden temple gopuram + wordmark, 360×96).
- **Hero/category images:** `hero-1.svg…`, `cat-<category>.svg`, `gallery-1.svg…` in
  `public/products/`.

### Changing the WhatsApp number or address

Everything (numbers, address, email, hours, default site URL, map embed) lives in
**`src/config/site.ts`**. The order-message format lives in `src/lib/whatsapp.ts`. Change
them in one place; tests in `tests/` will confirm the message format still passes.

### Environment variables

Copy `.env.example` → `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, used in product links inside WhatsApp messages + sitemap |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID (e.g. `G-XXXXXXXXXX`) — empty disables |

### Testing the admin panel locally

Keep `local_backend: true` in `public/admin/config.yml` (comment it out for production)
and run:

```bash
npx decap-server   # or: npm run decap
npm run dev
# → http://localhost:3000/admin works without any GitHub login
```

Add a product, publish, then verify it appears on `/shop` after a refresh. **Remember to
remove `local_backend: true` before deploying**, otherwise visitors can bypass auth.

---

## 🚀 Deployment

### Netlify (recommended — primary)

1. Push the project to a GitHub repository (below).
2. On [netlify.com](https://netlify.com) → **Add new site → Import from GitHub** and pick the repo.
3. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `out`.
   Set the env var `NEXT_PUBLIC_SITE_URL` to your final URL (Site settings → Environment).
4. Connect a custom domain: **Domain management → Add custom domain**, then point your
   domain's nameservers (or an `A`/`CNAME` record) at the Netlify address shown.

### Vercel

- Import the repo, framework preset **Next.js**. Vercel honours `output: 'export'` and
  publishes `out/`. Set `NEXT_PUBLIC_SITE_URL` and add your domain under Domains.
  (No extra config needed; `/admin/` resolves automatically.)

### Cloudflare Pages

- Build command `npm run build`, output directory `out`, env `NEXT_PUBLIC_SITE_URL`.
- Add the custom domain in Pages → Custom domains.

### GitHub Pages

- Enable GitHub Pages with the GitHub Action for static sites: use the contents of `out/`
  (build locally or with a workflow), set `NEXT_PUBLIC_SITE_URL` to the Pages URL and note
  the base-path caveat: Pages on `<user>.github.io/<repo>/` needs asset paths prefixed, so
  prefer Netlify/Vercel/Cloudflare for this project.

---

## 🔑 Admin login setup (one-time, ~15 minutes)

**(a) Create the GitHub repo and push**

```bash
git init && git add . && git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/achyutha-art-gallery.git
git push -u origin main
```

Also replace `YOUR_GITHUB_USERNAME/achyutha-art-gallery` in `public/admin/config.yml`
(backend.repo) and the `site_url`/`display_url` lines after deploying.

**(b) Deploy on Netlify** as described above (DB of the site + CMS lives in the same repo).

**(c) Create a GitHub OAuth App**

1. GitHub → Settings → Developer settings → **OAuth Apps → New OAuth App**.
2. Name: “Achyutha Art Gallery CMS”. Homepage URL: `https://yourdomain.com`.
3. **Authorization callback URL:** `https://api.netlify.com/auth/done`.
4. Copy the **Client ID** (and generate a **Client Secret**).
5. On Netlify: Site configuration → **Access control → OAuth** → *Install provider* →
   GitHub → paste Client ID + Client Secret.

**(d) Give the owner write access**

On GitHub (repo → Settings → **Collaborators**) invite the owner's GitHub.username with
**Write** access. Owners without a personal GitHub account can use DecapBridge instead —
the alternative backend block is already prepared (commented) in `config.yml`, or use
[DecapBridge](https://decapbridge.com) docs. Do **not** use Netlify's Git Gateway — it's
deprecated.

**(e) DecapBridge alternative (email login, no GitHub account)**

Uncomment the DecapBridge block in `public/admin/config.yml` and register the site at
decapbridge.com. The owner then logs in at `/admin` with just an email + code.

---

## 🧪 Quality notes

- **Tests:** `npm test` — 49 unit tests cover the WhatsApp order-message builder
  (including the ≤1800-character URL shrinking tiers), build-time data validation and the
  product/filtering/search helpers.
- **Build gates:** invalid catalogue data fails `npm run build` with readable messages.
- **Static export:** `next build` produces a self-contained `out/` folder including
  `/admin`, `sitemap.xml` and `robots.txt` (with `Disallow: /admin`).
- **SEO:** per-page metadata + Open Graph, JSON-LD `Store` on home/contact/about and
  `Product` schema on every product page.
- **Accessibility:** skip-link, semantic landmarks, labelled controls, focus-visible
  styling, `aria-live` cart counts, alt text, keyboard-navigable menus/carousels.

## Troubleshooting

| Problem | Fix |
|---|---|
| `/admin` shows a blank page | Open the browser console — the script tag in `public/admin/index.html` (pinned `decap-cms@^3.1.2`) must load from unpkg. Also `local_backend: true` must be REMOVED in production; with it present, use `npm run dev` + `npx decap-server` locally instead. |
| Login popup blocked or shows GitHub 404 | Allow popups for the site, and re-check the OAuth App's callback URL is exactly `https://api.netlify.com/auth/done`. Also verify `backend.repo` matches the GitHub repo and your Netlify OAuth provider is installed. |
| Changes don't show on the site | Normal for 1–2 minutes after Publish. If longer: check the deploy log on Netlify, and be sure you clicked **Publish** (not just Save draft). |
| Build fails with “Found N problem(s) in products.json” | The message lists each offending product and field (duplicate slug/id, negative/missing price, unknown category, empty images, bad slug). Fix the listed fields via /admin or by hand, and re-run `npm run validate-data` to confirm. |
| Public site fine but admin fails to save | Check repo write permission for the logged-in user, and that the branch name in `config.yml` (`branch: main`) matches the repo's default branch. |
