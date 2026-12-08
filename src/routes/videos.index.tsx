import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { topicInfo } from "@/content/topics";
import { youtubeChannelUrl } from "@/content/site";
import { videos, videoTopics, isSample } from "@/lib/videos";
import { pageHead } from "@/lib/seo";
import { PageIntro } from "@/components/site/Section";
import { VideoCard } from "@/components/site/VideoCard";

export const Route = createFileRoute("/videos/")({
  head: () =>
    pageHead({
      title: "Videos",
      path: "/videos",
      description: "Talks and videos by Hamza Nasir, organised by topic.",
    }),
  component: VideosPage,
});

function VideosPage() {
  const [topic, setTopic] = useState<string | null>(null);
  const topics = useMemo(
    () =>
      [...videoTopics().entries()]
        .map(([slug, count]) => ({ slug, name: topicInfo(slug).name, count }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );
  const shown = topic ? videos.filter((v) => v.category === topic) : videos;
  const allSamples = videos.every(isSample);
  const channel = youtubeChannelUrl();

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-foreground/80 hover:border-foreground/50"
    }`;

  return (
    <>
      <PageIntro eyebrow="Videos" title="Video Library">
        Talks and lectures by Hamza Nasir, with a page for each video. Filter by topic below.
        {channel && (
          <>
            {" "}
            <a
              href={channel}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4"
            >
              Subscribe on YouTube
            </a>
            .
          </>
        )}
      </PageIntro>

      <div className="container-page">
        {allSamples && (
          <p className="mb-8 max-w-2xl rounded-sm border border-dashed border-gold/70 bg-secondary/50 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
            <span className="mr-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
              Sample content
            </span>
            The videos below are placeholders that show how the library will look. They are not real
            videos and will be replaced with Hamza Nasir's YouTube uploads.
            {channel && (
              <>
                {" "}
                Until then, his videos are on{" "}
                <a
                  href={channel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  his YouTube channel
                </a>
                .
              </>
            )}
          </p>
        )}

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          <button
            type="button"
            onClick={() => setTopic(null)}
            aria-pressed={!topic}
            className={chip(!topic)}
          >
            All <span className="opacity-60">({videos.length})</span>
          </button>
          {topics.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => setTopic(topic === t.slug ? null : t.slug)}
              aria-pressed={topic === t.slug}
              className={chip(topic === t.slug)}
            >
              {t.name} <span className="opacity-60">({t.count})</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </div>
    </>
  );
}
