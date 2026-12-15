import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_DEMO_EVENT_ID,
  computeMaxScore,
  computeQuestionSeconds,
  demoEvent,
  demoEvents,
} from '../data/demo/demoEvent';
import {
  demoLeaderboard,
  demoLeaderboardsByEvent,
  sortLeaderboard,
} from '../data/demo/demoLeaderboard';
import {
  TOTAL_DEMO_QUESTIONS_COUNT,
  demoSampleQuestionsByEvent,
} from '../data/demo/demoQuestions';
import {evaluateAppRuntimeConfig} from '../config/appMode';
import {createMockEventService} from '../services/eventService';
import {
  DEFAULT_PREFERENCES,
  PREFERENCES_STORAGE_KEY,
  loadPreferences,
  savePreferences,
  type StorageLike,
} from '../state/preferences';
import {parseAppRoute, parseHashRoute} from '../state/router';
import {EventServiceError, type LeaderboardEntry} from '../types/quest';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
}

test('quizConfig derived rules match expanded primary event (10 questions, 15s, 1500 MAX XP) and 4 games total', () => {
  assert.equal(demoEvent.quizConfig.questionCount, 10);
  assert.equal(computeQuestionSeconds(demoEvent.quizConfig), 15);
  assert.equal(computeMaxScore(demoEvent.quizConfig), 1500);
  assert.equal(demoEvents.length, 4);
  assert.deepEqual(
    demoEvents.map((ev) => ev.quizConfig.questionCount),
    [10, 12, 15, 20]
  );
});

test('sortLeaderboard orders by totalScore DESC, totalElapsedMs ASC, finishedAt ASC (null last), entryId ASC', () => {
  const custom: LeaderboardEntry[] = [
    {
      entryId: 'b-entry',
      displayName: 'TieB',
      publicUnitName: 'Unit',
      avatarId: 'panda',
      totalScore: 700,
      totalElapsedMs: 12000,
      finishedAt: null,
    },
    {
      entryId: 'a-entry',
      displayName: 'TieA',
      publicUnitName: 'Unit',
      avatarId: 'fox',
      totalScore: 700,
      totalElapsedMs: 12000,
      finishedAt: null,
    },
    {
      entryId: 'c-earlier',
      displayName: 'Earlier',
      publicUnitName: 'Unit',
      avatarId: 'tiger',
      totalScore: 700,
      totalElapsedMs: 12000,
      finishedAt: '2026-12-15T10:00:00.000Z',
    },
    {
      entryId: 'd-faster',
      displayName: 'Faster',
      publicUnitName: 'Unit',
      avatarId: 'robot',
      totalScore: 700,
      totalElapsedMs: 9500,
      finishedAt: null,
    },
    {
      entryId: 'e-top',
      displayName: 'TopScore',
      publicUnitName: 'Unit',
      avatarId: 'astronaut',
      totalScore: 735,
      totalElapsedMs: 15000,
      finishedAt: null,
    },
  ];

  const sorted = sortLeaderboard(custom);
  assert.deepEqual(
    sorted.map((x) => x.entryId),
    ['e-top', 'd-faster', 'c-earlier', 'a-entry', 'b-entry']
  );
});

test('demoLeaderboard fixture sorts deterministically as QualityTiger -> CreativeFox -> SmartPanda', () => {
  const sorted = sortLeaderboard(demoLeaderboard);
  assert.deepEqual(
    sorted.map((x) => x.displayName),
    ['QualityTiger', 'CreativeFox', 'SmartPanda']
  );
});

