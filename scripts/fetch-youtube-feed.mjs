// Adds the channel's newest uploads to src/content/youtube-feed.json, the
// full list of videos that the video library reads.
//
// YouTube's public RSS feed only lists the 15 most recent videos, so the file
// in the repository holds the whole back catalogue and this script merges
// the feed into it: new videos are added, titles and descriptions of the
// recent ones are refreshed, and nothing older is ever dropped. The Pages
// workflow runs it before each build and commits the file when it changes.
// If YouTube can't be reached, the saved list is used as it is.
//
//   node scripts/fetch-youtube-feed.mjs
import { readFile, writeFile } from "node:fs/promises";

const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID || "UCvZKxRotmPKZYYkwmu7R6zA"; // @hamzanasir3068
const OUT = new URL("../src/content/youtube-feed.json", import.meta.url);

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, "&")
    .trim();

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]) : "";
};

try {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]);
  const videos = entries
    .map((e) => ({
      youtubeId: pick(e, "yt:videoId"),
      title: pick(e, "title"),
      published: pick(e, "published"),
      description: pick(e, "media:description"),
    }))
    .filter((v) => v.youtubeId && v.title);
  let saved = [];
  try {
    saved = JSON.parse(await readFile(OUT, "utf8"));
  } catch {
    // No saved list yet.
  }
  const byId = new Map(saved.map((v) => [v.youtubeId, v]));
  const added = videos.filter((v) => !byId.has(v.youtubeId));
  for (const v of videos) byId.set(v.youtubeId, v);
  const all = [...byId.values()].sort(
    (a, b) => new Date(b.published).getTime() - new Date(a.published).getTime(),
  );
  await writeFile(OUT, JSON.stringify(all, null, 2) + "\n");
  console.log(
    `[youtube] Feed had ${videos.length} videos, ${added.length} new; ${all.length} saved in total.`,
  );
  for (const v of added)
    console.log(`[youtube]   new: ${v.published.slice(0, 10)}  ${v.youtubeId}  ${v.title}`);
} catch (error) {
  console.warn("[youtube] Could not read the channel feed; keeping the saved list.", error);
}
