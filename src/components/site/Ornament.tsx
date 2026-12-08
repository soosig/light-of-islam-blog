import type { ReactNode } from "react";
import darkPattern from "@/assets/dark-pattern.jpg";

/** Eight-pointed star (khatam), the motif used for marks and dividers. */
export function StarMark({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <rect x="5" y="5" width="14" height="14" />
      <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Thin gold rule with a star at its centre. */
export function OrnamentDivider({ className = "", label }: { className?: string; label?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-gold ${className}`}
      aria-hidden={!label}
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current sm:w-24" />
      <StarMark className="h-3.5 w-3.5" />
      {label && (
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em]">{label}</span>
      )}
      {label && <StarMark className="h-3.5 w-3.5" />}
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current sm:w-24" />
    </div>
  );
}

/**
 * Dark band with the gold geometric pattern from the original site behind a
 * heavy overlay, so text on it keeps strong contrast.
 */
export function PatternBand({
  children,
  image = darkPattern,
  className = "",
  imageOpacity = "opacity-35",
}: {
  children: ReactNode;
  image?: string;
  className?: string;
  imageOpacity?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden bg-ink text-ink-foreground ${className}`}>
      <img
        src={image}
        alt=""
        aria-hidden
        className={`absolute inset-0 -z-10 h-full w-full object-cover ${imageOpacity}`}
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/80 to-ink"
        aria-hidden
      />
      {children}
    </section>
  );
}

/** Pointed-arch frame (a mihrab outline) for images. */
export function ArchFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden border border-gold/50 ${className}`}
      style={{ borderRadius: "50% 50% 0.25rem 0.25rem / 28% 28% 0.25rem 0.25rem" }}
    >
      {children}
    </div>
  );
}
