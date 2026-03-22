import "./SpreadIllustration.css";

type Props = {
  variant: string;
  title: string;
};

function Starfield({ seed = 0 }: { seed?: number }) {
  const dots = Array.from({ length: 48 }, (_, i) => {
    const x = ((i * 9301 + seed * 49297) % 100) / 100;
    const y = ((i * 7919 + seed * 104729) % 100) / 100;
    const r = 0.3 + ((i * 17) % 10) / 10;
    const o = 0.35 + ((i * 13) % 10) / 25;
    return (
      <circle
        key={i}
        cx={`${x * 100}%`}
        cy={`${y * 100}%`}
        r={r}
        fill="var(--illus-star)"
        opacity={o}
        className="spread-illus__twinkle"
        style={{ animationDelay: `${(i % 7) * 0.2}s` }}
      />
    );
  });
  return <g>{dots}</g>;
}

export function SpreadIllustration({ variant, title }: Props) {
  return (
    <figure className="spread-illus" aria-hidden>
      <svg
        viewBox="0 0 400 280"
        className="spread-illus__svg"
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--illus-sky-top)" />
            <stop offset="100%" stopColor="var(--illus-sky-bot)" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="var(--illus-glow)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--illus-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#sky)" />
        <rect width="400" height="280" fill="url(#glow)" />
        <Starfield seed={variant.length} />
        <Scene variant={variant} />
      </svg>
    </figure>
  );
}

