import {
  Analytics,
  getAnalytics,
  initializeAnalytics,
  isSupported as isAnalyticsSupported,
  setAnalyticsCollectionEnabled,
} from 'firebase/analytics';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, User, getAuth } from 'firebase/auth';
import {
  Firestore,
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
} from 'firebase/firestore';

const viteEnv: Record<string, string | undefined> =
  typeof import.meta !== 'undefined' &&
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
    ? ((import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {})
    : {};

export const AUTHORIZED_ADMIN_UID =
  viteEnv.VITE_FIREBASE_ADMIN_UID?.trim() || 'BoU6NZM9AUWVzJPFB3YgjcG3xfz2';

const firebaseConfig = {
  apiKey: viteEnv.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: viteEnv.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: viteEnv.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: viteEnv.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: viteEnv.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: viteEnv.VITE_FIREBASE_APP_ID?.trim() || '',
  measurementId: viteEnv.VITE_FIREBASE_MEASUREMENT_ID?.trim() || undefined,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let analyticsPromise: Promise<Analytics | null> = Promise.resolve(null);
let analyticsInitializationStarted = false;
let analyticsPausedForAdmin = false;

function initAnalyticsOnSupportedBrowser(): Promise<Analytics | null> {
  if (
    !firebaseApp ||
    typeof window === 'undefined' ||
    !firebaseConfig.measurementId
  ) {
    return Promise.resolve(null);
  }

  analyticsInitializationStarted = true;
  const appInstance = firebaseApp;

  return isAnalyticsSupported()
    .then((supported) => {
      if (!supported) return null;
      let instance: Analytics;
      try {
        // Disable automatic initial page_view so SPA route tracking prevents duplicates and excludes /admin
        instance = initializeAnalytics(appInstance, {
          config: {
            send_page_view: false,
          },
        });
      } catch {
        instance = getAnalytics(appInstance);
      }
      if (analyticsPausedForAdmin) {
        setAnalyticsCollectionEnabled(instance, false);
      }
      return instance;
    })
    .catch(() => null);
}

export function getPublicAnalytics(): Promise<Analytics | null> {
  if (
    !firebaseApp ||
    typeof window === 'undefined' ||
    !firebaseConfig.measurementId ||
    analyticsPausedForAdmin
  ) {
    return Promise.resolve(null);
  }
  if (!analyticsInitializationStarted) {
    analyticsPromise = initAnalyticsOnSupportedBrowser();
  }
  return analyticsPromise;
}

export function setAdminAnalyticsPaused(paused: boolean): void {
  if (paused) {
    analyticsPausedForAdmin = true;
    if (analyticsInitializationStarted) {
      void analyticsPromise.then((instance) => {
        if (instance && analyticsPausedForAdmin) {
          setAnalyticsCollectionEnabled(instance, false);
        }
      });
    }
    return;
  }

  if (analyticsPausedForAdmin) {
    analyticsPausedForAdmin = false;
    if (analyticsInitializationStarted) {
      void analyticsPromise.then((instance) => {
        if (instance && !analyticsPausedForAdmin) {
          setAnalyticsCollectionEnabled(instance, true);
        }
      });
    }
  }
}

if (isFirebaseConfigured) {
  firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(firebaseApp);
  try {
    db = initializeFirestore(firebaseApp, {
      experimentalAutoDetectLongPolling: true,
    });
  } catch {
    db = getFirestore(firebaseApp);
  }

  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    const initialPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (initialPath === '/admin' || initialPath.startsWith('/admin/')) {
      analyticsPausedForAdmin = true;
    } else {
      analyticsPromise = initAnalyticsOnSupportedBrowser();
    }
  }
}

export { firebaseApp, auth, db, analyticsPromise };

export function isAuthorizedAdminUser(user: User | null | undefined): boolean {
  return Boolean(user && user.uid === AUTHORIZED_ADMIN_UID);
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  code?: string | null;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function parseFirestoreErrorInfo(error: unknown): FirestoreErrorInfo | null {
  if (!(error instanceof Error)) return null;
  const msg = error.message.trim();
  if (!msg.startsWith('{')) return null;
  try {
    const parsed = JSON.parse(msg) as Partial<FirestoreErrorInfo>;
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.error === 'string' &&
      typeof parsed.operationType === 'string'
    ) {
      return parsed as FirestoreErrorInfo;
    }
  } catch {
    return null;
  }
  return null;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth?.currentUser;
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : null;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    code,
    authInfo: {
      userId: currentUser?.uid ?? null,
      email: currentUser?.email ?? null,
      emailVerified: currentUser?.emailVerified ?? null,
      isAnonymous: currentUser?.isAnonymous ?? null,
      tenantId: currentUser?.tenantId ?? null,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function isFirestorePermissionError(error: unknown): boolean {
  const info = parseFirestoreErrorInfo(error);
  const code =
    info?.code?.toLowerCase() ??
    (typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code).toLowerCase()
      : '');
  const raw = (info?.error ?? (error instanceof Error ? error.message : String(error))).toLowerCase();
  return (
    code.includes('permission-denied') ||
    raw.includes('permission-denied') ||
    raw.includes('missing or insufficient permissions')
  );
}

export function getFriendlyFirebaseError(error: unknown, fallback = 'Unable to complete catalog operation.'): string {
  const info = parseFirestoreErrorInfo(error);
  const directCode =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : null;
  const effectiveCode = (info?.code ?? directCode ?? '').toLowerCase();
  const effectiveMessage = info?.error ?? (error instanceof Error ? error.message : String(error));
  const lower = effectiveMessage.toLowerCase();

  if (
    effectiveCode.includes('unavailable') ||
    lower.includes('the client is offline') ||
    lower.includes('unavailable') ||
    lower.includes('network')
  ) {
    return 'Unable to reach the cloud database right now. Check your connection and try again.';
  }
  if (effectiveCode.includes('resource-exhausted') || lower.includes('quota exceeded')) {
    return 'Daily cloud database quota reached. Please try again later.';
  }
  if (effectiveCode.includes('unauthenticated') || lower.includes('unauthenticated')) {
    return 'Your administrator session expired. Please sign out and sign in again.';
  }
  if (isFirestorePermissionError(error)) {
    if (lower.includes('administrator authentication is required')) {
      return 'Administrator sign-in with the authorized admin account is required.';
    }
    if (info) {
      if (!info.authInfo?.userId || info.authInfo.userId !== AUTHORIZED_ADMIN_UID) {
        return 'Administrator sign-in with the authorized admin account is required to write to Firestore.';
      }
      if (info.operationType !== OperationType.LIST && info.operationType !== OperationType.GET) {
        const target = info.path ? ` on ${info.path}` : '';
        const detail = info.code ? `${info.code}: ${info.error}` : info.error;
        return `Firestore rejected ${info.operationType}${target} (${detail}). Admin UID is authorized, so verify published firestore.rules schema validation and expression limits for this payload.`;
      }
    }
    return 'Firestore permissions require publishing firestore.rules in your Firebase Console (or signing in with the authorized admin account).';
  }
  if (info?.error) {
    const target = info.path ? ` (${info.path})` : '';
    const detail = info.code ? `${info.code}: ${info.error}` : info.error;
    return `${fallback} [${info.operationType}${target} — ${detail}]`;
  }
  return fallback;
}

export function getFriendlyAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'Invalid email or password.';
    case 'auth/user-disabled':
      return 'This administrator account is currently disabled.';
    case 'auth/too-many-requests':
      return 'Too many failed sign-in attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error while signing in. Check your internet connection and retry.';
    default:
      return 'Unable to sign in. Please verify your credentials and try again.';
  }
}

let connectionVerified = false;

export async function testFirestoreConnection(force = false): Promise<boolean> {
  if (!db) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }
  if (connectionVerified && !force) return true;
  try {
    await getDocFromServer(doc(db, 'phones', 'connection-check'));
    connectionVerified = true;
    return true;
  } catch {
    connectionVerified = false;
    return false;
  }
}
