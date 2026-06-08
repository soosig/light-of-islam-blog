import { Mail } from "lucide-react";
import { useState } from "react";
import darkPattern from "@/assets/dark-pattern.jpg";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-lg border border-gold/30 bg-ink p-8 sm:p-14 text-ink-foreground">
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: `url(${darkPattern})`, backgroundSize: "cover" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
          <Mail className="h-5 w-5" />
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold">The Lens Weekly</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">Research that cuts through the noise</h2>
        <p className="mt-3 text-ink-foreground/75">
          One in-depth essay every Friday. Free, ad-free, no algorithm — sent directly to your inbox.
        </p>
        {done ? (
          <p className="mt-6 inline-block rounded-sm bg-gold px-5 py-2 text-sm font-medium text-gold-foreground">
            JazākAllāhu khayran — please check your inbox.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setDone(true);
            }}
            className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 rounded-sm border border-ink-foreground/20 bg-ink-foreground/5 px-5 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/40 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="rounded-sm bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wider text-gold-foreground hover:brightness-105 transition"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
