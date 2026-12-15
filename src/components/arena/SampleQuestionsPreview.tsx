import {BookOpen, ChevronDown, ChevronUp, Info} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useQuest} from '../../app/QuestContext';
import type {SampleQuestionPreview} from '../../types/quest';
import {Card} from '../common/Card';
import {StatusLabel} from '../common/StatusLabel';

const INITIAL_VISIBLE_COUNT = 6;
const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

export interface SampleQuestionsPreviewProps {
  questions: readonly SampleQuestionPreview[];
  eventTitle: string;
}

export function SampleQuestionsPreview({questions, eventTitle}: SampleQuestionsPreviewProps) {
  const {locale, t} = useQuest();
  const [expanded, setExpanded] = useState<boolean>(false);

  const activeEventKey = questions[0]?.eventId ?? eventTitle;
  useEffect(() => {
    setExpanded(false);
  }, [activeEventKey]);

  const hasMore = questions.length > INITIAL_VISIBLE_COUNT;
  const visibleQuestions =
    expanded || !hasMore ? questions : questions.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <Card className="p-5 sm:p-7 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.sampleQuestions.overline}</span>
          </p>
          <h2 className="font-heading-th text-lg sm:text-xl font-bold text-[#FAF7F2]">
            {t.sampleQuestions.heading}:{' '}
            <span className="text-[#FFD166]">{eventTitle}</span>
          </h2>
        </div>

        <StatusLabel tone="demo" label={t.sampleQuestions.badge} />
      </div>

      <div className="rounded-2xl bg-[#071310]/70 border border-[#FAF7F2]/12 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#C4D9D0]">
        <Info className="w-4 h-4 text-[#FFD166] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">{t.sampleQuestions.disclaimer}</p>
      </div>

      {questions.length === 0 ? (
        <p className="text-sm text-[#C4D9D0] py-4 text-center">
          {t.sampleQuestions.emptyMessage}
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleQuestions.map((question) => {
              const localizedChoices = question.choices[locale] ?? question.choices.th;
              return (
                <article
                  key={question.questionId}
                  className="rounded-2xl bg-[#152E26]/75 border border-[#FAF7F2]/14 p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-lg bg-[#C92A37]/25 border border-[#C92A37]/50 px-2.5 py-0.5 font-display text-xs font-bold text-[#FFB3BA] tabular-nums">
                        {t.sampleQuestions.questionPrefix(question.order)}
                      </span>
                      <span className="text-xs font-medium text-[#6FE3B9]">
                        {t.sampleQuestions.topicLabel}: {question.topic[locale]}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-[#FAF7F2] leading-relaxed">
                      {question.prompt[locale]}
                    </h3>
                  </div>

                  <ul className="space-y-1.5" aria-label={t.sampleQuestions.questionPrefix(question.order)}>
                    {localizedChoices.map((choiceText, idx) => (
                      <li
                        key={`${question.questionId}-choice-${idx}`}
                        className="rounded-xl bg-[#071310]/65 border border-[#FAF7F2]/10 px-3 py-2 text-xs sm:text-sm text-[#E8F1EC] flex items-start gap-2"
                      >
                        <span className="font-display font-bold text-[#FFD166] shrink-0">
                          {CHOICE_LETTERS[idx] ?? idx + 1}.
                        </span>
                        <span className="leading-snug">{choiceText}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl border border-[#FFD166]/45 bg-[#152E26] hover:bg-[#1F7A5C]/30 px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166]"
              >
                {expanded ? (
                  <>
                    <ChevronUp className="w-4 h-4 text-[#FFD166]" aria-hidden="true" />
                    <span>{t.sampleQuestions.showLessBtn(INITIAL_VISIBLE_COUNT)}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4 text-[#FFD166]" aria-hidden="true" />
                    <span>{t.sampleQuestions.showAllBtn(questions.length)}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </Card>
  );
}
