# ARK Caterers — Website

Next.js 16 (App Router) + Tailwind CSS v4 site for **ARK Caterers, Chennai**, built on the
Brand Quick Reference v3.0 (Deep Maroon `#4A121C`, Rich Burgundy `#721C2A`, Warm Ivory `#F7F1E5`,
Muted Gold `#B89352`, Earthy Leaf Green `#3B4D36`, Charcoal Ember `#261E1D`; Cormorant Garamond /
Plus Jakarta Sans / Cinzel).

## Pages
Home · About · Services · Menu (no prices, with "build my menu" shortlist) · Gallery (filters + lightbox) ·
Reviews · FAQ · Contact (enquiry form → WhatsApp + email) · 404. Plus sitemap, robots, web manifest,
social share image and LocalBusiness / FAQ structured data for Google.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Where to edit content
| What | File |
| --- | --- |
| Phone, WhatsApp, email, hours, service areas, social links | `src/lib/site.ts` |
| Menu dishes (no prices) | `src/data/menu.ts` |
| Services, process steps, promises, FAQs, **reviews** | `src/data/content.ts` |
| Photos (currently Unsplash stock) | `src/data/images.ts` |
| Logos | `public/brand/` |

**Before launch:** the reviews in `src/data/content.ts` are samples marked `published: false`. They show
only during local development and are hidden on the live site. Replace them with real customer reviews
and set `published: true`.

To use your own photos, drop files into `public/photos/` and change the `src` values in
`src/data/images.ts` to e.g. `/photos/wedding-01.jpg`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project**, import the repo (framework is detected automatically).
3. Add environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — your domain, e.g. `https://arkcaterers.com`
   - `WEB3FORMS_ACCESS_KEY` (free, easiest) **or** `RESEND_API_KEY` to receive enquiries by email.
4. Deploy, then add your domain under **Settings → Domains**.

Without an email key the enquiry form still works: it opens WhatsApp with the full enquiry pre-filled.
