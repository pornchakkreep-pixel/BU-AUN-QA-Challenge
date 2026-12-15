import {DEFAULT_DEMO_EVENT_ID, demoEvents} from '../data/demo/demoEvent';
import {demoLeaderboardsByEvent, sortLeaderboard} from '../data/demo/demoLeaderboard';
import {demoSampleQuestionsByEvent} from '../data/demo/demoQuestions';
import {
  EventServiceError,
  type EventDTO,
  type EventService,
  type LeaderboardEntry,
  type SampleQuestionPreview,
} from '../types/quest';

export interface MockEventServiceOptions {
  events?: Record<string, EventDTO>;
  leaderboards?: Record<string, readonly LeaderboardEntry[]>;
  questions?: Record<string, readonly SampleQuestionPreview[]>;
  delayMs?: number;
  failOnEvent?: boolean;
  failOnLeaderboard?: boolean;
}

function wait(ms: number): Promise<void> {
  if (ms <= 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cloneEvent(found: EventDTO): EventDTO {
  return {
    ...found,
    attendanceModes: [...found.attendanceModes],
    quizConfig: {...found.quizConfig},
    difficultyLabel: found.difficultyLabel ? {...found.difficultyLabel} : undefined,
  };
}

/**
 * Local mock adapter implementing the EventService contract for Module 01.
 * Later modules replace this adapter with a Firebase/Cloud Functions implementation
 * without altering UI components.
 */
export function createMockEventService(options: MockEventServiceOptions = {}): EventService {
  const defaultEventMap: Record<string, EventDTO> = {};
  for (const item of demoEvents) {
    defaultEventMap[item.eventId] = item;
  }
  const eventMap: Record<string, EventDTO> = options.events ?? defaultEventMap;
  const leaderboardMap: Record<string, readonly LeaderboardEntry[]> =
    options.leaderboards ?? demoLeaderboardsByEvent;
  const questionMap: Record<string, readonly SampleQuestionPreview[]> =
    options.questions ?? demoSampleQuestionsByEvent;
  const delayMs = options.delayMs ?? 0;

  return {
    mode: 'demo',

    async getEvents(): Promise<EventDTO[]> {
      await wait(delayMs);
      if (options.failOnEvent) {
        throw new EventServiceError(
          'UNAVAILABLE',
          'ไม่สามารถโหลดรายการเกมและกิจกรรมตัวอย่างได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง'
        );
      }
      return Object.values(eventMap).map(cloneEvent);
    },

    async getEvent(eventId: string): Promise<EventDTO | null> {
      await wait(delayMs);
      if (options.failOnEvent) {
        throw new EventServiceError(
          'UNAVAILABLE',
          'ไม่สามารถโหลดข้อมูลกิจกรรมตัวอย่างได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง'
        );
      }
      const normalized = eventId.trim();
      const found = eventMap[normalized];
      if (!found) {
        return null;
      }
      return cloneEvent(found);
    },

    async getTopLeaderboard(eventId: string, limit = 10): Promise<LeaderboardEntry[]> {
      await wait(delayMs);
      if (options.failOnLeaderboard) {
        throw new EventServiceError(
          'UNAVAILABLE',
          'ไม่สามารถโหลดข้อมูลอันดับตัวอย่างได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง'
        );
      }
      const normalized = eventId.trim();
      if (!eventMap[normalized]) {
        return [];
      }
      const entries = leaderboardMap[normalized] ?? [];
      const sorted = sortLeaderboard(entries);
      if (limit <= 0) {
        return [];
      }
      return sorted.slice(0, limit).map((item) => ({...item}));
    },

    async getSampleQuestions(eventId: string): Promise<SampleQuestionPreview[]> {
      await wait(delayMs);
      if (options.failOnEvent) {
        throw new EventServiceError(
          'UNAVAILABLE',
          'ไม่สามารถโหลดคลังข้อคำถามตัวอย่างได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง'
        );
      }
      const normalized = eventId.trim() || DEFAULT_DEMO_EVENT_ID;
      const list = questionMap[normalized] ?? [];
      return list.map((q) => ({
        ...q,
        topic: {...q.topic},
        prompt: {...q.prompt},
        choices: {
          th: [...q.choices.th],
          en: [...q.choices.en],
          zh: [...q.choices.zh],
        },
      }));
    },
  };
}

export const eventService: EventService = createMockEventService();
