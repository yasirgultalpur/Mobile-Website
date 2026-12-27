import {
  Unsubscribe,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import {
  BRANDS,
  getBrandMeta,
} from '../data/brands';
import { BATCH_1_PHONES } from '../data/batch1Catalog';
import { BATCH_2_PHONES } from '../data/batch2Catalog';
import { BATCH_3_PHONES } from '../data/batch3Catalog';
import { BATCH_4_PHONES } from '../data/batch4Catalog';
import { BATCH_5_PHONES } from '../data/batch5Catalog';
import { BATCH_6_PHONES } from '../data/batch6Catalog';
import { BATCH_7_PHONES } from '../data/batch7Catalog';
import { BATCH_8_PHONES } from '../data/batch8Catalog';
import { BATCH_9_PHONES } from '../data/batch9Catalog';
import { BATCH_10_PHONES } from '../data/batch10Catalog';
import { BATCH_11_PHONES } from '../data/batch11Catalog';
import { BATCH_12_PHONES } from '../data/batch12Catalog';
import { BATCH_13_PHONES } from '../data/batch13Catalog';
import { BATCH_14_PHONES } from '../data/batch14Catalog';
import { BATCH_15_PHONES } from '../data/batch15Catalog';
import { EXPANDED_PAKISTAN_PHONES } from '../data/pakistanCatalog';
import { INITIAL_PHONES } from '../data/phones';
import {
  BrandName,
  BrandSlug,
  CameraIslandStyle,
  DeviceCondition,
  PTAStatus,
  PhoneColorOption,
  PhoneVerificationMeta,
  Smartphone,
  StorageVariant,
} from '../types/smartphone';
import {
  ISO_RELEASE_DATE_REGEX,
  getPositivePrice,
  parseReleaseDateToIso,
  sanitizeImageUrl,
} from '../utils/formatters';
import {
  createSmartphoneViaAdminApi,
  deleteSmartphoneViaAdminApi,
  migrateSmartphonesBatchViaAdminApi,
  updateSmartphoneViaAdminApi,
} from './adminApi';
import {
  OperationType,
  db,
  handleFirestoreError,
  isFirebaseConfigured,
} from './firebase';

const STORAGE_KEY = 'dialspecs_catalog_v1';
const LEGACY_STORAGE_KEY = 'dialspecs_legacy_catalog_v1';
const EXPANSION_MERGE_KEY = 'dialspecs_catalog_expansion_v1';
const DELETED_LOCAL_IDS_KEY = 'dialspecs_deleted_local_ids_v1';
const PUBLIC_FIRESTORE_CACHE_KEY = 'dialspecs_firestore_phones_cache_v1';
export const PUBLIC_CATALOG_CACHE_TTL_MS = 30 * 60 * 1000;
export const PHONES_COLLECTION = 'phones';

export const INITIAL_SEED_ID_SET = new Set<string>(INITIAL_PHONES.map((p) => p.id));

export const DEFAULT_FULL_CATALOG: Smartphone[] = (() => {
  const seenIds = new Set<string>(INITIAL_PHONES.map((p) => p.id));
  const seenSlugs = new Set<string>(INITIAL_PHONES.map((p) => p.slug));
  const merged = [...INITIAL_PHONES];
  for (const phone of [
    ...EXPANDED_PAKISTAN_PHONES,
    ...BATCH_1_PHONES,
    ...BATCH_2_PHONES,
    ...BATCH_3_PHONES,
    ...BATCH_4_PHONES,
    ...BATCH_5_PHONES,
    ...BATCH_6_PHONES,
    ...BATCH_7_PHONES,
    ...BATCH_8_PHONES,
    ...BATCH_9_PHONES,
    ...BATCH_10_PHONES,
    ...BATCH_11_PHONES,
    ...BATCH_12_PHONES,
    ...BATCH_13_PHONES,
    ...BATCH_14_PHONES,
    ...BATCH_15_PHONES,
  ]) {
    if (!seenIds.has(phone.id) && !seenSlugs.has(phone.slug)) {
      seenIds.add(phone.id);
      seenSlugs.add(phone.slug);
      merged.push(phone);
    }
  }
  return merged;
})();

const VALID_BRANDS = new Set<BrandName>(BRANDS.map((b) => b.name));
const VALID_BRAND_SLUGS = new Set<BrandSlug>(BRANDS.map((b) => b.slug));
const VALID_PTA_STATUS = new Set<PTAStatus>([
  'PTA Approved',
  'Non-PTA (Factory Unlocked)',
  'Official PTA',
]);
const VALID_DEVICE_CONDITIONS = new Set<DeviceCondition>([
  'official-new',
  'imported-like-new',
  'used',
]);
const VALID_CAMERA_STYLES = new Set<CameraIslandStyle>([
  'quad-vertical',
  'pro-triangle',
  'square-matrix',
  'pill-aura',
  'halo-circle',
  'triple-vertical',
  'dual-ring',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asBoundedString(value: unknown, fallback: string, maxLen: number): string {
  const str = typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;
  return str.slice(0, maxLen);
}

function asBoundedNumber(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

function asNumberArray(value: unknown, fallback: number[], minVal: number): number[] {
  if (!Array.isArray(value)) return fallback;
  const nums = value.filter(
    (n): n is number => typeof n === 'number' && Number.isFinite(n) && n >= minVal
  );
  return nums.length > 0 ? Array.from(new Set(nums)).slice(0, 8) : fallback;
}

function normalizeId(rawId: string): string {
  const cleaned = rawId
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 128);
  return cleaned || 'device';
}

function sanitizeVariant(raw: unknown): StorageVariant | null {
  if (!isRecord(raw)) return null;
  const rawPrice = getPositivePrice(typeof raw.pricePkr === 'number' ? raw.pricePkr : undefined);
  if (!rawPrice) return null;
  const pricePkr = Math.max(1000, Math.min(5000000, rawPrice));
  const ramGb = asBoundedNumber(raw.ramGb, 8, 1, 128);
  const storageGb = asBoundedNumber(raw.storageGb, 128, 8, 4096);
  const nonPtaRaw = getPositivePrice(
    typeof raw.nonPtaPricePkr === 'number' ? raw.nonPtaPricePkr : undefined
  );
  const nonPtaPricePkr =
    nonPtaRaw !== undefined ? Math.min(5000000, nonPtaRaw) : undefined;
  return {
    ramGb,
    storageGb,
    label: asBoundedString(raw.label, `${ramGb}GB / ${storageGb}GB`, 60),
    pricePkr,
    ...(nonPtaPricePkr !== undefined ? { nonPtaPricePkr } : {}),
  };
}

function sanitizeColors(raw: unknown): PhoneColorOption[] {
  if (!Array.isArray(raw)) return [{ name: 'Obsidian Black', hex: '#23252A' }];
  const colors = raw
    .filter(isRecord)
    .slice(0, 12)
    .map((c) => ({
      name: asBoundedString(c.name, 'Standard', 80),
      hex:
        typeof c.hex === 'string' &&
        /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(c.hex.trim())
          ? c.hex.trim().slice(0, 16)
          : '#334155',
    }));
  return colors.length > 0 ? colors : [{ name: 'Obsidian Black', hex: '#23252A' }];
}

function sanitizeVerification(raw: unknown): PhoneVerificationMeta | undefined {
  if (!isRecord(raw)) return undefined;
  const validStatuses = new Set([
    'verified-official',
    'verified-market',
    'import-unapproved',
    'limited-availability',
    'ai-draft',
  ]);
  const validPriceStatuses = new Set([
    'verified-pkr',
    'market-estimate',
    'non-pta-import',
    'unverified',
  ]);
  const status =
    typeof raw.status === 'string' && validStatuses.has(raw.status)
      ? (raw.status as PhoneVerificationMeta['status'])
      : 'verified-market';
  const priceStatus =
    typeof raw.priceStatus === 'string' && validPriceStatuses.has(raw.priceStatus)
      ? (raw.priceStatus as PhoneVerificationMeta['priceStatus'])
      : 'market-estimate';
  const availabilitySummary = asBoundedString(
    raw.availabilitySummary,
    'Pakistan Market Listing',
    200
  );
  const unverifiedFields = Array.isArray(raw.unverifiedFields)
    ? raw.unverifiedFields.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(0, 12)
    : undefined;
  const sources = Array.isArray(raw.sources)
    ? raw.sources
        .filter(isRecord)
        .filter((s) => typeof s.label === 'string' && typeof s.url === 'string')
        .slice(0, 8)
        .map((s) => ({ label: String(s.label), url: String(s.url) }))
    : undefined;

  return {
    status,
    priceStatus,
    availabilitySummary,
    ...(unverifiedFields && unverifiedFields.length > 0 ? { unverifiedFields } : {}),
    ...(sources && sources.length > 0 ? { sources } : {}),
  };
}

export function sanitizeSmartphone(raw: unknown): Smartphone | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== 'string' || !raw.id.trim()) return null;
  if (typeof raw.slug !== 'string' || !raw.slug.trim()) return null;
  if (typeof raw.model !== 'string' || !raw.model.trim()) return null;

  const rawPrice = getPositivePrice(typeof raw.pricePkr === 'number' ? raw.pricePkr : undefined);
  if (!rawPrice) return null;
  const pricePkr = Math.max(1000, Math.min(5000000, rawPrice));

  if (!isRecord(raw.specs)) return null;
  const rawSpecs = raw.specs;
  if (
    !isRecord(rawSpecs.display) ||
    !isRecord(rawSpecs.performance) ||
    !isRecord(rawSpecs.memory) ||
    !isRecord(rawSpecs.camera) ||
    !isRecord(rawSpecs.battery) ||
    !isRecord(rawSpecs.connectivity) ||
    !isRecord(rawSpecs.build)
  ) {
    return null;
  }

  const id = normalizeId(raw.id);
  const slug = normalizeId(raw.slug);

  const matchedBrand =
    typeof raw.brand === 'string' ? getBrandMeta(raw.brand) : undefined;
  const brand: BrandName = VALID_BRANDS.has(raw.brand as BrandName)
    ? (raw.brand as BrandName)
    : matchedBrand?.name ?? 'Samsung';
  const brandMeta = getBrandMeta(brand);
  const brandSlug: BrandSlug =
    brandMeta?.slug ??
    (VALID_BRAND_SLUGS.has(raw.brandSlug as BrandSlug)
      ? (raw.brandSlug as BrandSlug)
      : 'samsung');

  const ptaStatus: PTAStatus = VALID_PTA_STATUS.has(raw.ptaStatus as PTAStatus)
    ? (raw.ptaStatus as PTAStatus)
    : 'PTA Approved';

  const cameraStyle: CameraIslandStyle = VALID_CAMERA_STYLES.has(
    raw.cameraStyle as CameraIslandStyle
  )
    ? (raw.cameraStyle as CameraIslandStyle)
    : 'triple-vertical';

  const variantsRaw = Array.isArray(raw.variants)
    ? raw.variants
        .slice(0, 12)
        .map(sanitizeVariant)
        .filter((v): v is StorageVariant => v !== null)
    : [];
  const variants: StorageVariant[] =
    variantsRaw.length > 0
      ? variantsRaw
      : [{ ramGb: 8, storageGb: 256, label: '8GB / 256GB', pricePkr }];

  const nonPtaRaw = getPositivePrice(
    typeof raw.nonPtaPricePkr === 'number' ? raw.nonPtaPricePkr : undefined
  );
  const nonPtaPricePkr = nonPtaRaw !== undefined ? Math.min(5000000, nonPtaRaw) : undefined;

  const wirelessRaw = getPositivePrice(
    typeof rawSpecs.battery.wirelessChargingW === 'number'
      ? rawSpecs.battery.wirelessChargingW
      : undefined
  );
  const wirelessChargingW = wirelessRaw !== undefined ? Math.min(200, wirelessRaw) : undefined;

  const antutuRaw = getPositivePrice(
    typeof rawSpecs.performance.antutuScore === 'number'
      ? rawSpecs.performance.antutuScore
      : undefined
  );
  const antutuScore = antutuRaw !== undefined ? Math.min(10000000, antutuRaw) : undefined;

  const imageUrlRaw = sanitizeImageUrl(
    typeof raw.imageUrl === 'string' ? raw.imageUrl : undefined
  );
  const imageUrl = imageUrlRaw ? imageUrlRaw.slice(0, 500) : undefined;

  const releaseDate = asBoundedString(raw.releaseDate, '2026', 60);
  const rawIso =
    typeof raw.releaseDateIso === 'string' && ISO_RELEASE_DATE_REGEX.test(raw.releaseDateIso.trim())
      ? raw.releaseDateIso.trim()
      : parseReleaseDateToIso(releaseDate);

  const condition: DeviceCondition | undefined =
    typeof raw.condition === 'string' &&
    VALID_DEVICE_CONDITIONS.has(raw.condition as DeviceCondition)
      ? (raw.condition as DeviceCondition)
      : undefined;

  const likeNewRaw = getPositivePrice(
    typeof raw.likeNewPricePkr === 'number' ? raw.likeNewPricePkr : undefined
  );
  const likeNewPricePkr =
    likeNewRaw !== undefined ? Math.max(1000, Math.min(5000000, likeNewRaw)) : undefined;

  const usedRaw = getPositivePrice(
    typeof raw.usedPricePkr === 'number' ? raw.usedPricePkr : undefined
  );
  const usedPricePkr =
    usedRaw !== undefined ? Math.max(1000, Math.min(5000000, usedRaw)) : undefined;

  const updatedAtRaw =
    typeof raw.updatedAt === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw.updatedAt.trim())
      ? raw.updatedAt.trim()
      : new Date().toISOString().slice(0, 10);

  const verification = sanitizeVerification(raw.verification);

  return {
    id,
    slug,
    brand,
    brandSlug,
    model: asBoundedString(raw.model, 'Smartphone', 120),
    releaseDate,
    ...(rawIso ? { releaseDateIso: rawIso } : {}),
    pricePkr,
    ...(nonPtaPricePkr !== undefined ? { nonPtaPricePkr } : {}),
    ptaStatus,
    ...(condition ? { condition } : {}),
    ...(likeNewPricePkr !== undefined ? { likeNewPricePkr } : {}),
    ...(usedPricePkr !== undefined ? { usedPricePkr } : {}),
    warranty: asBoundedString(raw.warranty, `1 Year Official ${brand} Warranty`, 160),
    featured: Boolean(raw.featured),
    popularityRank: asBoundedNumber(raw.popularityRank, 99, 1, 10000),
    ...(imageUrl ? { imageUrl } : {}),
    cameraStyle,
    curvedDisplay: Boolean(raw.curvedDisplay),
    colors: sanitizeColors(raw.colors),
    variants,
    specs: {
      display: {
        sizeInches: asBoundedNumber(rawSpecs.display.sizeInches, 6.7, 2, 12),
        type: asBoundedString(rawSpecs.display.type, 'AMOLED', 120),
        resolution: asBoundedString(rawSpecs.display.resolution, '1080 x 2400 px (FHD+)', 120),
        refreshRateHz: asBoundedNumber(rawSpecs.display.refreshRateHz, 120, 30, 240),
        peakBrightnessNits: asBoundedNumber(rawSpecs.display.peakBrightnessNits, 1200, 100, 10000),
        protection: asBoundedString(rawSpecs.display.protection, 'Corning Gorilla Glass', 120),
      },
      performance: {
        chipset: asBoundedString(rawSpecs.performance.chipset, 'Octa-core Processor', 160),
        cpu: asBoundedString(rawSpecs.performance.cpu, 'Octa-core', 160),
        gpu: asBoundedString(rawSpecs.performance.gpu, 'Integrated GPU', 120),
        os: asBoundedString(rawSpecs.performance.os, 'Android 14', 160),
        ...(antutuScore !== undefined ? { antutuScore } : {}),
      },
      memory: {
        ramOptionsGb: asNumberArray(
          rawSpecs.memory.ramOptionsGb,
          Array.from(new Set(variants.map((v) => v.ramGb))),
          1
        ),
        storageOptionsGb: asNumberArray(
          rawSpecs.memory.storageOptionsGb,
          Array.from(new Set(variants.map((v) => v.storageGb))),
          8
        ),
        storageType: asBoundedString(rawSpecs.memory.storageType, 'UFS 3.1', 60),
        cardSlot: asBoundedString(rawSpecs.memory.cardSlot, 'No', 80),
      },
      camera: {
        mainMp: asBoundedNumber(rawSpecs.camera.mainMp, 50, 1, 1000),
        rearSetup: asBoundedString(rawSpecs.camera.rearSetup, '50 MP Primary Camera', 240),
        rearFeatures: asBoundedString(rawSpecs.camera.rearFeatures, 'PDAF, HDR', 200),
        video: asBoundedString(rawSpecs.camera.video, '4K@30fps', 120),
        frontMp: asBoundedNumber(rawSpecs.camera.frontMp, 16, 1, 200),
        frontDetails: asBoundedString(rawSpecs.camera.frontDetails, '16 MP Selfie Camera', 160),
      },
      battery: {
        capacityMah: asBoundedNumber(rawSpecs.battery.capacityMah, 5000, 500, 25000),
        wiredChargingW: asBoundedNumber(rawSpecs.battery.wiredChargingW, 33, 1, 500),
        ...(wirelessChargingW !== undefined ? { wirelessChargingW } : {}),
        chargingNote: asBoundedString(rawSpecs.battery.chargingNote, 'Fast Charging', 160),
      },
      connectivity: {
        network: rawSpecs.connectivity.network === '4G LTE' ? '4G LTE' : '5G',
        sim: asBoundedString(rawSpecs.connectivity.sim, 'Dual Nano-SIM', 100),
        wifi: asBoundedString(rawSpecs.connectivity.wifi, 'Wi-Fi 6', 80),
        bluetooth: asBoundedString(rawSpecs.connectivity.bluetooth, '5.3', 40),
        usb: asBoundedString(rawSpecs.connectivity.usb, 'USB Type-C', 100),
        nfc: Boolean(rawSpecs.connectivity.nfc),
      },
      build: {
        dimensionsMm: asBoundedString(rawSpecs.build.dimensionsMm, '162.0 x 75.5 x 7.9', 80),
        weightG: asBoundedNumber(rawSpecs.build.weightG, 190, 50, 1000),
        materials: asBoundedString(rawSpecs.build.materials, 'Glass Front, Composite Frame', 160),
        ipRating: asBoundedString(rawSpecs.build.ipRating, 'IP54', 60),
        biometrics: asBoundedString(rawSpecs.build.biometrics, 'Fingerprint Sensor', 120),
      },
    },
    summary: asBoundedString(raw.summary, `${brand} ${raw.model.trim()} smartphone listing.`, 600),
    updatedAt: updatedAtRaw,
    ...(verification ? { verification } : {}),
  };
}

