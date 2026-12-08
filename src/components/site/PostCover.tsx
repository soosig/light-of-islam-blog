/**
 * PostCover — atmospheric, cinematic SVG cover per post.
 * Layered gradients + silhouettes. No text, no faces, no scripture.
 * Tasteful Islamic motifs only: crescents, stars, mosque/minaret/arch
 * silhouettes, compass rose, prayer beads.
 */
import React from "react";

type Scene =
  | "nightSky"
  | "divineLight"
  | "desertSunset"
  | "stormDark"
  | "mistyForest"
  | "cityLights"
  | "denseForest"
  | "floralMorning"
  | "predawnCrescent"
  | "mosqueSunset"
  | "mountains"
  | "partedSea"
  | "archCourtyard"
  | "twilightCircuit"
  | "labyrinthDusk"
  | "compassDawn";

function sceneFor(slug: string, title: string): Scene {
  const t = (slug + " " + title).toLowerCase();
  const has = (...w: string[]) => w.some((x) => t.includes(x));

  if (
    has("universe", "signs of god", "creation of this", "first proof", "first evidence", "creation")
  )
    return "nightSky";
  if (has("musa", "splitting", "sea")) return "partedSea";
  if (
    has(
      "prophet",
      "messenger",
      "prophethood",
      "miracle",
      "everlasting",
      "fundamentals",
      "essence",
      "missionary",
    )
  )
    return "divineLight";
  if (has("end of times", "last day", "final return", "dajjal", "prophecy", "new world order"))
    return "desertSunset";
  if (
    has(
      "satan",
      "shaytan",
      "devil",
      "iblis",
      "demonic",
      "porn",
      "violence",
      "terror",
      "oppress",
      "extrem",
      "tools and tricks",
      "throne",
    )
  )
    return "stormDark";
  if (has("jinn", "sihr", "magic", "amulet", "unseen", "babylon")) return "mistyForest";
  if (
    has(
      "media",
      "video game",
      "digital",
      "distract",
      "screen",
      "oblong",
      "addiction",
      "attention",
      "noise",
    )
  )
    return "cityLights";
  if (has("evolution", "darwin")) return "denseForest";
  if (
    has(
      "women",
      "woman",
      "honour",
      "honoring",
      "honouring",
      "mercy",
      "repent",
      "heart",
      "soul",
      "purify",
    )
  )
    return "floralMorning";
  if (has("fasting", "ramadan")) return "predawnCrescent";
  if (
    has(
      "pillars",
      "worship",
      "ihsan",
      "tawheed",
      "oneness",
      "prayer",
      "salah",
      "five pillars",
      "six pillars",
      "beauties",
    )
  )
    return "mosqueSunset";
  if (
    has(
      "law",
      "political",
      "rights",
      "human relation",
      "flogging",
      "permanence",
      "underlying",
      "commands",
    )
  )
    return "archCourtyard";
  if (
    has(
      "transhuman",
      " ai ",
      "ai-",
      "ai and",
      "artificial",
      "changing god",
      "changing creation",
      "mind control",
      "invisible prison",
      "education",
      "power structure",
    )
  )
    return has("education", "mind control", "invisible", "power structure")
      ? "labyrinthDusk"
      : "twilightCircuit";
  if (has("quran", "books of allah", "books", "tablet", "scientific", "literary"))
    return "compassDawn";
  if (
    has(
      "religion",
      "true religion",
      "criteria",
      "types of religions",
      "conditions",
      "belief",
      "qadar",
      "disbelief",
      "reality",
      "straight path",
      "where is",
      "man",
      "honouring man",
    )
  )
    return "mountains";
  return "mountains";
}

/* ---------- shared atoms ---------- */

