import quranImg from "@/assets/quran.jpg";
import mosqueImg from "@/assets/mosque.jpg";
import calligraphyImg from "@/assets/calligraphy.jpg";
import historyImg from "@/assets/history.jpg";
import prayerImg from "@/assets/prayer.jpg";
import endTimesImg from "@/assets/end-times.jpg";
import digitalImg from "@/assets/digital.jpg";
import unseenImg from "@/assets/unseen.jpg";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: number;
  image: string;
  tags: string[];
  featured?: boolean;
  trending?: boolean;
};

export const categories = [
  { slug: "aqidah", name: "Aqidah & Belief", desc: "Foundations of Islamic creed and theology.", count: 14 },
  { slug: "shaytan", name: "Shaytan & His Deceptions", desc: "Unmasking the strategies of the cursed enemy.", count: 11 },
  { slug: "end-times", name: "Dajjal & End Times", desc: "Signs, narrations and the great trial to come.", count: 23 },
  { slug: "unseen", name: "Jinn, Sihr & The Unseen", desc: "The world beyond our perception, through revelation.", count: 17 },
  { slug: "technology", name: "Technology & Society", desc: "An Islamic lens on the systems shaping our lives.", count: 19 },
  { slug: "digital", name: "Social Media & Digital Addiction", desc: "The cost of the scroll on heart and soul.", count: 12 },
  { slug: "media", name: "Media & Entertainment", desc: "Decoding narratives we consume daily.", count: 15 },
  { slug: "psychology", name: "Islamic Psychology", desc: "Tazkiyah and the science of the self (nafs).", count: 18 },
  { slug: "ideologies", name: "Modern Ideologies", desc: "Worldviews that compete for the Muslim mind.", count: 9 },
  { slug: "warfare", name: "Spiritual Warfare", desc: "The unseen battle for the believing heart.", count: 8 },
];

export const posts: Post[] = [
  {
    slug: "dajjal-and-the-architecture-of-illusion",
    title: "Dajjal and the Architecture of Illusion",
    excerpt:
      "How the prophetic descriptions of the great deceiver illuminate the modern systems of media, finance and surveillance we live within today.",
    category: "Dajjal & End Times",
    categorySlug: "end-times",
    author: "Sh. Yusuf Al-Hakim",
    authorRole: "Senior Researcher",
    date: "June 4, 2026",
    readTime: 14,
    image: endTimesImg,
    tags: ["Dajjal", "End Times", "Media"],
    featured: true,
    trending: true,
  },
  {
    slug: "the-attention-economy-and-the-nafs",
    title: "The Attention Economy and the War on the Nafs",
    excerpt:
      "Every notification trains the lower self. A research essay on dopamine loops, infinite scroll, and what the Sunnah teaches about reclaiming our gaze.",
    category: "Social Media & Digital Addiction",
    categorySlug: "digital",
    author: "Dr. Aisha Rahman",
    authorRole: "Islamic Psychology",
    date: "May 30, 2026",
    readTime: 11,
    image: digitalImg,
    tags: ["Digital", "Nafs", "Psychology"],
    trending: true,
  },
  {
    slug: "jinn-sihr-and-the-modern-skeptic",
    title: "Jinn, Sihr and the Modern Skeptic",
    excerpt:
      "What the Quran and authentic Sunnah reveal about the unseen — and why dismissing it costs us more than we realize.",
    category: "Jinn, Sihr & The Unseen",
    categorySlug: "unseen",
    author: "Sh. Abdullah Mansour",
    authorRole: "Hadith Scholar",
    date: "May 26, 2026",
    readTime: 10,
    image: unseenImg,
    tags: ["Jinn", "Unseen", "Aqidah"],
    trending: true,
  },
  {
    slug: "shaytans-seven-strategies",
    title: "Shaytan's Seven Strategies: A Classical Framework",
    excerpt:
      "Ibn al-Qayyim's analysis of how the enemy approaches the human being — and the prophetic shields against each.",
    category: "Shaytan & His Deceptions",
    categorySlug: "shaytan",
    author: "Sh. Yusuf Al-Hakim",
    authorRole: "Senior Researcher",
    date: "May 21, 2026",
    readTime: 9,
    image: calligraphyImg,
    tags: ["Shaytan", "Tazkiyah", "Classical"],
    trending: true,
  },
  {
    slug: "islamic-response-to-secular-humanism",
    title: "An Islamic Response to Secular Humanism",
    excerpt:
      "The dominant worldview of our age, examined and answered through the lens of revelation.",
    category: "Modern Ideologies",
    categorySlug: "ideologies",
    author: "Prof. Omar Ibn Khalid",
    authorRole: "Philosophy of Religion",
    date: "May 17, 2026",
    readTime: 13,
    image: historyImg,
    tags: ["Worldview", "Philosophy", "Dawah"],
  },
  {
    slug: "ai-and-the-question-of-the-soul",
    title: "AI and the Question of the Soul",
    excerpt:
      "Can a machine think? An Islamic theology of consciousness, the ruh, and what computation cannot replicate.",
    category: "Technology & Society",
    categorySlug: "technology",
    author: "Dr. Hassan Karim",
    authorRole: "Ethics & Tech",
    date: "May 12, 2026",
    readTime: 12,
    image: mosqueImg,
    tags: ["AI", "Ethics", "Ruh"],
  },
  {
    slug: "purifying-the-heart-in-the-age-of-noise",
    title: "Purifying the Heart in the Age of Noise",
    excerpt:
      "A practical guide to tazkiyah for a generation drowning in content.",
    category: "Islamic Psychology",
    categorySlug: "psychology",
    author: "Ustadha Maryam Siddiqui",
    authorRole: "Spiritual Counsellor",
    date: "May 8, 2026",
    readTime: 8,
    image: prayerImg,
    tags: ["Tazkiyah", "Heart", "Practical"],
  },
  {
    slug: "the-minor-signs-already-among-us",
    title: "The Minor Signs Already Among Us",
    excerpt:
      "A careful survey of authentic narrations about the signs of the Hour — and what they ask of us today.",
    category: "Dajjal & End Times",
    categorySlug: "end-times",
    author: "Sh. Abdullah Mansour",
    authorRole: "Hadith Scholar",
    date: "May 3, 2026",
    readTime: 11,
    image: quranImg,
    tags: ["End Times", "Hadith", "Signs"],
  },
  {
    slug: "entertainment-and-the-shaping-of-desire",
    title: "Entertainment and the Shaping of Desire",
    excerpt:
      "Stories form people. A look at the narratives we consume and the believer they leave behind.",
    category: "Media & Entertainment",
    categorySlug: "media",
    author: "Dr. Aisha Rahman",
    authorRole: "Islamic Psychology",
    date: "April 28, 2026",
    readTime: 9,
    image: digitalImg,
    tags: ["Media", "Culture", "Tarbiyah"],
  },
];

export const featured = posts.find((p) => p.featured)!;
export const trending = posts.filter((p) => p.trending);
export const latestPosts = posts.slice(0, 6);

export const verseOfTheDay = {
  arabic: "أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخْتِلَـٰفًۭا كَثِيرًۭا",
  translation:
    "Do they not contemplate the Quran? Had it been from anyone other than Allah, they would have found much inconsistency in it.",
  reference: "Surah An-Nisa 4:82",
};

export const hadithSpotlight = {
  arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
  translation: "Actions are but by intention, and every person shall have only what they intended.",
  narrator: "Reported by Al-Bukhari & Muslim, from ʿUmar ibn al-Khattab",
};
