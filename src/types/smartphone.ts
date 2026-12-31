export type BrandName =
  | 'Samsung'
  | 'Apple'
  | 'Xiaomi'
  | 'Redmi'
  | 'POCO'
  | 'Vivo'
  | 'Oppo'
  | 'Infinix'
  | 'Tecno'
  | 'Realme'
  | 'HONOR'
  | 'Motorola'
  | 'OnePlus'
  | 'Google Pixel'
  | 'Nothing'
  | 'itel'
  | 'Huawei'
  | 'Nokia / HMD'
  | 'Sparx'
  | 'Dcode'
  | 'VGO TEL'
  | 'ZTE / Nubia';

export type BrandSlug =
  | 'samsung'
  | 'apple'
  | 'xiaomi'
  | 'redmi'
  | 'poco'
  | 'vivo'
  | 'oppo'
  | 'infinix'
  | 'tecno'
  | 'realme'
  | 'honor'
  | 'motorola'
  | 'oneplus'
  | 'google-pixel'
  | 'nothing'
  | 'itel'
  | 'huawei'
  | 'nokia-hmd'
  | 'sparx'
  | 'dcode'
  | 'vgotel'
  | 'zte-nubia';

export type BrandLandingSlug = BrandSlug | 'samsung-flagships' | 'iqoo';

export type PTAStatus = 'PTA Approved' | 'Non-PTA (Factory Unlocked)' | 'Official PTA';

export type DeviceCondition = 'official-new' | 'imported-like-new' | 'used';

export type BrandAvailabilityTier =
  | 'official-local-assembly'
  | 'official-distributor'
  | 'mixed-import'
  | 'unofficial-import'
  | 'limited-legacy';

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

export interface PhoneVerificationSource {
  label: string;
  url: string;
}

export interface PhoneVerificationMeta {
  status:
    | 'verified-official'
    | 'verified-market'
    | 'import-unapproved'
    | 'limited-availability'
    | 'ai-draft';
  priceStatus: 'verified-pkr' | 'market-estimate' | 'non-pta-import' | 'unverified';
  availabilitySummary: string;
  unverifiedFields?: string[];
  sources?: PhoneVerificationSource[];
}

export interface Smartphone {
  id: string;
  slug: string;
  brand: BrandName;
  brandSlug: BrandSlug;
  model: string;
  releaseDate: string;
  releaseDateIso?: string;
  pricePkr: number;
  nonPtaPricePkr?: number;
  ptaStatus: PTAStatus;
  condition?: DeviceCondition;
  likeNewPricePkr?: number;
  usedPricePkr?: number;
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
  /** Optional catalog/source provenance metadata (stripped before Firestore writes) */
  verification?: PhoneVerificationMeta;
}

export interface BrandMeta {
  name: BrandName;
  slug: BrandSlug;
  tagline: string;
  distributor: string;
  availabilityTier: BrandAvailabilityTier;
  availabilityLabel: string;
  ptaSummary: string;
  editorialOverview: string;
  seriesHighlights: string[];
  firestoreRulesCompatible: boolean;
  parentBrandSlug?: BrandSlug;
}

export interface BrandLandingMeta {
  name: string;
  slug: BrandLandingSlug;
  tagline: string;
  distributor: string;
  availabilityTier: BrandAvailabilityTier;
  availabilityLabel: string;
  ptaSummary: string;
  editorialOverview: string;
  seriesHighlights: string[];
}

export interface DiscoverySourceRef {
  title: string;
  uri: string;
}

export interface DiscoveryCandidate {
  draftId: string;
  phone: Smartphone;
  confidence: 'high' | 'medium' | 'low';
  missingFields: string[];
  verificationNotes: string;
  sources: DiscoverySourceRef[];
  duplicateMatches: {
    id: string;
    slug: string;
    brand: BrandName;
    model: string;
    matchReason: 'exact-id' | 'exact-slug' | 'similar-model';
  }[];
  decision: 'pending' | 'approved' | 'rejected';
}

export type ImageViewAngle = 'hero' | 'front' | 'rear' | 'side' | 'color-variant';

export type ImageSourceType =
  | 'official-manufacturer'
  | 'official-press'
  | 'authorized-distributor'
  | 'local-verified';

export interface PhoneImageAsset {
  assetId: string;
  url: string;
  viewAngle: ImageViewAngle;
  colorName?: string;
  sourcePageUrl?: string;
  sourceType: ImageSourceType;
  attribution: string;
  permissionNote: string;
  status: 'approved' | 'pending' | 'rejected';
  width?: number;
  height?: number;
  verifiedAt: string;
}

export interface PhoneImageDiscoveryCandidate {
  candidateId: string;
  phoneId: string;
  brand: BrandName;
  model: string;
  imageUrl: string;
  sourcePageUrl: string;
  sourceType: ImageSourceType;
  viewAngle: ImageViewAngle;
  colorName?: string;
  attribution: string;
  permissionNote: string;
  reachabilityStatus: 'verified-reachable' | 'needs-browser-check' | 'unreachable' | 'unavailable';
  detectedContentType?: string;
  notes: string;
}