test('mock eventService handles success, unknown event, empty leaderboard, and failure injection', async () => {
  const service = createMockEventService();
  const ev = await service.getEvent(DEFAULT_DEMO_EVENT_ID);
  assert.ok(ev);
  assert.equal(ev.eventId, DEFAULT_DEMO_EVENT_ID);

  const missing = await service.getEvent('unknown-event-999');
  assert.equal(missing, null);

  const emptyService = createMockEventService({
    leaderboards: {[DEFAULT_DEMO_EVENT_ID]: []},
  });
  const emptyList = await emptyService.getTopLeaderboard(DEFAULT_DEMO_EVENT_ID);
  assert.deepEqual(emptyList, []);

  const failingService = createMockEventService({failOnEvent: true, failOnLeaderboard: true});
  await assert.rejects(
    () => failingService.getEvent(DEFAULT_DEMO_EVENT_ID),
    (err: unknown) => err instanceof EventServiceError && err.code === 'UNAVAILABLE'
  );
  await assert.rejects(
    () => failingService.getTopLeaderboard(DEFAULT_DEMO_EVENT_ID),
    (err: unknown) => err instanceof EventServiceError && err.code === 'UNAVAILABLE'
  );
});

test('multi-game service returns 4 demo games and 57 trilingual sample questions without answer keys', async () => {
  const service = createMockEventService();
  const events = await service.getEvents();
  assert.equal(events.length, 4);
  assert.equal(TOTAL_DEMO_QUESTIONS_COUNT, 57);

  for (const ev of events) {
    const questions = await service.getSampleQuestions(ev.eventId);
    assert.equal(questions.length, ev.quizConfig.questionCount);
    assert.equal(questions.length, demoSampleQuestionsByEvent[ev.eventId].length);
    for (const q of questions) {
      assert.ok(q.prompt.th && q.prompt.en && q.prompt.zh);
      assert.equal(q.choices.th.length, 4);
      assert.equal(q.choices.en.length, 4);
      assert.equal(q.choices.zh.length, 4);
      assert.equal('correctIndex' in q, false);
    }
  }

  const pdcaQuestions = await service.getSampleQuestions('demo-pdca-002');
  assert.equal(pdcaQuestions.length, 12);

  const primaryBoard = demoLeaderboardsByEvent[DEFAULT_DEMO_EVENT_ID];
  assert.deepEqual(
    sortLeaderboard(primaryBoard).map((x) => x.displayName),
    ['QualityTiger', 'CreativeFox', 'SmartPanda']
  );
});

test('preferences validate stored JSON, handle corrupt/blocked storage, and default muted=true', () => {
  const emptyStorage = createMemoryStorage();
  assert.deepEqual(loadPreferences(emptyStorage), DEFAULT_PREFERENCES);

  const corruptStorage = createMemoryStorage({
    [PREFERENCES_STORAGE_KEY]: '{not-valid-json',
  });
  assert.deepEqual(loadPreferences(corruptStorage), DEFAULT_PREFERENCES);

  const invalidFieldsStorage = createMemoryStorage({
    [PREFERENCES_STORAGE_KEY]: JSON.stringify({
      muted: 'false',
      avatarId: 'dragon',
      locale: 'fr',
      email: 'should-be-ignored@bu.ac.th',
    }),
  });
  assert.deepEqual(loadPreferences(invalidFieldsStorage), {
    muted: true,
    avatarId: null,
    locale: 'th',
  });

  const saved = savePreferences(
    {muted: false, avatarId: 'astronaut', locale: 'zh'},
    emptyStorage
  );
  assert.equal(saved, true);
  assert.deepEqual(loadPreferences(emptyStorage), {
    muted: false,
    avatarId: 'astronaut',
    locale: 'zh',
  });

  const blockedStorage: StorageLike = {
    getItem: () => {
      throw new Error('Blocked');
    },
    setItem: () => {
      throw new Error('Blocked');
    },
  };
  assert.deepEqual(loadPreferences(blockedStorage), DEFAULT_PREFERENCES);
  assert.equal(
    savePreferences({muted: false, avatarId: 'fox', locale: 'en'}, blockedStorage),
    false
  );
});

