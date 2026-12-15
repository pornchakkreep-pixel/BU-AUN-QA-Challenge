import {ArrowRight, Flame, Lock} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {computeMaxScore, computeQuestionSeconds} from '../../data/demo/demoEvent';
import {localizeDemoEvent} from '../../i18n/translations';
import type {EventDTO, QuizConfig} from '../../types/quest';
import {LinkButton} from '../common/Button';
import {Card} from '../common/Card';
import {StatusLabel} from '../common/StatusLabel';

export interface QuestCardProps {
  quizConfig: QuizConfig;
  event?: EventDTO;
}

export function QuestCard({quizConfig, event}: QuestCardProps) {
  const {locale, t} = useQuest();
  const seconds = computeQuestionSeconds(quizConfig);
  const maxXp = computeMaxScore(quizConfig);
  const localizedTitle = event ? localizeDemoEvent(event, locale).title : t.questCard.title;
  const headingTitle = event ? event.titleEn : t.questCard.title;

  return (
    <Card
      elevated
      className="p-5 sm:p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full opacity-25 blur-2xl"
        style={{background: 'radial-gradient(circle, #C92A37 0%, transparent 70%)'}}
      />

      <div className="relative space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
            {t.questCard.overline}
          </span>
          <StatusLabel tone="pending" label={t.questCard.statusPending} />
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#C92A37]/20 border border-[#C92A37]/50 text-[#FFB3BA]">
            <Flame className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-1 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FAF7F2] leading-tight">
              {headingTitle}
            </h2>
            {event && (
              <p className="text-xs font-medium text-[#FFD166] truncate">{localizedTitle}</p>
            )}
            <p className="text-sm sm:text-base font-medium text-[#FAF7F2]/90">
              {t.questCard.summary(quizConfig.questionCount)}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#071310]/70 border border-[#FAF7F2]/12 p-4 space-y-2 text-xs sm:text-sm text-[#C4D9D0]">
          <p className="flex items-center gap-2 text-[#FAF7F2] font-medium">
            <Lock className="w-4 h-4 text-[#FFD166] shrink-0" aria-hidden="true" />
            <span>{t.questCard.noticeTitle}</span>
          </p>
          <p className="leading-relaxed">{t.questCard.noticeBody(maxXp, seconds)}</p>
        </div>
      </div>

      <div className="relative pt-1">
        <LinkButton href="/play" variant="primary" fullWidth>
          <span>{t.questCard.cta}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </LinkButton>
      </div>
    </Card>
  );
}
