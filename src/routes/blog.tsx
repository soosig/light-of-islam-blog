import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/site/ArticleCard";
import { categories, posts } from "@/lib/blog-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Research Archive — The Islamic Lens" },
      { name: "description", content: "All research essays from The Islamic Lens — searchable, filterable, organized by category." },
      { property: "og:title", content: "Research Archive — The Islamic Lens" },
      { property: "og:description", content: "Searchable archive of long-form Islamic research." },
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
        ? (p.title + p.excerpt + p.tags.join(" ") + p.category).toLowerCase().includes(query.toLowerCase())
        : true;
      const matchC = active ? p.categorySlug === active : true;
      return matchQ && matchC;
    });
  }, [query, active]);

  return (
    <>
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="section-heading justify-center">The Archive</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Research & Reflection</h1>
          <p className="mt-5 mx-auto max-w-2xl text-ink-foreground/70">
            Every essay we've published — searchable by topic, tag or keyword.
          </p>

          <div className="mt-10 mx-auto max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, topics, tags…"
              className="w-full rounded-sm border border-gold/30 bg-ink-foreground/5 px-12 py-3.5 text-sm text-ink-foreground placeholder:text-ink-foreground/40 focus:outline-none focus:border-gold"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setActive(null)}
            className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              !active ? "bg-emerald text-emerald-foreground" : "bg-secondary text-foreground/70 hover:bg-secondary/70"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                active === c.slug
                  ? "bg-emerald text-emerald-foreground"
                  : "bg-secondary text-foreground/70 hover:bg-secondary/70"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">No articles match your search.</p>
        )}
      </section>
    </>
  );
}
