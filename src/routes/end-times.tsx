import { createFileRoute } from "@tanstack/react-router";
import endTimesImg from "@/assets/end-times.jpg";
import { articlesQuery } from "@/lib/posts";
import { pageHead } from "@/lib/seo";
import { StudyGuide } from "@/components/site/StudyGuide";

export const Route = createFileRoute("/end-times")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "End Times: a study guide",
      path: "/end-times",
      image: endTimesImg,
      description:
        "A study guide to the minor and major signs of the Hour, drawn from the Quran and authentic hadith.",
    }),
  component: EndTimes,
});

const sections = [
  {
    title: "The Minor Signs",
    desc: "Signs already manifest in the ummah, narrated by the Prophet ﷺ over fourteen centuries ago.",
  },
  {
    title: "The Major Signs",
    desc: "The ten great signs that will appear in sequence before the Hour.",
  },
  { title: "The Trial of the Dajjal", desc: "The greatest trial humanity will face." },
  {
    title: "The Descent of ʿIsa عليه السلام",
    desc: "Authentic narrations on the return of the Messiah, son of Maryam.",
  },
  { title: "Ya'juj and Ma'juj", desc: "The barrier, the breach, and what the texts establish." },
  {
    title: "The Sun from the West",
    desc: "When repentance is no longer accepted: a sign and a warning.",
  },
];

function EndTimes() {
  const { articles } = Route.useLoaderData();
  return (
    <StudyGuide
      title="End Times"
      intro="Source-based study of the signs of the Hour: what has come to pass, what is yet to come, and how the believer prepares."
      scripture={{
        arabic: "ٱقْتَرَبَتِ ٱلسَّاعَةُ وَٱنشَقَّ ٱلْقَمَرُ",
        translation: "The Hour has drawn near and the moon has split.",
        source: "Surah Al-Qamar 54:1",
      }}
      itemsTitle="Lines of study"
      items={sections}
      numbered
      topicSlug="end-times"
      articles={articles}
      image={endTimesImg}
    />
  );
}
