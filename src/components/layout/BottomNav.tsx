import {Award, Gamepad2, Home, Ticket} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {toHashHref} from '../../state/router';

export function BottomNav() {
  const {route, t} = useQuest();

  const mobileTabs = [
    {id: 'home', path: '/', label: t.nav.home, icon: Home},
    {id: 'play', path: '/play', label: t.nav.play, icon: Gamepad2},
    {id: 'ranking', path: '/ranking', label: t.nav.ranking, icon: Award},
    {id: 'pass', path: '/pass', label: t.nav.pass, icon: Ticket},
  ] as const;

  return (
    <nav
      aria-label={t.nav.mobileAriaLabel}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050E0B]/95 backdrop-blur-md border-t border-[#FAF7F2]/15 arena-safe-bottom"
    >
      <div className="grid grid-cols-4 items-center max-w-md mx-auto px-2 pt-1.5">
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = route.name === tab.id;
          return (
            <a
              key={tab.id}
              href={toHashHref(tab.path)}
              aria-current={active ? 'page' : undefined}
              className={[
                'arena-interactive flex flex-col items-center justify-center min-h-[46px] rounded-xl px-1 py-1 text-center',
                active ? 'text-[#FFD166]' : 'text-[#C4D9D0] hover:text-[#FAF7F2]',
              ].join(' ')}
            >
              <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-display text-[11px] font-semibold mt-0.5 leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
