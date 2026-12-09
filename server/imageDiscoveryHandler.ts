import { GoogleGenAI } from '@google/genai';
import dns from 'node:dns/promises';
import net from 'node:net';
import type { DiscoveryApiResult, GroundingSource } from './discoveryHandler.ts';
import {
  extractGroundingSources,
  extractJsonPayload,
  getConfiguredGeminiKey,
  verifyFirebaseAdminRequest,
} from './discoveryHandler.ts';

type ImageSourceType = 'official-manufacturer' | 'official-press' | 'authorized-distributor';
type ImageViewAngle = 'hero' | 'front' | 'rear' | 'side' | 'color-variant';
type ReachabilityStatus =
  | 'verified-reachable'
  | 'needs-browser-check'
  | 'unreachable'
  | 'unavailable';

export interface DiscoveredImageCandidatePayload {
  candidateId: string;
  phoneId: string;
  brand: string;
  model: string;
  imageUrl: string;
  sourcePageUrl: string;
  sourceType: ImageSourceType;
  viewAngle: ImageViewAngle;
  colorName?: string;
  attribution: string;
  permissionNote: string;
  reachabilityStatus: ReachabilityStatus;
  detectedContentType?: string;
  notes: string;
}

const VALID_SOURCE_TYPES = new Set<ImageSourceType>([
  'official-manufacturer',
  'official-press',
  'authorized-distributor',
]);

const VALID_VIEW_ANGLES = new Set<ImageViewAngle>([
  'hero',
  'front',
  'rear',
  'side',
  'color-variant',
]);

const OFFICIAL_DOMAIN_HINTS: Record<string, string[]> = {
  Samsung: ['samsung.com', 'news.samsung.com'],
  Apple: ['apple.com', 'nr.apple.com'],
  Xiaomi: ['mi.com', 'xiaomipakistan.com', 'mistore.pk'],
  Redmi: ['mi.com', 'xiaomipakistan.com', 'mistore.pk'],
  POCO: ['po.co', 'mi.com', 'mistore.pk'],
  Vivo: ['vivo.com'],
  Oppo: ['oppo.com'],
  Infinix: ['infinixmobility.com', 'pk.xpark.com'],
  Tecno: ['tecno-mobile.com'],
  Realme: ['realme.com'],
  HONOR: ['honor.com'],
  Motorola: ['motorola.com'],
  OnePlus: ['oneplus.com'],
  'Google Pixel': ['store.google.com', 'blog.google'],
  Nothing: ['nothing.tech'],
  itel: ['itel-life.com'],
  Huawei: ['consumer.huawei.com', 'huawei.com'],
  'Nokia / HMD': ['hmd.com'],
  Sparx: ['sparx.pk'],
  Dcode: ['dcode.pk'],
  'VGO TEL': ['vgotel.com'],
  'ZTE / Nubia': ['ztedevices.com', 'intl.nubia.com', 'nubia.com'],
};

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  if (a === 169 && b === 254) return true; // Link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 192 && b === 0 && parts[2] === 0) return true;
  if (a >= 224) return true; // Multicast / reserved
  return false;
}

export function isPrivateOrReservedIp(ip: string): boolean {
  const clean = ip.trim().toLowerCase();
  if (!clean) return true;

  if (net.isIPv4(clean)) {
    return isPrivateOrReservedIpv4(clean);
  }

  if (net.isIPv6(clean)) {
    if (clean === '::' || clean === '::1') return true;
    if (clean.startsWith('::ffff:')) {
      const mapped = clean.slice('::ffff:'.length);
      if (net.isIPv4(mapped)) return isPrivateOrReservedIpv4(mapped);
    }
    const firstHextetHex = clean.split(':')[0] || '0';
    const firstHextet = Number.parseInt(firstHextetHex, 16);
    if (!Number.isFinite(firstHextet)) return true;
    // fc00::/7 ULA, fe80::/10 link-local, ff00::/8 multicast
    if ((firstHextet & 0xfe00) === 0xfc00) return true;
    if ((firstHextet & 0xffc0) === 0xfe80) return true;
    if ((firstHextet & 0xff00) === 0xff00) return true;
    return false;
  }

  return true;
}

