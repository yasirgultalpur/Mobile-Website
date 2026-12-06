import type { App } from 'firebase-admin/app';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import type { Firestore } from 'firebase-admin/firestore';
import { getFirestore } from 'firebase-admin/firestore';
import { verifyFirebaseAdminRequest } from './discoveryHandler.ts';

const PHONES_COLLECTION = 'phones';

export const BRAND_SLUG_BY_NAME: Record<string, string> = {
  Samsung: 'samsung',
  Apple: 'apple',
  Xiaomi: 'xiaomi',
  Redmi: 'redmi',
  POCO: 'poco',
  Vivo: 'vivo',
  Oppo: 'oppo',
  Infinix: 'infinix',
  Tecno: 'tecno',
  Realme: 'realme',
  HONOR: 'honor',
  itel: 'itel',
  Sparx: 'sparx',
  'VGO TEL': 'vgotel',
  Dcode: 'dcode',
  'ZTE / Nubia': 'zte-nubia',
  'Nokia / HMD': 'nokia-hmd',
  Motorola: 'motorola',
  Nothing: 'nothing',
  OnePlus: 'oneplus',
  'Google Pixel': 'google-pixel',
  Huawei: 'huawei',
};

const VALID_PTA_STATUS = new Set([
  'PTA Approved',
  'Non-PTA (Factory Unlocked)',
  'Official PTA',
]);

const VALID_CONDITIONS = new Set([
  'official-new',
  'imported-like-new',
  'used',
]);

const VALID_CAMERA_STYLES = new Set([
  'quad-vertical',
  'pro-triangle',
  'square-matrix',
  'pill-aura',
  'halo-circle',
  'triple-vertical',
  'dual-ring',
]);

const ALLOWED_TOP_LEVEL_KEYS = new Set([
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
  'colors',
  'variants',
  'specs',
  'summary',
  'updatedAt',
  'verification', // UI-only provenance stripped before Firestore write
]);

const DISPLAY_KEYS = new Set([
  'sizeInches',
  'type',
  'resolution',
  'refreshRateHz',
  'peakBrightnessNits',
  'protection',
]);
const PERFORMANCE_KEYS = new Set(['chipset', 'cpu', 'gpu', 'os', 'antutuScore']);
const MEMORY_KEYS = new Set(['ramOptionsGb', 'storageOptionsGb', 'storageType', 'cardSlot']);
const CAMERA_KEYS = new Set([
  'mainMp',
  'rearSetup',
  'rearFeatures',
  'video',
  'frontMp',
  'frontDetails',
]);
const BATTERY_KEYS = new Set([
  'capacityMah',
  'wiredChargingW',
  'wirelessChargingW',
  'chargingNote',
]);
const CONNECTIVITY_KEYS = new Set(['network', 'sim', 'wifi', 'bluetooth', 'usb', 'nfc']);
const BUILD_KEYS = new Set(['dimensionsMm', 'weightG', 'materials', 'ipRating', 'biometrics']);

const ID_REGEX = /^[a-z0-9][a-z0-9-]*$/;
const HEX_REGEX = /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const ISO_RELEASE_DATE_REGEX = /^[0-9]{4}-(0[1-9]|1[0-2])(-[0-9]{2})?$/;
const UPDATED_AT_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const LOCAL_ASSET_REGEX = /^\/src\/assets\/images\/[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg)$/;

export interface ServerSmartphoneRecord {
  id: string;
  slug: string;
  brand: string;
  brandSlug: string;
  model: string;
  releaseDate: string;
  releaseDateIso?: string;
  pricePkr: number;
  nonPtaPricePkr?: number;
  ptaStatus: string;
  condition?: string;
  likeNewPricePkr?: number;
  usedPricePkr?: number;
  warranty: string;
  featured: boolean;
  popularityRank: number;
  imageUrl?: string;
  cameraStyle: string;
  curvedDisplay: boolean;
  colors: { name: string; hex: string }[];
  variants: {
    ramGb: number;
    storageGb: number;
    label: string;
    pricePkr: number;
    nonPtaPricePkr?: number;
  }[];
  specs: {
    display: {
      sizeInches: number;
      type: string;
      resolution: string;
      refreshRateHz: number;
      peakBrightnessNits: number;
      protection: string;
    };
    performance: {
      chipset: string;
      cpu: string;
      gpu: string;
      os: string;
      antutuScore?: number;
    };
    memory: {
      ramOptionsGb: number[];
      storageOptionsGb: number[];
      storageType: string;
      cardSlot: string;
    };
    camera: {
      mainMp: number;
      rearSetup: string;
      rearFeatures: string;
      video: string;
      frontMp: number;
      frontDetails: string;
    };
    battery: {
      capacityMah: number;
      wiredChargingW: number;
      wirelessChargingW?: number;
      chargingNote: string;
    };
    connectivity: {
      network: '5G' | '4G LTE';
      sim: string;
      wifi: string;
      bluetooth: string;
      usb: string;
      nfc: boolean;
    };
    build: {
      dimensionsMm: string;
      weightG: number;
      materials: string;
      ipRating: string;
      biometrics: string;
    };
  };
  summary: string;
  updatedAt: string;
}

