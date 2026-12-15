export type AttendanceMode = 'onsite' | 'online';

export type EventStatus = 'draft' | 'published' | 'closed' | 'archived';

export type RankingStatus = 'not_started' | 'live' | 'review' | 'official';

export type AvatarId = 'tiger' | 'fox' | 'panda' | 'astronaut' | 'robot';

export type Locale = 'th' | 'en' | 'zh';

export type LocalizedText = Record<Locale, string>;

export interface QuizConfig {
  questionCount: number;
  choicesPerQuestion: number;
  timeLimitMs: number;
  baseScore: number;
  maxBonus: number;
}

export interface EventDTO {
  eventId: string;
  titleTh: string;
  titleEn: string;
  description: string;
  bannerUrl: string | null;
  speakerPublic: string | null;
  startAt: string | null;
  endAt: string | null;
  venue: string | null;
  attendanceModes: AttendanceMode[];
  registrationOpenAt: string | null;
  registrationCloseAt: string | null;
  competitionOpenAt: string | null;
  competitionCloseAt: string | null;
  status: EventStatus;
  rankingStatus: RankingStatus;
  published: boolean;
  quizConfig: QuizConfig;
  privacyNoticeVersion: string | null;
  themeVersion: string;
  gameCategory?: string;
  difficultyLabel?: LocalizedText;
}

export interface SampleQuestionPreview {
  questionId: string;
  eventId: string;
  order: number;
  topic: LocalizedText;
  prompt: LocalizedText;
  choices: Record<Locale, readonly string[]>;
}

export interface LeaderboardEntry {
  entryId: string;
  displayName: string;
  publicUnitName: string;
  avatarId: AvatarId | string;
  totalScore: number;
  totalElapsedMs: number;
  finishedAt: string | null;
}

export interface AvatarOption {
  id: AvatarId;
  nameTh: string;
  nameEn: string;
  taglineTh: string;
  accentHex: string;
  surfaceTintHex: string;
}

export interface UserPreferences {
  muted: boolean;
  avatarId: AvatarId | null;
  locale: Locale;
}

export type ServiceErrorCode = 'NOT_FOUND' | 'NETWORK_ERROR' | 'UNAVAILABLE';

export class EventServiceError extends Error {
  readonly code: ServiceErrorCode;

  constructor(code: ServiceErrorCode, message: string) {
    super(message);
    this.name = 'EventServiceError';
    this.code = code;
  }
}

export interface EventService {
  readonly mode: 'demo';
  getEvents(): Promise<EventDTO[]>;
  getEvent(eventId: string): Promise<EventDTO | null>;
  getTopLeaderboard(eventId: string, limit?: number): Promise<LeaderboardEntry[]>;
  getSampleQuestions(eventId: string): Promise<SampleQuestionPreview[]>;
}
