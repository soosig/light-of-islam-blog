import { createFileRoute } from "@tanstack/react-router";
import historyImg from "@/assets/history.jpg";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Islamic History — The Light of Islam" },
      { name: "description", content: "From the Prophet's ﷺ Madinah to the Golden Age of scholarship — explore the rich heritage of Islamic civilization." },
      { property: "og:title", content: "Islamic History" },
      { property: "og:description", content: "Explore the rich heritage of Islamic civilization." },
    ],
    links: [{ rel: "canonical", href: "/history" }],
  }),
  component: HistoryPage,
});

const eras = [
  { year: "610 CE", title: "The First Revelation", desc: "The Prophet ﷺ receives the first verses of the Quran in the cave of Hira." },
  { year: "622 CE", title: "The Hijrah", desc: "Migration to Madinah marks the beginning of the Islamic calendar." },
  { year: "750–1258 CE", title: "Abbasid Golden Age", desc: "Baghdad becomes the world's center of learning, science and translation." },
  { year: "711–1492 CE", title: "Al-Andalus", desc: "Centuries of flourishing scholarship, architecture and coexistence in Iberia." },
];

function HistoryPage() {
  const related = posts.filter((p) => p.category === "Islamic History");
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={historyImg} alt="Islamic architecture" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Heritage</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Islamic History</h1>
          <p className="mt-4 text-muted-foreground">
            Fourteen centuries of faith, scholarship and civilization.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <ol className="relative border-l-2 border-gold/40 ml-3">
          {eras.map((e) => (
            <li key={e.year} className="relative pl-8 pb-10">
              <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-gold ring-4 ring-background" />
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{e.year}</p>
              <h3 className="mt-1 font-display text-2xl text-foreground">{e.title}</h3>
              <p className="mt-2 text-muted-foreground">{e.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-3xl">From the Archives</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