export interface AdminApiHttpResult {
  status: number;
  body: Record<string, unknown>;
}

function getServerProjectId(): string | null {
  const raw =
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.VITE_FIREBASE_PROJECT_ID?.trim() ||
    process.env.GCLOUD_PROJECT?.trim();
  if (!raw || raw === 'YOUR_PROJECT_ID') {
    return null;
  }
  return raw;
}

function getServerAdminApp(): App {
  if (getApps().length > 0) {
    return getApp();
  }
  const projectId = getServerProjectId();
  return projectId ? initializeApp({ projectId }) : initializeApp();
}

function getServerAdminDb(): Firestore {
  return getFirestore(getServerAdminApp());
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidId(raw: unknown): raw is string {
  return typeof raw === 'string' && raw.length >= 1 && raw.length <= 128 && ID_REGEX.test(raw);
}

function isValidImageUrl(raw: string): boolean {
  if (raw.length === 0 || raw.length > 500) return false;
  if (raw.includes('..') || raw.includes('\\')) return false;
  if (LOCAL_ASSET_REGEX.test(raw)) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function checkAllowedKeys(
  obj: Record<string, unknown>,
  allowed: Set<string>,
  prefix: string,
  errors: string[]
): void {
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) {
      errors.push(`Unexpected field "${prefix}${key}".`);
    }
  }
}

function requireString(
  val: unknown,
  field: string,
  maxLen: number,
  errors: string[]
): string | null {
  if (typeof val !== 'string') {
    errors.push(`${field} must be a string.`);
    return null;
  }
  const trimmed = val.trim();
  if (!trimmed) {
    errors.push(`${field} cannot be empty.`);
    return null;
  }
  if (trimmed.length > maxLen) {
    errors.push(`${field} exceeds ${maxLen} characters.`);
    return null;
  }
  return trimmed;
}

function requireNumberInRange(
  val: unknown,
  field: string,
  min: number,
  max: number,
  errors: string[]
): number | null {
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    errors.push(`${field} must be a finite number.`);
    return null;
  }
  if (val < min || val > max) {
    errors.push(`${field} must be between ${min} and ${max}.`);
    return null;
  }
  return val;
}

function requireNumList(
  val: unknown,
  field: string,
  minVal: number,
  maxVal: number,
  errors: string[]
): number[] | null {
  if (!Array.isArray(val) || val.length < 1 || val.length > 8) {
    errors.push(`${field} must contain 1 to 8 numeric items.`);
    return null;
  }
  const out: number[] = [];
  for (let i = 0; i < val.length; i += 1) {
    const item = val[i];
    if (typeof item !== 'number' || !Number.isFinite(item) || item < minVal || item > maxVal) {
      errors.push(`${field}[${i}] must be a number between ${minVal} and ${maxVal}.`);
      return null;
    }
    out.push(item);
  }
  return out;
}

