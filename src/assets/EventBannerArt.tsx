import {useQuest} from '../app/QuestContext';

export function EventBannerArt({className = ''}: {className?: string}) {
  const {t} = useQuest();
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#FAF7F2]/15 bg-[#0A1A15] ${className}`}
      aria-label={t.eventCard.bannerAlt}
      role="img"
    >
      <svg
        viewBox="0 0 440 220"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="evBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#091D17" />
            <stop offset="52%" stopColor="#164A39" />
            <stop offset="100%" stopColor="#7C1B27" />
          </linearGradient>
          <linearGradient id="evAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="100%" stopColor="#FFD166" />
          </linearGradient>
        </defs>
        <rect width="440" height="220" fill="url(#evBg)" />
        {/* Soft festive glows */}
        <circle cx="370" cy="42" r="90" fill="#FFD166" fillOpacity="0.16" />
        <circle cx="54" cy="186" r="76" fill="#050E0B" fillOpacity="0.4" />

        {/* Subtle geometric snowflakes */}
        <circle cx="205" cy="34" r="2.5" fill="#FAF7F2" fillOpacity="0.65" />
        <circle cx="242" cy="184" r="2" fill="#FFD166" fillOpacity="0.7" />
        <circle cx="408" cy="176" r="2.5" fill="#FAF7F2" fillOpacity="0.5" />

        {/* Floating layered 3D stage cards */}
        <g transform="translate(230 34)">
          <rect
            x="0"
            y="18"
            width="162"
            height="112"
            rx="18"
            fill="#050E0B"
            fillOpacity="0.5"
          />
          <rect
            x="10"
            y="8"
            width="162"
            height="112"
            rx="18"
            fill="#0E211B"
            stroke="#FFD166"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          <rect x="26" y="26" width="52" height="10" rx="5" fill="#DF3644" />
          <rect x="26" y="48" width="124" height="10" rx="5" fill="#FAF7F2" fillOpacity="0.88" />
          <rect x="26" y="66" width="96" height="8" rx="4" fill="#C4D9D0" fillOpacity="0.45" />
          <rect x="26" y="88" width="64" height="18" rx="9" fill="#1F7A5C" />
          <circle cx="136" cy="96" r="14" fill="url(#evAccent)" />
          <path
            d="M131 96 L135 100 L142 92"
            fill="none"
            stroke="#071310"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Left emblem & event label */}
        <g transform="translate(28 38)">
          <rect x="0" y="0" width="52" height="52" rx="16" fill="url(#evAccent)" />
          <path
            d="M26 13 L38 20 L35 33 C33 38 26 41 26 41 C26 41 19 38 17 33 L14 20 Z"
            fill="#071310"
          />
          <text
            x="0"
            y="84"
            fill="#FAF7F2"
            fontSize="22"
            fontWeight="700"
            fontFamily="Space Grotesk, Kanit, sans-serif"
          >
            AUN-QA
          </text>
          <text
            x="0"
            y="108"
            fill="#FFD166"
            fontSize="14"
            fontWeight="600"
            fontFamily="Space Grotesk, Kanit, sans-serif"
          >
            QUALITY QUEST
          </text>
          <text
            x="0"
            y="134"
            fill="#C4D9D0"
            fontSize="12"
            fontFamily="Noto Sans Thai, Noto Sans SC, sans-serif"
          >
            Onsite &amp; Online Experience
          </text>
        </g>
      </svg>
    </div>
  );
}
