import {ArrowLeft, Home, Play, RotateCcw} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {StatusLabel} from '../components/common/StatusLabel';

export interface SessionRecoveryPageProps {
  kind: 'quiz' | 'result';
  sessionId: string;
}

export function SessionRecoveryPage({kind, sessionId}: SessionRecoveryPageProps) {
  const {t} = useQuest();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/play" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.sessionRecovery.playBtn}</span>
        </LinkButton>
        <StatusLabel tone="pending" label={t.playPage.badge} />
      </div>

      <Card elevated className="p-6 sm:p-10 text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#0E211B] border border-[#FFD166]/40 text-[#FFD166]">
          <RotateCcw className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2 max-w-xl mx-auto">
          <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#FFD166]">
            {t.sessionRecovery.overline}
          </p>
          <h1 className="font-heading-th text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
            {kind === 'result' ? t.sessionRecovery.resultHeading : t.sessionRecovery.quizHeading}
          </h1>
          <p className="text-sm sm:text-base text-[#C4D9D0] leading-relaxed">
            {t.sessionRecovery.description(sessionId)}
          </p>
        </div>

        <div className="mx-auto max-w-lg rounded-2xl bg-[#0E211B] border border-[#FAF7F2]/15 p-4 text-left text-xs sm:text-sm text-[#C4D9D0]">
          {t.sessionRecovery.reason}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <LinkButton href="/play" variant="primary" className="w-full sm:w-auto">
            <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.sessionRecovery.playBtn}</span>
          </LinkButton>
          <LinkButton href="/" variant="secondary" className="w-full sm:w-auto">
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.sessionRecovery.homeBtn}</span>
          </LinkButton>
        </div>
      </Card>
    </div>
  );
}
