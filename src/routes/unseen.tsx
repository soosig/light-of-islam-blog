import { createFileRoute } from "@tanstack/react-router";
import unseenImg from "@/assets/unseen.jpg";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/unseen")({
  head: () => ({
    meta: [
      { title: "The Unseen World — The Islamic Lens" },
      { name: "description", content: "Research on the realm beyond perception — jinn, sihr, evil eye and the protection of the believer." },
      { property: "og:title", content: "The Unseen World" },
      { property: "og:description", content: "Jinn, sihr and the believer's protection." },
      { property: "og:image", content: unseenImg },
    ],
    links: [{ rel: "canonical", href: "/unseen" }],
  }),
  component: Unseen,
});

const topics = [
  { title: "The Reality of Jinn", desc: "Their creation, types, abilities and limits — drawn from Surah Al-Jinn and the Sunnah." },
  { title: "Sihr (Black Magic)", desc: "Its reality, signs, and the prophetic legal ruling." },
  { title: "The Evil Eye (ʿAyn)", desc: "Its truth and the means of protection in the Sunnah." },
  { title: "Possession & Ruqyah", desc: "Authentic ruqyah, common misconceptions, and the role of the Quran." },
  { title: "Daily Adhkar of Protection", desc: "The morning and evening fortresses prescribed in Hadith." },
  { title: "Common Misconceptions", desc: "Distinguishing what revelation establishes from cultural superstition." },
];

function Unseen() {
  const related = posts.filter((p) => p.categorySlug === "unseen");
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={unseenImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/85 to-ink" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 sm:py-32 text-center">
          <p className="section-heading justify-center">Beyond Perception</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">The Unseen World</h1>
          <p className="mt-5 mx-auto max-w-2xl text-ink-foreground/75">
            Belief in the unseen (al-ghayb) is the first quality of the muttaqun in Surah Al-Baqarah.
            This section examines what revelation reveals about the realm we cannot see — without
            superstition, and without dismissal.
          </p>
          <p className="font-arabic mt-10 text-2xl text-gold leading-loose">
            ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ
          </p>
          <p className="mt-2 text-sm italic text-ink-foreground/70">— Surah Al-Baqarah 2:3</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <div key={t.title} className="rounded-lg border border-border bg-card p-6 card-hover">
              <h3 className="font-display text-xl text-emerald">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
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
