import { User } from 'firebase/auth';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { BRANDS } from '../../data/brands';
import { MEDIA_UPDATED_EVENT, imageMediaRepository } from '../../services/imageMediaRepository';
import {
  BrandSlug,
  DiscoverySourceRef,
  ImageSourceType,
  ImageViewAngle,
  PhoneImageAsset,
  PhoneImageDiscoveryCandidate,
  Smartphone,
} from '../../types/smartphone';
import { isValidPhoneImageUrl, sanitizeImageUrl } from '../../utils/formatters';

interface ImageManagementPanelProps {
  authUser: User | null;
  phones: Smartphone[];
  isBusy: boolean;
  onSavePhone: (phone: Smartphone) => Promise<'firestore' | 'local-directory' | void>;
  onStatusMessage: (message: string) => void;
  onErrorMessage: (message: string) => void;
}

type CoverageFilter = 'all' | 'missing' | 'has-image';

interface PendingPrimaryReplacement {
  targetPhone: Smartphone;
  asset: PhoneImageAsset;
  candidateIdToRemove?: string;
}

const VIEW_ANGLE_OPTIONS: { value: ImageViewAngle; label: string }[] = [
  { value: 'hero', label: 'Hero Studio' },
  { value: 'front', label: 'Front Display' },
  { value: 'rear', label: 'Rear Camera' },
  { value: 'side', label: 'Side Profile' },
  { value: 'color-variant', label: 'Color Variant' },
];

const SOURCE_TYPE_OPTIONS: { value: ImageSourceType; label: string }[] = [
  { value: 'official-manufacturer', label: 'Official Manufacturer Site' },
  { value: 'official-press', label: 'Official Press / Newsroom' },
  { value: 'authorized-distributor', label: 'Authorized Distributor' },
  { value: 'local-verified', label: 'Bundled Local WebP Asset' },
];

function formatSourceTypeLabel(sourceType: ImageSourceType): string {
  switch (sourceType) {
    case 'official-manufacturer':
      return 'Official Manufacturer';
    case 'official-press':
      return 'Official Pressroom';
    case 'authorized-distributor':
      return 'Authorized Distributor';
    case 'local-verified':
      return 'Bundled Studio Asset';
  }
}

function CandidatePreviewThumb({
  url,
  alt,
  onMeasured,
}: {
  url: string;
  alt: string;
  onMeasured?: (dims: { width: number; height: number } | null) => void;
}) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [dims, setDims] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    setStatus('loading');
    setDims(null);
  }, [url]);

  return (
    <div className="relative aspect-[4/3] w-full rounded-lg border border-[#E2E8F0] bg-white overflow-hidden flex items-center justify-center">
      {status === 'error' ? (
        <div className="p-3 text-center text-xs text-red-700">
          Preview failed to load in browser
        </div>
      ) : (
        <img
          src={url}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={(e) => {
            const img = e.currentTarget;
            const measured = {
              width: img.naturalWidth,
              height: img.naturalHeight,
            };
            setDims(measured);
            setStatus('loaded');
            onMeasured?.(measured);
          }}
          onError={() => {
            setStatus('error');
            setDims(null);
            onMeasured?.(null);
          }}
          className={`w-full h-full ${
            url.startsWith('/src/assets/images/') ? 'object-cover' : 'object-contain p-2'
          }`}
        />
      )}
      {dims && (
        <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-[#0F172A]/85 text-white text-[10px] font-mono tabular-nums rounded">
          {dims.width}×{dims.height}
        </span>
      )}
    </div>
  );
}

