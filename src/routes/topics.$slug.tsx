import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { topicInfo } from "@/content/topics";
import { articlesQuery } from "@/lib/posts";
import { videos } from "@/lib/videos";
import { pageHead } from "@/lib/seo";
import { ArticleRow } from "@/components/site/ArticleCard";
import { SectionHeading } from "@/components/site/Section";
import { VideoCard } from "@/components/site/VideoCard";

export const Route = createFileRoute("/topics/$slug")({
  loader: async ({ context, params }) => {
    const { articles } = await context.queryClient.ensureQueryData(articlesQuery);
    const writings = articles.filter((a) => a.categorySlug === params.slug);
    const vids = videos.filter((v) => v.category === params.slug);
    const known = topicInfo(params.slug, writings[0]?.category);
    if (!writings.length && !vids.length && !known.description) throw notFound();
    return { topic: known, writings, videos: vids };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead({
          title: loaderData.topic.name,
          path: `/topics/${params.slug}`,
          description:
            loaderData.topic.description ||
            `Writings and videos by Hamza Nasir on ${loaderData.topic.name.toLowerCase()}.`,
        })
      : pageHead({ title: "Topic not found", path: `/topics/${params.slug}`, noindex: true }),
  notFoundComponent: () => (
    <div className="container-reading py-28 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-3 font-display text-4xl">This topic could not be found</h1>
      <Link to="/topics" className="mt-6 inline-block text-primary hover:underline">
        See all topics
      </Link>
    </div>
  ),
  component: TopicPage,
});

function TopicPage() {
  const { topic, writings, videos: vids } = Route.useLoaderData();
  return (
    <>
      <header className="mb-12 border-b border-gold/25 bg-secondary/40 bg-geometric">
        <div className="container-page pt-14 pb-12 sm:pt-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link to="/topics" className="hover:text-foreground">
              Topics
            </Link>
          </nav>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] sm:text-5xl">{topic.name}</h1>
          {topic.description && (
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{topic.description}</p>
          )}
          {topic.guide && (
            <Link
              to={topic.guide.to}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              {topic.guide.label} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
      </header>

      <section className="container-page">
        <SectionHeading title={`Writings (${writings.length})`} />
        {writings.length ? (
          <div>
            {writings.map((a) => (
              <ArticleRow key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <p className="py-8 text-muted-foreground">No writings on this topic yet.</p>
        )}
      </section>

      {vids.length > 0 && (
        <section className="container-page mt-16">
          <SectionHeading title={`Videos (${vids.length})`} />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {vids.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
