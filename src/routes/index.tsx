import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Flame, TrendingUp } from "lucide-react";
import darkPattern from "@/assets/dark-pattern.jpg";
import booksImg from "@/assets/research-books.jpg";
import { categories, featured, hadithSpotlight, latestPosts, posts, trending, verseOfTheDay } from "@/lib/blog-data";
import { ArticleCard } from "@/components/site/ArticleCard";
import { Newsletter } from "@/components/site/Newsletter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Islamic Lens — Research on Modernity Through Quran & Sunnah" },
      { name: "description", content: "A premium research platform analyzing modern society, technology, media, ideologies and end-times topics through authentic Islamic sources." },
      { property: "og:title", content: "The Islamic Lens" },
      { property: "og:description", content: "Research on modernity through Quran and Sunnah." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: `url(${darkPattern})`, backgroundSize: "cover", backgroundPosition: "center" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-4 py-24 sm:py-32 lg:py-40 text-center">
          <p className="section-heading justify-center">Verse of Reflection</p>
          <p className="font-arabic mt-8 text-3xl sm:text-4xl lg:text-5xl text-gold leading-loose">
            {verseOfTheDay.arabic}
          </p>
          <p className="mt-6 mx-auto max-w-3xl font-display text-xl sm:text-2xl text-ink-foreground/90 italic">
            “{verseOfTheDay.translation}”
          </p>
          <p className="mt-3 text-sm text-gold tracking-wider">— {verseOfTheDay.reference}</p>

          <div className="ornament-divider mt-14 text-xs">EST. 1446 AH</div>

          <h1 className="mt-8 font-display text-5xl sm:text-6xl lg:text-7xl text-ink-foreground leading-[1.05]">
            Modernity, examined through<br />
            <span className="gold-text italic">the lens of revelation.</span>
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-ink-foreground/75">
            Long-form research and reflection on technology, media, ideology, the unseen world, and
            the great trial of our time — grounded entirely in Quran and authentic Sunnah.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-gold-foreground hover:brightness-110 transition"
            >
              Read the Research <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/end-times"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-gold hover:bg-gold/10 transition"
            >
              End Times Library
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED + TRENDING */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid gap-10 lg:grid-cols-3">
          <article className="lg:col-span-2 group relative overflow-hidden rounded-lg border border-border bg-card">
            <Link to="/article/$slug" params={{ slug: featured.slug }}>
              <div className="aspect-[16/10] overflow-hidden">
                <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </Link>
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
                <span className="rounded-sm bg-gold px-2 py-1 font-bold text-gold-foreground">Featured</span>
                <span className="font-semibold text-emerald">{featured.category}</span>
                <span className="text-muted-foreground flex items-center gap-1 normal-case tracking-normal">
                  <Clock className="h-3 w-3" /> {featured.readTime} min
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
                <Link to="/article/$slug" params={{ slug: featured.slug }} className="hover:text-emerald">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-3 text-sm">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald to-gold grid place-items-center text-xs font-display text-emerald-foreground">
                  {featured.author.split(" ").map((s: string)=>s[0]).slice(0,2).join("")}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{featured.author}</div>
                  <div className="text-xs text-muted-foreground">{featured.authorRole} · {featured.date}</div>
                </div>
              </div>
            </div>
          </article>

          <aside className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-gold">
              <TrendingUp className="h-4 w-4" />
              <p className="text-xs uppercase tracking-[0.3em] font-semibold">Trending Now</p>
            </div>
            <ol className="mt-6 space-y-5">
              {trending.slice(0, 4).map((p, i) => (
                <li key={p.slug} className="flex gap-4">
                  <span className="font-display text-3xl text-gold/40 leading-none w-8">{String(i + 1).padStart(2, "0")}</span>
                  <Link to="/article/$slug" params={{ slug: p.slug }} className="group">
                    <p className="text-[10px] uppercase tracking-wider text-emerald font-semibold">{p.category}</p>
                    <h3 className="mt-1 font-display text-base leading-snug text-foreground group-hover:text-emerald">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{p.readTime} min read · {p.author}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="section-heading">Research Categories</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Where we focus our lens</h2>
          </div>
          <Link to="/blog" className="text-sm font-semibold text-emerald hover:text-gold inline-flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              to="/blog"
              className="group flex flex-col rounded-lg border border-border bg-card p-6 card-hover hover:border-gold/50"
            >
              <BookOpen className="h-5 w-5 text-gold" />
              <h3 className="mt-4 font-display text-xl text-foreground group-hover:text-emerald">{c.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{c.desc}</p>
              <div className="mt-4 text-xs uppercase tracking-wider text-gold font-semibold">{c.count} articles →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* QURAN & HADITH SPOTLIGHT */}
      <section className="mt-24 bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <p className="section-heading justify-center">Spotlight</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">From the Wellsprings</h2>
            <p className="mt-3 mx-auto max-w-xl text-ink-foreground/70">
              Every essay we publish returns to the source — the Quran and the authentic Sunnah.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-gold/20 bg-ink-foreground/[0.03] p-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">From the Quran</p>
              <p className="font-arabic mt-6 text-3xl text-gold leading-loose">{verseOfTheDay.arabic}</p>
              <p className="mt-5 font-display text-lg italic text-ink-foreground/85">“{verseOfTheDay.translation}”</p>
              <p className="mt-3 text-xs text-gold tracking-wider">— {verseOfTheDay.reference}</p>
            </div>
            <div className="rounded-lg border border-gold/20 bg-ink-foreground/[0.03] p-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">From the Sunnah</p>
              <p className="font-arabic mt-6 text-3xl text-gold leading-loose">{hadithSpotlight.arabic}</p>
              <p className="mt-5 font-display text-lg italic text-ink-foreground/85">“{hadithSpotlight.translation}”</p>
              <p className="mt-3 text-xs text-gold tracking-wider">— {hadithSpotlight.narrator}</p>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST RESEARCH */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="section-heading">Latest Research</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Recent Essays</h2>
          </div>
          <Link to="/blog" className="text-sm font-semibold text-emerald hover:text-gold inline-flex items-center gap-1">
            All research <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((p) => <ArticleCard key={p.slug} post={p} />)}
        </div>
      </section>

      {/* SPECIAL SECTIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <p className="section-heading">Special Sections</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">Dedicated Research Hubs</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { to: "/end-times", title: "End Times Library", desc: "The major and minor signs of the Hour.", icon: Flame },
            { to: "/dajjal", title: "Dajjal Research Hub", desc: "The great deception, mapped to today.", icon: TrendingUp },
            { to: "/unseen", title: "Unseen World", desc: "Jinn, sihr and the realm beyond sight.", icon: BookOpen },
            { to: "/digital-addiction", title: "Digital Awareness", desc: "Reclaiming the heart from the scroll.", icon: Clock },
          ].map((s) => (
            <Link key={s.to} to={s.to} className="group relative overflow-hidden rounded-lg border border-border bg-ink text-ink-foreground p-6 card-hover">
              <s.icon className="h-6 w-6 text-gold" />
              <h3 className="mt-4 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-foreground/65">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-wider text-gold font-semibold">
                Explore <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <Newsletter />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-24 mb-12 text-center">
        <div className="mx-auto mb-8 w-full max-w-md overflow-hidden rounded-lg border border-gold/20 shadow-lg">
          <img src={booksImg} alt="Islamic research books" className="h-48 w-full object-cover" loading="lazy" width={1024} height={512} />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl">Read with clarity. Live with purpose.</h2>
        <p className="mt-4 text-muted-foreground">
          Join thousands of readers — students, researchers and seekers — who are re-examining
          modernity with the eyes of revelation.
        </p>
      </section>
    </>
  );
}

// Keep posts referenced to satisfy unused imports lint if any
export const _posts = posts;