export function validateSmartphonePayload(
  raw: unknown
): { ok: true; data: ServerSmartphoneRecord } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  if (!isPlainObject(raw)) {
    return { ok: false, errors: ['Smartphone payload must be a JSON object.'] };
  }

  checkAllowedKeys(raw, ALLOWED_TOP_LEVEL_KEYS, '', errors);

  const id = isValidId(raw.id) ? raw.id : null;
  if (!id) {
    errors.push('id must match ^[a-z0-9][a-z0-9-]*$ and be <= 128 characters.');
  }

  const slug = isValidId(raw.slug) ? raw.slug : null;
  if (!slug) {
    errors.push('slug must match ^[a-z0-9][a-z0-9-]*$ and be <= 128 characters.');
  }

  const brand = typeof raw.brand === 'string' ? raw.brand.trim() : '';
  const canonicalBrandSlug = BRAND_SLUG_BY_NAME[brand];
  if (!canonicalBrandSlug) {
    errors.push(`Unsupported brand "${String(raw.brand ?? '')}".`);
  } else if (typeof raw.brandSlug !== 'string' || raw.brandSlug.trim() !== canonicalBrandSlug) {
    errors.push(`brandSlug must match "${canonicalBrandSlug}" for brand "${brand}".`);
  }

  const model = requireString(raw.model, 'model', 120, errors);
  const releaseDate = requireString(raw.releaseDate, 'releaseDate', 60, errors);

  let releaseDateIso: string | undefined;
  if (raw.releaseDateIso !== undefined) {
    if (
      typeof raw.releaseDateIso !== 'string' ||
      !ISO_RELEASE_DATE_REGEX.test(raw.releaseDateIso.trim())
    ) {
      errors.push('releaseDateIso must match YYYY-MM or YYYY-MM-DD.');
    } else {
      releaseDateIso = raw.releaseDateIso.trim();
    }
  }

  const pricePkr = requireNumberInRange(raw.pricePkr, 'pricePkr', 1000, 5000000, errors);

  let nonPtaPricePkr: number | undefined;
  if (raw.nonPtaPricePkr !== undefined) {
    const val = requireNumberInRange(raw.nonPtaPricePkr, 'nonPtaPricePkr', 1, 5000000, errors);
    if (val !== null) nonPtaPricePkr = val;
  }

  const ptaStatus = typeof raw.ptaStatus === 'string' ? raw.ptaStatus : '';
  if (!VALID_PTA_STATUS.has(ptaStatus)) {
    errors.push('ptaStatus must be Official PTA, PTA Approved, or Non-PTA (Factory Unlocked).');
  }

  let condition: string | undefined;
  if (raw.condition !== undefined) {
    if (typeof raw.condition !== 'string' || !VALID_CONDITIONS.has(raw.condition)) {
      errors.push('condition must be official-new, imported-like-new, or used.');
    } else {
      condition = raw.condition;
    }
  }

  let likeNewPricePkr: number | undefined;
  if (raw.likeNewPricePkr !== undefined) {
    const val = requireNumberInRange(
      raw.likeNewPricePkr,
      'likeNewPricePkr',
      1000,
      5000000,
      errors
    );
    if (val !== null) likeNewPricePkr = val;
  }

  let usedPricePkr: number | undefined;
  if (raw.usedPricePkr !== undefined) {
    const val = requireNumberInRange(raw.usedPricePkr, 'usedPricePkr', 1000, 5000000, errors);
    if (val !== null) usedPricePkr = val;
  }

  const warranty = requireString(raw.warranty, 'warranty', 160, errors);

  let featured = false;
  if (raw.featured !== undefined) {
    if (typeof raw.featured !== 'boolean') {
      errors.push('featured must be a boolean.');
    } else {
      featured = raw.featured;
    }
  }

  const popularityRank = requireNumberInRange(raw.popularityRank, 'popularityRank', 1, 10000, errors);

  let imageUrl: string | undefined;
  if (raw.imageUrl !== undefined) {
    if (typeof raw.imageUrl !== 'string' || !isValidImageUrl(raw.imageUrl.trim())) {
      errors.push('imageUrl must be a valid https:// URL or /src/assets/images/ asset path.');
    } else {
      imageUrl = raw.imageUrl.trim();
    }
  }

  const cameraStyle = typeof raw.cameraStyle === 'string' ? raw.cameraStyle : '';
  if (!VALID_CAMERA_STYLES.has(cameraStyle)) {
    errors.push('cameraStyle is not a recognized value.');
  }

  let curvedDisplay = false;
  if (raw.curvedDisplay !== undefined) {
    if (typeof raw.curvedDisplay !== 'boolean') {
      errors.push('curvedDisplay must be a boolean.');
    } else {
      curvedDisplay = raw.curvedDisplay;
    }
  }

  const colors: { name: string; hex: string }[] = [];
  if (!Array.isArray(raw.colors) || raw.colors.length < 1 || raw.colors.length > 12) {
    errors.push('colors must be an array with 1 to 12 finishes.');
  } else {
    raw.colors.forEach((c, idx) => {
      if (!isPlainObject(c)) {
        errors.push(`colors[${idx}] must be an object.`);
        return;
      }
      checkAllowedKeys(c, new Set(['name', 'hex']), `colors[${idx}].`, errors);
      const name = requireString(c.name, `colors[${idx}].name`, 80, errors);
      const hex = typeof c.hex === 'string' ? c.hex.trim() : '';
      if (!HEX_REGEX.test(hex)) {
        errors.push(`colors[${idx}].hex must be a valid CSS hex color.`);
      }
      if (name && HEX_REGEX.test(hex)) {
        colors.push({ name, hex });
      }
    });
  }

  const variants: ServerSmartphoneRecord['variants'] = [];
  if (!Array.isArray(raw.variants) || raw.variants.length < 1 || raw.variants.length > 12) {
    errors.push('variants must be an array with 1 to 12 configurations.');
  } else {
    raw.variants.forEach((v, idx) => {
      if (!isPlainObject(v)) {
        errors.push(`variants[${idx}] must be an object.`);
        return;
      }
      checkAllowedKeys(
        v,
        new Set(['ramGb', 'storageGb', 'label', 'pricePkr', 'nonPtaPricePkr']),
        `variants[${idx}].`,
        errors
      );
      const ramGb = requireNumberInRange(v.ramGb, `variants[${idx}].ramGb`, 1, 128, errors);
      const storageGb = requireNumberInRange(
        v.storageGb,
        `variants[${idx}].storageGb`,
        8,
        4096,
        errors
      );
      const label = requireString(v.label, `variants[${idx}].label`, 60, errors);
      const vPrice = requireNumberInRange(
        v.pricePkr,
        `variants[${idx}].pricePkr`,
        1000,
        5000000,
        errors
      );
      let vNonPta: number | undefined;
      if (v.nonPtaPricePkr !== undefined) {
        const parsed = requireNumberInRange(
          v.nonPtaPricePkr,
          `variants[${idx}].nonPtaPricePkr`,
          1,
          5000000,
          errors
        );
        if (parsed !== null) vNonPta = parsed;
      }
      if (ramGb !== null && storageGb !== null && label && vPrice !== null) {
        variants.push({
          ramGb,
          storageGb,
          label,
          pricePkr: vPrice,
          ...(vNonPta !== undefined ? { nonPtaPricePkr: vNonPta } : {}),
        });
      }
    });
  }

  let cleanSpecs: ServerSmartphoneRecord['specs'] | null = null;
  if (!isPlainObject(raw.specs)) {
    errors.push('specs must be an object.');
  } else {
    checkAllowedKeys(
      raw.specs,
      new Set(['display', 'performance', 'memory', 'camera', 'battery', 'connectivity', 'build']),
      'specs.',
      errors
    );

    const dRaw = raw.specs.display;
    const pRaw = raw.specs.performance;
    const mRaw = raw.specs.memory;
    const cRaw = raw.specs.camera;
    const bRaw = raw.specs.battery;
    const connRaw = raw.specs.connectivity;
    const bdRaw = raw.specs.build;

    if (
      !isPlainObject(dRaw) ||
      !isPlainObject(pRaw) ||
      !isPlainObject(mRaw) ||
      !isPlainObject(cRaw) ||
      !isPlainObject(bRaw) ||
      !isPlainObject(connRaw) ||
      !isPlainObject(bdRaw)
    ) {
      errors.push('specs must include all 7 section objects (display, performance, memory, camera, battery, connectivity, build).');
    } else {
      checkAllowedKeys(dRaw, DISPLAY_KEYS, 'specs.display.', errors);
      checkAllowedKeys(pRaw, PERFORMANCE_KEYS, 'specs.performance.', errors);
      checkAllowedKeys(mRaw, MEMORY_KEYS, 'specs.memory.', errors);
      checkAllowedKeys(cRaw, CAMERA_KEYS, 'specs.camera.', errors);
      checkAllowedKeys(bRaw, BATTERY_KEYS, 'specs.battery.', errors);
      checkAllowedKeys(connRaw, CONNECTIVITY_KEYS, 'specs.connectivity.', errors);
      checkAllowedKeys(bdRaw, BUILD_KEYS, 'specs.build.', errors);

      const sizeInches = requireNumberInRange(dRaw.sizeInches, 'specs.display.sizeInches', 2, 12, errors);
      const displayType = requireString(dRaw.type, 'specs.display.type', 120, errors);
      const resolution = requireString(dRaw.resolution, 'specs.display.resolution', 120, errors);
      const refreshRateHz = requireNumberInRange(
        dRaw.refreshRateHz,
        'specs.display.refreshRateHz',
        30,
        240,
        errors
      );
      const peakBrightnessNits = requireNumberInRange(
        dRaw.peakBrightnessNits,
        'specs.display.peakBrightnessNits',
        100,
        10000,
        errors
      );
      const protection = requireString(dRaw.protection, 'specs.display.protection', 120, errors);

      const chipset = requireString(pRaw.chipset, 'specs.performance.chipset', 160, errors);
      const cpu = requireString(pRaw.cpu, 'specs.performance.cpu', 160, errors);
      const gpu = requireString(pRaw.gpu, 'specs.performance.gpu', 120, errors);
      const os = requireString(pRaw.os, 'specs.performance.os', 160, errors);
      let antutuScore: number | undefined;
      if (pRaw.antutuScore !== undefined) {
        const val = requireNumberInRange(
          pRaw.antutuScore,
          'specs.performance.antutuScore',
          1,
          10000000,
          errors
        );
        if (val !== null) antutuScore = val;
      }

      const ramOptionsGb = requireNumList(mRaw.ramOptionsGb, 'specs.memory.ramOptionsGb', 1, 128, errors);
      const storageOptionsGb = requireNumList(
        mRaw.storageOptionsGb,
        'specs.memory.storageOptionsGb',
        8,
        4096,
        errors
      );
      const storageType = requireString(mRaw.storageType, 'specs.memory.storageType', 60, errors);
      const cardSlot = requireString(mRaw.cardSlot, 'specs.memory.cardSlot', 80, errors);

      const mainMp = requireNumberInRange(cRaw.mainMp, 'specs.camera.mainMp', 1, 1000, errors);
      const rearSetup = requireString(cRaw.rearSetup, 'specs.camera.rearSetup', 240, errors);
      const rearFeatures = requireString(cRaw.rearFeatures, 'specs.camera.rearFeatures', 200, errors);
      const video = requireString(cRaw.video, 'specs.camera.video', 120, errors);
      const frontMp = requireNumberInRange(cRaw.frontMp, 'specs.camera.frontMp', 1, 200, errors);
      const frontDetails = requireString(cRaw.frontDetails, 'specs.camera.frontDetails', 160, errors);

      const capacityMah = requireNumberInRange(
        bRaw.capacityMah,
        'specs.battery.capacityMah',
        500,
        25000,
        errors
      );
      const wiredChargingW = requireNumberInRange(
        bRaw.wiredChargingW,
        'specs.battery.wiredChargingW',
        1,
        500,
        errors
      );
      let wirelessChargingW: number | undefined;
      if (bRaw.wirelessChargingW !== undefined) {
        const val = requireNumberInRange(
          bRaw.wirelessChargingW,
          'specs.battery.wirelessChargingW',
          1,
          200,
          errors
        );
        if (val !== null) wirelessChargingW = val;
      }
      const chargingNote = requireString(bRaw.chargingNote, 'specs.battery.chargingNote', 160, errors);

      const network = connRaw.network === '5G' || connRaw.network === '4G LTE' ? connRaw.network : null;
      if (!network) {
        errors.push('specs.connectivity.network must be "5G" or "4G LTE".');
      }
      const sim = requireString(connRaw.sim, 'specs.connectivity.sim', 100, errors);
      const wifi = requireString(connRaw.wifi, 'specs.connectivity.wifi', 80, errors);
      const bluetooth = requireString(connRaw.bluetooth, 'specs.connectivity.bluetooth', 40, errors);
      const usb = requireString(connRaw.usb, 'specs.connectivity.usb', 100, errors);
      if (typeof connRaw.nfc !== 'boolean') {
        errors.push('specs.connectivity.nfc must be a boolean.');
      }

      const dimensionsMm = requireString(bdRaw.dimensionsMm, 'specs.build.dimensionsMm', 80, errors);
      const weightG = requireNumberInRange(bdRaw.weightG, 'specs.build.weightG', 50, 1000, errors);
      const materials = requireString(bdRaw.materials, 'specs.build.materials', 160, errors);
      const ipRating = requireString(bdRaw.ipRating, 'specs.build.ipRating', 60, errors);
      const biometrics = requireString(bdRaw.biometrics, 'specs.build.biometrics', 120, errors);

      if (
        sizeInches !== null &&
        displayType &&
        resolution &&
        refreshRateHz !== null &&
        peakBrightnessNits !== null &&
        protection &&
        chipset &&
        cpu &&
        gpu &&
        os &&
        ramOptionsGb &&
        storageOptionsGb &&
        storageType &&
        cardSlot &&
        mainMp !== null &&
        rearSetup &&
        rearFeatures &&
        video &&
        frontMp !== null &&
        frontDetails &&
        capacityMah !== null &&
        wiredChargingW !== null &&
        chargingNote &&
        network &&
        sim &&
        wifi &&
        bluetooth &&
        usb &&
        typeof connRaw.nfc === 'boolean' &&
        dimensionsMm &&
        weightG !== null &&
        materials &&
        ipRating &&
        biometrics
      ) {
        cleanSpecs = {
          display: {
            sizeInches,
            type: displayType,
            resolution,
            refreshRateHz,
            peakBrightnessNits,
            protection,
          },
          performance: {
            chipset,
            cpu,
            gpu,
            os,
            ...(antutuScore !== undefined ? { antutuScore } : {}),
          },
          memory: {
            ramOptionsGb,
            storageOptionsGb,
            storageType,
            cardSlot,
          },
          camera: {
            mainMp,
            rearSetup,
            rearFeatures,
            video,
            frontMp,
            frontDetails,
          },
          battery: {
            capacityMah,
            wiredChargingW,
            ...(wirelessChargingW !== undefined ? { wirelessChargingW } : {}),
            chargingNote,
          },
          connectivity: {
            network,
            sim,
            wifi,
            bluetooth,
            usb,
            nfc: connRaw.nfc,
          },
          build: {
            dimensionsMm,
            weightG,
            materials,
            ipRating,
            biometrics,
          },
        };
      }
    }
  }

  const summary = requireString(raw.summary, 'summary', 600, errors);

  const updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt.trim() : '';
  if (!UPDATED_AT_REGEX.test(updatedAt)) {
    errors.push('updatedAt must match YYYY-MM-DD.');
  }

  if (
    errors.length > 0 ||
    !id ||
    !slug ||
    !canonicalBrandSlug ||
    !model ||
    !releaseDate ||
    pricePkr === null ||
    warranty === null ||
    popularityRank === null ||
    !cleanSpecs ||
    !summary
  ) {
    return { ok: false, errors: errors.slice(0, 12) };
  }

  return {
    ok: true,
    data: {
      id,
      slug,
      brand,
      brandSlug: canonicalBrandSlug,
      model,
      releaseDate,
      ...(releaseDateIso ? { releaseDateIso } : {}),
      pricePkr,
      ...(nonPtaPricePkr !== undefined ? { nonPtaPricePkr } : {}),
      ptaStatus,
      ...(condition ? { condition } : {}),
      ...(likeNewPricePkr !== undefined ? { likeNewPricePkr } : {}),
      ...(usedPricePkr !== undefined ? { usedPricePkr } : {}),
      warranty,
      featured,
      popularityRank,
      ...(imageUrl ? { imageUrl } : {}),
      cameraStyle,
      curvedDisplay,
      colors,
      variants,
      specs: cleanSpecs,
      summary,
      updatedAt,
    },
  };
}