/**
 * Produces a Firestore-safe document payload matching `firestore.rules` (strictly 20 top-level
 * keys, omitting UI-only `verification` provenance and any `undefined` keys recursively).
 */
export function toFirestorePhonePayload(phone: Smartphone): Smartphone {
  const sanitized = sanitizeSmartphone(phone);
  if (!sanitized) {
    throw new Error('Invalid smartphone payload cannot be written to Firestore.');
  }
  const { verification: _omitted, ...firestoreFields } = sanitized;
  return JSON.parse(JSON.stringify(firestoreFields)) as Smartphone;
}

export interface MigrationRecordOutcome {
  id: string;
  brand: BrandName;
  status: 'created' | 'updated' | 'skipped' | 'failed';
  reason?: string;
}

export interface MigrationProgress {
  completedBatches: number;
  totalBatches: number;
  processedPhones: number;
  totalPhones: number;
}

export interface MigrationResult {
  totalSeed: number;
  created: number;
  skipped: number;
  updated: number;
  failed: number;
  errors: string[];
  details: MigrationRecordOutcome[];
}

export interface PhoneListOptions {
  forceRefresh?: boolean;
  ttlMs?: number;
}

export interface PhoneRepository {
  listPhones(options?: PhoneListOptions): Promise<Smartphone[]>;
  getPhoneBySlug(slug: string): Promise<Smartphone | undefined>;
  savePhone(phone: Smartphone, mode?: 'create' | 'update'): Promise<Smartphone>;
  deletePhone(id: string): Promise<void>;
  resetCatalog(): Promise<Smartphone[]>;
}

