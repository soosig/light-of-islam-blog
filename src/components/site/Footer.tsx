import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:px-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-sm bg-gold text-gold-foreground">
              <span className="font-display text-lg font-semibold">IL</span>
            </div>
            <div>
              <div className="font-display text-xl">The Islamic Lens</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Research · Reflection</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-ink-foreground/70 leading-relaxed">
            A research platform examining modern society, technology, media and the end of times
            through the timeless lens of Quran and authentic Sunnah.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink-foreground/15 hover:border-gold hover:text-gold transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Research</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/blog", "All Articles"],
              ["/end-times", "End Times Library"],
              ["/dajjal", "Dajjal Hub"],
              ["/unseen", "Unseen World"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-ink-foreground/70 hover:text-gold">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Topics</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/digital-addiction", "Digital Addiction"],
              ["/blog", "Modern Ideologies"],
              ["/blog", "Islamic Psychology"],
              ["/resources", "Resources"],
            ].map(([to, label], i) => (
              <li key={i}>
                <Link to={to} className="text-ink-foreground/70 hover:text-gold">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">About</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="text-ink-foreground/70 hover:text-gold">Our Mission</Link></li>
            <li><Link to="/contact" className="text-ink-foreground/70 hover:text-gold">Contact</Link></li>
            <li><a href="#" className="text-ink-foreground/70 hover:text-gold">Privacy</a></li>
            <li><a href="#" className="text-ink-foreground/70 hover:text-gold">Editorial</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8 text-xs text-ink-foreground/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} The Islamic Lens. All rights reserved.</p>
          <p className="font-arabic text-base text-gold">وَٱللَّهُ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ</p>
        </div>
      </div>
    </footer>
  );
}
