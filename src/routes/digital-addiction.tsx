import { createFileRoute } from "@tanstack/react-router";
import digitalImg from "@/assets/digital.jpg";
import { articlesQuery } from "@/lib/posts";
import { pageHead } from "@/lib/seo";
import { StudyGuide } from "@/components/site/StudyGuide";

export const Route = createFileRoute("/digital-addiction")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "Digital Awareness: a study guide",
      path: "/digital-addiction",
      image: digitalImg,
      description:
        "What the attention economy does to the heart, and practical guidance from the Sunnah for reclaiming attention.",
    }),
  component: Digital,
});

const practices = [
  {
    title: "Begin with remembrance",
    desc: "Pray Fajr and start the day with His remembrance, not the feed.",
  },
  { title: "Trade an hour", desc: "Replace one hour of scrolling with one juz of Quran." },
  { title: "Restore the night", desc: "Keep the phone outside the bedroom." },
  {
    title: "Make room for silence",
    desc: "Sit in silence for ten minutes a day and let the heart breathe.",
  },
  {
    title: "Curate your teachers",
    desc: "Every account you follow is a teacher. Choose them deliberately.",
  },
  { title: "Ask for help", desc: "Make du'a for the strength to leave what does not concern you." },
];

function Digital() {
  const { articles } = Route.useLoaderData();
  return (
    <StudyGuide
      title="Digital Awareness"
      intro="What the attention economy is doing to the believing heart, and what the Sunnah offers in return."
      scripture={{
        arabic: "مِنْ حُسْنِ إِسْلَامِ ٱلْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ",
        translation:
          "Part of the excellence of a person's Islam is leaving what does not concern him.",
        source: "Reported by At-Tirmidhi",
      }}
      itemsTitle="Six practices for reclaiming attention"
      items={practices}
      numbered
      topicSlug="digital"
      match={(a) => a.tags.some((t) => t.toLowerCase() === "digital")}
      articles={articles}
      image={digitalImg}
    />
  );
}