/**
 * Local fallback / Pakistan expanded directory repository backed by
 * `INITIAL_PHONES` + `EXPANDED_PAKISTAN_PHONES` + localStorage persistence.
 */
export class LocalPhoneRepository implements PhoneRepository {
  private readDeletedIds(): Set<string> {
    if (typeof window === 'undefined') return new Set();
    try {
      const raw = window.localStorage.getItem(DELETED_LOCAL_IDS_KEY);
      if (!raw) return new Set();
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    } catch {
      return new Set();
    }
  }

  private writeDeletedIds(ids: Set<string>): void {
    if (typeof window === 'undefined') return;
    try {
      if (ids.size === 0) {
        window.localStorage.removeItem(DELETED_LOCAL_IDS_KEY);
      } else {
        window.localStorage.setItem(DELETED_LOCAL_IDS_KEY, JSON.stringify(Array.from(ids)));
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  readStore(): Smartphone[] {
    if (typeof window === 'undefined') return DEFAULT_FULL_CATALOG;
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw === null) return DEFAULT_FULL_CATALOG;

      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return DEFAULT_FULL_CATALOG;

      // Preserve an intentionally emptied catalog (`[]`)
      if (parsed.length === 0) return [];

      const sanitized = parsed
        .map(sanitizeSmartphone)
        .filter((phone): phone is Smartphone => phone !== null);

      if (sanitized.length === 0) return DEFAULT_FULL_CATALOG;

      // Non-destructively merge any missing bundled catalog models (16 original + 49 expanded + 15 new)
      // across deployments while preserving all local edits and honoring explicit admin deletions.
      const existingIds = new Set(sanitized.map((p) => p.id));
      const existingSlugs = new Set(sanitized.map((p) => p.slug));
      const deletedIds = this.readDeletedIds();
      const additions = DEFAULT_FULL_CATALOG.filter(
        (p) => !existingIds.has(p.id) && !existingSlugs.has(p.slug) && !deletedIds.has(p.id)
      );

      if (additions.length > 0) {
        const combined = [...sanitized, ...additions];
        this.writeStore(combined);
        return combined;
      }

      return sanitized;
    } catch {
      return DEFAULT_FULL_CATALOG;
    }
  }

  private writeStore(phones: Smartphone[]): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(phones));
      window.localStorage.setItem(EXPANSION_MERGE_KEY, '1');
    } catch {
      // Ignore quota errors cleanly
    }
  }

  async listPhones(): Promise<Smartphone[]> {
    return this.readStore();
  }

  async getPhoneBySlug(slug: string): Promise<Smartphone | undefined> {
    const phones = this.readStore();
    return phones.find((p) => p.slug === slug);
  }

  async savePhone(phone: Smartphone): Promise<Smartphone> {
    const phones = this.readStore();
    const index = phones.findIndex((p) => p.id === phone.id);
    const sanitized = sanitizeSmartphone({
      ...phone,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    const toPersist = sanitized ?? {
      ...phone,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const next =
      index >= 0
        ? phones.map((p, idx) => (idx === index ? toPersist : p))
        : [toPersist, ...phones];
    const deletedIds = this.readDeletedIds();
    if (deletedIds.delete(toPersist.id)) {
      this.writeDeletedIds(deletedIds);
    }
    this.writeStore(next);
    return toPersist;
  }

  async deletePhone(id: string): Promise<void> {
    const phones = this.readStore();
    const next = phones.filter((p) => p.id !== id);
    const deletedIds = this.readDeletedIds();
    deletedIds.add(id);
    this.writeDeletedIds(deletedIds);
    this.writeStore(next);
  }

  async resetCatalog(): Promise<Smartphone[]> {
    this.writeDeletedIds(new Set());
    this.writeStore(DEFAULT_FULL_CATALOG);
    return DEFAULT_FULL_CATALOG;
  }
}

/**
 * Cloud Firestore repository backed by public read-only client queries (`phones`)
 * and server-side Firebase Admin SDK Cloud Functions / Express API for all writes.
 */
export class FirestorePhoneRepository implements PhoneRepository {
  private cachedPhones: Smartphone[] | null = null;
  private cachedAtMs = 0;
  private inFlightListPromise: Promise<Smartphone[]> | null = null;

  private requireDb() {
    if (!db) {
      throw new Error('Firebase Firestore is not configured.');
    }
    return db;
  }

  private sortPhones(items: Smartphone[]): Smartphone[] {
    return [...items].sort(
      (a, b) => a.popularityRank - b.popularityRank || a.model.localeCompare(b.model)
    );
  }

  readCachedPhones(ttlMs = PUBLIC_CATALOG_CACHE_TTL_MS): Smartphone[] | null {
    const now = Date.now();
    if (this.cachedPhones && this.cachedAtMs > 0 && now - this.cachedAtMs < ttlMs) {
      return this.cachedPhones;
    }

    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(PUBLIC_FIRESTORE_CACHE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!isRecord(parsed) || typeof parsed.cachedAtMs !== 'number' || !Array.isArray(parsed.phones)) {
        return null;
      }
      if (now - parsed.cachedAtMs >= ttlMs) {
        return null;
      }
      const sanitized = parsed.phones
        .map(sanitizeSmartphone)
        .filter((phone): phone is Smartphone => phone !== null);
      if (sanitized.length === 0) return null;
      const sorted = this.sortPhones(sanitized);
      this.cachedPhones = sorted;
      this.cachedAtMs = parsed.cachedAtMs;
      return sorted;
    } catch {
      return null;
    }
  }

  hasFreshCache(ttlMs = PUBLIC_CATALOG_CACHE_TTL_MS): boolean {
    return this.readCachedPhones(ttlMs) !== null;
  }

  updateCache(phones: Smartphone[]): void {
    const sorted = this.sortPhones(phones);
    const now = Date.now();
    this.cachedPhones = sorted;
    this.cachedAtMs = now;

    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        PUBLIC_FIRESTORE_CACHE_KEY,
        JSON.stringify({ cachedAtMs: now, phones: sorted })
      );
    } catch {
      // Avoid leaving a stale/partial entry when storage quota is exceeded;
      // in-memory TTL cache remains active for the current session.
      try {
        window.localStorage.removeItem(PUBLIC_FIRESTORE_CACHE_KEY);
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  invalidateCache(): void {
    this.cachedPhones = null;
    this.cachedAtMs = 0;
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(PUBLIC_FIRESTORE_CACHE_KEY);
    } catch {
      // Ignore cleanup errors
    }
  }

  async listPhones(options?: PhoneListOptions): Promise<Smartphone[]> {
    const forceRefresh = Boolean(options?.forceRefresh);
    const ttlMs = options?.ttlMs ?? PUBLIC_CATALOG_CACHE_TTL_MS;

    if (!forceRefresh) {
      const cached = this.readCachedPhones(ttlMs);
      if (cached) return cached;
      if (this.inFlightListPromise) return this.inFlightListPromise;
    }

    const firestore = this.requireDb();
    let request: Promise<Smartphone[]> | undefined;
    request = (async () => {
      try {
        const snapshot = await getDocs(collection(firestore, PHONES_COLLECTION));
        const items = snapshot.docs
          .map((docSnap) => sanitizeSmartphone({ ...docSnap.data(), id: docSnap.id }))
          .filter((phone): phone is Smartphone => phone !== null);
        const sorted = this.sortPhones(items);
        if (sorted.length > 0) {
          this.updateCache(sorted);
        }
        return sorted;
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, PHONES_COLLECTION);
      } finally {
        if (this.inFlightListPromise === request) {
          this.inFlightListPromise = null;
        }
      }
    })();

    this.inFlightListPromise = request;
    return request;
  }

  subscribeToPhones(
    onData: (phones: Smartphone[]) => void,
    onError: (error: unknown) => void
  ): Unsubscribe {
    const firestore = this.requireDb();
    return onSnapshot(
      collection(firestore, PHONES_COLLECTION),
      (snapshot) => {
        const items = this.sortPhones(
          snapshot.docs
            .map((docSnap) => sanitizeSmartphone({ ...docSnap.data(), id: docSnap.id }))
            .filter((phone): phone is Smartphone => phone !== null)
        );
        if (items.length > 0) {
          this.updateCache(items);
        }
        onData(items);
      },
      (error) => {
        onError(error);
      }
    );
  }

  async getPhoneBySlug(slug: string): Promise<Smartphone | undefined> {
    const firestore = this.requireDb();
    const normalizedSlug = normalizeId(slug);
    const docPath = `${PHONES_COLLECTION}/${normalizedSlug}`;
    try {
      const directSnap = await getDoc(doc(firestore, PHONES_COLLECTION, normalizedSlug));
      if (directSnap.exists()) {
        return sanitizeSmartphone({ ...directSnap.data(), id: directSnap.id }) ?? undefined;
      }

      const q = query(
        collection(firestore, PHONES_COLLECTION),
        where('slug', '==', normalizedSlug),
        limit(1)
      );
      const querySnap = await getDocs(q);
      if (querySnap.empty) return undefined;
      const matchedDoc = querySnap.docs[0];
      return sanitizeSmartphone({ ...matchedDoc.data(), id: matchedDoc.id }) ?? undefined;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, docPath);
    }
  }

  async createPhone(phone: Smartphone): Promise<Smartphone> {
    const payload = toFirestorePhonePayload({
      ...phone,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    const created = await createSmartphoneViaAdminApi(payload);
    this.invalidateCache();
    return sanitizeSmartphone(created) ?? payload;
  }

  async updatePhone(phone: Smartphone): Promise<Smartphone> {
    const payload = toFirestorePhonePayload({
      ...phone,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    const updated = await updateSmartphoneViaAdminApi(payload);
    this.invalidateCache();
    return sanitizeSmartphone(updated) ?? payload;
  }

  async savePhone(phone: Smartphone, mode?: 'create' | 'update'): Promise<Smartphone> {
    if (mode === 'create') {
      return this.createPhone(phone);
    }
    if (mode === 'update') {
      return this.updatePhone(phone);
    }

    const firestore = this.requireDb();
    const payload = toFirestorePhonePayload({
      ...phone,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    const snap = await getDoc(doc(firestore, PHONES_COLLECTION, payload.id));
    return snap.exists() ? this.updatePhone(payload) : this.createPhone(payload);
  }

  async deletePhone(id: string): Promise<void> {
    const normalized = normalizeId(id);
    await deleteSmartphoneViaAdminApi(normalized);
    this.invalidateCache();
  }

  /**
   * Resumable chunked migration through trusted Firebase Admin SDK server API.
   * Migrates all bundled catalog models (`DEFAULT_FULL_CATALOG`) safely:
   * - Sends chunks of 20 models per request (re-running resumes & skips created docs)
   * - Preserves existing document IDs, slugs, variants, prices, specs, and images
   * - Never overwrites newer or more complete remote records
   * - Never deletes localStorage backup
   */
  async migrateCatalogPhones(options?: {
    overwriteExisting?: boolean;
    onProgress?: (progress: MigrationProgress) => void;
  }): Promise<MigrationResult> {
    this.requireDb();
    const overwriteExisting = Boolean(options?.overwriteExisting);
    const payloads = DEFAULT_FULL_CATALOG.map((phone) => toFirestorePhonePayload(phone));
    const CHUNK_SIZE = 20;
    const totalBatches = Math.max(1, Math.ceil(payloads.length / CHUNK_SIZE));

    const aggregate: MigrationResult = {
      totalSeed: payloads.length,
      created: 0,
      skipped: 0,
      updated: 0,
      failed: 0,
      errors: [],
      details: [],
    };

    let completedBatches = 0;
    let processedPhones = 0;

    for (let start = 0; start < payloads.length; start += CHUNK_SIZE) {
      const chunk = payloads.slice(start, start + CHUNK_SIZE);
      try {
        const batchRes = await migrateSmartphonesBatchViaAdminApi(chunk, overwriteExisting);
        aggregate.created += batchRes.created;
        aggregate.updated += batchRes.updated;
        aggregate.skipped += batchRes.skipped;
        aggregate.failed += batchRes.failed;
        aggregate.errors.push(...batchRes.errors);
        aggregate.details.push(...batchRes.details);

        completedBatches += 1;
        processedPhones += chunk.length;
        options?.onProgress?.({
          completedBatches,
          totalBatches,
          processedPhones,
          totalPhones: payloads.length,
        });
      } catch (error) {
        if (completedBatches === 0) {
          throw error;
        }
        const reason = error instanceof Error ? error.message : String(error);
        const remaining = payloads.slice(start);
        aggregate.failed += remaining.length;
        aggregate.errors.push(
          `Batch ${completedBatches + 1}/${totalBatches} failed (${reason}). Completed chunks were saved; click Migrate again to resume.`
        );
        for (const item of remaining) {
          aggregate.details.push({
            id: item.id,
            brand: item.brand,
            status: 'failed',
            reason,
          });
        }
        break;
      }
    }

    return aggregate;
  }

  async migrateSeedPhones(options?: {
    overwriteExisting?: boolean;
    onProgress?: (progress: MigrationProgress) => void;
  }): Promise<MigrationResult> {
    return this.migrateCatalogPhones(options);
  }

  async resetCatalog(): Promise<Smartphone[]> {
    await this.migrateCatalogPhones({ overwriteExisting: true });
    this.invalidateCache();
    return this.listPhones({ forceRefresh: true });
  }
}

export const localPhoneRepository = new LocalPhoneRepository();
export const firestorePhoneRepository =
  isFirebaseConfigured && db ? new FirestorePhoneRepository() : null;

export const phoneRepository: PhoneRepository =
  firestorePhoneRepository ?? localPhoneRepository;

export const FIRESTORE_SCHEMA_BLUEPRINT = {
  collections: {
    phones: {
      documentId: 'string (stable slug/id, e.g. samsung-galaxy-s24-ultra)',
      fields: [
        'id',
        'slug',
        'brand',
        'brandSlug',
        'model',
        'releaseDate',
        'releaseDateIso',
        'pricePkr',
        'nonPtaPricePkr',
        'ptaStatus',
        'condition',
        'likeNewPricePkr',
        'usedPricePkr',
        'warranty',
        'featured',
        'popularityRank',
        'imageUrl',
        'cameraStyle',
        'curvedDisplay',
        'colors[]',
        'variants[]',
        'specs{}',
        'summary',
        'updatedAt',
      ],
      securityModel:
        'Public read-only (list/get); all browser writes denied. Creates, updates, deletes, and bulk migration execute strictly server-side via Firebase Admin SDK restricted to Authorized Admin UID.',
    },
  },
};