function Stars({
  seed,
  count = 30,
  region = [0, 0, 320, 120] as const,
  color = "#f5efe1",
}: {
  seed: string;
  count?: number;
  region?: readonly [number, number, number, number];
  color?: string;
}) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const rnd = () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return h / 0x7fffffff;
  };
  const [x0, y0, w, hh] = region;
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const x = x0 + rnd() * w;
        const y = y0 + rnd() * hh;
        const r = 0.4 + rnd() * 1.2;
        const op = 0.35 + rnd() * 0.65;
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={op} />;
      })}
    </>
  );
}

function Crescent({
  cx,
  cy,
  r,
  fill = "#e8d089",
  glow = true,
  id,
}: {
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  glow?: boolean;
  id: string;
}) {
  return (
    <g>
      {glow && <circle cx={cx} cy={cy} r={r * 2.4} fill={`url(#${id}_glow)`} />}
      <defs>
        <radialGradient id={`${id}_glow`}>
          <stop offset="0%" stopColor={fill} stopOpacity="0.45" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}_mask`}>
          <rect x={cx - r * 2} y={cy - r * 2} width={r * 4} height={r * 4} fill="white" />
          <circle cx={cx + r * 0.45} cy={cy - r * 0.05} r={r * 0.92} fill="black" />
        </mask>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={fill} mask={`url(#${id}_mask)`} />
    </g>
  );
}

function uid(slug: string, key: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  return `${key}_${(h >>> 0).toString(36)}`;
}

/* ---------- scenes ---------- */

function NightSky({ slug }: { slug: string }) {
  const g = uid(slug, "ns");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050a1a" />
          <stop offset="55%" stopColor="#0e1f3a" />
          <stop offset="100%" stopColor="#0b4d3a" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <Stars seed={slug} count={70} region={[0, 0, 320, 200]} />
      {/* nebula band */}
      <ellipse cx="160" cy="110" rx="220" ry="20" fill="#e0b96b" opacity="0.05" />
      <Crescent id={g + "c"} cx={235} cy={55} r={22} />
      {/* horizon hills */}
      <path d="M0 170 Q60 150 120 160 T240 158 T320 170 L320 200 L0 200 Z" fill="#061a16" />
      <path d="M0 185 Q80 175 160 180 T320 182 L320 200 L0 200 Z" fill="#020806" />
    </>
  );
}

function DivineLight({ slug }: { slug: string }) {
  const g = uid(slug, "dl");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2f54" />
          <stop offset="55%" stopColor="#d4a865" />
          <stop offset="100%" stopColor="#7a4a2a" />
        </linearGradient>
        <radialGradient id={g + "sun"} cx="0.5" cy="0.55" r="0.5">
          <stop offset="0%" stopColor="#fff6d6" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#e8c878" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#e8c878" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      {/* rays */}
      <g opacity="0.55" style={{ mixBlendMode: "screen" }}>
        {Array.from({ length: 9 }, (_, i) => {
          const a = -Math.PI / 2 + (i - 4) * 0.18;
          const x2 = 160 + Math.cos(a) * 260;
          const y2 = 110 + Math.sin(a) * 260;
          return (
            <path
              key={i}
              d={`M160 110 L${x2 - 6} ${y2} L${x2 + 6} ${y2} Z`}
              fill="#fff6d6"
              opacity={0.18 + (i % 3) * 0.08}
            />
          );
        })}
      </g>
      {/* clouds */}
      <path
        d="M0 80 Q40 60 90 78 T180 80 T320 85 L320 110 Q260 100 200 108 T0 105 Z"
        fill="#1a2f54"
        opacity="0.65"
      />
      <path
        d="M0 130 Q60 115 120 128 T240 130 T320 132 L320 160 Q220 150 140 158 T0 152 Z"
        fill="#0e1f3a"
        opacity="0.7"
      />
      <circle cx="160" cy="110" r="14" fill={`url(#${g}sun)`} />
      <circle cx="160" cy="110" r="60" fill={`url(#${g}sun)`} />
      <path d="M0 180 L320 180 L320 200 L0 200 Z" fill="#0b1a14" />
    </>
  );
}

