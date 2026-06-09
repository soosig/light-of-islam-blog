import quranImg from "@/assets/quran.jpg";
import mosqueImg from "@/assets/mosque.jpg";
import calligraphyImg from "@/assets/calligraphy.jpg";
import historyImg from "@/assets/history.jpg";
import prayerImg from "@/assets/prayer.jpg";
import endTimesImg from "@/assets/end-times.jpg";
import digitalImg from "@/assets/digital.jpg";
import unseenImg from "@/assets/unseen.jpg";
import transhumanismImg from "@/assets/transhumanism.jpg";
import changingCreationImg from "@/assets/changing-creation.jpg";
import pornographyImg from "@/assets/pornography.jpg";
import educationImg from "@/assets/education.jpg";

export type ContentBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quran"; arabic?: string; translation: string; reference: string }
  | { type: "hadith"; arabic?: string; translation: string; source: string }
  | { type: "quote"; text: string; source?: string };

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
  body?: ContentBlock[];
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

const transhumanismBody: ContentBlock[] = [
  { type: "h2", text: "Introduction" },
  { type: "p", text: "Transhumanism is a philosophical movement that advocates the transformation of the human condition by developing and making widely available sophisticated technologies able to greatly modify or enhance human intellect or physiology." },
  { type: "p", text: "The bold vision of this movement is singularity — a point in the near future when technology will be changing so rapidly that we will have to enhance ourselves with artificial intelligence to keep up, and it is supposed to be the dawning of a new civilization in which we will no longer be dependent on our physical bodies and will be thousands of times more intelligent than what we are now." },
  { type: "p", text: "Human aging and illness will be reversed, world hunger and poverty will be solved, and we will ultimately eliminate death. Once you hear such a thing, the following questions come to mind:" },
  { type: "list", items: [
    "Should we believe in this idea?",
    "Is the ultimate vision of transhumanism possible at all, or is it just an over-optimistic theory depicted by scientists?",
    "Is it propaganda to further the agendas of the system?",
  ]},
  { type: "h2", text: "A Real Project — Not Speculation" },
  { type: "p", text: "Before answering these questions, understand that this is a real project going on. There are people around the world today, working on this project — people who are dedicated to it, from national leaders and military leaders to academia, to the world's most famous philosophers and scientists. They are committed to this project as the fulfilling of the next step in human evolution." },
  { type: "p", text: "It was once noticed at the Toronto airport that there was an HSBC bank billboard saying, \"In the future, your DNA will be your data.\" How many people were troubled by seeing that? These billboards were all over the place. A new world is coming. They had a picture of a fly with cameras for eyes." },
  { type: "p", text: "Where is democracy? Who is voting on whether to give flies camera eyes or not? This is like letting Dr. Frankenstein loose on the world, and it is being funded by NASA, Google, and billionaires who want to download information — it is this move toward a hybrid human being where technology merges with biology." },
  { type: "p", text: "Their aim, as they say, is to brain-machine-interface mankind with strong artificial intelligence systems. They are going at germ-line genetic level to permanently undo the DNA in humans and to create a superior model. Are these aims achievable? How far can transhumanism really go?" },
  { type: "h2", text: "What Is Possible and What Is Delusion" },
  { type: "p", text: "Since it is a philosophical movement, most of its ideas are based on optimistic speculations. Some of the ideas are possible but not everything they say is correct. For example, they can transplant some devices in a person's body to help him go about his routine affairs, but things like eliminating death and uploading one's memory and consciousness onto devices in order to live forever in a state of virtual reality is something that is totally impossible." },
  { type: "p", text: "Most of those behind this project know they cannot have access to eternal life in this world, but they intentionally propose these kinds of attractive ideas for two reasons:" },
  { type: "list", items: [
    "To create a mindset among the people to reject the existence of God and to think that they themselves can become gods if they reach this point of singularity.",
    "To keep you busy with these ideas so that you don't notice the real agendas going on at the background of this movement.",
  ]},
  { type: "h2", text: "The Architects: Eugenics in a New Suit" },
  { type: "p", text: "This movement does not only cover advancements in Artificial Intelligence but also deals with other facets related to the alteration of the human race — vaccination, food manipulation (GMOs), genetic engineering of human embryos, and so on. They use genetics, robotics, artificial intelligence, nanotechnology, synthetic biology, and neuropharmacology to reach their goals." },
  { type: "p", text: "Transhumanism was originally founded in the 1950s by a top eugenicist of the New World Order, Julian Huxley, and the Rockefeller Foundation, as a brand name for the pseudoscience of Eugenics. Julian Huxley was the grandson of Thomas Henry Huxley — an English biologist known as \"Darwin's Bulldog\" for his advocacy of the Theory of Evolution. Huxley established transhumanism as the supposed next step in human evolution; on the other side, there is a strong connection between transhumanism and Raelism, the alien-creation cult." },
  { type: "p", text: "Raelism believes that human beings were created by aliens with advanced technology, and that in the near future we can access the same technology to become immortal, super-intelligent and super-powerful. This is exactly what the scientists and spiritual leaders of the transhumanist movement say. The reason transhumanism, Darwinism and Raelism are inter-related is that they are all promoted by the same network." },
  { type: "h2", text: "The Goals Behind the Curtain" },
  { type: "p", text: "It has attracted serious investors like DARPA, the CIA, Google, Amazon and other important institutions. There are multiple evil goals they want to accomplish through this project." },
  { type: "p", text: "First — improve military technologies. DARPA budgets millions for the blueprint of bio-design: the creation of a new synthetic form of life that will be militarized and, according to DARPA's own language, immortal. Second — break privacy and apply more control on society. Every step in the evolution of technology is a part of transhumanism. They do not suffice with external devices; they want you to implant a device inside your body and carry it as a part of yourself." },
  { type: "p", text: "For illustration: in Sweden, an estimated 5,000 out of 12.5 million people have had microchips implanted under their skin. An article in Futurism (December 2019) claimed that an invisible quantum-dot tattoo could be used to ID vaccinated children." },
  { type: "h2", text: "The Denial of the Soul" },
  { type: "p", text: "The third goal is to deny the existence of the soul and of God. The whole concept of transhumanism is built on a materialistic worldview — its followers do not believe in the soul, which is reflected in their immortality claims. They have two main arguments." },
  { type: "p", text: "The first is biological: that as long as the body functions, you are alive — so aging is a disease, and at some point we will reverse the aging process and live indefinitely. The second is cybernetic immortality: the consciousness of people will be downloaded into computers so they can live forever inside a virtual reality even though the body dies." },
  { type: "p", text: "Do you see how they indoctrinate people to believe the soul does not exist, and that they can be eternally alive? Those at the top tiers know it is impossible to dodge death; they just insert these ideas into the minds of youth who are not equipped with enough knowledge to deal with it, causing them to leave their faith in God by accepting these delusory ideas." },
  { type: "h2", text: "Changing the Creation of Allah" },
  { type: "p", text: "The fourth evil goal is to cause immorality and change people's behavior. The most famous scientists, futurists, genetic engineers and philosophers gathered at the GF2045 International Conference at Lincoln Center to discuss a new strategy for human evolution. Strangely, some members of this movement were spiritual leaders — they don't only work on altering the physical aspect of a human being, but also the spiritual aspect. That's why they talk about genotype and phenotype modification." },
  { type: "p", text: "Genotype is the set of inherited genes; phenotype is the composite of observable traits and behaviors. So by modification of these two, they not only change physiology — they also change behavior: how we talk, walk, react to our environment." },
  { type: "p", text: "They normalize immoral values in the name of entertainment. They made these things so normal that even some Muslims consider them as entertainment. This is because Iblees is very much committed to destroying people's souls and he sends his army to attack from every possible side. He made this promise to Allah Almighty." },
  { type: "quran", arabic: "وَلَأُضِلَّنَّهُمْ وَلَأُمَنِّيَنَّهُمْ وَلَآمُرَنَّهُمْ فَلَيُبَتِّكُنَّ آذَانَ الْأَنْعَامِ ۖ وَلَآمُرَنَّهُمْ فَلَيُغَيِّرُنَّ خَلْقَ اللَّهِ", translation: "And I will surely mislead them, and I will arouse in them desires, and I will command them so they will slit the ears of cattle, and I will command them so they will change the creation of Allah.", reference: "Surah An-Nisa 4:119" },
  { type: "h2", text: "Engineering a New Morality" },
  { type: "p", text: "This agenda is being discussed in all the great universities — Oxford, Stanford and others. Spiritual leaders are convincing their followers to accept Raelian beliefs even while pretending to be Christian, Jewish or Buddhist." },
  { type: "p", text: "Furthermore, this agenda will give rise to homosexuality. Brookings Institute — a key research centre on transhumanism — is writing the Future of the Constitution Series. In Articles 9 and 10 they discuss the near future of genetically engineered homosexual communities. They are working on the sexual modification of embryos through gene editing." },
  { type: "p", text: "A study by Maxwell Mehlman and his team of law professors used human subjects to establish tests for genetic modification of mankind as a part of the next step in evolution." },
  { type: "p", text: "Other tools include GMOs and processed foods. Their long-term side effects include early puberty in children (awakening sexual desire at an early age) and hormonal imbalance (leading in some cases to sexual disorder). On the other side, they work on the psyche through media. So by genetic modification (genotype) they try to push physiology toward homosexuality, and through social media they push behaviour (phenotype) toward the same." },
  { type: "h2", text: "What Will We Pass On?" },
  { type: "p", text: "Do you see how they want to prepare your mind and body to accept these Satanic agendas? For a moment, think about your next generation, and imagine what happens to them if you don't teach them about moral values, and if you don't make them aware of these agendas." },
];

