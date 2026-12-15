import {Award, CalendarPlus, Gamepad2, Home, Ticket} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {AvatarArt} from '../../assets/AvatarArt';
import {getAvatarById} from '../../data/demo/avatars';
import {toHashHref} from '../../state/router';
import {LinkButton} from '../common/Button';

export function Sidebar() {
  const {route, preferences, t} = useQuest();
  const avatar = getAvatarById(preferences.avatarId);
  const avatarLocale = avatar ? t.avatars[avatar.id] : null;

  const navItems = [
    {id: 'home', path: '/', label: 'Home', localLabel: t.nav.home, icon: Home},
    {id: 'play', path: '/play', label: 'Play', localLabel: t.nav.play, icon: Gamepad2},
    {id: 'ranking', path: '/ranking', label: 'Ranking', localLabel: t.nav.ranking, icon: Award},
    {id: 'pass', path: '/pass', label: 'My Pass', localLabel: t.nav.pass, icon: Ticket},
  ] as const;

  return (
    <aside
      aria-label={t.nav.mainAriaLabel}
      className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh bg-[#050E0B] border-r border-[#FAF7F2]/12 px-5 py-6 justify-between overflow-y-auto"
    >
      <div className="space-y-6">
        <a
          href={toHashHref('/')}
          className="block rounded-2xl p-2 -mx-2 hover:bg-[#0E211B]/70 arena-interactive"
        >
          <span className="block font-display text-lg font-bold tracking-tight text-[#FAF7F2] leading-tight">
            BU QUALITY QUEST
          </span>
          <span className="block font-display text-[11px] font-semibold tracking-[0.16em] text-[#FFD166] mt-1">
            AUN-QA CHALLENGE
          </span>
        </a>

        <a
          href={toHashHref('/avatar')}
          className={[
            'arena-interactive flex items-center gap-3 rounded-2xl p-3 border',
            route.name === 'avatar'
              ? 'bg-[#152E26] border-[#FFD166]/70'
              : 'bg-[#0E211B] border-[#FAF7F2]/12 hover:border-[#FFD166]/40',
          ].join(' ')}
        >
          <AvatarArt
            avatarId={avatar?.id ?? null}
            size="sm"
            alt={avatarLocale ? `${t.nav.avatarLabel}: ${avatarLocale.name}` : t.nav.avatarUnselected}
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#C4D9D0]">{t.nav.avatarLabel}</p>
            <p className="text-sm font-semibold text-[#FAF7F2] truncate">
              {avatarLocale ? avatarLocale.name : t.nav.avatarUnselected}
            </p>
          </div>
          <span className="text-xs font-medium text-[#FFD166] shrink-0">{t.nav.change}</span>
        </a>

        <nav aria-label={t.nav.menuAriaLabel} className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route.name === item.id;
            return (
              <a
                key={item.id}
                href={toHashHref(item.path)}
                aria-current={active ? 'page' : undefined}
                className={[
                  'arena-interactive flex items-center gap-3 min-h-[46px] px-3.5 py-2.5 rounded-2xl border text-sm font-medium',
                  active
                    ? 'bg-[#152E26] text-[#FAF7F2] border-[#FFD166]/45 shadow-[0_12px_24px_-14px_rgba(31,122,92,0.75)]'
                    : 'bg-transparent text-[#C4D9D0] border-transparent hover:bg-[#0E211B] hover:text-[#FAF7F2]',
                ].join(' ')}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${active ? 'text-[#FFD166]' : 'text-[#C4D9D0]'}`}
                  aria-hidden="true"
                />
                <span className="font-display tracking-tight">{item.label}</span>
                {item.localLabel !== item.label ? (
                  <span className="ml-auto text-xs text-[#C4D9D0]/85">{item.localLabel}</span>
                ) : null}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#FAF7F2]/12 space-y-3">
        <div className="rounded-2xl bg-[#0E211B] border border-[#FFD166]/20 p-4 space-y-3">
          <div className="space-y-1">
            <p className="font-display text-xs font-semibold tracking-wider text-[#FFD166]">
              {t.nav.registerTitle}
            </p>
            <p className="text-xs text-[#C4D9D0] leading-relaxed">{t.nav.registerDesc}</p>
          </div>
          <LinkButton href="/register" variant="primary" fullWidth className="text-sm">
            <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.registerCta}</span>
          </LinkButton>
        </div>
      </div>
    </aside>
  );
}
