import {ArrowLeft, BookOpen, Lock, ShieldAlert, Sparkles, Trophy} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {AvatarArt} from '../assets/AvatarArt';
import {GameCatalog} from '../components/arena/GameCatalog';
import {SampleQuestionsPreview} from '../components/arena/SampleQuestionsPreview';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {StatusLabel} from '../components/common/StatusLabel';
import {getAvatarById} from '../data/demo/avatars';
import {computeMaxScore, computeQuestionSeconds, demoEvent} from '../data/demo/demoEvent';
import {localizeDemoEvent} from '../i18n/translations';

export function PlayEntryPage() {
  const {event, sampleQuestions, locale, preferences, t} = useQuest();
  const activeEvent = event ?? demoEvent;
  const quizConfig = activeEvent.quizConfig;
  const maxScore = computeMaxScore(quizConfig);
  const seconds = computeQuestionSeconds(quizConfig);
  const avatar = getAvatarById(preferences.avatarId);
  const avatarLocale = avatar ? t.avatars[avatar.id] : null;
  const activeTitle = localizeDemoEvent(activeEvent, locale).title;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.playPage.backHome}</span>
        </LinkButton>
        <StatusLabel tone="pending" label={t.playPage.badge} />
      </div>

      <Card elevated className="p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
            {t.playPage.overline}
          </p>
          <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
            {t.playPage.heading}
          </h1>
          <p className="text-sm text-[#C4D9D0] max-w-2xl">{t.playPage.description}</p>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/20 p-3.5 shrink-0">
          <AvatarArt avatarId={avatar?.id ?? null} size="md" />
          <div className="min-w-0">
            <p className="text-xs text-[#C4D9D0]">{t.playPage.avatarReadyLabel}</p>
            <p className="text-sm font-semibold text-[#FAF7F2] truncate">
              {avatarLocale ? avatarLocale.name : t.playPage.avatarUnselected}
            </p>
            <a
              href="#/avatar"
              className="inline-block mt-1 text-xs font-semibold text-[#FFD166] hover:underline"
            >
              {t.playPage.changeAvatar}
            </a>
          </div>
        </div>
      </Card>

      <GameCatalog compact />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5 sm:p-7 flex flex-col justify-between gap-5 border-[#1F7A5C]/50">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#6FE3B9]">
                {t.playPage.practiceOverline}
              </span>
              <StatusLabel tone="info" label={t.playPage.practiceBadge} />
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F7A5C]/25 border border-[#1F7A5C]/55 text-[#6FE3B9]">
                <BookOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading-th text-xl font-bold text-[#FAF7F2]">
                  {t.playPage.practiceTitle}
                </h2>
                <p className="text-sm text-[#C4D9D0] mt-1">{t.playPage.practiceDesc}</p>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-[#C4D9D0] rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4">
              {t.playPage.practiceBullets.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full min-h-[44px] rounded-2xl border border-[#FAF7F2]/20 bg-[#152E26] px-4 py-2.5 text-sm font-semibold text-[#C4D9D0] cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.playPage.practiceBtn}</span>
            </button>
          </div>
        </Card>

        <Card className="p-5 sm:p-7 flex flex-col justify-between gap-5 border-[#C92A37]/50">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#FFD166]">
                {t.playPage.officialOverline}
              </span>
              <StatusLabel tone="pending" label={t.playPage.officialBadge} />
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C92A37]/25 border border-[#C92A37]/55 text-[#FFB3BA]">
                <Trophy className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading-th text-xl font-bold text-[#FAF7F2]">
                  {t.playPage.officialTitle}
                </h2>
                <p className="text-sm text-[#C4D9D0] mt-1">{t.playPage.officialDesc}</p>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-[#C4D9D0] rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4">
              {t.playPage.officialBullets.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full min-h-[44px] rounded-2xl border border-[#FAF7F2]/20 bg-[#152E26] px-4 py-2.5 text-sm font-semibold text-[#C4D9D0] cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.playPage.officialBtn}</span>
            </button>
          </div>
        </Card>
      </div>

      <Card className="p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#FFD166]" aria-hidden="true" />
          <h2 className="font-heading-th text-lg sm:text-xl font-bold text-[#FAF7F2]">
            {t.playPage.rulesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4 space-y-1">
            <p className="font-semibold text-[#FAF7F2]">{t.playPage.rule1Title}</p>
            <p className="text-xs sm:text-sm text-[#C4D9D0] leading-relaxed">
              {t.playPage.rule1Body(quizConfig.questionCount, quizConfig.choicesPerQuestion, seconds)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4 space-y-1">
            <p className="font-semibold text-[#FAF7F2]">{t.playPage.rule2Title}</p>
            <p className="text-xs sm:text-sm text-[#C4D9D0] leading-relaxed">
              {t.playPage.rule2Body(quizConfig.baseScore, quizConfig.maxBonus, maxScore)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4 space-y-1">
            <p className="font-semibold text-[#FAF7F2]">{t.playPage.rule3Title}</p>
            <p className="text-xs sm:text-sm text-[#C4D9D0] leading-relaxed">
              {t.playPage.rule3Body}
            </p>
          </div>
        </div>

        <p className="flex items-start gap-2 text-xs text-[#C4D9D0] pt-1">
          <ShieldAlert className="w-4 h-4 text-[#FFD166] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.playPage.serverTimerNote}</span>
        </p>
      </Card>

      <SampleQuestionsPreview questions={sampleQuestions} eventTitle={activeTitle} />
    </div>
  );
}
