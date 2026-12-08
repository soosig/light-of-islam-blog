import { createFileRoute } from "@tanstack/react-router";
import unseenImg from "@/assets/unseen.jpg";
import { articlesQuery } from "@/lib/posts";
import { pageHead } from "@/lib/seo";
import { StudyGuide } from "@/components/site/StudyGuide";

export const Route = createFileRoute("/unseen")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "The Unseen World: a study guide",
      path: "/unseen",
      image: unseenImg,
      description:
        "Jinn, sihr, the evil eye and ruqyah: what revelation establishes about the world beyond our perception.",
    }),
  component: Unseen,
});

const topics = [
  {
    title: "The Reality of Jinn",
    desc: "Their creation, types, abilities and limits, drawn from Surah Al-Jinn and the Sunnah.",
  },
  { title: "Sihr (Black Magic)", desc: "Its reality, signs, and the prophetic ruling." },
  { title: "The Evil Eye (ʿAyn)", desc: "Its truth and the means of protection in the Sunnah." },
  {
    title: "Possession & Ruqyah",
    desc: "Authentic ruqyah, common misconceptions, and the role of the Quran.",
  },
  {
    title: "Daily Adhkar of Protection",
    desc: "The morning and evening fortresses prescribed in hadith.",
  },
  {
    title: "Common Misconceptions",
    desc: "Distinguishing what revelation establishes from cultural superstition.",
  },
];

function Unseen() {
  const { articles } = Route.useLoaderData();
  return (
    <StudyGuide
      title="The Unseen World"
      intro="Belief in the unseen (al-ghayb) is the first quality of the God-conscious named in Surah Al-Baqarah. This guide looks at what revelation tells us about the realm we cannot see, without superstition and without dismissal."
      scripture={{
        arabic: "ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ",
        translation: "Those who believe in the unseen and establish prayer.",
        source: "Surah Al-Baqarah 2:3",
      }}
      itemsTitle="Lines of study"
      items={topics}
      topicSlug="unseen"
      articles={articles}
      image={unseenImg}
    />
  );
}
