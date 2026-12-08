import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { absoluteUrl } from "@/lib/seo";
import { fetchArticles } from "@/lib/posts";
import { videos, isSample } from "@/lib/videos";

const STATIC_PATHS = [
  "/",
  "/writings",
  "/videos",
  "/topics",
  "/about",
  "/contact",
  "/end-times",
  "/dajjal",
  "/unseen",
  "/digital-addiction",
  "/resources",
];

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { articles } = await fetchArticles();
        const topics = new Set<string>([
          ...articles.map((a) => a.categorySlug),
          ...videos.map((v) => v.category),
        ]);
        const entries: { loc: string; lastmod?: string }[] = [
          ...STATIC_PATHS.map((p) => ({ loc: absoluteUrl(p) })),
          ...[...topics].map((t) => ({ loc: absoluteUrl(`/topics/${t}`) })),
          ...articles.map((a) => ({
            loc: absoluteUrl(`/article/${a.slug}`),
            lastmod: a.publishedAt?.slice(0, 10),
          })),
          // Sample videos are placeholders and stay out of the sitemap.
          ...videos
            .filter((v) => !isSample(v))
            .map((v) => ({ loc: absoluteUrl(`/videos/${v.id}`), lastmod: v.date })),
        ];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries.map(
            (e) =>
              `  <url><loc>${escape(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}</url>`,
          ),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
