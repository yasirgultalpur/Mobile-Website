import { BRANDS, getBrandMeta } from '../../data/brands';
import {
  BrandName,
  CameraIslandStyle,
  DeviceCondition,
  PTAStatus,
  Smartphone,
} from '../../types/smartphone';
import {
  ISO_RELEASE_DATE_REGEX,
  getPositivePrice,
  getPrimaryVariantIndex,
  isValidPhoneImageUrl,
  parseReleaseDateToIso,
  sanitizeImageUrl,
  slugify,
} from '../../utils/formatters';

export interface VariantDraft {
  ramGb: string;
  storageGb: string;
  pricePkr: string;
  nonPtaPricePkr: string;
}

export interface ColorDraft {
  name: string;
  hex: string;
}

export interface PhoneFormState {
  brand: BrandName;
  model: string;
  releaseDate: string;
  releaseDateIso: string;
  ptaStatus: PTAStatus;
  condition: '' | DeviceCondition;
  likeNewPricePkr: string;
  usedPricePkr: string;
  warranty: string;
  popularityRank: string;
  featured: boolean;
  cameraStyle: CameraIslandStyle;
  curvedDisplay: boolean;
  colors: ColorDraft[];
  primaryVariantIndex: number;
  variants: VariantDraft[];
  network: '5G' | '4G LTE';
  sim: string;
  wifi: string;
  bluetooth: string;
  usb: string;
  nfc: boolean;
  screenInches: string;
  displayType: string;
  resolution: string;
  refreshRateHz: string;
  peakBrightnessNits: string;
  protection: string;
  chipset: string;
  cpu: string;
  gpu: string;
  os: string;
  antutuScore: string;
  storageType: string;
  cardSlot: string;
  mainMp: string;
  rearSetup: string;
  rearFeatures: string;
  video: string;
  frontMp: string;
  frontDetails: string;
  batteryMah: string;
  wiredChargingW: string;
  wirelessChargingW: string;
  chargingNote: string;
  dimensionsMm: string;
  weightG: string;
  materials: string;
  ipRating: string;
  biometrics: string;
  imageUrl: string;
  summary: string;
}

export type FieldErrors = Record<string, string>;

export const MAX_VARIANTS = 12;
export const MAX_COLORS = 12;
export const MAX_MEMORY_OPTIONS = 8;

export const CSS_HEX_REGEX = /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export const CAMERA_STYLES: { value: CameraIslandStyle; label: string }[] = [
  { value: 'triple-vertical', label: 'Triple Vertical' },
  { value: 'quad-vertical', label: 'Quad Vertical' },
  { value: 'pro-triangle', label: 'Pro Triangle' },
  { value: 'square-matrix', label: 'Square Matrix' },
  { value: 'halo-circle', label: 'Halo Circle' },
  { value: 'pill-aura', label: 'Pill Aura' },
  { value: 'dual-ring', label: 'Dual Ring' },
];

export function getDefaultWarrantyForBrand(brand: BrandName): string {
  const meta = BRANDS.find((b) => b.name === brand);
  if (!meta) return `1 Year Official ${brand} Pakistan Warranty`;
  return `1 Year ${meta.distributor}`;
}

/**
 * Converts a valid #RGB, #RGBA, #RRGGBB, or #RRGGBBAA hex string into a #RRGGBB
 * string suitable for native <input type="color">. Falls back to #23252A.
 */
export function toColorPickerHex(rawHex: string): string {
  const trimmed = rawHex.trim();
  if (!CSS_HEX_REGEX.test(trimmed)) return '#23252A';
  const body = trimmed.slice(1);
  if (body.length === 3 || body.length === 4) {
    return `#${body[0]}${body[0]}${body[1]}${body[1]}${body[2]}${body[2]}`;
  }
  return `#${body.slice(0, 6)}`;
}

