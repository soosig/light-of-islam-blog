import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Twitter, Youtube } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Light of Islam" },
      { name: "description", content: "Get in touch with the editorial team — questions, feedback and collaboration." },
      { property: "og:title", content: "Contact — The Light of Islam" },
      { property: "og:description", content: "Get in touch with the team." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Contact</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Get in Touch</h1>
        <p className="mt-4 mx-auto max-w-xl text-muted-foreground">
          We welcome questions, feedback, corrections and opportunities to collaborate.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-8">
          {sent ? (
            <div className="py-16 text-center">
              <p className="font-arabic text-3xl text-gold">جَزَاكَ ٱللَّهُ خَيْرًا</p>
              <h2 className="mt-4 font-display text-2xl">Thank you for reaching out</h2>
              <p className="mt-2 text-muted-foreground">We'll respond within a few days, in shā Allāh.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" id="name" required />
                <Field label="Email" id="email" type="email" required />
              </div>
              <Field label="Subject" id="subject" required />
              <div>
                <label htmlFor="msg" className="text-sm font-medium">Message</label>
                <textarea
                  id="msg"
                  required
                  rows={6}
                  maxLength={1000}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-emerald-foreground hover:brightness-110"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-lg">Reach us directly</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3 text-foreground/85">
                <Mail className="h-4 w-4 text-gold" /> hello@lightofislam.org
              </li>
              <li className="flex items-center gap-3 text-foreground/85">
                <MapPin className="h-4 w-4 text-gold" /> Online — readers worldwide
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-lg">Follow along</h3>
            <div className="mt-4 flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-gold hover:text-gold transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Field({ label, id, type = "text", required }: { label: string; id: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <input
        id={id}
        type={type}
        required={required}
        maxLength={255}
        className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold"
      />
    </div>
  );
}
