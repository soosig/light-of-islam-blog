import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { topicInfo } from "@/content/topics";
import { StarMark } from "@/components/site/Ornament";
import { youtubeChannelUrl } from "@/content/site";
import { embedUrl, findVideo, isSample, thumbnailUrl, videos, watchUrl } from "@/lib/videos";
import { formatDate } from "@/lib/format";
import { absoluteUrl, pageHead } from "@/lib/seo";
import { SectionHeading } from "@/components/site/Section";
import { SampleBadge, VideoCard } from "@/components/site/VideoCard";

export const Route = createFileRoute("/videos/$id")({
  loader: ({ params }) => {
    const video = findVideo(params.id);
    if (!video) throw notFound();
    const others = videos.filter((v) => v.id !== video.id);
    const related = [
      ...others.filter((v) => v.category === video.category),
      ...others.filter((v) => v.category !== video.category),
    ].slice(0, 3);
    return { video, related };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return pageHead({ title: "Video not found", path: `/videos/${params.id}`, noindex: true });
    const v = loaderData.video;
    const sample = isSample(v);
    const thumb = thumbnailUrl(v);
    return pageHead({
      title: v.title,
      description: v.description,
      path: `/videos/${v.id}`,
      image: thumb,
      type: "video.other",
      // Placeholder entries should not end up in search results.
      noindex: sample,
      jsonLd: sample
        ? undefined
        : {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: v.title,
            description: v.description,
            uploadDate: v.date,
            ...(thumb ? { thumbnailUrl: thumb } : {}),
            ...(embedUrl(v) ? { embedUrl: embedUrl(v) } : {}),
            url: absoluteUrl(`/videos/${v.id}`),
          },
    });
  },
  notFoundComponent: () => (
    <div className="container-reading py-28 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-3 font-display text-4xl">This video could not be found</h1>
      <Link to="/videos" className="mt-6 inline-block text-primary hover:underline">
        Back to the video library
      </Link>
    </div>
  ),
  component: VideoPage,
});

function VideoPage() {
  const { video: v, related } = Route.useLoaderData();
  const topic = topicInfo(v.category);
  const embed = embedUrl(v);
  const watch = watchUrl(v);
  const sample = isSample(v);
  const channel = youtubeChannelUrl();

  return (
    <>
      <div className="container-page pt-10 sm:pt-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/videos" className="hover:text-foreground">
            Videos
          </Link>
          <span aria-hidden> / </span>
          <Link to="/topics/$slug" params={{ slug: topic.slug }} className="hover:text-foreground">
            {topic.name}
          </Link>
        </nav>

        <div className="mt-6 aspect-video w-full overflow-hidden rounded-sm bg-secondary">
          {embed ? (
            <iframe
              src={embed}
              title={v.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-gold/30 bg-geometric px-6 text-center text-muted-foreground">
              <StarMark className="h-7 w-7 text-gold" />
              <span className="font-display text-2xl sm:text-3xl">Sample video</span>
              <span className="max-w-md text-sm">
                This is placeholder content. The player will appear here once a real YouTube link is
                added.
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="container-reading mt-10">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          {sample && <SampleBadge />}
          <Link
            to="/topics/$slug"
            params={{ slug: topic.slug }}
            className="font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
          >
            {topic.name}
          </Link>
          <span aria-hidden>·</span>
          <time dateTime={v.date}>{formatDate(v.date)}</time>
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{v.title}</h1>
        <p className="mt-4 font-serif text-lg leading-relaxed text-foreground/85">
          {v.description}
        </p>

        {watch ? (
          <a
            href={watch}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Watch on YouTube <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        ) : channel ? (
          <a
            href={channel}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-sm border border-foreground/25 px-5 py-3 text-sm font-medium hover:bg-secondary"
          >
            Visit the YouTube channel <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        ) : (
          <span className="mt-7 inline-flex cursor-not-allowed items-center gap-2 rounded-sm border border-dashed border-border px-5 py-3 text-sm text-muted-foreground">
            Watch on YouTube (available once a real link is added)
          </span>
        )}
      </div>

      {related.length > 0 && (
        <section className="container-page mt-20">
          <SectionHeading title="More videos" link={{ to: "/videos", label: "Video library" }} />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <VideoCard key={r.id} video={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