function DesertSunset({ slug }: { slug: string }) {
  const g = uid(slug, "ds");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a1c2a" />
          <stop offset="45%" stopColor="#c46a3a" />
          <stop offset="75%" stopColor="#e8a55a" />
          <stop offset="100%" stopColor="#7a3a22" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <circle cx="220" cy="115" r="26" fill="#fde4a8" opacity="0.95" />
      <circle cx="220" cy="115" r="48" fill="#fde4a8" opacity="0.18" />
      {/* dunes */}
      <path d="M0 140 Q80 120 160 138 T320 135 L320 200 L0 200 Z" fill="#a85a30" />
      <path d="M0 160 Q100 145 200 158 T320 156 L320 200 L0 200 Z" fill="#6b3418" />
      <path d="M0 180 Q120 170 220 178 T320 178 L320 200 L0 200 Z" fill="#2a1408" />
      {/* hourglass silhouette */}
      <g transform="translate(70 100)" fill="#1a0a06" opacity="0.92">
        <polygon points="0,0 30,0 18,18 30,42 0,42 12,18" />
        <rect x="-3" y="-4" width="36" height="4" />
        <rect x="-3" y="42" width="36" height="4" />
      </g>
      <g opacity="0.4">
        <Stars seed={slug + "d"} count={12} region={[0, 0, 320, 60]} color="#fde4a8" />
      </g>
    </>
  );
}

function StormDark({ slug }: { slug: string }) {
  const g = uid(slug, "st");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0a14" />
          <stop offset="60%" stopColor="#1a1424" />
          <stop offset="100%" stopColor="#2a1818" />
        </linearGradient>
        <radialGradient id={g + "f"} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0%" stopColor="#7a2a3a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7a2a3a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <rect width="320" height="200" fill={`url(#${g}f)`} />
      {/* storm cloud layers */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M-20 ${30 + i * 25} Q40 ${10 + i * 25} 100 ${30 + i * 25} T220 ${28 + i * 25} T340 ${32 + i * 25} L340 ${60 + i * 25} L-20 ${60 + i * 25} Z`}
          fill="#0a0612"
          opacity={0.55 + i * 0.1}
        />
      ))}
      {/* lightning */}
      <path
        d="M180 40 L172 90 L184 88 L172 140"
        stroke="#e8c878"
        strokeWidth="1.2"
        fill="none"
        opacity="0.85"
      />
      {/* shadowy forms (no faces): tall hooded silhouettes */}
      {[60, 130, 230].map((x, i) => (
        <path
          key={i}
          d={`M${x} 200 L${x - 14} 200 L${x - 12} 150 Q${x} 130 ${x + 12} 150 L${x + 14} 200 Z`}
          fill="#020204"
          opacity="0.95"
        />
      ))}
      <path d="M0 188 L320 188 L320 200 L0 200 Z" fill="#000" />
    </>
  );
}

function MistyForest({ slug }: { slug: string }) {
  const g = uid(slug, "mf");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2820" />
          <stop offset="60%" stopColor="#2a3a32" />
          <stop offset="100%" stopColor="#0a1410" />
        </linearGradient>
        <radialGradient id={g + "l"} cx="0.5" cy="0.55" r="0.5">
          <stop offset="0%" stopColor="#d8c478" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#d8c478" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <ellipse cx="160" cy="110" rx="160" ry="50" fill={`url(#${g}l)`} />
      {/* far trees */}
      {Array.from({ length: 14 }, (_, i) => {
        const x = i * 24 + 6;
        return (
          <path
            key={`f${i}`}
            d={`M${x} 140 L${x - 5} 90 L${x + 5} 90 Z`}
            fill="#0a1814"
            opacity="0.55"
          />
        );
      })}
      {/* mid trees */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = i * 38 + 18;
        return (
          <path
            key={`m${i}`}
            d={`M${x} 170 L${x - 9} 70 L${x + 9} 70 Z`}
            fill="#06120e"
            opacity="0.85"
          />
        );
      })}
      {/* near trunks */}
      {[40, 110, 210, 280].map((x, i) => (
        <rect key={i} x={x} y={60} width="6" height="140" fill="#020806" />
      ))}
      {/* fireflies / ethereal lights */}
      {[
        [100, 100],
        [180, 90],
        [240, 120],
        [70, 130],
        [200, 140],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="#e8d489" opacity="0.18" />
          <circle cx={x} cy={y} r="1.5" fill="#fff4c4" />
        </g>
      ))}
    </>
  );
}