export function createEmptyForm(nextRank: number): PhoneFormState {
  return {
    brand: 'Samsung',
    model: '',
    releaseDate: 'November 2026',
    releaseDateIso: '2026-11',
    ptaStatus: 'PTA Approved',
    condition: '',
    likeNewPricePkr: '',
    usedPricePkr: '',
    warranty: '1 Year Official Samsung Pakistan Warranty',
    popularityRank: String(Math.max(1, nextRank)),
    featured: false,
    cameraStyle: 'triple-vertical',
    curvedDisplay: false,
    colors: [{ name: 'Obsidian Black', hex: '#23252A' }],
    primaryVariantIndex: 0,
    variants: [
      {
        ramGb: '8',
        storageGb: '256',
        pricePkr: '79999',
        nonPtaPricePkr: '',
      },
    ],
    network: '5G',
    sim: 'Dual Nano-SIM',
    wifi: 'Wi-Fi 6',
    bluetooth: '5.3',
    usb: 'USB Type-C 2.0',
    nfc: true,
    screenInches: '6.7',
    displayType: 'AMOLED',
    resolution: '1080 x 2400 px (FHD+)',
    refreshRateHz: '120',
    peakBrightnessNits: '1400',
    protection: 'Corning Gorilla Glass',
    chipset: 'Qualcomm Snapdragon 7s Gen 2 (4 nm)',
    cpu: 'Octa-core',
    gpu: 'Integrated Mobile GPU',
    os: 'Android 15',
    antutuScore: '',
    storageType: 'UFS 3.1',
    cardSlot: 'microSDXC',
    mainMp: '50',
    rearSetup: '50 MP Main OIS + 8 MP Ultrawide',
    rearFeatures: 'PDAF, Night Mode, HDR',
    video: '4K@30fps',
    frontMp: '16',
    frontDetails: '16 MP Wide',
    batteryMah: '5000',
    wiredChargingW: '45',
    wirelessChargingW: '',
    chargingNote: '45W Fast Charging',
    dimensionsMm: '162.0 x 75.5 x 7.9',
    weightG: '189',
    materials: 'Glass Front, Composite Frame',
    ipRating: 'IP64',
    biometrics: 'Under-Display Fingerprint',
    imageUrl: '',
    summary: '',
  };
}

