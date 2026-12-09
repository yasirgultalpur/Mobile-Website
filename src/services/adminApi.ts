import { Smartphone } from '../types/smartphone';
import { AUTHORIZED_ADMIN_UID, auth } from './firebase';

const viteEnv: Record<string, string | undefined> =
  typeof import.meta !== 'undefined' &&
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
    ? ((import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {})
    : {};

const FUNCTIONS_BASE_URL = (viteEnv.VITE_FIREBASE_FUNCTIONS_BASE_URL ?? '')
  .trim()
  .replace(/\/+$/, '');

type AdminOperation = 'create' | 'update' | 'delete' | 'migrate';

export interface AdminMigrationBatchDetail {
  id: string;
  brand: Smartphone['brand'];
  status: 'created' | 'updated' | 'skipped' | 'failed';
  reason?: string;
}

export interface AdminMigrationBatchResponse {
  totalSeed: number;
  created: number;
  updated: number;
  skipped: number;
  failed: number;
  errors: string[];
  details: AdminMigrationBatchDetail[];
}

export class AdminApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code = 'ADMIN_API_ERROR') {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
    this.code = code;
  }
}

export function isCloudFunctionsConfigured(): boolean {
  return Boolean(FUNCTIONS_BASE_URL);
}

export function getAdminWriteTransportLabel(): string {
  return FUNCTIONS_BASE_URL
    ? `Firebase Cloud Functions (${FUNCTIONS_BASE_URL})`
    : 'Server Admin API (/api/admin/smartphones/*)';
}

function getEndpointUrl(op: AdminOperation): string {
  if (FUNCTIONS_BASE_URL) {
    switch (op) {
      case 'create':
        return `${FUNCTIONS_BASE_URL}/createSmartphone`;
      case 'update':
        return `${FUNCTIONS_BASE_URL}/updateSmartphone`;
      case 'delete':
        return `${FUNCTIONS_BASE_URL}/deleteSmartphone`;
      case 'migrate':
        return `${FUNCTIONS_BASE_URL}/migrateSmartphones`;
    }
  }
  switch (op) {
    case 'create':
      return '/api/admin/smartphones/create';
    case 'update':
      return '/api/admin/smartphones/update';
    case 'delete':
      return '/api/admin/smartphones/delete';
    case 'migrate':
      return '/api/admin/smartphones/migrate';
  }
}

async function getAdminIdToken(): Promise<string> {
  const user = auth?.currentUser;
  if (!user) {
    throw new AdminApiError(
      'Administrator sign-in is required before modifying the cloud catalog.',
      401,
      'UNAUTHENTICATED'
    );
  }
  if (user.uid !== AUTHORIZED_ADMIN_UID) {
    throw new AdminApiError(
      'Forbidden: Only the authorized DialSpecs administrator UID may modify catalog records.',
      403,
      'FORBIDDEN_ADMIN'
    );
  }
  return user.getIdToken();
}

async function postAdminJson<TResponse>(
  op: AdminOperation,
  body: Record<string, unknown>,
  method: 'POST' | 'PUT' | 'DELETE' = 'POST'
): Promise<TResponse> {
  const token = await getAdminIdToken();
  const url = getEndpointUrl(op);

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
  } catch (networkErr) {
    const detail = networkErr instanceof Error ? networkErr.message : String(networkErr);
    throw new AdminApiError(
      FUNCTIONS_BASE_URL
        ? `Unable to reach Cloud Functions endpoint (${url}): ${detail}`
        : `Unable to reach server Admin API (${url}). In static hosting deployments, set VITE_FIREBASE_FUNCTIONS_BASE_URL to your deployed Firebase Cloud Functions URL.`,
      0,
      'NETWORK_ERROR'
    );
  }

  let parsed: Record<string, unknown> = {};
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    try {
      parsed = (await response.json()) as Record<string, unknown>;
    } catch {
      parsed = {};
    }
  }

  if (!response.ok) {
    const serverMessage =
      typeof parsed.error === 'string' && parsed.error.trim()
        ? parsed.error.trim()
        : `Server Admin API rejected ${op} request (HTTP ${response.status}).`;
    const serverCode =
      typeof parsed.code === 'string' && parsed.code.trim()
        ? parsed.code.trim()
        : `HTTP_${response.status}`;

    if (response.status === 404 && !FUNCTIONS_BASE_URL) {
      throw new AdminApiError(
        'Server Admin API route not found on this static host. Deploy Firebase Cloud Functions and configure VITE_FIREBASE_FUNCTIONS_BASE_URL.',
        404,
        'ADMIN_ENDPOINT_UNAVAILABLE'
      );
    }

    throw new AdminApiError(serverMessage, response.status, serverCode);
  }

  return parsed as TResponse;
}

export async function createSmartphoneViaAdminApi(phone: Smartphone): Promise<Smartphone> {
  const res = await postAdminJson<{ phone: Smartphone }>('create', { phone }, 'POST');
  return res.phone;
}

export async function updateSmartphoneViaAdminApi(phone: Smartphone): Promise<Smartphone> {
  const res = await postAdminJson<{ phone: Smartphone }>('update', { phone }, 'POST');
  return res.phone;
}

export async function deleteSmartphoneViaAdminApi(id: string): Promise<{ deletedId: string }> {
  return postAdminJson<{ deletedId: string }>('delete', { id }, 'POST');
}

export async function migrateSmartphonesBatchViaAdminApi(
  phones: Smartphone[],
  overwriteExisting: boolean
): Promise<AdminMigrationBatchResponse> {
  return postAdminJson<AdminMigrationBatchResponse>(
    'migrate',
    { phones, overwriteExisting },
    'POST'
  );
}
