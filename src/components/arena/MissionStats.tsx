import {Clock, HelpCircle, Zap} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {computeMaxScore, computeQuestionSeconds} from '../../data/demo/demoEvent';
import type {QuizConfig} from '../../types/quest';
import {Card} from '../common/Card';

export interface MissionStatsProps {
  quizConfig: QuizConfig;
}

export function MissionStats({quizConfig}: MissionStatsProps) {
  const {t} = useQuest();
  const questionCountFormatted = String(quizConfig.questionCount).padStart(2, '0');
  const secondsPerQuestion = computeQuestionSeconds(quizConfig);
  const maxXp = computeMaxScore(quizConfig);

  const stats = [
    {
      id: 'questions',
      value: `${questionCountFormatted} QUESTIONS`,
      title: t.missionStats.questionsTitle,
      detail: t.missionStats.questionsDetail(quizConfig.choicesPerQuestion),
      icon: HelpCircle,
      accent: 'text-[#6FE3B9]',
      iconBg: 'bg-[#1F7A5C]/25 border-[#1F7A5C]/55',
    },
    {
      id: 'time',
      value: `${secondsPerQuestion}s PER QUESTION`,
      title: t.missionStats.timeTitle,
      detail: t.missionStats.timeDetail,
      icon: Clock,
      accent: 'text-[#FFB3BA]',
      iconBg: 'bg-[#C92A37]/25 border-[#C92A37]/55',
    },
    {
      id: 'max-xp',
      value: `${maxXp} MAX XP`,
      title: t.missionStats.maxXpTitle,
      detail: t.missionStats.maxXpDetail(quizConfig.baseScore, quizConfig.maxBonus),
      icon: Zap,
      accent: 'text-[#FFD166]',
      iconBg: 'bg-[#FFD166]/15 border-[#FFD166]/40',
    },
  ] as const;

  return (
    <section aria-labelledby="mission-stats-heading" className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <h2
          id="mission-stats-heading"
          className="font-heading-th text-lg sm:text-xl font-semibold text-[#FAF7F2]"
        >
          {t.missionStats.heading}
        </h2>
        <p className="text-xs text-[#C4D9D0]">{t.missionStats.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.id} className="p-4 sm:p-5 flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${item.iconBg} ${item.accent}`}
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FAF7F2] tabular-nums">
                  {item.value}
                </p>
                <p className="text-sm font-medium text-[#FAF7F2]/90">{item.title}</p>
                <p className="text-xs text-[#C4D9D0]">{item.detail}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
