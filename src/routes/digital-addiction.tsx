import { createFileRoute } from "@tanstack/react-router";
import digitalImg from "@/assets/digital.jpg";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/digital-addiction")({
  head: () => ({
    meta: [
      { title: "Digital Addiction Awareness — The Islamic Lens" },
      { name: "description", content: "The cost of the scroll on heart and soul — research and practical guidance for reclaiming attention." },
      { property: "og:title", content: "Digital Addiction Awareness" },
      { property: "og:description", content: "Reclaiming attention in the age of the scroll." },
      { property: "og:image", content: digitalImg },
    ],
    links: [{ rel: "canonical", href: "/digital-addiction" }],
  }),
  component: Digital,
});

const stats = [
  { value: "7h 22m", label: "Average daily screen time, globally" },
  { value: "2,617×", label: "Touches of the phone per day" },
  { value: "144", label: "Times we check the phone daily" },
  { value: "70%", label: "Of users feel less peace after social media" },
];

const practices = [
  "Pray Fajr in congregation — start the day with His remembrance, not the feed.",
  "Replace one hour of scrolling with one juz of Quran.",
  "Keep the phone outside the bedroom; restore the night.",
  "Sit in silence for ten minutes daily — let the heart breathe.",
  "Curate your follows: every account is a teacher.",
  "Make du'a for the strength to leave what does not concern you.",
];

function Digital() {
  const related = posts.filter((p) => p.categorySlug === "digital" || p.tags.includes("Digital"));
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={digitalImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/90 to-ink" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 sm:py-32 text-center">
          <p className="section-heading justify-center">Awareness</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">The Cost of the Scroll</h1>
          <p className="mt-5 mx-auto max-w-2xl text-ink-foreground/75">
            What the attention economy is doing to the believing heart — and what the Sunnah offers
            in return.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-6 text-center">
              <p className="font-display text-4xl gold-text">{s.value}</p>
              <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-lg border border-emerald/20 bg-emerald/5 p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald font-semibold">Prophetic Wisdom</p>
          <p className="font-arabic mt-5 text-2xl text-emerald leading-loose text-right">
            مِنْ حُسْنِ إِسْلَامِ ٱلْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ
          </p>
          <p className="mt-4 font-display text-lg italic">
            “Part of the beauty of a person's Islam is leaving what does not concern them.”
          </p>
          <p className="mt-2 text-sm text-emerald">— Reported by At-Tirmidhi, hasan</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <p className="section-heading">Practical Counsel</p>
        <h2 className="mt-3 font-display text-3xl">Six steps toward reclaiming attention</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {practices.map((p, i) => (
            <li key={i} className="flex gap-4 rounded-lg border border-border bg-card p-5">
              <span className="font-display text-3xl gold-text leading-none">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-foreground/85">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-3xl">Related Research</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
