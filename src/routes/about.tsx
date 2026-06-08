import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Compass, Shield } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Islamic Lens" },
      { name: "description", content: "A research platform examining modernity through Quran and authentic Sunnah — our mission, methodology and team." },
      { property: "og:title", content: "About — The Islamic Lens" },
      { property: "og:description", content: "Our mission, methodology and team." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const team = [
  { name: "Sh. Yusuf Al-Hakim", role: "Senior Researcher", bio: "Graduate of Al-Azhar with a focus on Quranic sciences and contemporary issues." },
  { name: "Dr. Aisha Rahman", role: "Islamic Psychology", bio: "PhD bridging classical tazkiyah literature and modern cognitive science." },
  { name: "Sh. Abdullah Mansour", role: "Hadith Scholar", bio: "Specialist in the sciences of Hadith authentication and grading." },
  { name: "Prof. Omar Ibn Khalid", role: "Philosophy of Religion", bio: "Examines competing worldviews through the discipline of revelation." },
  { name: "Dr. Hassan Karim", role: "Ethics & Technology", bio: "Researches the ethics of emerging technology from an Islamic framework." },
  { name: "Ustadha Maryam Siddiqui", role: "Spiritual Counsellor", bio: "Mentor in the practical sciences of the heart for over a decade." },
];

const values = [
  { icon: BookOpen, title: "Source-bound", desc: "Every claim is anchored to the Quran, authentic Sunnah, and the works of recognized classical and contemporary scholars." },
  { icon: Compass, title: "Lucid", desc: "We write for clarity, not performance. No clickbait. No outrage. No tribal posturing." },
  { icon: Shield, title: "Independent", desc: "Reader-supported. No advertisers. No algorithms shaping what we publish." },
];

function AboutPage() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-4 py-24 text-center">
          <p className="section-heading justify-center">Our Mission</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">A lens, not an echo.</h1>
          <p className="mt-6 mx-auto max-w-2xl text-lg text-ink-foreground/80">
            The Islamic Lens exists to examine our age — its technologies, its narratives, its
            ideologies and its end — with the precision of revelation. Long-form. Source-bound.
            Honest.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-lg border border-border bg-card p-8">
              <div className="grid h-12 w-12 place-items-center rounded-sm bg-emerald text-emerald-foreground">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <p className="section-heading">The Team</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">Writers & Researchers</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="rounded-lg border border-border bg-card p-6 flex gap-4">
              <div className="h-14 w-14 flex-shrink-0 rounded-full bg-gradient-to-br from-emerald to-gold grid place-items-center text-base font-display text-emerald-foreground">
                {m.name.split(" ").map((s: string) => s[0]).slice(0, 2).join("")}
              </div>
              <div>
                <h3 className="font-display text-lg">{m.name}</h3>
                <p className="text-[10px] uppercase tracking-wider text-gold font-semibold">{m.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