export function ImageManagementPanel({
  authUser,
  phones,
  isBusy,
  onSavePhone,
  onStatusMessage,
  onErrorMessage,
}: ImageManagementPanelProps) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [brandFilter, setBrandFilter] = useState<BrandSlug | 'all'>('all');
  const [coverageFilter, setCoverageFilter] = useState<CoverageFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhoneId, setSelectedPhoneId] = useState<string>(() => phones[0]?.id ?? '');

  const [mediaVersion, setMediaVersion] = useState(0);
  const [targetColor, setTargetColor] = useState<string>('all');
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoveryError, setDiscoveryError] = useState<string | null>(null);
  const [unavailableReason, setUnavailableReason] = useState<string | null>(null);
  const [groundingSources, setGroundingSources] = useState<DiscoverySourceRef[]>([]);
  const [candidatesByPhone, setCandidatesByPhone] = useState<
    Record<string, PhoneImageDiscoveryCandidate[]>
  >({});
  const [measuredDims, setMeasuredDims] = useState<
    Record<string, { width: number; height: number } | null>
  >({});

  // Manual URL form state
  const [manualUrl, setManualUrl] = useState('');
  const [manualViewAngle, setManualViewAngle] = useState<ImageViewAngle>('hero');
  const [manualColorName, setManualColorName] = useState('');
  const [manualSourcePageUrl, setManualSourcePageUrl] = useState('');
  const [manualSourceType, setManualSourceType] = useState<ImageSourceType>('official-manufacturer');
  const [manualAttribution, setManualAttribution] = useState('');
  const [manualPermissionNote, setManualPermissionNote] = useState(
    'External official HTTPS reference; verify brand press terms before re-hosting.'
  );
  const [manualFormError, setManualFormError] = useState<string | null>(null);
  const [manualPreviewDims, setManualPreviewDims] = useState<{
    width: number;
    height: number;
  } | null>(null);

  const [pendingReplace, setPendingReplace] = useState<PendingPrimaryReplacement | null>(null);
  const [isSavingMedia, setIsSavingMedia] = useState(false);

  useEffect(() => {
    const refresh = () => setMediaVersion((v) => v + 1);
    window.addEventListener(MEDIA_UPDATED_EVENT, refresh);
    return () => window.removeEventListener(MEDIA_UPDATED_EVENT, refresh);
  }, []);

  const coverageSummary = useMemo(() => {
    void mediaVersion;
    let withPrimary = 0;
    for (const p of phones) {
      if (imageMediaRepository.getPrimaryProductImageUrl(p)) {
        withPrimary += 1;
      }
    }
    return {
      total: phones.length,
      withPrimary,
      missing: Math.max(0, phones.length - withPrimary),
    };
  }, [phones, mediaVersion]);

  const filteredPhones = useMemo(() => {
    void mediaVersion;
    const q = searchQuery.trim().toLowerCase();
    return phones.filter((phone) => {
      if (brandFilter !== 'all' && phone.brandSlug !== brandFilter) return false;
      const hasPrimary = Boolean(imageMediaRepository.getPrimaryProductImageUrl(phone));
      if (coverageFilter === 'missing' && hasPrimary) return false;
      if (coverageFilter === 'has-image' && !hasPrimary) return false;
      if (!q) return true;
      return (
        phone.brand.toLowerCase().includes(q) ||
        phone.model.toLowerCase().includes(q) ||
        phone.slug.toLowerCase().includes(q)
      );
    });
  }, [phones, brandFilter, coverageFilter, searchQuery, mediaVersion]);

  const selectedPhone = useMemo(
    () =>
      phones.find((p) => p.id === selectedPhoneId) ??
      filteredPhones[0] ??
      phones[0] ??
      null,
    [phones, filteredPhones, selectedPhoneId]
  );

  useEffect(() => {
    if (selectedPhone && selectedPhone.id !== selectedPhoneId) {
      setSelectedPhoneId(selectedPhone.id);
    }
  }, [selectedPhone, selectedPhoneId]);

  useEffect(() => {
    setTargetColor('all');
    setDiscoveryError(null);
    setUnavailableReason(null);
    setPendingReplace(null);
    setManualFormError(null);
    setManualPreviewDims(null);
    if (selectedPhone) {
      setManualAttribution(`${selectedPhone.brand} Official Product Page`);
      setManualColorName(selectedPhone.colors[0]?.name ?? '');
    }
  }, [selectedPhone?.id]);

  const storedAssets = useMemo(() => {
    if (!selectedPhone) return [];
    void mediaVersion;
    return imageMediaRepository.getPhoneAssets(selectedPhone.id);
  }, [selectedPhone, mediaVersion]);

  const currentCandidates = selectedPhone ? candidatesByPhone[selectedPhone.id] ?? [] : [];
  const selectedPrimaryUrl = selectedPhone ? sanitizeImageUrl(selectedPhone.imageUrl) : undefined;

  const commitPrimaryImage = async (
    phone: Smartphone,
    asset: PhoneImageAsset,
    candidateIdToRemove?: string
  ) => {
    setIsSavingMedia(true);
    try {
      imageMediaRepository.upsertAsset(phone.id, { ...asset, status: 'approved' });
      const saveTarget = await onSavePhone({
        ...phone,
        imageUrl: asset.url,
      });
      if (candidateIdToRemove) {
        setCandidatesByPhone((prev) => ({
          ...prev,
          [phone.id]: (prev[phone.id] ?? []).filter((c) => c.candidateId !== candidateIdToRemove),
        }));
      }
      setPendingReplace(null);
      const storageLabel =
        saveTarget === 'local-directory' ? 'Local Pakistan Directory' : 'active catalog';
      onStatusMessage(
        `Approved primary product photo for ${phone.brand} ${phone.model} (${storageLabel}).`
      );
    } catch (err) {
      onErrorMessage(
        err instanceof Error ? err.message : 'Unable to save primary product image.'
      );
    } finally {
      setIsSavingMedia(false);
    }
  };

  const requestPrimaryImageApproval = (
    phone: Smartphone,
    asset: PhoneImageAsset,
    candidateIdToRemove?: string
  ) => {
    const existingPrimary = sanitizeImageUrl(phone.imageUrl);
    if (existingPrimary && existingPrimary !== asset.url) {
      setPendingReplace({
        targetPhone: phone,
        asset,
        candidateIdToRemove,
      });
      return;
    }
    void commitPrimaryImage(phone, asset, candidateIdToRemove);
  };

  const handleClearPrimaryImage = async (phone: Smartphone) => {
    if (!sanitizeImageUrl(phone.imageUrl)) return;
    setIsSavingMedia(true);
    try {
      await onSavePhone({
        ...phone,
        imageUrl: undefined,
      });
      onStatusMessage(
        `Cleared primary photo for ${phone.brand} ${phone.model}; vector hardware render will display instead.`
      );
    } catch (err) {
      onErrorMessage(
        err instanceof Error ? err.message : 'Unable to clear primary product image.'
      );
    } finally {
      setIsSavingMedia(false);
    }
  };

  const handleDiscoverImages = async () => {
    if (!selectedPhone || isDiscovering) return;

    if (!authUser) {
      setDiscoveryError(
        'Administrator Firebase sign-in is required before calling official image discovery.'
      );
      return;
    }

    setDiscoveryError(null);
    setUnavailableReason(null);
    setIsDiscovering(true);

    try {
      const idToken = await authUser.getIdToken();
      const response = await fetch('/api/admin/discover-images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          phoneId: selectedPhone.id,
          brand: selectedPhone.brand,
          model: selectedPhone.model,
          colorName: targetColor === 'all' ? undefined : targetColor,
          colors: selectedPhone.colors.map((c) => c.name),
        }),
      });

      const data = (await response.json()) as {
        candidates?: PhoneImageDiscoveryCandidate[];
        groundingSources?: DiscoverySourceRef[];
        unavailableReason?: string;
        error?: string;
      };

      if (!response.ok) {
        setDiscoveryError(data.error || `Image discovery failed (HTTP ${response.status}).`);
        return;
      }

      const incoming = Array.isArray(data.candidates) ? data.candidates : [];
      setGroundingSources(Array.isArray(data.groundingSources) ? data.groundingSources : []);
      setCandidatesByPhone((prev) => ({
        ...prev,
        [selectedPhone.id]: incoming,
      }));

      if (incoming.length === 0) {
        setUnavailableReason(
          data.unavailableReason ||
            'No verifiable direct official product image URL could be confirmed from search results. Try adding a verified HTTPS URL manually below.'
        );
      }
    } catch (err) {
      setDiscoveryError(
        err instanceof Error
          ? err.message
          : 'Unable to reach /api/admin/discover-images.'
      );
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleManualSubmit = (e: FormEvent, setAsPrimary: boolean) => {
    e.preventDefault();
    if (!selectedPhone) return;

    const cleanUrl = sanitizeImageUrl(manualUrl);
    if (!cleanUrl) {
      setManualFormError(
        'Enter a valid https:// image URL or approved /src/assets/images/... WebP path.'
      );
      return;
    }

    const cleanSourceUrl = manualSourcePageUrl.trim();
    if (cleanSourceUrl && !/^https:\/\//i.test(cleanSourceUrl)) {
      setManualFormError('Source page URL must start with https://');
      return;
    }

    setManualFormError(null);
    const asset: PhoneImageAsset = {
      assetId: `manual-${selectedPhone.id}-${Date.now()}`,
      url: cleanUrl,
      viewAngle: manualViewAngle,
      ...(manualColorName.trim() ? { colorName: manualColorName.trim() } : {}),
      ...(cleanSourceUrl ? { sourcePageUrl: cleanSourceUrl } : {}),
      sourceType: manualSourceType,
      attribution: manualAttribution.trim() || `${selectedPhone.brand} Official Source`,
      permissionNote:
        manualPermissionNote.trim() ||
        'Admin-verified external HTTPS reference (not re-hosted).',
      status: 'approved',
      ...(manualPreviewDims ? { width: manualPreviewDims.width, height: manualPreviewDims.height } : {}),
      verifiedAt: new Date().toISOString().slice(0, 10),
    };

    if (setAsPrimary) {
      requestPrimaryImageApproval(selectedPhone, asset);
      setManualUrl('');
      return;
    }

    imageMediaRepository.upsertAsset(selectedPhone.id, asset);
    setManualUrl('');
    onStatusMessage(
      `Added ${manualViewAngle} gallery view for ${selectedPhone.brand} ${selectedPhone.model}.`
    );
  };

  const manualPreviewSafeUrl = sanitizeImageUrl(manualUrl);

  return (
    <section
      aria-labelledby="image-management-heading"
      className="mt-6 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden shadow-xs"
    >
      {/* Panel Header */}
      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[var(--ds-text)]">
            <ImageIcon className="w-4 h-4 text-[var(--ds-accent)] shrink-0" />
            <h2 id="image-management-heading">
              Official Product Image Discovery &amp; Media Review
            </h2>
            <span className="text-xs font-mono tabular-nums font-medium text-[var(--ds-accent-text)]">
              · {coverageSummary.withPrimary} / {coverageSummary.total} with photo ·{' '}
              <span className={coverageSummary.missing > 0 ? 'text-amber-700' : 'text-[var(--ds-accent-text)]'}>
                {coverageSummary.missing} missing
              </span>
            </span>
          </div>
          <p className="text-xs text-[var(--ds-text-muted)] leading-relaxed max-w-3xl">
            Discover official manufacturer, pressroom, or authorized distributor product shots
            across all {BRANDS.length} brands and {phones.length} models. Existing approved photos
            are never replaced without explicit confirmation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPanelOpen((prev) => !prev)}
          aria-expanded={panelOpen}
          className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-[var(--ds-text)] bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] hover:border-[var(--ds-accent)] rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors"
        >
          <span>{panelOpen ? 'Hide Media Manager' : 'Manage Product Images'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${panelOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {panelOpen && (
        <div className="border-t border-[var(--ds-border)] bg-[var(--ds-surface-subtle)]/50 p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Catalog Filter & Model Selector */}
            <div className="lg:col-span-4 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--ds-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Filter ${phones.length} models...`}
                  aria-label="Filter models for image review"
                  className="w-full h-11 pl-9 pr-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value as BrandSlug | 'all')}
                  aria-label="Filter image manager by brand"
                  className="h-11 px-2.5 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                >
                  <option value="all">All Brands ({BRANDS.length})</option>
                  {BRANDS.map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.name}
                    </option>
                  ))}
                </select>

                <select
                  value={coverageFilter}
                  onChange={(e) => setCoverageFilter(e.target.value as CoverageFilter)}
                  aria-label="Filter by image coverage status"
                  className="h-11 px-2.5 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                >
                  <option value="all">All Status ({phones.length})</option>
                  <option value="missing">Missing Photo ({coverageSummary.missing})</option>
                  <option value="has-image">Has Photo ({coverageSummary.withPrimary})</option>
                </select>
              </div>

              <div className="text-[11px] font-mono text-[var(--ds-text-subtle)] flex items-center justify-between">
                <span>Showing {filteredPhones.length} models</span>
                {(brandFilter !== 'all' || coverageFilter !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setBrandFilter('all');
                      setCoverageFilter('all');
                      setSearchQuery('');
                    }}
                    className="text-[var(--ds-accent-text)] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div
                role="listbox"
                aria-label="Select smartphone to manage product images"
                className="max-h-[420px] overflow-y-auto divide-y divide-[var(--ds-border)] border border-[var(--ds-border)] rounded-lg"
              >
                {filteredPhones.map((phone) => {
                  const isSelected = selectedPhone?.id === phone.id;
                  const safeThumb = imageMediaRepository.getPrimaryProductImageUrl(phone);
                  return (
                    <button
                      key={phone.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedPhoneId(phone.id)}
                      className={`w-full text-left px-3 py-2.5 min-h-[48px] flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[var(--ds-accent-soft)] text-[var(--ds-text)]'
                          : 'bg-[var(--ds-surface)] hover:bg-[var(--ds-surface-subtle)] text-[var(--ds-text-secondary)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-10 h-10 rounded-md border border-[var(--ds-border)] overflow-hidden shrink-0 flex items-center justify-center ${safeThumb?.startsWith('/src/assets/images/') ? 'bg-[var(--ds-surface-subtle)]' : 'bg-[var(--ds-surface)]'}`}>
                          {safeThumb ? (
                            <img
                              src={safeThumb}
                              alt=""
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${safeThumb.startsWith('/src/assets/images/') ? 'object-cover' : 'object-contain p-0.5'}`}
                            />
                          ) : (
                            <ImageIcon className="w-4 h-4 text-[var(--ds-text-subtle)]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[var(--ds-text)] truncate">
                            {phone.brand} {phone.model}
                          </div>
                          <div className="text-[11px] text-[var(--ds-text-subtle)] truncate">
                            {phone.colors.length} color{phone.colors.length === 1 ? '' : 's'} ·{' '}
                            <span className={safeThumb ? 'text-[var(--ds-accent-text)]' : 'text-amber-700'}>
                              {safeThumb ? 'Approved photo' : 'Unavailable'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
                {filteredPhones.length === 0 && (
                  <div className="p-4 text-center text-xs text-[var(--ds-text-subtle)]">
                    No models match the active filters.
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Selected Phone Media Workspace */}
            {selectedPhone && (
              <div className="lg:col-span-8 space-y-4">
                {/* Current Primary Photo & Metadata */}
                <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--ds-border)]">
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--ds-text)]">
                        {selectedPhone.brand} {selectedPhone.model}
                      </h3>
                      <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
                        Available finishes:{' '}
                        {selectedPhone.colors.map((c) => c.name).join(' · ') || 'Standard'}
                      </p>
                    </div>
                    {selectedPrimaryUrl && (
                      <button
                        type="button"
                        disabled={isBusy || isSavingMedia}
                        onClick={() => handleClearPrimaryImage(selectedPhone)}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[40px] text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap self-start sm:self-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Clear Primary Photo
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-5">
                      {selectedPrimaryUrl ? (
                        <CandidatePreviewThumb
                          url={selectedPrimaryUrl}
                          alt={`${selectedPhone.brand} ${selectedPhone.model} current primary photo`}
                        />
                      ) : (
                        <div className="aspect-[4/3] w-full rounded-lg border border-dashed border-[var(--ds-border-strong)] bg-[var(--ds-surface-subtle)] flex flex-col items-center justify-center p-4 text-center">
                          <ImageIcon className="w-6 h-6 text-[var(--ds-text-subtle)] mb-2" />
                          <span className="text-xs font-medium text-[var(--ds-text-secondary)]">
                            Official Photo Unavailable
                          </span>
                          <span className="text-[11px] text-[var(--ds-text-subtle)] mt-1">
                            Public cards currently display DialSpecs&apos;s hardware spec render.
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-7 space-y-2.5 text-xs">
                      <div className="font-semibold text-[var(--ds-text)]">
                        Approved Gallery Views ({storedAssets.filter((a) => a.status === 'approved').length})
                      </div>
                      {storedAssets.length === 0 ? (
                        <p className="text-[var(--ds-text-muted)] leading-relaxed">
                          No gallery entries stored yet for this model. Run Official Image Discovery
                          or enter a verified official HTTPS URL below.
                        </p>
                      ) : (
                        <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                          {storedAssets.map((asset) => {
                            const isPrimary = selectedPrimaryUrl === asset.url;
                            return (
                              <div
                                key={asset.assetId}
                                className="p-2.5 rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] flex items-center justify-between gap-2.5"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={asset.url}
                                    alt={`${selectedPhone.model} ${asset.viewAngle}`}
                                    referrerPolicy="no-referrer"
                                    className="w-12 h-10 rounded border border-[var(--ds-border)] bg-[var(--ds-surface)] object-contain shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <div className="font-medium text-[var(--ds-text)] truncate">
                                      {asset.viewAngle}
                                      {asset.colorName ? ` · ${asset.colorName}` : ''}
                                      {isPrimary ? ' · Primary' : ''}
                                    </div>
                                    <div className="text-[11px] text-[var(--ds-text-muted)] truncate">
                                      {formatSourceTypeLabel(asset.sourceType)} · {asset.attribution}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  {!isPrimary && (
                                    <button
                                      type="button"
                                      disabled={isBusy || isSavingMedia}
                                      onClick={() =>
                                        requestPrimaryImageApproval(selectedPhone, asset)
                                      }
                                      className="px-2.5 min-h-[36px] text-[11px] font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] disabled:opacity-50 rounded-md cursor-pointer whitespace-nowrap transition-colors"
                                    >
                                      Set Primary
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    disabled={isBusy || isSavingMedia}
                                    onClick={() => {
                                      imageMediaRepository.removeAsset(
                                        selectedPhone.id,
                                        asset.assetId
                                      );
                                      onStatusMessage(
                                        `Removed ${asset.viewAngle} gallery asset from ${selectedPhone.model}.`
                                      );
                                    }}
                                    aria-label={`Remove ${asset.viewAngle} gallery asset`}
                                    className="inline-flex items-center justify-center w-9 h-9 text-[var(--ds-text-muted)] hover:text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Explicit Primary Photo Replacement Confirmation Prompt */}
                  {pendingReplace && pendingReplace.targetPhone.id === selectedPhone.id && (
                    <div
                      role="alertdialog"
                      aria-labelledby="confirm-replace-photo-title"
                      className="mt-4 p-4 rounded-xl border border-amber-300 bg-amber-50 space-y-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                        <div className="text-xs text-amber-950 space-y-1">
                          <div id="confirm-replace-photo-title" className="font-semibold">
                            Confirm Replacement of Existing Approved Primary Photo
                          </div>
                          <p className="leading-relaxed">
                            {selectedPhone.brand} {selectedPhone.model} already has an approved
                            primary image. Confirming below will replace the primary card thumbnail
                            with the new {pendingReplace.asset.viewAngle} photo while keeping
                            approved gallery assets intact.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          disabled={isSavingMedia}
                          onClick={() => setPendingReplace(null)}
                          className="px-3.5 min-h-[40px] text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg cursor-pointer"
                        >
                          Keep Existing Photo
                        </button>
                        <button
                          type="button"
                          disabled={isSavingMedia}
                          onClick={() =>
                            void commitPrimaryImage(
                              pendingReplace.targetPhone,
                              pendingReplace.asset,
                              pendingReplace.candidateIdToRemove
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-4 min-h-[40px] text-xs font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg cursor-pointer transition-colors"
                        >
                          {isSavingMedia && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                          Confirm Replace Primary Photo
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Official Image Discovery Controls */}
                <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 sm:p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--ds-text)] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[var(--ds-accent)]" />
                        AI-Assisted Official Image Discovery
                      </h4>
                      <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
                        Searches official brand sites, pressrooms, and authorized distributors for{' '}
                        {selectedPhone.brand} {selectedPhone.model}.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={targetColor}
                        onChange={(e) => setTargetColor(e.target.value)}
                        aria-label="Optional target color finish"
                        className="h-11 px-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                      >
                        <option value="all">All Color Finishes</option>
                        {selectedPhone.colors.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        disabled={isDiscovering || isBusy || isSavingMedia}
                        onClick={handleDiscoverImages}
                        className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap shadow-xs transition-all"
                      >
                        {isDiscovering ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Searching Official Sources...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            Find Official Images
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {discoveryError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-800 flex items-start gap-2"
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{discoveryError}</span>
                    </div>
                  )}

                  {unavailableReason && (
                    <div
                      role="status"
                      className="p-3 rounded-lg border border-amber-200 bg-amber-50 text-xs text-amber-900"
                    >
                      {unavailableReason}
                    </div>
                  )}

                  {currentCandidates.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentCandidates.map((cand) => {
                        const dims = measuredDims[cand.candidateId];
                        return (
                          <article
                            key={cand.candidateId}
                            className="border border-[var(--ds-border)] rounded-xl p-3.5 bg-[var(--ds-surface-subtle)]/60 flex flex-col gap-3"
                          >
                            <CandidatePreviewThumb
                              url={cand.imageUrl}
                              alt={`${cand.brand} ${cand.model} ${cand.viewAngle}`}
                              onMeasured={(measured) =>
                                setMeasuredDims((prev) => ({
                                  ...prev,
                                  [cand.candidateId]: measured,
                                }))
                              }
                            />

                            <div className="space-y-1 text-xs">
                              <div className="font-semibold text-[var(--ds-text)] flex items-center justify-between gap-2">
                                <span>
                                  {cand.viewAngle}
                                  {cand.colorName ? ` · ${cand.colorName}` : ''}
                                </span>
                                <span
                                  className={`font-mono text-[11px] ${
                                    cand.reachabilityStatus === 'verified-reachable'
                                      ? 'text-[var(--ds-accent-text)]'
                                      : cand.reachabilityStatus === 'unreachable'
                                      ? 'text-red-700'
                                      : 'text-amber-700'
                                  }`}
                                >
                                  {cand.reachabilityStatus === 'verified-reachable'
                                    ? 'Reachable'
                                    : cand.reachabilityStatus === 'unreachable'
                                    ? 'Unreachable'
                                    : 'Preview Check'}
                                </span>
                              </div>
                              <div className="text-[var(--ds-text-muted)]">
                                {formatSourceTypeLabel(cand.sourceType)} · {cand.attribution}
                                {dims ? ` · ${dims.width}×${dims.height}px` : ''}
                              </div>
                              <p className="text-[11px] text-[var(--ds-text-muted)] leading-relaxed">
                                {cand.permissionNote}
                              </p>
                              <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
                                <a
                                  href={cand.sourcePageUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[var(--ds-accent-text)] hover:underline font-medium"
                                >
                                  Source Page
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                                <a
                                  href={cand.imageUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[var(--ds-text-secondary)] hover:underline"
                                >
                                  Direct Image
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>

                            <div className="mt-auto pt-2.5 border-t border-[var(--ds-border)] grid grid-cols-3 gap-2">
                              <button
                                type="button"
                                disabled={isBusy || isSavingMedia}
                                onClick={() => {
                                  const asset: PhoneImageAsset = {
                                    assetId: cand.candidateId,
                                    url: cand.imageUrl,
                                    viewAngle: cand.viewAngle,
                                    ...(cand.colorName ? { colorName: cand.colorName } : {}),
                                    sourcePageUrl: cand.sourcePageUrl,
                                    sourceType: cand.sourceType,
                                    attribution: cand.attribution,
                                    permissionNote: cand.permissionNote,
                                    status: 'approved',
                                    ...(dims ? { width: dims.width, height: dims.height } : {}),
                                    verifiedAt: new Date().toISOString().slice(0, 10),
                                  };
                                  requestPrimaryImageApproval(
                                    selectedPhone,
                                    asset,
                                    cand.candidateId
                                  );
                                }}
                                className="min-h-[40px] px-2 inline-flex items-center justify-center gap-1 text-[11px] font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] disabled:opacity-50 rounded-lg cursor-pointer transition-colors"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Primary
                              </button>

                              <button
                                type="button"
                                disabled={isBusy || isSavingMedia}
                                onClick={() => {
                                  imageMediaRepository.upsertAsset(selectedPhone.id, {
                                    assetId: cand.candidateId,
                                    url: cand.imageUrl,
                                    viewAngle: cand.viewAngle,
                                    ...(cand.colorName ? { colorName: cand.colorName } : {}),
                                    sourcePageUrl: cand.sourcePageUrl,
                                    sourceType: cand.sourceType,
                                    attribution: cand.attribution,
                                    permissionNote: cand.permissionNote,
                                    status: 'approved',
                                    ...(dims ? { width: dims.width, height: dims.height } : {}),
                                    verifiedAt: new Date().toISOString().slice(0, 10),
                                  });
                                  setCandidatesByPhone((prev) => ({
                                    ...prev,
                                    [selectedPhone.id]: (prev[selectedPhone.id] ?? []).filter(
                                      (c) => c.candidateId !== cand.candidateId
                                    ),
                                  }));
                                  onStatusMessage(
                                    `Added ${cand.viewAngle} image to ${selectedPhone.brand} ${selectedPhone.model} gallery.`
                                  );
                                }}
                                className="min-h-[40px] px-2 inline-flex items-center justify-center gap-1 text-[11px] font-medium text-[var(--ds-accent-text)] bg-[var(--ds-surface)] border border-[var(--ds-accent-soft-border)] hover:bg-[var(--ds-accent-soft)] disabled:opacity-50 rounded-lg cursor-pointer transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                Gallery
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setCandidatesByPhone((prev) => ({
                                    ...prev,
                                    [selectedPhone.id]: (prev[selectedPhone.id] ?? []).filter(
                                      (c) => c.candidateId !== cand.candidateId
                                    ),
                                  }))
                                }
                                className="min-h-[40px] px-2 inline-flex items-center justify-center gap-1 text-[11px] font-medium text-[var(--ds-text-muted)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-red-300 hover:text-red-700 rounded-lg cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                                Reject
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}

                  {groundingSources.length > 0 && (
                    <div className="pt-2 border-t border-[var(--ds-border)] text-[11px] text-[var(--ds-text-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-medium text-[var(--ds-text-secondary)]">Search Grounding Sources:</span>
                      {groundingSources.slice(0, 5).map((src) => (
                        <a
                          key={src.uri}
                          href={src.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--ds-accent-text)] hover:underline"
                        >
                          {src.title}
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Manual Official Image URL Entry */}
                <form
                  onSubmit={(e) => handleManualSubmit(e, false)}
                  className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 sm:p-5 space-y-4"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--ds-text)]">
                      Manual Official Image URL Entry
                    </h4>
                    <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
                      Add a verified manufacturer or authorized distributor HTTPS image URL directly
                      to this model&apos;s gallery or primary slot.
                    </p>
                  </div>

                  {manualFormError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-800"
                    >
                      {manualFormError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-8">
                      <label
                        htmlFor="manual-img-url"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        Direct Image URL (HTTPS or /src/assets/images/...)
                      </label>
                      <input
                        id="manual-img-url"
                        type="text"
                        value={manualUrl}
                        onChange={(e) => {
                          setManualUrl(e.target.value);
                          setManualFormError(null);
                          setManualPreviewDims(null);
                        }}
                        placeholder="https://images.samsung.com/is/image/..."
                        className="w-full h-11 px-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="manual-img-angle"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        View Angle
                      </label>
                      <select
                        id="manual-img-angle"
                        value={manualViewAngle}
                        onChange={(e) => setManualViewAngle(e.target.value as ImageViewAngle)}
                        className="w-full h-11 px-3 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                      >
                        {VIEW_ANGLE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="manual-img-color"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        Color Variant Match
                      </label>
                      <select
                        id="manual-img-color"
                        value={manualColorName}
                        onChange={(e) => setManualColorName(e.target.value)}
                        className="w-full h-11 px-3 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                      >
                        <option value="">General / All Colors</option>
                        {selectedPhone.colors.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="manual-img-source-type"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        Source Type
                      </label>
                      <select
                        id="manual-img-source-type"
                        value={manualSourceType}
                        onChange={(e) => setManualSourceType(e.target.value as ImageSourceType)}
                        className="w-full h-11 px-3 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                      >
                        {SOURCE_TYPE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="manual-img-source-page"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        Official Source Page URL
                      </label>
                      <input
                        id="manual-img-source-page"
                        type="url"
                        value={manualSourcePageUrl}
                        onChange={(e) => setManualSourcePageUrl(e.target.value)}
                        placeholder="https://www.samsung.com/pk/..."
                        className="w-full h-11 px-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
                      />
                    </div>

                    <div className="sm:col-span-6">
                      <label
                        htmlFor="manual-img-attribution"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        Attribution Label
                      </label>
                      <input
                        id="manual-img-attribution"
                        type="text"
                        value={manualAttribution}
                        onChange={(e) => setManualAttribution(e.target.value)}
                        className="w-full h-11 px-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
                      />
                    </div>

                    <div className="sm:col-span-6">
                      <label
                        htmlFor="manual-img-permission"
                        className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1"
                      >
                        Permission / License Note
                      </label>
                      <input
                        id="manual-img-permission"
                        type="text"
                        value={manualPermissionNote}
                        onChange={(e) => setManualPermissionNote(e.target.value)}
                        className="w-full h-11 px-3 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
                      />
                    </div>
                  </div>

                  {manualUrl.trim() && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-1">
                      <div className="sm:col-span-4">
                        {manualPreviewSafeUrl && isValidPhoneImageUrl(manualUrl) ? (
                          <CandidatePreviewThumb
                            url={manualPreviewSafeUrl}
                            alt="Manual URL preview"
                            onMeasured={setManualPreviewDims}
                          />
                        ) : (
                          <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-xs text-red-700">
                            URL must be https:// or /src/assets/images/
                          </div>
                        )}
                      </div>
                      <div className="sm:col-span-8 text-xs text-[var(--ds-text-muted)] space-y-1">
                        <div className="font-medium text-[var(--ds-text)] flex items-center gap-1.5">
                          {manualPreviewDims ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-[var(--ds-accent)]" />
                              <span>
                                Browser verified {manualPreviewDims.width}×{manualPreviewDims.height}
                                px
                              </span>
                            </>
                          ) : (
                            <span>Check live preview before approving into catalog.</span>
                          )}
                        </div>
                        <p className="text-[11px]">
                          External HTTPS images remain linked directly to the official source with
                          attribution rather than copied to local storage.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[var(--ds-border)]">
                    <button
                      type="submit"
                      disabled={isBusy || isSavingMedia || !manualPreviewSafeUrl}
                      className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-surface)] border border-[var(--ds-accent-soft-border)] hover:bg-[var(--ds-accent-soft)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to Gallery Only
                    </button>
                    <button
                      type="button"
                      disabled={isBusy || isSavingMedia || !manualPreviewSafeUrl}
                      onClick={(e) => handleManualSubmit(e, true)}
                      className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Approve as Primary Photo
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
