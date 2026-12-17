# EJ Cuts

Website for EJ Cuts, barber services by EJ.

Built with Next.js and Sanity, the same setup as Sungmin's luthier sites.
Content is editable in Sanity Studio at `/studio` once a Sanity project is
connected. Until then, the site renders clearly marked placeholder content
from `src/lib/content.ts`.

## Status

Draft. EJ's real services, prices, hours, location, phone, booking link,
Instagram, bio, and photos are not confirmed yet. Placeholder text is marked
with brackets or "to be added" and must be replaced before launch. There are
no invented reviews, address, phone number, or prices.

Domain direction discussed: ejcuts.com. Nothing has been purchased.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Sanity Studio is at http://localhost:3000/studio
once a Sanity project ID is set.

## Connect Sanity

1. Create a Sanity project (sanity.io) named EJ Cuts, dataset `production`.
2. Copy `.env.example` to `.env.local` and set
   `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. In Sanity project settings, add CORS origins for localhost and the
   production domain, with credentials allowed for Studio.
4. Open `/studio`, fill in the single "Site Content" document, publish.
5. Invite EJ as an editor if she will update content herself.

## Deploy

Import this repo into Vercel, add the same environment variables, deploy.
Then connect the chosen domain in Vercel and at the registrar. Do not buy a
domain or paid plan without Sungmin's approval.

## Placeholders to replace

- Hero intro line and photo
- EJ bio and photo
- Service names, descriptions, prices, durations
- Gallery photos (real haircut photos only)
- Hours, shop name and address, phone, email
- Booking link and Instagram link
- FAQ answers (booking, walk-ins, payment methods)
