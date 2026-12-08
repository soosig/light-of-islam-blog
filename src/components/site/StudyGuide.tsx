import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { Article } from "@/lib/posts";
import { ArticleRow } from "@/components/site/ArticleCard";
import { SectionHeading } from "@/components/site/Section";
import { PatternBand, StarMark } from "@/components/site/Ornament";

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
  image,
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
  /** Background image for the page header (one of src/assets). */
  image: string;
}) {
  const related = articles.filter((a) => a.categorySlug === topicSlug || (match?.(a) ?? false));

  return (
    <>
      <PatternBand image={image} imageOpacity="opacity-45">
        <div className="container-page py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-foreground/75">
            <Link to="/topics" className="hover:text-gold-bright">
              Topics
            </Link>
            <span aria-hidden> / </span>
            <span>Study guide</span>
          </nav>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] sm:text-6xl">
            {title}
          </h1>
          <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">
            {intro}
          </div>
          {scripture && (
            <figure className="mt-10 max-w-2xl border-t border-gold-bright/30 pt-8">
              <p className="font-arabic text-[1.75rem] leading-[2.1] text-gold-bright" lang="ar">
                {scripture.arabic}
              </p>
              <blockquote className="mt-3 font-serif text-lg italic text-ink-foreground/90">
                “{scripture.translation}”
              </blockquote>
              <figcaption className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-gold-bright/90">
                {scripture.source}
              </figcaption>
            </figure>
          )}
        </div>
      </PatternBand>

      <section className="container-page mt-16">
        <SectionHeading title={itemsTitle} />
        <ol className="grid gap-x-10 md:grid-cols-2">
          {items.map((t, i) => (
            <li key={t.title} className="flex gap-5 border-b border-border py-6">
              {!numbered && <StarMark className="mt-1.5 h-3.5 w-3.5 shrink-0 text-gold" />}
              {numbered && (
                <span className="font-display text-xl text-gold tabular-nums">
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
