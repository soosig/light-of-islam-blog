import { createFileRoute } from "@tanstack/react-router";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/hadith")({
  head: () => ({
    meta: [
      { title: "Hadith — The Light of Islam" },
      { name: "description", content: "Studies and reflections on the prophetic traditions." },
      { property: "og:title", content: "Hadith — The Light of Islam" },
      { property: "og:description", content: "Studies on the prophetic traditions." },
    ],
    links: [{ rel: "canonical", href: "/hadith" }],
  }),
  component: HadithPage,
});

const hadiths = [
  {
    text: "Actions are but by intention, and every man shall have only that which he intended.",
    by: "Reported by Al-Bukhari & Muslim",
  },
  {
    text: "None of you truly believes until he loves for his brother what he loves for himself.",
    by: "Reported by Al-Bukhari & Muslim",
  },
  {
    text: "The strong is not the one who overcomes people by his strength, but the one who controls himself while in anger.",
    by: "Reported by Al-Bukhari",
  },
];

function HadithPage() {
  const related = posts.filter((p) => p.category === "Hadith Studies" || p.tags.includes("Hadith"));
  return (
    <>
      <section className="bg-emerald text-emerald-foreground">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Hadith</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">The Prophetic Tradition</h1>
          <p className="mt-4 text-emerald-foreground/85">
            Words, actions and silent approvals of Prophet Muhammad ﷺ — the practical embodiment of
            the Quran.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 space-y-6">
        {hadiths.map((h, i) => (
          <blockquote
            key={i}
            className="relative rounded-xl border border-border bg-card p-8"
          >
            <div className="absolute -top-4 left-6 grid h-8 w-8 place-items-center rounded-full bg-gold text-gold-foreground font-display text-lg">
              {i + 1}
            </div>
            <p className="font-display text-xl text-foreground italic">“{h.text}”</p>
            <p className="mt-4 text-sm text-gold tracking-wider">— {h.by}</p>
          </blockquote>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-3xl">Related Articles</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