export type BrandMarketTab = 'current-market' | 'coming-soon';

export type UpcomingStatus =
  | 'Expected'
  | 'Rumored'
  | 'Rumoured'
  | 'Officially Announced'
  | 'Launched Internationally'
  | 'Available in Pakistan';

export type UpcomingInfoLevel =
  | 'Rumored'
  | 'Rumoured'
  | 'Expected'
  | 'Estimated'
  | 'Officially Announced'
  | 'Launched Internationally'
  | 'Available in Pakistan'
  | 'Not available yet';

export type UpcomingSpecStatus =
  | 'Officially Confirmed'
  | 'Rumored & Estimated Specs'
  | 'Expected & Estimated Specs'
  | 'Rumored / Partial Specs'
  | 'Basic Info Only (Not Confirmed)';

export interface UpcomingSpecField {
  value: string;
  level: UpcomingInfoLevel;
}

export interface UpcomingDetailedSpecs {
  display: UpcomingSpecField;
  chipset: UpcomingSpecField;
  ram: UpcomingSpecField;
  storage: UpcomingSpecField;
  mainCamera: UpcomingSpecField;
  ultrawideCamera: UpcomingSpecField;
  telephotoCamera?: UpcomingSpecField;
  frontCamera: UpcomingSpecField;
  battery: UpcomingSpecField;
  charging: UpcomingSpecField;
  os: UpcomingSpecField;
}

export interface UpcomingSource {
  label: string;
  url: string;
  type: 'official' | 'publication' | 'certification';
}

export interface UpcomingInternalResearch {
  basedOnModel?: string;
  rumoredFields: string[];
  expectedFields: string[];
  estimatedFields: string[];
  confidence?: 'high' | 'medium' | 'low';
  forceNoIndex?: boolean;
  verificationNote: string;
  lastVerifiedAt: string;
  sources?: UpcomingSource[];
}

export type UpcomingExpectationLabel = 'Official' | 'Reported' | 'Leaked' | 'Our Estimate';

export interface UpcomingTrialExpectation {
  category: string;
  value: string;
  label: UpcomingExpectationLabel;
  explanation: string;
}

export interface UpcomingTrialPredecessorRow {
  spec: string;
  predecessor: string;
  upcoming: string;
}

export interface UpcomingTrialPriceInput {
  model: string;
  variant: string;
  launchDate: string;
  pricePkr: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface UpcomingTrialPriceOutlook {
  amountPkr?: string;
  statusLabel: 'Expected (Not Official)' | 'Not enough data yet';
  marketBasis: string;
  calculation?: string;
  confidence: 'high' | 'medium' | 'low';
  inputs?: UpcomingTrialPriceInput[];
  sources: { label: string; url: string }[];
}

export interface UpcomingTrialDossier {
  statusParagraph: string;
  expectations: UpcomingTrialExpectation[];
  predecessorComparison: {
    predecessorName: string;
    rows: UpcomingTrialPredecessorRow[];
  };
  priceOutlook: UpcomingTrialPriceOutlook;
  lastUpdated: string;
  changeLog: { date: string; note: string }[];
}

export interface UpcomingPhone {
  id: string;
  brand: BrandName;
  brandSlug: BrandSlug;
  model: string;
  isSamsungFlagship?: boolean;
  status: UpcomingStatus;
  announcementStatus: string;
  expectedLaunch: string;
  expectedLaunchLevel: UpcomingInfoLevel;
  launchCountry?: string;
  launchDate?: string;
  internationalPrice?: string;
  internationalPriceAmount?: number;
  internationalPriceCurrency?: string;
  pakistanPriceStatus?: 'Not Announced' | 'Estimated' | 'Announced';
  pakistanLaunchStatus?: 'Awaited' | 'Expected' | 'Available in Pakistan' | 'Unconfirmed';
  addedAt?: string;
  durability?: string;
  colors?: string[];
  variants?: { storage: string; price: string }[];
  specStatus: UpcomingSpecStatus;
  hasDetailedSpecs: boolean;
  highlightSpecs: UpcomingSpecField[];
  detailedSpecs?: UpcomingDetailedSpecs;
  expectedPriceRangePkr?: string;
  expectedNonPtaPriceRangePkr?: string;
  expectedPriceLevel: 'Estimated' | 'Rumored' | 'Not available yet';
  pakistanAvailability: string;
  ptaStatusNote: string;
  expectedImageUrl?: string;
  expectedImageLabel?: 'AI Concept — Not Official' | 'Concept Render' | 'AI Concept Render' | 'Unofficial Render' | 'Official Render';
  summaryNote: string;
  /** Strictly for internal provenance & quality control; never displayed publicly as confirmed source claims */
  internalResearch: UpcomingInternalResearch;
  /** Optional structured Stage 2 editorial dossier for high-usefulness upcoming pages */
  trialDossier?: UpcomingTrialDossier;
  /** Optional independent historical Pakistan price calculation for upcoming pages */
  priceCalculation?: UpcomingTrialPriceOutlook;
}


