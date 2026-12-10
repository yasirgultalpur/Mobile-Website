import { AlertCircle, Image as ImageIcon, Loader2, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, RefObject, useEffect, useMemo, useState } from 'react';
import { BRANDS } from '../../data/brands';
import {
  BrandName,
  CameraIslandStyle,
  DeviceCondition,
  PTAStatus,
  Smartphone,
} from '../../types/smartphone';
import { formatPkr, isValidPhoneImageUrl, slugify } from '../../utils/formatters';
import {
  CAMERA_STYLES,
  FieldErrors,
  MAX_COLORS,
  MAX_VARIANTS,
  PhoneFormState,
  VariantDraft,
  getDefaultWarrantyForBrand,
  toColorPickerHex,
} from './adminValidation';

interface SmartphoneFormProps {
  formRef: RefObject<HTMLFormElement | null>;
  editingPhone: Smartphone | null;
  phones: Smartphone[];
  form: PhoneFormState;
  setForm: React.Dispatch<React.SetStateAction<PhoneFormState>>;
  formError: string | null;
  fieldErrors: FieldErrors;
  onClearFieldError: (key: string) => void;
  isBusy: boolean;
  onSubmit: (e: FormEvent) => Promise<void>;
  onClose: () => void;
}

const FORM_SECTIONS = [
  { id: 'form-sec-1', label: '1. Basic Info' },
  { id: 'form-sec-2', label: '2. Prices & PTA' },
  { id: 'form-sec-3', label: '3. RAM & Storage' },
  { id: 'form-sec-4', label: '4. Colors & Images' },
  { id: 'form-sec-5', label: '5. Display & Performance' },
  { id: 'form-sec-6', label: '6. Camera & Battery' },
  { id: 'form-sec-7', label: '7. Connectivity & Build' },
] as const;

function inputBorderClass(hasError: boolean): string {
  return hasError
    ? 'border-red-500 bg-red-50/40 focus:border-red-600'
    : 'border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-[var(--ds-text)] focus:border-[var(--ds-accent)]';
}

function FieldErrorText({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="mt-1 text-xs text-red-700 font-medium" role="alert">
      {error}
    </p>
  );
}