export function phoneToFormState(phone: Smartphone): PhoneFormState {
  const primaryIdx = getPrimaryVariantIndex(phone);
  const colors: ColorDraft[] =
    phone.colors.length > 0
      ? phone.colors.slice(0, MAX_COLORS).map((c) => ({
          name: c.name,
          hex: c.hex,
        }))
      : [{ name: 'Obsidian Black', hex: '#23252A' }];

  const variants: VariantDraft[] =
    phone.variants.length > 0
      ? phone.variants.slice(0, MAX_VARIANTS).map((v) => {
          const nonPta = getPositivePrice(v.nonPtaPricePkr);
          return {
            ramGb: String(v.ramGb),
            storageGb: String(v.storageGb),
            pricePkr: String(v.pricePkr),
            nonPtaPricePkr: nonPta !== undefined ? String(nonPta) : '',
          };
        })
      : [
          {
            ramGb: String(phone.specs.memory.ramOptionsGb[0] ?? 8),
            storageGb: String(phone.specs.memory.storageOptionsGb[0] ?? 256),
            pricePkr: String(phone.pricePkr),
            nonPtaPricePkr:
              getPositivePrice(phone.nonPtaPricePkr) !== undefined
                ? String(getPositivePrice(phone.nonPtaPricePkr))
                : '',
          },
        ];

  return {
    brand: phone.brand,
    model: phone.model,
    releaseDate: phone.releaseDate,
    releaseDateIso: phone.releaseDateIso ?? parseReleaseDateToIso(phone.releaseDate) ?? '',
    ptaStatus: phone.ptaStatus,
    condition: phone.condition ?? '',
    likeNewPricePkr:
      getPositivePrice(phone.likeNewPricePkr) !== undefined
        ? String(getPositivePrice(phone.likeNewPricePkr))
        : '',
    usedPricePkr:
      getPositivePrice(phone.usedPricePkr) !== undefined
        ? String(getPositivePrice(phone.usedPricePkr))
        : '',
    warranty: phone.warranty,
    popularityRank: String(phone.popularityRank),
    featured: Boolean(phone.featured),
    cameraStyle: phone.cameraStyle,
    curvedDisplay: Boolean(phone.curvedDisplay),
    colors,
    primaryVariantIndex: Math.min(primaryIdx, variants.length - 1),
    variants,
    network: phone.specs.connectivity.network,
    sim: phone.specs.connectivity.sim,
    wifi: phone.specs.connectivity.wifi,
    bluetooth: phone.specs.connectivity.bluetooth,
    usb: phone.specs.connectivity.usb,
    nfc: phone.specs.connectivity.nfc,
    screenInches: String(phone.specs.display.sizeInches),
    displayType: phone.specs.display.type,
    resolution: phone.specs.display.resolution,
    refreshRateHz: String(phone.specs.display.refreshRateHz),
    peakBrightnessNits: String(phone.specs.display.peakBrightnessNits),
    protection: phone.specs.display.protection,
    chipset: phone.specs.performance.chipset,
    cpu: phone.specs.performance.cpu,
    gpu: phone.specs.performance.gpu,
    os: phone.specs.performance.os,
    antutuScore:
      getPositivePrice(phone.specs.performance.antutuScore) !== undefined
        ? String(phone.specs.performance.antutuScore)
        : '',
    storageType: phone.specs.memory.storageType,
    cardSlot: phone.specs.memory.cardSlot,
    mainMp: String(phone.specs.camera.mainMp),
    rearSetup: phone.specs.camera.rearSetup,
    rearFeatures: phone.specs.camera.rearFeatures,
    video: phone.specs.camera.video,
    frontMp: String(phone.specs.camera.frontMp),
    frontDetails: phone.specs.camera.frontDetails,
    batteryMah: String(phone.specs.battery.capacityMah),
    wiredChargingW: String(phone.specs.battery.wiredChargingW),
    wirelessChargingW:
      getPositivePrice(phone.specs.battery.wirelessChargingW) !== undefined
        ? String(phone.specs.battery.wirelessChargingW)
        : '',
    chargingNote: phone.specs.battery.chargingNote,
    dimensionsMm: phone.specs.build.dimensionsMm,
    weightG: String(phone.specs.build.weightG),
    materials: phone.specs.build.materials,
    ipRating: phone.specs.build.ipRating,
    biometrics: phone.specs.build.biometrics,
    imageUrl: phone.imageUrl ?? '',
    summary: phone.summary,
  };
}

function parseFiniteNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
}

