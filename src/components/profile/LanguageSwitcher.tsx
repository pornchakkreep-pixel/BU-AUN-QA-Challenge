import {Check, ChevronDown, Globe} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {useQuest} from '../../app/QuestContext';
import {SUPPORTED_LOCALES} from '../../i18n/translations';
import type {Locale} from '../../types/quest';

export function LanguageSwitcher() {
  const {locale, setLocale, t} = useQuest();
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLocale =
    SUPPORTED_LOCALES.find((item) => item.code === locale) ?? SUPPORTED_LOCALES[0];

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const selectLocale = (code: Locale) => {
    setLocale(code);
    setMenuOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <div
        role="group"
        aria-label={t.languageSelectorLabel}
        className="hidden md:inline-flex items-center p-1 rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/20 min-h-[44px] gap-0.5"
      >
        {SUPPORTED_LOCALES.map((item) => {
          const active = locale === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => selectLocale(item.code)}
              aria-pressed={active}
              aria-label={item.nativeLabel}
              className={[
                'arena-interactive min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0',
                active
                  ? 'bg-[#1F7A5C] text-[#FAF7F2] shadow-sm border border-[#FFD166]/45'
                  : 'text-[#C4D9D0] hover:text-[#FAF7F2] border border-transparent',
              ].join(' ')}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label={`${t.languageSelectorLabel}: ${currentLocale.nativeLabel}`}
          className="arena-interactive inline-flex items-center gap-1.5 min-h-[44px] px-2.5 py-2 rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/20 text-xs font-semibold text-[#FAF7F2] hover:border-[#FFD166]/50 whitespace-nowrap shrink-0"
        >
          <Globe className="w-4 h-4 text-[#FFD166] shrink-0" aria-hidden="true" />
          <span>{currentLocale.shortLabel}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#C4D9D0] transition-transform ${menuOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {menuOpen ? (
          <div
            role="menu"
            aria-label={t.languageSelectorLabel}
            className="absolute right-0 mt-2 w-40 rounded-2xl bg-[#152E26] border border-[#FFD166]/30 shadow-[0_18px_38px_-12px_rgba(3,12,9,0.9)] p-1.5 z-50"
          >
            {SUPPORTED_LOCALES.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => selectLocale(item.code)}
                  className={[
                    'w-full flex items-center justify-between gap-2 min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium text-left',
                    active
                      ? 'bg-[#1F7A5C] text-[#FAF7F2]'
                      : 'text-[#C4D9D0] hover:bg-[#0E211B] hover:text-[#FAF7F2]',
                  ].join(' ')}
                >
                  <span>{item.nativeLabel}</span>
                  {active ? <Check className="w-4 h-4 text-[#FFD166] shrink-0" aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
