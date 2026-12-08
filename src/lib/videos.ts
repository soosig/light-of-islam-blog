import { videos as allVideos, type Video } from "@/content/videos";

export type { Video };

const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

/** Accepts a full YouTube URL (watch, youtu.be, shorts, embed, live) or a bare ID. */
export function youtubeId(input: string): string | null {
  const value = input.trim();
  if (ID_PATTERN.test(value)) return value;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return ID_PATTERN.test(id) ? id : null;
    }
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && ID_PATTERN.test(v)) return v;
      const match = url.pathname.match(/\/(?:shorts|embed|live|v)\/([A-Za-z0-9_-]{11})/);
      if (match) return match[1];
    }
  } catch {
    // Not a URL.
  }
  return null;
}

export function isSample(v: Video) {
  return !!v.sample || youtubeId(v.youtube) === null;
}

export function watchUrl(v: Video): string | null {
  const id = youtubeId(v.youtube);
  return id && !v.sample ? `https://www.youtube.com/watch?v=${id}` : null;
}

export function embedUrl(v: Video): string | null {
  const id = youtubeId(v.youtube);
  return id && !v.sample ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
}

/** A custom thumbnail, else YouTube's, else null (a placeholder is drawn). */
export function thumbnailUrl(v: Video): string | null {
  if (v.thumbnail) return v.thumbnail;
  const id = youtubeId(v.youtube);
  return id && !v.sample ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

/** All videos, newest first. */
export const videos: Video[] = [...allVideos].sort((a, b) => b.date.localeCompare(a.date));

export function findVideo(id: string) {
  return videos.find((v) => v.id === id) ?? null;
}

export function videoTopics() {
  const map = new Map<string, number>();
  for (const v of videos) map.set(v.category, (map.get(v.category) ?? 0) + 1);
  return map;
}
