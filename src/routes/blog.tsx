import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/site/ArticleCard";
import type { Post } from "@/lib/blog-data";
import { supabase } from "@/integrations/supabase/client";

import quranImg from "@/assets/quran.jpg";
import mosqueImg from "@/assets/mosque.jpg";
import calligraphyImg from "@/assets/calligraphy.jpg";
import historyImg from "@/assets/history.jpg";
import prayerImg from "@/assets/prayer.jpg";
import endTimesImg from "@/assets/end-times.jpg";
import digitalImg from "@/assets/digital.jpg";
import unseenImg from "@/assets/unseen.jpg";
import transhumanismImg from "@/assets/transhumanism.jpg";
import changingCreationImg from "@/assets/changing-creation.jpg";
import pornographyImg from "@/assets/pornography.jpg";
import educationImg from "@/assets/education.jpg";

const imageMap: Record<string, string> = {
  "quran.jpg": quranImg,
  "mosque.jpg": mosqueImg,
  "calligraphy.jpg": calligraphyImg,
  "history.jpg": historyImg,
  "prayer.jpg": prayerImg,
  "end-times.jpg": endTimesImg,
  "digital.jpg": digitalImg,
  "unseen.jpg": unseenImg,
  "transhumanism.jpg": transhumanismImg,
  "changing-creation.jpg": changingCreationImg,
  "pornography.jpg": pornographyImg,
  "education.jpg": educationImg,
};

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

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  category_slug: string;
  author: string;
  author_role: string | null;
  image: string | null;
  tags: string[] | null;
  read_time: number;
  featured: boolean;
  trending: boolean;
  published_at: string | null;
};

function rowToPost(r: PostRow): Post {
  const img = (r.image && imageMap[r.image]) || quranImg;
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    category: r.category,
    categorySlug: r.category_slug,
    author: r.author,
    authorRole: r.author_role ?? "",
    date: r.published_at
      ? new Date(r.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "",
    readTime: r.read_time,
    image: img,
    tags: r.tags ?? [],
    featured: r.featured,
    trending: r.trending,
  };
}

function BlogPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ["posts", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("slug,title,excerpt,category,category_slug,author,author_role,image,tags,read_time,featured,trending,published_at")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      if (error) throw error;
      return (data as PostRow[]).map(rowToPost);
    },
  });

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchQ = query
        ? (p.title + p.excerpt + p.tags.join(" ") + p.category).toLowerCase().includes(query.toLowerCase())
        : true;
      const matchC = active ? p.categorySlug === active : true;
      return matchQ && matchC;
    });
  }, [posts, query, active]);

  const categoryChips = useMemo(() => {
    const map = new Map<string, { slug: string; name: string; count: number }>();
    for (const p of posts) {
      const existing = map.get(p.categorySlug);
      if (existing) existing.count++;
      else map.set(p.categorySlug, { slug: p.categorySlug, name: p.category, count: 1 });
    }
    return Array.from(map.values()).sort(
      (a, b) => b.count - a.count || a.name.localeCompare(b.name)
    );
  }, [posts]);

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
          {categoryChips.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                active === c.slug
                  ? "bg-emerald text-emerald-foreground"
                  : "bg-secondary text-foreground/70 hover:bg-secondary/70"
              }`}
            >
              {c.name} ({c.count})
            </button>
          ))}
        </div>

        {isLoading && (
          <p className="mt-16 text-center text-muted-foreground">Loading articles…</p>
        )}
        {error && (
          <p className="mt-16 text-center text-destructive">Failed to load articles.</p>
        )}

        {!isLoading && !error && (
          <>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => <ArticleCard key={p.slug} post={p} />)}
            </div>
            {filtered.length === 0 && (
              <p className="mt-16 text-center text-muted-foreground">No articles match your search.</p>
            )}
          </>
        )}
      </section>
    </>
  );
}