const changingCreationBody: ContentBlock[] = [
  { type: "h2", text: "The Devil's Promises" },
  { type: "p", text: "Satan promised God four things. Firstly, he said that he will lead the human beings astray. You look at most of humanity today, and instead of becoming the servants of ar-Rahman, they have become the servants of Shaytan." },
  { type: "p", text: "Then he said that he will give humanity false passions and desires. You can broadly define these in two categories: one is your carnal desires — desires for the flesh. Today's society is a sex-driven, sex-made society that promotes sex as long as you have safe sex." },
  { type: "p", text: "According to them, it's a physical thing; while as per Islamic epistemology, it's a spiritual thing. When a husband comes to his wife, he prays to Allah Almighty to safeguard the child — the Muslim scholars say this is the first right of the child." },
  { type: "p", text: "This is in stark contrast with today's society, where there is supposed to be something seriously wrong with you if you haven't lost your virginity by the age of 16. Out of the seven categories of people who will be under the shade of God's throne on the Day of Judgement is a young man who grew up in the worship of Allah ʿAzza wa Jall." },
  { type: "h2", text: "The Second Promise: Worldly Aspirations" },
  { type: "p", text: "The Devil will delude you into succumbing to the false aspirations of this worldly life. He will make the dunya the purpose of your life. Not only that, but he won't even give you time to reflect on the actual purpose of your existence." },
  { type: "p", text: "They give you your TV videos, video sets, DVDs, satellite channels so that you have more channels than you can even count. Then they give you your camera phones and voice-activated mobile phones. Then they give you the internet, and the internet on your mobile phones, just like the posters say: \"You can shop till you drop… dead.\"" },
  { type: "p", text: "When you drop dead, the same Devil will say: \"Don't blame me. Blame yourself. I called you and you obliged.\" You will be suckered like the billions who were suckered before you. Allah ʿAzza wa Jall tells us not to forget our portion of dunya — and Imam al-Qurtubi said that your portion of dunya is your shroud, the only thing you take from this world." },
  { type: "h2", text: "The Third Promise: Slitting the Ears of Cattle" },
  { type: "p", text: "The third promise of Satan was that he would command the human beings to slit the ears of cattle. The reference here is to a superstitious Arabian custom: it was customary among the Arabs, after an animal had given birth to five or ten young, to slit her ears and let her go in the name of their deity; they considered it forbidden to put her to any work. Likewise, the male camel that had caused the birth of ten camels was consecrated to some deity. The slitting of ears symbolized the consecration." },
  { type: "h2", text: "Modern Manifestations" },
  { type: "p", text: "This means that a time will come when the Devil will tell man to disfigure his creation. Today's society is a consumer society where they try to create chickens without feathers. Recently in Switzerland, they found a fruit fly and from it isolated a gene which they dubbed eyeless — and wherever they injected that gene, an eye would grow. This is man playing with the creation of Allah ʿAzza wa Jall." },
  { type: "p", text: "It doesn't stop there. You look at those who reached the pinnacle of success. Take Michael Jackson. God gave him a handsome personality, but he was deluded by his worldly success and thought there must be more contentment out there. The only time you can really have contentment is when you recognise your creation. He started playing with his features and disfigured himself to a point where he didn't even look like a human being anymore." },
  { type: "h2", text: "The Fourth Promise: Changing the Creation" },
  { type: "p", text: "The fourth promise was that he would command the people to change the creation of Allah. The traditional interpretation was to shave the beard or pluck the eyebrows. However, because the Book of God Almighty transcends time and space, it is relevant for all eras. Today it relates to our genetically modified foods. This is changing the normal process." },
  { type: "p", text: "When they take the antifreeze gene from the Arctic fish and inject it into our tomatoes so they have a longer shelf life — this is playing with the creation of Allah ʿAzza wa Jall, because fish don't have a relationship with tomatoes." },
  { type: "p", text: "Worse than that is the man who comes on television and says he is a woman trapped in the body of a man, and vice versa. This is tampering with God's creation. What could be a bigger change than that?" },
  { type: "p", text: "On an annual basis, billions of dollars are spent on television shows and social media to promote these things in our society. Iblees and his demonic army are using every second to delude people, eliminate their moral values, and encourage them to change the creation of Allah — changing it in a manner that human beings end up resembling animals." },
  { type: "h2", text: "Statistics and Trends" },
  { type: "p", text: "The desire to alter physical appearance has become a major global phenomenon. According to the International Society of Aesthetic Plastic Surgery, more than 34 million cosmetic procedures (surgical and non-surgical combined) were performed worldwide in 2023 — including over 15 million surgical procedures and nearly 19 million non-surgical procedures such as Botox and dermal fillers." },
  { type: "p", text: "The cosmetic surgery industry is valued at over $70 billion globally and is projected to continue growing. In addition, surveys indicate that tattoos have become increasingly common, with approximately 30–40% of adults in several Western countries reporting that they have at least one tattoo." },
  { type: "p", text: "Advances in biotechnology have likewise transformed humanity's ability to alter living organisms. More than 190 million hectares of genetically modified crops are cultivated worldwide. It is estimated that over 70% of processed foods in some countries contain ingredients derived from genetically modified crops. Modern gene-editing technologies such as CRISPR have enabled scientists to modify DNA with unprecedented precision." },
  { type: "h2", text: "The Quran and Sunnah — The Path Back" },
  { type: "p", text: "Do you still think that all of these things are just for fun? The Devil laughs at you when you let his promises come true. He wants the children of Adam to be lower than animals in rank. That's why he convinces people to change their appearance and follow their carnal desires." },
  { type: "p", text: "Don't think that the Devil has some mysterious force which makes him able to delude you. He is at the top of the system, and there are people who run his plans and the society follows them. It's as simple as that. Keep yourself and your children far from his traps and teach your family moral values and nurture them with the Book of Allah." },
  { type: "p", text: "Prophet Muhammad ﷺ said that the Quran is a thing which passes verdict between you, which differentiates between right and wrong. If you take it as a jest, then remember the words of the Prophet ﷺ when he said: \"Whoever seeks guidance in other than the Book of Allah, because of arrogance, because he believes that his guidance lies in some other philosophy — then Allah will break his neck.\"" },
  { type: "quran", arabic: "كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِالْمَعْرُوفِ وَتَنْهَوْنَ عَنِ الْمُنكَرِ وَتُؤْمِنُونَ بِاللَّهِ", translation: "You are the best nation produced for mankind. You enjoin what is right and forbid what is wrong and believe in Allah.", reference: "Surah Aali ʿImran 3:110" },
  { type: "h2", text: "Conclusion" },
  { type: "p", text: "For other people, other philosophies and ideologies might work — but for the Muslims, nothing other than Islam will work. The only time the Muslims had respect was when they held on to the religion of Allah ʿAzza wa Jall. The day they turned away from Islam, God Almighty turned away from them." },
  { type: "p", text: "Until we realise that the problem we have today is because we have turned away from Allah, and until we go back to the Quran and the Sunnah, nothing will get better. We look for remedies elsewhere other than where we should — and this is exactly and precisely why we are in a sick and sorry state." },
  { type: "p", text: "Aren't we sick today? Aren't the minds of the youth confused? Mainstream society has many impulses. It will pull you in many directions, and the more directions you go in, the more confused you will be. The only remedy for sea-sickness is coming up to the top deck and seeing something totally straight like the horizon — then all the confusion is removed. Your ultimate guides in this world are the Quran and the Sunnah. Don't be deceived." },
  { type: "quran", arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", translation: "Indeed, it is in the remembrance of God that the heart finds rest.", reference: "Surah Ar-Raʿd 13:28" },
];

const pornographyBody: ContentBlock[] = [
  { type: "h2", text: "The Neurological and Psychological Mechanisms of Addiction" },
  { type: "p", text: "The downhill slide of addiction often begins under a dangerous illusion: the individual believes that their private actions are harmless and affect no one else. What they fail to realise is that they are the primary victim of their own behaviour, slowly descending into a psychological and spiritual trap. This particular form of dependence is uniquely perilous because it is entirely unrestricted and instantly accessible on modern mobile devices. The multi-trillion-dollar pornography industry deliberately profits by designing an agenda to transform every man, woman, and child into a regular consumer of filth." },
  { type: "p", text: "This commercialised exploitation functions by hooking the human brain through a predictable, destructive neurological cascade. When an individual consumes this material, visual signals instantly trigger an overwhelming flood of natural neurochemicals, overloading the brain with massive surges of dopamine, serotonin, epinephrine, and oxytocin. Over time, the brain adapts to this unnatural overload by building chemical tolerance." },
  { type: "p", text: "The standard media that once provided an initial rush loses its potency, forcing the individual to seek out increasingly hardcore and extreme versions just to achieve the same biochemical high. Eventually, the brain dependency literally rewires the neural pathways to perceive this hyper-stimulated state as normal, rendering the individual completely unable to function without it. This mechanical process of tolerance, escalation, and functional dependency mirrors the exact neurological architecture seen in severe chemical substance abuse, such as cocaine and heroin addiction." },
  { type: "p", text: "Psychologically, it traps users in an intense cycle of guilt, anxiety, and deep depressive states. The cultural critic Chris Hedges captured this dehumanising effect:" },
  { type: "quote", text: "Pornography is about the total commercialization of human beings… It teaches us that human beings are objects to be used, abused, and discarded.", source: "Chris Hedges" },
  { type: "p", text: "The psychological toll of this addiction creates a profound sense of isolation, trapping the individual in a private cycle of shame that distances them from their family, their community, and their own moral values." },
  { type: "h2", text: "Global Statistics" },
  { type: "p", text: "The global financial scale of the pornography industry is immense, with conservative estimates placing its annual revenue between $13 billion and $97 billion globally. This massive financial engine is driven by an unprecedented volume of digital traffic; a single major adult website can record over 28.5 billion visits per year — roughly 81 million visits per day." },
  { type: "p", text: "That pipeline translates to roughly 30,000 internet users actively viewing explicit content every single second. The societal damage inflicted by this pervasive exposure is profound and begins at an increasingly early age — the average age of a child's first exposure to online pornography is now just 11 years old." },
  { type: "p", text: "Furthermore, 9 out of 10 youth between the ages of 8 and 16 have been exposed to explicit material online. This consumption pipeline creates a severe public health crisis by fuelling a dark global underbelly of human exploitation, where roughly 80% of all systemic human trafficking cases are driven directly by the demands of the commercial sex industry." },
  { type: "p", text: "The psychological damage to relationships is equally severe; statistics reveal that approximately 30% of pornography addicts are women — a rapidly growing demographic — and the habit is cited as a leading cause of marital breakdown and sexual dysfunction, such as psychological impotency, among young adults." },
  { type: "h2", text: "Theological Implications and Societal Impact" },
  { type: "p", text: "Beyond the physical rewiring of the brain, the spiritual reality of consuming this material is devastating to the human soul. Many individuals find ways to justify their habits, believing that as long as they are not physically harming another person, their private viewing remains acceptable." },
  { type: "p", text: "In reality, this habitual exposure hollows out the inner spirit, leaving the heart entirely devoid of spiritual depth during prayers. When the spiritual heart becomes heavily hardened by the continuous consumption of filth, a person can no longer find genuine humility or shed tears during prayer." },
  { type: "p", text: "It degrades human perception, stripping away the natural capacity for respect and replacing it with an animalistic worldview where other human beings are viewed merely as walking pieces of flesh. This chronic over-stimulation manifests in a severe inability to lower one's gaze." },
  { type: "p", text: "Historically and mystically, the roots of obscenity are bound to ancient perversions, where occult practices and pagan temple rites deliberately utilised explicit imagery to commune with dark entities like jinn. Entering the hypnotic, hyper-focused state of consciousness induced by explicit media leaves an individual highly suggestible and spiritually vulnerable, creating a gateway for negative entities that feed on sexual perversion — a form of modern, tech-driven ritualism." },
  { type: "p", text: "Despite societal denial, analytical internet search data reveals that explicit queries are heavily prevalent globally, with several prominent Muslim-majority nations frequently outnumbering Western nations in per-capita searches — highlighting a severe, unaddressed crisis within the global community." },
  { type: "h2", text: "The Islamic Stance" },
  { type: "p", text: "This behavioural enslavement represents a profound spiritual warning highlighted within Islamic theology. The Prophet Muhammad ﷺ warned that when the tribulation of the Antichrist appears, individuals who consider themselves firm believers will approach him and inadvertently become his followers because of the overwhelming array of carnal appetites, base desires, and illicit doubts he brings." },
  { type: "quran", arabic: "أَفَرَأَيْتَ مَنِ اتَّخَذَ إِلَٰهَهُ هَوَاهُ", translation: "Have you seen the one who takes his desires as his god?", reference: "Surah Al-Furqan 25:43" },
  { type: "p", text: "Elevating physical lusts above divine boundaries creates a form of internal idolatry that directly compromises a believer's faith. While Islamic jurisprudence enforces severe public legal punishments for producing, distributing, or commercialising explicit and obscene materials to safeguard the moral fabric of society, the Quranic warnings focus heavily on the strict accountability of the individual before God." },
  { type: "quran", arabic: "إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا", translation: "Indeed, the hearing, the sight, and the heart — about all those, one will be questioned.", reference: "Surah Al-Isra 17:36" },
  { type: "quran", arabic: "كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم مَّا كَانُوا يَكْسِبُونَ", translation: "No! Rather, the stain has covered their hearts because of what they used to earn.", reference: "Surah Al-Mutaffifin 83:14" },
  { type: "quran", arabic: "قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ ۚ ذَٰلِكَ أَزْكَىٰ لَهُمْ", translation: "Tell the believing men to lower their gaze and protect their private parts. That is purer for them. Indeed, Allah is Acquainted with what they do.", reference: "Surah An-Nur 24:30" },
  { type: "h2", text: "Actionable Strategies for Recovery" },
  { type: "p", text: "For those who recognise the weight of this habit and experience a desire to reform, the path to recovery requires active, structured intervention. The initial step is educational and cognitive: an individual must actively study the destructive impact of explicit media on the physical brain, marital intimacy, and spiritual standing, while consciously reflecting on the spiritual deficit they are accumulating." },
  { type: "p", text: "Recognising the exact triggers that prompt these episodes is vital to uncovering and addressing the root cause of the behaviour. When the choice to seek repentance is made, it must be executed immediately without procrastination, paired with sincere supplication for divine assistance." },
  { type: "p", text: "Practical environmental boundary-setting is critical to sustaining this choice; individuals must entirely purge explicit files and images from their laptops and smartphones, unfollow any digital pages that act as a gateway, and systematically terminate social relationships with peers who encourage or facilitate the habit." },
  { type: "p", text: "Loneliness and prolonged idleness are the primary states wherein temptation manifests, making it essential to eliminate isolation by removing bedroom door locks, keeping computer screens entirely in open family areas, and organising structured, productive daily schedules." },
  { type: "p", text: "Managing the physical urges involves understanding that a standard wave of temptation operates in a distinct biological cycle that builds to a peak and naturally subsides within thirty minutes; recognising this brief timeline allows an individual to consciously outlast the urge." },
  { type: "p", text: "Finally, one must never fall into the arrogant trap of assuming they have grown strong enough to view suggestive content without slipping back into active addiction — nor should parents assume their children are too young to be exposed. Vigilant monitoring of devices and delaying smartphone ownership for youth remain essential protective measures in a highly digital world." },
  { type: "h2", text: "Conclusion" },
  { type: "p", text: "The path to recovery is a structured, long-term process of cognitive and neurological rehabilitation that demands absolute dedication. Neurological data offers hope: the human brain possesses neuroplasticity — the ability to heal and forge healthy neural pathways once the toxic stimulus is entirely removed. The biological urge operates in a predictable wave that builds to a peak and naturally decreases in less than 30 minutes, meaning recovery relies heavily on learning to consciously outlast these brief windows." },
  { type: "quote", text: "Most powerful is he who has himself in his own power.", source: "Seneca" },
];

const educationBody: ContentBlock[] = [
  { type: "h2", text: "Introduction" },
  { type: "p", text: "Education is universally hailed as the definitive key to success — a sacred vehicle designed to make us aware of the vast repositories of knowledge, critical skills, and ethical frameworks that have shaped human civilisation. We engage with it fundamentally because it helps us uncover the true purpose of our existence, enabling us to progress, evolve, and develop our inner potential." },
  { type: "p", text: "However, a profound crisis looms over the contemporary landscape: today's education system is fundamentally not designed to let you reach real, authentic success. Instead, it systematically manufactures a superficial illusion of growth, giving you the comforting feeling that you are actively learning while in reality it aggressively narrows your perception of reality to a highly restricted, managed scope." },
  { type: "p", text: "This constriction is entirely intentional. One of the most historically effective ways to control a society is to systematically deprive its people of their free-thinking ability, deliberately denying them any opportunity to think outside the box. The modern mass education system was not built by humanists or philosophers; it was established and heavily structured by influential nineteenth-century industrial businessmen whose explicit goal was to institutionalise the rest of society." },
  { type: "p", text: "They sought to turn human beings into highly skilled, obedient workers engineered to operate their expanding factories, offices, and corporate subnets. To achieve this, they meticulously structured schools to produce mindless, compliant workers rather than free-minded, independent thinkers." },
  { type: "quote", text: "We must build a system where we take children away from their parents at least five days a week, all day long, starting at the fragile ages of four and five, and maintain absolute control of their minds until they are seventeen or eighteen." },
  { type: "p", text: "This is precisely what happens globally today. It is called the modern education system, but its true sociological mechanism is institutionalised indoctrination. To maintain this absolute control, the system deploys a series of highly calculated methodologies designed to break human originality." },
  { type: "h2", text: "1. Behavioural Conditioning over Enlightenment" },
  { type: "p", text: "The system intentionally expends massive amounts of classroom time and systemic energy on rigid behavioural conditioning rather than actual teaching. Behavioural conditioning means using tightly enforced rules, rewards, and punishments to deliberately mould a student's internal thoughts, feelings, and overt behaviours. The overwhelming majority of school rules are entirely unnecessary for genuine intellectual development; rather, they are engineered to make students feel inherently powerless, compliant, and structurally subdued. This is not about improving the learning environment — it is about establishing absolute control." },
  { type: "h2", text: "2. The Weaponisation of Intergenerational Debt" },
  { type: "p", text: "The system ensnares young people up to their necks in massive, inescapable financial debt before they even understand how macroeconomic systems operate. Young scholars spend the most productive decades of their adult lives paying off exorbitant student loans, completely trapped under financial anxiety. They sacrifice their youth and peace of mind just to be heavily programmed with a corporate system's highly sanitised version of historical events, economics, and science." },
  { type: "h2", text: "3. The Unspoken School Curriculum" },
  { type: "p", text: "Through continuous exposure, students are forced to internalise a devastating, unspoken checklist that dictates how to survive in the corporate world:" },
  { type: "list", items: [
    "Truth comes exclusively from authority.",
    "Intelligence is defined merely as the ability to remember and repeat.",
    "Accurate memory and mindless repetition are highly rewarded.",
    "Non-compliance, original thought, and structural dissent are severely punished.",
    "Conformity — both intellectual and social — is the only path to validation.",
  ]},
  { type: "quote", text: "The aim of public education is not to spread enlightenment at all; it is simply to reduce as many individuals as possible to the same safe level, to breed a standard citizenry, to put down dissent and originality.", source: "H. L. Mencken" },
  { type: "p", text: "This bleak assessment is thoroughly backed by empirical data. A landmark psychological study conducted at the College of William & Mary in Virginia tracked personality and cognitive changes as children progressed through the formal schooling system. The researchers uncovered a massive, statistically devastating decline in creativity over time." },
  { type: "p", text: "The data proved that as children spend more years inside the traditional educational machine, they become significantly less emotionally expressive, less energetic, less talkative, and less verbally articulate. They show a marked decrease in humour, imagination, unconventional thinking, liveliness, and raw passion. Crucially, the study found that schooling actively destroys a child's perceptiveness — rendering them far less apt to connect seemingly irrelevant dots, less capable of cognitive synthesis, and deeply unlikely to look at a complex problem from an original angle." },
  { type: "h2", text: "Fragmented Knowledge and the Illusion of Intelligence" },
  { type: "p", text: "The modern education system achieves this cognitive flattening by deliberately structuring textbooks and curricula to be as fragmented and disconnected as humanly possible. Knowledge is strictly compartmentalised into isolated, unrelated chunks. Students are trained to memorise specific facts within each separate chunk just long enough to solve immediate homework problems or pass standardised tests." },
  { type: "p", text: "However, because these pieces are never allowed to melt together in their minds, students are entirely deprived of a comprehensive \"big picture.\" They never develop the deeply intuitive understanding of a subject that is absolutely mandatory if one wishes to use ideas in truly original, disruptive ways. Consequently, students become highly skilled at executing tasks only in the exact manner they were explicitly taught. They lose the fundamental human ability to innovate." },
  { type: "p", text: "This is precisely how the sausage machine operates, turning bright, creative children into programmable robots who execute their corporate jobs without ever asking questions." },
  { type: "p", text: "When you look closely at the profound boredom that suffocates modern education — when you observe the sheer exhaustion on the faces of students carrying their bags to school — the root cause becomes undeniable. They are trapped in a state of chronic alienation because they are constantly wondering: Why am I studying this? What is this for? What is the overarching purpose of all this friction?" },
  { type: "h2", text: "The Obsolescence of the Modern University" },
  { type: "p", text: "It is telling that the most legendary innovators of the modern tech era checked out of this system early on. Figures like Bill Gates and Steve Jobs dropped out of elite universities because they recognised early that the institutional assembly line was actively misaligned with practical execution and real-world wealth creation." },
  { type: "p", text: "Today, even leading tech CEOs and industry founders are openly encouraging students to bypass traditional college degrees, promoting open-source learning platforms and portfolio-based validation. They recognise that the vast majority of what students are forced to learn in university classrooms has zero real-world application and fails to provide genuine, high-tier vocational readiness." },
  { type: "p", text: "Consider a famous observation by Alfred North Whitehead, one of the greatest mathematicians and philosophers of the 19th and 20th centuries. Whitehead noted that the single most important, globally impactful form of mathematics in the modern world is statistics. Statistical models determine economics, automated marketing algorithms, and national policies. Yet this incredibly vital tool is barely touched in high school, despite the fact that a junior high student could easily master its core concepts." },
  { type: "p", text: "Instead, students are forced into years of abstract geometry and algebra without any context, left sitting at their desks wondering: What does this mean? Why am I doing this? Why should I care what 2x + 3x equals? There is no overarching meaning communicated, because there is no longer a coherent educational philosophy driving the curriculum." },
  { type: "p", text: "Historically, every single one of these subjects possessed deep, transformative meaning. Consider the classic framework of the \"Liberal Arts.\" If you ask the average modern recipient of a Bachelor of Arts degree to define the \"arts\" they are supposedly a master of, they will look at you blankly. They are entirely unaware that the word \"arts\" originates from an ancient root meaning \"tool.\" It shares its linguistic origin with words like armour and army — representing weaponry and defence. The word arithmetic stems from ars metrica, meaning \"the tool to measure by.\"" },
  { type: "p", text: "Therefore, the classical Liberal Arts were literally defined as liberating tools — intellectual weaponry engineered specifically to free the human mind from inherent prejudices, cognitive biases, and superficial conditioning. The Liberal Arts stood in stark contrast to the \"Servile Arts\" (vocational training), which were merely mechanical tasks learned to earn a basic livelihood." },
  { type: "p", text: "Tragically, the modern university has completely abandoned its liberating mission. It has transformed entirely into a hyper-monetised engine of the servile arts. It is no longer a sacred sanctuary dedicated to the pursuit of truth; it has become a transactional market dedicated exclusively to the pursuit of money." },
  { type: "h2", text: "The Single Path and Left-Brained Imprisonment" },
  { type: "p", text: "The modern system enforces its dominance by hammering a rigid, single path through life into the minds of youth. It is a linear script constantly chanting: Go to high school, get your diploma, secure your university degrees, do your master's, and find a stable corporate job. The system fiercely dictates that if you do not follow this exact sequence, you are an absolute failure. Parents are weaponised by this narrative, scolding creative children who wish to step off the track, telling them they are \"crazy\" or threatening to disown them for refusing to enter the machine." },
  { type: "p", text: "When students object, claiming, \"But I won't get a good job if I don't go to university,\" they ignore the stark reality that millions of over-qualified university graduates are currently packing shelves in supermarkets worldwide. Human beings possess an innate, God-given creative ability to build an original life, design independent platforms, and achieve financial sovereignty without processing themselves through this clinical, unfeeling sausage machine." },
  { type: "p", text: "This systematic conditioning exploits our neurological design. The human brain consists of two distinct hemispheres connected by a thick neural bridge known as the corpus callosum. While we possess this magnificent, balanced cognitive architecture, the modern world trains us to utilise only a tiny fraction of our true mental capacity. The current system is engineered to turn out left-brained prisoners. It systematically pumps standardised, linear information through schools and colleges directly into the left hemisphere. When exam time arrives, the system essentially demands: \"Regurgitate every single piece of data exactly the way I gave it to you.\"" },
  { type: "p", text: "However, if an original student takes that information, processes it through their creative right hemisphere, puts their own unique spin on it, questions its foundational premises, or sees completely through the deception, they are immediately targeted. They are labelled as a \"disruptive influence\" in the classroom and systematically graded down." },
  { type: "h2", text: "The Separation from the Sacred" },
  { type: "p", text: "When you divorce education from meaning, purpose, and the sacred, you create an incredibly dangerous class of highly educated moral monsters. History bears witness to the devastating consequences of this separation. Consider the infamous Tuskegee Syphilis Study in the United States, or the horrific medical experiments conducted in Guatemala in 1947, where institutional physicians and researchers intentionally injected innocent, vulnerable human beings with syphilis, gonorrhoea, and deadly diseases simply to observe the progression of the infections over time." },
  { type: "p", text: "The individuals who designed, authorised, and executed these atrocities were not uneducated brutes; they were highly decorated scientists, doctors, and researchers produced by the most elite, prestigious universities in the Western world. They were the absolute apex products of the modern educational system — the very same Ivy League institutions that produce the financial executives and corporate specialists who systematically rob millions of ordinary people of their home equity and financial security." },
  { type: "p", text: "Until we deal openly with the fact that teaching technical skills without teaching higher moral meaning and divine purpose creates highly sophisticated monsters, we will continue to feed a systemic disease masquerading as \"civilisation.\" This civilisational decay is the direct, inevitable byproduct of divorcing knowledge from its sacred source." },
  { type: "h2", text: "The Islamic Alternative — Seeking Knowledge for Allah" },
  { type: "p", text: "This civilisational crisis presents a profound, unprecedented opportunity for Muslims and the global Ummah to lead an intellectual and spiritual revolution. We are a people who, despite our contemporary challenges, still hold fast to an immutable, divine anchor. We possess the timeless guidance of the Prophet Muhammad ﷺ." },
  { type: "p", text: "In the Islamic paradigm, the acquisition of knowledge is not a transactional tool engineered to maximise corporate capital, secure a cubicle in an industrial office, or climb an artificial class hierarchy. It is a mandatory, sacred form of worship (ʿibadah)." },
  { type: "p", text: "The ultimate purpose of learning is not to make more money; it is to refine, elevate, and purify the human soul — transforming the seeker into a deeply conscious, moral, and elevated human being. We do not pursue learning merely for learning's sake, nor for the sake of corporate utility. We pursue knowledge entirely for the sake of Allah Subḥānahu wa Taʿālā." },
  { type: "p", text: "When knowledge is reunited with its divine origin, the artificial boundaries constructed by the modern school system dissolve completely. The whiteboard replaces the passive, mind-numbing slide presentation; active cognitive engagement replaces compliant regurgitation; and independent, free-thinking minds rise above the linear traps of intergenerational debt and corporate slavery." },
  { type: "p", text: "It is time to completely reject the unfeeling, left-brained sausage machine of modern education. We must re-establish the true, sacred roots of learning, anchor our academic ambitions in divine purpose, and step boldly forward as true, liberated thinkers who refuse to let their potential be managed by a system that was built to keep them asleep." },
];

export const posts: Post[] = [
  {
    slug: "transhumanism-the-satanic-agenda",
    title: "Transhumanism — The Satanic Agenda",
    excerpt:
      "A philosophical movement promising to transcend the human condition through technology — examined through the lens of revelation. Who funds it, who promotes it, and what they really want from your body, your data and your soul.",
    category: "Technology & Society",
    categorySlug: "technology",
    author: "Hamza Nasir",
    authorRole: "Independent Researcher",
    date: "Jun 8, 2026",
    readTime: 7,
    image: transhumanismImg,
    tags: ["Transhumanism", "AI", "Eugenics", "End Times"],
    featured: true,
    trending: true,
    body: transhumanismBody,
  },
  {
    slug: "changing-gods-creation-satanic-agenda",
    title: "Changing God's Creation — The Satanic Agenda",
    excerpt:
      "Iblees made four promises in the court of Allah. Fourteen centuries later, every one of them is being fulfilled in plain sight — from cosmetic surgery and GMOs to gender ideology and CRISPR.",
    category: "Shaytan & His Deceptions",
    categorySlug: "shaytan",
    author: "Hamza Nasir",
    authorRole: "Independent Researcher",
    date: "Jun 1, 2026",
    readTime: 6,
    image: changingCreationImg,
    tags: ["Shaytan", "GMO", "Modernity", "Tafsir"],
    trending: true,
    body: changingCreationBody,
  },
  {
    slug: "demonic-ritual-of-pornography",
    title: "The Demonic Ritual of Pornography — Illuminati Agenda",
    excerpt:
      "A neurological, psychological and theological dissection of the most widespread addiction of our age — and a practical roadmap to recovery anchored in the Quran and Sunnah.",
    category: "Social Media & Digital Addiction",
    categorySlug: "digital",
    author: "Hamza Nasir",
    authorRole: "Independent Researcher",
    date: "May 25, 2026",
    readTime: 7,
    image: pornographyImg,
    tags: ["Digital", "Addiction", "Nafs", "Recovery"],
    trending: true,
    body: pornographyBody,
  },
  {
    slug: "exposing-modern-education-system",
    title: "Exposing the Modern Education System — Illuminati Agenda",
    excerpt:
      "The modern school was not built by philosophers — it was built by industrialists to manufacture obedient workers. A study of how schooling became indoctrination, and what the Islamic tradition of knowledge can restore.",
    category: "Modern Ideologies",
    categorySlug: "ideologies",
    author: "Hamza Nasir",
    authorRole: "Independent Researcher",
    date: "May 20, 2026",
    readTime: 10,
    image: educationImg,
    tags: ["Education", "Indoctrination", "Ummah", "Knowledge"],
    body: educationBody,
  },
  {
    slug: "dajjal-and-the-architecture-of-illusion",
    title: "Dajjal and the Architecture of Illusion",
    excerpt:
      "How the prophetic descriptions of the great deceiver illuminate the modern systems of media, finance and surveillance we live within today.",
    category: "Dajjal & End Times",
    categorySlug: "end-times",
    author: "Sh. Yusuf Al-Hakim",
    authorRole: "Senior Researcher",
    date: "May 18, 2026",
    readTime: 14,
    image: endTimesImg,
    tags: ["Dajjal", "End Times", "Media"],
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
    date: "May 12, 2026",
    readTime: 11,
    image: digitalImg,
    tags: ["Digital", "Nafs", "Psychology"],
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
    date: "May 6, 2026",
    readTime: 10,
    image: unseenImg,
    tags: ["Jinn", "Unseen", "Aqidah"],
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
    date: "Apr 28, 2026",
    readTime: 9,
    image: calligraphyImg,
    tags: ["Shaytan", "Tazkiyah", "Classical"],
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
    date: "Apr 22, 2026",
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
    date: "Apr 14, 2026",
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
    date: "Apr 6, 2026",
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
    date: "Mar 30, 2026",
    readTime: 11,
    image: quranImg,
    tags: ["End Times", "Hadith", "Signs"],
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
