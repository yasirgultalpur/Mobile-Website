export type BrandName =
  | 'Samsung'
  | 'Apple'
  | 'Xiaomi'
  | 'Vivo'
  | 'Oppo'
  | 'Infinix'
  | 'Tecno'
  | 'Realme';

export type BrandSlug =
  | 'samsung'
  | 'apple'
  | 'xiaomi'
  | 'vivo'
  | 'oppo'
  | 'infinix'
  | 'tecno'
  | 'realme';

export type PTAStatus = 'PTA Approved' | 'Non-PTA (Factory Unlocked)' | 'Official PTA';

export type CameraIslandStyle =
  | 'quad-vertical'
  | 'pro-triangle'
  | 'square-matrix'
  | 'pill-aura'
  | 'halo-circle'
  | 'triple-vertical'
  | 'dual-ring';

export interface PhoneColorOption {
  name: string;
  hex: string;
}

export interface StorageVariant {
  ramGb: number;
  storageGb: number;
  label: string;
  pricePkr: number;
  nonPtaPricePkr?: number;
}

export interface SmartphoneSpecs {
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
}

export interface Smartphone {
  id: string;
  slug: string;
  brand: BrandName;
  brandSlug: BrandSlug;
  model: string;
  releaseDate: string;
  pricePkr: number;
  nonPtaPricePkr?: number;
  ptaStatus: PTAStatus;
  warranty: string;
  featured?: boolean;
  popularityRank: number;
  imageUrl?: string;
  cameraStyle: CameraIslandStyle;
  curvedDisplay?: boolean;
  colors: PhoneColorOption[];
  variants: StorageVariant[];
  specs: SmartphoneSpecs;
  summary: string;
  updatedAt: string;
}

export interface BrandMeta {
  name: BrandName;
  slug: BrandSlug;
  tagline: string;
  distributor: string;
}
