import type {LeaderboardEntry} from '../../types/quest';

/**
 * Original Module 01 sample Top 3 preserved for demo-aunqa-001.
 */
export const demoLeaderboard: readonly LeaderboardEntry[] = [
  {
    entryId: 'demo-01',
    displayName: 'QualityTiger',
    publicUnitName: 'คณะบริหารธุรกิจ (ตัวอย่าง)',
    avatarId: 'tiger',
    totalScore: 735,
    totalElapsedMs: 7000,
    finishedAt: null,
  },
  {
    entryId: 'demo-02',
    displayName: 'CreativeFox',
    publicUnitName: 'คณะนิเทศศาสตร์ (ตัวอย่าง)',
    avatarId: 'fox',
    totalScore: 722,
    totalElapsedMs: 13800,
    finishedAt: null,
  },
  {
    entryId: 'demo-03',
    displayName: 'SmartPanda',
    publicUnitName: 'คณะวิศวกรรมศาสตร์ (ตัวอย่าง)',
    avatarId: 'panda',
    totalScore: 715,
    totalElapsedMs: 18000,
    finishedAt: null,
  },
];

export const demoLeaderboardsByEvent: Record<string, readonly LeaderboardEntry[]> = {
  'demo-aunqa-001': demoLeaderboard,
  'demo-pdca-002': [
    {
      entryId: 'pdca-01',
      displayName: 'CycleMaster',
      publicUnitName: 'คณะเทคโนโลยีสารสนเทศและนวัตกรรม (ตัวอย่าง)',
      avatarId: 'robot',
      totalScore: 1710,
      totalElapsedMs: 24500,
      finishedAt: null,
    },
    {
      entryId: 'pdca-02',
      displayName: 'BrightAstronaut',
      publicUnitName: 'คณะบัญชี (ตัวอย่าง)',
      avatarId: 'astronaut',
      totalScore: 1665,
      totalElapsedMs: 31200,
      finishedAt: null,
    },
    {
      entryId: 'pdca-03',
      displayName: 'AgileFox',
      publicUnitName: 'คณะนิเทศศาสตร์ (ตัวอย่าง)',
      avatarId: 'fox',
      totalScore: 1620,
      totalElapsedMs: 35800,
      finishedAt: null,
    },
  ],
  'demo-edpex-003': [
    {
      entryId: 'edpex-01',
      displayName: 'NovaTiger',
      publicUnitName: 'คณะบริหารธุรกิจ (ตัวอย่าง)',
      avatarId: 'tiger',
      totalScore: 2140,
      totalElapsedMs: 41000,
      finishedAt: null,
    },
    {
      entryId: 'edpex-02',
      displayName: 'ZenPanda',
      publicUnitName: 'คณะมนุษยศาสตร์และการจัดการการท่องเที่ยว (ตัวอย่าง)',
      avatarId: 'panda',
      totalScore: 2085,
      totalElapsedMs: 46500,
      finishedAt: null,
    },
  ],
  'demo-obe-004': [
    {
      entryId: 'obe-01',
      displayName: 'OutcomeBot',
      publicUnitName: 'คณะวิศวกรรมศาสตร์ (ตัวอย่าง)',
      avatarId: 'robot',
      totalScore: 2860,
      totalElapsedMs: 52400,
      finishedAt: null,
    },
  ],
};

function parseFinishedAtMs(value: string | null): number {
  if (!value) {
    return Number.POSITIVE_INFINITY;
  }
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? Number.POSITIVE_INFINITY : parsed;
}

/**
 * Deterministic sort per blueprint:
 * totalScore DESC, totalElapsedMs ASC, finishedAt ASC (null last), entryId ASC
 */
export function sortLeaderboard(entries: readonly LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore;
    }
    if (a.totalElapsedMs !== b.totalElapsedMs) {
      return a.totalElapsedMs - b.totalElapsedMs;
    }
    const timeA = parseFinishedAtMs(a.finishedAt);
    const timeB = parseFinishedAtMs(b.finishedAt);
    if (timeA !== timeB) {
      return timeA - timeB;
    }
    return a.entryId.localeCompare(b.entryId, 'en');
  });
}