export function validatePhoneForm(form: PhoneFormState): {
  errors: FieldErrors;
  firstErrorKey: string | null;
  summary: string | null;
} {
  const errors: FieldErrors = {};

  const setErr = (key: string, msg: string) => {
    if (!errors[key]) errors[key] = msg;
  };

  // Section 1: Basic Information
  const model = form.model.trim();
  if (!model) {
    setErr('model', 'Model name is required.');
  } else if (model.length > 120) {
    setErr('model', 'Model name must be 120 characters or fewer.');
  }

  const releaseDate = form.releaseDate.trim();
  if (!releaseDate) {
    setErr('releaseDate', 'Release date is required.');
  } else if (releaseDate.length > 60) {
    setErr('releaseDate', 'Release date must be 60 characters or fewer.');
  }

  const releaseDateIso = form.releaseDateIso.trim();
  if (releaseDateIso && !ISO_RELEASE_DATE_REGEX.test(releaseDateIso)) {
    setErr('releaseDateIso', 'Use YYYY-MM or YYYY-MM-DD (e.g. 2026-03).');
  }

  if (form.likeNewPricePkr.trim()) {
    const likeNewPrice = parseFiniteNumber(form.likeNewPricePkr);
    if (likeNewPrice === null || likeNewPrice < 1000 || likeNewPrice > 5000000) {
      setErr('likeNewPricePkr', 'Like-new price must be Rs. 1,000 – 5,000,000 (or leave blank).');
    }
  }

  if (form.usedPricePkr.trim()) {
    const usedPrice = parseFiniteNumber(form.usedPricePkr);
    if (usedPrice === null || usedPrice < 1000 || usedPrice > 5000000) {
      setErr('usedPricePkr', 'Used price must be Rs. 1,000 – 5,000,000 (or leave blank).');
    }
  }

  const warranty = form.warranty.trim();
  if (!warranty) {
    setErr('warranty', 'Warranty details are required.');
  } else if (warranty.length > 160) {
    setErr('warranty', 'Warranty details must be 160 characters or fewer.');
  }

  const rank = parseFiniteNumber(form.popularityRank);
  if (rank === null || rank < 1 || rank > 10000) {
    setErr('popularityRank', 'Popularity rank must be between 1 and 10,000.');
  }

  if (form.summary.trim().length > 600) {
    setErr('summary', 'Editorial summary must be 600 characters or fewer.');
  }

  // Section 3: RAM & Storage Variants
  if (form.variants.length === 0) {
    setErr('variants', 'At least one RAM & storage variant is required.');
  } else if (form.variants.length > MAX_VARIANTS) {
    setErr('variants', `Maximum ${MAX_VARIANTS} variants allowed.`);
  }

  const ramSet = new Set<number>();
  const storageSet = new Set<number>();

  form.variants.forEach((variant, idx) => {
    const ram = parseFiniteNumber(variant.ramGb);
    if (ram === null || ram < 1 || ram > 128) {
      setErr(`variant.${idx}.ramGb`, 'RAM must be between 1 and 128 GB.');
    } else {
      ramSet.add(Math.round(ram));
    }

    const storage = parseFiniteNumber(variant.storageGb);
    if (storage === null || storage < 8 || storage > 4096) {
      setErr(`variant.${idx}.storageGb`, 'Storage must be between 8 and 4,096 GB.');
    } else {
      storageSet.add(Math.round(storage));
    }

    const price = parseFiniteNumber(variant.pricePkr);
    if (price === null || price < 1000 || price > 5000000) {
      setErr(`variant.${idx}.pricePkr`, 'Official price must be Rs. 1,000 – 5,000,000.');
    }

    if (variant.nonPtaPricePkr.trim()) {
      const nonPta = parseFiniteNumber(variant.nonPtaPricePkr);
      if (nonPta === null || nonPta < 1000 || nonPta > 5000000) {
        setErr(
          `variant.${idx}.nonPtaPricePkr`,
          'Non-PTA price must be Rs. 1,000 – 5,000,000 (or leave blank).'
        );
      }
    }
  });

  if (ramSet.size > MAX_MEMORY_OPTIONS) {
    setErr('variants', `Select at most ${MAX_MEMORY_OPTIONS} distinct RAM capacities.`);
  }
  if (storageSet.size > MAX_MEMORY_OPTIONS) {
    setErr('variants', `Select at most ${MAX_MEMORY_OPTIONS} distinct storage capacities.`);
  }

  if (!form.storageType.trim() || form.storageType.trim().length > 60) {
    setErr('storageType', 'Storage type is required (max 60 characters).');
  }
  if (!form.cardSlot.trim() || form.cardSlot.trim().length > 80) {
    setErr('cardSlot', 'Card slot detail is required (max 80 characters).');
  }

  // Section 4: Colors & Images
  if (form.colors.length === 0) {
    setErr('colors', 'At least one color finish is required.');
  } else if (form.colors.length > MAX_COLORS) {
    setErr('colors', `Maximum ${MAX_COLORS} color finishes allowed.`);
  }

  form.colors.forEach((color, idx) => {
    const colorName = color.name.trim();
    if (!colorName || colorName.length > 80) {
      setErr(`color.${idx}.name`, 'Finish name is required (max 80 characters).');
    }
    const colorHex = color.hex.trim();
    if (!CSS_HEX_REGEX.test(colorHex)) {
      setErr(`color.${idx}.hex`, 'Use valid CSS HEX (#RGB, #RGBA, #RRGGBB, or #RRGGBBAA).');
    }
  });

  if (form.imageUrl.trim()) {
    if (form.imageUrl.trim().length > 500) {
      setErr('imageUrl', 'Image URL must be 500 characters or fewer.');
    } else if (!isValidPhoneImageUrl(form.imageUrl)) {
      setErr(
        'imageUrl',
        'Use an https:// URL or an approved local asset path (/src/assets/images/name.webp).'
      );
    }
  }

  // Section 5: Display & Performance
  const screenInches = parseFiniteNumber(form.screenInches);
  if (screenInches === null || screenInches < 2 || screenInches > 12) {
    setErr('screenInches', 'Screen size must be between 2" and 12".');
  }
  if (!form.displayType.trim() || form.displayType.trim().length > 120) {
    setErr('displayType', 'Display panel type is required (max 120 characters).');
  }
  if (!form.resolution.trim() || form.resolution.trim().length > 120) {
    setErr('resolution', 'Display resolution is required (max 120 characters).');
  }
  const refreshRate = parseFiniteNumber(form.refreshRateHz);
  if (refreshRate === null || refreshRate < 30 || refreshRate > 240) {
    setErr('refreshRateHz', 'Refresh rate must be between 30 and 240 Hz.');
  }
  const brightness = parseFiniteNumber(form.peakBrightnessNits);
  if (brightness === null || brightness < 100 || brightness > 10000) {
    setErr('peakBrightnessNits', 'Peak brightness must be between 100 and 10,000 nits.');
  }
  if (!form.protection.trim() || form.protection.trim().length > 120) {
    setErr('protection', 'Display protection is required (max 120 characters).');
  }

  if (!form.chipset.trim() || form.chipset.trim().length > 160) {
    setErr('chipset', 'Processor/chipset is required (max 160 characters).');
  }
  if (!form.cpu.trim() || form.cpu.trim().length > 160) {
    setErr('cpu', 'CPU architecture is required (max 160 characters).');
  }
  if (!form.gpu.trim() || form.gpu.trim().length > 120) {
    setErr('gpu', 'GPU is required (max 120 characters).');
  }
  if (!form.os.trim() || form.os.trim().length > 160) {
    setErr('os', 'Operating system is required (max 160 characters).');
  }
  if (form.antutuScore.trim()) {
    const antutu = parseFiniteNumber(form.antutuScore);
    if (antutu === null || antutu <= 0 || antutu > 10000000) {
      setErr('antutuScore', 'AnTuTu score must be between 1 and 10,000,000.');
    }
  }

  // Section 6: Camera & Battery
  const mainMp = parseFiniteNumber(form.mainMp);
  if (mainMp === null || mainMp < 1 || mainMp > 1000) {
    setErr('mainMp', 'Main camera must be between 1 and 1,000 MP.');
  }
  const frontMp = parseFiniteNumber(form.frontMp);
  if (frontMp === null || frontMp < 1 || frontMp > 200) {
    setErr('frontMp', 'Front camera must be between 1 and 200 MP.');
  }
  if (!form.rearSetup.trim() || form.rearSetup.trim().length > 240) {
    setErr('rearSetup', 'Rear camera setup is required (max 240 characters).');
  }
  if (!form.rearFeatures.trim() || form.rearFeatures.trim().length > 200) {
    setErr('rearFeatures', 'Camera features are required (max 200 characters).');
  }
  if (!form.video.trim() || form.video.trim().length > 120) {
    setErr('video', 'Video recording spec is required (max 120 characters).');
  }
  if (!form.frontDetails.trim() || form.frontDetails.trim().length > 160) {
    setErr('frontDetails', 'Front camera details are required (max 160 characters).');
  }

  const batteryMah = parseFiniteNumber(form.batteryMah);
  if (batteryMah === null || batteryMah < 500 || batteryMah > 25000) {
    setErr('batteryMah', 'Battery capacity must be between 500 and 25,000 mAh.');
  }
  const wiredW = parseFiniteNumber(form.wiredChargingW);
  if (wiredW === null || wiredW < 1 || wiredW > 500) {
    setErr('wiredChargingW', 'Wired charging must be between 1 and 500 W.');
  }
  if (form.wirelessChargingW.trim()) {
    const wirelessW = parseFiniteNumber(form.wirelessChargingW);
    if (wirelessW === null || wirelessW <= 0 || wirelessW > 200) {
      setErr('wirelessChargingW', 'Wireless charging must be between 1 and 200 W.');
    }
  }
  if (!form.chargingNote.trim() || form.chargingNote.trim().length > 160) {
    setErr('chargingNote', 'Charging note is required (max 160 characters).');
  }

  // Section 7: Connectivity & Build
  if (!form.sim.trim() || form.sim.trim().length > 100) {
    setErr('sim', 'SIM configuration is required (max 100 characters).');
  }
  if (!form.wifi.trim() || form.wifi.trim().length > 80) {
    setErr('wifi', 'Wi-Fi standard is required (max 80 characters).');
  }
  if (!form.bluetooth.trim() || form.bluetooth.trim().length > 40) {
    setErr('bluetooth', 'Bluetooth version is required (max 40 characters).');
  }
  if (!form.usb.trim() || form.usb.trim().length > 100) {
    setErr('usb', 'USB port spec is required (max 100 characters).');
  }
  if (!form.dimensionsMm.trim() || form.dimensionsMm.trim().length > 80) {
    setErr('dimensionsMm', 'Dimensions are required (max 80 characters).');
  }
  const weightG = parseFiniteNumber(form.weightG);
  if (weightG === null || weightG < 50 || weightG > 1000) {
    setErr('weightG', 'Weight must be between 50 and 1,000 g.');
  }
  if (!form.materials.trim() || form.materials.trim().length > 160) {
    setErr('materials', 'Build materials are required (max 160 characters).');
  }
  if (!form.ipRating.trim() || form.ipRating.trim().length > 60) {
    setErr('ipRating', 'IP rating is required (max 60 characters).');
  }
  if (!form.biometrics.trim() || form.biometrics.trim().length > 120) {
    setErr('biometrics', 'Biometrics detail is required (max 120 characters).');
  }

  const keys = Object.keys(errors);
  const firstErrorKey = keys.length > 0 ? keys[0] : null;
  const summary =
    keys.length === 0
      ? null
      : keys.length === 1
      ? errors[keys[0]]
      : `Please review ${keys.length} highlighted fields before saving (${errors[keys[0]]}).`;

  return { errors, firstErrorKey, summary };
}

