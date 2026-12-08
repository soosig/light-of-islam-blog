import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { STUDY_GUIDES, topicInfo } from "@/content/topics";
import { articlesQuery, topicsFromArticles } from "@/lib/posts";
import { videoTopics } from "@/lib/videos";
import { pageHead } from "@/lib/seo";
import { PageIntro, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/topics/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "Topics",
      path: "/topics",
      description:
        "Every subject Hamza Nasir writes and speaks on, with the writings and videos for each.",
    }),
  component: TopicsPage,
});

function TopicsPage() {
  const { articles } = Route.useLoaderData();

  const rows = new Map<string, { writings: number; videos: number; name: string }>();
  for (const t of topicsFromArticles(articles))
    rows.set(t.slug, { name: topicInfo(t.slug, t.name).name, writings: t.count, videos: 0 });
  for (const [slug, n] of videoTopics()) {
    const r = rows.get(slug);
    if (r) r.videos = n;
    else rows.set(slug, { name: topicInfo(slug).name, writings: 0, videos: n });
  }
  const topics = [...rows.entries()]
    .map(([slug, r]) => ({ ...topicInfo(slug, r.name), ...r }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

  return (
    <>
      <PageIntro eyebrow="Topics" title="Browse by subject">
        The subjects Hamza Nasir returns to. Each topic gathers the writings and videos on it in one
        place.
      </PageIntro>

      <section className="container-page">
        <ul className="grid gap-x-12 md:grid-cols-2">
          {topics.map((t) => (
            <li key={t.slug} className="border-t border-border">
              <Link to="/topics/$slug" params={{ slug: t.slug }} className="group block py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl group-hover:text-primary">{t.name}</h2>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </div>
                {t.description && (
                  <p className="mt-1.5 text-[0.95rem] text-muted-foreground">{t.description}</p>
                )}
                <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {[
                    t.writings && plural(t.writings, "writing"),
                    t.videos && plural(t.videos, "video"),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20">
        <SectionHeading eyebrow="Go deeper" title="Study guides" />
        <ul className="mt-2 grid gap-x-12 md:grid-cols-2">
          {STUDY_GUIDES.map((g) => (
            <li key={g.to} className="border-b border-border">
              <Link to={g.to} className="group block py-6">
                <h3 className="font-display text-xl group-hover:text-primary">{g.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-muted-foreground">{g.description}</p>
              </Link>
            </li>
          ))}
          <li className="border-b border-border">
            <Link to="/resources" className="group block py-6">
              <h3 className="font-display text-xl group-hover:text-primary">Recommended Reading</h3>
              <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
                Classical works and trusted references for further study.
              </p>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
