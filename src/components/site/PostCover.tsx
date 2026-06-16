import React from "react";
/**
 * PostCover — inline SVG cover illustration for blog posts.
 * Pure geometric / nature-abstract, Islamic-art inspired.
 * No text, no figures, no religious symbols or scripture.
 * Palette: emerald, gold, navy, ivory — rotated deterministically per post.
 */

type Palette = { bg: string; ink: string; accent: string; gold: string };

const PALETTES: Palette[] = [
  // emerald-forward
  { bg: "#0b4d3a", ink: "#f5efe1", accent: "#15694e", gold: "#d4a84b" },
  // navy-forward
  { bg: "#0e1f3a", ink: "#f5efe1", accent: "#1c3257", gold: "#d4a84b" },
  // gold/ivory-forward
  { bg: "#f5efe1", ink: "#0b4d3a", accent: "#d4a84b", gold: "#0e1f3a" },
  // deep emerald + navy
  { bg: "#0a3b30", ink: "#e6d8a8", accent: "#0e1f3a", gold: "#c8a64b" },
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

type Theme =
  | "universe"
  | "floral"
  | "tree"
  | "waves"
  | "hourglass"
  | "knot"
  | "arch"
  | "tablet"
  | "scales"
  | "burst"
  | "rosette"
  | "labyrinth"
  | "circuit"
  | "spiral"
  | "split"
  | "octagon"
  | "star";

function themeFor(slug: string, title: string): Theme {
  const t = (slug + " " + title).toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (has("universe", "creation of this", "signs of god", "creation"))
    return "universe";
  if (has("women", "woman", "honour", "honoring", "honouring", "mercy"))
    return "floral";
  if (has("evolution", "darwin", "tale of human")) return "tree";
  if (has("media", "video game", "digital", "distract", "screen", "oblong"))
    return "waves";
  if (has("end of times", "last day", "final return", "hour")) return "hourglass";
  if (has("jinn", "sihr", "magic", "amulet", "unseen", "devil", "iblis"))
    return "knot";
  if (has("prayer", "fasting", "pillars", "worship", "ihsan", "tawheed", "oneness", "ramadan", "salah"))
    return "arch";
  if (has("quran", "books of allah", "books", "messenger", "prophet", "miracle", "musa", "splitting"))
    return has("musa", "splitting", "sea") ? "split" : "tablet";
  if (has("law", "political", "rights", "human relation", "flogging", "punish", "extremism", "terror", "violence", "oppress"))
    return has("terror", "violence", "oppress", "extrem") ? "burst" : "scales";
  if (has("shaytan", "satan", "demonic", "porn", "addiction", "tools and tricks", "throne of iblis"))
    return has("addiction", "porn") ? "spiral" : "burst";
  if (has("heart", "soul", "repent", "purify", "nafs", "attention")) return "rosette";
  if (has("education", "mind control", "new world order", "invisible prison", "power structure", "prophecy", "dajjal"))
    return has("dajjal") ? "hourglass" : "labyrinth";
  if (has("transhuman", "ai", "changing god", "artificial")) return "circuit";
  if (has("religion", "true religion", "missionary", "criteria", "types of religions", "conditions", "essence", "fundamentals", "everlasting", "belief", "qadar", "disbelief", "beauties", "permanence", "reality"))
    return "octagon";
  if (has("straight path", "where is")) return "rosette";
  return "star";
}

function paletteFor(slug: string): Palette {
  return PALETTES[hash(slug) % PALETTES.length];
}

/* ---------- pattern primitives ---------- */

function StarBg({ p }: { p: Palette }) {
  // subtle dot grid
  return (
    <>
      <rect width="320" height="200" fill={p.bg} />
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill={p.ink} opacity="0.08" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill="url(#dots)" />
    </>
  );
}

function EightStar({ cx, cy, r, stroke, fill, sw = 1.2 }: { cx: number; cy: number; r: number; stroke: string; fill?: string; sw?: number }) {
  // two overlapping squares = 8-point star
  const a = r;
  const sq = (rot: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI / 2) * i + rot;
      pts.push(`${cx + a * Math.cos(ang)},${cy + a * Math.sin(ang)}`);
    }
    return pts.join(" ");
  };
  return (
    <>
      <polygon points={sq(0)} fill={fill ?? "none"} stroke={stroke} strokeWidth={sw} />
      <polygon points={sq(Math.PI / 4)} fill={fill ?? "none"} stroke={stroke} strokeWidth={sw} />
    </>
  );
}

