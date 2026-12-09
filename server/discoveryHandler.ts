import { GoogleGenAI } from '@google/genai';
import crypto from 'node:crypto';

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface DiscoveryApiResult {
  status: number;
  body: Record<string, unknown>;
}

const VALID_BRAND_NAMES = [
  'Samsung',
  'Apple',
  'Xiaomi',
  'Redmi',
  'POCO',
  'Vivo',
  'Oppo',
  'Infinix',
  'Tecno',
  'Realme',
  'HONOR',
  'Motorola',
  'OnePlus',
  'Google Pixel',
  'Nothing',
  'itel',
  'Huawei',
  'Nokia / HMD',
  'Sparx',
  'Dcode',
  'VGO TEL',
  'ZTE / Nubia',
];

const DEFAULT_AUTHORIZED_ADMIN_UID = 'BoU6NZM9AUWVzJPFB3YgjcG3xfz2';
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

interface CertCache {
  certs: Record<string, string>;
  expiresAtMs: number;
}

let certCache: CertCache | null = null;

function parseMaxAgeMs(cacheControlHeader: string | null): number {
  if (!cacheControlHeader) return 300_000;
  const match = cacheControlHeader.match(/max-age=(\d+)/i);
  if (!match) return 300_000;
  const seconds = Number(match[1]);
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : 300_000;
}

async function getFirebasePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && certCache && certCache.expiresAtMs > now) {
    return certCache.certs;
  }

  const response = await fetch(FIREBASE_CERTS_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch Firebase verification certificates (HTTP ${response.status}).`);
  }

  const certs = (await response.json()) as Record<string, string>;
  const maxAgeMs = parseMaxAgeMs(response.headers.get('cache-control'));
  certCache = {
    certs,
    expiresAtMs: now + maxAgeMs,
  };
  return certs;
}

function decodeBase64Url(segment: string): Buffer {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  return Buffer.from(normalized + padding, 'base64');
}

function getServerFirebaseProjectId(): string | null {
  const raw =
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.VITE_FIREBASE_PROJECT_ID?.trim();
  if (!raw || raw === 'YOUR_PROJECT_ID') {
    return null;
  }
  return raw;
}

function getAuthorizedAdminUid(): string {
  const raw =
    process.env.FIREBASE_ADMIN_UID?.trim() ||
    process.env.VITE_FIREBASE_ADMIN_UID?.trim();
  if (!raw || raw === 'YOUR_AUTHORIZED_ADMIN_UID') {
    return DEFAULT_AUTHORIZED_ADMIN_UID;
  }
  return raw;
}

export function getConfiguredGeminiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return key;
}

export type AdminAuthVerification =
  | { ok: true; uid: string; email?: string }
  | { ok: false; status: number; code: string; error: string };

export async function verifyFirebaseAdminRequest(
  authorizationHeader?: string | null
): Promise<AdminAuthVerification> {
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return {
      ok: false,
      status: 401,
      code: 'UNAUTHENTICATED',
      error: 'Administrator sign-in is required to access AI phone discovery.',
    };
  }

  const token = authorizationHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 3 || parts.some((p) => !p)) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      error: 'Malformed authentication token. Please sign in again.',
    };
  }

  const projectId = getServerFirebaseProjectId();
  if (!projectId) {
    return {
      ok: false,
      status: 503,
      code: 'MISSING_FIREBASE_PROJECT_ID',
      error:
        'Server Firebase token verification is not configured (set FIREBASE_PROJECT_ID or VITE_FIREBASE_PROJECT_ID).',
    };
  }

  let header: { alg?: unknown; kid?: unknown };
  let payload: Record<string, unknown>;
  try {
    header = JSON.parse(decodeBase64Url(parts[0]).toString('utf8')) as {
      alg?: unknown;
      kid?: unknown;
    };
    payload = JSON.parse(decodeBase64Url(parts[1]).toString('utf8')) as Record<string, unknown>;
  } catch {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      error: 'Invalid authentication token payload.',
    };
  }

  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      error: 'Unsupported authentication token algorithm.',
    };
  }

  let certPem: string | undefined;
  try {
    let certs = await getFirebasePublicCerts(false);
    certPem = certs[header.kid];
    if (!certPem) {
      certs = await getFirebasePublicCerts(true);
      certPem = certs[header.kid];
    }
  } catch (error) {
    return {
      ok: false,
      status: 503,
      code: 'AUTH_CERTS_UNAVAILABLE',
      error:
        error instanceof Error
          ? error.message
          : 'Unable to verify Firebase authentication certificates.',
    };
  }

  if (!certPem) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      error: 'Authentication token key ID was not recognized.',
    };
  }

  const signature = decodeBase64Url(parts[2]);
  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${parts[0]}.${parts[1]}`);
  verifier.end();
  const signatureValid = verifier.verify(certPem, signature);

  if (!signatureValid) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      error: 'Invalid authentication token signature.',
    };
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const exp = typeof payload.exp === 'number' ? payload.exp : 0;
  const iat = typeof payload.iat === 'number' ? payload.iat : Number.POSITIVE_INFINITY;
  const authTime =
    typeof payload.auth_time === 'number' ? payload.auth_time : Number.POSITIVE_INFINITY;
  const aud = payload.aud;
  const iss = payload.iss;
  const sub = typeof payload.sub === 'string' ? payload.sub : '';

  if (exp <= nowSeconds) {
    return {
      ok: false,
      status: 401,
      code: 'TOKEN_EXPIRED',
      error: 'Your administrator session expired. Please refresh or sign in again.',
    };
  }

  if (
    iat > nowSeconds + 60 ||
    authTime > nowSeconds + 60 ||
    aud !== projectId ||
    iss !== `https://securetoken.google.com/${projectId}` ||
    !sub ||
    sub.length > 128
  ) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      error: 'Authentication token claims failed project verification.',
    };
  }

  const expectedAdminUid = getAuthorizedAdminUid();
  if (sub !== expectedAdminUid) {
    return {
      ok: false,
      status: 403,
      code: 'FORBIDDEN_ADMIN',
      error: 'Forbidden: Only the authorized DialSpecs administrator UID may run AI discovery.',
    };
  }

  return {
    ok: true,
    uid: sub,
    email: typeof payload.email === 'string' ? payload.email : undefined,
  };
}

