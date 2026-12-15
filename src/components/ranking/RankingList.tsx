import {Clock, Trophy} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {AvatarArt} from '../../assets/AvatarArt';
import {localizeUnitName} from '../../i18n/translations';
import type {LeaderboardEntry} from '../../types/quest';
import {Card} from '../common/Card';
import {EmptyBlock} from '../common/StateBlocks';

export function RankingList({entries}: {entries: readonly LeaderboardEntry[]}) {
  const {locale, t} = useQuest();

  if (entries.length === 0) {
    return (
      <EmptyBlock
        title={t.rankingList.emptyTitle}
        description={t.rankingList.emptyDesc}
      />
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="px-5 py-4 border-b border-[#FAF7F2]/12 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-[#FFD166]" aria-hidden="true" />
          <h3 className="font-heading-th text-base sm:text-lg font-semibold text-[#FAF7F2]">
            {t.rankingList.heading}
          </h3>
        </div>
        <span className="text-xs text-[#C4D9D0] tabular-nums">
          {t.rankingList.totalCount(entries.length)}
        </span>
      </div>

      <ol className="divide-y divide-[#FAF7F2]/10">
        {entries.map((entry, idx) => {
          const rank = idx + 1;
          const rankColor =
            rank === 1
              ? 'text-[#FFD166] bg-[#FFD166]/12 border-[#FFD166]/40'
              : rank === 2
                ? 'text-[#D7E3FC] bg-[#D7E3FC]/12 border-[#D7E3FC]/40'
                : rank === 3
                  ? 'text-[#DF9A67] bg-[#DF9A67]/12 border-[#DF9A67]/40'
                  : 'text-[#C4D9D0] bg-[#152E26] border-[#FAF7F2]/20';

          return (
            <li
              key={entry.entryId}
              className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 sm:gap-4"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border font-display text-sm font-bold tabular-nums shrink-0 ${rankColor}`}
                  aria-label={t.rankingList.rankAria(rank)}
                >
                  #{rank}
                </span>

                <AvatarArt
                  avatarId={entry.avatarId}
                  size="sm"
                  alt={t.podium.avatarAlt(entry.displayName)}
                />

                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-semibold text-[#FAF7F2] break-words">
                    {entry.displayName}
                  </p>
                  <p className="text-xs text-[#C4D9D0] break-words">
                    {localizeUnitName(entry.publicUnitName, locale)}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="font-display text-base sm:text-lg font-bold text-[#FAF7F2] tabular-nums">
                  {entry.totalScore} XP
                </p>
                <p className="inline-flex items-center justify-end gap-1 text-xs text-[#C4D9D0] tabular-nums">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{(entry.totalElapsedMs / 1000).toFixed(1)}s</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