/* ---------- pattern components ---------- */

function Universe({ p }: { p: Palette }) {
  const stars = Array.from({ length: 22 }, (_, i) => {
    const x = ((i * 73) % 300) + 10;
    const y = ((i * 131) % 180) + 10;
    const r = 0.6 + ((i * 17) % 18) / 12;
    return <circle key={i} cx={x} cy={y} r={r} fill={p.gold} opacity={0.55 + (i % 3) * 0.15} />;
  });
  return (
    <>
      <StarBg p={p} />
      {stars}
      <g opacity="0.85">
        <EightStar cx={160} cy={100} r={56} stroke={p.gold} sw={1.4} />
        <EightStar cx={160} cy={100} r={32} stroke={p.ink} sw={1} />
        <circle cx={160} cy={100} r={6} fill={p.gold} />
      </g>
      <circle cx={160} cy={100} r={78} fill="none" stroke={p.ink} strokeWidth="0.6" opacity="0.4" strokeDasharray="2 4" />
    </>
  );
}

function Floral({ p }: { p: Palette }) {
  const petals = Array.from({ length: 12 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 12;
    const x1 = 160 + Math.cos(a) * 20;
    const y1 = 100 + Math.sin(a) * 20;
    const x2 = 160 + Math.cos(a) * 70;
    const y2 = 100 + Math.sin(a) * 70;
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={p.gold} strokeWidth="1" />;
  });
  const outer = Array.from({ length: 12 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 12 + Math.PI / 12;
    const cx = 160 + Math.cos(a) * 56;
    const cy = 100 + Math.sin(a) * 56;
    return <circle key={i} cx={cx} cy={cy} r={14} fill="none" stroke={p.ink} strokeWidth="0.8" opacity="0.55" />;
  });
  return (
    <>
      <StarBg p={p} />
      {outer}
      {petals}
      <circle cx={160} cy={100} r={70} fill="none" stroke={p.ink} strokeWidth="0.6" opacity="0.5" />
      <circle cx={160} cy={100} r={20} fill="none" stroke={p.gold} strokeWidth="1.2" />
      <circle cx={160} cy={100} r={6} fill={p.gold} />
    </>
  );
}

function Tree({ p }: { p: Palette }) {
  // branching fractal-ish lines
  const branches: React.ReactElement[] = [];
  let id = 0;
  const draw = (x: number, y: number, ang: number, len: number, depth: number) => {
    if (depth === 0 || len < 4) return;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    branches.push(
      <line key={id++} x1={x} y1={y} x2={x2} y2={y2} stroke={depth > 2 ? p.ink : p.gold} strokeWidth={depth * 0.5} opacity={0.85} />,
    );
    branches.push(<circle key={id++} cx={x2} cy={y2} r={depth * 0.6} fill={p.gold} opacity={0.6} />);
    draw(x2, y2, ang - 0.5, len * 0.72, depth - 1);
    draw(x2, y2, ang + 0.5, len * 0.72, depth - 1);
  };
  draw(160, 190, -Math.PI / 2, 38, 5);
  return (
    <>
      <StarBg p={p} />
      {branches}
    </>
  );
}

function Waves({ p }: { p: Palette }) {
  const lines = Array.from({ length: 14 }, (_, i) => {
    const y = 20 + i * 13;
    const d = `M0 ${y} ${Array.from({ length: 32 })
      .map((_, k) => {
        const x = k * 10;
        const yy = y + Math.sin((k + i) * 0.6) * 4;
        return `L${x} ${yy}`;
      })
      .join(" ")}`;
    return <path key={i} d={d} stroke={i % 2 === 0 ? p.gold : p.ink} strokeWidth="0.7" fill="none" opacity={0.6} />;
  });
  return (
    <>
      <StarBg p={p} />
      {lines}
      <rect x="100" y="60" width="120" height="80" fill="none" stroke={p.gold} strokeWidth="1.4" />
      <rect x="108" y="68" width="104" height="64" fill="none" stroke={p.ink} strokeWidth="0.6" opacity="0.7" />
    </>
  );
}

