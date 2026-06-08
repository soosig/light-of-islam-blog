import { createFileRoute } from "@tanstack/react-router";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";
import familyImg from "@/assets/family.jpg";

export const Route = createFileRoute("/lifestyle")({
  head: () => ({
    meta: [
      { title: "Lifestyle — The Light of Islam" },
      { name: "description", content: "Living Islam in the everyday — family, finance, character and community." },
      { property: "og:title", content: "Lifestyle — The Light of Islam" },
      { property: "og:description", content: "Living Islam in the everyday." },
    ],
    links: [{ rel: "canonical", href: "/lifestyle" }],
  }),
  component: LifestylePage,
});

function LifestylePage() {
  const related = posts.filter((p) =>
    ["Family & Relationships", "Personal Development", "Islamic Finance", "Daily Reminders"].includes(p.category)
  );
  return (
    <>
      <section className="grid lg:grid-cols-2 items-center gap-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Lifestyle</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Faith in Everyday Life</h1>
          <p className="mt-4 text-muted-foreground max-w-lg">
            Practical wisdom for raising families, building ethical livelihoods and cultivating
            character — grounded in the Sunnah of the Prophet ﷺ.
          </p>
        </div>
        <img src={familyImg} alt="Muslim family" className="rounded-2xl aspect-[4/3] object-cover" loading="lazy" />
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-3xl">Latest in Lifestyle</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