test('hash router parses known routes, event params, and unknown routes cleanly', () => {
  assert.equal(parseHashRoute('').name, 'home');
  assert.equal(parseHashRoute('#/').name, 'home');
  assert.equal(parseHashRoute('#/play').name, 'play');
  assert.equal(parseHashRoute('#/ranking').name, 'ranking');
  assert.equal(parseHashRoute('#/avatar').name, 'avatar');
  assert.equal(parseHashRoute('#/register').name, 'register');
  assert.equal(parseHashRoute('#/pass').name, 'pass');

  const eventRoute = parseHashRoute('#/event/demo-aunqa-001');
  assert.equal(eventRoute.name, 'event');
  if (eventRoute.name === 'event') {
    assert.equal(eventRoute.eventId, 'demo-aunqa-001');
  }

  const unknown = parseHashRoute('#/does-not-exist');
  assert.equal(unknown.name, 'not-found');
});

test('parseAppRoute supports Netlify direct pathnames, quiz/result session recovery, and unknown paths', () => {
  assert.equal(parseAppRoute('', '/').name, 'home');
  assert.equal(parseAppRoute('', '/index.html').name, 'home');
  assert.equal(parseAppRoute('', '/ranking').name, 'ranking');
  assert.equal(parseAppRoute('#/play', '/ranking').name, 'play');

  const directEvent = parseAppRoute('', '/event/demo-pdca-002');
  assert.equal(directEvent.name, 'event');
  if (directEvent.name === 'event') {
    assert.equal(directEvent.eventId, 'demo-pdca-002');
  }

  const quizRecovery = parseAppRoute('', '/quiz/local-session-01');
  assert.equal(quizRecovery.name, 'quiz-recovery');
  if (quizRecovery.name === 'quiz-recovery') {
    assert.equal(quizRecovery.kind, 'quiz');
    assert.equal(quizRecovery.sessionId, 'local-session-01');
  }

  const resultRecovery = parseAppRoute('#/result/local-session-02', '/');
  assert.equal(resultRecovery.name, 'quiz-recovery');
  if (resultRecovery.name === 'quiz-recovery') {
    assert.equal(resultRecovery.kind, 'result');
    assert.equal(resultRecovery.sessionId, 'local-session-02');
  }

  assert.equal(parseAppRoute('', '/unknown-page').name, 'not-found');
});

test('evaluateAppRuntimeConfig defaults to demo and fails closed in production or invalid modes', () => {
  const defaultDemo = evaluateAppRuntimeConfig({});
  assert.equal(defaultDemo.mode, 'demo');
  assert.equal(defaultDemo.status, 'ready');

  const explicitDemo = evaluateAppRuntimeConfig({VITE_APP_MODE: 'demo'});
  assert.equal(explicitDemo.mode, 'demo');
  assert.equal(explicitDemo.status, 'ready');

  const prodMissing = evaluateAppRuntimeConfig({VITE_APP_MODE: 'production'});
  assert.equal(prodMissing.mode, 'production');
  assert.equal(prodMissing.status, 'misconfigured');
  assert.equal(prodMissing.reasonCode, 'MISSING_FIREBASE_CONFIG');
  assert.deepEqual(prodMissing.missingEnvKeys, [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_APP_ID',
  ]);

  const prodWithKeysStillFailsClosed = evaluateAppRuntimeConfig({
    VITE_APP_MODE: 'production',
    VITE_FIREBASE_API_KEY: 'public-web-key',
    VITE_FIREBASE_AUTH_DOMAIN: 'example.firebaseapp.com',
    VITE_FIREBASE_PROJECT_ID: 'example-proj',
    VITE_FIREBASE_APP_ID: '1:123:web:abc',
  });
  assert.equal(prodWithKeysStillFailsClosed.mode, 'production');
  assert.equal(prodWithKeysStillFailsClosed.status, 'misconfigured');
  assert.equal(prodWithKeysStillFailsClosed.reasonCode, 'PRODUCTION_BACKEND_NOT_IMPLEMENTED');

  const invalidMode = evaluateAppRuntimeConfig({VITE_APP_MODE: 'staging-unknown'});
  assert.equal(invalidMode.status, 'misconfigured');
  assert.equal(invalidMode.reasonCode, 'INVALID_APP_MODE');
});