function Hourglass({ p }: { p: Palette }) {
  return (
    <>
      <StarBg p={p} />
      {/* geometric frame */}
      <rect x="20" y="20" width="280" height="160" fill="none" stroke={p.gold} strokeWidth="1" />
      <rect x="28" y="28" width="264" height="144" fill="none" stroke={p.ink} strokeWidth="0.5" opacity="0.5" />
      {/* hourglass */}
      <polygon points="120,40 200,40 165,100 200,160 120,160 155,100" fill="none" stroke={p.gold} strokeWidth="1.6" />
      <polygon points="130,48 190,48 162,100 190,152 130,152 158,100" fill="none" stroke={p.ink} strokeWidth="0.8" opacity="0.8" />
      <circle cx={160} cy={100} r={3} fill={p.gold} />
      {/* falling grains */}
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={160} cy={108 + i * 8} r={1.2} fill={p.gold} opacity={0.9 - i * 0.15} />
      ))}
    </>
  );
}

function Knot({ p }: { p: Palette }) {
  // interlaced overlapping circles
  const circles = Array.from({ length: 7 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 7;
    return <circle key={i} cx={160 + Math.cos(a) * 28} cy={100 + Math.sin(a) * 28} r={38} fill="none" stroke={i % 2 ? p.gold : p.ink} strokeWidth="0.9" opacity={0.75} />;
  });
  return (
    <>
      <StarBg p={p} />
      {circles}
      <circle cx={160} cy={100} r={4} fill={p.gold} />
    </>
  );
}

function Arch({ p }: { p: Palette }) {
  return (
    <>
      <StarBg p={p} />
      {/* mihrab arch silhouette */}
      <path d="M80 180 L80 110 Q80 50 160 50 Q240 50 240 110 L240 180 Z" fill="none" stroke={p.gold} strokeWidth="1.6" />
      <path d="M92 180 L92 112 Q92 62 160 62 Q228 62 228 112 L228 180 Z" fill="none" stroke={p.ink} strokeWidth="0.7" opacity="0.7" />
      <path d="M104 180 L104 114 Q104 74 160 74 Q216 74 216 114 L216 180 Z" fill="none" stroke={p.gold} strokeWidth="0.5" opacity="0.6" />
      <EightStar cx={160} cy={120} r={18} stroke={p.gold} sw={1} />
      {/* columns */}
      <line x1="60" y1="180" x2="60" y2="80" stroke={p.gold} strokeWidth="1" />
      <line x1="260" y1="180" x2="260" y2="80" stroke={p.gold} strokeWidth="1" />
    </>
  );
}

function Tablet({ p }: { p: Palette }) {
  return (
    <>
      <StarBg p={p} />
      <rect x="70" y="40" width="180" height="120" rx="6" fill="none" stroke={p.gold} strokeWidth="1.5" />
      <rect x="80" y="50" width="160" height="100" rx="4" fill="none" stroke={p.ink} strokeWidth="0.6" opacity="0.6" />
      <line x1="160" y1="40" x2="160" y2="160" stroke={p.gold} strokeWidth="0.8" opacity="0.7" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`l${i}`} x1="90" y1={64 + i * 12} x2="150" y2={64 + i * 12} stroke={p.ink} strokeWidth="0.5" opacity="0.45" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`r${i}`} x1="170" y1={64 + i * 12} x2="230" y2={64 + i * 12} stroke={p.ink} strokeWidth="0.5" opacity="0.45" />
      ))}
      <EightStar cx={160} cy={100} r={10} stroke={p.gold} fill={p.bg} sw={1} />
    </>
  );
}

