import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { Article } from "@/lib/posts";
import { ArticleRow } from "@/components/site/ArticleCard";
import { SectionHeading } from "@/components/site/Section";

export type GuideItem = { title: string; desc: string };

/**
 * Shared layout for the study-guide pages (End Times, Dajjal, Unseen,
 * Digital Awareness): an introduction, an anchoring text, the lines of study,
 * and the author's writings on the topic.
 */
export function StudyGuide({
  title,
  intro,
  scripture,
  itemsTitle,
  items,
  numbered = false,
  extra,
  topicSlug,
  match,
  articles,
}: {
  title: string;
  intro: ReactNode;
  scripture?: { arabic: string; translation: string; source: string };
  itemsTitle: string;
  items: GuideItem[];
  numbered?: boolean;
  extra?: ReactNode;
  topicSlug: string;
  /** Extra rule for which writings belong here (besides the topic). */
  match?: (a: Article) => boolean;
  /** All of the author's articles (from the route loader). */
  articles: Article[];
}) {
  const related = articles.filter((a) => a.categorySlug === topicSlug || (match?.(a) ?? false));

  return (
    <>
      <header className="container-page pt-14 pb-10 sm:pt-20">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/topics" className="hover:text-foreground">
            Topics
          </Link>
          <span aria-hidden> / </span>
          <span>Study guide</span>
        </nav>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
        <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</div>
      </header>

      {scripture && (
        <section className="container-page">
          <figure className="max-w-3xl border-y border-border py-8">
            <p className="font-arabic text-right text-[1.75rem] leading-[2.1]">
              {scripture.arabic}
            </p>
            <blockquote className="mt-4 font-serif text-xl italic">
              “{scripture.translation}”
            </blockquote>
            <figcaption className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {scripture.source}
            </figcaption>
          </figure>
        </section>
      )}

      <section className="container-page mt-14">
        <SectionHeading title={itemsTitle} />
        <ol className="grid gap-x-10 md:grid-cols-2">
          {items.map((t, i) => (
            <li key={t.title} className="flex gap-5 border-b border-border py-6">
              {numbered && (
                <span className="font-display text-xl text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <div>
                <h3 className="font-display text-lg">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {extra}

      <section className="container-page mt-16">
        <SectionHeading
          title="Writings on this topic"
          link={{ to: `/topics/${topicSlug}`, label: "Topic page" }}
        />
        {related.length > 0 ? (
          <div>
            {related.map((a) => (
              <ArticleRow key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <p className="py-8 text-muted-foreground">No writings on this topic yet.</p>
        )}
      </section>
    </>
  );
}
