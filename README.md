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

## Auto-refresh on publish (Sanity webhook)

Publishing in Sanity Studio refreshes the live homepage immediately via
`src/app/api/revalidate/route.ts`. One-time setup:

1. Pick a long random secret (for example `openssl rand -hex 32`).
2. In Vercel: project Settings -> Environment Variables, add
   `SANITY_REVALIDATE_SECRET` with that value (Production, and Preview if
   wanted), then redeploy so the variable takes effect.
3. In Sanity: sanity.io/manage -> EJ Cuts project -> API -> Webhooks ->
   Create webhook:
   - URL: `https://<your-domain>/api/revalidate` (use the Vercel URL
     until a custom domain is connected, then update it)
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Secret: the exact same value as `SANITY_REVALIDATE_SECRET`
   - HTTP method: POST, API version v2021-03-25 or newer
4. Publish a change in `/studio` and check the Sanity webhook delivery log
   shows a 200 response with `{"revalidated":true,...}`. The homepage
   should show the change on the next load.

Invalid or missing signatures are rejected with 401. If the secret env var
is not set, the route returns 500 and nothing revalidates. As a fallback,
content also refreshes on a 60-second timer (`src/lib/getContent.ts`).

## Placeholders to replace

- Hero intro line and photo
- EJ bio and photo
- Service names, descriptions, prices, durations
- Gallery photos (real haircut photos only)
- Hours, shop name and address, phone, email
- Booking link and Instagram link
- FAQ answers (booking, walk-ins, payment methods)
