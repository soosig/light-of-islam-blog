import { createFileRoute } from "@tanstack/react-router";
import endTimesImg from "@/assets/end-times.jpg";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/end-times")({
  head: () => ({
    meta: [
      { title: "End Times Library — The Islamic Lens" },
      { name: "description", content: "An organized library of research on the minor and major signs of the Hour, drawn from Quran and authentic Hadith." },
      { property: "og:title", content: "End Times Library" },
      { property: "og:description", content: "Research on the signs of the Hour." },
      { property: "og:image", content: endTimesImg },
    ],
    links: [{ rel: "canonical", href: "/end-times" }],
  }),
  component: EndTimes,
});

const sections = [
  { title: "The Minor Signs", desc: "Signs already manifest in the ummah — narrated by the Prophet ﷺ over fourteen centuries ago." },
  { title: "The Major Signs", desc: "The ten great signs that will appear in sequence before the Hour." },
  { title: "The Trial of the Dajjal", desc: "Detailed research into the greatest trial humanity will face." },
  { title: "The Descent of ʿIsa عليه السلام", desc: "Authentic narrations on the return of the Messiah, son of Maryam." },
  { title: "Ya'juj and Ma'juj", desc: "The barrier, the breach, and what the texts establish." },
  { title: "The Sun from the West", desc: "When repentance is no longer accepted — a sign and a warning." },
];

function EndTimes() {
  const related = posts.filter((p) => p.categorySlug === "end-times");
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={endTimesImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/85 to-ink" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 sm:py-32 text-center">
          <p className="section-heading justify-center">Special Library</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">End Times Library</h1>
          <p className="mt-5 mx-auto max-w-2xl text-ink-foreground/75">
            A growing collection of careful, source-based research on the signs of the Hour — what
            has come to pass, what is yet to come, and how the believer prepares.
          </p>
          <p className="font-arabic mt-10 text-2xl text-gold leading-loose">
            ٱقْتَرَبَتِ ٱلسَّاعَةُ وَٱنشَقَّ ٱلْقَمَرُ
          </p>
          <p className="mt-2 text-sm italic text-ink-foreground/70">“The Hour has drawn near and the moon has split.” — Surah Al-Qamar 54:1</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <p className="section-heading">Library Sections</p>
        <h2 className="mt-3 font-display text-3xl">Structured by Tradition</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((s, i) => (
            <div key={s.title} className="rounded-lg border border-border bg-card p-6 card-hover">
              <span className="font-display text-3xl gold-text">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-3xl">Research from the Library</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
