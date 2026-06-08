import { createFileRoute } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import endTimesImg from "@/assets/end-times.jpg";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/dajjal")({
  head: () => ({
    meta: [
      { title: "Dajjal Research Hub — The Islamic Lens" },
      { name: "description", content: "Mapped research on the great deceiver — the prophetic descriptions, the contemporary parallels, and the believer's protection." },
      { property: "og:title", content: "Dajjal Research Hub" },
      { property: "og:description", content: "Mapping the great deception to today." },
      { property: "og:image", content: endTimesImg },
    ],
    links: [{ rel: "canonical", href: "/dajjal" }],
  }),
  component: DajjalHub,
});

const themes = [
  { title: "Physical Description", desc: "The detailed prophetic descriptions found in Sahih al-Bukhari and Muslim." },
  { title: "The Two Letters: ك ف ر", desc: "What every believer will read upon his forehead — the ones Allah grants insight." },
  { title: "His Apparent Powers", desc: "Why what he displays is a fitnah, and how the believer recognizes it." },
  { title: "Protection of the Believer", desc: "Surah Al-Kahf, du'a in salah, refuge from his trial." },
  { title: "His Defeat", desc: "ʿIsa عليه السلام and the end of the great deception." },
  { title: "Lesser Dajjals", desc: "The prophetic warnings about deceivers before the Great One." },
];

function DajjalHub() {
  const related = posts.filter((p) => p.slug.includes("dajjal") || p.categorySlug === "end-times");
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={endTimesImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/90 to-ink" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 sm:py-32 text-center">
          <Eye className="mx-auto h-10 w-10 text-gold" />
          <p className="section-heading justify-center mt-6">Research Hub</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">The Dajjal</h1>
          <p className="mt-5 mx-auto max-w-2xl text-ink-foreground/75">
            No prophet was sent except that he warned his people of the false messiah. This hub
            consolidates the prophetic descriptions — and maps them, with care, to our present age.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-lg border border-gold/30 bg-card p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">Prophetic Counsel</p>
          <p className="font-arabic mt-5 text-3xl text-emerald leading-loose text-right">
            مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الْكَهْفِ عُصِمَ مِنَ الدَّجَّالِ
          </p>
          <p className="mt-5 font-display text-xl italic">
            “Whoever memorizes ten verses from the beginning of Surah Al-Kahf will be protected from the Dajjal.”
          </p>
          <p className="mt-2 text-sm text-gold">— Reported by Muslim, from Abu Ad-Darda'</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <p className="section-heading">Themes of Study</p>
        <h2 className="mt-3 font-display text-3xl">Six Lines of Inquiry</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {themes.map((t, i) => (
            <div key={t.title} className="rounded-lg border border-border bg-card p-6">
              <span className="text-xs uppercase tracking-wider text-gold font-bold">Theme {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-3xl">From the Archive</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
