import { Mail } from "lucide-react";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-gold/30 bg-emerald p-8 sm:p-12 text-emerald-foreground pattern-bg">
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold text-gold-foreground">
          <Mail className="h-5 w-5" />
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl">Weekly Reminders in Your Inbox</h2>
        <p className="mt-3 text-emerald-foreground/85">
          Receive a thoughtful reflection from the Quran and Sunnah every Friday — free and ad-free.
        </p>
        {done ? (
          <p className="mt-6 inline-block rounded-full bg-gold px-5 py-2 text-sm font-medium text-gold-foreground">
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
              className="flex-1 rounded-full border border-emerald-foreground/20 bg-emerald-foreground/5 px-5 py-3 text-sm text-emerald-foreground placeholder:text-emerald-foreground/50 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:brightness-105 transition"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
