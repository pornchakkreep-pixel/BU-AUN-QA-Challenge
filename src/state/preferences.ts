import {isValidAvatarId} from '../data/demo/avatars';
import {isValidLocale} from '../i18n/translations';
import type {AvatarId, Locale, UserPreferences} from '../types/quest';

export const PREFERENCES_STORAGE_KEY = 'buquest:v1:preferences';

export const DEFAULT_PREFERENCES: UserPreferences = {
  muted: true,
  avatarId: null,
  locale: 'th',
};

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function validatePreferences(raw: unknown): UserPreferences {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {...DEFAULT_PREFERENCES};
  }
  const candidate = raw as Record<string, unknown>;
  const muted = typeof candidate.muted === 'boolean' ? candidate.muted : true;
  const avatarId: AvatarId | null = isValidAvatarId(candidate.avatarId)
    ? candidate.avatarId
    : null;
  const locale: Locale = isValidLocale(candidate.locale) ? candidate.locale : 'th';

  return {muted, avatarId, locale};
}

export function loadPreferences(storage?: StorageLike | null): UserPreferences {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;

  if (!target) {
    return {...DEFAULT_PREFERENCES};
  }

  try {
    const raw = target.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) {
      return {...DEFAULT_PREFERENCES};
    }
    const parsed: unknown = JSON.parse(raw);
    return validatePreferences(parsed);
  } catch {
    return {...DEFAULT_PREFERENCES};
  }
}

export function savePreferences(
  prefs: UserPreferences,
  storage?: StorageLike | null
): boolean {
  const sanitized = validatePreferences(prefs);
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;

  if (!target) {
    return false;
  }

  try {
    target.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(sanitized));
    return true;
  } catch {
    return false;
  }
}
