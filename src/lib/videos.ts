import { hiddenVideos, topicOverrides, videos as manualVideos, type Video } from "@/content/videos";
import feed from "@/content/youtube-feed.json";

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

/** Fallback topic for channel videos whose title matches none of the rules. */
export const DEFAULT_VIDEO_TOPIC = "talks";

const TOPIC_RULES: [RegExp, string][] = [
  [
    /dajjal|end ?times?|last days|prophec|signs of the hour|the hour|gog|magog|ya'?juj|mahdi/i,
    "end-times",
  ],
  [/jinn|sihr|magic|evil eye|ruqy|unseen|possession/i, "unseen"],
  [/shaytan|shaitan|satan|iblis|iblees|devil|demon/i, "shaytan"],
  [/social media|phone|screen|digital|addict|porn|gaming|video game|tiktok|instagram/i, "digital"],
  [/\bai\b|artificial intelligence|technolog|transhuman|augmented|metaverse|robot/i, "technology"],
  [/hollywood|media|movie|film|music|entertainment/i, "media"],
  [
    /feminis|liberal|secular|ideolog|materialis|education|capitalis|atheis|modernity/i,
    "ideologies",
  ],
  [/nafs|heart|anxiety|depress|psycholog|tazkiyah/i, "psychology"],
  [/allah|tawh?eed|aqeedah|aqidah|belief|iman|quran|prophet|islam/i, "aqidah"],
];

function guessTopic(title: string) {
  return TOPIC_RULES.find(([re]) => re.test(title))?.[1] ?? DEFAULT_VIDEO_TOPIC;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "");

/**
 * First real paragraph of a YouTube description, trimmed for cards. Skips
 * short label lines such as "📝 Description".
 */
function shortDescription(text: string) {
  const paras = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const first = paras.find((p) => p.length >= 40) ?? paras[0] ?? "";
  const line = first.replace(/\s+/g, " ");
  return line.length > 220 ? `${line.slice(0, 217).replace(/\s+\S*$/, "")}…` : line;
}

type FeedEntry = { youtubeId: string; title: string; published: string; description: string };

const hidden = new Set(hiddenVideos);

const fromChannel: Video[] = (feed as FeedEntry[])
  .filter((f) => !hidden.has(f.youtubeId))
  .map((f) => ({
    id: slugify(f.title) || f.youtubeId.toLowerCase(),
    title: f.title,
    youtube: f.youtubeId,
    description: shortDescription(f.description),
    category: topicOverrides[f.youtubeId] ?? guessTopic(f.title),
    date: f.published.slice(0, 10),
  }));

function buildList(): Video[] {
  const channelIds = new Set(fromChannel.map((v) => v.youtube));
  const manualReal = manualVideos.filter(
    (v) => !v.sample && !channelIds.has(youtubeId(v.youtube) ?? ""),
  );
  const real = [...fromChannel, ...manualReal];
  const list = real.length ? real : manualVideos;
  // Keep page addresses unique.
  const seen = new Set<string>();
  return list
    .map((v) => {
      let id = v.id;
      if (seen.has(id)) id = `${id}-${(youtubeId(v.youtube) ?? "").toLowerCase()}`;
      seen.add(id);
      return id === v.id ? v : { ...v, id };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** All videos, newest first. */
export const videos: Video[] = buildList();

export function findVideo(id: string) {
  return videos.find((v) => v.id === id) ?? null;
}

export function videoTopics() {
  const map = new Map<string, number>();
  for (const v of videos) map.set(v.category, (map.get(v.category) ?? 0) + 1);
  return map;
}
