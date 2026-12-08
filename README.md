# ML Notary Services

Lead-generation website for a mobile notary business in Spokane, WA.
Built with Next.js 14 (App Router), Supabase, Resend, and an embedded Calendly scheduler.

> **Next up:** see [NEXT-STEPS.md](NEXT-STEPS.md) — a "Service Areas" nav tab with
> SEO town pages grouped by county (Spokane, Whitman, Stevens, Pend Oreille), plus
> layout ideas to model from the reference `web screen shot.jpg` (value band,
> services checklist, and a "We Service" county map).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build check (dummy Supabase values are fine for a local build):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://dummy.supabase.co NEXT_PUBLIC_SUPABASE_ANON_KEY=dummy npx next build
```

## Where to edit things

- **`lib/site.js`** — the control panel: phone, email, domain, Calendly link, GA4 ID, service-area towns, and trust badges. Fill in the `[PLACEHOLDER]` values here.
- **`app/globals.css`** — the design system (colors, fonts, spacing) in one place.
- **`public/spokane-hero.jpg`** — the hero background photo.

## Environment variables (set in Vercel → Production, then redeploy)

| Var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (`https://xxxx.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase **publishable** key (`sb_publishable_…`, new key system — not the legacy anon JWT). Public/safe, protected by RLS |
| `RESEND_API_KEY` | Resend API key (`re_...`) |
| `LEAD_TO_EMAIL` | Where new-lead alerts are sent (`malea@spokanenotaryservices.com`) |
| `LEAD_FROM_EMAIL` | From address on the Resend-verified domain (`ML Notary <malea@spokanenotaryservices.com>`) |

## Deploy

Auto-deploys to Vercel from this repo. In Vercel, **Framework Preset must = Next.js**.

## Credits

Hero photo: People's Park Bridge over the Spokane River by Clay Elliot (Unsplash, free license).