function CityLights({ slug }: { slug: string }) {
  const g = uid(slug, "cl");
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  const rnd = () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return h / 0x7fffffff;
  };
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1024" />
          <stop offset="60%" stopColor="#1a1438" />
          <stop offset="100%" stopColor="#3a1a32" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <Stars seed={slug} count={18} region={[0, 0, 320, 80]} color="#c8b4ff" />
      {/* glow halo */}
      <ellipse cx="160" cy="160" rx="220" ry="40" fill="#d4a865" opacity="0.18" />
      {/* skyline silhouette */}
      {Array.from({ length: 14 }, (_, i) => {
        const x = i * 24;
        const w = 22;
        const hh = 40 + rnd() * 70;
        return <rect key={i} x={x} y={200 - hh} width={w} height={hh} fill="#020208" />;
      })}
      {/* windows */}
      {Array.from({ length: 80 }, (_, i) => {
        const x = (i % 16) * 20 + 4 + (i % 3) * 2;
        const y = 120 + Math.floor(i / 16) * 12 + (i % 5);
        return (
          <rect
            key={`w${i}`}
            x={x}
            y={y}
            width="2"
            height="3"
            fill="#f5d68a"
            opacity={0.3 + ((i * 7) % 7) / 10}
          />
        );
      })}
      {/* lone minaret */}
      <g fill="#020208">
        <rect x="248" y="100" width="6" height="100" />
        <polygon points="244,100 258,100 251,86" />
        <circle cx="251" cy="92" r="2" fill="#e8c878" />
      </g>
    </>
  );
}

function DenseForest({ slug }: { slug: string }) {
  const g = uid(slug, "df");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2818" />
          <stop offset="55%" stopColor="#0e1f1a" />
          <stop offset="100%" stopColor="#050a08" />
        </linearGradient>
        <radialGradient id={g + "s"} cx="0.55" cy="0.3" r="0.5">
          <stop offset="0%" stopColor="#d8b878" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#d8b878" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <ellipse cx="180" cy="60" rx="140" ry="50" fill={`url(#${g}s)`} />
      {/* layered branching trees */}
      {[
        { x: 60, depth: 5, len: 26, col: "#0a1810" },
        { x: 160, depth: 6, len: 32, col: "#020806" },
        { x: 250, depth: 5, len: 24, col: "#0a1810" },
        { x: 20, depth: 4, len: 18, col: "#0e2014" },
        { x: 290, depth: 4, len: 18, col: "#0e2014" },
      ].map((tree, ti) => {
        const lines: React.ReactElement[] = [];
        let k = 0;
        const draw = (x: number, y: number, ang: number, len: number, depth: number) => {
          if (depth === 0 || len < 3) return;
          const x2 = x + Math.cos(ang) * len;
          const y2 = y + Math.sin(ang) * len;
          lines.push(
            <line
              key={k++}
              x1={x}
              y1={y}
              x2={x2}
              y2={y2}
              stroke={tree.col}
              strokeWidth={depth * 0.9}
              strokeLinecap="round"
            />,
          );
          draw(x2, y2, ang - 0.45, len * 0.72, depth - 1);
          draw(x2, y2, ang + 0.45, len * 0.72, depth - 1);
        };
        draw(tree.x, 200, -Math.PI / 2, tree.len, tree.depth);
        return <g key={ti}>{lines}</g>;
      })}
      <path d="M0 195 L320 195 L320 200 L0 200 Z" fill="#000" />
    </>
  );
}

