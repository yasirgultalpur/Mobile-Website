import { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Database,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { BRANDS } from '../data/phones';
import { getFriendlyFirebaseError } from '../services/firebase';
import { FIRESTORE_SCHEMA_BLUEPRINT, MigrationResult } from '../services/phoneRepository';
import {
  BrandName,
  BrandSlug,
  CameraIslandStyle,
  PTAStatus,
  Smartphone,
} from '../types/smartphone';
import {
  formatPkr,
  getPositivePrice,
  getPrimaryVariant,
  getPrimaryVariantIndex,
  isValidPhoneImageUrl,
  sanitizeImageUrl,
  slugify,
} from '../utils/formatters';

export interface AdminAuthProps {
  user: User | null;
  authLoading: boolean;
  isAuthorizedAdmin: boolean;
  isFirebaseConfigured: boolean;
  isSubmittingAuth: boolean;
  authError: string | null;
  onLogin: (email: string, password: string) => Promise<boolean>;
  onLogout: () => Promise<void>;
  onClearAuthError: () => void;
}

interface AdminPageProps {
  phones: Smartphone[];
  firestoreCount: number;
  catalogSource: 'firestore' | 'local-fallback' | 'local-only';
  catalogLoading: boolean;
  catalogError: string | null;
  isMigrating: boolean;
  lastMigrationResult: MigrationResult | null;
  auth: AdminAuthProps;
  onSavePhone: (phone: Smartphone) => Promise<void>;
  onDeletePhone: (id: string) => Promise<void>;
  onResetCatalog: () => Promise<void>;
  onMigrateSeedPhones: (options?: { overwriteExisting?: boolean }) => Promise<MigrationResult | null>;
  onRetryCatalog: () => void;
  onNavigate: (path: string) => void;
}

interface VariantDraft {
  ramGb: string;
  storageGb: string;
  pricePkr: string;
  nonPtaPricePkr: string;
}

interface PhoneFormState {
  brand: BrandName;
  model: string;
  releaseDate: string;
  ptaStatus: PTAStatus;
  warranty: string;
  popularityRank: string;
  featured: boolean;
  cameraStyle: CameraIslandStyle;
  curvedDisplay: boolean;
  primaryColorName: string;
  primaryColorHex: string;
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

type ConfirmAction =
  | { type: 'delete'; phone: Smartphone }
  | { type: 'reset' }
  | null;

const CAMERA_STYLES: { value: CameraIslandStyle; label: string }[] = [
  { value: 'triple-vertical', label: 'Triple Vertical' },
  { value: 'quad-vertical', label: 'Quad Vertical' },
  { value: 'pro-triangle', label: 'Pro Triangle' },
  { value: 'square-matrix', label: 'Square Matrix' },
  { value: 'halo-circle', label: 'Halo Circle' },
  { value: 'pill-aura', label: 'Pill Aura' },
  { value: 'dual-ring', label: 'Dual Ring' },
];

function createEmptyForm(nextRank: number): PhoneFormState {
  return {
    brand: 'Samsung',
    model: '',
    releaseDate: 'November 2026',
    ptaStatus: 'PTA Approved',
    warranty: '1 Year Official Samsung Pakistan Warranty',
    popularityRank: String(nextRank),
    featured: false,
    cameraStyle: 'triple-vertical',
    curvedDisplay: false,
    primaryColorName: 'Obsidian Black',
    primaryColorHex: '#23252A',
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

function phoneToFormState(phone: Smartphone): PhoneFormState {
  const primaryIdx = getPrimaryVariantIndex(phone);
  const primaryColor = phone.colors[0] ?? { name: 'Obsidian Black', hex: '#23252A' };
  const variants: VariantDraft[] =
    phone.variants.length > 0
      ? phone.variants.map((v) => {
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
    ptaStatus: phone.ptaStatus,
    warranty: phone.warranty,
    popularityRank: String(phone.popularityRank),
    featured: Boolean(phone.featured),
    cameraStyle: phone.cameraStyle,
    curvedDisplay: Boolean(phone.curvedDisplay),
    primaryColorName: primaryColor.name,
    primaryColorHex: primaryColor.hex,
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

export function AdminPage({
  phones,
  firestoreCount,
  catalogSource,
  catalogLoading,
  catalogError,
  isMigrating,
  lastMigrationResult,
  auth,
  onSavePhone,
  onDeletePhone,
  onResetCatalog,
  onMigrateSeedPhones,
  onRetryCatalog,
  onNavigate,
}: AdminPageProps) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState<Smartphone | null>(null);
  const [form, setForm] = useState<PhoneFormState>(() => createEmptyForm(phones.length + 1));
  const [formError, setFormError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [adminQuery, setAdminQuery] = useState('');
  const [adminBrandFilter, setAdminBrandFilter] = useState<BrandSlug | 'all'>('all');
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelConfirmBtnRef = useRef<HTMLButtonElement | null>(null);
  const addPhoneBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Dialog focus management: capture trigger, move focus in, trap Tab, restore on close
  useEffect(() => {
    if (!confirmAction) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusFrame = window.requestAnimationFrame(() => {
      cancelConfirmBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setConfirmAction(null);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      const prev = previousFocusRef.current;
      window.requestAnimationFrame(() => {
        if (prev && prev.isConnected) {
          prev.focus();
        } else {
          addPhoneBtnRef.current?.focus();
        }
      });
    };
  }, [confirmAction]);

  const filteredPhones = useMemo(() => {
    const q = adminQuery.trim().toLowerCase();
    return phones.filter((phone) => {
      if (adminBrandFilter !== 'all' && phone.brandSlug !== adminBrandFilter) return false;
      if (!q) return true;
      return (
        phone.brand.toLowerCase().includes(q) ||
        phone.model.toLowerCase().includes(q) ||
        phone.slug.toLowerCase().includes(q) ||
        phone.specs.performance.chipset.toLowerCase().includes(q)
      );
    });
  }, [phones, adminQuery, adminBrandFilter]);

  const updateField = <K extends keyof PhoneFormState>(key: K, value: PhoneFormState[K]) => {
    if (key === 'imageUrl') setFormError(null);
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFrontMpChange = (nextFrontMp: string) => {
    setForm((prev) => {
      const numeric = Number(nextFrontMp);
      let nextDetails = prev.frontDetails;
      if (Number.isFinite(numeric) && numeric > 0) {
        if (!prev.frontDetails.trim()) {
          nextDetails = `${numeric} MP Wide`;
        } else if (/^\d+\s*MP\b/i.test(prev.frontDetails)) {
          nextDetails = prev.frontDetails.replace(/^\d+\s*MP\b/i, `${numeric} MP`);
        }
      }
      return { ...prev, frontMp: nextFrontMp, frontDetails: nextDetails };
    });
  };

  const handleWiredChargingChange = (nextWatts: string) => {
    setForm((prev) => {
      const numeric = Number(nextWatts);
      let nextNote = prev.chargingNote;
      if (Number.isFinite(numeric) && numeric > 0) {
        if (!prev.chargingNote.trim()) {
          nextNote = `${numeric}W Fast Charging`;
        } else if (/^\d+\s*W\b/i.test(prev.chargingNote)) {
          nextNote = prev.chargingNote.replace(/^\d+\s*W\b/i, `${numeric}W`);
        }
      }
      return { ...prev, wiredChargingW: nextWatts, chargingNote: nextNote };
    });
  };

  const updateVariantField = (index: number, field: keyof VariantDraft, value: string) => {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((variant, idx) =>
        idx === index ? { ...variant, [field]: value } : variant
      ),
    }));
  };

  const addVariantRow = () => {
    setForm((prev) => {
      const last = prev.variants[prev.variants.length - 1];
      const nextRam = last ? last.ramGb : '12';
      const nextStorage = last && Number(last.storageGb) === 256 ? '512' : '256';
      const nextPrice = last ? String((Number(last.pricePkr) || 69999) + 15000) : '89999';
      return {
        ...prev,
        variants: [
          ...prev.variants,
          {
            ramGb: nextRam,
            storageGb: nextStorage,
            pricePkr: nextPrice,
            nonPtaPricePkr: '',
          },
        ],
      };
    });
  };

  const removeVariantRow = (index: number) => {
    setForm((prev) => {
      if (prev.variants.length <= 1) return prev;
      const nextVariants = prev.variants.filter((_, idx) => idx !== index);
      let nextPrimary = prev.primaryVariantIndex;
      if (index === prev.primaryVariantIndex) {
        nextPrimary = 0;
      } else if (index < prev.primaryVariantIndex) {
        nextPrimary = prev.primaryVariantIndex - 1;
      }
      return {
        ...prev,
        variants: nextVariants,
        primaryVariantIndex: Math.max(0, Math.min(nextPrimary, nextVariants.length - 1)),
      };
    });
  };

  const openCreateForm = () => {
    setEditingPhone(null);
    setForm(createEmptyForm(phones.length + 1));
    setFormError(null);
    setFormOpen(true);
    window.requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  const openEditForm = (phone: Smartphone) => {
    setEditingPhone(phone);
    setForm(phoneToFormState(phone));
    setFormError(null);
    setFormOpen(true);
    window.requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingPhone(null);
    setFormError(null);
  };

  const handleQuickPriceUpdate = async (phone: Smartphone, delta: number) => {
    if (isBusy || isMigrating) return;
    setActionError(null);
    setIsBusy(true);
    try {
      const primaryIdx = getPrimaryVariantIndex(phone);
      const currentPrimaryPrice = phone.variants[primaryIdx]?.pricePkr ?? phone.pricePkr;
      const nextPrice = Math.max(15000, currentPrimaryPrice + delta);
      await onSavePhone({
        ...phone,
        pricePkr: nextPrice,
        variants: phone.variants.map((v, idx) =>
          idx === primaryIdx ? { ...v, pricePkr: nextPrice } : v
        ),
      });
      setStatusMessage(`Updated ${phone.brand} ${phone.model} to ${formatPkr(nextPrice)}.`);
    } catch (error) {
      setActionError(getFriendlyFirebaseError(error, 'Unable to update smartphone price. Please try again.'));
    } finally {
      setIsBusy(false);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.model.trim()) return;

    if (!isValidPhoneImageUrl(form.imageUrl)) {
      setFormError(
        'Invalid Image URL. Use an https:// URL (e.g. https://cdn.example.com/phone.webp) or an approved local asset (/src/assets/images/name.webp).'
      );
      imageInputRef.current?.focus();
      return;
    }

    const sanitizedVariants = form.variants.map((v) => {
      const ramGb = Math.max(1, Number(v.ramGb) || 8);
      const storageGb = Math.max(8, Number(v.storageGb) || 128);
      const pricePkr = Math.max(1000, Number(v.pricePkr) || 69999);
      const nonPtaPricePkr = getPositivePrice(
        v.nonPtaPricePkr.trim() ? Number(v.nonPtaPricePkr) : undefined
      );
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

    const ramOptionsGb = Array.from(new Set(sanitizedVariants.map((v) => v.ramGb))).sort(
      (a, b) => a - b
    );
    const storageOptionsGb = Array.from(new Set(sanitizedVariants.map((v) => v.storageGb))).sort(
      (a, b) => a - b
    );

    const brandSlug = form.brand.toLowerCase() as BrandSlug;
    const parsedMainMp = Math.max(1, Number(form.mainMp) || 50);
    const parsedFrontMp = Math.max(1, Number(form.frontMp) || 16);
    const parsedBattery = Math.max(500, Number(form.batteryMah) || 5000);
    const parsedWiredW = Math.max(1, Number(form.wiredChargingW) || 33);
    const parsedWirelessW = getPositivePrice(
      form.wirelessChargingW.trim() ? Number(form.wirelessChargingW) : undefined
    );
    const parsedScreen = Math.max(3, Number(form.screenInches) || 6.7);
    const parsedRefresh = Math.max(30, Number(form.refreshRateHz) || 120);
    const parsedBrightness = Math.max(100, Number(form.peakBrightnessNits) || 1200);
    const parsedWeight = Math.max(80, Number(form.weightG) || 189);
    const parsedRank = Math.max(1, Number(form.popularityRank) || phones.length + 1);
    const parsedAntutu = getPositivePrice(
      form.antutuScore.trim() ? Number(form.antutuScore) : undefined
    );
    const safeImageUrl = sanitizeImageUrl(form.imageUrl);

    const primaryColor = {
      name: form.primaryColorName.trim() || 'Obsidian Black',
      hex: /^#[0-9a-fA-F]{3,8}$/.test(form.primaryColorHex.trim())
        ? form.primaryColorHex.trim()
        : '#23252A',
    };

    const existingExtraColors = editingPhone ? editingPhone.colors.slice(1) : [];
    const nextColors = [primaryColor, ...existingExtraColors];

    const baseSlug = slugify(`${form.brand}-${form.model}`);
    const uniqueSlug = editingPhone
      ? editingPhone.slug
      : phones.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const phoneRecord: Smartphone = {
      id: editingPhone ? editingPhone.id : uniqueSlug,
      slug: uniqueSlug,
      brand: form.brand,
      brandSlug,
      model: form.model.trim(),
      releaseDate: form.releaseDate.trim() || 'November 2026',
      pricePkr: primaryVariant.pricePkr,
      ...(primaryVariant.nonPtaPricePkr !== undefined
        ? { nonPtaPricePkr: primaryVariant.nonPtaPricePkr }
        : {}),
      ptaStatus: form.ptaStatus,
      warranty: form.warranty.trim() || `1 Year Official ${form.brand} Warranty`,
      featured: form.featured,
      popularityRank: parsedRank,
      ...(safeImageUrl ? { imageUrl: safeImageUrl } : {}),
      cameraStyle: form.cameraStyle,
      curvedDisplay: form.curvedDisplay,
      colors: nextColors,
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
        `${form.brand} ${form.model.trim()} listed via Specora Catalog Admin with ${form.chipset}, ${primaryVariant.ramGb}GB RAM, and ${parsedBattery}mAh battery.`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    setActionError(null);
    setFormError(null);
    setIsBusy(true);
    try {
      await onSavePhone(phoneRecord);
      closeForm();
      setStatusMessage(
        editingPhone
          ? `Saved changes to ${phoneRecord.brand} ${phoneRecord.model} in Firestore.`
          : `Added ${phoneRecord.brand} ${phoneRecord.model} to Firestore catalog.`
      );
    } catch (error) {
      const message = getFriendlyFirebaseError(error, 'Failed to save smartphone to cloud catalog.');
      setFormError(message);
      setActionError(message);
    } finally {
      setIsBusy(false);
    }
  };

  const executeConfirmedAction = async () => {
    if (!confirmAction || isBusy) return;
    setActionError(null);
    setIsBusy(true);
    try {
      if (confirmAction.type === 'delete') {
        const target = confirmAction.phone;
        await onDeletePhone(target.id);
        if (editingPhone?.id === target.id) {
          closeForm();
        }
        setStatusMessage(`Deleted ${target.brand} ${target.model} from catalog.`);
      } else if (confirmAction.type === 'reset') {
        await onResetCatalog();
        closeForm();
        setStatusMessage('Reset catalog to default dataset (16 smartphones restored).');
      }
      setConfirmAction(null);
    } catch (error) {
      setActionError(getFriendlyFirebaseError(error, 'Unable to complete catalog update.'));
      setConfirmAction(null);
    } finally {
      setIsBusy(false);
    }
  };

  const handleMigrateClick = async () => {
    if (isBusy || isMigrating) return;
    setActionError(null);
    try {
      const result = await onMigrateSeedPhones({ overwriteExisting: false });
      if (result) {
        setStatusMessage(
          `Migration complete: ${result.created} created, ${result.skipped} already present in Firestore (${result.totalSeed} seed models checked).`
        );
      }
    } catch (error) {
      setActionError(getFriendlyFirebaseError(error, 'Seed migration could not be completed.'));
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword) return;
    const ok = await auth.onLogin(loginEmail, loginPassword);
    if (ok) {
      setLoginPassword('');
    }
  };

  if (!auth.isFirebaseConfigured) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 mx-auto flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#0F172A]">
            Firebase Configuration Required
          </h1>
          <p className="text-sm text-[#475569] mt-2 leading-relaxed">
            Administrator authentication requires <code className="font-mono text-xs bg-[#F1F5F9] px-1.5 py-0.5 rounded">VITE_FIREBASE_*</code> environment variables to be configured.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/phones')}
            className="mt-6 px-5 min-h-[44px] text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
          >
            Browse Smartphone Catalog
          </button>
        </div>
      </div>
    );
  }

  if (auth.authLoading) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div
          role="status"
          aria-live="polite"
          className="bg-white border border-[#E2E8F0] rounded-2xl p-10 min-h-[240px] flex flex-col items-center justify-center text-center"
        >
          <Loader2 className="w-7 h-7 text-[#047857] animate-spin mb-3" />
          <h1 className="font-display text-lg font-semibold text-[#0F172A]">
            Verifying Administrator Session
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Checking Firebase Authentication credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!auth.user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-[#047857]/10 text-[#047857] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#047857]">
                Specora · Protected Area
              </p>
              <h1 className="font-display text-xl font-bold text-[#0F172A]">
                Administrator Sign In
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#475569] mb-6 leading-relaxed">
            Sign in with your authorized Specora Firebase administrator credentials to manage the cloud smartphone catalog.
          </p>

          {auth.authError && (
            <div
              role="alert"
              className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-xs font-medium text-red-800"
            >
              {auth.authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-login-email" className="block text-xs font-medium text-[#334155] mb-1.5">
                Administrator Email
              </label>
              <input
                id="admin-login-email"
                type="email"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  if (auth.authError) auth.onClearAuthError();
                }}
                placeholder="admin@specora.pk"
                className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] focus:bg-white focus:border-[#047857]"
              />
            </div>

            <div>
              <label htmlFor="admin-login-password" className="block text-xs font-medium text-[#334155] mb-1.5">
                Password
              </label>
              <input
                id="admin-login-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  if (auth.authError) auth.onClearAuthError();
                }}
                placeholder="Enter administrator password"
                className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] focus:bg-white focus:border-[#047857]"
              />
            </div>

            <button
              type="submit"
              disabled={auth.isSubmittingAuth}
              className="w-full min-h-[44px] px-4 bg-[#047857] hover:bg-[#065F46] disabled:opacity-60 text-white text-sm font-medium rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {auth.isSubmittingAuth ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In to Catalog Admin'
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#475569]">
            <span>Public sign-ups disabled</span>
            <button
              type="button"
              onClick={() => onNavigate('/phones')}
              className="min-h-[44px] px-2 font-medium text-[#047857] hover:text-[#065F46] cursor-pointer"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!auth.isAuthorizedAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white border border-red-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-700 mx-auto flex items-center justify-center mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#0F172A]">
            Unauthorized Account
          </h1>
          <p className="text-sm text-[#475569] mt-2 leading-relaxed">
            Signed in as <span className="font-medium text-[#0F172A]">{auth.user.email ?? 'Authenticated User'}</span>, which is not authorized to administer Specora&apos;s catalog.
          </p>
          <p className="text-xs text-[#64748B] mt-2">
            Both client access control and Firestore Security Rules restrict catalog writes strictly to the designated administrator UID.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => auth.onLogout()}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-red-700 hover:bg-red-800 rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out &amp; Switch Account
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/phones')}
              className="px-4 min-h-[44px] text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg cursor-pointer"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[#475569] mb-2 flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#0F172A] inline-flex items-center min-h-[44px] px-1"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F172A] font-medium">Catalog Admin</span>
          </nav>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Catalog Admin &amp; Cloud Firestore Console
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
            <span>
              Signed in as <strong className="font-medium text-[#0F172A]">{auth.user.email}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`inline-flex items-center gap-1 font-medium px-2 py-0.5 rounded-md ${
                catalogSource === 'firestore'
                  ? 'bg-[#047857]/10 text-[#065F46]'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              <Cloud className="w-3 h-3" />
              {catalogSource === 'firestore'
                ? `Firestore Live (${firestoreCount} docs)`
                : 'Local Fallback Active (Run Migration)'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => auth.onLogout()}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>

          <button
            type="button"
            disabled={isBusy || isMigrating}
            onClick={() => setConfirmAction({ type: 'reset' })}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Seed Data
          </button>

          <button
            ref={addPhoneBtnRef}
            type="button"
            disabled={isBusy || isMigrating}
            onClick={() => (formOpen && !editingPhone ? closeForm() : openCreateForm())}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            {formOpen && !editingPhone ? 'Close Form' : 'Add Smartphone'}
          </button>
        </div>
      </div>

      {/* Catalog / Action Error Banner */}
      {(catalogError || actionError) && (
        <div
          role="alert"
          className="mt-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-red-800"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{actionError ?? catalogError}</span>
          </div>
          <div className="flex items-center gap-2">
            {catalogError && (
              <button
                type="button"
                onClick={onRetryCatalog}
                className="inline-flex items-center gap-1 px-3 min-h-[44px] bg-white border border-red-200 rounded-md hover:bg-red-100/60 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry Sync
              </button>
            )}
            {actionError && (
              <button
                type="button"
                onClick={() => setActionError(null)}
                aria-label="Dismiss error"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-red-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {statusMessage && (
        <div
          role="status"
          className="mt-4 px-4 py-1.5 bg-[#047857]/10 border border-[#047857]/25 rounded-lg flex items-center justify-between gap-3 text-xs font-medium text-[#065F46]"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-[#047857]/15 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Firestore Migration & Sync Control Panel */}
      <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <Cloud className="w-4 h-4 text-[#047857]" />
            <span>Firestore Seed Migration (16 Smartphones)</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed max-w-2xl">
            Safely seeds any missing initial models into the <code className="font-mono bg-[#F1F5F9] px-1 rounded">phones</code> collection using deterministic document IDs. Existing Firestore records are skipped automatically, and localStorage backup remains intact.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3 text-xs font-mono text-[#334155]">
            <span>
              Firestore collection: <strong>{catalogLoading ? '...' : `${firestoreCount} docs`}</strong>
            </span>
            {lastMigrationResult && (
              <span className="inline-flex items-center gap-1 text-[#047857]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Last run: {lastMigrationResult.created} created, {lastMigrationResult.skipped} skipped
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isMigrating || isBusy}
            onClick={handleMigrateClick}
            className="inline-flex items-center gap-2 px-4 min-h-[44px] text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap"
          >
            {isMigrating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Migrating Seed Phones...
              </>
            ) : (
              <>
                <Database className="w-3.5 h-3.5" />
                Migrate 16 Seed Phones (Safe)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Add / Edit Smartphone Form */}
      {formOpen && (
        <form
          ref={formRef}
          onSubmit={handleFormSubmit}
          className="mt-6 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-3">
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">
              {editingPhone
                ? `Edit ${editingPhone.brand} ${editingPhone.model}`
                : 'Add New Smartphone Listing'}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              aria-label="Close form"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {formError && (
            <div
              role="alert"
              className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-xs font-medium text-red-800"
            >
              {formError}
            </div>
          )}

          {/* Section 1: Core Info & Market */}
          <fieldset className="space-y-3">
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              01. Core Identity &amp; Market Status
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="admin-brand" className="block text-xs font-medium text-[#475569] mb-1">
                  Brand
                </label>
                <select
                  id="admin-brand"
                  value={form.brand}
                  onChange={(e) => updateField('brand', e.target.value as BrandName)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm bg-white"
                >
                  {BRANDS.map((b) => (
                    <option key={b.slug} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="admin-model" className="block text-xs font-medium text-[#475569] mb-1">
                  Model Name
                </label>
                <input
                  id="admin-model"
                  type="text"
                  required
                  value={form.model}
                  onChange={(e) => updateField('model', e.target.value)}
                  placeholder="e.g. Galaxy A35 5G"
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-release" className="block text-xs font-medium text-[#475569] mb-1">
                  Release Date
                </label>
                <input
                  id="admin-release"
                  type="text"
                  value={form.releaseDate}
                  onChange={(e) => updateField('releaseDate', e.target.value)}
                  placeholder="e.g. November 2026"
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-pta" className="block text-xs font-medium text-[#475569] mb-1">
                  PTA Status
                </label>
                <select
                  id="admin-pta"
                  value={form.ptaStatus}
                  onChange={(e) => updateField('ptaStatus', e.target.value as PTAStatus)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm bg-white"
                >
                  <option value="PTA Approved">PTA Approved</option>
                  <option value="Official PTA">Official PTA</option>
                  <option value="Non-PTA (Factory Unlocked)">Non-PTA (Factory Unlocked)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="admin-warranty" className="block text-xs font-medium text-[#475569] mb-1">
                  Warranty Details
                </label>
                <input
                  id="admin-warranty"
                  type="text"
                  value={form.warranty}
                  onChange={(e) => updateField('warranty', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-rank" className="block text-xs font-medium text-[#475569] mb-1">
                  Popularity Rank
                </label>
                <input
                  id="admin-rank"
                  type="number"
                  min={1}
                  value={form.popularityRank}
                  onChange={(e) => updateField('popularityRank', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label htmlFor="admin-image" className="block text-xs font-medium text-[#475569] mb-1">
                  Image URL (HTTPS or /src/assets/images/)
                </label>
                <input
                  ref={imageInputRef}
                  id="admin-image"
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => updateField('imageUrl', e.target.value)}
                  placeholder="https://... or /src/assets/images/..."
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>
            </div>
          </fieldset>

          {/* Section 2: Storage Variants & PKR Pricing */}
          <fieldset className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <legend className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                02. Storage Variants &amp; PKR Pricing
              </legend>
              <button
                type="button"
                onClick={addVariantRow}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] text-xs font-medium text-[#047857] bg-[#047857]/10 hover:bg-[#047857]/15 rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Storage Variant
              </button>
            </div>

            <div className="space-y-2.5">
              {form.variants.map((variant, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end p-3 bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg"
                >
                  <div className="col-span-2 sm:col-span-2 flex items-center">
                    <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-[#0F172A] cursor-pointer">
                      <input
                        type="radio"
                        name="primary-variant"
                        checked={form.primaryVariantIndex === idx}
                        onChange={() => updateField('primaryVariantIndex', idx)}
                        className="w-4 h-4 accent-[#047857]"
                      />
                      Primary
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-[#475569] mb-1">RAM (GB)</label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={variant.ramGb}
                      onChange={(e) => updateVariantField(idx, 'ramGb', e.target.value)}
                      className="w-full h-11 px-2.5 bg-white border border-[#CBD5E1] rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-[#475569] mb-1">Storage (GB)</label>
                    <input
                      type="number"
                      min={8}
                      required
                      value={variant.storageGb}
                      onChange={(e) => updateVariantField(idx, 'storageGb', e.target.value)}
                      className="w-full h-11 px-2.5 bg-white border border-[#CBD5E1] rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] text-[#475569] mb-1">Official Price (PKR)</label>
                    <input
                      type="number"
                      min={1000}
                      required
                      value={variant.pricePkr}
                      onChange={(e) => updateVariantField(idx, 'pricePkr', e.target.value)}
                      className="w-full h-11 px-2.5 bg-white border border-[#CBD5E1] rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-[#475569] mb-1">Non-PTA (Optional)</label>
                    <input
                      type="number"
                      min={0}
                      value={variant.nonPtaPricePkr}
                      onChange={(e) => updateVariantField(idx, 'nonPtaPricePkr', e.target.value)}
                      placeholder="N/A"
                      className="w-full h-11 px-2.5 bg-white border border-[#CBD5E1] rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      disabled={form.variants.length <= 1}
                      onClick={() => removeVariantRow(idx)}
                      aria-label={`Remove variant ${idx + 1}`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#475569] hover:text-red-700 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </fieldset>

          {/* Section 3: Display, Performance & Memory */}
          <fieldset className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              03. Display, Performance &amp; Memory
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="admin-display-type" className="block text-xs font-medium text-[#475569] mb-1">
                  Display Panel Type
                </label>
                <input
                  id="admin-display-type"
                  type="text"
                  value={form.displayType}
                  onChange={(e) => updateField('displayType', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-resolution" className="block text-xs font-medium text-[#475569] mb-1">
                  Display Resolution
                </label>
                <input
                  id="admin-resolution"
                  type="text"
                  value={form.resolution}
                  onChange={(e) => updateField('resolution', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Size (&quot;) · Refresh (Hz) · Nits
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    value={form.screenInches}
                    onChange={(e) => updateField('screenInches', e.target.value)}
                    aria-label="Screen size in inches"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={form.refreshRateHz}
                    onChange={(e) => updateField('refreshRateHz', e.target.value)}
                    aria-label="Refresh rate in Hz"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={form.peakBrightnessNits}
                    onChange={(e) => updateField('peakBrightnessNits', e.target.value)}
                    aria-label="Peak brightness in nits"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-protection" className="block text-xs font-medium text-[#475569] mb-1">
                  Glass Protection
                </label>
                <input
                  id="admin-protection"
                  type="text"
                  value={form.protection}
                  onChange={(e) => updateField('protection', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="admin-chipset" className="block text-xs font-medium text-[#475569] mb-1">
                  Processor / Chipset
                </label>
                <input
                  id="admin-chipset"
                  type="text"
                  value={form.chipset}
                  onChange={(e) => updateField('chipset', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-cpu" className="block text-xs font-medium text-[#475569] mb-1">
                  CPU Architecture
                </label>
                <input
                  id="admin-cpu"
                  type="text"
                  value={form.cpu}
                  onChange={(e) => updateField('cpu', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-gpu" className="block text-xs font-medium text-[#475569] mb-1">
                  GPU
                </label>
                <input
                  id="admin-gpu"
                  type="text"
                  value={form.gpu}
                  onChange={(e) => updateField('gpu', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-os" className="block text-xs font-medium text-[#475569] mb-1">
                  Operating System
                </label>
                <input
                  id="admin-os"
                  type="text"
                  value={form.os}
                  onChange={(e) => updateField('os', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-antutu" className="block text-xs font-medium text-[#475569] mb-1">
                  AnTuTu v10 (Optional)
                </label>
                <input
                  id="admin-antutu"
                  type="number"
                  min={0}
                  value={form.antutuScore}
                  onChange={(e) => updateField('antutuScore', e.target.value)}
                  placeholder="Optional"
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm font-mono"
                />
              </div>

              <div>
                <label htmlFor="admin-storage-type" className="block text-xs font-medium text-[#475569] mb-1">
                  Storage Type
                </label>
                <input
                  id="admin-storage-type"
                  type="text"
                  value={form.storageType}
                  onChange={(e) => updateField('storageType', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-cardslot" className="block text-xs font-medium text-[#475569] mb-1">
                  Memory Card Slot
                </label>
                <input
                  id="admin-cardslot"
                  type="text"
                  value={form.cardSlot}
                  onChange={(e) => updateField('cardSlot', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>
            </div>
          </fieldset>

          {/* Section 4: Camera & Battery */}
          <fieldset className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              04. Camera System &amp; Battery
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Main (MP) · Front (MP)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={form.mainMp}
                    onChange={(e) => updateField('mainMp', e.target.value)}
                    aria-label="Main camera megapixels"
                    className="w-full h-11 px-2.5 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={form.frontMp}
                    onChange={(e) => handleFrontMpChange(e.target.value)}
                    aria-label="Front camera megapixels"
                    className="w-full h-11 px-2.5 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="admin-rear-setup" className="block text-xs font-medium text-[#475569] mb-1">
                  Rear Camera Setup
                </label>
                <input
                  id="admin-rear-setup"
                  type="text"
                  value={form.rearSetup}
                  onChange={(e) => updateField('rearSetup', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-front-details" className="block text-xs font-medium text-[#475569] mb-1">
                  Front Camera Details
                </label>
                <input
                  id="admin-front-details"
                  type="text"
                  value={form.frontDetails}
                  onChange={(e) => updateField('frontDetails', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="admin-rear-features" className="block text-xs font-medium text-[#475569] mb-1">
                  Camera Features
                </label>
                <input
                  id="admin-rear-features"
                  type="text"
                  value={form.rearFeatures}
                  onChange={(e) => updateField('rearFeatures', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="admin-video" className="block text-xs font-medium text-[#475569] mb-1">
                  Rear Video Recording
                </label>
                <input
                  id="admin-video"
                  type="text"
                  value={form.video}
                  onChange={(e) => updateField('video', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Battery (mAh) · Wired (W) · Wireless (W)
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    type="number"
                    value={form.batteryMah}
                    onChange={(e) => updateField('batteryMah', e.target.value)}
                    aria-label="Battery mAh"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={form.wiredChargingW}
                    onChange={(e) => handleWiredChargingChange(e.target.value)}
                    aria-label="Wired charging watts"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={form.wirelessChargingW}
                    onChange={(e) => updateField('wirelessChargingW', e.target.value)}
                    placeholder="—"
                    aria-label="Wireless charging watts"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="admin-charging-note" className="block text-xs font-medium text-[#475569] mb-1">
                  Charging Benchmark Note
                </label>
                <input
                  id="admin-charging-note"
                  type="text"
                  value={form.chargingNote}
                  onChange={(e) => updateField('chargingNote', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>
            </div>
          </fieldset>

          {/* Section 5: Connectivity, Build & Appearance */}
          <fieldset className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              05. Connectivity, Build &amp; Hardware Visual
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="admin-network" className="block text-xs font-medium text-[#475569] mb-1">
                  Network Support
                </label>
                <select
                  id="admin-network"
                  value={form.network}
                  onChange={(e) => updateField('network', e.target.value as '5G' | '4G LTE')}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm bg-white"
                >
                  <option value="5G">5G</option>
                  <option value="4G LTE">4G LTE</option>
                </select>
              </div>

              <div>
                <label htmlFor="admin-sim" className="block text-xs font-medium text-[#475569] mb-1">
                  SIM Configuration
                </label>
                <input
                  id="admin-sim"
                  type="text"
                  value={form.sim}
                  onChange={(e) => updateField('sim', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-wifi" className="block text-xs font-medium text-[#475569] mb-1">
                  Wi-Fi · Bluetooth
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    id="admin-wifi"
                    type="text"
                    value={form.wifi}
                    onChange={(e) => updateField('wifi', e.target.value)}
                    aria-label="Wi-Fi standard"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={form.bluetooth}
                    onChange={(e) => updateField('bluetooth', e.target.value)}
                    aria-label="Bluetooth version"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-usb" className="block text-xs font-medium text-[#475569] mb-1">
                  USB Port
                </label>
                <input
                  id="admin-usb"
                  type="text"
                  value={form.usb}
                  onChange={(e) => updateField('usb', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-dimensions" className="block text-xs font-medium text-[#475569] mb-1">
                  Dimensions (mm) · Weight (g)
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    id="admin-dimensions"
                    type="text"
                    value={form.dimensionsMm}
                    onChange={(e) => updateField('dimensionsMm', e.target.value)}
                    aria-label="Dimensions in mm"
                    className="col-span-2 w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                  <input
                    type="number"
                    value={form.weightG}
                    onChange={(e) => updateField('weightG', e.target.value)}
                    aria-label="Weight in grams"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-materials" className="block text-xs font-medium text-[#475569] mb-1">
                  Build Materials
                </label>
                <input
                  id="admin-materials"
                  type="text"
                  value={form.materials}
                  onChange={(e) => updateField('materials', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-ip" className="block text-xs font-medium text-[#475569] mb-1">
                  IP Rating
                </label>
                <input
                  id="admin-ip"
                  type="text"
                  value={form.ipRating}
                  onChange={(e) => updateField('ipRating', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-biometrics" className="block text-xs font-medium text-[#475569] mb-1">
                  Biometrics
                </label>
                <input
                  id="admin-biometrics"
                  type="text"
                  value={form.biometrics}
                  onChange={(e) => updateField('biometrics', e.target.value)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="admin-camera-style" className="block text-xs font-medium text-[#475569] mb-1">
                  Vector Camera Island Style
                </label>
                <select
                  id="admin-camera-style"
                  value={form.cameraStyle}
                  onChange={(e) => updateField('cameraStyle', e.target.value as CameraIslandStyle)}
                  className="w-full h-11 px-3 border border-[#CBD5E1] rounded-lg text-sm bg-white"
                >
                  {CAMERA_STYLES.map((cs) => (
                    <option key={cs.value} value={cs.value}>
                      {cs.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="admin-color-name" className="block text-xs font-medium text-[#475569] mb-1">
                  Primary Finish Name &amp; Hex
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    id="admin-color-name"
                    type="text"
                    value={form.primaryColorName}
                    onChange={(e) => updateField('primaryColorName', e.target.value)}
                    className="col-span-2 w-full h-11 px-2.5 border border-[#CBD5E1] rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={form.primaryColorHex}
                    onChange={(e) => updateField('primaryColorHex', e.target.value)}
                    aria-label="Primary finish hex code"
                    className="w-full h-11 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-3">
                <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-[#0F172A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.nfc}
                    onChange={(e) => updateField('nfc', e.target.checked)}
                    className="w-4 h-4 accent-[#047857]"
                  />
                  NFC Enabled
                </label>
                <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-[#0F172A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.curvedDisplay}
                    onChange={(e) => updateField('curvedDisplay', e.target.checked)}
                    className="w-4 h-4 accent-[#047857]"
                  />
                  Curved Display
                </label>
                <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-[#0F172A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => updateField('featured', e.target.checked)}
                    className="w-4 h-4 accent-[#047857]"
                  />
                  Featured Flagship
                </label>
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <label htmlFor="admin-summary" className="block text-xs font-medium text-[#475569] mb-1">
                  Editorial Summary
                </label>
                <textarea
                  id="admin-summary"
                  rows={2}
                  value={form.summary}
                  onChange={(e) => updateField('summary', e.target.value)}
                  placeholder="Brief hardware highlight summary shown on the specification page..."
                  className="w-full p-3 border border-[#CBD5E1] rounded-lg text-sm"
                />
              </div>
            </div>
          </fieldset>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8F0]">
            <button
              type="button"
              disabled={isBusy}
              onClick={closeForm}
              className="px-4 min-h-[44px] text-xs font-medium text-[#475569] hover:text-[#0F172A] disabled:opacity-50 cursor-pointer rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isBusy}
              className="px-5 min-h-[44px] text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] disabled:opacity-50 rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {editingPhone ? 'Save Changes' : 'Save Smartphone'}
            </button>
          </div>
        </form>
      )}

      {/* Admin Search & Brand Filter Bar */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-7 relative">
          <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={adminQuery}
            onChange={(e) => setAdminQuery(e.target.value)}
            placeholder="Search catalog by brand, model, slug, or processor..."
            aria-label="Search smartphones in admin catalog"
            className="w-full h-11 pl-10 pr-4 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] placeholder:text-[#475569]"
          />
        </div>
        <div className="sm:col-span-3">
          <select
            value={adminBrandFilter}
            onChange={(e) => setAdminBrandFilter(e.target.value as BrandSlug | 'all')}
            aria-label="Filter admin table by brand"
            className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A]"
          >
            <option value="all">All Brands</option>
            {BRANDS.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2 text-xs text-[#475569] sm:text-right font-mono tabular-nums">
          {filteredPhones.length} / {phones.length} models
        </div>
      </div>

      {/* Catalog Table */}
      <div className="mt-4 bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8F9FA] text-xs font-semibold text-[#475569]">
              <th className="py-3.5 px-4">Smartphone</th>
              <th className="py-3.5 px-4">PTA &amp; Network</th>
              <th className="py-3.5 px-4">Current PKR Rate</th>
              <th className="py-3.5 px-4">Quick Price Adjust</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-sm">
            {filteredPhones.map((phone) => {
              const primaryVariant = getPrimaryVariant(phone);
              return (
                <tr key={phone.id} className="hover:bg-[#F8F9FA]">
                  <td className="py-3 px-4">
                    <a
                      href={`/phones/${phone.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/phones/${phone.slug}`);
                      }}
                      className="font-medium text-[#0F172A] hover:text-[#047857]"
                    >
                      {phone.brand} {phone.model}
                    </a>
                    <div className="text-xs text-[#475569] font-mono">
                      /{phone.slug} · {primaryVariant?.label}
                      {phone.variants.length > 1 ? ` (+${phone.variants.length - 1} variants)` : ''}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#475569]">
                    {phone.ptaStatus} · {phone.specs.connectivity.network}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[#0F172A]">
                    {formatPkr(primaryVariant?.pricePkr ?? phone.pricePkr)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isBusy || isMigrating}
                        onClick={() => handleQuickPriceUpdate(phone, -5000)}
                        aria-label={`Decrease ${phone.model} price by 5000 PKR`}
                        className="min-w-[44px] min-h-[44px] px-2.5 text-xs font-mono bg-[#F1F5F9] hover:bg-[#E2E8F0] disabled:opacity-50 rounded-lg text-[#0F172A] cursor-pointer"
                      >
                        -5k
                      </button>
                      <button
                        type="button"
                        disabled={isBusy || isMigrating}
                        onClick={() => handleQuickPriceUpdate(phone, 5000)}
                        aria-label={`Increase ${phone.model} price by 5000 PKR`}
                        className="min-w-[44px] min-h-[44px] px-2.5 text-xs font-mono bg-[#F1F5F9] hover:bg-[#E2E8F0] disabled:opacity-50 rounded-lg text-[#0F172A] cursor-pointer"
                      >
                        +5k
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEditForm(phone)}
                        aria-label={`Edit ${phone.brand} ${phone.model}`}
                        className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#475569] hover:text-[#047857] hover:bg-[#047857]/10 cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmAction({ type: 'delete', phone })}
                        aria-label={`Delete ${phone.brand} ${phone.model}`}
                        className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#475569] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredPhones.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 px-4 text-center text-sm text-[#475569]">
                  {phones.length === 0
                    ? 'The catalog is currently empty. Add a smartphone above or click Reset Seed Data.'
                    : `No catalog entries match "${adminQuery}".`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Firebase Integration Architecture Blueprint */}
      <div className="mt-8 bg-white border border-[#E2E8F0] rounded-xl p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] mb-2">
          <Database className="w-4 h-4 text-[#047857]" />
          <span>Firebase Firestore &amp; Auth Integration Structure</span>
        </div>
        <p className="text-xs text-[#475569] mb-4">
          Catalog reads and writes run through <code className="font-mono bg-[#F1F5F9] px-1 rounded">FirestorePhoneRepository</code> in <code className="font-mono bg-[#F1F5F9] px-1 rounded">src/services/phoneRepository.ts</code>, secured by Firebase Email/Password Authentication and UID-restricted <code className="font-mono bg-[#F1F5F9] px-1 rounded">firestore.rules</code> with <code className="font-mono bg-[#F1F5F9] px-1 rounded">LocalPhoneRepository</code> preserved as fallback.
        </p>
        <pre className="bg-[#0F172A] text-[#E2E8F0] p-4 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
          {JSON.stringify(FIRESTORE_SCHEMA_BLUEPRINT, null, 2)}
        </pre>
      </div>

      {/* Accessible Confirmation Dialog with Focus Trap */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
          aria-describedby="confirm-dialog-desc"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isBusy) setConfirmAction(null);
          }}
        >
          <div
            ref={dialogRef}
            className="bg-white border border-[#E2E8F0] rounded-xl max-w-md w-full p-6 shadow-xl"
          >
            <h3 id="confirm-dialog-title" className="font-display text-lg font-bold text-[#0F172A]">
              {confirmAction.type === 'delete'
                ? `Delete ${confirmAction.phone.brand} ${confirmAction.phone.model}?`
                : 'Reset Catalog to Seed Data?'}
            </h3>
            <p id="confirm-dialog-desc" className="mt-2 text-sm text-[#475569] leading-relaxed">
              {confirmAction.type === 'delete'
                ? 'This will remove the smartphone from the active catalog. You can restore seed items later with Migrate 16 Seed Phones.'
                : 'All 16 default smartphones will be written to the active catalog, overwriting any changes on matching seed IDs.'}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                ref={cancelConfirmBtnRef}
                type="button"
                disabled={isBusy}
                onClick={() => setConfirmAction(null)}
                className="px-4 min-h-[44px] text-xs font-medium text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] disabled:opacity-50 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={executeConfirmedAction}
                className="px-4 min-h-[44px] text-xs font-medium text-white bg-red-700 hover:bg-red-800 disabled:opacity-50 rounded-lg inline-flex items-center gap-2 cursor-pointer"
              >
                {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {confirmAction.type === 'delete' ? 'Delete Smartphone' : 'Reset Catalog'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
