import { createFileRoute } from "@tanstack/react-router";
import quranImg from "@/assets/quran.jpg";
import calligraphyImg from "@/assets/calligraphy.jpg";
import { verseOfTheDay } from "@/lib/blog-data";

export const Route = createFileRoute("/quran")({
  head: () => ({
    meta: [
      { title: "Quran — The Light of Islam" },
      { name: "description", content: "Featured verses, Tafsir, and reflections on the Book of Allah." },
      { property: "og:title", content: "Quran — The Light of Islam" },
      { property: "og:description", content: "Featured verses, Tafsir, and reflections." },
    ],
    links: [{ rel: "canonical", href: "/quran" }],
  }),
  component: QuranPage,
});

const verses = [
  {
    arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
    translation: "Indeed, with hardship comes ease.",
    ref: "Surah Ash-Sharh 94:6",
  },
  {
    arabic: "وَكَانَ ٱللَّهُ غَفُورًۭا رَّحِيمًا",
    translation: "And Allah is ever Forgiving and Merciful.",
    ref: "Surah An-Nisa 4:96",
  },
  {
    arabic: "ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ",
    translation: "Those who believe and whose hearts find rest in the remembrance of Allah.",
    ref: "Surah Ar-Ra'd 13:28",
  },
];

const reflections = [
  { title: "The Opening Chapter: Al-Fatihah", desc: "Seven verses that frame the believer's relationship with the Creator." },
  { title: "Patience in Surah Al-'Asr", desc: "A short chapter the early scholars said contains the entirety of the religion." },
  { title: "Light upon Light", desc: "Reflecting on Ayat An-Nur and its description of divine guidance." },
];

function QuranPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={quranImg} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">The Noble Quran</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">The Speech of Allah</h1>
          <p className="mt-4 text-muted-foreground">
            A living guidance for all of humanity — preserved, recited and reflected upon for over
            fourteen centuries.
          </p>
        </div>
      </section>

      {/* Verse of the Day */}
      <section className="mx-auto max-w-4xl px-4 -mt-12 relative">
        <div className="rounded-2xl border border-gold/30 bg-card p-10 text-center shadow-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Verse of the Day</p>
          <p className="font-arabic mt-6 text-4xl sm:text-5xl text-emerald leading-loose">{verseOfTheDay.arabic}</p>
          <p className="mt-4 font-display text-xl italic text-foreground/85">“{verseOfTheDay.translation}”</p>
          <p className="mt-2 text-sm text-gold">— {verseOfTheDay.reference}</p>
        </div>
      </section>

      {/* Featured verses */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="ornament-divider text-sm uppercase tracking-[0.3em]">Featured Verses</div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {verses.map((v) => (
            <article key={v.ref} className="rounded-xl border border-border bg-card p-6 text-center hover:border-gold transition">
              <p className="font-arabic text-2xl text-emerald leading-loose">{v.arabic}</p>
              <p className="mt-4 italic text-foreground/85">“{v.translation}”</p>
              <p className="mt-3 text-xs text-gold tracking-wider">{v.ref}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Reflections */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <img src={calligraphyImg} alt="Islamic calligraphy" className="rounded-2xl aspect-square object-cover" loading="lazy" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Quranic Reflections</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Tafsir & Contemplation</h2>
            <p className="mt-3 text-muted-foreground">
              Short essays drawn from the works of classical and contemporary scholars, written for
              the modern reader.
            </p>
            <ul className="mt-6 space-y-4">
              {reflections.map((r) => (
                <li key={r.title} className="rounded-lg border border-border bg-card p-4">
                  <h3 className="font-display text-lg text-emerald">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
