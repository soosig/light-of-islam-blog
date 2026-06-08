import quranImg from "@/assets/quran.jpg";
import mosqueImg from "@/assets/mosque.jpg";
import calligraphyImg from "@/assets/calligraphy.jpg";
import familyImg from "@/assets/family.jpg";
import historyImg from "@/assets/history.jpg";
import prayerImg from "@/assets/prayer.jpg";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  image: string;
  tags: string[];
  featured?: boolean;
};

export const categories = [
  { slug: "quran-tafsir", name: "Quran Tafsir", count: 24 },
  { slug: "hadith-studies", name: "Hadith Studies", count: 18 },
  { slug: "islamic-history", name: "Islamic History", count: 31 },
  { slug: "seerah", name: "Seerah of the Prophet ﷺ", count: 16 },
  { slug: "islamic-finance", name: "Islamic Finance", count: 9 },
  { slug: "family", name: "Family & Relationships", count: 22 },
  { slug: "personal-development", name: "Personal Development", count: 27 },
  { slug: "daily-reminders", name: "Daily Reminders", count: 45 },
];

export const posts: Post[] = [
  {
    slug: "reflections-on-surah-al-fatihah",
    title: "Reflections on Surah Al-Fatihah: The Opening of the Heart",
    excerpt:
      "An in-depth look at the seven verses that every Muslim recites daily, and the profound wisdom they contain about our relationship with the Creator.",
    category: "Quran Tafsir",
    author: "Sh. Yusuf Al-Hakim",
    date: "May 28, 2026",
    readTime: 9,
    image: quranImg,
    tags: ["Tafsir", "Prayer", "Reflection"],
    featured: true,
  },
  {
    slug: "the-prophets-mercy",
    title: "The Mercy of Prophet Muhammad ﷺ to All Creation",
    excerpt: "Exploring how the final messenger embodied compassion in every aspect of his life.",
    category: "Seerah of the Prophet ﷺ",
    author: "Dr. Aisha Rahman",
    date: "May 24, 2026",
    readTime: 7,
    image: mosqueImg,
    tags: ["Seerah", "Mercy", "Character"],
  },
  {
    slug: "golden-age-of-islamic-science",
    title: "The Golden Age of Islamic Science and Scholarship",
    excerpt:
      "How Muslim scholars in Baghdad, Cordoba, and Cairo laid the foundations of modern science.",
    category: "Islamic History",
    author: "Prof. Omar Ibn Khalid",
    date: "May 19, 2026",
    readTime: 11,
    image: historyImg,
    tags: ["History", "Science", "Heritage"],
  },
  {
    slug: "raising-righteous-children",
    title: "Raising Righteous Children in the Modern World",
    excerpt:
      "Practical guidance from the Quran and Sunnah for parents navigating today's challenges.",
    category: "Family & Relationships",
    author: "Ustadha Maryam Siddiqui",
    date: "May 15, 2026",
    readTime: 8,
    image: familyImg,
    tags: ["Family", "Parenting", "Tarbiyah"],
  },
  {
    slug: "understanding-the-five-pillars",
    title: "Understanding the Five Pillars of Islam",
    excerpt: "A beginner-friendly introduction to the foundations of Muslim belief and practice.",
    category: "Personal Development",
    author: "Imam Bilal Ahmed",
    date: "May 11, 2026",
    readTime: 6,
    image: prayerImg,
    tags: ["Basics", "Pillars", "Foundations"],
  },
  {
    slug: "the-language-of-the-quran",
    title: "The Linguistic Miracle of the Quran",
    excerpt: "Why the eloquence of the Quran has captivated scholars across fourteen centuries.",
    category: "Quran Tafsir",
    author: "Sh. Yusuf Al-Hakim",
    date: "May 6, 2026",
    readTime: 10,
    image: calligraphyImg,
    tags: ["Quran", "Language", "Miracle"],
  },
  {
    slug: "hadith-of-intentions",
    title: "The Hadith of Intentions: Foundation of All Deeds",
    excerpt:
      "Why scholars consider this single narration to be a third of all Islamic knowledge.",
    category: "Hadith Studies",
    author: "Sh. Abdullah Mansour",
    date: "April 30, 2026",
    readTime: 5,
    image: quranImg,
    tags: ["Hadith", "Niyyah", "Foundations"],
  },
  {
    slug: "ethics-of-islamic-finance",
    title: "Ethics of Islamic Finance in a Modern Economy",
    excerpt: "How the principles of justice and shared risk shape a moral economic system.",
    category: "Islamic Finance",
    author: "Dr. Hassan Karim",
    date: "April 24, 2026",
    readTime: 9,
    image: historyImg,
    tags: ["Finance", "Ethics", "Riba"],
  },
];

export const featured = posts.find((p) => p.featured)!;
export const latestPosts = posts.filter((p) => !p.featured).slice(0, 6);

export const verseOfTheDay = {
  arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",
  translation:
    "And whoever fears Allah — He will make for him a way out.",
  reference: "Surah At-Talaq 65:2",
};