function FloralMorning({ slug }: { slug: string }) {
  const g = uid(slug, "fm");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde4d4" />
          <stop offset="55%" stopColor="#f5d8c0" />
          <stop offset="100%" stopColor="#e8b89a" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <circle cx="240" cy="60" r="22" fill="#fff4d8" opacity="0.9" />
      <circle cx="240" cy="60" r="48" fill="#fff4d8" opacity="0.25" />
      {/* gentle hills */}
      <path d="M0 150 Q80 130 160 145 T320 140 L320 200 L0 200 Z" fill="#c89878" opacity="0.55" />
      <path d="M0 170 Q100 158 200 168 T320 168 L320 200 L0 200 Z" fill="#8a5a4a" opacity="0.6" />
      {/* delicate flowers */}
      {[
        [40, 178],
        [70, 184],
        [110, 180],
        [150, 186],
        [200, 182],
        [250, 188],
        [290, 180],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <line x1="0" y1="0" x2="0" y2="14" stroke="#3a4a28" strokeWidth="0.8" />
          {Array.from({ length: 6 }, (_, k) => {
            const a = (Math.PI * 2 * k) / 6;
            return (
              <ellipse
                key={k}
                cx={Math.cos(a) * 3}
                cy={Math.sin(a) * 3}
                rx="2.4"
                ry="1.4"
                transform={`rotate(${k * 60} ${Math.cos(a) * 3} ${Math.sin(a) * 3})`}
                fill={i % 2 ? "#d48a78" : "#e8b48a"}
                opacity="0.95"
              />
            );
          })}
          <circle r="1.5" fill="#d4a865" />
        </g>
      ))}
      {/* drifting petals */}
      {[
        [80, 80],
        [180, 60],
        [260, 100],
        [120, 110],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="3"
          ry="1.4"
          transform={`rotate(${i * 40} ${x} ${y})`}
          fill="#d48a78"
          opacity="0.7"
        />
      ))}
    </>
  );
}

