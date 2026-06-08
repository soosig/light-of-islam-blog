import { createFileRoute } from "@tanstack/react-router";
import { BookMarked, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources & References — The Islamic Lens" },
      { name: "description", content: "Recommended books, scholars and verified resources for further study." },
      { property: "og:title", content: "Resources & References" },
      { property: "og:description", content: "Recommended books and verified Islamic resources." },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: Resources,
});

const books = [
  { title: "The Beginning and the End", author: "Ibn Kathir", desc: "Classical history through the prophetic narrations." },
  { title: "Madarij as-Salikin", author: "Ibn al-Qayyim", desc: "The stations of the seekers — a masterwork on the path of the heart." },
  { title: "Ihya' ʿUlum al-Din", author: "Imam Al-Ghazali", desc: "Revival of the religious sciences." },
  { title: "Riyad as-Salihin", author: "Imam An-Nawawi", desc: "Hadith collection for the gardens of the righteous." },
  { title: "The Lives of the Caliphs", author: "Various", desc: "Biographies of the rightly-guided successors." },
  { title: "Signs Before the Day of Judgment", author: "Ibn Kathir", desc: "Authentic narrations on the signs of the Hour." },
];

const verified = [
  { name: "Quran.com", desc: "Verified Quran with multiple translations and tafsir.", url: "#" },
  { name: "Sunnah.com", desc: "The six books of Hadith with grading and references.", url: "#" },
  { name: "IslamQA", desc: "Fatawa from senior scholars.", url: "#" },
  { name: "Bayyinah Institute", desc: "Quranic Arabic and tafsir resources.", url: "#" },
];

function Resources() {
  return (
    <>
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="section-heading justify-center">Library</p>
          <h1 className="mt-4 font-display text-5xl">Resources & References</h1>
          <p className="mt-5 mx-auto max-w-2xl text-ink-foreground/75">
            Verified, scholarly sources we return to — and recommend.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-2 text-gold">
          <BookMarked className="h-5 w-5" />
          <p className="text-xs uppercase tracking-[0.3em] font-semibold">Recommended Reading</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {books.map((b) => (
            <div key={b.title} className="rounded-lg border border-border bg-card p-6 card-hover">
              <h3 className="font-display text-xl">{b.title}</h3>
              <p className="text-xs uppercase tracking-wider text-gold font-semibold mt-1">{b.author}</p>
              <p className="mt-3 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center gap-2 text-gold">
          <ExternalLink className="h-5 w-5" />
          <p className="text-xs uppercase tracking-[0.3em] font-semibold">Verified Online Resources</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {verified.map((v) => (
            <a key={v.name} href={v.url} className="group flex items-start justify-between rounded-lg border border-border bg-card p-6 hover:border-gold transition">
              <div>
                <h3 className="font-display text-xl group-hover:text-emerald">{v.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
              <ExternalLink className="h-4 w-4 text-gold opacity-60 group-hover:opacity-100 mt-1" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