export function extractJsonPayload(rawText: string): unknown {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Model returned an empty response.');
  }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidateStr = fenceMatch ? fenceMatch[1].trim() : trimmed;

  try {
    return JSON.parse(candidateStr);
  } catch {
    const firstBrace = candidateStr.indexOf('{');
    const lastBrace = candidateStr.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      return JSON.parse(candidateStr.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Discovery response did not contain valid JSON.');
  }
}

export function extractGroundingSources(
  rawChunks: ReadonlyArray<{ web?: { uri?: string; title?: string } }>
): GroundingSource[] {
  const seenUris = new Set<string>();
  const groundingSources: GroundingSource[] = [];
  for (const chunk of rawChunks) {
    const uri = chunk?.web?.uri;
    if (typeof uri === 'string' && /^https?:\/\//i.test(uri) && !seenUris.has(uri)) {
      seenUris.add(uri);
      groundingSources.push({
        title:
          typeof chunk?.web?.title === 'string' && chunk.web.title.trim()
            ? chunk.web.title.trim()
            : uri,
        uri,
      });
    }
  }
  return groundingSources;
}

function buildDiscoveryPrompt(query: string, brandHint?: string): string {
  const brandInstruction =
    brandHint && brandHint !== 'auto'
      ? `Target Brand Hint: ${brandHint}.`
      : 'Infer the exact brand from the allowed brand list.';

  return [
    'You are a smartphone specification and Pakistan mobile market researcher for DialSpecs.',
    `Research the smartphone query: "${query}".`,
    brandInstruction,
    `Allowed DialSpecs brand values (exact match required): ${VALID_BRAND_NAMES.join(', ')}.`,
    'Use Google Search grounding to check official manufacturer specifications (display, chipset, CPU, GPU, OS, RAM/storage, cameras, battery/charging, network/connectivity, dimensions/weight/build) AND current Pakistan market availability / PKR pricing / PTA status (Official PTA, PTA Approved, or Non-PTA Factory Unlocked).',
    '',
    'CRITICAL ACCURACY RULES:',
    '1. NEVER invent specifications, PKR prices, PTA status, release dates, AnTuTu scores, or official availability.',
    '2. If PKR pricing or an optional spec (like wirelessChargingW or antutuScore) is unavailable or unverified, omit it or set null, and explicitly name what could not be verified inside "missingFields".',
    '3. If a device is only available in Pakistan via Non-PTA unofficial imports, set ptaStatus to "Non-PTA (Factory Unlocked)" and note that in verificationNotes.',
    '4. Only include https:// image URLs if verified from an official source; otherwise leave imageUrl omitted/null.',
    '',
    'Return ONLY a valid JSON object (no markdown commentary outside JSON) matching this shape:',
    '{',
    '  "candidates": [',
    '    {',
    '      "brand": "one of the allowed DialSpecs brand strings",',
    '      "model": "Model name without repeating brand, e.g. Galaxy A56 5G",',
    '      "releaseDate": "Month YYYY",',
    '      "pricePkr": 137999,',
    '      "nonPtaPricePkr": null,',
    '      "ptaStatus": "Official PTA | PTA Approved | Non-PTA (Factory Unlocked)",',
    '      "warranty": "Warranty details in Pakistan",',
    '      "cameraStyle": "quad-vertical | pro-triangle | square-matrix | pill-aura | halo-circle | triple-vertical | dual-ring",',
    '      "curvedDisplay": false,',
    '      "colors": [{ "name": "Color Name", "hex": "#23252A" }],',
    '      "variants": [{ "ramGb": 8, "storageGb": 256, "label": "8GB / 256GB", "pricePkr": 137999, "nonPtaPricePkr": null }],',
    '      "specs": {',
    '        "display": { "sizeInches": 6.7, "type": "AMOLED", "resolution": "1080 x 2400 px (FHD+)", "refreshRateHz": 120, "peakBrightnessNits": 1400, "protection": "Gorilla Glass" },',
    '        "performance": { "chipset": "Chipset name", "cpu": "CPU cores", "gpu": "GPU name", "os": "OS version", "antutuScore": null },',
    '        "memory": { "ramOptionsGb": [8], "storageOptionsGb": [256], "storageType": "UFS 3.1", "cardSlot": "No" },',
    '        "camera": { "mainMp": 50, "rearSetup": "50 MP OIS + ...", "rearFeatures": "OIS, PDAF", "video": "4K@30fps", "frontMp": 12, "frontDetails": "12 MP Wide" },',
    '        "battery": { "capacityMah": 5000, "wiredChargingW": 45, "wirelessChargingW": null, "chargingNote": "45W Wired" },',
    '        "connectivity": { "network": "5G | 4G LTE", "sim": "Dual Nano-SIM", "wifi": "Wi-Fi 6", "bluetooth": "5.3", "usb": "USB Type-C 2.0", "nfc": true },',
    '        "build": { "dimensionsMm": "162.2 x 77.5 x 7.4", "weightG": 198, "materials": "Glass + Aluminum", "ipRating": "IP67", "biometrics": "Optical Under-Display Fingerprint" }',
    '      },',
    '      "summary": "Concise 1-2 sentence Pakistani market overview.",',
    '      "confidence": "high | medium | low",',
    '      "missingFields": ["list any unverified specs or estimated prices"],',
    '      "verificationNotes": "Short provenance note explaining Pakistani availability and pricing verification."',
    '    }',
    '  ]',
    '}',
  ].join('\n');
}

