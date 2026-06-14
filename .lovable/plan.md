## Goal
Replace the hardcoded `categories` list on `/blog` with chips derived from the live `posts` table, sorted by post count (descending).

## Current `posts` table schema
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | PK, default `gen_random_uuid()` |
| `slug` | text | not null |
| `title` | text | not null |
| `excerpt` | text | not null |
| `category` | text | not null (display name) |
| `category_slug` | text | not null (filter key) |
| `author` | text | not null |
| `author_role` | text | nullable |
| `image` | text | nullable (filename) |
| `tags` | text[] | default `'{}'` |
| `read_time` | integer | default 5 |
| `featured` | boolean | default false |
| `trending` | boolean | default false |
| `is_published` | boolean | default false |
| `published_at` | timestamptz | nullable |
| `created_at` | timestamptz | default `now()` |
| `updated_at` | timestamptz | default `now()` |

RLS: enabled. One policy: anyone can `SELECT` where `is_published = true`.

## Categories currently in the DB (7, sorted by count desc)
| category (display) | category_slug | count |
|---|---|---|
| Dajjal & End Times | `end-times` | 2 |
| Modern Ideologies | `ideologies` | 2 |
| Shaytan & His Deceptions | `shaytan` | 2 |
| Social Media & Digital Addiction | `digital` | 2 |
| Technology & Society | `technology` | 2 |
| Islamic Psychology | `psychology` | 1 |
| Jinn, Sihr & The Unseen | `unseen` | 1 |

## Hardcoded-only slugs (no posts in DB)
From `src/lib/blog-data.ts` lines 40–49:
| slug | display name (hardcoded) |
|---|---|
| `aqidah` | Aqidah & Belief |
| `media` | Media & Entertainment |
| `warfare` | Spiritual Warfare |

These three will disappear from the chip row once chips are derived from the DB (no posts → no chip). They'll automatically reappear if/when a post with that `category_slug` is published.

## Implementation plan

1. **Derive chips from the existing `posts` query** in `src/routes/blog.tsx`. Already fetched via `useSuspenseQuery`, so no new server fn / query needed.
   - Compute `categoryChips` with `useMemo`: group posts by `category_slug`, capture display `category` + count, sort by `count` desc, then alphabetical by `name` as tiebreaker.
   - Shape: `{ slug, name, count }[]`.

2. **Render chips** by mapping over `categoryChips` instead of the imported `categories`. Keep the existing "All" chip first. Filter behavior (matching `category_slug`) is unchanged.

3. **Description text**: the current chips show `name` + count. The hardcoded `desc` field isn't used in the chip UI itself (only used elsewhere if at all — will verify in build step). If `desc` is rendered, fall back to omitting it for DB-derived chips since the table has no description column. (No schema change requested.)

4. **Leave `src/lib/blog-data.ts` untouched** — other parts of the codebase may still import `categories` for unrelated screens. Only `/blog` switches to the dynamic list.

## Out of scope
- Adding a `description` column to `posts`.
- Backfilling posts for `aqidah` / `media` / `warfare`.
- Touching any non-blog page that imports `categories`.