function PredawnCrescent({ slug }: { slug: string }) {
  const g = uid(slug, "pc");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1228" />
          <stop offset="55%" stopColor="#2a3858" />
          <stop offset="85%" stopColor="#a86848" />
          <stop offset="100%" stopColor="#3a1a18" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <Stars seed={slug} count={45} region={[0, 0, 320, 110]} />
      <Crescent id={g + "m"} cx={80} cy={60} r={20} />
      {/* tiny star next to crescent */}
      <g transform="translate(118 50)">
        <polygon points="0,-5 1.5,-1.5 5,0 1.5,1.5 0,5 -1.5,1.5 -5,0 -1.5,-1.5" fill="#fff4c4" />
      </g>
      {/* distant hills with date palms */}
      <path d="M0 150 Q80 138 160 148 T320 144 L320 200 L0 200 Z" fill="#1a1018" />
      <path d="M0 170 Q120 160 220 168 T320 168 L320 200 L0 200 Z" fill="#080406" />
      {[60, 250].map((x, i) => (
        <g key={i} fill="#000">
          <rect x={x} y="125" width="2.5" height="45" />
          {Array.from({ length: 7 }, (_, k) => {
            const a = -Math.PI / 2 + (k - 3) * 0.4;
            return (
              <line
                key={k}
                x1={x + 1.25}
                y1={125}
                x2={x + 1.25 + Math.cos(a) * 14}
                y2={125 + Math.sin(a) * 14}
                stroke="#000"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}
    </>
  );
}

function MosqueSunset({ slug }: { slug: string }) {
  const g = uid(slug, "ms");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1838" />
          <stop offset="40%" stopColor="#c86a3a" />
          <stop offset="70%" stopColor="#e8b86a" />
          <stop offset="100%" stopColor="#7a3a22" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <circle cx="160" cy="125" r="32" fill="#fde4a8" opacity="0.95" />
      <circle cx="160" cy="125" r="60" fill="#fde4a8" opacity="0.2" />
      {/* mosque silhouette */}
      <g fill="#1a0a18">
        {/* base */}
        <rect x="60" y="135" width="200" height="50" />
        {/* central dome */}
        <path d="M120 135 Q120 95 160 95 Q200 95 200 135 Z" />
        {/* dome spire + crescent */}
        <rect x="158.5" y="80" width="3" height="15" />
        <g transform="translate(160 76)" fill="#fde4a8">
          <path d="M-4 0 A4 4 0 1 0 4 0 A3 3 0 1 1 -4 0 Z" />
        </g>
        {/* side small domes */}
        <path d="M80 135 Q80 115 95 115 Q110 115 110 135 Z" />
        <path d="M210 135 Q210 115 225 115 Q240 115 240 135 Z" />
        {/* minarets */}
        <rect x="55" y="80" width="5" height="55" />
        <polygon points="52,80 63,80 57.5,68" />
        <rect x="260" y="80" width="5" height="55" />
        <polygon points="257,80 268,80 262.5,68" />
        {/* arched entry */}
      </g>
      <path d="M150 185 Q150 160 160 160 Q170 160 170 185 Z" fill="#5a2a18" />
      {/* foreground */}
      <path d="M0 185 L320 185 L320 200 L0 200 Z" fill="#0a0408" />
      <g opacity="0.5">
        <Stars seed={slug + "m"} count={10} region={[0, 0, 320, 50]} color="#fde4a8" />
      </g>
    </>
  );
}

function Mountains({ slug }: { slug: string }) {
  const g = uid(slug, "mt");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2848" />
          <stop offset="55%" stopColor="#3a5878" />
          <stop offset="100%" stopColor="#d8a878" />
        </linearGradient>
        <radialGradient id={g + "s"} cx="0.5" cy="0.7" r="0.4">
          <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#fff4c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <ellipse cx="160" cy="140" rx="120" ry="40" fill={`url(#${g}s)`} />
      <circle cx="160" cy="120" r="14" fill="#fff4c4" opacity="0.9" />
      {/* mountain layers */}
      <path
        d="M0 150 L60 100 L110 140 L160 90 L210 135 L270 105 L320 145 L320 200 L0 200 Z"
        fill="#1a2438"
        opacity="0.95"
      />
      <path
        d="M0 165 L50 130 L100 160 L160 125 L220 158 L280 130 L320 160 L320 200 L0 200 Z"
        fill="#0e1828"
      />
      <path d="M0 180 L80 165 L160 178 L240 168 L320 180 L320 200 L0 200 Z" fill="#050810" />
      {/* compass rose */}
      <g transform="translate(265 50)" stroke="#e8c878" strokeWidth="0.8" fill="none">
        <circle r="18" />
        <circle r="12" opacity="0.6" />
        <polygon points="0,-18 3,0 0,18 -3,0" fill="#e8c878" />
        <polygon points="-18,0 0,3 18,0 0,-3" fill="#e8c878" opacity="0.7" />
      </g>
    </>
  );
}

function PartedSea({ slug }: { slug: string }) {
  const g = uid(slug, "ps");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2858" />
          <stop offset="55%" stopColor="#0e3a58" />
          <stop offset="100%" stopColor="#062028" />
        </linearGradient>
        <radialGradient id={g + "l"} cx="0.5" cy="0.5" r="0.3">
          <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fff4c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <ellipse cx="160" cy="100" rx="60" ry="120" fill={`url(#${g}l)`} />
      {/* left wall of water */}
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={`l${i}`}
          d={`M0 ${60 + i * 18} Q60 ${50 + i * 18} 140 ${70 + i * 18}`}
          stroke="#5a8aaa"
          strokeWidth="1"
          fill="none"
          opacity={0.65 - i * 0.05}
        />
      ))}
      {/* right wall */}
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={`r${i}`}
          d={`M180 ${70 + i * 18} Q260 ${50 + i * 18} 320 ${60 + i * 18}`}
          stroke="#5a8aaa"
          strokeWidth="1"
          fill="none"
          opacity={0.65 - i * 0.05}
        />
      ))}
      {/* sea floor corridor */}
      <path d="M140 80 L180 80 L210 200 L110 200 Z" fill="#7a5a3a" opacity="0.55" />
      <path d="M148 100 L172 100 L195 200 L125 200 Z" fill="#8a6a48" opacity="0.6" />
      {/* foam at parted edges */}
      <path
        d="M140 80 Q142 130 110 200"
        stroke="#cfe8f0"
        strokeWidth="1.2"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M180 80 Q178 130 210 200"
        stroke="#cfe8f0"
        strokeWidth="1.2"
        fill="none"
        opacity="0.8"
      />
      <Stars seed={slug} count={20} region={[0, 0, 320, 60]} />
    </>
  );
}

