import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SITE, AUTHOR } from "@/content/site";
import { hadithSpotlight, verseOfReflection } from "@/content/scripture";
import { OrnamentDivider, PatternBand, StarMark } from "@/components/site/Ornament";
import { topicInfo } from "@/content/topics";
import { articlesQuery, topicsFromArticles, type Article } from "@/lib/posts";
import { videos, videoTopics } from "@/lib/videos";
import { formatDate } from "@/lib/format";
import { pageHead, personJsonLd, websiteJsonLd } from "@/lib/seo";
import { ArticleCard, ArticleRow } from "@/components/site/ArticleCard";
import { PostCover } from "@/components/site/PostCover";
import { SectionHeading } from "@/components/site/Section";
import { VideoCard } from "@/components/site/VideoCard";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () => pageHead({ path: "/", jsonLd: [websiteJsonLd(), personJsonLd()] }),
  component: Home,
});

function Lead({ article }: { article: Article }) {
  return (
    <article className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        tabIndex={-1}
        aria-hidden
        className="block aspect-[16/10] overflow-hidden rounded-sm bg-secondary"
      >
        <PostCover slug={article.slug} title={article.title} decorative className="h-full w-full" />
      </Link>
      <div>
        <p className="text-xs text-muted-foreground">
          <Link
            to="/topics/$slug"
            params={{ slug: article.categorySlug }}
            className="font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
          >
            {article.category}
          </Link>
          {article.publishedAt && (
            <>
              {" "}
              · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </>
          )}
        </p>
        <h3 className="mt-3 font-display text-3xl leading-tight sm:text-[2.1rem]">
          <Link to="/article/$slug" params={{ slug: article.slug }} className="hover:text-primary">
            {article.title}
          </Link>
        </h3>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <Link
          to="/article/$slug"
          params={{ slug: article.slug }}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          Read the essay <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

function Home() {
  const { articles } = Route.useLoaderData();

  // The lead is the article marked "featured" in the database, else the newest.
  const lead = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a !== lead);
  const grid = rest.slice(0, 3);
  const more = rest.slice(3, 7);

  const latestVideos = videos.slice(0, 3);

  const counts = new Map<string, { name: string; writings: number; videos: number }>();
  for (const t of topicsFromArticles(articles))
    counts.set(t.slug, { name: t.name, writings: t.count, videos: 0 });
  for (const [slug, n] of videoTopics()) {
    const c = counts.get(slug);
    if (c) c.videos = n;
    else counts.set(slug, { name: topicInfo(slug).name, writings: 0, videos: n });
  }
  const topics = [...counts.entries()]
    .map(([slug, c]) => ({ slug, ...c, total: c.writings + c.videos }))
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
    .slice(0, 8);

  return (
    <>
      {/* Introduction */}
      <PatternBand>
        <div className="container-page py-20 text-center sm:py-28">
          <p
            className="font-arabic mx-auto max-w-3xl text-2xl leading-[2.1] text-gold-bright sm:text-3xl"
            lang="ar"
          >
            {verseOfReflection.arabic}
          </p>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-lg italic text-ink-foreground/85">
            “{verseOfReflection.translation}”
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold-bright/90">
            {verseOfReflection.reference}
          </p>

          <OrnamentDivider className="mt-12 !text-gold-bright" />

          <h1 className="mt-10 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {SITE.name}
          </h1>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-bright">
            {AUTHOR.role}
          </p>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-xl leading-relaxed text-ink-foreground/85 sm:text-[1.3rem]">
            {SITE.tagline}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-medium">
            <Link
              to="/writings"
              className="inline-flex items-center gap-2 rounded-sm bg-gold-bright px-6 py-3 text-ink hover:brightness-105"
            >
              Read the writings <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to="/videos"
              className="inline-flex items-center gap-2 rounded-sm border border-gold-bright/50 px-6 py-3 text-gold-bright hover:bg-gold-bright/10"
            >
              Watch the videos
            </Link>
          </div>
        </div>
      </PatternBand>

      {/* Featured writings */}
      {lead && (
        <section className="container-page mt-16">
          <SectionHeading
            title="Featured writing"
            link={{ to: "/writings", label: "All writings" }}
          />
          <div className="mt-8">
            <Lead article={lead} />
          </div>
          {grid.length > 0 && (
            <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          )}
          {more.length > 0 && (
            <div className="mt-12">
              {more.map((a) => (
                <ArticleRow key={a.slug} article={a} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Latest videos */}
      <section className="mt-20 bg-secondary/60 py-16">
        <div className="container-page">
          <SectionHeading title="Latest videos" link={{ to: "/videos", label: "Video library" }} />
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {latestVideos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="container-page mt-20">
        <SectionHeading title="Explore by topic" link={{ to: "/topics", label: "All topics" }} />
        <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {topics.map((t) => (
            <li key={t.slug} className="border-b border-border">
              <Link
                to="/topics/$slug"
                params={{ slug: t.slug }}
                className="group flex items-baseline justify-between gap-4 py-4"
              >
                <span className="flex items-center gap-2.5 font-display text-lg group-hover:text-primary">
                  <StarMark className="h-3 w-3 shrink-0 text-gold" />
                  {t.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {t.total}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Quran & Sunnah */}
      <section className="mt-20 border-y border-gold/25 bg-secondary/50 bg-geometric">
        <div className="container-page py-16">
          <div className="text-center">
            <p className="eyebrow">From the wellsprings</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">Returning to the source</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { label: "From the Quran", ...verseOfReflection },
              { label: "From the Sunnah", ...hadithSpotlight },
            ].map((q) => (
              <figure
                key={q.label}
                className="rounded-sm border border-gold/30 bg-background/95 p-8 text-center"
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">
                  {q.label}
                </p>
                <p className="font-arabic mt-5 text-[1.7rem] leading-[2.1]" lang="ar">
                  {q.arabic}
                </p>
                <blockquote className="mt-4 font-serif text-lg italic text-foreground/85">
                  “{q.translation}”
                </blockquote>
                <figcaption className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {q.reference}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="container-page mt-20">
        <div className="grid gap-6 border-y border-border py-12 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="eyebrow">About the author</p>
          <div>
            <p className="font-serif text-xl leading-relaxed text-foreground/85">
              {AUTHOR.name} writes on faith, technology, modern ideologies and the unseen, reading
              the questions of the present through the Quran and the Sunnah.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              More about {AUTHOR.name.split(" ")[0]} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
