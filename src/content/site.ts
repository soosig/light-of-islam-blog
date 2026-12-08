/**
 * Site identity and author profile.
 *
 * Everything a visitor reads about Hamza Nasir himself lives here, so it can
 * be edited in one place. Fields left as `null` or empty are shown on the
 * site as clearly marked placeholders (About page) or are simply hidden
 * (social links, email). Nothing here was invented: fill in the real details.
 */

export const SITE = {
  /** Shown in the header, footer and every page title. */
  name: "Hamza Nasir",
  /** Short descriptor that sits beside the name. */
  descriptor: "Writings & Reflections",
  /** One-line statement under the name on the homepage. Edit freely. */
  tagline:
    "Essays, research and talks on faith, modernity and the questions of our time, read through the Quran and the Sunnah.",
  /** Used as the default meta description. */
  description:
    "The writings and videos of Hamza Nasir: essays and research on faith, technology, modern ideologies and the unseen, through the lens of the Quran and the Sunnah.",
  /**
   * Public address of the site, without a trailing slash. Used for canonical
   * links, the sitemap and social previews. Change this if you move to your
   * own domain.
   */
  url:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ||
    "https://soosig.github.io/light-of-islam-blog",
  locale: "en",
} as const;

export const AUTHOR = {
  name: "Hamza Nasir",
  /** Summarised from his LinkedIn headline. */
  role: "Writer, Educator & YouTuber",

  /**
   * About page sections. `null` renders a visible "to be added" placeholder.
   * Write each as plain paragraphs separated by a blank line.
   * The current text is drawn from his LinkedIn profile
   * (linkedin.com/in/hamza-nasir-285814386) and should be checked by him.
   */
  introduction: `Hamza Nasir is a chemical engineer, teacher and writer from Pakistan. He is a former lecturer in chemical engineering at the Ghulam Ishaq Khan Institute (GIKI), and today works as a foreign education consultant and career counsellor, mentoring students who want to study abroad.

Since 2022 he has run the YouTube channel Perspective Learning Zone, and this site gathers his essays and videos in one place.`,
  background: `He studied chemical engineering at GIKI (BS, 2014 to 2018) and went on to a master's degree in Advanced Chemical Engineering at the University of Strathclyde (2021 to 2022), where his dissertation looked at new ways of generating energy, including electricity from salinity gradients.

From 2024 to 2026 he lectured in GIKI's Department of Chemical Engineering, teaching thermodynamics, environmental engineering and the principles of the field, and running workshops on financial literacy, IELTS, CV writing and study abroad. Before that he taught O and A Level mathematics, chemistry and physics in Lahore, served as an academic advisor and career counsellor at City School Paragon, and spent several years guiding students through university applications abroad.`,
  perspective: `His channel is meant as a learning zone that goes beyond the headlines: critical analysis of global affairs and geopolitics, the social and economic questions facing Pakistan and the wider world, and reviews of the books that shape how we think. His writing reads technology, media, modern ideologies and the end times through the Quran and the Sunnah.`,

  /** Portrait file in /public (taken from his LinkedIn profile photo). */
  portrait: "hamza-nasir.jpg" as string | null,

  /** Public contact email. Leave empty to hide email on the site. */
  email: "",
} as const;

/**
 * Social profiles. Only links with a URL are shown (footer, About, Contact).
 * Add the real addresses when they are ready.
 */
export const SOCIAL_LINKS: {
  label: "YouTube" | "LinkedIn" | "X" | "Instagram" | "Facebook" | "Telegram";
  url: string;
}[] = [
  { label: "YouTube", url: "https://www.youtube.com/@hamzanasir3068" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/hamza-nasir-285814386/" },
  { label: "X", url: "" },
  { label: "Instagram", url: "" },
  { label: "Facebook", url: "" },
];

export const activeSocialLinks = () => SOCIAL_LINKS.filter((s) => s.url.trim() !== "");
export const youtubeChannelUrl = () =>
  SOCIAL_LINKS.find((s) => s.label === "YouTube" && s.url)?.url ?? "";

/** Main navigation, in order. */
export const NAV = [
  { to: "/", label: "Home" },
  { to: "/writings", label: "Writings" },
  { to: "/videos", label: "Videos" },
  { to: "/topics", label: "Topics" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
