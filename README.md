# Jeevan Jyoti website

Customer-facing Angular website for Shree Dev Industries. This checkout is the original Angular repository, with a redesigned storefront and a new route structure. Its earlier prototype is available in Git history.

## Build

Use Node 22.13 or later and run `npm ci`, then `npm run build`. Angular produces browser assets and prerenders the customer pages into `dist/jeevan-jyoti`. Set `JJ_PUBLIC_ORIGIN=https://YOUR_APPROVED_DOMAIN` only for a public build. Without it, the build uses noindex and blocks crawling.

For a complete local preview, build this project and start the sibling `jeevan-jyoti-admin-os` according to its README. Its Node server serves the website and receives enquiries at `POST /api/enquiries`. Direct Angular development previews show the pages, but the form requires the Admin OS endpoint. SEO reporting and audits live in the sibling `jeevan-jyoti-seo` repository.

The homepage contains the owner-supplied metalware video, encoded for web playback with a poster and user-controlled play. Confirm usage rights before public launch. Quote and payment terms are confirmed by sales. The public app does not store merchant credentials or accept client-entered payment totals.
