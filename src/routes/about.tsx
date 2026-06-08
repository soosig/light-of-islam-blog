import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Heart, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — The Light of Islam" },
      { name: "description", content: "Our mission is to share authentic Islamic knowledge with clarity, compassion and care." },
      { property: "og:title", content: "About — The Light of Islam" },
      { property: "og:description", content: "Sharing authentic Islamic knowledge with clarity and care." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const team = [
  { name: "Sh. Yusuf Al-Hakim", role: "Editor in Chief", bio: "Graduate of Al-Azhar with a focus on Quranic sciences." },
  { name: "Dr. Aisha Rahman", role: "Seerah Editor", bio: "PhD in Islamic studies, specializing in early Muslim history." },
  { name: "Ustadha Maryam Siddiqui", role: "Family & Tarbiyah", bio: "Educator and parenting mentor for over a decade." },
  { name: "Imam Bilal Ahmed", role: "Community Voice", bio: "Imam and chaplain serving converts and new Muslims." },
];

const values = [
  { icon: BookOpen, title: "Authenticity", desc: "Every article is grounded in the Quran, Sunnah, and works of recognized scholars." },
  { icon: Heart, title: "Compassion", desc: "We write with warmth — meeting readers wherever they are on their journey." },
  { icon: Users, title: "Accessibility", desc: "Knowledge belongs to everyone. Our content is free, ad-free, and clear." },
];

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">About Us</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Our Mission</h1>
          <p className="mt-6 mx-auto max-w-2xl text-lg text-foreground/85">
            To make authentic Islamic knowledge accessible to every seeker — translating the timeless
            teachings of the Quran and Sunnah into clear, compassionate writing for the modern world.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald/10 text-emerald">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">The Team</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Writers & Editors</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-emerald to-gold grid place-items-center text-2xl font-display text-emerald-foreground">
                {m.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
              </div>
              <h3 className="mt-4 font-display text-lg">{m.name}</h3>
              <p className="text-xs uppercase tracking-wider text-gold">{m.role}</p>
              <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
