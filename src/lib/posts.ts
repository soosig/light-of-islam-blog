/**
 * One place for reading articles.
 *
 * The database (Supabase `posts` table) is the source of truth. The few
 * articles in src/lib/blog-data.ts were written before the database existed:
 * they are merged in when the database has no row for their slug, and they
 * keep the site readable if the database cannot be reached. Essays imported
 * from the earlier Wix blog are merged the same way.
 */
import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AUTHOR } from "@/content/site";
import { posts as localPosts, type ContentBlock } from "@/lib/blog-data";
import { topicInfo } from "@/content/topics";
import wixPosts from "@/content/wix-posts.json";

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

/** The `image` column holds one of these file names. */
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

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  authorRole: string;
  /** ISO date, or null when unknown. */
  publishedAt: string | null;
  readTime: number;
  /** Bundled image URL, or null (a drawn cover is used instead). */
  image: string | null;
  tags: string[];
  featured: boolean;
  trending: boolean;
  /** Markdown body (database articles). */
  content: string;
  /** Structured body (local articles). */
  body?: ContentBlock[];
};

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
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

const LIST_COLUMNS =
  "slug,title,excerpt,category,category_slug,author,author_role,image,tags,read_time,featured,trending,published_at";

function fromRow(r: PostRow): Article {
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    category: r.category,
    categorySlug: r.category_slug,
    author: r.author,
    authorRole: r.author_role ?? "",
    publishedAt: r.published_at,
    readTime: r.read_time,
    image: (r.image && imageMap[r.image]) || null,
    tags: r.tags ?? [],
    featured: r.featured,
    trending: r.trending,
    content: r.content ?? "",
  };
}

const local: Article[] = localPosts.map((p) => {
  // Local dates are written as YYYY-MM-DD.
  const d = new Date(`${p.date}T00:00:00Z`);
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    categorySlug: p.categorySlug,
    author: p.author,
    authorRole: p.authorRole,
    publishedAt: Number.isNaN(d.getTime()) ? null : d.toISOString(),
    readTime: p.readTime,
    image: p.image,
    tags: p.tags,
    featured: !!p.featured,
    trending: !!p.trending,
    content: "",
    body: p.body,
  };
});

/**
 * Essays from Hamza's earlier blog (hn777000.wixsite.com), imported as
 * markdown in src/content/wix-posts.json. Their images stay on Wix's CDN.
 */
const imported: Article[] = (
  wixPosts as {
    slug: string;
    title: string;
    date: string;
    readTime: number;
    category: string;
    cover: string;
    excerpt: string;
    content: string;
  }[]
).map((p) => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  category: topicInfo(p.category).name,
  categorySlug: p.category,
  author: AUTHOR.name,
  authorRole: "",
  publishedAt: p.date,
  readTime: p.readTime,
  image: p.cover,
  tags: [],
  featured: false,
  trending: false,
  content: p.content,
}));

local.push(...imported);

const byDateDesc = (a: Article, b: Article) =>
  (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");

/** True for articles by the site's author (listings show only these). */
export function isAuthorArticle(a: Article) {
  return a.author.trim().toLowerCase() === AUTHOR.name.toLowerCase();
}

export type ArticleList = { articles: Article[]; offline: boolean };

/** Every published article by the author, newest first. */
export async function fetchArticles(): Promise<ArticleList> {
  let rows: Article[] = [];
  let offline = false;
  try {
    const { data, error } = await supabase
      .from("posts")
      .select(LIST_COLUMNS)
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    if (error) throw error;
    rows = (data as PostRow[]).map(fromRow);
  } catch (error) {
    console.warn("[posts] Could not load articles from the database; using local copies.", error);
    offline = true;
  }
  const seen = new Set(rows.map((r) => r.slug));
  const merged = [...rows, ...local.filter((l) => !seen.has(l.slug))];
  return { articles: merged.filter(isAuthorArticle).sort(byDateDesc), offline };
}

export const articlesQuery = queryOptions({
  queryKey: ["articles"],
  queryFn: fetchArticles,
  staleTime: 5 * 60 * 1000,
});

/** One article with its body, or null if it does not exist. */
export async function fetchArticle(slug: string): Promise<Article | null> {
  const fallback = local.find((l) => l.slug === slug) ?? null;
  try {
    const { data, error } = await supabase
      .from("posts")
      .select(`${LIST_COLUMNS},content`)
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();
    if (error) throw error;
    if (!data) return fallback;
    const article = fromRow(data as PostRow);
    if (!article.content.trim() && fallback?.body) article.body = fallback.body;
    return article;
  } catch (error) {
    console.warn(`[posts] Could not load "${slug}" from the database.`, error);
    if (fallback) return fallback;
    throw error;
  }
}

export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["article", slug],
    queryFn: () => fetchArticle(slug),
    staleTime: 5 * 60 * 1000,
  });

/** Topics that have at least one article, with counts. */
export function topicsFromArticles(articles: Article[]) {
  const map = new Map<string, { slug: string; name: string; count: number }>();
  for (const a of articles) {
    const t = map.get(a.categorySlug);
    if (t) t.count++;
    else map.set(a.categorySlug, { slug: a.categorySlug, name: a.category, count: 1 });
  }
  return [...map.values()];
}
