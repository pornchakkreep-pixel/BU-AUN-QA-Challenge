import {ArrowRight, CalendarPlus, Play, Sparkles} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {TrophyArtwork} from '../../assets/TrophyArtwork';
import {LinkButton} from '../common/Button';

export function Hero() {
  const {t} = useQuest();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-[24px] border border-[#FFD166]/35 shadow-[0_24px_60px_-20px_rgba(3,12,9,0.85)]"
      style={{
        background:
          'linear-gradient(135deg, #091E18 0%, #154536 48%, #6E1423 86%, #132C24 100%)',
      }}
    >
      {/* Festive Champagne Gold & Crimson radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{background: 'radial-gradient(circle, #FFD166 0%, transparent 70%)'}}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{background: 'radial-gradient(circle, #C92A37 0%, transparent 70%)'}}
      />

      {/* Subtle static festive starlight sparkles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 320"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="95" cy="48" r="2" fill="#FAF7F2" />
        <circle cx="265" cy="28" r="1.5" fill="#FFD166" />
        <circle cx="445" cy="54" r="2.2" fill="#FAF7F2" />
        <circle cx="635" cy="36" r="1.8" fill="#FFD166" />
        <circle cx="742" cy="88" r="2" fill="#FAF7F2" />
        <circle cx="145" cy="276" r="1.8" fill="#FFD166" />
        <circle cx="515" cy="284" r="2" fill="#FAF7F2" />
      </svg>

      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 p-5 sm:p-8 lg:p-10">
        <div className="lg:col-span-7 space-y-5 min-w-0">
          <div className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#FFD166]">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.hero.overline}</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display font-bold tracking-tight text-[#FAF7F2] leading-[0.95]"
            style={{fontSize: 'clamp(2.5rem, 6vw, 4.25rem)'}}
          >
            <span className="block">PLAY.</span>
            <span className="block">LEARN.</span>
            <span className="block text-[#FFD166]">WIN.</span>
          </h1>

          <p className="font-heading-th text-base sm:text-xl font-medium text-[#FAF7F2]/95 max-w-xl leading-relaxed">
            {t.hero.supportingCopy}
          </p>

          <p className="text-xs sm:text-sm text-[#C4D9D0] max-w-lg leading-relaxed">
            {t.hero.subCopy}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <LinkButton
              href="/play"
              variant="primary"
              className="w-full sm:w-auto justify-center px-5 py-3 text-sm sm:text-base"
            >
              <Play className="w-4 h-4 shrink-0 fill-current" aria-hidden="true" />
              <span className="text-center">{t.hero.primaryCta}</span>
            </LinkButton>

            <LinkButton
              href="/register"
              variant="secondary"
              className="w-full sm:w-auto justify-center px-5 py-3 text-sm sm:text-base bg-[#071310]/75 hover:bg-[#071310]/95 border-[#FFD166]/35"
            >
              <CalendarPlus className="w-4 h-4 shrink-0 text-[#FFD166]" aria-hidden="true" />
              <span className="text-center">{t.hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0 hidden sm:inline" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>

        <div className="lg:col-span-5 flex items-center justify-center pt-2 lg:pt-0">
          <TrophyArtwork className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[340px]" />
        </div>
      </div>
    </section>
  );
}
