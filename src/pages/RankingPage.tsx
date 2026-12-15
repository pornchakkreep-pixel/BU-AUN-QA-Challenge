import {ArrowLeft, Info, Scale} from 'lucide-react';
import {useQuest} from '../app/QuestContext';
import {GameCatalog} from '../components/arena/GameCatalog';
import {LinkButton} from '../components/common/Button';
import {Card} from '../components/common/Card';
import {ErrorBlock, LoadingBlock} from '../components/common/StateBlocks';
import {StatusLabel} from '../components/common/StatusLabel';
import {Podium} from '../components/ranking/Podium';
import {RankingList} from '../components/ranking/RankingList';

export function RankingPage() {
  const {leaderboard, loading, error, retryLoad, t} = useQuest();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LinkButton href="/" variant="ghost" className="px-3">
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.rankingPage.backHome}</span>
        </LinkButton>
        <StatusLabel tone="demo" label={t.rankingPage.badge} />
      </div>

      {loading ? (
        <LoadingBlock label={t.states.loadingRanking} />
      ) : error ? (
        <ErrorBlock message={error} onRetry={retryLoad} />
      ) : (
        <>
          <GameCatalog compact />

          <Podium entries={leaderboard} />

          <RankingList entries={leaderboard} />

          <Card className="p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#FFD166]" aria-hidden="true" />
              <h2 className="font-heading-th text-base sm:text-lg font-bold text-[#FAF7F2]">
                {t.rankingPage.rulesHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#C4D9D0]">
              <div className="rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4 space-y-1.5">
                <p className="font-semibold text-[#FAF7F2]">{t.rankingPage.sortTitle}</p>
                <p className="leading-relaxed">{t.rankingPage.sortBody}</p>
              </div>
              <div className="rounded-2xl bg-[#152E26]/70 border border-[#FAF7F2]/12 p-4 space-y-1.5">
                <p className="font-semibold text-[#FAF7F2]">{t.rankingPage.provisionalTitle}</p>
                <p className="leading-relaxed flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#FFD166] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.rankingPage.provisionalBody}</span>
                </p>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
