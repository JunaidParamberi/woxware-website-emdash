# Woxware website (EmDash + Astro on Cloudflare)

The Woxware site. Pages are Astro; the editable content lives in EmDash.

The home page is the light, single-page product-suite design. Its sections are in `src/components/suite/`, its content in `src/data/suite/`, its layout in `src/layouts/Suite.astro` and its styles in `src/styles/suite.css`. Prices are in `src/components/suite/Pricing.tsx`. The other pages still use the earlier dark design.

## Run it locally

```bash
npm install
npm run dev
```

- Site: http://localhost:4321
- Admin: http://localhost:4321/_emdash/admin. Locally you can skip passkey setup with
  http://localhost:4321/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin

On the first run, EmDash creates the schema from `seed/seed.json`. If the pages show no blog posts, case studies or prices, load the content from the seed into your local database:

```bash
npx emdash seed seed/seed.json -d "$(ls .wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite | grep -v metadata | head -1)"
```

## Deploy to Cloudflare

```bash
npx wrangler login
npm run deploy        # astro build && wrangler deploy
```

Wrangler sets up the D1 database (`woxware-site`) and R2 bucket (`woxware-media`) named in `wrangler.jsonc`. After the first deploy, open `https://<your-domain>/_emdash/admin` to create your admin passkey. Then publish the content, or seed it as shown above. Add `woxware.io` as a custom domain on the Worker in the Cloudflare dashboard.

## What's editable in the admin

| Collection | Drives |
| --- | --- |
| **Blog posts** | /blog, /blog/[slug], the home "journal" row. Card text and colour come from the `tile` and `tone` fields. Topics filter the blog. |
| **Case studies** | /case-studies, /case-studies/[slug] and the home "proof" section. Tick **Featured** for the large card. Metrics and screenshot are optional. |
| **Pricing parts** | The three columns on /pricing |
| **Pricing FAQs** | The questions on /pricing |
| **Company details** (entry `main`) | Home hero text, email, phone, WhatsApp link, location and reply time (footer + contact page) |
| **Pages** | Extra pages at /[slug], e.g. a privacy policy (a draft is included) |
| **Menus → Primary** | The top navigation |

The layout, the Platform, Solutions and About copy, and the visual system (`src/styles/theme.css`) live in code.

## Contact form

`/contact` saves each enquiry to an `enquiries` table in the site's D1 database. It doesn't send email yet. To read the enquiries:

```bash
npx wrangler d1 execute woxware-site --remote --command "SELECT * FROM enquiries ORDER BY created_at DESC"
```

To get an email for each enquiry, add a mail call in `src/utils/enquiries.ts`, for example with Cloudflare Email Routing or Resend. The home-page and newsletter forms pass name and email through to `/contact`.

## Still placeholders (edit in the admin)

- Prices
- KAT Group metrics and screenshots
- One-line results for ManpowerHub and Crystalheal
- Author and read time on posts
- Email, phone and reply time in **Company details**
- The five shorter blog posts (only "Past ten people…" has a full article)