function ArchCourtyard({ slug }: { slug: string }) {
  const g = uid(slug, "ac");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1c38" />
          <stop offset="55%" stopColor="#c47a48" />
          <stop offset="100%" stopColor="#7a4028" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <circle cx="160" cy="130" r="30" fill="#fde4a8" opacity="0.9" />
      <circle cx="160" cy="130" r="55" fill="#fde4a8" opacity="0.2" />
      {/* distant minarets */}
      <g fill="#1a0a18" opacity="0.85">
        <rect x="40" y="90" width="3" height="60" />
        <polygon points="38,90 45,90 41.5,82" />
        <rect x="280" y="95" width="3" height="55" />
        <polygon points="278,95 285,95 281.5,87" />
      </g>
      {/* central arch (mihrab) silhouette as framing */}
      <g fill="#0a0408">
        <path d="M0 200 L0 60 L80 60 L80 200 Z" />
        <path d="M320 200 L320 60 L240 60 L240 200 Z" />
        <path d="M80 60 L80 110 Q80 50 160 50 Q240 50 240 110 L240 60 Z" />
      </g>
      <path
        d="M80 110 Q80 50 160 50 Q240 50 240 110"
        stroke="#e8c878"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M0 188 L320 188 L320 200 L0 200 Z" fill="#0a0408" />
    </>
  );
}

function TwilightCircuit({ slug }: { slug: string }) {
  const g = uid(slug, "tc");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1428" />
          <stop offset="60%" stopColor="#1a3858" />
          <stop offset="100%" stopColor="#2a5868" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <Stars seed={slug} count={25} region={[0, 0, 320, 100]} color="#aac8e8" />
      {/* horizon glow */}
      <ellipse cx="160" cy="200" rx="240" ry="50" fill="#e8c878" opacity="0.18" />
      {/* circuit grid */}
      <g stroke="#e8c878" strokeWidth="0.7" fill="none" opacity="0.6">
        {Array.from({ length: 10 }, (_, i) => {
          const y = 70 + i * 13;
          return (
            <line key={`h${i}`} x1="0" y1={y} x2="320" y2={y} opacity={0.25 + (i % 3) * 0.1} />
          );
        })}
        {Array.from({ length: 16 }, (_, i) => {
          const x = i * 20 + 10;
          return (
            <line key={`v${i}`} x1={x} y1="70" x2={x} y2="200" opacity={0.18 + (i % 4) * 0.06} />
          );
        })}
      </g>
      {/* central geometric "core" */}
      <g transform="translate(160 110)">
        <polygon points="-26,0 0,-26 26,0 0,26" fill="none" stroke="#e8c878" strokeWidth="1.4" />
        <polygon points="-18,0 0,-18 18,0 0,18" fill="none" stroke="#fff4c4" strokeWidth="0.7" />
        <circle r="5" fill="#fff4c4" />
        <circle r="14" fill="#e8c878" opacity="0.15" />
      </g>
      {/* nodes */}
      {[
        [60, 130],
        [260, 130],
        [100, 170],
        [220, 170],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#fff4c4" />
      ))}
    </>
  );
}

