import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { pageHead } from "@/lib/seo";
import { PageIntro, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/resources")({
  head: () =>
    pageHead({
      title: "Recommended Reading",
      path: "/resources",
      description: "Classical works and trusted online references for further study.",
    }),
  component: Resources,
});

const books = [
  {
    title: "The Beginning and the End",
    author: "Ibn Kathir",
    desc: "Classical history through the prophetic narrations.",
  },
  {
    title: "Madarij as-Salikin",
    author: "Ibn al-Qayyim",
    desc: "The stations of the seekers: a masterwork on the path of the heart.",
  },
  {
    title: "Ihya' ʿUlum al-Din",
    author: "Imam Al-Ghazali",
    desc: "Revival of the religious sciences.",
  },
  {
    title: "Riyad as-Salihin",
    author: "Imam An-Nawawi",
    desc: "Hadith collection for the gardens of the righteous.",
  },
  {
    title: "The Lives of the Caliphs",
    author: "Various",
    desc: "Biographies of the rightly-guided successors.",
  },
  {
    title: "Signs Before the Day of Judgment",
    author: "Ibn Kathir",
    desc: "Authentic narrations on the signs of the Hour.",
  },
];

const online = [
  {
    name: "Quran.com",
    desc: "The Quran with multiple translations and tafsir.",
    url: "https://quran.com",
  },
  {
    name: "Sunnah.com",
    desc: "The major hadith collections with gradings and references.",
    url: "https://sunnah.com",
  },
  { name: "IslamQA", desc: "Answers to questions from scholars.", url: "https://islamqa.info" },
  { name: "Bayyinah", desc: "Quranic Arabic and tafsir.", url: "https://bayyinah.com" },
];

function Resources() {
  return (
    <>
      <PageIntro eyebrow="Library" title="Recommended Reading">
        Classical works and online references worth returning to.
      </PageIntro>

      <section className="container-page">
        <SectionHeading title="Books" />
        <ul className="grid gap-x-12 md:grid-cols-2">
          {books.map((b) => (
            <li key={b.title} className="border-b border-border py-6">
              <h3 className="font-display text-xl">{b.title}</h3>
              <p className="mt-0.5 text-sm font-medium text-primary">{b.author}</p>
              <p className="mt-2 text-[0.95rem] text-muted-foreground">{b.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-16">
        <SectionHeading title="Online references" />
        <ul className="grid gap-x-12 md:grid-cols-2">
          {online.map((v) => (
            <li key={v.name} className="border-b border-border">
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-6"
              >
                <span>
                  <span className="block font-display text-xl group-hover:text-primary">
                    {v.name}
                  </span>
                  <span className="mt-1 block text-[0.95rem] text-muted-foreground">{v.desc}</span>
                </span>
                <ExternalLink
                  className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
