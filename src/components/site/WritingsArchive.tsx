import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { topicsFromArticles, type Article } from "@/lib/posts";
import { ArticleRow } from "@/components/site/ArticleCard";
import { PageIntro } from "@/components/site/Section";

/** Searchable, filterable list of all writings. */
export function WritingsArchive({
  articles,
  offline,
  initialQuery = "",
  initialTopic = null,
}: {
  articles: Article[];
  offline: boolean;
  initialQuery?: string;
  initialTopic?: string | null;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [topic, setTopic] = useState<string | null>(initialTopic);

  const topics = useMemo(
    () =>
      topicsFromArticles(articles).sort(
        (a, b) => b.count - a.count || a.name.localeCompare(b.name),
      ),
    [articles],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (topic && a.categorySlug !== topic) return false;
      if (!q) return true;
      return [a.title, a.excerpt, a.category, ...a.tags].join(" ").toLowerCase().includes(q);
    });
  }, [articles, query, topic]);

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-foreground/80 hover:border-foreground/50"
    }`;

  return (
    <>
      <PageIntro eyebrow="Writings" title="Essays & Research">
        Long-form essays and reflections by Hamza Nasir, newest first. Search by title or keyword,
        or narrow the list by topic.
      </PageIntro>

      <div className="container-page">
        <div className="relative max-w-xl">
          <label htmlFor="writings-search" className="sr-only">
            Search writings
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            id="writings-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search writings"
            className="w-full rounded-sm border border-input bg-card py-3 pl-11 pr-4 text-[0.95rem] placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          <button
            type="button"
            onClick={() => setTopic(null)}
            aria-pressed={!topic}
            className={chip(!topic)}
          >
            All <span className="opacity-60">({articles.length})</span>
          </button>
          {topics.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => setTopic(topic === t.slug ? null : t.slug)}
              aria-pressed={topic === t.slug}
              className={chip(topic === t.slug)}
            >
              {t.name} <span className="opacity-60">({t.count})</span>
            </button>
          ))}
        </div>

        {offline && (
          <p className="mt-6 text-sm text-muted-foreground">
            Showing saved copies: the full archive could not be loaded just now.
          </p>
        )}

        <p className="mt-10 text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "writing" : "writings"}
        </p>
        <div className="mt-2">
          {filtered.map((a) => (
            <ArticleRow key={a.slug} article={a} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="border-t border-border py-10 text-muted-foreground">
            Nothing matches that search.
          </p>
        )}
      </div>
    </>
  );
}