function computeRecordCompleteness(raw: Record<string, unknown>): number {
  let score = 0;
  if (typeof raw.imageUrl === 'string' && raw.imageUrl.trim()) score += 3;
  if (typeof raw.nonPtaPricePkr === 'number' && raw.nonPtaPricePkr > 0) score += 2;
  if (typeof raw.releaseDateIso === 'string' && raw.releaseDateIso.trim()) score += 1;
  if (typeof raw.condition === 'string' && raw.condition.trim()) score += 1;
  if (typeof raw.likeNewPricePkr === 'number' && raw.likeNewPricePkr > 0) score += 1;
  if (typeof raw.usedPricePkr === 'number' && raw.usedPricePkr > 0) score += 1;
  if (typeof raw.featured === 'boolean') score += 1;
  const specs = isPlainObject(raw.specs) ? raw.specs : null;
  const perf = specs && isPlainObject(specs.performance) ? specs.performance : null;
  const bat = specs && isPlainObject(specs.battery) ? specs.battery : null;
  if (perf && typeof perf.antutuScore === 'number' && perf.antutuScore > 0) score += 1;
  if (bat && typeof bat.wirelessChargingW === 'number' && bat.wirelessChargingW > 0) score += 1;
  const colorsLen = Array.isArray(raw.colors) ? raw.colors.length : 0;
  const variantsLen = Array.isArray(raw.variants) ? raw.variants.length : 0;
  score += Math.min(colorsLen, 6) * 0.25;
  score += Math.min(variantsLen, 6) * 0.25;
  return score;
}

