import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AUTHOR } from "@/content/site";
import { articleQuery, articlesQuery, isAuthorArticle } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { absoluteUrl, pageHead } from "@/lib/seo";
import { ArticleBody } from "@/components/site/ArticleBody";
import { ArticleCard } from "@/components/site/ArticleCard";
import { PostCover } from "@/components/site/PostCover";
import { SectionHeading } from "@/components/site/Section";
import { OrnamentDivider } from "@/components/site/Ornament";

export const Route = createFileRoute("/article/$slug")({
  loader: async ({ context, params }) => {
    const [article, list] = await Promise.all([
      context.queryClient.ensureQueryData(articleQuery(params.slug)),
      context.queryClient.ensureQueryData(articlesQuery),
    ]);
    if (!article) throw notFound();
    const pool = list.articles.filter((a) => a.slug !== article.slug);
    const sameTopic = pool.filter((a) => a.categorySlug === article.categorySlug);
    const related = [
      ...sameTopic,
      ...pool.filter((a) => a.categorySlug !== article.categorySlug),
    ].slice(0, 3);
    return { article, related };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return pageHead({
        title: "Article not found",
        path: `/article/${params.slug}`,
        noindex: true,
      });
    const a = loaderData.article;
    const url = absoluteUrl(`/article/${a.slug}`);
    return pageHead({
      title: a.title,
      description: a.excerpt,
      path: `/article/${a.slug}`,
      image: a.image,
      type: "article",
      publishedAt: a.publishedAt,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: a.title,
        description: a.excerpt,
        author: { "@type": "Person", name: a.author, url: absoluteUrl("/about") },
        ...(a.publishedAt ? { datePublished: a.publishedAt } : {}),
        articleSection: a.category,
        keywords: a.tags.join(", "),
        mainEntityOfPage: url,
      },
    });
  },
  notFoundComponent: () => (
    <div className="container-reading py-28 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-3 font-display text-4xl">This article could not be found</h1>
      <Link to="/writings" className="mt-6 inline-block text-primary hover:underline">
        Browse all writings
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container-reading py-28 text-center">
      <h1 className="font-display text-3xl">This article didn't load</h1>
      <p className="mt-3 text-muted-foreground">Please try again in a moment.</p>
      <Link to="/writings" className="mt-6 inline-block text-primary hover:underline">
        Browse all writings
      </Link>
    </div>
  ),
  component: ArticlePage,
});

function ShareLinks({ title, path }: { title: string; path: string }) {
  const url = absoluteUrl(path);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  const enc = encodeURIComponent;
  const links = [
    { label: "X", href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: "Email", href: `mailto:?subject=${enc(title)}&body=${enc(url)}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <span className="eyebrow !text-muted-foreground">Share</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/80 hover:text-primary hover:underline"
        >
          {l.label}
        </a>
      ))}
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied(true))}
        className="text-foreground/80 hover:text-primary hover:underline"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}

function ArticlePage() {
  const { article: a, related } = Route.useLoaderData();
  const date = formatDate(a.publishedAt);
  const byAuthor = isAuthorArticle(a);

  return (
    <>
      <article>
        <header className="container-reading pt-14 sm:pt-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link to="/writings" className="hover:text-foreground">
              Writings
            </Link>
            <span aria-hidden> / </span>
            <Link
              to="/topics/$slug"
              params={{ slug: a.categorySlug }}
              className="hover:text-foreground"
            >
              {a.category}
            </Link>
          </nav>
          <h1 className="mt-5 font-display text-[2.4rem] leading-[1.12] tracking-tight sm:text-5xl">
            {a.title}
          </h1>
          {a.excerpt && (
            <p className="mt-5 font-serif text-xl leading-relaxed text-muted-foreground">
              {a.excerpt}
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-border py-4 text-sm">
            {byAuthor ? (
              <Link to="/about" className="font-semibold hover:text-primary">
                {a.author}
              </Link>
            ) : (
              <span className="font-semibold">{a.author}</span>
            )}
            {date && (
              <>
                <span aria-hidden className="text-muted-foreground">
                  ·
                </span>
                <time dateTime={a.publishedAt ?? undefined} className="text-muted-foreground">
                  {date}
                </time>
              </>
            )}
            <span aria-hidden className="text-muted-foreground">
              ·
            </span>
            <span className="text-muted-foreground">{a.readTime} min read</span>
          </div>
        </header>

        <div className="mx-auto mt-10 max-w-4xl px-0 sm:px-8">
          <PostCover
            slug={a.slug}
            title={a.title}
            decorative
            className="aspect-[16/8] w-full sm:rounded-sm"
          />
        </div>

        <div className="container-reading mt-12">
          <ArticleBody content={a.content} blocks={a.body} />
          <OrnamentDivider className="mt-14" />

          {a.tags.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tags">
              {a.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 border-t border-border pt-6">
            <ShareLinks title={a.title} path={`/article/${a.slug}`} />
          </div>

          {byAuthor && (
            <aside className="mt-10 rounded-sm border border-gold/25 bg-secondary/60 bg-geometric p-6">
              <p className="eyebrow">About the author</p>
              <p className="mt-2 font-display text-xl">{AUTHOR.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{AUTHOR.role}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
                <Link to="/about" className="text-primary hover:underline">
                  About
                </Link>
                <Link to="/writings" className="text-primary hover:underline">
                  All writings
                </Link>
                <Link to="/videos" className="text-primary hover:underline">
                  Videos
                </Link>
              </div>
            </aside>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-page mt-20">
          <SectionHeading
            title="Continue reading"
            link={{ to: "/writings", label: "All writings" }}
          />
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ArticleCard key={r.slug} article={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
