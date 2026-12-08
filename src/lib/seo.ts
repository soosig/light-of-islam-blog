import { AUTHOR, SITE, activeSocialLinks } from "@/content/site";

const origin = new URL(SITE.url).origin;

/** Absolute URL for a route path such as "/writings". */
export function absoluteUrl(path: string) {
  return `${SITE.url}${path === "/" ? "/" : path}`;
}

/** Absolute URL for an asset (bundled image paths already include the base path). */
export function absoluteAsset(src: string) {
  if (/^https?:\/\//.test(src)) return src;
  return `${origin}${src.startsWith("/") ? "" : "/"}${src}`;
}

export const defaultImage = absoluteAsset(`${import.meta.env.BASE_URL}og-default.png`);

type MetaOptions = {
  /** Page title without the site name. Omit for the homepage. */
  title?: string;
  description?: string;
  /** Route path, e.g. "/writings". Used for the canonical link. */
  path: string;
  image?: string | null;
  type?: "website" | "article" | "video.other" | "profile";
  publishedAt?: string | null;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

/** Title, description, canonical, Open Graph, Twitter and JSON-LD for a page. */
export function pageHead(o: MetaOptions) {
  const title = o.title ? `${o.title} | ${SITE.name}` : `${SITE.name} | ${SITE.descriptor}`;
  const description = o.description || SITE.description;
  const url = absoluteUrl(o.path);
  const image = o.image ? absoluteAsset(o.image) : defaultImage;

  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: SITE.name },
    { property: "og:title", content: o.title ?? title },
    { property: "og:description", content: description },
    { property: "og:type", content: o.type ?? "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: o.title ?? title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
  if (o.type === "article") {
    meta.push({ property: "article:author", content: AUTHOR.name });
    if (o.publishedAt) meta.push({ property: "article:published_time", content: o.publishedAt });
  }
  if (o.noindex) meta.push({ name: "robots", content: "noindex" });

  const scripts = o.jsonLd
    ? [{ type: "application/ld+json", children: JSON.stringify(o.jsonLd) }]
    : [];

  return { meta, links: [{ rel: "canonical", href: url }], scripts };
}

export function personJsonLd() {
  const sameAs = activeSocialLinks().map((s) => s.url);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR.name,
    jobTitle: AUTHOR.role,
    url: absoluteUrl("/about"),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: absoluteUrl("/"),
    author: { "@type": "Person", name: AUTHOR.name },
  };
}
