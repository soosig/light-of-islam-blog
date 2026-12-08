// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: only active when GITHUB_PAGES=true (set by the deploy
// workflow), so Lovable's own build and preview are unchanged.
// Pages serves static files only, so we skip the Cloudflare server build and
// prerender every page to HTML under the repo's sub-path.
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBase = process.env.PAGES_BASE_PATH || "/light-of-islam-blog/";

// The writings list is also crawled, but ask Supabase for every published
// slug too, so each article gets its own static page (and a 200 status
// instead of the 404 fallback) even if a listing misses one. (From PR #2.)
async function publishedArticlePages(): Promise<{ path: string }[]> {
  const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/rest/v1/posts?select=slug&is_published=eq.true`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as { slug: string }[];
    return rows.map((r) => ({ path: `/article/${r.slug}` }));
  } catch (error) {
    console.warn("[pages] Could not list posts for prerendering:", error);
    return [];
  }
}

export default defineConfig(
  isGitHubPages
    ? {
        vite: { base: pagesBase, preview: { host: "127.0.0.1" } },
        nitro: false,
        tanstackStart: {
          server: { entry: "server" },
          prerender: { enabled: true, crawlLinks: true, failOnError: false },
          pages: [
            { path: "/sitemap.xml" },
            ...(isGitHubPages ? await publishedArticlePages() : []),
          ],
          spa: { enabled: true },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
