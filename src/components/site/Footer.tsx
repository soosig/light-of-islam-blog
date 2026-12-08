import { Link } from "@tanstack/react-router";
import { NAV, SITE, activeSocialLinks } from "@/content/site";
import { SocialIcon } from "@/components/site/SocialIcon";

export function Footer() {
  const social = activeSocialLinks();
  return (
    <footer className="mt-24 border-t border-border bg-secondary/60">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">{SITE.name}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {SITE.descriptor}
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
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
                    className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  >
                    <SocialIcon label={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-foreground/80 hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Study guides</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/end-times" className="text-foreground/80 hover:text-primary">
                End Times
              </Link>
            </li>
            <li>
              <Link to="/dajjal" className="text-foreground/80 hover:text-primary">
                The Dajjal
              </Link>
            </li>
            <li>
              <Link to="/unseen" className="text-foreground/80 hover:text-primary">
                The Unseen World
              </Link>
            </li>
            <li>
              <Link to="/digital-addiction" className="text-foreground/80 hover:text-primary">
                Digital Awareness
              </Link>
            </li>
            <li>
              <Link to="/resources" className="text-foreground/80 hover:text-primary">
                Recommended Reading
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <a href={`${import.meta.env.BASE_URL}sitemap.xml`} className="hover:text-foreground">
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}
