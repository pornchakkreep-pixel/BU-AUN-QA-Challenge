import {Award, BookCheck, CheckCircle2, Flame, RefreshCw, Sparkles} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {computeMaxScore, computeQuestionSeconds} from '../../data/demo/demoEvent';
import {localizeDemoEvent} from '../../i18n/translations';
import {Card} from '../common/Card';

const GAME_ICON_MAP = {
  'demo-aunqa-001': Flame,
  'demo-pdca-002': RefreshCw,
  'demo-edpex-003': Award,
  'demo-obe-004': BookCheck,
} as const;

export interface GameCatalogProps {
  compact?: boolean;
}

export function GameCatalog({compact = false}: GameCatalogProps) {
  const {events, selectedEventId, selectEvent, locale, t} = useQuest();

  if (events.length === 0) {
    return null;
  }

  const totalQuestions = events.reduce((sum, item) => sum + item.quizConfig.questionCount, 0);

  return (
    <section aria-labelledby="game-catalog-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.gameCatalog.overline}</span>
          </p>
          <h2
            id="game-catalog-heading"
            className="font-heading-th text-xl sm:text-2xl font-bold text-[#FAF7F2]"
          >
            {t.gameCatalog.heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#C4D9D0]">
            {t.gameCatalog.subtitle(events.length, totalQuestions)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {events.map((item) => {
          const isSelected = item.eventId === selectedEventId;
          const localized = localizeDemoEvent(item, locale);
          const seconds = computeQuestionSeconds(item.quizConfig);
          const maxXp = computeMaxScore(item.quizConfig);
          const Icon =
            GAME_ICON_MAP[item.eventId as keyof typeof GAME_ICON_MAP] ?? Sparkles;
          const difficulty = item.difficultyLabel?.[locale] ?? item.gameCategory ?? '';

          return (
            <Card
              key={item.eventId}
              elevated={isSelected}
              className={`p-0 overflow-hidden transition-all ${
                isSelected
                  ? 'border-[#FFD166]/80 ring-1 ring-[#FFD166]/45 bg-[#152E26]'
                  : 'hover:border-[#FAF7F2]/30 bg-[#0E211B]'
              }`}
            >
              <button
                type="button"
                onClick={() => selectEvent(item.eventId)}
                aria-pressed={isSelected}
                className="w-full h-full min-h-[44px] text-left p-4 sm:p-5 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071310]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                        isSelected
                          ? 'bg-[#C92A37]/25 border-[#FFD166]/60 text-[#FFD166]'
                          : 'bg-[#152E26] border-[#FAF7F2]/15 text-[#6FE3B9]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFD166] px-2.5 py-1 text-[11px] font-bold text-[#071310]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.gameCatalog.activeBadge}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-lg border border-[#FAF7F2]/15 bg-[#071310]/60 px-2.5 py-1 text-[11px] font-medium text-[#C4D9D0]">
                        {difficulty}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="font-display text-xs font-semibold tracking-wider text-[#FFD166] uppercase">
                      {item.gameCategory ?? item.titleEn}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#FAF7F2] leading-snug">
                      {item.titleEn}
                    </h3>
                    <p className="text-xs font-medium text-[#E8F1EC] line-clamp-1">
                      {localized.title}
                    </p>
                    {!compact && (
                      <p className="text-xs text-[#C4D9D0] leading-relaxed line-clamp-2 pt-0.5">
                        {localized.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#071310]/70 border border-[#FAF7F2]/10 p-2 text-center">
                    <div>
                      <p className="font-display text-xs sm:text-sm font-bold text-[#FAF7F2] tabular-nums">
                        {t.gameCatalog.questionsUnit(item.quizConfig.questionCount)}
                      </p>
                    </div>
                    <div className="border-x border-[#FAF7F2]/10">
                      <p className="font-display text-xs sm:text-sm font-bold text-[#6FE3B9] tabular-nums">
                        {t.gameCatalog.secondsUnit(seconds)}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-xs sm:text-sm font-bold text-[#FFD166] tabular-nums">
                        {maxXp} XP
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-full rounded-xl px-3 py-2 text-center text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#C92A37] text-[#FAF7F2]'
                        : 'bg-[#152E26] text-[#FAF7F2] border border-[#FAF7F2]/15'
                    }`}
                  >
                    {isSelected ? t.gameCatalog.selectedBtn : t.gameCatalog.selectBtn}
                  </div>
                </div>
              </button>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
