# The Detour Club

A playful NYC discovery game with subway/signage + arcade energy — Explore, Find a Plan, Deck Mode, Surprise Me, Side Quests, and Saved.

**Tagline:** Take the long way. Find the good stuff.  
**Headline:** Where to next?

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Static JSON content
- Shared password via proxy
- Vercel-ready

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Default password: `detour` (override with `SITE_PASSWORD`).

## Deploy (Vercel)

1. Push the repo and import into Vercel.
2. Set environment variables:
   - `SITE_PASSWORD` — gift password
   - `NEXT_PUBLIC_SITE_URL` — your live URL (for the gift-card QR)
3. Deploy.

## Gift card

After deploy, open `/gift-card` (while logged in), print, and give it to the recipient. The QR encodes the site URL only; the password is printed on the card.

## Content

Edit / expand:

- `src/data/places.json`
- `src/data/quests.json`
- `src/data/collections.json`

Types live in `src/lib/types.ts`. Seed content is a starter set (~20 places, ~10 quests) — append more entries using the same shape.
