import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ContentBlock } from "@/lib/blog-data";

function Scripture({ arabic, text, source }: { arabic?: string; text: string; source: string }) {
  return (
    <figure className="not-italic border-y border-gold/40 py-6 text-center">
      {arabic && (
        <p className="font-arabic text-[1.65rem] leading-[2.1] text-foreground">{arabic}</p>
      )}
      <blockquote className="!border-0 !p-0 mt-3 font-serif text-lg italic text-foreground">
        “{text}”
      </blockquote>
      <figcaption className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-gold">
        {source}
      </figcaption>
    </figure>
  );
}

function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "list":
            return (
              <ul key={i}>
                {b.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case "quran":
            return (
              <Scripture key={i} arabic={b.arabic} text={b.translation} source={b.reference} />
            );
          case "hadith":
            return <Scripture key={i} arabic={b.arabic} text={b.translation} source={b.source} />;
          case "quote":
            return (
              <blockquote key={i}>
                <p>“{b.text}”</p>
                {b.source && (
                  <footer className="mt-2 font-sans text-sm not-italic text-muted-foreground">
                    — {b.source}
                  </footer>
                )}
              </blockquote>
            );
        }
      })}
    </>
  );
}

/** Renders an article body from markdown (database) or structured blocks (local). */
export function ArticleBody({ content, blocks }: { content: string; blocks?: ContentBlock[] }) {
  if (content.trim()) {
    return (
      <div className="prose-article">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            // The page title is the only h1.
            h1: ({ children }) => <h2>{children}</h2>,
            img: ({ src, alt }) => (
              <img
                src={typeof src === "string" ? src : undefined}
                alt={alt ?? ""}
                loading="lazy"
                decoding="async"
                className="mx-auto my-8 h-auto max-w-full"
              />
            ),
            a: ({ href, children }) => {
              const external = !!href && /^https?:\/\//.test(href);
              return (
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    );
  }
  if (blocks?.length) {
    return (
      <div className="prose-article">
        <Blocks blocks={blocks} />
      </div>
    );
  }
  return <p className="text-muted-foreground italic">This article has no text yet.</p>;
}