export async function isSafePublicHttpsUrl(rawUrl: string): Promise<URL | null> {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 600) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') return null;
  if (parsed.username || parsed.password) return null;

  const hostname = parsed.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal')
  ) {
    return null;
  }

  if (net.isIP(hostname)) {
    return isPrivateOrReservedIp(hostname) ? null : parsed;
  }

  try {
    const resolved = await dns.lookup(hostname, { all: true });
    if (!resolved || resolved.length === 0) return null;
    for (const entry of resolved) {
      if (isPrivateOrReservedIp(entry.address)) {
        return null;
      }
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function verifyPublicHttpsImageUrl(rawUrl: string): Promise<{
  safeUrl: string | null;
  reachabilityStatus: ReachabilityStatus;
  detectedContentType?: string;
}> {
  const safeParsed = await isSafePublicHttpsUrl(rawUrl);
  if (!safeParsed) {
    return { safeUrl: null, reachabilityStatus: 'unreachable' };
  }

  const safeUrl = safeParsed.toString();
  try {
    const response = await fetch(safeUrl, {
      method: 'HEAD',
      redirect: 'manual',
      signal: AbortSignal.timeout(4500),
      headers: {
        Accept: 'image/webp,image/avif,image/png,image/jpeg,image/*,*/*;q=0.8',
      },
    });

    const contentType = response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();

    if (response.ok) {
      if (contentType && contentType.startsWith('image/')) {
        return {
          safeUrl,
          reachabilityStatus: 'verified-reachable',
          detectedContentType: contentType,
        };
      }
      if (!contentType) {
        return {
          safeUrl,
          reachabilityStatus: 'needs-browser-check',
        };
      }
      return {
        safeUrl,
        reachabilityStatus: 'unreachable',
        detectedContentType: contentType,
      };
    }

    // Many official brand CDNs reject automated HEAD requests with 403/405 or redirect to edge CDN
    if (
      response.status === 403 ||
      response.status === 405 ||
      (response.status >= 300 && response.status < 400)
    ) {
      return {
        safeUrl,
        reachabilityStatus: 'needs-browser-check',
        ...(contentType ? { detectedContentType: contentType } : {}),
      };
    }

    return {
      safeUrl,
      reachabilityStatus: 'unreachable',
      ...(contentType ? { detectedContentType: contentType } : {}),
    };
  } catch {
    return {
      safeUrl,
      reachabilityStatus: 'needs-browser-check',
    };
  }
}

function buildImageDiscoveryPrompt(params: {
  brand: string;
  model: string;
  colors: string[];
  targetColor?: string;
}): string {
  const domainHints = OFFICIAL_DOMAIN_HINTS[params.brand] ?? [];
  const colorListText =
    params.targetColor && params.targetColor.trim()
      ? `Target Color Priority: ${params.targetColor.trim()}. Known finishes: ${params.colors.join(', ') || 'Standard'}.`
      : `Known finishes for this model: ${params.colors.join(', ') || 'Standard'}.`;

  return [
    'You are an official smartphone product media verifier for DialSpecs (Pakistan smartphone catalog).',
    `Find verified official product photography for: ${params.brand} ${params.model}.`,
    colorListText,
    domainHints.length > 0
      ? `Prefer official manufacturer & press sources such as: ${domainHints.join(', ')} (or official Pakistan authorized distributors like PriceOye, Airlink, Mistore.pk, Xpark.pk, Daraz Official Flagship Stores).`
      : 'Prefer official manufacturer websites, official newsroom/press kits, or authorized Pakistani distributors.',
    'Style preference: clean product photography on white or very light grey studio backgrounds, showing front, rear, side, or color-variant views matching the exact smartphone model and camera island.',
    '',
    'STRICT AUTHENTICITY & COPYRIGHT RULES:',
    '1. NEVER invent, fabricate, or guess an image URL or CDN filename.',
    '2. NEVER return unrelated smartphone models, AI-generated renders, collage thumbnails, or low-res logos/banners.',
    '3. Every candidate MUST include an exact HTTPS direct image URL observed in Search grounding AND the exact HTTPS sourcePageUrl where that product image appears.',
    '4. If you cannot verify at least one genuine direct product image URL from official or authorized sources, return {"candidates": [], "unavailableReason": "..."} cleanly.',
    '5. Limit to at most 6 distinct views/colors.',
    '',
    'Return ONLY a valid JSON object matching this exact structure:',
    '{',
    '  "candidates": [',
    '    {',
    '      "imageUrl": "https://...direct-image-url...",',
    '      "sourcePageUrl": "https://...official-product-or-press-page...",',
    '      "sourceType": "official-manufacturer | official-press | authorized-distributor",',
    '      "viewAngle": "hero | front | rear | side | color-variant",',
    '      "colorName": "Exact matching finish name or null",',
    '      "attribution": "Official brand / pressroom / distributor name",',
    '      "permissionNote": "External official HTTPS reference (not re-hosted); verify brand press terms before commercial redistribution.",',
    '      "notes": "Brief note confirming exact model/color/background match."',
    '    }',
    '  ],',
    '  "unavailableReason": "Optional explanation if no verifiable direct image URL was found"',
    '}',
  ].join('\n');
}

export async function processImageDiscoveryRequest(params: {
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

  const phoneId =
    typeof record.phoneId === 'string' && record.phoneId.trim()
      ? record.phoneId.trim().slice(0, 128)
      : 'catalog-phone';
  const brand = typeof record.brand === 'string' ? record.brand.trim().slice(0, 60) : '';
  const model = typeof record.model === 'string' ? record.model.trim().slice(0, 120) : '';
  const targetColor =
    typeof record.colorName === 'string' && record.colorName.trim()
      ? record.colorName.trim().slice(0, 80)
      : undefined;

  const colors = Array.isArray(record.colors)
    ? record.colors
        .map((c) => {
          if (typeof c === 'string') return c.trim().slice(0, 80);
          if (typeof c === 'object' && c !== null && typeof (c as { name?: unknown }).name === 'string') {
            return (c as { name: string }).name.trim().slice(0, 80);
          }
          return '';
        })
        .filter(Boolean)
        .slice(0, 12)
    : [];

  if (!brand || !model) {
    return {
      status: 400,
      body: {
        error: 'Both smartphone brand and model are required for official image discovery.',
        code: 'INVALID_IMAGE_QUERY',
      },
    };
  }

  const apiKey = getConfiguredGeminiKey();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        error:
          'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in server environment secrets to run live official image discovery.',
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
      contents: buildImageDiscoveryPrompt({
        brand,
        model,
        colors,
        targetColor,
      }),
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const parsed = extractJsonPayload(response.text ?? '') as {
      candidates?: unknown[];
      unavailableReason?: unknown;
    };

    const rawCandidates = Array.isArray(parsed?.candidates) ? parsed.candidates.slice(0, 6) : [];
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const groundingSources: GroundingSource[] = extractGroundingSources(rawChunks);

    const verifiedCandidates: DiscoveredImageCandidatePayload[] = [];
    const seenUrls = new Set<string>();

    for (let i = 0; i < rawCandidates.length; i += 1) {
      const item = rawCandidates[i];
      if (typeof item !== 'object' || item === null || Array.isArray(item)) continue;
      const obj = item as Record<string, unknown>;

      const rawImageUrl = typeof obj.imageUrl === 'string' ? obj.imageUrl.trim() : '';
      const rawSourcePageUrl = typeof obj.sourcePageUrl === 'string' ? obj.sourcePageUrl.trim() : '';

      const safeSourcePage = await isSafePublicHttpsUrl(rawSourcePageUrl);
      const imageVerification = await verifyPublicHttpsImageUrl(rawImageUrl);

      if (!imageVerification.safeUrl || seenUrls.has(imageVerification.safeUrl)) {
        continue;
      }
      seenUrls.add(imageVerification.safeUrl);

      const sourceType: ImageSourceType =
        typeof obj.sourceType === 'string' && VALID_SOURCE_TYPES.has(obj.sourceType as ImageSourceType)
          ? (obj.sourceType as ImageSourceType)
          : 'official-manufacturer';

      const viewAngle: ImageViewAngle =
        typeof obj.viewAngle === 'string' && VALID_VIEW_ANGLES.has(obj.viewAngle as ImageViewAngle)
          ? (obj.viewAngle as ImageViewAngle)
          : 'hero';

      const colorName =
        typeof obj.colorName === 'string' && obj.colorName.trim()
          ? obj.colorName.trim().slice(0, 80)
          : undefined;

      verifiedCandidates.push({
        candidateId: `img-${phoneId}-${Date.now()}-${i}`,
        phoneId,
        brand,
        model,
        imageUrl: imageVerification.safeUrl,
        sourcePageUrl: safeSourcePage?.toString() ?? groundingSources[0]?.uri ?? imageVerification.safeUrl,
        sourceType,
        viewAngle,
        ...(colorName ? { colorName } : {}),
        attribution:
          typeof obj.attribution === 'string' && obj.attribution.trim()
            ? obj.attribution.trim().slice(0, 160)
            : `${brand} Official Source`,
        permissionNote:
          typeof obj.permissionNote === 'string' && obj.permissionNote.trim()
            ? obj.permissionNote.trim().slice(0, 240)
            : 'External official HTTPS reference; verify brand media terms before re-hosting.',
        reachabilityStatus: imageVerification.reachabilityStatus,
        ...(imageVerification.detectedContentType
          ? { detectedContentType: imageVerification.detectedContentType }
          : {}),
        notes:
          typeof obj.notes === 'string' && obj.notes.trim()
            ? obj.notes.trim().slice(0, 300)
            : 'Grounded candidate; inspect preview dimensions and visual accuracy before approving.',
      });
    }

    const unavailableReason =
      typeof parsed?.unavailableReason === 'string' && parsed.unavailableReason.trim()
        ? parsed.unavailableReason.trim().slice(0, 300)
        : undefined;

    return {
      status: 200,
      body: {
        candidates: verifiedCandidates,
        groundingSources,
        model: 'gemini-4-hydrogen',
        ...(unavailableReason ? { unavailableReason } : {}),
      },
    };
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Unexpected error during official image discovery.';
    const status =
      typeof (error as { status?: unknown })?.status === 'number'
        ? (error as { status: number }).status
        : 502;
    const safeStatus = status >= 400 && status < 600 ? status : 502;
    return {
      status: safeStatus,
      body: {
        error: message,
        code: 'IMAGE_DISCOVERY_API_ERROR',
      },
    };
  }
}
