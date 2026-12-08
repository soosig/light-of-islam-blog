import { Link } from "@tanstack/react-router";
import { NAV, SITE, activeSocialLinks } from "@/content/site";
import { SocialIcon } from "@/components/site/SocialIcon";
import { Logo } from "@/components/site/Logo";
import darkPattern from "@/assets/dark-pattern.jpg";

export function Footer() {
  const social = activeSocialLinks();
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-ink text-ink-foreground">
      <img
        src={darkPattern}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-ink/80" aria-hidden />
      <div
        className="h-1 bg-gradient-to-r from-transparent via-gold-bright/70 to-transparent"
        aria-hidden
      />
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            aria-label={`${SITE.name}, ${SITE.descriptor}, home`}
            className="inline-block"
          >
            <Logo variant="seal" tone="reversed" className="h-28 w-28" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-foreground/70">
            {SITE.tagline}
          </p>
          {social.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label="Social links">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-ink-foreground/20 text-ink-foreground/80 hover:border-gold-bright hover:text-gold-bright"
                  >
                    <SocialIcon label={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow !text-gold-bright">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-ink-foreground/80 hover:text-gold-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow !text-gold-bright">Study guides</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/end-times" className="text-ink-foreground/80 hover:text-gold-bright">
                End Times
              </Link>
            </li>
            <li>
              <Link to="/dajjal" className="text-ink-foreground/80 hover:text-gold-bright">
                The Dajjal
              </Link>
            </li>
            <li>
              <Link to="/unseen" className="text-ink-foreground/80 hover:text-gold-bright">
                The Unseen World
              </Link>
            </li>
            <li>
              <Link
                to="/digital-addiction"
                className="text-ink-foreground/80 hover:text-gold-bright"
              >
                Digital Awareness
              </Link>
            </li>
            <li>
              <Link to="/resources" className="text-ink-foreground/80 hover:text-gold-bright">
                Recommended Reading
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <a href={`${import.meta.env.BASE_URL}sitemap.xml`} className="hover:text-gold-bright">
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}
