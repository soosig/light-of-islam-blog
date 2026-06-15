## Goal

Run the uploaded SQL (Batch 1: 10 posts from Blog.docx) against the database.

## Blocker found

The uploaded SQL inserts into a `content` column, but the current `posts` table has no such column (see schema: `excerpt` exists, no `content`). Running the inserts as-is would fail with `column "content" of relation "posts" does not exist`.

Also: these are `INSERT` statements (data, not schema), so they should not be run via the migration tool. Per project rules, schema changes use migrations; data changes use the insert tool.

## Plan

### Step 1 — Schema migration: add `content` column

Add a long-form body column to `posts`:

```sql
ALTER TABLE public.posts
  ADD COLUMN IF NOT EXISTS content text NOT NULL DEFAULT '';
```

`NOT NULL DEFAULT ''` keeps the 10 existing rows valid (they get an empty body, which you can fill later). No GRANT/RLS changes needed — column inherits the existing table grants and the "Anyone can read published posts" policy.

### Step 2 — Insert the 10 posts (data operation)

Run the uploaded file's 10 `INSERT` statements via the insert tool (not migration). All 10 rows use:
- `author`: `Hamza Nasir`
- `category` / `category_slug`: either `Aqidah & Belief` / `aqidah` (6 rows) or `Modern Ideologies` / `ideologies` (4 rows)
- `is_published`: true, with a `published_at` timestamp

Note: `aqidah` was previously one of the "hardcoded-only" slugs with zero posts. After insert it will appear as a real chip on `/blog` (the chips are now derived dynamically from the DB).

### Step 3 — Verify

After insert, query row count and per-category counts to confirm all 10 landed and the chip row on `/blog` will reflect them.

### Out of scope

- Rendering the new `content` field on the post detail page (not requested — ask in a follow-up if you want it wired into the UI now).
- Backfilling `image`, `tags`, `featured`, `trending`, `author_role` for these posts.
- Batches 2+ (only Batch 1 was provided).

## Confirm before I proceed

1. OK to add `content text NOT NULL DEFAULT ''` to `posts`? (Alternative: make it nullable.)
2. Should I also update the post detail route to render `content` (markdown) in the same turn, or leave that for later?