export async function processDiscoveryRequest(params: {
  authorizationHeader?: string | null;
  body: unknown;
}): Promise<DiscoveryApiResult> {
  const authResult = await verifyFirebaseAdminRequest(params.authorizationHeader);
  if (authResult.ok === false) {
    return {
      status: authResult.status,
      body: {
        error: authResult.error,
        code: authResult.code,
      },
    };
  }

  const record =
    typeof params.body === 'object' && params.body !== null && !Array.isArray(params.body)
      ? (params.body as Record<string, unknown>)
      : {};

  const rawQuery = typeof record.query === 'string' ? record.query.trim() : '';
  const brandHint =
    typeof record.brandHint === 'string' ? record.brandHint.trim().slice(0, 60) : undefined;

  if (!rawQuery || rawQuery.length < 2 || rawQuery.length > 160) {
    return {
      status: 400,
      body: {
        error: 'Please enter a smartphone model or query between 2 and 160 characters.',
        code: 'INVALID_QUERY',
      },
    };
  }

  const apiKey = getConfiguredGeminiKey();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        error:
          'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in server environment secrets to enable live Google Search-grounded smartphone discovery.',
        code: 'MISSING_GEMINI_API_KEY',
      },
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: buildDiscoveryPrompt(rawQuery, brandHint),
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const responseText = response.text ?? '';
    const parsed = extractJsonPayload(responseText) as {
      candidates?: unknown[];
    };

    const rawCandidates = Array.isArray(parsed?.candidates) ? parsed.candidates : [];

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const groundingSources = extractGroundingSources(rawChunks);

    if (rawCandidates.length === 0) {
      return {
        status: 422,
        body: {
          error:
            'No structured smartphone candidates could be extracted from live search results. Try refining the model name.',
          code: 'EMPTY_DISCOVERY',
          groundingSources,
        },
      };
    }

    return {
      status: 200,
      body: {
        candidates: rawCandidates.slice(0, 5),
        groundingSources,
        model: 'gemini-4-hydrogen',
      },
    };
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Unexpected error while calling Gemini discovery.';
    const status =
      typeof (error as { status?: unknown })?.status === 'number'
        ? (error as { status: number }).status
        : 502;
    const safeStatus = status >= 400 && status < 600 ? status : 502;
    return {
      status: safeStatus,
      body: {
        error: message,
        code: 'DISCOVERY_API_ERROR',
      },
    };
  }
}
