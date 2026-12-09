import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

// GitHub Pages build: active when GITHUB_PAGES=true (set by the deploy
// workflow). Pages serves static files only, so every page is prerendered to
// HTML under the repo's sub-path. Without it, `vite build` makes a plain SSR
// build (dist/client + dist/server) and `vite dev` runs the dev server.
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

export default defineConfig({
  base: isGitHubPages ? pagesBase : "/",
  server: { host: "::", port: 8080 },
  preview: isGitHubPages ? { host: "127.0.0.1" } : undefined,
  // Run Lightning CSS in dev as well as in the build, so the dev server shows
  // the same CSS the built site ships.
  css: { transformer: "lightningcss" },
  resolve: {
    alias: { "@": `${process.cwd()}/src` },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Keep server-only modules out of the browser bundle.
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      // src/server.ts wraps TanStack Start's server entry with an error page.
      server: { entry: "server" },
      ...(isGitHubPages
        ? {
            prerender: { enabled: true, crawlLinks: true, failOnError: false },
            pages: [{ path: "/sitemap.xml" }, ...(await publishedArticlePages())],
            spa: { enabled: true },
          }
        : {}),
    }),
    viteReact(),
  ],
});
