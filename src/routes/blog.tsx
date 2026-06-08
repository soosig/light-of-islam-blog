import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/site/ArticleCard";
import { categories, posts } from "@/lib/blog-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — The Light of Islam" },
      { name: "description", content: "Articles, reflections and scholarship from teachers grounded in the Quran and Sunnah." },
      { property: "og:title", content: "Blog — The Light of Islam" },
      { property: "og:description", content: "Reflections from the Quran and Sunnah." },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchQ = query
        ? (p.title + p.excerpt + p.tags.join(" ")).toLowerCase().includes(query.toLowerCase())
        : true;
      const matchC = active ? p.category === active : true;
      return matchQ && matchC;
    });
  }, [query, active]);

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">The Blog</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Reflections & Scholarship</h1>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground">
            Thoughtful writing across Tafsir, Hadith, history and modern life — by teachers and
            students rooted in the tradition.
          </p>

          <div className="mt-8 mx-auto max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, topics, tags…"
              className="w-full rounded-full border border-border bg-card px-12 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setActive(null)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              !active ? "bg-emerald text-emerald-foreground" : "bg-secondary text-foreground/70 hover:bg-secondary/70"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.name)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === c.name
                  ? "bg-emerald text-emerald-foreground"
                  : "bg-secondary text-foreground/70 hover:bg-secondary/70"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ArticleCard key={p.slug} post={p} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">No articles match your search.</p>
        )}
      </section>
    </>
  );
}
