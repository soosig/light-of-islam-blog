import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AUTHOR, activeSocialLinks } from "@/content/site";
import { topicInfo } from "@/content/topics";
import { articlesQuery, topicsFromArticles } from "@/lib/posts";
import { videos } from "@/lib/videos";
import { pageHead, personJsonLd } from "@/lib/seo";
import { Placeholder, SectionHeading } from "@/components/site/Section";
import { SocialIcon } from "@/components/site/SocialIcon";

export const Route = createFileRoute("/about")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "About",
      path: "/about",
      type: "profile",
      description: `About ${AUTHOR.name}: background, areas of focus and links to his writings and videos.`,
      jsonLd: personJsonLd(),
    }),
  component: AboutPage,
});

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </>
  );
}

function Block({ title, text, missing }: { title: string; text: string | null; missing: string }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="prose-article !text-[1.1rem]">
        {text ? <Paragraphs text={text} /> : <Placeholder>{missing}</Placeholder>}
      </div>
    </section>
  );
}

function AboutPage() {
  const { articles } = Route.useLoaderData();
  const focus = topicsFromArticles(articles).sort((a, b) => b.count - a.count);
  const recent = articles.slice(0, 5);
  const social = activeSocialLinks();
  const portrait = AUTHOR.portrait ? `${import.meta.env.BASE_URL}${AUTHOR.portrait}` : null;

  return (
    <>
      <div className="mb-4 border-b border-gold/25 bg-secondary/40 bg-geometric">
        <header className="container-page grid gap-10 pt-14 pb-12 sm:pt-20 md:grid-cols-[1fr_16rem] md:items-end">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">{AUTHOR.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{AUTHOR.role}</p>
          </div>
          {portrait ? (
            <img
              src={portrait}
              alt={`Portrait of ${AUTHOR.name}`}
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
          ) : (
            <div className="hidden aspect-[4/5] w-full place-items-center rounded-sm border border-dashed border-gold/50 bg-background/80 p-4 text-center text-xs uppercase tracking-[0.14em] text-muted-foreground md:grid">
              Portrait to be added
            </div>
          )}
        </header>
      </div>

      <div className="container-page">
        <Block
          title="Introduction"
          text={AUTHOR.introduction}
          missing="A short introduction to Hamza Nasir, in his own words: who he is and what this site is for."
        />
        <Block
          title="Background"
          text={AUTHOR.background}
          missing="Education, training and the path that led to this work."
        />

        <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[12rem_1fr] md:gap-10">
          <h2 className="font-display text-xl">Areas of focus</h2>
          <div>
            <p className="text-[1.05rem] leading-relaxed text-foreground/85">
              The subjects his published writing covers so far:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {focus.map((t) => (
                <li key={t.slug}>
                  <Link
                    to="/topics/$slug"
                    params={{ slug: t.slug }}
                    className="inline-block rounded-full border border-border px-3.5 py-1.5 text-sm hover:border-foreground/50"
                  >
                    {topicInfo(t.slug, t.name).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Block
          title="Perspective"
          text={AUTHOR.perspective}
          missing="The intellectual interests and outlook that shape the writing: the questions he cares about and how he approaches them."
        />

        <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[12rem_1fr] md:gap-10">
          <h2 className="font-display text-xl">Elsewhere</h2>
          <div>
            {social.length > 0 || AUTHOR.email ? (
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline"
                    >
                      <SocialIcon label={s.label} /> {s.label}
                    </a>
                  </li>
                ))}
                {AUTHOR.email && (
                  <li>
                    <a href={`mailto:${AUTHOR.email}`} className="text-primary hover:underline">
                      {AUTHOR.email}
                    </a>
                  </li>
                )}
              </ul>
            ) : (
              <Placeholder>Links to YouTube and other public profiles.</Placeholder>
            )}
          </div>
        </section>
      </div>

      <section className="container-page mt-12">
        <SectionHeading
          title="Recent writings"
          link={{ to: "/writings", label: `All ${articles.length} writings` }}
        />
        <ul>
          {recent.map((a) => (
            <li key={a.slug} className="border-b border-border">
              <Link
                to="/article/$slug"
                params={{ slug: a.slug }}
                className="group flex items-baseline justify-between gap-6 py-4"
              >
                <span className="font-display text-lg group-hover:text-primary">{a.title}</span>
                <span className="hidden shrink-0 text-xs uppercase tracking-[0.12em] text-muted-foreground sm:block">
                  {a.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
          <Link
            to="/writings"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-primary-foreground hover:opacity-90"
          >
            Read the writings <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 rounded-sm border border-foreground/25 px-5 py-3 hover:bg-secondary"
          >
            Watch the videos{videos.length ? ` (${videos.length})` : ""}
          </Link>
        </div>
      </section>
    </>
  );
}
