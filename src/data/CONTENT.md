# Expanding content

Append objects to the JSON files. Keep IDs unique.

## places.json

Required fields match `Place` in `src/lib/types.ts`:

- `id`, `slug`, `name`, `neighborhood`, `borough`
- `category`: `eat-drink` | `coffee-bakeries` | `nightlife` | `arts-culture` | `shopping-vintage` | `outdoors` | `experiences`
- `priceLevel`: `1`–`4`
- `description`, `whyWeLoveIt`, `tags[]`, `bestFor[]`, `moods[]`, `activities[]`
- `address`, `googleMapsUrl`, `imageUrl`
- Optional: `website`, `instagram`, `featured`

Target for a fuller catalog: ~60–75 places.

## quests.json

- `id`, `slug`, `number`, `title`, `type`, `duration`, `mission`, `rules[]`, `tags[]`, `imageUrl`
- `type`: `food` | `neighborhood` | `social` | `date` | `budget` | `chaos`

Target: ~20–25 quests.

## collections.json

- `id`, `slug`, `title`, `description`, `placeIds[]` (must match place `id`s), `imageUrl`, optional `rotate`
