import { ImageSourceType, ImageViewAngle, PhoneImageAsset, Smartphone } from '../types/smartphone';
import { sanitizeImageUrl } from '../utils/formatters';

const MEDIA_STORAGE_KEY = 'specora_phone_media_v1';
export const MEDIA_UPDATED_EVENT = 'specora-media-updated';

const SEEDED_VERIFIED_MEDIA: Record<string, PhoneImageAsset[]> = {
  'samsung-galaxy-s24-ultra': [
    {
      assetId: 'seed-s24-ultra-hero',
      url: '/src/assets/images/phone_samsung_s24_ultra_1796114072964.webp',
      viewAngle: 'hero',
      colorName: 'Titanium Gray',
      sourceType: 'local-verified',
      attribution: 'Specora Local Studio Asset',
      permissionNote: 'Bundled project WebP asset (960x717, responsive 480w/960w)',
      status: 'approved',
      width: 960,
      height: 717,
      verifiedAt: '2026-12-01',
    },
  ],
  'apple-iphone-16-pro-max': [
    {
      assetId: 'seed-iphone-16-pm-hero',
      url: '/src/assets/images/phone_iphone_16_pro_1796114074267.webp',
      viewAngle: 'hero',
      colorName: 'Desert Titanium',
      sourceType: 'local-verified',
      attribution: 'Specora Local Studio Asset',
      permissionNote: 'Bundled project WebP asset (960x717, responsive 480w/960w)',
      status: 'approved',
      width: 960,
      height: 717,
      verifiedAt: '2026-12-01',
    },
  ],
  'xiaomi-14t-pro': [
    {
      assetId: 'seed-xiaomi-14t-pro-hero',
      url: '/src/assets/images/phone_xiaomi_14t_pro_1796114075390.webp',
      viewAngle: 'hero',
      colorName: 'Titan Gray',
      sourceType: 'local-verified',
      attribution: 'Specora Local Studio Asset',
      permissionNote: 'Bundled project WebP asset (960x717, responsive 480w/960w)',
      status: 'approved',
      width: 960,
      height: 717,
      verifiedAt: '2026-12-01',
    },
  ],
  'vivo-v40-5g': [
    {
      assetId: 'seed-vivo-v40-hero',
      url: '/src/assets/images/phone_vivo_v40_1796114074830.webp',
      viewAngle: 'hero',
      colorName: 'Ganges Blue',
      sourceType: 'local-verified',
      attribution: 'Specora Local Studio Asset',
      permissionNote: 'Bundled project WebP asset (960x717, responsive 480w/960w)',
      status: 'approved',
      width: 960,
      height: 717,
      verifiedAt: '2026-12-01',
    },
  ],
  'infinix-note-40-pro': [
    {
      assetId: 'seed-infinix-note-40-pro-hero',
      url: '/src/assets/images/phone_infinix_note40_pro_1796114075607.webp',
      viewAngle: 'hero',
      colorName: 'Vintage Green',
      sourceType: 'local-verified',
      attribution: 'Specora Local Studio Asset',
      permissionNote: 'Bundled project WebP asset (960x717, responsive 480w/960w)',
      status: 'approved',
      width: 960,
      height: 717,
      verifiedAt: '2026-12-01',
    },
  ],
  'samsung-galaxy-a36-5g': [
    {
      assetId: 'seed-samsung-a36-5g-hero',
      url: 'https://images.samsung.com/is/image/samsung/p6pim/latin_en/sm-a366ezabgto/gallery/latin-en-galaxy-a36-5g-sm-a366-sm-a366ezabgto-545594027?$1164_776_PNG$',
      viewAngle: 'hero',
      sourcePageUrl:
        'https://www.samsung.com/pk/smartphones/galaxy-a/galaxy-a36-5g-awesome-black-256gb-sm-a366bzkcpkd/',
      sourceType: 'official-manufacturer',
      attribution: 'Samsung Official Product Gallery',
      permissionNote: 'Verified direct HTTPS Samsung product asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'samsung-galaxy-a26-5g': [
    {
      assetId: 'seed-samsung-a26-5g-hero',
      url: 'https://images.samsung.com/is/image/samsung/p6pim/nl/sm-a266bzkbeub/gallery/nl-galaxy-a26-5g-sm-a266-sm-a266bzkbeub-545281558?$1164_776_PNG$',
      viewAngle: 'hero',
      colorName: 'Black',
      sourcePageUrl: 'https://www.samsung.com',
      sourceType: 'official-manufacturer',
      attribution: 'Samsung Official Product Gallery',
      permissionNote: 'Verified direct HTTPS Samsung product asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'apple-iphone-17-pro-max': [
    {
      assetId: 'seed-iphone-17-pro-max-hero',
      url: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-17-pro-17-pro-max-hero.png',
      viewAngle: 'hero',
      sourcePageUrl: 'https://www.apple.com',
      sourceType: 'official-manufacturer',
      attribution: 'Apple Official Tech Specs Asset',
      permissionNote: 'Verified direct HTTPS Apple CDN asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'apple-iphone-17': [
    {
      assetId: 'seed-iphone-17-hero',
      url: 'https://www.apple.com/v/iphone-17/k/images/meta/iphone-17_overview__cg0rlzmbhl7m_og.png',
      viewAngle: 'hero',
      sourcePageUrl: 'https://www.apple.com/iphone-17/',
      sourceType: 'official-manufacturer',
      attribution: 'Apple Official Product Overview Asset',
      permissionNote: 'Verified direct HTTPS Apple asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'xiaomi-15t-pro': [
    {
      assetId: 'seed-xiaomi-15t-pro-hero',
      url: 'https://i02.appmifile.com/866_operatorx_operatorx_xm/19/09/2025/f25258b1fe293171376412a95b902263.png',
      viewAngle: 'hero',
      sourcePageUrl: 'https://www.mi.com/global/product/xiaomi-15t-pro/',
      sourceType: 'official-manufacturer',
      attribution: 'Xiaomi Global Official CDN',
      permissionNote: 'Verified direct HTTPS Xiaomi product asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'redmi-14c': [
    {
      assetId: 'seed-redmi-14c-hero',
      url: 'https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-14jvh-500x500.webp',
      viewAngle: 'hero',
      sourcePageUrl: 'https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c',
      sourceType: 'authorized-distributor',
      attribution: 'PriceOye Pakistan Authorized Retail',
      permissionNote: 'Verified direct HTTPS product studio cutout (HTTP 200 image/webp)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'poco-m8-5g': [
    {
      assetId: 'seed-poco-m8-5g-hero',
      url: 'https://images.priceoye.pk/xiaomi-poco-m8-5g-pakistan-priceoye-xr21o-500x500.webp',
      viewAngle: 'hero',
      sourcePageUrl: 'https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-5g',
      sourceType: 'authorized-distributor',
      attribution: 'PriceOye Pakistan Authorized Retail',
      permissionNote: 'Verified direct HTTPS product studio cutout (HTTP 200 image/webp)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'vivo-v50-lite-5g': [
    {
      assetId: 'seed-vivo-v50-lite-5g-hero',
      url: 'https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/product/1743651739554/zip/img/wap/vivo-v50-lite-5g.png',
      viewAngle: 'hero',
      sourcePageUrl: 'https://www.vivo.com',
      sourceType: 'official-manufacturer',
      attribution: 'Vivo Official Product CDN',
      permissionNote: 'Verified direct HTTPS Vivo asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'oppo-a5-pro': [
    {
      assetId: 'seed-oppo-a5-pro-hero',
      url: 'https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-pro/specs/a5-pro/brown-green-v1.png',
      viewAngle: 'hero',
      sourcePageUrl: 'https://www.oppo.com',
      sourceType: 'official-manufacturer',
      attribution: 'OPPO Official Product Spec Asset',
      permissionNote: 'Verified direct HTTPS OPPO asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'infinix-hot-60-pro-plus': [
    {
      assetId: 'seed-infinix-hot-60-pro-plus-hero',
      url: 'https://images.priceoye.pk/infinix-hot-60-pro-plus-pakistan-priceoye-kerst-500x500.webp',
      viewAngle: 'hero',
      sourcePageUrl: 'https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro-plus',
      sourceType: 'authorized-distributor',
      attribution: 'PriceOye Pakistan Authorized Retail',
      permissionNote: 'Verified direct HTTPS product studio cutout (HTTP 200 image/webp)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'tecno-camon-40-premier-5g': [
    {
      assetId: 'seed-tecno-camon-40-premier-5g-hero',
      url: 'https://d13pvy8xd75yde.cloudfront.net/global/phones/camon/camon40/camon%2040%20premier%205g/CM8%20B.png',
      viewAngle: 'hero',
      sourcePageUrl: 'https://www.tecno-mobile.com',
      sourceType: 'official-manufacturer',
      attribution: 'Tecno Mobile Official Global CDN',
      permissionNote: 'Verified direct HTTPS Tecno asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'realme-c75x': [
    {
      assetId: 'seed-realme-c75x-hero',
      url: 'https://images.priceoye.pk/realme-c75x-pakistan-priceoye-6zl1h-500x500.webp',
      viewAngle: 'hero',
      sourcePageUrl: 'https://priceoye.pk/mobiles/realme/realme-c75x',
      sourceType: 'authorized-distributor',
      attribution: 'PriceOye Pakistan Authorized Retail',
      permissionNote: 'Verified direct HTTPS product studio cutout (HTTP 200 image/webp)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'honor-x7c': [
    {
      assetId: 'seed-honor-x7c-hero',
      url: 'https://www-file.honor.com/content/dam/honor/np/specs/smartphone/honor-x7c/honor-x7c-black.png',
      viewAngle: 'hero',
      colorName: 'Midnight Black',
      sourcePageUrl: 'https://www.honor.com',
      sourceType: 'official-manufacturer',
      attribution: 'HONOR Official Product Spec Asset',
      permissionNote: 'Verified direct HTTPS HONOR asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'motorola-edge-60-fusion': [
    {
      assetId: 'seed-motorola-edge-60-fusion-hero',
      url: 'https://p1-ofp.static.pub/MOTO/edge60fusion/Edge_60_Fusion_slipstream_bundle_product.png',
      viewAngle: 'hero',
      colorName: 'Pantone Slipstream',
      sourcePageUrl: 'https://www.motorola.com',
      sourceType: 'official-manufacturer',
      attribution: 'Motorola Official Product CDN',
      permissionNote: 'Verified direct HTTPS Motorola asset (HTTP 200 image/png)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
  'google-pixel-9a': [
    {
      assetId: 'seed-google-pixel-9a-hero',
      url: 'https://lh3.googleusercontent.com/0FQnNXFGulZ3DGGAPJJOfgwwAW3qEPyjpWg2SLBkmuIU3-c6FxDcmGBEspqPxKFZzTRHXuiCilf-VlDVAEEZzVb4TeP3JNuKnPQi=rj-sc0xffffffff',
      viewAngle: 'hero',
      sourcePageUrl: 'https://store.google.com/product/pixel_9a',
      sourceType: 'official-manufacturer',
      attribution: 'Google Store Official Product Asset',
      permissionNote: 'Verified direct HTTPS Google CDN asset (HTTP 200 image/jpeg)',
      status: 'approved',
      verifiedAt: '2026-12-03',
    },
  ],
};

const VALID_ANGLES = new Set<ImageViewAngle>(['hero', 'front', 'rear', 'side', 'color-variant']);
const VALID_SOURCE_TYPES = new Set<ImageSourceType>([
  'official-manufacturer',
  'official-press',
  'authorized-distributor',
  'local-verified',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeHttpUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return undefined;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? trimmed : undefined;
  } catch {
    return undefined;
  }
}

function sanitizeAsset(raw: unknown): PhoneImageAsset | null {
  if (!isRecord(raw)) return null;
  const safeUrl = sanitizeImageUrl(typeof raw.url === 'string' ? raw.url : undefined);
  if (!safeUrl) return null;

  const viewAngle: ImageViewAngle =
    typeof raw.viewAngle === 'string' && VALID_ANGLES.has(raw.viewAngle as ImageViewAngle)
      ? (raw.viewAngle as ImageViewAngle)
      : 'hero';

  const sourceType: ImageSourceType =
    typeof raw.sourceType === 'string' &&
    VALID_SOURCE_TYPES.has(raw.sourceType as ImageSourceType)
      ? (raw.sourceType as ImageSourceType)
      : 'official-manufacturer';

  const status =
    raw.status === 'approved' || raw.status === 'rejected' || raw.status === 'pending'
      ? raw.status
      : 'approved';

  const sourcePageUrl = sanitizeHttpUrl(raw.sourcePageUrl);

  return {
    assetId:
      typeof raw.assetId === 'string' && raw.assetId.trim()
        ? raw.assetId.trim().slice(0, 128)
        : `asset-${Date.now()}`,
    url: safeUrl,
    viewAngle,
    ...(typeof raw.colorName === 'string' && raw.colorName.trim()
      ? { colorName: raw.colorName.trim().slice(0, 80) }
      : {}),
    ...(sourcePageUrl ? { sourcePageUrl } : {}),
    sourceType,
    attribution:
      typeof raw.attribution === 'string' && raw.attribution.trim()
        ? raw.attribution.trim().slice(0, 160)
        : 'Official Source',
    permissionNote:
      typeof raw.permissionNote === 'string' && raw.permissionNote.trim()
        ? raw.permissionNote.trim().slice(0, 240)
        : 'External HTTPS reference link',
    status,
    ...(typeof raw.width === 'number' && Number.isFinite(raw.width) && raw.width > 0
      ? { width: Math.round(raw.width) }
      : {}),
    ...(typeof raw.height === 'number' && Number.isFinite(raw.height) && raw.height > 0
      ? { height: Math.round(raw.height) }
      : {}),
    verifiedAt:
      typeof raw.verifiedAt === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw.verifiedAt)
        ? raw.verifiedAt
        : new Date().toISOString().slice(0, 10),
  };
}

export class ProductMediaRepository {
  readAll(): Record<string, PhoneImageAsset[]> {
    const merged: Record<string, PhoneImageAsset[]> = {};
    for (const [phoneId, list] of Object.entries(SEEDED_VERIFIED_MEDIA)) {
      merged[phoneId] = [...list];
    }
    if (typeof window === 'undefined') return merged;

    try {
      const raw = window.localStorage.getItem(MEDIA_STORAGE_KEY);
      if (!raw) return merged;
      const parsed: unknown = JSON.parse(raw);
      if (!isRecord(parsed)) return merged;

      for (const [phoneId, rawList] of Object.entries(parsed)) {
        if (!Array.isArray(rawList)) continue;
        const cleanList = rawList.map(sanitizeAsset).filter((a): a is PhoneImageAsset => a !== null);
        if (cleanList.length > 0) {
          merged[phoneId] = cleanList;
        }
      }
      return merged;
    } catch {
      return merged;
    }
  }

  private writeAll(map: Record<string, PhoneImageAsset[]>): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(map));
      window.dispatchEvent(new CustomEvent(MEDIA_UPDATED_EVENT));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  getPhoneAssets(phoneId: string): PhoneImageAsset[] {
    const all = this.readAll();
    return all[phoneId] ?? [];
  }

  getApprovedGalleryAssets(phone: Smartphone): PhoneImageAsset[] {
    const storedApproved = this.getPhoneAssets(phone.id).filter((a) => a.status === 'approved');
    const primarySafe = sanitizeImageUrl(phone.imageUrl);
    if (!primarySafe) return storedApproved;

    const alreadyIncludesPrimary = storedApproved.some((a) => a.url === primarySafe);
    if (alreadyIncludesPrimary) return storedApproved;

    const isLocal = primarySafe.startsWith('/src/assets/images/');
    return [
      {
        assetId: `primary-${phone.id}`,
        url: primarySafe,
        viewAngle: 'hero',
        colorName: phone.colors[0]?.name,
        sourceType: isLocal ? 'local-verified' : 'official-manufacturer',
        attribution: isLocal
          ? 'Specora Local Studio Asset'
          : `${phone.brand} Official External Image`,
        permissionNote: isLocal
          ? 'Bundled WebP studio image'
          : 'Admin-approved external HTTPS image reference (not redistributed)',
        status: 'approved',
        verifiedAt: phone.updatedAt,
      },
      ...storedApproved,
    ];
  }

  upsertAsset(phoneId: string, asset: PhoneImageAsset): PhoneImageAsset[] {
    const clean = sanitizeAsset(asset);
    if (!clean) return this.getPhoneAssets(phoneId);

    const all = this.readAll();
    const existing = all[phoneId] ?? [];
    const idx = existing.findIndex(
      (item) => item.assetId === clean.assetId || item.url === clean.url
    );
    const nextList =
      idx >= 0
        ? existing.map((item, i) => (i === idx ? clean : item))
        : [clean, ...existing.slice(0, 11)];

    all[phoneId] = nextList;
    this.writeAll(all);
    return nextList;
  }

  removeAsset(phoneId: string, assetId: string): PhoneImageAsset[] {
    const all = this.readAll();
    const existing = all[phoneId] ?? [];
    const nextList = existing.filter((item) => item.assetId !== assetId);
    all[phoneId] = nextList;
    this.writeAll(all);
    return nextList;
  }
}

export const imageMediaRepository = new ProductMediaRepository();
