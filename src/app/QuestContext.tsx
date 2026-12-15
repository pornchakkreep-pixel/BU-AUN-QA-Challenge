import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {APP_RUNTIME_CONFIG, type AppRuntimeConfig} from '../config/appMode';
import {DEFAULT_DEMO_EVENT_ID} from '../data/demo/demoEvent';
import {TRANSLATIONS, type TranslationDictionary} from '../i18n/translations';
import {eventService} from '../services/eventService';
import {loadPreferences, savePreferences} from '../state/preferences';
import {parseAppRoute, parseHashRoute, toHashHref, type AppRoute} from '../state/router';
import type {
  AvatarId,
  EventDTO,
  EventService,
  LeaderboardEntry,
  Locale,
  SampleQuestionPreview,
  UserPreferences,
} from '../types/quest';

export interface QuestContextValue {
  route: AppRoute;
  navigate: (path: string) => void;
  preferences: UserPreferences;
  locale: Locale;
  t: TranslationDictionary;
  storageAvailable: boolean;
  toggleMuted: () => void;
  setAvatarId: (avatarId: AvatarId | null) => void;
  setLocale: (locale: Locale) => void;
  events: EventDTO[];
  selectedEventId: string;
  selectEvent: (eventId: string) => void;
  event: EventDTO | null;
  leaderboard: LeaderboardEntry[];
  sampleQuestions: SampleQuestionPreview[];
  loading: boolean;
  error: string | null;
  retryLoad: () => void;
  isOnline: boolean;
  runtimeConfig: AppRuntimeConfig;
}

const QuestContext = createContext<QuestContextValue | null>(null);

export interface QuestProviderProps {
  children: ReactNode;
  service?: EventService;
  runtimeConfig?: AppRuntimeConfig;
}

export function QuestProvider({
  children,
  service = eventService,
  runtimeConfig = APP_RUNTIME_CONFIG,
}: QuestProviderProps) {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? parseAppRoute(window.location.hash, window.location.pathname)
      : {name: 'home', path: '/'}
  );

  const [preferences, setPreferences] = useState<UserPreferences>(() => loadPreferences());
  const [storageAvailable, setStorageAvailable] = useState<boolean>(true);

  const [events, setEvents] = useState<EventDTO[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string>(DEFAULT_DEMO_EVENT_ID);
  const [event, setEvent] = useState<EventDTO | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [sampleQuestions, setSampleQuestions] = useState<SampleQuestionPreview[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadSeed, setReloadSeed] = useState<number>(0);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = preferences.locale;
    }
  }, [preferences.locale]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (runtimeConfig.status !== 'ready') {
      setEvents([]);
      setEvent(null);
      setLeaderboard([]);
      setSampleQuestions([]);
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([
      service.getEvents(),
      service.getEvent(selectedEventId),
      service.getTopLeaderboard(selectedEventId, 10),
      service.getSampleQuestions(selectedEventId),
    ])
      .then(([loadedEvents, loadedEvent, loadedLeaderboard, loadedQuestions]) => {
        if (!active) return;
        setEvents(loadedEvents);
        setEvent(loadedEvent);
        setLeaderboard(loadedLeaderboard);
        setSampleQuestions(loadedQuestions);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message =
          err instanceof Error
            ? err.message
            : TRANSLATIONS[preferences.locale].states.genericLoadError;
        setError(message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [service, selectedEventId, reloadSeed, runtimeConfig.status]);

  const navigate = useCallback((path: string) => {
    if (typeof window === 'undefined') {
      return;
    }
    const targetHash = toHashHref(path);
    if (window.location.hash === targetHash) {
      setRoute(parseHashRoute(targetHash));
      window.scrollTo({top: 0, behavior: 'auto'});
      return;
    }
    window.location.hash = targetHash;
  }, []);

  const updatePreferences = useCallback((updater: (prev: UserPreferences) => UserPreferences) => {
    setPreferences((prev) => {
      const next = updater(prev);
      const saved = savePreferences(next);
      setStorageAvailable(saved);
      return next;
    });
  }, []);

  const toggleMuted = useCallback(() => {
    updatePreferences((prev) => ({...prev, muted: !prev.muted}));
  }, [updatePreferences]);

  const setAvatarId = useCallback(
    (avatarId: AvatarId | null) => {
      updatePreferences((prev) => ({...prev, avatarId}));
    },
    [updatePreferences]
  );

  const setLocale = useCallback(
    (locale: Locale) => {
      updatePreferences((prev) => ({...prev, locale}));
    },
    [updatePreferences]
  );

  const selectEvent = useCallback((eventId: string) => {
    setSelectedEventId(eventId);
  }, []);

  const retryLoad = useCallback(() => {
    setReloadSeed((prev) => prev + 1);
  }, []);

  const t = TRANSLATIONS[preferences.locale];

  const value = useMemo<QuestContextValue>(
    () => ({
      route,
      navigate,
      preferences,
      locale: preferences.locale,
      t,
      storageAvailable,
      toggleMuted,
      setAvatarId,
      setLocale,
      events,
      selectedEventId,
      selectEvent,
      event,
      leaderboard,
      sampleQuestions,
      loading,
      error,
      retryLoad,
      isOnline,
      runtimeConfig,
    }),
    [
      route,
      navigate,
      preferences,
      t,
      storageAvailable,
      toggleMuted,
      setAvatarId,
      setLocale,
      events,
      selectedEventId,
      selectEvent,
      event,
      leaderboard,
      sampleQuestions,
      loading,
      error,
      retryLoad,
      isOnline,
      runtimeConfig,
    ]
  );

  return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>;
}

export function useQuest(): QuestContextValue {
  const ctx = useContext(QuestContext);
  if (!ctx) {
    throw new Error('useQuest must be used within a QuestProvider');
  }
  return ctx;
}
