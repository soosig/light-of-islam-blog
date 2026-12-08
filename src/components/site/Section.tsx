import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** Page opening: label, title and a short introduction. */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-12 border-b border-gold/25 bg-secondary/40 bg-geometric">
      <div className="container-page pt-14 pb-12 sm:pt-20 sm:pb-14">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
        {children && (
          <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {children}
          </div>
        )}
      </div>
    </header>
  );
}

/** Section title row with an optional "see all" link. */
export function SectionHeading({
  title,
  eyebrow,
  link,
}: {
  title: string;
  eyebrow?: string;
  link?: { to: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-double border-gold/50 pb-3">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-1 font-display text-2xl sm:text-3xl">{title}</h2>
      </div>
      {link && (
        <Link
          to={link.to}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          {link.label} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}

/** Visible marker for content the author still has to provide. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-sm border border-dashed border-gold/70 bg-secondary/50 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
      <span className="mr-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold">
        To be added
      </span>
      {children}
    </div>
  );
}
