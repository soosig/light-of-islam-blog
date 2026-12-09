# Hamza Nasir | Writings & Reflections

The author site of Hamza Nasir: essays, study guides and a video library.

**Live site:** https://soosig.github.io/light-of-islam-blog/

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19) on Vite 7
- Tailwind CSS 4 with shadcn/Radix components
- Supabase (`public.posts` table) for most of the writings; config and
  migrations are in `supabase/`
- Hosted on GitHub Pages as a fully prerendered static site

## Where the content lives

| What | Where |
| --- | --- |
| Author bio, email, socials | `src/content/site.ts` |
| Videos (full YouTube catalogue) | `src/content/youtube-feed.json`, `src/content/videos.ts` |
| Essays imported from the old Wix blog | `src/content/wix-posts.json` |
| Database articles | Supabase `posts` table, read at build time |
| Older local articles | `src/lib/blog-data.ts` |
| Images | `public/` and `src/assets/` |
| Logo kit and brand guidelines | `brand-assets/` |

## Development

You need [Bun](https://bun.sh) and Node.js 22.

```sh
bun install
bun run dev        # dev server on http://localhost:8080
```

The Supabase URL and publishable key are read from `.env`.

## Building the static site

```sh
set -a; . ./.env; set +a
GITHUB_PAGES=true npx vite build
```

This prerenders every page to `dist/client/`. Set `PAGES_BASE_PATH` to change
the sub-path (default `/light-of-islam-blog/`).

## Deploying

`.github/workflows/deploy-pages.yml` builds and publishes the site to GitHub
Pages on every push to `main`, and once a day at 03:00 UTC so new YouTube
uploads and new database articles appear without a code change. The daily run
also commits newly found videos back to `src/content/youtube-feed.json`.
Pull requests run `.github/workflows/check.yml` (type check and build).
