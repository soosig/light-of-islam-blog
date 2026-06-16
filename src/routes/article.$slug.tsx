import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Clock, Facebook, Link2, Linkedin, MessageCircle, Twitter } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArticleCard } from "@/components/site/ArticleCard";
import { PostCover } from "@/components/site/PostCover";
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

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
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

type PostWithContent = Post & { content: string };

function rowToPost(r: PostRow): PostWithContent {
  const img = (r.image && imageMap[r.image]) || quranImg;
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    content: r.content ?? "",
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

const POST_COLUMNS =
  "slug,title,excerpt,content,category,category_slug,author,author_role,image,tags,read_time,featured,trending,published_at";

async function fetchPostBySlug(slug: string): Promise<PostWithContent> {
  const { data, error } = await supabase
    .from("posts")
    .select(POST_COLUMNS)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw notFound();
  return rowToPost(data as PostRow);
}

async function fetchRelated(categorySlug: string, excludeSlug: string): Promise<PostWithContent[]> {
  const { data, error } = await supabase
    .from("posts")
    .select(POST_COLUMNS)
    .eq("is_published", true)
    .eq("category_slug", categorySlug)
    .neq("slug", excludeSlug)
    .order("published_at", { ascending: false })
    .limit(3);
  if (error) throw error;
  return (data as PostRow[]).map(rowToPost);
}

export const Route = createFileRoute("/article/$slug")({
  loader: async ({ params }) => {
    const post = await fetchPostBySlug(params.slug);
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — The Islamic Lens` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:type", content: "article" },
          { property: "og:image", content: loaderData.post.image },
        ]
      : [{ title: "Article — The Islamic Lens" }],
    links: loaderData ? [{ rel: "canonical", href: `/article/${loaderData.post.slug}` }] : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <h1 className="font-display text-4xl">Article not found</h1>
      <Link to="/blog" className="mt-6 inline-block text-emerald hover:text-gold">← Back to research</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <h1 className="font-display text-3xl">Something went wrong loading this article.</h1>
    </div>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { post } = Route.useLoaderData();
  const { data: related = [] } = useQuery({
    queryKey: ["related-posts", post.categorySlug, post.slug],
    queryFn: () => fetchRelated(post.categorySlug, post.slug),
  });

  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Link to="/blog" className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            ← {post.category}
          </Link>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">{post.title}</h1>
          <p className="mt-6 text-lg text-ink-foreground/80 leading-relaxed">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-ink-foreground/70">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald to-gold grid place-items-center text-xs font-display text-emerald-foreground">
                {post.author.split(" ").map((s: string)=>s[0]).slice(0,2).join("")}
              </div>
              <div>
                <div className="font-semibold text-ink-foreground">{post.author}</div>
                {post.authorRole && <div className="text-xs">{post.authorRole}</div>}
              </div>
            </div>
            {post.date && <><span className="text-ink-foreground/30">|</span><span>{post.date}</span></>}
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min read</span>
          </div>
        </div>
        <div className="mx-auto max-w-5xl">
          <PostCover slug={post.slug} title={post.title} className="w-full aspect-[16/9] object-cover" />
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose-content space-y-6 text-foreground/85 leading-relaxed">
          {post.content ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h1 className="font-display text-4xl text-foreground mt-10">{children}</h1>,
                h2: ({ children }) => <h2 className="font-display text-3xl text-foreground mt-10">{children}</h2>,
                h3: ({ children }) => <h3 className="font-display text-2xl text-foreground mt-8">{children}</h3>,
                p: ({ children }) => <p className="leading-relaxed">{children}</p>,
                strong: ({ children }) => <strong className="text-foreground font-semibold">{children}</strong>,
                em: ({ children }) => <em className="italic">{children}</em>,
                ul: ({ children }) => <ul className="list-disc pl-6 space-y-2">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pl-6 space-y-2">{children}</ol>,
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-gold bg-secondary/50 p-6 not-italic">{children}</blockquote>
                ),
                a: ({ href, children }) => (
                  <a href={href} className="text-emerald underline hover:text-gold" target="_blank" rel="noopener noreferrer">{children}</a>
                ),
                hr: () => <hr className="my-8 border-border" />,
              }}
            >
              {post.content}
            </ReactMarkdown>
          ) : (
            <p className="text-muted-foreground italic">This article has no content yet.</p>
          )}

          {post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 pt-6 border-t border-border">
              {post.tags.map((t: string) => (
                <span key={t} className="rounded-sm bg-secondary px-3 py-1 text-xs font-medium text-foreground/70">#{t}</span>
              ))}
            </div>
          )}

          {/* Share */}
          <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Share</span>
            {[Twitter, Facebook, Linkedin, Link2].map((Icon, i) => (
              <button key={i} aria-label="Share" className="grid h-9 w-9 place-items-center rounded-full border border-border hover:border-gold hover:text-gold transition">
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </article>
      </section>

      {/* COMMENTS */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-lg border border-border bg-card p-8">
          <div className="flex items-center gap-2 text-gold">
            <MessageCircle className="h-4 w-4" />
            <p className="text-xs uppercase tracking-[0.3em] font-semibold">Discussion</p>
          </div>
          <h2 className="mt-3 font-display text-2xl">Comments are moderated</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We welcome thoughtful, evidence-based discussion. Please be respectful — comments are
            reviewed before publication.
          </p>
          <textarea
            rows={4}
            placeholder="Share your reflection…"
            className="mt-5 w-full rounded-sm border border-border bg-background p-4 text-sm focus:outline-none focus:border-gold"
          />
          <button className="mt-3 rounded-sm bg-emerald px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-foreground hover:brightness-110">
            Submit Comment
          </button>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            <p className="section-heading">Continue Reading</p>
            <h2 className="mt-3 font-display text-3xl">Related Research</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
