# Guharctech Website — Deployment & Launch Guide

This is a **zero-build static website** (HTML, CSS, vanilla JS, WebP images). No npm build step or backend server is required.

## 1. Pre-launch checklist (items to confirm/replace)

1. **Replace the placeholder domain (`https://YOUR-DOMAIN.COM`)**
   Run a global find-and-replace across the entire folder for:
   - `https://YOUR-DOMAIN.COM` → `https://youractualdomain.in` (no trailing slash)
   This updates every page's canonical link, Open Graph tags, Twitter tags, JSON-LD structured data, `sitemap.xml`, and `robots.txt`.

2. **Replace Photo & Video Showcase placeholders**
   Once you have approved client/portfolio samples, overwrite these compressed WebP files (keep `800×520` aspect ratio or update the `width`/`height` attributes and CSS `.compare` aspect-ratio):
   - `assets/img/showcase-grading-before.webp` & `showcase-grading-after.webp`
   - `assets/img/showcase-product-before.webp` & `showcase-product-after.webp`
   - `assets/img/showcase-restore-before.webp` & `showcase-restore-after.webp`
   Then remove the "Placeholder" badges/notices in `showcase.html`, `index.html`, `services/photo-editing.html`, and `services/video-editing.html`.

3. **Review Draft Legal Pages**
   Review `privacy-policy.html` and `terms.html`, fill in the bracketed `[Insert ...]` values (launch date, Tamil Nadu city/district jurisdiction, IP transfer wording), and remove the yellow Draft notice and "(Draft)" labels in the footer once finalised.

---

## 2. Deployment Options (choose any one)

### Option A: Cloudflare Pages (Recommended — fast Indian edge CDN, free HTTPS)
1. Push this folder to a GitHub repository (or upload directly via **Pages → Create → Upload assets**).
2. Set:
   - **Build command:** *(leave empty)*
   - **Output directory:** `/` (root)
3. Click **Deploy**.
4. Under **Custom domains**, attach your domain and enable automatic HTTPS.

### Option B: Netlify (drag-and-drop in 1 minute)
1. Sign in to [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually**.
2. Drag the `guharctech-site` folder onto the drop zone.
3. Go to **Domain management** to connect your custom domain (free SSL included).

### Option C: Vercel
1. Install Vercel CLI or import your GitHub repo at [vercel.com](https://vercel.com).
2. Set **Framework Preset** to **Other**, leave Build Command blank, and set Output Directory to `.`.
3. Deploy and attach your custom domain.

### Option D: GitHub Pages
1. Push files to a GitHub repo (`main` branch).
2. Open **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)**.
3. Save and add your custom domain + enforce HTTPS.

*(Optional: Before uploading publicly, you can remove `MASTER_PROMPT.md` and the three original uncompressed `.png` logo backups `assets/img/logo-full.png`, `mark.png`, `wordmark.png` — none of the HTML pages load them.)*

---

## 3. Post-deploy SEO & Lighthouse Verification

1. **Google Search Console:** Verify your domain, then submit `https://youractualdomain.in/sitemap.xml`.
2. **Lighthouse Audit (target 90+ across all 4 categories):**
   - Open your live URL in Chrome DevTools → **Lighthouse** → run **Mobile** and **Desktop** audits (Performance, Accessibility, Best Practices, SEO).
   - Check that all WebP images serve properly with `cache-control` headers (Cloudflare/Netlify/Vercel set strong caching automatically).
   - Verify the hero pixel-assembly `<canvas>` animates smoothly (it only reads pixels over `http://` or `https://`; on `file://` it gracefully falls back to the static WebP mark).
3. **Social preview check:** Test sharing your home URL on WhatsApp or LinkedIn to confirm `assets/img/og-image.png` (1200×630) appears cleanly.
