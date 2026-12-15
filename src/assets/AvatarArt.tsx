import {User} from 'lucide-react';
import type {AvatarId} from '../types/quest';

export type AvatarSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'w-10 h-10 rounded-xl',
  md: 'w-14 h-14 rounded-2xl',
  lg: 'w-20 h-20 rounded-3xl',
};

export interface AvatarArtProps {
  avatarId: AvatarId | string | null | undefined;
  size?: AvatarSize;
  alt?: string;
  className?: string;
}

export function AvatarArt({
  avatarId,
  size = 'md',
  alt,
  className = '',
}: AvatarArtProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (
    avatarId !== 'tiger' &&
    avatarId !== 'fox' &&
    avatarId !== 'panda' &&
    avatarId !== 'astronaut' &&
    avatarId !== 'robot'
  ) {
    return (
      <div
        className={`${sizeClass} flex items-center justify-center bg-[#152E26] border border-[#FAF7F2]/20 text-[#C4D9D0] shrink-0 ${className}`}
        role={alt ? 'img' : undefined}
        aria-label={alt}
        aria-hidden={alt ? undefined : true}
      >
        <User className="w-1/2 h-1/2" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} overflow-hidden shrink-0 shadow-[0_10px_24px_-10px_rgba(4,9,32,0.85)] border border-white/15 ${className}`}
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    >
      <svg viewBox="0 0 96 96" className="w-full h-full block" aria-hidden="true">
        {avatarId === 'tiger' && <TigerSvg />}
        {avatarId === 'fox' && <FoxSvg />}
        {avatarId === 'panda' && <PandaSvg />}
        {avatarId === 'astronaut' && <AstronautSvg />}
        {avatarId === 'robot' && <RobotSvg />}
      </svg>
    </div>
  );
}

function TigerSvg() {
  return (
    <g>
      <defs>
        <linearGradient id="bgTiger" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B243E" />
          <stop offset="100%" stopColor="#18243E" />
        </linearGradient>
        <linearGradient id="furTiger" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFA352" />
          <stop offset="100%" stopColor="#FF763B" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bgTiger)" />
      <circle cx="24" cy="28" r="11" fill="#FF8C42" />
      <circle cx="24" cy="28" r="6" fill="#FFD166" />
      <circle cx="72" cy="28" r="11" fill="#FF8C42" />
      <circle cx="72" cy="28" r="6" fill="#FFD166" />
      <ellipse cx="48" cy="54" rx="28" ry="25" fill="url(#furTiger)" />
      {/* Stripes */}
      <path d="M44 30 L48 40 L52 30 Z" fill="#18243E" />
      <path d="M22 48 L32 51 L23 55 Z" fill="#18243E" />
      <path d="M74 48 L64 51 L73 55 Z" fill="#18243E" />
      {/* Muzzle */}
      <ellipse cx="48" cy="62" rx="16" ry="12" fill="#FFF2D6" />
      <circle cx="37" cy="50" r="4.2" fill="#080D20" />
      <circle cx="59" cy="50" r="4.2" fill="#080D20" />
      <circle cx="38.5" cy="48.5" r="1.4" fill="#FFFFFF" />
      <circle cx="60.5" cy="48.5" r="1.4" fill="#FFFFFF" />
      <polygon points="44,57 52,57 48,62" fill="#18243E" />
      <path d="M42 65 Q48 70 54 65" fill="none" stroke="#18243E" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function FoxSvg() {
  return (
    <g>
      <defs>
        <linearGradient id="bgFox" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2B2759" />
          <stop offset="100%" stopColor="#131E38" />
        </linearGradient>
        <linearGradient id="furFox" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9248" />
          <stop offset="100%" stopColor="#E65A2B" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bgFox)" />
      <polygon points="22,42 24,16 42,32" fill="#FF763B" />
      <polygon points="25,37 26,22 37,32" fill="#FFD166" />
      <polygon points="74,42 72,16 54,32" fill="#FF763B" />
      <polygon points="71,37 70,22 59,32" fill="#FFD166" />
      <path d="M20 52 C20 34 76 34 76 52 C76 68 58 79 48 79 C38 79 20 68 20 52 Z" fill="url(#furFox)" />
      <path d="M22 55 C30 55 40 62 48 79 C34 77 22 68 22 55 Z" fill="#F5F7FF" />
      <path d="M74 55 C66 55 56 62 48 79 C62 77 74 68 74 55 Z" fill="#F5F7FF" />
      <circle cx="37" cy="51" r="4" fill="#080D20" />
      <circle cx="59" cy="51" r="4" fill="#080D20" />
      <circle cx="38.2" cy="49.5" r="1.4" fill="#FFFFFF" />
      <circle cx="60.2" cy="49.5" r="1.4" fill="#FFFFFF" />
      <circle cx="48" cy="64" r="3.8" fill="#080D20" />
    </g>
  );
}

function PandaSvg() {
  return (
    <g>
      <defs>
        <linearGradient id="bgPanda" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#233BBA" />
          <stop offset="100%" stopColor="#131E38" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bgPanda)" />
      <circle cx="25" cy="27" r="11" fill="#131E38" stroke="#B9C6DB" strokeWidth="1.5" />
      <circle cx="71" cy="27" r="11" fill="#131E38" stroke="#B9C6DB" strokeWidth="1.5" />
      <ellipse cx="48" cy="54" rx="28" ry="25" fill="#F5F7FF" />
      <ellipse cx="36" cy="50" rx="8.5" ry="10.5" transform="rotate(-14 36 50)" fill="#131E38" />
      <ellipse cx="60" cy="50" rx="8.5" ry="10.5" transform="rotate(14 60 50)" fill="#131E38" />
      <circle cx="37" cy="49" r="3" fill="#FFFFFF" />
      <circle cx="59" cy="49" r="3" fill="#FFFFFF" />
      <circle cx="37.8" cy="48.5" r="1.2" fill="#080D20" />
      <circle cx="58.2" cy="48.5" r="1.2" fill="#080D20" />
      <ellipse cx="48" cy="59" rx="4.5" ry="3" fill="#131E38" />
      <path d="M43 65 Q48 69 53 65" fill="none" stroke="#131E38" strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="28" cy="61" r="4" fill="#FF763B" fillOpacity="0.45" />
      <circle cx="68" cy="61" r="4" fill="#FF763B" fillOpacity="0.45" />
    </g>
  );
}

function AstronautSvg() {
  return (
    <g>
      <defs>
        <linearGradient id="bgAstro" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7457FF" />
          <stop offset="100%" stopColor="#18243E" />
        </linearGradient>
        <linearGradient id="visorAstro" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#233BBA" />
          <stop offset="55%" stopColor="#080D20" />
          <stop offset="100%" stopColor="#3B2C85" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bgAstro)" />
      <circle cx="18" cy="20" r="2" fill="#FFD166" />
      <circle cx="78" cy="22" r="2.5" fill="#F5F7FF" />
      <circle cx="48" cy="52" r="29" fill="#F5F7FF" />
      <rect x="25" y="34" width="46" height="33" rx="16" fill="url(#visorAstro)" stroke="#B9C6DB" strokeWidth="2" />
      <path d="M33 41 Q42 37 54 40" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="52" r="2.8" fill="#FFD166" />
      <circle cx="56" cy="52" r="2.8" fill="#FFD166" />
      <path d="M44 58 Q48 61 52 58" fill="none" stroke="#FFD166" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="34" y="75" width="28" height="10" rx="5" fill="#FF763B" />
    </g>
  );
}

function RobotSvg() {
  return (
    <g>
      <defs>
        <linearGradient id="bgRobot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#233BBA" />
          <stop offset="100%" stopColor="#080D20" />
        </linearGradient>
        <linearGradient id="headRobot" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DDE6F8" />
          <stop offset="100%" stopColor="#9DB0D4" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill="url(#bgRobot)" />
      <line x1="48" y1="16" x2="48" y2="29" stroke="#B9C6DB" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="48" cy="15" r="5" fill="#FF763B" />
      <rect x="17" y="45" width="8" height="20" rx="4" fill="#7457FF" />
      <rect x="71" y="45" width="8" height="20" rx="4" fill="#7457FF" />
      <rect x="23" y="29" width="50" height="46" rx="16" fill="url(#headRobot)" />
      <rect x="30" y="39" width="36" height="21" rx="9" fill="#080D20" />
      <circle cx="40" cy="49.5" r="4.2" fill="#FFD166" />
      <circle cx="56" cy="49.5" r="4.2" fill="#FFD166" />
      <rect x="39" y="65" width="18" height="4" rx="2" fill="#18243E" />
    </g>
  );
}