function extractPhoneBody(body: unknown): unknown {
  if (isPlainObject(body) && 'phone' in body) {
    return body.phone;
  }
  return body;
}

function mapAdminSdkError(error: unknown, fallbackError: string): AdminApiHttpResult {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  const msg = error instanceof Error ? error.message : String(error);
  const lower = `${code} ${msg}`.toLowerCase();

  if (code === '7' || lower.includes('permission-denied') || lower.includes('permission_denied') || lower.includes('missing or insufficient permissions')) {
    return {
      status: 403,
      body: {
        error:
          'Server Admin SDK lacks Firestore IAM permission (roles/datastore.user) in this preview runtime. Deploy Firebase Cloud Functions to specora-aed7b and set VITE_FIREBASE_FUNCTIONS_BASE_URL for production Admin writes.',
        code: 'ADMIN_SDK_IAM_REQUIRED',
      },
    };
  }

  if (lower.includes('could not load the default credentials') || lower.includes('default credentials')) {
    return {
      status: 503,
      body: {
        error:
          'Firebase Admin SDK credentials are not available on this host. Configure VITE_FIREBASE_FUNCTIONS_BASE_URL to target deployed Firebase Cloud Functions on specora-aed7b.',
        code: 'MISSING_ADMIN_CREDENTIALS',
      },
    };
  }

  return {
    status: 500,
    body: {
      error: fallbackError,
      code: 'FIRESTORE_WRITE_ERROR',
    },
  };
}

