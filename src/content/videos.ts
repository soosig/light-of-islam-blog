/**
 * VIDEO LIBRARY
 * =============
 *
 * Videos come from two places:
 *
 * 1. The YouTube channel (automatic). Every time the site is built on
 *    GitHub, it reads the channel's public feed (the 15 most recent uploads)
 *    into src/content/youtube-feed.json. The site rebuilds itself once a day,
 *    so new uploads appear without any change here. Each video's topic is
 *    guessed from its title; set it yourself in `topicOverrides` below.
 *
 * 2. This list (manual). Use it for videos the feed doesn't include, such as
 *    older uploads. Once the channel feed or this list has any real video,
 *    the sample entries are hidden automatically.
 *
 * To add a video by hand, copy one
 * entry, fill it in, and put it anywhere in the list (the site sorts by date).
 * Nothing else in the site needs to change.
 *
 *   id           Short web address for the video page: /videos/<id>.
 *                Lowercase words joined by hyphens. Must be unique.
 *   title        Video title.
 *   youtube      The YouTube link (https://www.youtube.com/watch?v=..., a
 *                youtu.be/... link, a /shorts/ link) or just the 11-character
 *                video ID. Either works.
 *   thumbnail    Optional. Leave out to use YouTube's own thumbnail, or give
 *                an image URL to override it.
 *   description  One or two sentences shown on cards and the video page.
 *   category     A topic slug, e.g. "technology", "end-times", "aqidah".
 *                See src/content/topics.ts. New slugs get a topic page too.
 *   date         Publication date as YYYY-MM-DD.
 *   sample       Only for placeholder entries. Sample videos are labelled
 *                "Sample" on the site, show a placeholder instead of a
 *                player, and do not link to YouTube. Delete the sample
 *                entries (or remove `sample: true`) once real videos are in.
 *
 * Every entry below is SAMPLE DATA. None of them is a real video.
 */

export type Video = {
  id: string;
  title: string;
  youtube: string;
  thumbnail?: string;
  description: string;
  category: string;
  date: string;
  sample?: boolean;
};

/** Topic for a channel video, by YouTube ID, e.g. { "abcdefghijk": "end-times" }. */
export const topicOverrides: Record<string, string> = {};

/** YouTube IDs of channel videos that should not appear on the site. */
export const hiddenVideos: string[] = [];

export const videos: Video[] = [
  {
    id: "sample-video-1",
    title: "Sample video 1: replace with a real talk",
    youtube: "SAMPLE_ID_01",
    description:
      "Placeholder entry so the video library can be designed. Replace it with a real YouTube link.",
    category: "technology",
    date: "2026-06-10",
    sample: true,
  },
  {
    id: "sample-video-2",
    title: "Sample video 2: replace with a real talk",
    youtube: "SAMPLE_ID_02",
    description:
      "Placeholder entry so the video library can be designed. Replace it with a real YouTube link.",
    category: "end-times",
    date: "2026-05-28",
    sample: true,
  },
  {
    id: "sample-video-3",
    title: "Sample video 3: replace with a real talk",
    youtube: "SAMPLE_ID_03",
    description:
      "Placeholder entry so the video library can be designed. Replace it with a real YouTube link.",
    category: "aqidah",
    date: "2026-05-14",
    sample: true,
  },
  {
    id: "sample-video-4",
    title: "Sample video 4: replace with a real talk",
    youtube: "SAMPLE_ID_04",
    description:
      "Placeholder entry so the video library can be designed. Replace it with a real YouTube link.",
    category: "digital",
    date: "2026-04-30",
    sample: true,
  },
  {
    id: "sample-video-5",
    title: "Sample video 5: replace with a real talk",
    youtube: "SAMPLE_ID_05",
    description:
      "Placeholder entry so the video library can be designed. Replace it with a real YouTube link.",
    category: "ideologies",
    date: "2026-04-12",
    sample: true,
  },
  {
    id: "sample-video-6",
    title: "Sample video 6: replace with a real talk",
    youtube: "SAMPLE_ID_06",
    description:
      "Placeholder entry so the video library can be designed. Replace it with a real YouTube link.",
    category: "unseen",
    date: "2026-03-25",
    sample: true,
  },
];
