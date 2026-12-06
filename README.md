# EYFA website and GEYFSP 2027

Website of the **Ekurhuleni Youth Farmers Association (EYFA)**, a registered non-profit organisation, with its programme
the **Gauteng Emerging Young Farmers Support Programme (GEYFSP)**: programme pages, online application, application
tracking and a dashboard for the programme team.

Live at [eyfa.co.za](https://eyfa.co.za). Built by Tech2Buddy.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Zod · Supabase · Resend · Cloudflare Workers (OpenNext)

## Project structure

```
app/
  (site)/          EYFA pages: home, about, programmes, get involved, contact
  (programme)/     GEYFSP pages, application form, tracking, team dashboard
  api/             File upload and bot-check endpoints
components/        Shared UI (eyfa/ for the EYFA pages, admin/ for the dashboard)
lib/               Configuration, validation, storage, email and helpers
public/            Logos, icons and photos
scripts/           Development helpers
```

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values you have; everything is optional for local development
npm run dev                  # http://localhost:3000
```

Without database settings, local development stores its data in `.data/` (git-ignored).
`node scripts/seed-demo.mjs` fills it with fictional sample applications.

## Build and deploy

```bash
npm run build        # production build
npm run cf:preview   # build and run in the Cloudflare runtime locally
npm run cf:deploy    # deploy to Cloudflare Workers
```

Secrets are never stored in this repository. Set them in the hosting dashboard
(`npx wrangler secret put NAME` on Cloudflare). See `.env.example` for the list.

## Photos

Photo credits are in [PHOTO-CREDITS.md](PHOTO-CREDITS.md).

## Licence

© EYFA. All rights reserved. This code is shared for reference; it may not be reused without permission.