export async function handleCreateSmartphone(params: {
  authorizationHeader?: string | null;
  body: unknown;
}): Promise<AdminApiHttpResult> {
  const auth = await verifyFirebaseAdminRequest(params.authorizationHeader);
  if (auth.ok === false) {
    return { status: auth.status, body: { error: auth.error, code: auth.code } };
  }

  const validation = validateSmartphonePayload(extractPhoneBody(params.body));
  if (validation.ok === false) {
    return {
      status: 400,
      body: {
        error: `Smartphone payload failed server validation: ${validation.errors.join(' ')}`,
        code: 'INVALID_PAYLOAD',
        details: validation.errors,
      },
    };
  }

  const phone = validation.data;
  try {
    const db = getServerAdminDb();
    await db.collection(PHONES_COLLECTION).doc(phone.id).create(phone);
    return { status: 201, body: { phone } };
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';
    if (code === '6' || code.toLowerCase().includes('already-exists')) {
      return {
        status: 409,
        body: {
          error: `Smartphone "${phone.id}" already exists. Use update instead.`,
          code: 'ALREADY_EXISTS',
        },
      };
    }
    console.error('handleCreateSmartphone failed:', error);
    return mapAdminSdkError(error, 'Server failed to create smartphone in Firestore.');
  }
}

