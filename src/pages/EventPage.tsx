import {ArrowLeft, Calendar, Clock, MapPin, Monitor, ShieldCheck, Users} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {useQuest} from '../app/QuestContext';
import {EventBannerArt} from '../assets/EventBannerArt';
import {formatAttendanceModes} from '../components/arena/EventCard';
import {SampleQuestionsPreview} from '../components/arena/SampleQuestionsPreview';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {EmptyBlock, ErrorBlock, LoadingBlock} from '../components/common/StateBlocks';
import {StatusLabel} from '../components/common/StatusLabel';
import {computeMaxScore, computeQuestionSeconds} from '../data/demo/demoEvent';
import {localizeDemoEvent} from '../i18n/translations';
import {eventService} from '../services/eventService';
import type {EventDTO, EventService, SampleQuestionPreview} from '../types/quest';

export interface EventPageProps {
  eventId: string;
  service?: EventService;
}

export function EventPage({eventId, service = eventService}: EventPageProps) {
  const {locale, t, navigate} = useQuest();
  const [eventData, setEventData] = useState<EventDTO | null>(null);
  const [questions, setQuestions] = useState<SampleQuestionPreview[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  const load = useCallback(() => {
    setReloadTick((n) => n + 1);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([service.getEvent(eventId), service.getSampleQuestions(eventId)])
      .then(([result, loadedQuestions]) => {
        if (!active) return;
        setEventData(result);
        setQuestions(loadedQuestions);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : t.states.genericLoadError);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [eventId, service, reloadTick]);

  const pendingText = t.eventCard.pendingText;
  const localizedEvent = eventData ? localizeDemoEvent(eventData, locale) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.eventPage.backHome}</span>
        </LinkButton>
        <StatusLabel tone="demo" label={t.eventPage.eventIdBadge(eventId)} />
      </div>

      {loading ? (
        <LoadingBlock label={t.eventPage.loading} />
      ) : error ? (
        <ErrorBlock message={error} onRetry={load} />
      ) : !eventData || !localizedEvent ? (
        <EmptyBlock
          title={t.eventPage.notFoundTitle}
          description={t.eventPage.notFoundDesc(eventId)}
          actionLabel={t.eventPage.notFoundBtn}
          onAction={() => navigate('/')}
        />
      ) : (
        <div className="space-y-6">
          <Card elevated className="p-5 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <EventBannerArt className="w-full" />
              </div>

              <div className="lg:col-span-7 space-y-4 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusLabel tone="demo" label={t.eventPage.draftBadge} />
                  <StatusLabel tone="pending" label={t.eventPage.regClosedBadge} />
                </div>

                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
                    {eventData.titleEn}
                  </p>
                  <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2] mt-1">
                    {localizedEvent.title}
                  </h1>
                </div>

                <p className="text-sm sm:text-base text-[#C4D9D0] leading-relaxed">
                  {localizedEvent.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <LinkButton href="/play" variant="primary" className="w-full sm:w-auto">
                    <span>{t.eventPage.playBtn}</span>
                  </LinkButton>
                  <LinkButton href="/register" variant="secondary" className="w-full sm:w-auto">
                    <span>{t.eventPage.registerBtn}</span>
                  </LinkButton>
                </div>
              </div>
            </div>

            <div className="border-t border-[#FAF7F2]/12 pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <InfoTile
                icon={Users}
                label={t.eventCard.speakerLabel}
                value={eventData.speakerPublic ?? pendingText}
              />
              <InfoTile
                icon={Calendar}
                label={t.eventCard.dateLabel}
                value={
                  eventData.startAt && eventData.endAt
                    ? `${eventData.startAt} – ${eventData.endAt}`
                    : pendingText
                }
              />
              <InfoTile
                icon={MapPin}
                label={t.eventCard.venueLabel}
                value={eventData.venue ?? pendingText}
              />
              <InfoTile
                icon={Monitor}
                label={t.eventCard.modeLabel}
                value={formatAttendanceModes(eventData.attendanceModes, locale)}
              />
              <InfoTile
                icon={Clock}
                label={t.eventPage.regWindowLabel}
                value={
                  eventData.registrationOpenAt && eventData.registrationCloseAt
                    ? `${eventData.registrationOpenAt} – ${eventData.registrationCloseAt}`
                    : pendingText
                }
              />
              <InfoTile
                icon={ShieldCheck}
                label={t.eventPage.compWindowLabel}
                value={
                  eventData.competitionOpenAt && eventData.competitionCloseAt
                    ? `${eventData.competitionOpenAt} – ${eventData.competitionCloseAt}`
                    : pendingText
                }
              />
            </div>
          </Card>

          <Card className="p-5 sm:p-7 space-y-4">
            <h2 className="font-heading-th text-lg sm:text-xl font-bold text-[#FAF7F2]">
              {t.eventPage.rulesHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
              <div className="rounded-2xl bg-[#152E26] border border-[#FAF7F2]/12 p-4">
                <p className="text-xs text-[#C4D9D0]">{t.eventPage.questionCountLabel}</p>
                <p className="font-display text-xl font-bold text-[#FAF7F2] tabular-nums mt-1">
                  {t.eventPage.questionCountVal(eventData.quizConfig.questionCount)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#152E26] border border-[#FAF7F2]/12 p-4">
                <p className="text-xs text-[#C4D9D0]">{t.eventPage.timePerQuestionLabel}</p>
                <p className="font-display text-xl font-bold text-[#FAF7F2] tabular-nums mt-1">
                  {t.eventPage.timePerQuestionVal(computeQuestionSeconds(eventData.quizConfig))}
                </p>
              </div>
              <div className="rounded-2xl bg-[#152E26] border border-[#FAF7F2]/12 p-4">
                <p className="text-xs text-[#C4D9D0]">{t.eventPage.scorePerQuestionLabel}</p>
                <p className="font-display text-xl font-bold text-[#FAF7F2] tabular-nums mt-1">
                  {t.eventPage.scorePerQuestionVal(
                    eventData.quizConfig.baseScore,
                    eventData.quizConfig.maxBonus
                  )}
                </p>
              </div>
              <div className="rounded-2xl bg-[#152E26] border border-[#FAF7F2]/12 p-4">
                <p className="text-xs text-[#C4D9D0]">{t.eventPage.maxScoreLabel}</p>
                <p className="font-display text-xl font-bold text-[#FFD166] tabular-nums mt-1">
                  {computeMaxScore(eventData.quizConfig)} XP
                </p>
              </div>
            </div>
          </Card>

          <SampleQuestionsPreview questions={questions} eventTitle={localizedEvent.title} />
        </div>
      )}
    </div>
  );
}

function InfoTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Users;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-[#152E26]/80 border border-[#FAF7F2]/12 p-4 flex items-start gap-3">
      <Icon className="w-5 h-5 text-[#FFD166] shrink-0 mt-0.5" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs text-[#C4D9D0]">{label}</p>
        <p className="text-sm font-medium text-[#FAF7F2] mt-0.5 break-words">{value}</p>
      </div>
    </div>
  );
}
