# Woxware website

Single-page site built with Astro and Preact for Cloudflare Workers. The contact form saves enquiries to a Cloudflare D1 database.

## Run it on your computer

Needs Node 22.12 or newer.

```
npm install
npm run db:local
npm run dev
```

## Change the content

| What | File |
|---|---|
| Email, phone, KAT Group quote and results | `src/data/site.ts` (empty items stay hidden) |
| Apps and their categories | `src/data/apps.ts` |
| Sales, Marketing, Buying, Projects/Ops examples | `src/data/departments.ts` |
| Industry examples | `src/data/jobs.ts` |
| Prices and plans | `src/components/Pricing.tsx` |
| Questions | `src/components/Faq.tsx` |
| Colours and phone layout | `src/styles/site.css` |

## Put it online

1. `npx wrangler login`
2. `npx wrangler d1 create woxware-enquiries`, then add the `database_id` it prints to the `DB` entry in `wrangler.jsonc`
3. `npm run db:remote`
4. `npm run deploy`
5. In the Cloudflare dashboard, connect `woxware.io` to the Worker

Read the latest enquiries with `npm run enquiries`.

## Review copy on Vercel

The same code builds for Vercel automatically. There, enquiries are saved as private files in the project's Blob store (Vercel dashboard, Storage). `vercel.json` keeps the review copy out of search engines, so remove that header if Vercel ever hosts the real domain.

## Email alerts for new enquiries (optional)

Uses a Resend account with a verified sending domain. Run `npx wrangler secret put` for each of `RESEND_API_KEY`, `NOTIFY_FROM` and `NOTIFY_TO`. Until all three are set, enquiries are only saved.

## Before launch

- KAT Group's permission to be named
- Email and phone
- A review of the privacy page
- Confirmation of the prices, apps, tool connections and what each plan includes
