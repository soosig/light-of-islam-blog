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

export default defineConfig(
  isGitHubPages
    ? {
        vite: { base: pagesBase, preview: { host: "127.0.0.1" } },
        nitro: false,
        tanstackStart: {
          server: { entry: "server" },
          prerender: { enabled: true, crawlLinks: true, failOnError: false },
          pages: [{ path: "/sitemap.xml" }],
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
