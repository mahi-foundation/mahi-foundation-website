# Mahi Foundation website — Cloudflare Pages + Decap Turbo

This is the prepared deployment copy of the Mahi Foundation website.

## Included
- Existing public pages, responsive styling, original logo, images, stories and testimonials.
- English/Hindi/Marathi language selector.
- Decap CMS at `/admin/` with Turbo GitHub backend.
- CMS-managed JSON content for gallery, news, events, focus cards, search index and published testimonials.
- A small Node build script that converts CMS JSON into the JavaScript data files used by the existing site.

## Before deployment
1. Create a site in Decap Turbo for GitHub repository `mahi-foundation/mahi-foundation-website`, branch `main`.
2. Copy the Site ID (UUID) from the site's Overview screen.
3. Replace `REPLACE_WITH_DECAP_TURBO_SITE_ID` in `admin/config.yml` with that exact UUID.
4. Upload the contents of this folder to the root of the GitHub repository (not the ZIP itself).
5. Connect the repository to Cloudflare Pages with the settings in `DEPLOYMENT-AND-CMS-SETUP.md`.

## Cloudflare Pages build settings
- Framework preset: None
- Production branch: `main`
- Build command: `node scripts/build-content.js`
- Build output directory: `.`

## Important form limitation
The existing static site uses browser-side/local form behaviour. It does not provide a reliable shared inbox/database for visitor messages, volunteer signups or donation pledges. Do not rely on it for receiving or storing submissions until a separate secure form service/backend has been configured and tested. This package does not process donations or payments.

## CMS scope
The Decap dashboard edits gallery stories, news, events, focus cards, search keywords and published testimonials. About, Aims, Our Work 
page copy and language translations remain in their existing HTML/JS files at this stage. A later content migration can make those editable too.

## Security
This deployment copy excludes the legacy login/admin pages and scripts, PHP backend, SQL schema, office credentials and backup folder. Keep the original ZIP offline as a source backup. Never publish office credentials or upload the original ZIP to a public repository.
Mahi Foundation website deployment test - December 2026
