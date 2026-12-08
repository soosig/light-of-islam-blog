/**
 * Topics shared by writings and videos.
 *
 * A writing's topic comes from its `category_slug` in the database; a
 * video's from its `category` field in src/content/videos.ts. Any slug that
 * appears in either place gets a topic page automatically. Entries here only
 * add a nicer name, a description and an optional study guide link.
 */

export type TopicInfo = {
  slug: string;
  name: string;
  description: string;
  /** Path of a longer study-guide page for this topic, if there is one. */
  guide?: { to: "/end-times" | "/dajjal" | "/unseen" | "/digital-addiction"; label: string };
};

export const TOPICS: TopicInfo[] = [
  {
    slug: "aqidah",
    name: "Aqidah & Belief",
    description: "Foundations of Islamic creed and theology.",
  },
  {
    slug: "shaytan",
    name: "Shaytan & His Deceptions",
    description: "How the enemy works, and the protection revelation gives.",
  },
  {
    slug: "end-times",
    name: "Dajjal & End Times",
    description: "The signs of the Hour and the great trial to come.",
    guide: { to: "/end-times", label: "End Times study guide" },
  },
  {
    slug: "unseen",
    name: "Jinn, Sihr & The Unseen",
    description: "The world beyond our perception, through revelation.",
    guide: { to: "/unseen", label: "The Unseen World study guide" },
  },
  {
    slug: "technology",
    name: "Technology & Society",
    description: "An Islamic lens on the systems shaping our lives.",
  },
  {
    slug: "digital",
    name: "Social Media & Digital Addiction",
    description: "The cost of the scroll on heart and soul.",
    guide: { to: "/digital-addiction", label: "Digital awareness study guide" },
  },
  {
    slug: "media",
    name: "Media & Entertainment",
    description: "Reading the narratives we consume every day.",
  },
  {
    slug: "psychology",
    name: "Islamic Psychology",
    description: "Tazkiyah and the science of the self (nafs).",
  },
  {
    slug: "ideologies",
    name: "Modern Ideologies",
    description: "Worldviews that compete for the Muslim mind.",
  },
  {
    slug: "reflections",
    name: "Reflections & Diaries",
    description: "Personal essays and diaries from the classroom and beyond.",
  },
  {
    slug: "talks",
    name: "Talks & Lectures",
    description: "Episodes and talks from the YouTube channel.",
  },
  {
    slug: "warfare",
    name: "Spiritual Warfare",
    description: "The unseen battle for the believing heart.",
  },
];

/** Extra study guides that are not tied to a single topic slug. */
export const STUDY_GUIDES = [
  {
    to: "/end-times",
    title: "End Times",
    description: "The minor and major signs of the Hour, as the texts describe them.",
  },
  {
    to: "/dajjal",
    title: "The Dajjal",
    description: "The prophetic descriptions of the great deceiver and the believer's protection.",
  },
  {
    to: "/unseen",
    title: "The Unseen World",
    description: "Jinn, sihr and the evil eye, without superstition and without dismissal.",
  },
  {
    to: "/digital-addiction",
    title: "Digital Awareness",
    description: "Reclaiming attention and the heart from the scroll.",
  },
] as const;

export function topicInfo(slug: string, fallbackName?: string): TopicInfo {
  const found = TOPICS.find((t) => t.slug === slug);
  if (found) return found;
  return { slug, name: fallbackName || titleCase(slug), description: "" };
}

function titleCase(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
