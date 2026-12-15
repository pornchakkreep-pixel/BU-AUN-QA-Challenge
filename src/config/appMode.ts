export type AppReleaseMode = 'demo' | 'production';

export type RuntimeConfigErrorCode =
  | 'INVALID_APP_MODE'
  | 'MISSING_FIREBASE_CONFIG'
  | 'PRODUCTION_BACKEND_NOT_IMPLEMENTED';

export interface FirebasePublicConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  functionsRegion: string;
  appCheckSiteKey: string;
}

export interface AppRuntimeConfig {
  mode: AppReleaseMode | 'invalid';
  status: 'ready' | 'misconfigured';
  reasonCode: RuntimeConfigErrorCode | null;
  missingEnvKeys: string[];
  firebasePublicConfig: FirebasePublicConfig;
}

const REQUIRED_FIREBASE_PUBLIC_KEYS = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_APP_ID',
] as const;

export const PRODUCTION_MODULES_IMPLEMENTED = false;

function readEnvString(env: Record<string, unknown>, key: string): string {
  const value = env[key];
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Evaluates build-time/runtime public app configuration.
 * Mode is a UI/build configuration flag, NOT an authorization control.
 * Production mode must fail closed whenever required backend modules or config are absent.
 */
export function evaluateAppRuntimeConfig(
  env?: Record<string, unknown>
): AppRuntimeConfig {
  const source: Record<string, unknown> =
    env ??
    ((typeof import.meta !== 'undefined' &&
      (import.meta as unknown as {env?: Record<string, unknown>}).env) ||
      {});

  const rawMode = readEnvString(source, 'VITE_APP_MODE').toLowerCase();
  const firebasePublicConfig: FirebasePublicConfig = {
    apiKey: readEnvString(source, 'VITE_FIREBASE_API_KEY'),
    authDomain: readEnvString(source, 'VITE_FIREBASE_AUTH_DOMAIN'),
    projectId: readEnvString(source, 'VITE_FIREBASE_PROJECT_ID'),
    storageBucket: readEnvString(source, 'VITE_FIREBASE_STORAGE_BUCKET'),
    messagingSenderId: readEnvString(source, 'VITE_FIREBASE_MESSAGING_SENDER_ID'),
    appId: readEnvString(source, 'VITE_FIREBASE_APP_ID'),
    functionsRegion: readEnvString(source, 'VITE_FIREBASE_FUNCTIONS_REGION'),
    appCheckSiteKey: readEnvString(source, 'VITE_FIREBASE_APP_CHECK_SITE_KEY'),
  };

  if (!rawMode || rawMode === 'demo') {
    return {
      mode: 'demo',
      status: 'ready',
      reasonCode: null,
      missingEnvKeys: [],
      firebasePublicConfig,
    };
  }

  if (rawMode === 'production') {
    const missingEnvKeys = REQUIRED_FIREBASE_PUBLIC_KEYS.filter(
      (key) => readEnvString(source, key).length === 0
    );

    if (missingEnvKeys.length > 0) {
      return {
        mode: 'production',
        status: 'misconfigured',
        reasonCode: 'MISSING_FIREBASE_CONFIG',
        missingEnvKeys,
        firebasePublicConfig,
      };
    }

    if (!PRODUCTION_MODULES_IMPLEMENTED) {
      return {
        mode: 'production',
        status: 'misconfigured',
        reasonCode: 'PRODUCTION_BACKEND_NOT_IMPLEMENTED',
        missingEnvKeys: [],
        firebasePublicConfig,
      };
    }

    return {
      mode: 'production',
      status: 'ready',
      reasonCode: null,
      missingEnvKeys: [],
      firebasePublicConfig,
    };
  }

  return {
    mode: 'invalid',
    status: 'misconfigured',
    reasonCode: 'INVALID_APP_MODE',
    missingEnvKeys: [],
    firebasePublicConfig,
  };
}

export const APP_RUNTIME_CONFIG: AppRuntimeConfig = evaluateAppRuntimeConfig();
