import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import heroPattern from "@/assets/hero-pattern.jpg";
import { categories, featured, latestPosts, verseOfTheDay } from "@/lib/blog-data";
import { ArticleCard } from "@/components/site/ArticleCard";
import { Newsletter } from "@/components/site/Newsletter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Light of Islam — Authentic Quran, Hadith & Reflections" },
      { name: "description", content: "Discover authentic Islamic knowledge — Tafsir, Hadith studies, Seerah, and reflections that illuminate the path of every seeker." },
      { property: "og:title", content: "The Light of Islam" },
      { property: "og:description", content: "Authentic Islamic knowledge for the modern Muslim." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `url(${heroPattern})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-emerald">
            <Sparkles className="h-3.5 w-3.5" /> Verse of Reflection
          </div>
          <p className="font-arabic mt-8 text-4xl sm:text-5xl lg:text-6xl text-emerald leading-loose">
            {verseOfTheDay.arabic}
          </p>
          <p className="mt-6 mx-auto max-w-2xl font-display text-xl sm:text-2xl text-foreground/85 italic">
            “{verseOfTheDay.translation}”
          </p>
          <p className="mt-3 text-sm text-gold tracking-wider">— {verseOfTheDay.reference}</p>

          <h1 className="mt-12 font-display text-4xl sm:text-5xl lg:text-6xl text-foreground">
            Illuminate your heart with <span className="gold-gradient-text">timeless wisdom</span>
          </h1>
          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground">
            A digital sanctuary for authentic Islamic knowledge — sharing the timeless teachings of
            the Quran and the Sunnah of Prophet Muhammad ﷺ.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-emerald-foreground shadow-md hover:brightness-110 transition"
            >
              Explore Articles <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-emerald/30 px-6 py-3 text-sm font-semibold text-emerald hover:bg-emerald/5 transition"
            >
              Learn About Islam
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ornament-divider text-sm uppercase tracking-[0.3em]">Featured</div>
        <article className="mt-8 grid gap-8 overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2">
          <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
            <img src={featured.image} alt={featured.title} className="h-full w-full object-cover" width={1280} height={896} />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="inline-block w-fit rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald">
              {featured.category}
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl text-foreground leading-tight">
              {featured.title}
            </h2>
            <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
            <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{featured.author}</span>
              <span>•</span>
              <span>{featured.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {featured.readTime} min</span>
            </div>
            <Link
              to="/blog"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald hover:text-gold transition"
            >
              Read full article <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </section>

      {/* LATEST */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Latest</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Recent Reflections</h2>
          </div>
          <Link to="/blog" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-emerald hover:text-gold">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((p) => (
            <ArticleCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Browse</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Popular Categories</h2>
          <p className="mt-3 mx-auto max-w-xl text-muted-foreground">
            Explore topics that nurture the mind, soul and community.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/blog"
              className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 hover:border-gold hover:shadow-md transition"
            >
              <div>
                <div className="font-display text-lg text-foreground group-hover:text-emerald">{c.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">{c.count} articles</div>
              </div>
              <BookOpen className="h-5 w-5 text-gold opacity-60 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <Newsletter />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 mb-8">
        <div className="rounded-2xl border border-border bg-card p-10 sm:p-14 text-center">
          <p className="font-arabic text-3xl text-gold">ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلْحِكْمَةِ</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">New to Islam? Begin your journey here.</h2>
          <p className="mt-3 mx-auto max-w-xl text-muted-foreground">
            Whether you're curious, seeking, or already on the path — our guides walk with you,
            step by step.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-emerald-foreground hover:brightness-110"
          >
            Start Learning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
