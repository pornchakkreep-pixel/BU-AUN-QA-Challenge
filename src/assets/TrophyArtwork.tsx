import type {SVGProps} from 'react';
import {useQuest} from '../app/QuestContext';

export function TrophyArtwork({className = ''}: {className?: string}) {
  const {t} = useQuest();
  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      aria-label={t.hero.trophyAlt}
      role="img"
    >
      {/* Festive Crimson & Champagne Gold ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full opacity-80 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 209, 102, 0.34), rgba(201, 42, 55, 0.32) 52%, transparent 78%)',
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="w-full max-w-[320px] sm:max-w-[360px] h-auto drop-shadow-[0_24px_38px_rgba(3,12,9,0.78)] arena-float"
      >
        <defs>
          <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4CC" />
            <stop offset="32%" stopColor="#FFD166" />
            <stop offset="72%" stopColor="#E5A93B" />
            <stop offset="100%" stopColor="#B87614" />
          </linearGradient>
          <linearGradient id="trophyGoldSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFE18C" />
            <stop offset="50%" stopColor="#C98A2B" />
            <stop offset="100%" stopColor="#8C5410" />
          </linearGradient>
          <linearGradient id="trophyShine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="podiumTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DF3644" />
            <stop offset="100%" stopColor="#991B26" />
          </linearGradient>
          <linearGradient id="podiumBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1F7A5C" />
            <stop offset="100%" stopColor="#091C16" />
          </linearGradient>
          <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="55%" stopColor="#FFD166" />
            <stop offset="100%" stopColor="#DF3644" />
          </linearGradient>
          <linearGradient id="streakGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD166" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFD166" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#C92A37" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle New Year celebration rays */}
        <polygon points="40,70 140,20 185,175 85,205" fill="url(#streakGrad)" />
        <polygon points="210,30 325,85 265,220 175,180" fill="url(#streakGrad)" />

        {/* Orbital golden ring */}
        <ellipse
          cx="180"
          cy="255"
          rx="124"
          ry="34"
          fill="none"
          stroke="#FFD166"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        {/* Floating stepped 3D podium in Festive Crimson & Evergreen */}
        <g>
          <ellipse cx="180" cy="306" rx="108" ry="20" fill="#030A08" fillOpacity="0.72" />
          <path
            d="M84 268 C84 256 276 256 276 268 L276 296 C276 312 84 312 84 296 Z"
            fill="url(#podiumBody)"
            stroke="#FFD166"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <ellipse cx="180" cy="268" rx="96" ry="18" fill="url(#podiumTop)" />
          <ellipse
            cx="180"
            cy="264"
            rx="68"
            ry="11"
            fill="#0A1A15"
            stroke="#FFD166"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </g>

        {/* Trophy Pedestal */}
        <path
          d="M142 252 L152 224 L208 224 L218 252 C218 260 142 260 142 252 Z"
          fill="url(#trophyGoldSide)"
        />
        <ellipse cx="180" cy="224" rx="28" ry="6" fill="#FFE699" />
        <rect x="166" y="182" width="28" height="44" rx="8" fill="url(#trophyGold)" />

        {/* Festive Holly Ribbon Accent on Stem */}
        <rect x="163" y="196" width="34" height="10" rx="5" fill="#C92A37" />
        <circle cx="180" cy="201" r="4" fill="#FFD166" />

        {/* Trophy Handles */}
        <path
          d="M122 104 C82 104 82 162 128 168"
          fill="none"
          stroke="url(#trophyGold)"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M238 104 C278 104 278 162 232 168"
          fill="none"
          stroke="url(#trophyGoldSide)"
          strokeWidth="13"
          strokeLinecap="round"
        />

        {/* Trophy Cup Body */}
        <path
          d="M114 86 C114 78 246 78 246 86 L236 154 C230 184 206 196 180 196 C154 196 130 184 124 154 Z"
          fill="url(#trophyGold)"
        />
        <path
          d="M128 96 L154 96 L150 172 C138 166 132 152 130 138 Z"
          fill="url(#trophyShine)"
        />
        <ellipse cx="180" cy="86" rx="66" ry="12" fill="#FFF4CC" />
        <ellipse cx="180" cy="86" rx="54" ry="8" fill="#A66212" fillOpacity="0.72" />

        {/* Center Shield Emblem */}
        <path
          d="M180 112 L202 122 L198 148 C195 160 180 168 180 168 C180 168 165 160 162 148 L158 122 Z"
          fill="#0E211B"
          stroke="#FFF4CC"
          strokeWidth="2.5"
        />
        <text
          x="180"
          y="148"
          textAnchor="middle"
          fill="#FFD166"
          fontSize="20"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          #1
        </text>

        {/* Floating Crown */}
        <g transform="translate(180 44)">
          <path
            d="M-30 16 L-34 -8 L-14 6 L0 -16 L14 6 L34 -8 L30 16 Z"
            fill="url(#crownGrad)"
            stroke="#FFF7D6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="-30" y="15" width="60" height="8" rx="4" fill="#FFD166" />
          <circle cx="0" cy="-18" r="4" fill="#FFF7D6" />
          <circle cx="-34" cy="-10" r="3" fill="#FFF7D6" />
          <circle cx="34" cy="-10" r="3" fill="#FFF7D6" />
        </g>

        {/* Left Festive Gift / Snowflake Card */}
        <g transform="translate(66 134) rotate(-14)">
          <rect
            x="-20"
            y="-20"
            width="40"
            height="40"
            rx="12"
            fill="#0E211B"
            stroke="#FFD166"
            strokeOpacity="0.6"
          />
          <SnowflakeIcon />
        </g>

        {/* Right New Year Star Card */}
        <g transform="translate(292 124) rotate(12)">
          <rect
            x="-20"
            y="-20"
            width="40"
            height="40"
            rx="12"
            fill="#6E1423"
            stroke="#FFD166"
            strokeOpacity="0.65"
          />
          <StarShape x={0} y={0} rOuter={11} rInner={4.8} fill="#FFD166" />
        </g>

        {/* New Year Sparkles & Snowflakes */}
        <StarShape x={94} y={66} rOuter={9} rInner={4} fill="#FFD166" />
        <StarShape x={274} y={64} rOuter={7} rInner={3} fill="#FAF7F2" />
        <StarShape x={74} y={222} rOuter={7} rInner={3} fill="#C4D9D0" />
        <StarShape x={290} y={214} rOuter={8} rInner={3.5} fill="#DF3644" />
      </svg>
    </div>
  );
}

function SnowflakeIcon() {
  return (
    <g stroke="#FAF7F2" strokeWidth="2.2" strokeLinecap="round">
      <line x1="0" y1="-11" x2="0" y2="11" />
      <line x1="-9.5" y1="-5.5" x2="9.5" y2="5.5" />
      <line x1="-9.5" y1="5.5" x2="9.5" y2="-5.5" />
      <circle cx="0" cy="0" r="2.5" fill="#FFD166" stroke="none" />
    </g>
  );
}

function StarShape({
  x,
  y,
  rOuter,
  rInner,
  fill,
}: {
  x: number;
  y: number;
  rOuter: number;
  rInner: number;
  fill: string;
} & SVGProps<SVGPolygonElement>) {
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${(x + Math.cos(angle) * r).toFixed(1)},${(y + Math.sin(angle) * r).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} />;
}
