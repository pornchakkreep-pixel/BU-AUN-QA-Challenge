import {WifiOff} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {AvatarArt} from '../../assets/AvatarArt';
import {getAvatarById} from '../../data/demo/avatars';
import {toHashHref} from '../../state/router';
import {StatusLabel} from '../common/StatusLabel';
import {LanguageSwitcher} from '../profile/LanguageSwitcher';
import {SoundToggle} from '../profile/SoundToggle';

export function Header() {
  const {preferences, isOnline, t} = useQuest();
  const avatar = getAvatarById(preferences.avatarId);
  const avatarLocale = avatar ? t.avatars[avatar.id] : null;

  return (
    <header className="sticky top-0 z-30 bg-[#071310]/90 backdrop-blur-md border-b border-[#FAF7F2]/12">
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <a
            href={toHashHref('/')}
            className="lg:hidden flex flex-col min-w-0 rounded-lg py-1"
          >
            <span className="font-display text-xs sm:text-base font-bold tracking-tight text-[#FAF7F2] truncate">
              BU QUALITY QUEST
            </span>
            <span className="font-display text-[10px] font-semibold tracking-[0.12em] text-[#FFD166] truncate">
              AUN-QA CHALLENGE
            </span>
          </a>

          <StatusLabel
            tone="demo"
            label={t.demoBadge}
            className="hidden sm:inline-flex"
          />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <span className="sm:hidden inline-flex items-center px-1.5 py-1 rounded-lg border border-[#FFD166]/35 bg-[#FFD166]/10 text-[10px] font-semibold text-[#FFD166] whitespace-nowrap">
            {t.demoShortBadge}
          </span>

          <LanguageSwitcher />

          <SoundToggle />

          <a
            href={toHashHref('/avatar')}
            aria-label={
              avatarLocale
                ? `${t.nav.avatarLabel}: ${avatarLocale.name} (${t.nav.change})`
                : t.nav.chooseAvatar
            }
            className="arena-interactive inline-flex items-center gap-2 min-h-[44px] min-w-[44px] p-1 md:pr-3 rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/20 hover:border-[#FFD166]/65"
          >
            <AvatarArt avatarId={avatar?.id ?? null} size="sm" />
            <span className="hidden md:inline text-xs font-medium text-[#FAF7F2] max-w-[110px] truncate">
              {avatarLocale ? avatarLocale.name : t.nav.chooseAvatar}
            </span>
          </a>
        </div>
      </div>

      {!isOnline ? (
        <div
          role="status"
          className="bg-[#152E26] border-t border-[#C92A37]/50 px-4 py-1.5 text-center text-xs text-[#FFB3BA] flex items-center justify-center gap-2"
        >
          <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t.offlineBanner}</span>
        </div>
      ) : null}
    </header>
  );
}
