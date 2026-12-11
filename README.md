# Jeevan Jyoti website

Customer-facing Angular website for Shree Dev Industries. This checkout is the original Angular repository, with a redesigned storefront and a new route structure. Its earlier prototype is available in Git history.

## Build

Use Node 22.13 or later and run `npm ci`, then `npm run build`. Angular produces browser assets and prerenders the customer pages into `dist/jeevan-jyoti`. Vercel Production uses `https://www.jeevanjyotishining.com` by default. Set `JJ_PUBLIC_ORIGIN` explicitly when generating a public build elsewhere. Local and preview builds without a public origin use noindex and block crawling.

For a complete local preview, build this project and start the sibling `jeevan-jyoti-admin-os` according to its README. Its Node server serves the website and receives enquiries at `POST /api/enquiries`. For live Angular development at `http://localhost:4200`, run `npm start` in this folder and keep Admin OS running at its default `http://127.0.0.1:8787`. The development proxy forwards enquiry submissions to Admin OS. SEO reporting and audits live in the sibling `jeevan-jyoti-seo` repository.

The product page lists available packings and uses the supplied 200 g, 1 kg and loose powder images. Order enquiries capture the powder colour, packing, quantity and destination.

For email alerts, add the Gmail app password locally as `SMTP_PASSWORD` in this repository's ignored `.env`, set `SMTP_ENABLED=true`, and restart Admin OS. The credentials are loaded by the Node backend. Configure Admin OS sign-in to open the enquiry details from notification emails.

## Launch on jeevanjyotishining.com

### Commit the three repositories

Open a terminal in the parent `JEEVAN-JYOTII` directory. There are three Git repositories with existing GitHub remotes. Publish each separately. Use `git status --short` and review the staged filenames before each commit. Leave private `.env` files, the SQLite database, and private search reports outside Git.

```sh
git -C jeevan-jyoti add -A -- . ':!src/assets/images/1kg.jpeg'
git -C jeevan-jyoti diff --cached --stat
git -C jeevan-jyoti commit -m "Refine English and Hindi storefront for launch"
git -C jeevan-jyoti push -u origin HEAD

git -C jeevan-jyoti-admin-os add -A
git -C jeevan-jyoti-admin-os diff --cached --stat
git -C jeevan-jyoti-admin-os commit -m "Update sales dashboard and enquiry handling"
git -C jeevan-jyoti-admin-os push -u origin HEAD

git -C jeevan-jyoti-seo add -A
git -C jeevan-jyoti-seo diff --cached --stat
git -C jeevan-jyoti-seo commit -m "Add India search research and launch audits"
git -C jeevan-jyoti-seo push -u origin HEAD
```

The website’s GitHub default branch is `storefront-rebuild`. Select it as the production branch in Vercel. The optimized premium pack image is in the commit selection. Its full-size source photograph can stay local.

### Deploy the storefront first

1. In Vercel, choose **Add New → Project** and import the **jeevan-jyoti** GitHub repository. Leave **Root Directory** at the root of that repository. Use Node 22.x and the production branch containing the changes. The checked-in `vercel.json` builds with `npm run build` and serves `dist/jeevan-jyoti`.
2. Deploy a preview and open the generated URL. Try the links for Product, Pack sizes, Hindi, and the direct `/hi/contact` page. While Admin OS is local or unconnected, test the site preview visually and use the existing local stack to test form submission.
3. In the production project, add **jeevanjyotishining.com** under **Settings → Domains**. Optionally add **www.jeevanjyotishining.com** as a redirect to the apex domain. In GoDaddy, use the DNS records Vercel shows for this project. Apply the exact value for the root `@` record and for the `www` CNAME if requested. Leave existing mail records in place.
4. Vercel Production defaults to `https://www.jeevanjyotishining.com`. If you already set `JJ_PUBLIC_ORIGIN`, use that same HTTPS address for Production. Leave the variable unset for preview deployments. The public build generates the canonical URLs, English/Hindi alternate links, sitemap, and crawler rules for the domain.

### Connect the enquiry backend

Deploy the **jeevan-jyoti-admin-os** repository to a persistent Node host alongside the SQLite database. Install Node 22.13 or newer and mount the persistent disk where `JJ_DB_PATH` points. The backend needs its own environment secrets for admin sign-in and Gmail. Set its `JJ_ORIGIN=https://jeevanjyotishining.com` so it accepts forms sent by the public site and uses that origin in email links. Configure HTTPS and restricted access for the backend. Mount or copy the site build into the backend deployment and set `JJ_WEBSITE_DIR` so the SEO dashboard can read the current sitemap and crawl rules. Place the SEO repository next to Admin OS or point `JJ_SEO_DIR` at it for research and reporting.

When the backend has an HTTPS hostname, add a Vercel external rewrite from `/api/enquiries` to that hostname's `/api/enquiries`. Also rewrite `/admin` and `/admin/:path*` to the same backend if staff and email links will use the public website domain for the dashboard. Keep the destination hostname different from the storefront hostname. Verify the original browser Origin reaches Admin OS. Check that the form redirects back to the correct English or Hindi thank-you page, the dashboard shows the lead, and Gmail receives an alert if enabled.

Vercel’s static website deployment and the persistent Admin OS are separate. [Vercel external rewrites](https://vercel.com/docs/routing/rewrites) · [Vercel Functions filesystem](https://vercel.com/docs/functions/runtimes#file-system-support)

### Turn on search reporting after launch

Verify the URL-prefix property `https://www.jeevanjyotishining.com/` via the included Google HTML verification file at the website root. For a separate Domain property, verify `jeevanjyotishining.com` with the TXT record provided by Search Console in GoDaddy. Run the public release audit from the SEO repository, then submit `https://www.jeevanjyotishining.com/sitemap.xml`. Inspect the homepage and Hindi homepage to verify Google can access them. Search Console starts reporting visibility as data arrives. The SEO reports in Admin OS can then compare India queries and landing pages, and the AI citation benchmark can be rerun on the public domain.