export async function handleUpdateSmartphone(params: {
  authorizationHeader?: string | null;
  body: unknown;
}): Promise<AdminApiHttpResult> {
  const auth = await verifyFirebaseAdminRequest(params.authorizationHeader);
  if (auth.ok === false) {
    return { status: auth.status, body: { error: auth.error, code: auth.code } };
  }

  const validation = validateSmartphonePayload(extractPhoneBody(params.body));
  if (validation.ok === false) {
    return {
      status: 400,
      body: {
        error: `Smartphone payload failed server validation: ${validation.errors.join(' ')}`,
        code: 'INVALID_PAYLOAD',
        details: validation.errors,
      },
    };
  }

  const phone = validation.data;
  try {
    const db = getServerAdminDb();
    const docRef = db.collection(PHONES_COLLECTION).doc(phone.id);

    const outcome = await db.runTransaction(async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists) {
        return {
          status: 404 as const,
          code: 'NOT_FOUND',
          error: `Smartphone "${phone.id}" does not exist.`,
        };
      }
      const existing = snap.data() as Record<string, unknown> | undefined;
      if (
        existing &&
        ((typeof existing.id === 'string' && existing.id !== phone.id) ||
          (typeof existing.slug === 'string' && existing.slug !== phone.slug))
      ) {
        return {
          status: 409 as const,
          code: 'IMMUTABLE_ID_SLUG',
          error: 'Document ID and slug cannot be changed on existing smartphone records.',
        };
      }
      tx.set(docRef, phone);
      return { status: 200 as const };
    });

    if (outcome.status !== 200) {
      return {
        status: outcome.status,
        body: { error: outcome.error, code: outcome.code },
      };
    }
    return { status: 200, body: { phone } };
  } catch (error) {
    console.error('handleUpdateSmartphone failed:', error);
    return mapAdminSdkError(error, 'Server failed to update smartphone in Firestore.');
  }
}

export async function handleDeleteSmartphone(params: {
  authorizationHeader?: string | null;
  body: unknown;
  queryId?: string;
}): Promise<AdminApiHttpResult> {
  const auth = await verifyFirebaseAdminRequest(params.authorizationHeader);
  if (auth.ok === false) {
    return { status: auth.status, body: { error: auth.error, code: auth.code } };
  }

  const rawId =
    isPlainObject(params.body) && 'id' in params.body ? params.body.id : params.queryId;
  if (!isValidId(rawId)) {
    return {
      status: 400,
      body: {
        error: 'Valid smartphone id is required.',
        code: 'INVALID_ID',
      },
    };
  }

  try {
    const db = getServerAdminDb();
    const docRef = db.collection(PHONES_COLLECTION).doc(rawId);
    const snap = await docRef.get();
    if (snap.exists) {
      await docRef.delete();
    }
    return { status: 200, body: { deletedId: rawId, existed: snap.exists } };
  } catch (error) {
    console.error('handleDeleteSmartphone failed:', error);
    return mapAdminSdkError(error, 'Server failed to delete smartphone from Firestore.');
  }
}