function Scales({ p }: { p: Palette }) {
  return (
    <>
      <StarBg p={p} />
      <line x1="160" y1="40" x2="160" y2="170" stroke={p.gold} strokeWidth="1.4" />
      <line x1="80" y1="70" x2="240" y2="70" stroke={p.gold} strokeWidth="1.4" />
      {/* pans */}
      <path d="M50 70 Q80 110 110 70" fill="none" stroke={p.ink} strokeWidth="1" />
      <path d="M210 70 Q240 110 270 70" fill="none" stroke={p.ink} strokeWidth="1" />
      <line x1="80" y1="70" x2="80" y2="78" stroke={p.gold} />
      <line x1="240" y1="70" x2="240" y2="78" stroke={p.gold} />
      <circle cx={160} cy={40} r={5} fill={p.gold} />
      <rect x="140" y="170" width="40" height="6" fill={p.gold} />
      {/* base ornament */}
      <EightStar cx={160} cy={130} r={14} stroke={p.gold} sw={0.9} />
    </>
  );
}

function Burst({ p }: { p: Palette }) {
  const spikes = Array.from({ length: 24 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 24;
    const r1 = i % 2 ? 30 : 80;
    return `${160 + Math.cos(a) * r1},${100 + Math.sin(a) * r1}`;
  }).join(" ");
  return (
    <>
      <StarBg p={p} />
      <polygon points={spikes} fill="none" stroke={p.gold} strokeWidth="1.2" />
      <circle cx={160} cy={100} r={28} fill="none" stroke={p.ink} strokeWidth="0.8" opacity="0.7" />
      <circle cx={160} cy={100} r={6} fill={p.gold} />
    </>
  );
}

function Rosette({ p }: { p: Palette }) {
  const rings = [70, 56, 42, 28, 14];
  return (
    <>
      <StarBg p={p} />
      {rings.map((r, i) => (
        <circle key={i} cx={160} cy={100} r={r} fill="none" stroke={i % 2 ? p.gold : p.ink} strokeWidth={i % 2 ? 1 : 0.6} opacity={0.85 - i * 0.1} />
      ))}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 16;
        return <line key={i} x1={160} y1={100} x2={160 + Math.cos(a) * 70} y2={100 + Math.sin(a) * 70} stroke={p.gold} strokeWidth="0.4" opacity="0.5" />;
      })}
      <EightStar cx={160} cy={100} r={10} stroke={p.gold} fill={p.bg} sw={1} />
    </>
  );
}

function Labyrinth({ p }: { p: Palette }) {
  const lines: React.ReactElement[] = [];
  for (let i = 0; i < 8; i++) {
    const inset = 10 + i * 10;
    lines.push(
      <rect key={i} x={inset} y={inset} width={320 - inset * 2} height={200 - inset * 2} fill="none" stroke={i % 2 ? p.gold : p.ink} strokeWidth={i % 2 ? 0.9 : 0.5} opacity={0.85 - i * 0.07} />,
    );
  }
  return (
    <>
      <StarBg p={p} />
      {lines}
      <line x1="160" y1="10" x2="160" y2="190" stroke={p.gold} strokeWidth="0.5" opacity="0.45" />
      <line x1="10" y1="100" x2="310" y2="100" stroke={p.gold} strokeWidth="0.5" opacity="0.45" />
    </>
  );
}

function Circuit({ p }: { p: Palette }) {
  const nodes: { x: number; y: number }[] = [];
  for (let y = 30; y <= 170; y += 35) {
    for (let x = 40; x <= 280; x += 40) nodes.push({ x, y });
  }
  return (
    <>
      <StarBg p={p} />
      {nodes.map((n, i) => {
        const next = nodes[(i + 1) % nodes.length];
        const showLine = (i * 7) % 3 !== 0;
        return (
          <g key={i}>
            {showLine && i % 8 !== 7 ? (
              <line x1={n.x} y1={n.y} x2={n.x + 40} y2={n.y} stroke={p.gold} strokeWidth="0.7" opacity="0.55" />
            ) : null}
            {i % 8 === 7 && next ? (
              <line x1={n.x} y1={n.y} x2={n.x} y2={n.y + 35} stroke={p.gold} strokeWidth="0.7" opacity="0.4" />
            ) : null}
            <circle cx={n.x} cy={n.y} r={2} fill={p.gold} />
          </g>
        );
      })}
      <EightStar cx={160} cy={100} r={36} stroke={p.ink} sw={1.2} />
    </>
  );
}

