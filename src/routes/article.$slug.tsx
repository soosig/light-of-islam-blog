import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, Facebook, Link2, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { ArticleCard } from "@/components/site/ArticleCard";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/article/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — The Islamic Lens` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:type", content: "article" },
          { property: "og:image", content: loaderData.post.image },
        ]
      : [{ title: "Article — The Islamic Lens" }],
    links: loaderData ? [{ rel: "canonical", href: `/article/${loaderData.post.slug}` }] : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <h1 className="font-display text-4xl">Article not found</h1>
      <Link to="/blog" className="mt-6 inline-block text-emerald hover:text-gold">← Back to research</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <h1 className="font-display text-3xl">Something went wrong loading this article.</h1>
    </div>
  ),
  component: ArticlePage,
});

const toc = [
  { id: "intro", label: "Introduction" },
  { id: "context", label: "The Modern Context" },
  { id: "evidences", label: "Quranic & Prophetic Evidences" },
  { id: "analysis", label: "A Careful Analysis" },
  { id: "response", label: "A Believer's Response" },
  { id: "conclusion", label: "Concluding Reflections" },
];

function ArticlePage() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.slug !== post.slug && p.categorySlug === post.categorySlug).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Link to="/blog" className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            ← {post.category}
          </Link>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">{post.title}</h1>
          <p className="mt-6 text-lg text-ink-foreground/80 leading-relaxed">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-ink-foreground/70">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald to-gold grid place-items-center text-xs font-display text-emerald-foreground">
                {post.author.split(" ").map((s: string)=>s[0]).slice(0,2).join("")}
              </div>
              <div>
                <div className="font-semibold text-ink-foreground">{post.author}</div>
                <div className="text-xs">{post.authorRole}</div>
              </div>
            </div>
            <span className="text-ink-foreground/30">|</span>
            <span>{post.date}</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min read</span>
          </div>
        </div>
        <div className="mx-auto max-w-5xl">
          <img src={post.image} alt={post.title} className="w-full aspect-[16/9] object-cover" />
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_240px]">
          <article className="prose-content space-y-6 text-foreground/85 leading-relaxed">
            <h2 id="intro" className="font-display text-3xl text-foreground !mt-0">Introduction</h2>
            <p>
              In the age we now inhabit — saturated with screens, algorithms and narratives competing
              for the believer's attention — the call to examine our condition through the timeless
              lens of revelation has never been more urgent. This essay attempts, with humility, to
              do precisely that.
            </p>

            <blockquote className="border-l-4 border-gold bg-secondary/50 p-6 not-italic">
              <p className="font-arabic text-2xl text-emerald leading-loose text-right">{post.tags.length && "وَذَكِّرْ فَإِنَّ ٱلذِّكْرَىٰ تَنفَعُ ٱلْمُؤْمِنِينَ"}</p>
              <p className="mt-4 font-display text-lg italic">“And remind, for indeed the reminder benefits the believers.”</p>
              <p className="mt-2 text-xs text-gold tracking-wider">— Surah Adh-Dhariyat 51:55</p>
            </blockquote>

            <h2 id="context" className="font-display text-3xl text-foreground">The Modern Context</h2>
            <p>
              No generation before us has faced the precise configuration of trials we now face — and
              yet no generation has lacked the guidance to navigate its own. The Quran was revealed
              for every era; the Sunnah of the Prophet ﷺ speaks across centuries.
            </p>
            <p>
              We are surrounded by systems engineered to capture and shape us — our gaze, our
              spending, our beliefs, our intimate hours. The first step of any honest inquiry is to
              see these systems clearly, without flinching.
            </p>

            <h2 id="evidences" className="font-display text-3xl text-foreground">Quranic & Prophetic Evidences</h2>
            <p>
              Classical scholars derived precise principles from the texts that bear directly on the
              questions of our day. We turn first to the Quran, then to the authentic narrations, and
              read both with the discipline of the scholarly tradition.
            </p>

            <div className="rounded-lg border border-emerald/20 bg-emerald/5 p-6">
              <p className="text-xs uppercase tracking-wider text-emerald font-semibold">Hadith Reference</p>
              <p className="font-arabic mt-3 text-2xl text-emerald leading-loose text-right">
                مَنْ حَسُنَ إِسْلَامُ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ
              </p>
              <p className="mt-3 font-display italic">“Part of the excellence of a person's Islam is leaving what does not concern them.”</p>
              <p className="mt-2 text-xs text-emerald">— Reported by At-Tirmidhi, declared hasan</p>
            </div>

            <h2 id="analysis" className="font-display text-3xl text-foreground">A Careful Analysis</h2>
            <p>
              Holding the evidences against the contemporary landscape, several patterns emerge. The
              concerns raised by the early scholars about negligence of the heart, dissipation of
              time, and disordered loves apply with new force to our digital condition.
            </p>

            <h2 id="response" className="font-display text-3xl text-foreground">A Believer's Response</h2>
            <p>
              The response is neither despair nor flight, but lucid engagement: build the inner life,
              guard the senses, choose deliberately, accompany those who remind you of Allah. The
              Sunnah, lived consistently, remains the practical answer to every age.
            </p>

            <h2 id="conclusion" className="font-display text-3xl text-foreground">Concluding Reflections</h2>
            <p>
              The Lens does not change; the world it examines does. May Allah grant us the eyes to
              see clearly, the hearts to act rightly, and the company of those who walk this path
              with us.
            </p>

            <div className="mt-10 flex flex-wrap gap-2 pt-6 border-t border-border">
              {post.tags.map((t: string) => (
                <span key={t} className="rounded-sm bg-secondary px-3 py-1 text-xs font-medium text-foreground/70">#{t}</span>
              ))}
            </div>

            {/* Share */}
            <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Share</span>
              {[Twitter, Facebook, Linkedin, Link2].map((Icon, i) => (
                <button key={i} aria-label="Share" className="grid h-9 w-9 place-items-center rounded-full border border-border hover:border-gold hover:text-gold transition">
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </article>

          {/* TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Contents</p>
              <ol className="mt-4 space-y-2 text-sm">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="flex gap-2 text-muted-foreground hover:text-emerald">
                      <span className="text-gold/60">{String(i + 1).padStart(2, "0")}</span>
                      <span>{t.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {/* COMMENTS */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-lg border border-border bg-card p-8">
          <div className="flex items-center gap-2 text-gold">
            <MessageCircle className="h-4 w-4" />
            <p className="text-xs uppercase tracking-[0.3em] font-semibold">Discussion</p>
          </div>
          <h2 className="mt-3 font-display text-2xl">Comments are moderated</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We welcome thoughtful, evidence-based discussion. Please be respectful — comments are
            reviewed before publication.
          </p>
          <textarea
            rows={4}
            placeholder="Share your reflection…"
            className="mt-5 w-full rounded-sm border border-border bg-background p-4 text-sm focus:outline-none focus:border-gold"
          />
          <button className="mt-3 rounded-sm bg-emerald px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-foreground hover:brightness-110">
            Submit Comment
          </button>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            <p className="section-heading">Continue Reading</p>
            <h2 className="mt-3 font-display text-3xl">Related Research</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
