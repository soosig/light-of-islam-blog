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
  /** Taken from the bylines on the existing articles. */
  role: "Independent Researcher",

  /**
   * About page sections. `null` renders a visible "to be added" placeholder.
   * Write each as plain paragraphs separated by a blank line.
   */
  introduction: null as string | null,
  background: null as string | null,
  perspective: null as string | null,

  /** Optional portrait. Put the file in /public and give its file name, e.g. "hamza.jpg". */
  portrait: null as string | null,

  /** Public contact email. Leave empty to hide email on the site. */
  email: "",
} as const;

/**
 * Social profiles. Only links with a URL are shown (footer, About, Contact).
 * Add the real addresses when they are ready.
 */
export const SOCIAL_LINKS: {
  label: "YouTube" | "X" | "Instagram" | "Facebook" | "Telegram";
  url: string;
}[] = [
  { label: "YouTube", url: "https://www.youtube.com/@hamzanasir3068" },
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