export async function handleMigrateSmartphones(params: {
  authorizationHeader?: string | null;
  body: unknown;
}): Promise<AdminApiHttpResult> {
  const auth = await verifyFirebaseAdminRequest(params.authorizationHeader);
  if (auth.ok === false) {
    return { status: auth.status, body: { error: auth.error, code: auth.code } };
  }

  const body = isPlainObject(params.body) ? params.body : {};
  if (!Array.isArray(body.phones) || body.phones.length === 0) {
    return {
      status: 400,
      body: {
        error: 'Request body must include a non-empty "phones" array.',
        code: 'INVALID_BATCH',
      },
    };
  }
  if (body.phones.length > 100) {
    return {
      status: 400,
      body: {
        error: 'Migration batch size must be 100 smartphones or fewer per request.',
        code: 'BATCH_TOO_LARGE',
      },
    };
  }

  const overwriteExisting = Boolean(body.overwriteExisting);
  const details: {
    id: string;
    brand: string;
    status: 'created' | 'updated' | 'skipped' | 'failed';
    reason?: string;
  }[] = [];
  const errors: string[] = [];
  let created = 0;
  let updated = 0;
  let skipped = 0;
  let failed = 0;

  const validRecords: ServerSmartphoneRecord[] = [];
  for (let i = 0; i < body.phones.length; i += 1) {
    const rawItem = body.phones[i];
    const check = validateSmartphonePayload(rawItem);
    if (check.ok === false) {
      const rawId = isPlainObject(rawItem) && 'id' in rawItem ? String(rawItem.id ?? `item-${i}`) : `item-${i}`;
      const rawBrand =
        isPlainObject(rawItem) && 'brand' in rawItem ? String(rawItem.brand ?? 'Unknown') : 'Unknown';
      const reason = check.errors.join(' ');
      failed += 1;
      errors.push(`${rawId}: ${reason}`);
      details.push({ id: rawId, brand: rawBrand, status: 'failed', reason });
    } else {
      validRecords.push(check.data);
    }
  }

  try {
    if (validRecords.length > 0) {
      const db = getServerAdminDb();
      const refs = validRecords.map((item) => db.collection(PHONES_COLLECTION).doc(item.id));
      const existingSnaps = await db.getAll(...refs);
      const batch = db.batch();
      let pendingWrites = 0;

      for (let i = 0; i < validRecords.length; i += 1) {
        const phone = validRecords[i];
        const ref = refs[i];
        const snap = existingSnaps[i];

        if (!snap.exists) {
          batch.create(ref, phone);
          pendingWrites += 1;
          created += 1;
          details.push({ id: phone.id, brand: phone.brand, status: 'created' });
          continue;
        }

        if (!overwriteExisting) {
          skipped += 1;
          details.push({
            id: phone.id,
            brand: phone.brand,
            status: 'skipped',
            reason: 'Already present in Firestore',
          });
          continue;
        }

        const remoteData = (snap.data() ?? {}) as Record<string, unknown>;
        if (
          (typeof remoteData.id === 'string' && remoteData.id !== phone.id) ||
          (typeof remoteData.slug === 'string' && remoteData.slug !== phone.slug)
        ) {
          failed += 1;
          const reason = 'Immutable remote ID/slug mismatch.';
          errors.push(`${phone.id}: ${reason}`);
          details.push({ id: phone.id, brand: phone.brand, status: 'failed', reason });
          continue;
        }

        const remoteUpdatedAt =
          typeof remoteData.updatedAt === 'string' ? remoteData.updatedAt : '';
        const remoteIsNewer = remoteUpdatedAt > phone.updatedAt;
        const remoteIsMoreComplete =
          remoteUpdatedAt === phone.updatedAt &&
          computeRecordCompleteness(remoteData) >
            computeRecordCompleteness(phone as unknown as Record<string, unknown>);

        if (remoteIsNewer || remoteIsMoreComplete) {
          skipped += 1;
          details.push({
            id: phone.id,
            brand: phone.brand,
            status: 'skipped',
            reason: remoteIsNewer
              ? `Remote updatedAt (${remoteUpdatedAt}) is newer than seed (${phone.updatedAt})`
              : 'Remote record has more complete metadata',
          });
          continue;
        }

        batch.set(ref, phone);
        pendingWrites += 1;
        updated += 1;
        details.push({ id: phone.id, brand: phone.brand, status: 'updated' });
      }

      if (pendingWrites > 0) {
        await batch.commit();
      }
    }

    return {
      status: 200,
      body: {
        totalSeed: body.phones.length,
        created,
        updated,
        skipped,
        failed,
        errors,
        details,
      },
    };
  } catch (error) {
    console.error('handleMigrateSmartphones failed:', error);
    return mapAdminSdkError(error, 'Server migration batch failed while writing to Firestore.');
  }
}