function Scene({ variant }: { variant: string }) {
  switch (variant) {
    case "chain":
      return (
        <g>
          <circle cx="200" cy="120" r="36" fill="var(--illus-accent)" opacity="0.15" />
          <circle cx="200" cy="120" r="22" fill="var(--illus-accent-soft)" opacity="0.35" />
          <text x="200" y="128" textAnchor="middle" fill="var(--illus-accent)" fontSize="22" fontFamily="var(--font-display)">
            ?
          </text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle
              key={i}
              cx={80 + (i % 4) * 80}
              cy={40 + Math.floor(i / 4) * 40}
              r="3"
              fill="var(--illus-star)"
              opacity="0.7"
            />
          ))}
        </g>
      );
    case "predecessors":
      return (
        <g>
          <rect x="110" y="70" width="70" height="90" rx="4" fill="var(--illus-paper)" opacity="0.9" />
          <rect x="190" y="60" width="70" height="90" rx="4" fill="var(--illus-paper2)" opacity="0.85" />
          <rect x="270" y="75" width="70" height="90" rx="4" fill="var(--illus-paper)" opacity="0.88" />
          <path d="M120 90h50M120 105h40M200 85h45M200 100h35M280 95h50" stroke="var(--illus-ink)" strokeWidth="2" opacity="0.35" />
        </g>
      );
    case "los-alamos":
      return (
        <g>
          <path d="M40 200 L360 200" stroke="var(--illus-path)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="120" cy="200" r="10" fill="var(--illus-accent)" />
          <circle cx="260" cy="200" r="10" fill="var(--illus-accent2)" />
          <rect x="175" y="130" width="50" height="55" rx="6" fill="var(--illus-building)" />
          <path d="M175 130 L200 100 L225 130Z" fill="var(--illus-roof)" />
        </g>
      );
    case "popularization":
      return (
        <g>
          <rect x="95" y="85" width="210" height="120" rx="8" fill="var(--illus-paper)" opacity="0.95" />
          <text x="200" y="120" textAnchor="middle" fill="var(--illus-ink)" fontSize="14" opacity="0.45" fontFamily="var(--font-ui)">
            QJRAS · 1975 · JBIS
          </text>
          <path d="M120 145h160M120 165h120M120 185h140" stroke="var(--illus-ink)" strokeWidth="2" opacity="0.25" />
        </g>
      );
    case "criticism":
      return (
        <g>
          <ellipse cx="200" cy="130" rx="90" ry="50" fill="none" stroke="var(--illus-accent)" strokeWidth="3" opacity="0.4" strokeDasharray="6 8" />
          <text x="200" y="138" textAnchor="middle" fill="var(--illus-accent2)" fontSize="18" fontFamily="var(--font-display)">
            Fermi?
          </text>
        </g>
      );
    case "drake":
      return (
        <g>
          <text x="200" y="95" textAnchor="middle" fill="var(--illus-accent)" fontSize="13" fontFamily="var(--font-ui)" opacity="0.8">
            N = R* · fp · ne · fl · fi · fc · L
          </text>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={85 + i * 32}
              y={120}
              width="22"
              height={20 + (i % 4) * 12}
              rx="3"
              fill="var(--illus-bar)"
              opacity={0.55 + 0.05 * i}
            />
          ))}
        </g>
      );
    case "filter":
      return (
        <g>
          <path d="M120 60 L280 60 L240 200 L160 200 Z" fill="var(--illus-funnel)" opacity="0.45" stroke="var(--illus-accent)" strokeWidth="2" />
          <circle cx="200" cy="230" r="8" fill="var(--illus-accent2)" />
        </g>
      );
    case "grabby":
      return (
        <g>
          <circle cx="200" cy="140" r="70" fill="none" stroke="var(--illus-wave)" strokeWidth="2" opacity="0.35" />
          <circle cx="200" cy="140" r="45" fill="none" stroke="var(--illus-wave)" strokeWidth="2" opacity="0.55" />
          <circle cx="200" cy="140" r="12" fill="var(--illus-accent)" />
          <path d="M200 140 L320 80" stroke="var(--illus-accent2)" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "anthropic":
      return (
        <g>
          <ellipse cx="200" cy="140" rx="100" ry="65" fill="var(--illus-mirror)" opacity="0.25" />
          <circle cx="200" cy="135" r="22" fill="var(--illus-accent-soft)" opacity="0.6" />
          <circle cx="195" cy="130" r="4" fill="var(--illus-ink)" opacity="0.5" />
          <circle cx="208" cy="132" r="4" fill="var(--illus-ink)" opacity="0.5" />
        </g>
      );
    case "rare-earth":
      return (
        <g>
          <circle cx="200" cy="150" r="55" fill="var(--illus-planet)" opacity="0.85" />
          <path d="M150 140 Q200 120 250 140 T280 170" fill="none" stroke="var(--illus-cloud)" strokeWidth="3" opacity="0.5" />
        </g>
      );
    case "brain":
      return (
        <g>
          <path
            d="M170 100 Q200 70 230 100 Q250 130 230 170 Q200 200 170 170 Q150 130 170 100"
            fill="var(--illus-brain)"
            opacity="0.55"
          />
          <circle cx="200" cy="200" r="4" fill="var(--illus-accent)" />
        </g>
      );
    case "early":
      return (
        <g>
          <path d="M120 200 L200 80 L280 200Z" fill="var(--illus-dawn)" opacity="0.35" />
          <circle cx="200" cy="210" r="6" fill="var(--illus-accent2)" />
        </g>
      );
    case "impact":
      return (
        <g>
          <circle cx="200" cy="130" r="40" fill="var(--illus-moon)" opacity="0.5" />
          <path d="M160 180 L240 100" stroke="var(--illus-streak)" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "selfdestruct":
      return (
        <g>
          <path d="M200 70 L220 120 L180 120 Z" fill="var(--illus-warning)" opacity="0.7" />
          <rect x="175" y="125" width="50" height="70" rx="6" fill="var(--illus-tower)" opacity="0.65" />
        </g>
      );
    case "berserker":
      return (
        <g>
          <circle cx="140" cy="140" r="18" fill="var(--illus-ship)" />
          <path d="M160 140 L280 90 L280 190 Z" fill="var(--illus-beam)" opacity="0.25" />
          <circle cx="280" cy="140" r="10" fill="var(--illus-target)" opacity="0.55" />
        </g>
      );
    case "radio":
      return (
        <g>
          <path d="M120 160 Q200 100 280 160" fill="none" stroke="var(--illus-radio)" strokeWidth="3" opacity="0.45" />
          <rect x="185" y="165" width="30" height="22" rx="4" fill="var(--illus-box)" opacity="0.7" />
        </g>
      );
    case "weirdsignal":
      return (
        <g>
          <path
            d="M60 160 L100 120 L140 180 L180 90 L220 170 L260 110 L300 150 L340 130"
            fill="none"
            stroke="var(--illus-signal)"
            strokeWidth="2"
            opacity="0.65"
          />
        </g>
      );
    case "settle":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={100 + i * 45} cy={140 + (i % 2) * 15} r="8" fill="var(--illus-node)" opacity={0.35 + i * 0.1} />
          ))}
        </g>
      );
    case "vr":
      return (
        <g>
          <rect x="130" y="95" width="140" height="90" rx="14" fill="var(--illus-vr)" opacity="0.45" stroke="var(--illus-accent)" strokeWidth="2" />
          <rect x="150" y="115" width="100" height="55" rx="8" fill="var(--illus-screen)" opacity="0.55" />
        </g>
      );
    case "ai":
      return (
        <g>
          <rect x="150" y="95" width="100" height="90" rx="10" fill="var(--illus-chip)" opacity="0.55" />
          <path d="M170 120h60M170 135h45M170 150h55" stroke="var(--illus-trace)" strokeWidth="2" opacity="0.45" />
        </g>
      );
    case "resources":
      return (
        <g>
          <path d="M80 180 L120 120 L160 180 L200 110 L240 180 L280 115 L320 180" fill="none" stroke="var(--illus-path)" strokeWidth="3" opacity="0.45" />
        </g>
      );
    case "bits":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={110 + i * 28} y={120 + (i % 2) * 12} width="18" height="18" fill="var(--illus-bit)" opacity="0.5" />
          ))}
          <path d="M120 200 L280 80" stroke="var(--illus-laser)" strokeWidth="2" opacity="0.35" strokeDasharray="4 6" />
        </g>
      );
    case "oxygen":
      return (
        <g>
          <circle cx="200" cy="150" r="60" fill="var(--illus-atmo)" opacity="0.35" />
          <text x="200" y="155" textAnchor="middle" fill="var(--illus-accent)" fontSize="16" opacity="0.55" fontFamily="var(--font-ui)">
            O2
          </text>
        </g>
      );
    case "listen":
      return (
        <g>
          <ellipse cx="200" cy="150" rx="70" ry="35" fill="none" stroke="var(--illus-dish)" strokeWidth="3" opacity="0.55" />
          <circle cx="200" cy="150" r="8" fill="var(--illus-dish)" opacity="0.45" />
        </g>
      );
    case "hourglass":
      return (
        <g>
          <path d="M170 70 L230 70 L200 130 L230 190 L170 190 L200 130 Z" fill="var(--illus-glass)" opacity="0.45" stroke="var(--illus-accent)" strokeWidth="2" />
        </g>
      );
    case "distance":
      return (
        <g>
          <circle cx="120" cy="140" r="12" fill="var(--illus-world)" />
          <circle cx="280" cy="140" r="10" fill="var(--illus-world2)" />
          <path d="M132 140 H268" stroke="var(--illus-line)" strokeWidth="2" strokeDasharray="6 8" opacity="0.55" />
        </g>
      );
    case "ice":
      return (
        <g>
          <ellipse cx="200" cy="160" rx="90" ry="45" fill="var(--illus-ice)" opacity="0.45" />
          <path d="M140 150 L260 150" stroke="var(--illus-crack)" strokeWidth="2" opacity="0.35" />
        </g>
      );
    case "ears":
      return (
        <g>
          <path d="M140 120 Q200 80 260 120" fill="none" stroke="var(--illus-ear)" strokeWidth="6" opacity="0.45" strokeLinecap="round" />
          <path d="M140 180 Q200 220 260 180" fill="none" stroke="var(--illus-ear)" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
        </g>
      );
    case "darkforest":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M${60 + i * 45} 200 L${75 + i * 45} 110 L${90 + i * 45} 200Z`}
              fill="var(--illus-tree)"
              opacity={0.25 + (i % 3) * 0.1}
            />
          ))}
          <circle cx="320" cy="120" r="4" fill="var(--illus-eye)" opacity="0.55" />
        </g>
      );
    case "zoo":
      return (
        <g>
          <rect x="120" y="100" width="160" height="100" rx="12" fill="none" stroke="var(--illus-cage)" strokeWidth="3" opacity="0.45" />
          <circle cx="200" cy="155" r="22" fill="var(--illus-earth)" opacity="0.65" />
        </g>
      );
    case "planetarium":
      return (
        <g>
          <circle cx="200" cy="140" r="85" fill="none" stroke="var(--illus-dome)" strokeWidth="2" opacity="0.4" />
          <circle cx="200" cy="140" r="40" fill="var(--illus-core)" opacity="0.25" />
        </g>
      );
    case "ufo":
      return (
        <g>
          <ellipse cx="200" cy="120" rx="50" ry="16" fill="var(--illus-saucer)" opacity="0.55" />
          <ellipse cx="200" cy="190" rx="30" ry="10" fill="var(--illus-shadow)" opacity="0.2" />
        </g>
      );
    case "seti":
      return (
        <g>
          <path d="M120 180 L160 100 L200 180 L240 100 L280 180" fill="none" stroke="var(--illus-dish)" strokeWidth="4" opacity="0.5" />
          <circle cx="200" cy="100" r="6" fill="var(--illus-dish)" />
        </g>
      );
    case "dyson":
      return (
        <g>
          <circle cx="200" cy="140" r="28" fill="var(--illus-sun)" opacity="0.85" />
          <circle cx="200" cy="140" r="55" fill="none" stroke="var(--illus-ring)" strokeWidth="3" opacity="0.45" />
          <circle cx="200" cy="140" r="75" fill="none" stroke="var(--illus-ring)" strokeWidth="2" opacity="0.25" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="200" cy="140" r="40" fill="var(--illus-accent)" opacity="0.2" />
        </g>
      );
  }
}
