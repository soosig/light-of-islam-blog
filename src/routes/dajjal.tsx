import { createFileRoute } from "@tanstack/react-router";
import endTimesImg from "@/assets/end-times.jpg";
import { articlesQuery } from "@/lib/posts";
import { pageHead } from "@/lib/seo";
import { StudyGuide } from "@/components/site/StudyGuide";

export const Route = createFileRoute("/dajjal")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "The Dajjal: a study guide",
      path: "/dajjal",
      image: endTimesImg,
      description:
        "The prophetic descriptions of the great deceiver, their parallels in our time, and the believer's protection.",
    }),
  component: DajjalGuide,
});

const themes = [
  {
    title: "Physical Description",
    desc: "The detailed prophetic descriptions found in Sahih al-Bukhari and Muslim.",
  },
  { title: "The Two Letters: ك ف ر", desc: "What every believer will read upon his forehead." },
  {
    title: "His Apparent Powers",
    desc: "Why what he displays is a fitnah, and how the believer recognises it.",
  },
  {
    title: "Protection of the Believer",
    desc: "Surah Al-Kahf, du'a in salah, and refuge from his trial.",
  },
  { title: "His Defeat", desc: "ʿIsa عليه السلام and the end of the great deception." },
  { title: "Lesser Dajjals", desc: "The prophetic warnings about deceivers before the Great One." },
];

function DajjalGuide() {
  const { articles } = Route.useLoaderData();
  return (
    <StudyGuide
      title="The Dajjal"
      intro="No prophet was sent except that he warned his people of the false messiah. This guide gathers the prophetic descriptions and reads them, with care, against our present age."
      scripture={{
        arabic: "مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الْكَهْفِ عُصِمَ مِنَ الدَّجَّالِ",
        translation:
          "Whoever memorises ten verses from the beginning of Surah Al-Kahf will be protected from the Dajjal.",
        source: "Reported by Muslim, from Abu Ad-Darda'",
      }}
      itemsTitle="Lines of inquiry"
      items={themes}
      numbered
      topicSlug="end-times"
      match={(a) => a.slug.includes("dajjal") || a.tags.some((t) => t.toLowerCase() === "dajjal")}
      articles={articles}
      image={endTimesImg}
    />
  );
}
