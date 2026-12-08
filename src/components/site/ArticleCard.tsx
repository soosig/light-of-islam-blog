import { Link } from "@tanstack/react-router";
import type { Article } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { PostCover } from "@/components/site/PostCover";

function Meta({ article, showTopic = true }: { article: Article; showTopic?: boolean }) {
  const date = formatDate(article.publishedAt);
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
      {showTopic && (
        <>
          <Link
            to="/topics/$slug"
            params={{ slug: article.categorySlug }}
            className="font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
          >
            {article.category}
          </Link>
          <span aria-hidden>·</span>
        </>
      )}
      {date && (
        <>
          <time dateTime={article.publishedAt ?? undefined}>{date}</time>
          <span aria-hidden>·</span>
        </>
      )}
      <span>{article.readTime} min read</span>
    </p>
  );
}

/** Text-first row for archive listings. */
export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group grid gap-5 border-t border-border py-7 sm:grid-cols-[1fr_11rem] sm:gap-8">
      <div className="min-w-0">
        <Meta article={article} />
        <h3 className="mt-2 font-display text-[1.45rem] leading-snug">
          <Link to="/article/$slug" params={{ slug: article.slug }} className="hover:text-primary">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
      </div>
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        tabIndex={-1}
        aria-hidden
        className="hidden sm:block aspect-[4/3] overflow-hidden rounded-sm bg-secondary"
      >
        <PostCover slug={article.slug} title={article.title} decorative className="h-full w-full" />
      </Link>
    </article>
  );
}

/** Card with a cover, for grids. */
export function ArticleCard({
  article,
  showTopic = true,
}: {
  article: Article;
  showTopic?: boolean;
}) {
  return (
    <article className="group flex flex-col">
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        tabIndex={-1}
        aria-hidden
        className="block aspect-[16/10] overflow-hidden rounded-sm bg-secondary"
      >
        <PostCover slug={article.slug} title={article.title} decorative className="h-full w-full" />
      </Link>
      <div className="mt-4">
        <Meta article={article} showTopic={showTopic} />
        <h3 className="mt-2 font-display text-xl leading-snug">
          <Link to="/article/$slug" params={{ slug: article.slug }} className="hover:text-primary">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
      </div>
    </article>
  );
}