export function SmartphoneForm({
  formRef,
  editingPhone,
  phones,
  form,
  setForm,
  formError,
  fieldErrors,
  onClearFieldError,
  isBusy,
  onSubmit,
  onClose,
}: SmartphoneFormProps) {
  const [previewFailed, setPreviewFailed] = useState(false);

  useEffect(() => {
    setPreviewFailed(false);
  }, [form.imageUrl]);

  const sectionHasError = useMemo(() => {
    const keys = Object.keys(fieldErrors);
    return {
      'form-sec-1': keys.some((k) =>
        ['model', 'releaseDate', 'releaseDateIso', 'warranty', 'popularityRank', 'summary'].includes(k)
      ),
      'form-sec-2': keys.some((k) =>
        ['ptaStatus', 'condition', 'likeNewPricePkr', 'usedPricePkr'].includes(k)
      ),
      'form-sec-3': keys.some(
        (k) =>
          k === 'variants' ||
          k.startsWith('variant.') ||
          k === 'storageType' ||
          k === 'cardSlot'
      ),
      'form-sec-4': keys.some(
        (k) => k === 'colors' || k.startsWith('color.') || k === 'imageUrl'
      ),
      'form-sec-5': keys.some((k) =>
        [
          'screenInches',
          'displayType',
          'resolution',
          'refreshRateHz',
          'peakBrightnessNits',
          'protection',
          'chipset',
          'cpu',
          'gpu',
          'os',
          'antutuScore',
        ].includes(k)
      ),
      'form-sec-6': keys.some((k) =>
        [
          'mainMp',
          'frontMp',
          'rearSetup',
          'rearFeatures',
          'video',
          'frontDetails',
          'batteryMah',
          'wiredChargingW',
          'wirelessChargingW',
          'chargingNote',
        ].includes(k)
      ),
      'form-sec-7': keys.some((k) =>
        [
          'sim',
          'wifi',
          'bluetooth',
          'usb',
          'dimensionsMm',
          'weightG',
          'materials',
          'ipRating',
          'biometrics',
        ].includes(k)
      ),
    } as Record<string, boolean>;
  }, [fieldErrors]);

  const slugPreview = useMemo(() => {
    if (editingPhone) return editingPhone.slug;
    const raw = slugify(`${form.brand}-${form.model}`);
    if (!raw) return `${slugify(form.brand) || 'device'}-model`;
    return phones.some((p) => p.slug === raw) ? `${raw}-XXXX` : raw;
  }, [editingPhone, form.brand, form.model, phones]);

  const primaryVariantDraft =
    form.variants[Math.max(0, Math.min(form.primaryVariantIndex, form.variants.length - 1))];
  const primaryPriceNumeric = Number(primaryVariantDraft?.pricePkr);
  const primaryNonPtaNumeric = Number(primaryVariantDraft?.nonPtaPricePkr);

  const computedRamOptions = useMemo(() => {
    const nums = form.variants
      .map((v) => Math.round(Number(v.ramGb)))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= 128);
    return Array.from(new Set(nums)).sort((a, b) => a - b);
  }, [form.variants]);

  const computedStorageOptions = useMemo(() => {
    const nums = form.variants
      .map((v) => Math.round(Number(v.storageGb)))
      .filter((n) => Number.isFinite(n) && n >= 8 && n <= 4096);
    return Array.from(new Set(nums)).sort((a, b) => a - b);
  }, [form.variants]);

  const updateField = <K extends keyof PhoneFormState>(key: K, value: PhoneFormState[K]) => {
    onClearFieldError(String(key));
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleBrandChange = (nextBrand: BrandName) => {
    onClearFieldError('brand');
    setForm((prev) => {
      const prevDefault = getDefaultWarrantyForBrand(prev.brand);
      const isGenericBrandWarranty =
        prev.warranty.trim() === prevDefault ||
        prev.warranty.trim() === `1 Year Official ${prev.brand} Pakistan Warranty` ||
        prev.warranty.trim() === `1 Year Official ${prev.brand} Warranty`;
      return {
        ...prev,
        brand: nextBrand,
        warranty: isGenericBrandWarranty ? getDefaultWarrantyForBrand(nextBrand) : prev.warranty,
      };
    });
  };

  const handleFrontMpChange = (nextFrontMp: string) => {
    onClearFieldError('frontMp');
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
    onClearFieldError('wiredChargingW');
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
    onClearFieldError(`variant.${index}.${field}`);
    onClearFieldError('variants');
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((variant, idx) =>
        idx === index ? { ...variant, [field]: value } : variant
      ),
    }));
  };

  const addVariantRow = () => {
    onClearFieldError('variants');
    setForm((prev) => {
      if (prev.variants.length >= MAX_VARIANTS) return prev;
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
    onClearFieldError('variants');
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

  const updateColorField = (index: number, field: 'name' | 'hex', value: string) => {
    onClearFieldError(`color.${index}.${field}`);
    onClearFieldError('colors');
    setForm((prev) => ({
      ...prev,
      colors: prev.colors.map((color, idx) =>
        idx === index ? { ...color, [field]: value } : color
      ),
    }));
  };

  const addColorRow = () => {
    onClearFieldError('colors');
    setForm((prev) => {
      if (prev.colors.length >= MAX_COLORS) return prev;
      return {
        ...prev,
        colors: [...prev.colors, { name: 'Silver Titanium', hex: '#94A3B8' }],
      };
    });
  };

  const removeColorRow = (index: number) => {
    onClearFieldError('colors');
    setForm((prev) => {
      if (prev.colors.length <= 1) return prev;
      return {
        ...prev,
        colors: prev.colors.filter((_, idx) => idx !== index),
      };
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const trimmedImageUrl = form.imageUrl.trim();
  const canPreviewImage = Boolean(trimmedImageUrl) && isValidPhoneImageUrl(trimmedImageUrl);

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="mt-6 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 sm:p-6 space-y-6 shadow-xs"
    >
      {/* Form Header */}
      <div className="flex items-start justify-between gap-4 border-b border-[var(--ds-border)] pb-4">
        <div className="min-w-0">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--ds-text)]">
            {editingPhone
              ? `Edit ${editingPhone.brand} ${editingPhone.model}`
              : 'Add New Smartphone Listing'}
          </h2>
          <p className="mt-1 text-xs text-[var(--ds-text-muted)] flex flex-wrap items-center gap-2">
            <span>
              Catalog slug:{' '}
              <code className="font-mono text-[var(--ds-text)] bg-[var(--ds-surface-subtle)] px-1.5 py-0.5 rounded">
                /{slugPreview}
              </code>
            </span>
            {editingPhone && (
              <>
                <span aria-hidden="true">·</span>
                <span>Document ID and slug are locked on existing records</span>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] hover:bg-[var(--ds-surface-subtle)] cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Section Quick-Jump Navigation (Mobile & Desktop) */}
      <nav aria-label="Smartphone form sections" className="-mx-1 px-1 overflow-x-auto">
        <div className="flex items-center gap-1.5 pb-1">
          {FORM_SECTIONS.map((sec) => {
            const hasErr = sectionHasError[sec.id];
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                  hasErr
                    ? 'bg-red-50 border-red-300 text-red-800 hover:bg-red-100/70'
                    : 'bg-[var(--ds-surface-subtle)] border-[var(--ds-border)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)]'
                }`}
              >
                {hasErr && <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />}
                {sec.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Form-Level Validation / Submission Error Summary */}
      {formError && (
        <div
          role="alert"
          className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2.5 text-xs font-medium text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
          <span>{formError}</span>
        </div>
      )}

      {/* 1. Basic Information */}
      <fieldset id="form-sec-1" className="space-y-4 scroll-mt-4">
        <div>
          <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
            1. Basic Information
          </legend>
          <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5">
            Brand classification, model title, release window, warranty, and catalog priority.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="admin-brand" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Brand
            </label>
            <select
              id="admin-brand"
              data-field-key="brand"
              value={form.brand}
              onChange={(e) => handleBrandChange(e.target.value as BrandName)}
              className="w-full h-11 px-3 border border-[var(--ds-border-strong)] rounded-lg text-sm bg-[var(--ds-surface)] text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
            >
              {BRANDS.map((b) => (
                <option key={b.slug} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="admin-model" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Model Name *
            </label>
            <input
              id="admin-model"
              data-field-key="model"
              type="text"
              required
              aria-invalid={Boolean(fieldErrors.model)}
              value={form.model}
              onChange={(e) => updateField('model', e.target.value)}
              placeholder="e.g. Galaxy A35 5G"
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.model)
              )}`}
            />
            <FieldErrorText error={fieldErrors.model} />
          </div>

          <div>
            <label htmlFor="admin-release" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Release Date *
            </label>
            <input
              id="admin-release"
              data-field-key="releaseDate"
              type="text"
              aria-invalid={Boolean(fieldErrors.releaseDate)}
              value={form.releaseDate}
              onChange={(e) => updateField('releaseDate', e.target.value)}
              placeholder="e.g. November 2026"
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.releaseDate)
              )}`}
            />
            <FieldErrorText error={fieldErrors.releaseDate} />
          </div>

          <div>
            <label htmlFor="admin-rank" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Popularity Rank *
            </label>
            <input
              id="admin-rank"
              data-field-key="popularityRank"
              type="number"
              min={1}
              max={10000}
              aria-invalid={Boolean(fieldErrors.popularityRank)}
              value={form.popularityRank}
              onChange={(e) => updateField('popularityRank', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm font-mono tabular-nums ${inputBorderClass(
                Boolean(fieldErrors.popularityRank)
              )}`}
            />
            <FieldErrorText error={fieldErrors.popularityRank} />
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <label htmlFor="admin-warranty" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Warranty Details *
            </label>
            <input
              id="admin-warranty"
              data-field-key="warranty"
              type="text"
              aria-invalid={Boolean(fieldErrors.warranty)}
              value={form.warranty}
              onChange={(e) => updateField('warranty', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.warranty)
              )}`}
            />
            <FieldErrorText error={fieldErrors.warranty} />
          </div>

          <div>
            <label htmlFor="admin-release-iso" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Release ISO (YYYY-MM)
            </label>
            <input
              id="admin-release-iso"
              data-field-key="releaseDateIso"
              type="text"
              aria-invalid={Boolean(fieldErrors.releaseDateIso)}
              value={form.releaseDateIso}
              onChange={(e) => updateField('releaseDateIso', e.target.value)}
              placeholder="e.g. 2026-11"
              className={`w-full h-11 px-3 border rounded-lg text-sm font-mono tabular-nums ${inputBorderClass(
                Boolean(fieldErrors.releaseDateIso)
              )}`}
            />
            <FieldErrorText error={fieldErrors.releaseDateIso} />
          </div>

          <div className="flex items-end">
            <label className="inline-flex items-center gap-2.5 min-h-[44px] px-3 w-full rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] text-xs font-medium text-[var(--ds-text)] cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => updateField('featured', e.target.checked)}
                className="w-4 h-4 accent-[var(--ds-accent)]"
              />
              Featured Flagship Listing
            </label>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 mb-1">
              <label htmlFor="admin-summary" className="block text-xs font-medium text-[var(--ds-text-secondary)]">
                Editorial Summary
              </label>
              <span className="text-[11px] font-mono tabular-nums text-[var(--ds-text-subtle)]">
                {form.summary.length} / 600
              </span>
            </div>
            <textarea
              id="admin-summary"
              data-field-key="summary"
              rows={2}
              aria-invalid={Boolean(fieldErrors.summary)}
              value={form.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              placeholder="Brief hardware highlight summary shown on the specification page (auto-generated if left blank)..."
              className={`w-full p-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.summary)
              )}`}
            />
            <FieldErrorText error={fieldErrors.summary} />
          </div>
        </div>
      </fieldset>

      {/* 2. Pakistani Prices & PTA Status */}
      <fieldset id="form-sec-2" className="space-y-4 pt-5 border-t border-[var(--ds-border)] scroll-mt-4">
        <div>
          <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
            2. Pakistani Prices &amp; PTA Status
          </legend>
          <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5">
            Select Pakistan regulatory status. Catalog headline PKR prices sync automatically from the primary variant in Section 3.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <div>
            <label htmlFor="admin-pta" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              PTA Compliance Status
            </label>
            <select
              id="admin-pta"
              data-field-key="ptaStatus"
              value={form.ptaStatus}
              onChange={(e) => updateField('ptaStatus', e.target.value as PTAStatus)}
              className="w-full h-11 px-3 border border-[var(--ds-border-strong)] rounded-lg text-sm bg-[var(--ds-surface)] text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
            >
              <option value="PTA Approved">PTA Approved</option>
              <option value="Official PTA">Official PTA</option>
              <option value="Non-PTA (Factory Unlocked)">Non-PTA (Factory Unlocked)</option>
            </select>
          </div>

          <div className="px-4 py-3 rounded-lg bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] flex flex-col justify-center">
            <span className="text-xs text-[var(--ds-text-muted)]">Primary Official Price (PKR)</span>
            <span className="mt-0.5 font-mono text-base font-semibold text-[var(--ds-text)] tabular-nums">
              {Number.isFinite(primaryPriceNumeric) && primaryPriceNumeric >= 1000
                ? formatPkr(primaryPriceNumeric)
                : 'Enter in Section 3'}
            </span>
          </div>

          <div className="px-4 py-3 rounded-lg bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] flex flex-col justify-center">
            <span className="text-xs text-[var(--ds-text-muted)]">Primary Non-PTA Price (Optional)</span>
            <span className="mt-0.5 font-mono text-base font-semibold text-[var(--ds-text)] tabular-nums">
              {primaryVariantDraft?.nonPtaPricePkr.trim() &&
              Number.isFinite(primaryNonPtaNumeric) &&
              primaryNonPtaNumeric >= 1000
                ? formatPkr(primaryNonPtaNumeric)
                : 'Not Listed'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start pt-1">
          <div>
            <label htmlFor="admin-condition" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Device Condition (Optional)
            </label>
            <select
              id="admin-condition"
              data-field-key="condition"
              value={form.condition}
              onChange={(e) => updateField('condition', e.target.value as '' | DeviceCondition)}
              className="w-full h-11 px-3 border border-[var(--ds-border-strong)] rounded-lg text-sm bg-[var(--ds-surface)] text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
            >
              <option value="">Not Specified (Standard Official Listing)</option>
              <option value="official-new">Official Box / Brand New</option>
              <option value="imported-like-new">Imported / Like-New</option>
              <option value="used">Used Market</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-like-new-price" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Imported / Like-New PKR (Optional)
            </label>
            <input
              id="admin-like-new-price"
              data-field-key="likeNewPricePkr"
              type="number"
              min={0}
              max={5000000}
              aria-invalid={Boolean(fieldErrors.likeNewPricePkr)}
              value={form.likeNewPricePkr}
              onChange={(e) => updateField('likeNewPricePkr', e.target.value)}
              placeholder="Optional"
              className={`w-full h-11 px-3 border rounded-lg text-sm font-mono tabular-nums ${inputBorderClass(
                Boolean(fieldErrors.likeNewPricePkr)
              )}`}
            />
            <FieldErrorText error={fieldErrors.likeNewPricePkr} />
          </div>

          <div>
            <label htmlFor="admin-used-price" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Used Market PKR (Optional)
            </label>
            <input
              id="admin-used-price"
              data-field-key="usedPricePkr"
              type="number"
              min={0}
              max={5000000}
              aria-invalid={Boolean(fieldErrors.usedPricePkr)}
              value={form.usedPricePkr}
              onChange={(e) => updateField('usedPricePkr', e.target.value)}
              placeholder="Optional"
              className={`w-full h-11 px-3 border rounded-lg text-sm font-mono tabular-nums ${inputBorderClass(
                Boolean(fieldErrors.usedPricePkr)
              )}`}
            />
            <FieldErrorText error={fieldErrors.usedPricePkr} />
          </div>
        </div>
      </fieldset>

      {/* 3. RAM & Storage Variants */}
      <fieldset id="form-sec-3" className="space-y-4 pt-5 border-t border-[var(--ds-border)] scroll-mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
              3. RAM &amp; Storage Variants
            </legend>
            <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5 tabular-nums">
              {form.variants.length} / {MAX_VARIANTS} variants configured · Auto-synced RAM options:{' '}
              {computedRamOptions.length > 0
                ? computedRamOptions.map((r) => `${r}GB`).join(', ')
                : '—'}{' '}
              · Storage:{' '}
              {computedStorageOptions.length > 0
                ? computedStorageOptions.map((s) => `${s}GB`).join(', ')
                : '—'}
            </p>
          </div>

          <button
            type="button"
            disabled={form.variants.length >= MAX_VARIANTS}
            onClick={addVariantRow}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)] border border-[var(--ds-accent-soft-border)] hover:bg-[var(--ds-accent)]/15 disabled:opacity-45 disabled:cursor-not-allowed rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Variant
          </button>
        </div>

        <FieldErrorText error={fieldErrors.variants} />

        <div className="space-y-3">
          {form.variants.map((variant, idx) => (
            <div
              key={idx}
              className="grid grid-cols-2 sm:grid-cols-12 gap-3 items-start p-3 sm:p-3.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] rounded-lg"
            >
              <div className="col-span-2 sm:col-span-2 flex items-center sm:pt-5">
                <label className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-[var(--ds-text)] cursor-pointer">
                  <input
                    type="radio"
                    name="primary-variant"
                    checked={form.primaryVariantIndex === idx}
                    onChange={() => updateField('primaryVariantIndex', idx)}
                    className="w-4 h-4 accent-[var(--ds-accent)]"
                  />
                  Primary
                </label>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor={`variant-ram-${idx}`}
                  className="block text-xs font-medium text-[var(--ds-text-muted)] mb-1"
                >
                  RAM (GB) *
                </label>
                <input
                  id={`variant-ram-${idx}`}
                  data-field-key={`variant.${idx}.ramGb`}
                  type="number"
                  min={1}
                  max={128}
                  required
                  aria-invalid={Boolean(fieldErrors[`variant.${idx}.ramGb`])}
                  value={variant.ramGb}
                  onChange={(e) => updateVariantField(idx, 'ramGb', e.target.value)}
                  className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                    Boolean(fieldErrors[`variant.${idx}.ramGb`])
                  )}`}
                />
                <FieldErrorText error={fieldErrors[`variant.${idx}.ramGb`]} />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor={`variant-storage-${idx}`}
                  className="block text-xs font-medium text-[var(--ds-text-muted)] mb-1"
                >
                  Storage (GB) *
                </label>
                <input
                  id={`variant-storage-${idx}`}
                  data-field-key={`variant.${idx}.storageGb`}
                  type="number"
                  min={8}
                  max={4096}
                  required
                  aria-invalid={Boolean(fieldErrors[`variant.${idx}.storageGb`])}
                  value={variant.storageGb}
                  onChange={(e) => updateVariantField(idx, 'storageGb', e.target.value)}
                  className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                    Boolean(fieldErrors[`variant.${idx}.storageGb`])
                  )}`}
                />
                <FieldErrorText error={fieldErrors[`variant.${idx}.storageGb`]} />
              </div>

              <div className="col-span-2 sm:col-span-3">
                <label
                  htmlFor={`variant-price-${idx}`}
                  className="block text-xs font-medium text-[var(--ds-text-muted)] mb-1"
                >
                  Official Price (PKR) *
                </label>
                <input
                  id={`variant-price-${idx}`}
                  data-field-key={`variant.${idx}.pricePkr`}
                  type="number"
                  min={1000}
                  max={5000000}
                  required
                  aria-invalid={Boolean(fieldErrors[`variant.${idx}.pricePkr`])}
                  value={variant.pricePkr}
                  onChange={(e) => updateVariantField(idx, 'pricePkr', e.target.value)}
                  className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                    Boolean(fieldErrors[`variant.${idx}.pricePkr`])
                  )}`}
                />
                <FieldErrorText error={fieldErrors[`variant.${idx}.pricePkr`]} />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label
                  htmlFor={`variant-nonpta-${idx}`}
                  className="block text-xs font-medium text-[var(--ds-text-muted)] mb-1"
                >
                  Non-PTA PKR
                </label>
                <input
                  id={`variant-nonpta-${idx}`}
                  data-field-key={`variant.${idx}.nonPtaPricePkr`}
                  type="number"
                  min={0}
                  max={5000000}
                  aria-invalid={Boolean(fieldErrors[`variant.${idx}.nonPtaPricePkr`])}
                  value={variant.nonPtaPricePkr}
                  onChange={(e) => updateVariantField(idx, 'nonPtaPricePkr', e.target.value)}
                  placeholder="Optional"
                  className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                    Boolean(fieldErrors[`variant.${idx}.nonPtaPricePkr`])
                  )}`}
                />
                <FieldErrorText error={fieldErrors[`variant.${idx}.nonPtaPricePkr`]} />
              </div>

              <div className="col-span-1 sm:col-span-1 flex justify-end pt-6">
                <button
                  type="button"
                  disabled={form.variants.length <= 1}
                  onClick={() => removeVariantRow(idx)}
                  aria-label={`Remove variant ${idx + 1}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ds-text-muted)] hover:text-red-700 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label htmlFor="admin-storage-type" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Storage Standard *
            </label>
            <input
              id="admin-storage-type"
              data-field-key="storageType"
              type="text"
              aria-invalid={Boolean(fieldErrors.storageType)}
              value={form.storageType}
              onChange={(e) => updateField('storageType', e.target.value)}
              placeholder="e.g. UFS 4.0"
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.storageType)
              )}`}
            />
            <FieldErrorText error={fieldErrors.storageType} />
          </div>

          <div>
            <label htmlFor="admin-cardslot" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Memory Card Slot *
            </label>
            <input
              id="admin-cardslot"
              data-field-key="cardSlot"
              type="text"
              aria-invalid={Boolean(fieldErrors.cardSlot)}
              value={form.cardSlot}
              onChange={(e) => updateField('cardSlot', e.target.value)}
              placeholder="e.g. microSDXC or No"
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.cardSlot)
              )}`}
            />
            <FieldErrorText error={fieldErrors.cardSlot} />
          </div>
        </div>
      </fieldset>

      {/* 4. Colors & Images */}
      <fieldset id="form-sec-4" className="space-y-4 pt-5 border-t border-[var(--ds-border)] scroll-mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
              4. Colors &amp; Images
            </legend>
            <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5 tabular-nums">
              {form.colors.length} / {MAX_COLORS} official color finishes · CSS HEX (#RGB, #RGBA, #RRGGBB, or #RRGGBBAA)
            </p>
          </div>

          <button
            type="button"
            disabled={form.colors.length >= MAX_COLORS}
            onClick={addColorRow}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)] border border-[var(--ds-accent-soft-border)] hover:bg-[var(--ds-accent)]/15 disabled:opacity-45 disabled:cursor-not-allowed rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Color Finish
          </button>
        </div>

        <FieldErrorText error={fieldErrors.colors} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {form.colors.map((color, idx) => (
            <div
              key={idx}
              className="p-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] rounded-lg space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <div className="pt-6 shrink-0">
                  <input
                    type="color"
                    aria-label={`Color picker for finish ${idx + 1}`}
                    value={toColorPickerHex(color.hex)}
                    onChange={(e) => updateColorField(idx, 'hex', e.target.value.toUpperCase())}
                    className="w-11 h-11 p-1 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg cursor-pointer"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`color-name-${idx}`}
                    className="block text-xs font-medium text-[var(--ds-text-muted)] mb-1"
                  >
                    Finish Name *
                  </label>
                  <input
                    id={`color-name-${idx}`}
                    data-field-key={`color.${idx}.name`}
                    type="text"
                    aria-invalid={Boolean(fieldErrors[`color.${idx}.name`])}
                    value={color.name}
                    onChange={(e) => updateColorField(idx, 'name', e.target.value)}
                    placeholder="e.g. Titanium Gray"
                    className={`w-full h-11 px-2.5 border rounded-lg text-xs ${inputBorderClass(
                      Boolean(fieldErrors[`color.${idx}.name`])
                    )}`}
                  />
                  <FieldErrorText error={fieldErrors[`color.${idx}.name`]} />
                </div>

                <div className="w-28 shrink-0">
                  <label
                    htmlFor={`color-hex-${idx}`}
                    className="block text-xs font-medium text-[var(--ds-text-muted)] mb-1"
                  >
                    HEX *
                  </label>
                  <input
                    id={`color-hex-${idx}`}
                    data-field-key={`color.${idx}.hex`}
                    type="text"
                    aria-invalid={Boolean(fieldErrors[`color.${idx}.hex`])}
                    value={color.hex}
                    onChange={(e) => updateColorField(idx, 'hex', e.target.value)}
                    placeholder="#23252A"
                    className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono ${inputBorderClass(
                      Boolean(fieldErrors[`color.${idx}.hex`])
                    )}`}
                  />
                  <FieldErrorText error={fieldErrors[`color.${idx}.hex`]} />
                </div>

                <div className="pt-6 shrink-0">
                  <button
                    type="button"
                    disabled={form.colors.length <= 1}
                    onClick={() => removeColorRow(idx)}
                    aria-label={`Remove color ${idx + 1}`}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ds-text-muted)] hover:text-red-700 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start pt-1">
          <div className="md:col-span-4">
            <label htmlFor="admin-camera-style" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Vector Camera Island Style
            </label>
            <select
              id="admin-camera-style"
              value={form.cameraStyle}
              onChange={(e) => updateField('cameraStyle', e.target.value as CameraIslandStyle)}
              className="w-full h-11 px-3 border border-[var(--ds-border-strong)] rounded-lg text-sm bg-[var(--ds-surface)] text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
            >
              {CAMERA_STYLES.map((cs) => (
                <option key={cs.value} value={cs.value}>
                  {cs.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-6">
            <label htmlFor="admin-image" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Device Image URL (HTTPS or /src/assets/images/)
            </label>
            <input
              id="admin-image"
              data-field-key="imageUrl"
              type="text"
              aria-invalid={Boolean(fieldErrors.imageUrl)}
              value={form.imageUrl}
              onChange={(e) => updateField('imageUrl', e.target.value)}
              placeholder="https://... or /src/assets/images/phone_name.webp"
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.imageUrl)
              )}`}
            />
            <FieldErrorText error={fieldErrors.imageUrl} />
          </div>

          <div className="md:col-span-2 flex items-center md:justify-end">
            <div className="w-20 h-20 rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] flex items-center justify-center overflow-hidden shrink-0">
              {canPreviewImage && !previewFailed ? (
                <img
                  src={trimmedImageUrl}
                  alt={`${form.brand} ${form.model || 'Smartphone'} preview`}
                  referrerPolicy="no-referrer"
                  onError={() => setPreviewFailed(true)}
                  className="w-full h-full object-contain p-1.5"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center px-1 text-[var(--ds-text-subtle)]">
                  <ImageIcon className="w-5 h-5 mb-1" />
                  <span className="text-[10px] leading-tight">
                    {trimmedImageUrl ? 'No preview' : 'Vector'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </fieldset>

      {/* 5. Display & Performance */}
      <fieldset id="form-sec-5" className="space-y-4 pt-5 border-t border-[var(--ds-border)] scroll-mt-4">
        <div>
          <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
            5. Display &amp; Performance
          </legend>
          <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5">
            Screen panel geometry, brightness, glass protection, processor, and OS.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="admin-display-type" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Display Panel Type *
            </label>
            <input
              id="admin-display-type"
              data-field-key="displayType"
              type="text"
              aria-invalid={Boolean(fieldErrors.displayType)}
              value={form.displayType}
              onChange={(e) => updateField('displayType', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.displayType)
              )}`}
            />
            <FieldErrorText error={fieldErrors.displayType} />
          </div>

          <div>
            <label htmlFor="admin-resolution" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Display Resolution *
            </label>
            <input
              id="admin-resolution"
              data-field-key="resolution"
              type="text"
              aria-invalid={Boolean(fieldErrors.resolution)}
              value={form.resolution}
              onChange={(e) => updateField('resolution', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.resolution)
              )}`}
            />
            <FieldErrorText error={fieldErrors.resolution} />
          </div>

          <div>
            <label htmlFor="admin-screen-inches" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Size (&quot;) · Refresh (Hz) · Nits *
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                id="admin-screen-inches"
                data-field-key="screenInches"
                type="number"
                step="0.1"
                min={2}
                max={12}
                aria-label="Screen size in inches"
                aria-invalid={Boolean(fieldErrors.screenInches)}
                value={form.screenInches}
                onChange={(e) => updateField('screenInches', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.screenInches)
                )}`}
              />
              <input
                data-field-key="refreshRateHz"
                type="number"
                min={30}
                max={240}
                aria-label="Refresh rate in Hz"
                aria-invalid={Boolean(fieldErrors.refreshRateHz)}
                value={form.refreshRateHz}
                onChange={(e) => updateField('refreshRateHz', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.refreshRateHz)
                )}`}
              />
              <input
                data-field-key="peakBrightnessNits"
                type="number"
                min={100}
                max={10000}
                aria-label="Peak brightness in nits"
                aria-invalid={Boolean(fieldErrors.peakBrightnessNits)}
                value={form.peakBrightnessNits}
                onChange={(e) => updateField('peakBrightnessNits', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.peakBrightnessNits)
                )}`}
              />
            </div>
            <FieldErrorText
              error={
                fieldErrors.screenInches ??
                fieldErrors.refreshRateHz ??
                fieldErrors.peakBrightnessNits
              }
            />
          </div>

          <div>
            <label htmlFor="admin-protection" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Glass Protection *
            </label>
            <input
              id="admin-protection"
              data-field-key="protection"
              type="text"
              aria-invalid={Boolean(fieldErrors.protection)}
              value={form.protection}
              onChange={(e) => updateField('protection', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.protection)
              )}`}
            />
            <FieldErrorText error={fieldErrors.protection} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="admin-chipset" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Processor / Chipset *
            </label>
            <input
              id="admin-chipset"
              data-field-key="chipset"
              type="text"
              aria-invalid={Boolean(fieldErrors.chipset)}
              value={form.chipset}
              onChange={(e) => updateField('chipset', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.chipset)
              )}`}
            />
            <FieldErrorText error={fieldErrors.chipset} />
          </div>

          <div>
            <label htmlFor="admin-cpu" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              CPU Architecture *
            </label>
            <input
              id="admin-cpu"
              data-field-key="cpu"
              type="text"
              aria-invalid={Boolean(fieldErrors.cpu)}
              value={form.cpu}
              onChange={(e) => updateField('cpu', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.cpu)
              )}`}
            />
            <FieldErrorText error={fieldErrors.cpu} />
          </div>

          <div>
            <label htmlFor="admin-gpu" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              GPU *
            </label>
            <input
              id="admin-gpu"
              data-field-key="gpu"
              type="text"
              aria-invalid={Boolean(fieldErrors.gpu)}
              value={form.gpu}
              onChange={(e) => updateField('gpu', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.gpu)
              )}`}
            />
            <FieldErrorText error={fieldErrors.gpu} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="admin-os" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Operating System *
            </label>
            <input
              id="admin-os"
              data-field-key="os"
              type="text"
              aria-invalid={Boolean(fieldErrors.os)}
              value={form.os}
              onChange={(e) => updateField('os', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.os)
              )}`}
            />
            <FieldErrorText error={fieldErrors.os} />
          </div>

          <div>
            <label htmlFor="admin-antutu" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              AnTuTu v10 (Optional)
            </label>
            <input
              id="admin-antutu"
              data-field-key="antutuScore"
              type="number"
              min={0}
              max={10000000}
              aria-invalid={Boolean(fieldErrors.antutuScore)}
              value={form.antutuScore}
              onChange={(e) => updateField('antutuScore', e.target.value)}
              placeholder="Optional"
              className={`w-full h-11 px-3 border rounded-lg text-sm font-mono tabular-nums ${inputBorderClass(
                Boolean(fieldErrors.antutuScore)
              )}`}
            />
            <FieldErrorText error={fieldErrors.antutuScore} />
          </div>

          <div className="flex items-end">
            <label className="inline-flex items-center gap-2.5 min-h-[44px] px-3 w-full rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] text-xs font-medium text-[var(--ds-text)] cursor-pointer">
              <input
                type="checkbox"
                checked={form.curvedDisplay}
                onChange={(e) => updateField('curvedDisplay', e.target.checked)}
                className="w-4 h-4 accent-[var(--ds-accent)]"
              />
              Curved Edge Display
            </label>
          </div>
        </div>
      </fieldset>

      {/* 6. Camera & Battery */}
      <fieldset id="form-sec-6" className="space-y-4 pt-5 border-t border-[var(--ds-border)] scroll-mt-4">
        <div>
          <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
            6. Camera &amp; Battery
          </legend>
          <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5">
            Rear and front camera specifications, video modes, battery capacity, and charging wattage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="admin-main-mp" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Main (MP) · Front (MP) *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                id="admin-main-mp"
                data-field-key="mainMp"
                type="number"
                min={1}
                max={1000}
                aria-label="Main camera megapixels"
                aria-invalid={Boolean(fieldErrors.mainMp)}
                value={form.mainMp}
                onChange={(e) => updateField('mainMp', e.target.value)}
                className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.mainMp)
                )}`}
              />
              <input
                data-field-key="frontMp"
                type="number"
                min={1}
                max={200}
                aria-label="Front camera megapixels"
                aria-invalid={Boolean(fieldErrors.frontMp)}
                value={form.frontMp}
                onChange={(e) => handleFrontMpChange(e.target.value)}
                className={`w-full h-11 px-2.5 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.frontMp)
                )}`}
              />
            </div>
            <FieldErrorText error={fieldErrors.mainMp ?? fieldErrors.frontMp} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="admin-rear-setup" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Rear Camera Setup *
            </label>
            <input
              id="admin-rear-setup"
              data-field-key="rearSetup"
              type="text"
              aria-invalid={Boolean(fieldErrors.rearSetup)}
              value={form.rearSetup}
              onChange={(e) => updateField('rearSetup', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.rearSetup)
              )}`}
            />
            <FieldErrorText error={fieldErrors.rearSetup} />
          </div>

          <div>
            <label htmlFor="admin-front-details" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Front Camera Details *
            </label>
            <input
              id="admin-front-details"
              data-field-key="frontDetails"
              type="text"
              aria-invalid={Boolean(fieldErrors.frontDetails)}
              value={form.frontDetails}
              onChange={(e) => updateField('frontDetails', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.frontDetails)
              )}`}
            />
            <FieldErrorText error={fieldErrors.frontDetails} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="admin-rear-features" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Camera Features *
            </label>
            <input
              id="admin-rear-features"
              data-field-key="rearFeatures"
              type="text"
              aria-invalid={Boolean(fieldErrors.rearFeatures)}
              value={form.rearFeatures}
              onChange={(e) => updateField('rearFeatures', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.rearFeatures)
              )}`}
            />
            <FieldErrorText error={fieldErrors.rearFeatures} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="admin-video" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Rear Video Recording *
            </label>
            <input
              id="admin-video"
              data-field-key="video"
              type="text"
              aria-invalid={Boolean(fieldErrors.video)}
              value={form.video}
              onChange={(e) => updateField('video', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.video)
              )}`}
            />
            <FieldErrorText error={fieldErrors.video} />
          </div>

          <div>
            <label htmlFor="admin-battery-mah" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Battery (mAh) · Wired (W) · Wireless (W)
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                id="admin-battery-mah"
                data-field-key="batteryMah"
                type="number"
                min={500}
                max={25000}
                aria-label="Battery mAh"
                aria-invalid={Boolean(fieldErrors.batteryMah)}
                value={form.batteryMah}
                onChange={(e) => updateField('batteryMah', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.batteryMah)
                )}`}
              />
              <input
                data-field-key="wiredChargingW"
                type="number"
                min={1}
                max={500}
                aria-label="Wired charging watts"
                aria-invalid={Boolean(fieldErrors.wiredChargingW)}
                value={form.wiredChargingW}
                onChange={(e) => handleWiredChargingChange(e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.wiredChargingW)
                )}`}
              />
              <input
                data-field-key="wirelessChargingW"
                type="number"
                min={0}
                max={200}
                aria-label="Wireless charging watts"
                aria-invalid={Boolean(fieldErrors.wirelessChargingW)}
                value={form.wirelessChargingW}
                onChange={(e) => updateField('wirelessChargingW', e.target.value)}
                placeholder="—"
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.wirelessChargingW)
                )}`}
              />
            </div>
            <FieldErrorText
              error={
                fieldErrors.batteryMah ??
                fieldErrors.wiredChargingW ??
                fieldErrors.wirelessChargingW
              }
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label htmlFor="admin-charging-note" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Charging Benchmark Note *
            </label>
            <input
              id="admin-charging-note"
              data-field-key="chargingNote"
              type="text"
              aria-invalid={Boolean(fieldErrors.chargingNote)}
              value={form.chargingNote}
              onChange={(e) => updateField('chargingNote', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.chargingNote)
              )}`}
            />
            <FieldErrorText error={fieldErrors.chargingNote} />
          </div>
        </div>
      </fieldset>

      {/* 7. Connectivity & Build */}
      <fieldset id="form-sec-7" className="space-y-4 pt-5 border-t border-[var(--ds-border)] scroll-mt-4">
        <div>
          <legend className="font-display text-sm font-semibold text-[var(--ds-text)]">
            7. Connectivity &amp; Build
          </legend>
          <p className="text-xs text-[var(--ds-text-subtle)] mt-0.5">
            5G/4G radio, SIM trays, wireless standards, chassis dimensions, IP protection, and biometrics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="admin-network" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Network Support
            </label>
            <select
              id="admin-network"
              value={form.network}
              onChange={(e) => updateField('network', e.target.value as '5G' | '4G LTE')}
              className="w-full h-11 px-3 border border-[var(--ds-border-strong)] rounded-lg text-sm bg-[var(--ds-surface)] text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
            >
              <option value="5G">5G</option>
              <option value="4G LTE">4G LTE</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-sim" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              SIM Configuration *
            </label>
            <input
              id="admin-sim"
              data-field-key="sim"
              type="text"
              aria-invalid={Boolean(fieldErrors.sim)}
              value={form.sim}
              onChange={(e) => updateField('sim', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.sim)
              )}`}
            />
            <FieldErrorText error={fieldErrors.sim} />
          </div>

          <div>
            <label htmlFor="admin-wifi" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Wi-Fi · Bluetooth *
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <input
                id="admin-wifi"
                data-field-key="wifi"
                type="text"
                aria-label="Wi-Fi standard"
                aria-invalid={Boolean(fieldErrors.wifi)}
                value={form.wifi}
                onChange={(e) => updateField('wifi', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs ${inputBorderClass(
                  Boolean(fieldErrors.wifi)
                )}`}
              />
              <input
                data-field-key="bluetooth"
                type="text"
                aria-label="Bluetooth version"
                aria-invalid={Boolean(fieldErrors.bluetooth)}
                value={form.bluetooth}
                onChange={(e) => updateField('bluetooth', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono ${inputBorderClass(
                  Boolean(fieldErrors.bluetooth)
                )}`}
              />
            </div>
            <FieldErrorText error={fieldErrors.wifi ?? fieldErrors.bluetooth} />
          </div>

          <div>
            <label htmlFor="admin-usb" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              USB Port *
            </label>
            <input
              id="admin-usb"
              data-field-key="usb"
              type="text"
              aria-invalid={Boolean(fieldErrors.usb)}
              value={form.usb}
              onChange={(e) => updateField('usb', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.usb)
              )}`}
            />
            <FieldErrorText error={fieldErrors.usb} />
          </div>

          <div>
            <label htmlFor="admin-dimensions" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Dimensions (mm) · Weight (g) *
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                id="admin-dimensions"
                data-field-key="dimensionsMm"
                type="text"
                aria-label="Dimensions in mm"
                aria-invalid={Boolean(fieldErrors.dimensionsMm)}
                value={form.dimensionsMm}
                onChange={(e) => updateField('dimensionsMm', e.target.value)}
                className={`col-span-2 w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.dimensionsMm)
                )}`}
              />
              <input
                data-field-key="weightG"
                type="number"
                min={50}
                max={1000}
                aria-label="Weight in grams"
                aria-invalid={Boolean(fieldErrors.weightG)}
                value={form.weightG}
                onChange={(e) => updateField('weightG', e.target.value)}
                className={`w-full h-11 px-2 border rounded-lg text-xs font-mono tabular-nums ${inputBorderClass(
                  Boolean(fieldErrors.weightG)
                )}`}
              />
            </div>
            <FieldErrorText error={fieldErrors.dimensionsMm ?? fieldErrors.weightG} />
          </div>

          <div>
            <label htmlFor="admin-materials" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Build Materials *
            </label>
            <input
              id="admin-materials"
              data-field-key="materials"
              type="text"
              aria-invalid={Boolean(fieldErrors.materials)}
              value={form.materials}
              onChange={(e) => updateField('materials', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.materials)
              )}`}
            />
            <FieldErrorText error={fieldErrors.materials} />
          </div>

          <div>
            <label htmlFor="admin-ip" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              IP Rating *
            </label>
            <input
              id="admin-ip"
              data-field-key="ipRating"
              type="text"
              aria-invalid={Boolean(fieldErrors.ipRating)}
              value={form.ipRating}
              onChange={(e) => updateField('ipRating', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.ipRating)
              )}`}
            />
            <FieldErrorText error={fieldErrors.ipRating} />
          </div>

          <div>
            <label htmlFor="admin-biometrics" className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1">
              Biometrics *
            </label>
            <input
              id="admin-biometrics"
              data-field-key="biometrics"
              type="text"
              aria-invalid={Boolean(fieldErrors.biometrics)}
              value={form.biometrics}
              onChange={(e) => updateField('biometrics', e.target.value)}
              className={`w-full h-11 px-3 border rounded-lg text-sm ${inputBorderClass(
                Boolean(fieldErrors.biometrics)
              )}`}
            />
            <FieldErrorText error={fieldErrors.biometrics} />
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <label className="inline-flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] text-xs font-medium text-[var(--ds-text)] cursor-pointer">
              <input
                type="checkbox"
                checked={form.nfc}
                onChange={(e) => updateField('nfc', e.target.checked)}
                className="w-4 h-4 accent-[var(--ds-accent)]"
              />
              NFC Enabled
            </label>
          </div>
        </div>
      </fieldset>

      {/* Form Actions Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--ds-border)]">
        <p className="text-xs text-[var(--ds-text-subtle)] tabular-nums">
          {form.variants.length} variants · {form.colors.length} finishes ready to publish
        </p>
        <div className="flex items-center gap-2.5 ml-auto">
          <button
            type="button"
            disabled={isBusy}
            onClick={onClose}
            className="px-4 min-h-[44px] text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] disabled:opacity-50 cursor-pointer rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isBusy}
            className="px-5 min-h-[44px] text-xs font-medium text-white [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] shadow-sm disabled:opacity-50 rounded-lg inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 transition-all"
          >
            {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            {editingPhone ? 'Save Changes' : 'Save Smartphone'}
          </button>
        </div>
      </div>
    </form>
  );
}