function LabyrinthDusk({ slug }: { slug: string }) {
  const g = uid(slug, "ld");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0a28" />
          <stop offset="55%" stopColor="#3a1a48" />
          <stop offset="100%" stopColor="#0a0418" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      {/* dim sun */}
      <circle cx="220" cy="70" r="14" fill="#c46a4a" opacity="0.7" />
      <circle cx="220" cy="70" r="34" fill="#c46a4a" opacity="0.15" />
      {/* concentric walled labyrinth in perspective */}
      <g stroke="#e8c878" strokeWidth="0.7" fill="none" opacity="0.75">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={50 + i * 18} y={120 + i * 8} width={220 - i * 36} height={70 - i * 16} />
        ))}
      </g>
      {/* dark towers */}
      <g fill="#000">
        <rect x="20" y="90" width="14" height="100" />
        <rect x="286" y="100" width="14" height="90" />
        <polygon points="20,90 34,90 27,78" />
        <polygon points="286,100 300,100 293,88" />
      </g>
      <Stars seed={slug} count={14} region={[0, 0, 320, 60]} color="#c8a8e8" />
      <path d="M0 188 L320 188 L320 200 L0 200 Z" fill="#000" />
    </>
  );
}

function CompassDawn({ slug }: { slug: string }) {
  const g = uid(slug, "cd");
  return (
    <>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e2848" />
          <stop offset="55%" stopColor="#d4a868" />
          <stop offset="100%" stopColor="#8a4a2a" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${g})`} />
      <circle cx="160" cy="115" r="40" fill="#fff4c4" opacity="0.18" />
      <circle cx="160" cy="115" r="22" fill="#fff4d8" opacity="0.85" />
      {/* horizon */}
      <path d="M0 150 L320 150 L320 200 L0 200 Z" fill="#3a2018" opacity="0.85" />
      <path d="M0 175 L320 175 L320 200 L0 200 Z" fill="#1a0a08" />
      {/* compass rose centered on sun */}
      <g transform="translate(160 115)" stroke="#0e2848" fill="none">
        <circle r="46" strokeWidth="1" opacity="0.65" />
        <circle r="34" strokeWidth="0.7" opacity="0.55" />
        {[0, 45, 90, 135].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <polygon
              points="0,-46 4,0 0,46 -4,0"
              fill="#0e2848"
              opacity={deg % 90 === 0 ? 0.9 : 0.5}
            />
          </g>
        ))}
        <circle r="3" fill="#0e2848" />
      </g>
      {/* prayer-bead string along bottom */}
      <g fill="#e8c878">
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={20 + i * 12} cy={186} r={i % 8 === 0 ? 3 : 2} opacity="0.85" />
        ))}
      </g>
    </>
  );
}

const SCENES: Record<Scene, (props: { slug: string }) => React.ReactElement> = {
  nightSky: NightSky,
  divineLight: DivineLight,
  desertSunset: DesertSunset,
  stormDark: StormDark,
  mistyForest: MistyForest,
  cityLights: CityLights,
  denseForest: DenseForest,
  floralMorning: FloralMorning,
  predawnCrescent: PredawnCrescent,
  mosqueSunset: MosqueSunset,
  mountains: Mountains,
  partedSea: PartedSea,
  archCourtyard: ArchCourtyard,
  twilightCircuit: TwilightCircuit,
  labyrinthDusk: LabyrinthDusk,
  compassDawn: CompassDawn,
};

export function PostCover({
  slug,
  title,
  className,
  decorative = false,
}: {
  slug: string;
  title: string;
  className?: string;
  /** Hide from screen readers when the title is already next to it. */
  decorative?: boolean;
}) {
  const scene = sceneFor(slug, title);
  const Renderer = SCENES[scene];
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
      className={className}
    >
      <Renderer slug={slug} />
    </svg>
  );
}
