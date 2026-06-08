import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-emerald text-emerald-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:px-8 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gold text-gold-foreground">
              <span className="font-display text-xl">ن</span>
            </div>
            <div>
              <div className="font-display text-xl">The Light of Islam</div>
              <div className="text-xs uppercase tracking-[0.25em] text-gold">نُور الإسلام</div>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm text-emerald-foreground/80">
            A digital sanctuary for authentic Islamic knowledge — sharing the timeless wisdom of the
            Quran and Sunnah with seekers around the world.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full border border-emerald-foreground/20 hover:border-gold hover:text-gold transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/blog", "Blog"],
              ["/quran", "Quran"],
              ["/hadith", "Hadith"],
              ["/history", "Islamic History"],
              ["/lifestyle", "Lifestyle"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-emerald-foreground/80 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold">About</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="text-emerald-foreground/80 hover:text-gold">Our Mission</Link></li>
            <li><Link to="/contact" className="text-emerald-foreground/80 hover:text-gold">Contact</Link></li>
            <li><a href="#" className="text-emerald-foreground/80 hover:text-gold">Privacy</a></li>
            <li><a href="#" className="text-emerald-foreground/80 hover:text-gold">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-emerald-foreground/15">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8 text-xs text-emerald-foreground/70 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} The Light of Islam. All rights reserved.</p>
          <p className="font-arabic text-base text-gold">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        </div>
      </div>
    </footer>
  );
}
