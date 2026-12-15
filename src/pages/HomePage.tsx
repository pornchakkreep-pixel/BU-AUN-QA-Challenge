import {ArrowRight, Sparkles} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {EventCard} from '../components/arena/EventCard';
import {GameCatalog} from '../components/arena/GameCatalog';
import {Hero} from '../components/arena/Hero';
import {MissionStats} from '../components/arena/MissionStats';
import {QuestCard} from '../components/arena/QuestCard';
import {SampleQuestionsPreview} from '../components/arena/SampleQuestionsPreview';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {EmptyBlock, ErrorBlock, LoadingBlock} from '../components/common/StateBlocks';
import {AvatarPicker} from '../components/profile/AvatarPicker';
import {Podium} from '../components/ranking/Podium';
import {localizeDemoEvent} from '../i18n/translations';

export function HomePage() {
  const {event, leaderboard, sampleQuestions, locale, loading, error, retryLoad, t} = useQuest();

  return (
    <div className="space-y-8 sm:space-y-10">
      <Hero />

      {loading ? (
        <LoadingBlock label={t.states.loadingArena} />
      ) : error ? (
        <ErrorBlock message={error} onRetry={retryLoad} />
      ) : !event ? (
        <EmptyBlock
          title={t.states.missingEventTitle}
          description={t.states.missingEventDesc}
          actionLabel={t.states.reloadBtn}
          onAction={retryLoad}
        />
      ) : (
        <>
          <GameCatalog />

          <MissionStats quizConfig={event.quizConfig} />

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            <div className="xl:col-span-5 flex flex-col">
              <QuestCard quizConfig={event.quizConfig} event={event} />
            </div>
            <div className="xl:col-span-7 flex flex-col">
              <Podium entries={leaderboard} showViewAllLink />
            </div>
          </div>

          <SampleQuestionsPreview
            questions={sampleQuestions}
            eventTitle={localizeDemoEvent(event, locale).title}
          />

          <section aria-labelledby="avatar-section-heading">
            <Card className="p-5 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#FFD166]" aria-hidden="true" />
                    <h2
                      id="avatar-section-heading"
                      className="font-heading-th text-xl sm:text-2xl font-bold text-[#FAF7F2]"
                    >
                      {t.avatarSection.heading}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#C4D9D0]">
                    {t.avatarSection.subtitle}
                  </p>
                </div>

                <LinkButton href="/avatar" variant="outline" className="w-full sm:w-auto shrink-0">
                  <span>{t.avatarSection.manageLink}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </LinkButton>
              </div>

              <AvatarPicker compact />
            </Card>
          </section>

          <EventCard event={event} />
        </>
      )}
    </div>
  );
}