export function buildPhoneRecordFromForm(
  form: PhoneFormState,
  phones: Smartphone[],
  editingPhone: Smartphone | null
): Smartphone {
  const sanitizedVariants = form.variants.slice(0, MAX_VARIANTS).map((v) => {
    const ramGb = Math.max(1, Math.min(128, Math.round(Number(v.ramGb) || 8)));
    const storageGb = Math.max(8, Math.min(4096, Math.round(Number(v.storageGb) || 128)));
    const pricePkr = Math.max(1000, Math.min(5000000, Math.round(Number(v.pricePkr) || 69999)));
    const nonPtaRaw = getPositivePrice(
      v.nonPtaPricePkr.trim() ? Number(v.nonPtaPricePkr) : undefined
    );
    const nonPtaPricePkr =
      nonPtaRaw !== undefined ? Math.min(5000000, nonPtaRaw) : undefined;

    return {
      ramGb,
      storageGb,
      label: `${ramGb}GB / ${storageGb}GB`,
      pricePkr,
      ...(nonPtaPricePkr !== undefined ? { nonPtaPricePkr } : {}),
    };
  });

  const safePrimaryIndex = Math.max(
    0,
    Math.min(form.primaryVariantIndex, sanitizedVariants.length - 1)
  );
  const primaryVariant = sanitizedVariants[safePrimaryIndex];

  const ramOptionsGb = Array.from(new Set(sanitizedVariants.map((v) => v.ramGb)))
    .sort((a, b) => a - b)
    .slice(0, MAX_MEMORY_OPTIONS);
  const storageOptionsGb = Array.from(new Set(sanitizedVariants.map((v) => v.storageGb)))
    .sort((a, b) => a - b)
    .slice(0, MAX_MEMORY_OPTIONS);

  const sanitizedColors = form.colors.slice(0, MAX_COLORS).map((c) => {
    const trimmedHex = c.hex.trim();
    return {
      name: c.name.trim() || 'Obsidian Black',
      hex: CSS_HEX_REGEX.test(trimmedHex) ? trimmedHex : '#23252A',
    };
  });

  const brandSlug = getBrandMeta(form.brand)?.slug ?? 'samsung';
  const parsedMainMp = Math.max(1, Math.min(1000, Number(form.mainMp) || 50));
  const parsedFrontMp = Math.max(1, Math.min(200, Number(form.frontMp) || 16));
  const parsedBattery = Math.max(500, Math.min(25000, Math.round(Number(form.batteryMah) || 5000)));
  const parsedWiredW = Math.max(1, Math.min(500, Number(form.wiredChargingW) || 33));
  const parsedWirelessRaw = getPositivePrice(
    form.wirelessChargingW.trim() ? Number(form.wirelessChargingW) : undefined
  );
  const parsedWirelessW =
    parsedWirelessRaw !== undefined ? Math.min(200, parsedWirelessRaw) : undefined;
  const parsedScreen = Math.max(2, Math.min(12, Number(form.screenInches) || 6.7));
  const parsedRefresh = Math.max(30, Math.min(240, Math.round(Number(form.refreshRateHz) || 120)));
  const parsedBrightness = Math.max(
    100,
    Math.min(10000, Math.round(Number(form.peakBrightnessNits) || 1200))
  );
  const parsedWeight = Math.max(50, Math.min(1000, Math.round(Number(form.weightG) || 189)));
  const parsedRank = Math.max(
    1,
    Math.min(10000, Math.round(Number(form.popularityRank) || phones.length + 1))
  );
  const parsedAntutuRaw = getPositivePrice(
    form.antutuScore.trim() ? Number(form.antutuScore) : undefined
  );
  const parsedAntutu =
    parsedAntutuRaw !== undefined ? Math.min(10000000, parsedAntutuRaw) : undefined;
  const safeImageUrl = sanitizeImageUrl(form.imageUrl);

  const baseSlug = slugify(`${form.brand}-${form.model}`);
  const uniqueSlug = editingPhone
    ? editingPhone.slug
    : phones.some((p) => p.slug === baseSlug)
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  const releaseDateValue = form.releaseDate.trim() || 'November 2026';
  const releaseDateIsoValue =
    form.releaseDateIso.trim() && ISO_RELEASE_DATE_REGEX.test(form.releaseDateIso.trim())
      ? form.releaseDateIso.trim()
      : parseReleaseDateToIso(releaseDateValue);
  const likeNewRaw = getPositivePrice(
    form.likeNewPricePkr.trim() ? Number(form.likeNewPricePkr) : undefined
  );
  const parsedLikeNewPrice =
    likeNewRaw !== undefined ? Math.max(1000, Math.min(5000000, likeNewRaw)) : undefined;
  const usedRaw = getPositivePrice(
    form.usedPricePkr.trim() ? Number(form.usedPricePkr) : undefined
  );
  const parsedUsedPrice =
    usedRaw !== undefined ? Math.max(1000, Math.min(5000000, usedRaw)) : undefined;
  const parsedCondition = form.condition || undefined;

  return {
    id: editingPhone ? editingPhone.id : uniqueSlug,
    slug: uniqueSlug,
    brand: form.brand,
    brandSlug,
    model: form.model.trim(),
    releaseDate: releaseDateValue,
    ...(releaseDateIsoValue ? { releaseDateIso: releaseDateIsoValue } : {}),
    pricePkr: primaryVariant.pricePkr,
    ...(primaryVariant.nonPtaPricePkr !== undefined
      ? { nonPtaPricePkr: primaryVariant.nonPtaPricePkr }
      : {}),
    ptaStatus: form.ptaStatus,
    ...(parsedCondition ? { condition: parsedCondition } : {}),
    ...(parsedLikeNewPrice !== undefined ? { likeNewPricePkr: parsedLikeNewPrice } : {}),
    ...(parsedUsedPrice !== undefined ? { usedPricePkr: parsedUsedPrice } : {}),
    warranty: form.warranty.trim() || getDefaultWarrantyForBrand(form.brand),
    featured: form.featured,
    popularityRank: parsedRank,
    ...(safeImageUrl ? { imageUrl: safeImageUrl } : {}),
    cameraStyle: form.cameraStyle,
    curvedDisplay: form.curvedDisplay,
    colors: sanitizedColors,
    variants: sanitizedVariants,
    specs: {
      display: {
        sizeInches: parsedScreen,
        type: form.displayType.trim() || 'AMOLED',
        resolution: form.resolution.trim() || '1080 x 2400 px (FHD+)',
        refreshRateHz: parsedRefresh,
        peakBrightnessNits: parsedBrightness,
        protection: form.protection.trim() || 'Corning Gorilla Glass',
      },
      performance: {
        chipset: form.chipset.trim() || 'Snapdragon Octa-Core',
        cpu: form.cpu.trim() || 'Octa-core',
        gpu: form.gpu.trim() || 'Integrated Mobile GPU',
        os: form.os.trim() || 'Android 15',
        ...(parsedAntutu !== undefined ? { antutuScore: parsedAntutu } : {}),
      },
      memory: {
        ramOptionsGb,
        storageOptionsGb,
        storageType: form.storageType.trim() || 'UFS 3.1',
        cardSlot: form.cardSlot.trim() || 'No',
      },
      camera: {
        mainMp: parsedMainMp,
        rearSetup: form.rearSetup.trim() || `${parsedMainMp} MP Main OIS + Ultrawide`,
        rearFeatures: form.rearFeatures.trim() || 'PDAF, Night Mode, HDR',
        video: form.video.trim() || '4K@30fps',
        frontMp: parsedFrontMp,
        frontDetails: form.frontDetails.trim() || `${parsedFrontMp} MP Wide`,
      },
      battery: {
        capacityMah: parsedBattery,
        wiredChargingW: parsedWiredW,
        ...(parsedWirelessW !== undefined ? { wirelessChargingW: parsedWirelessW } : {}),
        chargingNote: form.chargingNote.trim() || `${parsedWiredW}W Fast Charging`,
      },
      connectivity: {
        network: form.network,
        sim: form.sim.trim() || 'Dual Nano-SIM',
        wifi: form.wifi.trim() || 'Wi-Fi 6',
        bluetooth: form.bluetooth.trim() || '5.3',
        usb: form.usb.trim() || 'USB Type-C 2.0',
        nfc: form.nfc,
      },
      build: {
        dimensionsMm: form.dimensionsMm.trim() || '162.0 x 75.5 x 7.9',
        weightG: parsedWeight,
        materials: form.materials.trim() || 'Glass Front, Composite Frame',
        ipRating: form.ipRating.trim() || 'IP64',
        biometrics: form.biometrics.trim() || 'Under-Display Fingerprint',
      },
    },
    summary:
      form.summary.trim() ||
      `${form.brand} ${form.model.trim()} listed via DialSpecs Catalog Admin with ${form.chipset}, ${primaryVariant.ramGb}GB RAM, and ${parsedBattery}mAh battery.`,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}
