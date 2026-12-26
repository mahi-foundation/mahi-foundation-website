# Mahi Foundation website editing guide

## Use Decap CMS
After the site is deployed and the Decap Turbo Site ID is configured, open `https://YOUR-CLOUDFLARE-SITE.pages.dev/admin/` and sign in with your invited Decap Turbo editor account.

The dashboard currently manages:
- Gallery stories and captions
- News articles
- Events and dates
- Home/About focus cards
- Search index keywords
- Published testimonials

Saving content commits the JSON file to GitHub. Cloudflare Pages then rebuilds the site using `node scripts/build-content.js`.

## Image uploads
Decap is configured to store uploaded images in `images/uploads/` in the Git repository. Keep existing image filenames unchanged unless you also update the corresponding image path in the CMS.

## Content not yet in the CMS
The About, Aims and Our Work page copy, general page layout, and Hindi/Marathi translations remain in HTML/JavaScript. Change these only with a careful source backup. They will be migrated to CMS collections in a later phase if desired.

## Forms
The existing static form behaviour is not a central database or guaranteed shared inbox. A separate form service/backend must be configured and tested before using the forms for real submissions.