function Spiral({ p }: { p: Palette }) {
  const pts: string[] = [];
  for (let t = 0; t < 6 * Math.PI; t += 0.1) {
    const r = t * 2.4;
    pts.push(`${160 + Math.cos(t) * r},${100 + Math.sin(t) * r}`);
  }
  return (
    <>
      <StarBg p={p} />
      <polyline points={pts.join(" ")} fill="none" stroke={p.gold} strokeWidth="1.1" />
      <circle cx={160} cy={100} r={3} fill={p.gold} />
    </>
  );
}

function Split({ p }: { p: Palette }) {
  // sea split: two wave halves with central corridor
  const left = Array.from({ length: 10 }, (_, i) => {
    const y = 30 + i * 16;
    const d = `M0 ${y} Q40 ${y - 6} 80 ${y} T140 ${y}`;
    return <path key={`l${i}`} d={d} stroke={i % 2 ? p.gold : p.ink} strokeWidth="0.7" fill="none" opacity="0.7" />;
  });
  const right = Array.from({ length: 10 }, (_, i) => {
    const y = 30 + i * 16;
    const d = `M180 ${y} Q220 ${y + 6} 260 ${y} T320 ${y}`;
    return <path key={`r${i}`} d={d} stroke={i % 2 ? p.gold : p.ink} strokeWidth="0.7" fill="none" opacity="0.7" />;
  });
  return (
    <>
      <StarBg p={p} />
      {left}
      {right}
      <rect x="140" y="20" width="40" height="160" fill={p.bg} />
      <line x1="160" y1="20" x2="160" y2="180" stroke={p.gold} strokeWidth="1" opacity="0.6" />
    </>
  );
}

function Octagon({ p }: { p: Palette }) {
  const oct = (r: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 8 + Math.PI / 8;
      return `${160 + Math.cos(a) * r},${100 + Math.sin(a) * r}`;
    }).join(" ");
  return (
    <>
      <StarBg p={p} />
      <polygon points={oct(78)} fill="none" stroke={p.gold} strokeWidth="1.2" />
      <polygon points={oct(60)} fill="none" stroke={p.ink} strokeWidth="0.7" opacity="0.7" />
      <polygon points={oct(42)} fill="none" stroke={p.gold} strokeWidth="0.8" opacity="0.85" />
      <EightStar cx={160} cy={100} r={24} stroke={p.gold} sw={1} />
      <circle cx={160} cy={100} r={4} fill={p.gold} />
    </>
  );
}

function StarPattern({ p }: { p: Palette }) {
  // tiled 8-point stars (default)
  const stars: React.ReactElement[] = [];
  let k = 0;
  for (let y = 30; y <= 180; y += 50) {
    for (let x = 30; x <= 300; x += 50) {
      stars.push(<g key={k++}><EightStar cx={x} cy={y} r={14} stroke={k % 2 ? p.gold : p.ink} sw={0.8} /></g>);
    }
  }
  return (
    <>
      <StarBg p={p} />
      {stars}
      <EightStar cx={160} cy={100} r={32} stroke={p.gold} sw={1.4} />
    </>
  );
}

const RENDERERS: Record<Theme, (p: { p: Palette }) => React.ReactElement> = {
  universe: Universe,
  floral: Floral,
  tree: Tree,
  waves: Waves,
  hourglass: Hourglass,
  knot: Knot,
  arch: Arch,
  tablet: Tablet,
  scales: Scales,
  burst: Burst,
  rosette: Rosette,
  labyrinth: Labyrinth,
  circuit: Circuit,
  spiral: Spiral,
  split: Split,
  octagon: Octagon,
  star: StarPattern,
};

export function PostCover({
  slug,
  title,
  className,
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  const theme = themeFor(slug, title);
  const palette = paletteFor(slug);
  const Renderer = RENDERERS[theme];
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={title}
      className={className}
    >
      <Renderer p={palette} />
    </svg>
  );
}
