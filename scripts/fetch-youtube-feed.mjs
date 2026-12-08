// Downloads the YouTube channel's public RSS feed and saves the videos to
// src/content/youtube-feed.json, which the video library reads.
//
// Run by the GitHub Pages workflow before each build. If YouTube can't be
// reached, the existing file is left as it is and the build carries on.
//
//   node scripts/fetch-youtube-feed.mjs
import { writeFile } from "node:fs/promises";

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
  await writeFile(OUT, JSON.stringify(videos, null, 2) + "\n");
  console.log(`[youtube] Saved ${videos.length} videos from the channel feed.`);
  for (const v of videos)
    console.log(`[youtube]   ${v.published.slice(0, 10)}  ${v.youtubeId}  ${v.title}`);
} catch (error) {
  console.warn("[youtube] Could not read the channel feed; keeping the saved list.", error);
}
