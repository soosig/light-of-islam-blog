import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { formatDate } from "@/lib/format";
import { isSample, thumbnailUrl, type Video } from "@/lib/videos";
import { topicInfo } from "@/content/topics";
import { StarMark } from "@/components/site/Ornament";

export function SampleBadge() {
  return (
    <span className="rounded-sm border border-dashed border-gold px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
      Sample
    </span>
  );
}

/** Thumbnail, or a quiet placeholder panel when there is no real video yet. */
export function VideoThumb({ video, large = false }: { video: Video; large?: boolean }) {
  const src = thumbnailUrl(video);
  return (
    <div className="relative aspect-video overflow-hidden rounded-sm bg-secondary">
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-gold/30 bg-geometric text-muted-foreground">
          <StarMark className={large ? "h-6 w-6 text-gold" : "h-4 w-4 text-gold"} />
          <span className={`font-display ${large ? "text-2xl" : "text-base"}`}>Sample video</span>
          <span className="text-[0.7rem] uppercase tracking-[0.16em]">Placeholder thumbnail</span>
        </div>
      )}
      {src && (
        <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-full bg-background/90 text-foreground">
          <Play className="h-4 w-4 translate-x-px" aria-hidden />
        </span>
      )}
    </div>
  );
}

export function VideoCard({ video }: { video: Video }) {
  const topic = topicInfo(video.category);
  return (
    <article className="group flex flex-col">
      <Link to="/videos/$id" params={{ id: video.id }} tabIndex={-1} aria-hidden className="block">
        <VideoThumb video={video} />
      </Link>
      <div className="mt-4">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          {isSample(video) && <SampleBadge />}
          <Link
            to="/topics/$slug"
            params={{ slug: topic.slug }}
            className="font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
          >
            {topic.name}
          </Link>
          <span aria-hidden>·</span>
          <time dateTime={video.date}>{formatDate(video.date)}</time>
        </p>
        <h3 className="mt-2 font-display text-lg leading-snug">
          <Link to="/videos/$id" params={{ id: video.id }} className="hover:text-primary">
            {video.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {video.description}
        </p>
      </div>
    </article>
  );
}
