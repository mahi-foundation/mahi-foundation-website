# Mahi Foundation — Cloudflare Pages + Decap Turbo package

## What this package does
- Preserves the existing public HTML pages, CSS, JavaScript, images (including the original `images/logo.jpg`), and multilingual selector.
- Removes the legacy `login.html`, `admin.html`, browser-based admin scripts, PHP backend, SQL schema, old Netlify config, and backup/credential folders from this deployment copy.
- Adds Decap CMS at `/admin/` and JSON-backed collections for gallery stories, news, events, focus cards, search index, and published testimonials.
- Adds `scripts/build-content.js`, which regenerates the runtime JS data files from the CMS-managed JSON on each Cloudflare build.

## Important limitations to resolve before public launch
- Decap Turbo site ID is a placeholder in `admin/config.yml`. Replace it with the UUID from the Decap Turbo site Overview after creating the site for repository `mahi-foundation/mahi-foundation-website`.
- The original site's static browser/localStorage form handling is not a shared server inbox. This package does not claim to provide centralized message storage, secure visitor review moderation, or payment processing. Those need a separate backend/service and privacy review before relying on them.
- Main page text, Aims/About/Our Work page text, and translations remain in HTML/translation JS for now; CMS collections cover the listed JSON-managed content only. They can be migrated in a later stage without altering the original wording.
- Image uploads through the repository media folder are configured; Decap Turbo's hosted S3 media library is a paid-tier feature, so do not enable it.

## Cloudflare Pages settings
- Framework preset: None
- Production branch: `main`
- Build command: `node scripts/build-content.js`
- Build output directory: `.`

## Deploy workflow
A CMS save commits JSON to GitHub. Cloudflare Pages rebuilds the site and the build script regenerates `js/data.js` and `js/testimonials-data.js`.

## Never upload the original ZIP or office credentials
Keep the original archive as an offline backup. This deployment folder intentionally excludes the legacy credentials and admin implementation.
