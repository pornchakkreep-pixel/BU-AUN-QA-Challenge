import {ArrowRight, Crown, Medal, Trophy} from 'lucide-react';
import {useQuest} from '../../app/QuestContext';
import {AvatarArt} from '../../assets/AvatarArt';
import {localizeUnitName} from '../../i18n/translations';
import type {LeaderboardEntry} from '../../types/quest';
import {LinkButton} from '../common/Button';
import {Card} from '../common/Card';
import {EmptyBlock} from '../common/StateBlocks';
import {StatusLabel} from '../common/StatusLabel';

export interface PodiumProps {
  entries: readonly LeaderboardEntry[];
  showViewAllLink?: boolean;
}

interface RankedSlot {
  rank: 1 | 2 | 3;
  entry: LeaderboardEntry;
}

const RANK_STYLE: Record<
  1 | 2 | 3,
  {
    heightClass: string;
    borderClass: string;
    barBg: string;
    textAccent: string;
  }
> = {
  1: {
    heightClass: 'min-h-[156px] sm:min-h-[176px]',
    borderClass: 'border-[#FFD166]/65',
    barBg: 'linear-gradient(180deg, rgba(255, 209, 102, 0.24) 0%, rgba(14, 33, 27, 0.96) 100%)',
    textAccent: 'text-[#FFD166]',
  },
  2: {
    heightClass: 'min-h-[124px] sm:min-h-[138px]',
    borderClass: 'border-[#D7E3FC]/50',
    barBg: 'linear-gradient(180deg, rgba(215, 227, 252, 0.16) 0%, rgba(14, 33, 27, 0.96) 100%)',
    textAccent: 'text-[#D7E3FC]',
  },
  3: {
    heightClass: 'min-h-[108px] sm:min-h-[120px]',
    borderClass: 'border-[#DF9A67]/55',
    barBg: 'linear-gradient(180deg, rgba(223, 154, 103, 0.2) 0%, rgba(14, 33, 27, 0.96) 100%)',
    textAccent: 'text-[#DF9A67]',
  },
};

export function orderPodiumSlots(entries: readonly LeaderboardEntry[]): RankedSlot[] {
  const top = entries.slice(0, 3);
  if (top.length === 0) return [];
  if (top.length === 1) return [{rank: 1, entry: top[0]}];
  if (top.length === 2) {
    return [
      {rank: 2, entry: top[1]},
      {rank: 1, entry: top[0]},
    ];
  }
  return [
    {rank: 2, entry: top[1]},
    {rank: 1, entry: top[0]},
    {rank: 3, entry: top[2]},
  ];
}

export function Podium({entries, showViewAllLink = false}: PodiumProps) {
  const {locale, t} = useQuest();
  const slots = orderPodiumSlots(entries);

  return (
    <Card elevated className="p-5 sm:p-6 flex flex-col justify-between gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FFD166] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FAF7F2]">
              {t.podium.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#C4D9D0]">{t.podium.subtitle}</p>
        </div>

        <StatusLabel tone="demo" label={t.podium.demoLabel} />
      </div>

      {slots.length === 0 ? (
        <EmptyBlock title={t.podium.emptyTitle} description={t.podium.emptyDesc} />
      ) : (
        <div
          className={[
            'grid gap-3 sm:gap-4 items-end pt-3',
            slots.length === 1
              ? 'grid-cols-1 max-w-xs mx-auto w-full'
              : slots.length === 2
                ? 'grid-cols-1 sm:grid-cols-2 max-w-xl mx-auto w-full'
                : 'grid-cols-1 sm:grid-cols-3',
          ].join(' ')}
        >
          {slots.map((slot) => {
            const style = RANK_STYLE[slot.rank];
            const isFirst = slot.rank === 1;
            const mobileOrder =
              slot.rank === 1
                ? 'order-1 sm:order-none'
                : slot.rank === 2
                  ? 'order-2 sm:order-none'
                  : 'order-3 sm:order-none';

            return (
              <div
                key={slot.entry.entryId}
                className={`flex flex-col items-center ${mobileOrder}`}
              >
                <div className="flex flex-col items-center text-center mb-3 px-2 w-full">
                  <div className="relative mb-2">
                    {isFirst ? (
                      <Crown
                        className="w-5 h-5 text-[#FFD166] mx-auto mb-1"
                        aria-hidden="true"
                      />
                    ) : null}
                    <AvatarArt
                      avatarId={slot.entry.avatarId}
                      size={isFirst ? 'lg' : 'md'}
                      alt={t.podium.avatarAlt(slot.entry.displayName)}
                    />
                  </div>

                  <p className="font-display text-sm sm:text-base font-bold text-[#FAF7F2] break-words max-w-full">
                    {slot.entry.displayName}
                  </p>
                  <p className="text-xs text-[#C4D9D0] break-words max-w-full leading-snug mt-0.5">
                    {localizeUnitName(slot.entry.publicUnitName, locale)}
                  </p>
                </div>

                <div
                  className={`w-full rounded-t-2xl rounded-b-xl border ${style.borderClass} ${style.heightClass} p-3.5 flex flex-col items-center justify-between text-center shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75)]`}
                  style={{background: style.barBg}}
                >
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Medal className={`w-4 h-4 ${style.textAccent}`} aria-hidden="true" />
                    <span className={style.textAccent}>{t.podium.rankLabels[slot.rank]}</span>
                  </div>

                  <div className="my-2">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-[#FAF7F2] tabular-nums leading-none">
                      {slot.entry.totalScore}
                    </p>
                    <p className="font-display text-[11px] font-semibold tracking-wider text-[#C4D9D0] mt-1">
                      {t.podium.xpLabel}
                    </p>
                  </div>

                  <p className="text-[11px] text-[#C4D9D0] tabular-nums">
                    {t.podium.elapsedTime((slot.entry.totalElapsedMs / 1000).toFixed(1))}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showViewAllLink ? (
        <div className="flex justify-end pt-1">
          <LinkButton href="/ranking" variant="outline" className="w-full sm:w-auto">
            <span>{t.podium.viewAll}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </LinkButton>
        </div>
      ) : null}
    </Card>
  );
}
