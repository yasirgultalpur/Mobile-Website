import { ArrowLeft, ArrowLeftRight, Check, ExternalLink, Info, Share2, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { FreshPhoneEditorialPage } from '../components/FreshPhoneEditorialPage';
import { PhoneCard } from '../components/PhoneCard';
import { PhoneEditorialDossierSection } from '../components/PhoneEditorialDossierSection';
import { PhoneGallery } from '../components/PhoneGallery';
import { PtaTaxCard } from '../components/PtaTaxCard';
import { getBrandMeta } from '../data/brands';
import { getFreshOnePlusPage } from '../data/oneplusFreshPages';
import { getPhoneEditorialDossier } from '../data/oneplusPilotDossiers';
import { getPtaTaxEstimate } from '../data/ptaTaxEstimates';
import {
  MARKET_PRICES_UPDATED_EVENT,
  filterMarketRangesForVariant,
  getMarketPriceRangesForPhone,
} from '../services/marketPriceRepository';
import { Smartphone } from '../types/smartphone';
import {
  formatConditionLabel,
  formatPkr,
  formatPriceRangePkr,
  getPositivePrice,
  getPrimaryVariantIndex,
} from '../utils/formatters';
import {
  buildPhoneFaqs,
  getPhoneDisplayName,
  getPublicPhoneSummary,
  getPublicPhoneWarranty,
  groupMarketRangesByCategory,
  isIqooModel,
  isPtaEligibleBrand,
} from '../utils/ptaPolicy';
import { buildPhoneInsights, selectRivalPhone } from '../utils/editorialInsights';
import { buildCanonicalComparePath, isImageRemovalTestSlug } from '../utils/seo';

interface PhoneDetailPageProps {
  phone: Smartphone;
  allPhones: Smartphone[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string) => void;
}

export function PhoneDetailPage({
  phone,
  allPhones,
  compareIds,
  onToggleCompare,
  onNavigate,
}: PhoneDetailPageProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(() =>
    getPrimaryVariantIndex(phone)
  );
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [marketPriceNonce, setMarketPriceNonce] = useState(0);
  const [showAllMarketVariants, setShowAllMarketVariants] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(getPrimaryVariantIndex(phone));
    setSelectedColorIdx(0);
    setCopiedLink(false);
    setShowAllMarketVariants(false);
  }, [phone]);

  useEffect(() => {
    const handleMarketPriceUpdate = () => setMarketPriceNonce((n) => n + 1);
    window.addEventListener(MARKET_PRICES_UPDATED_EVENT, handleMarketPriceUpdate);
    return () => window.removeEventListener(MARKET_PRICES_UPDATED_EVENT, handleMarketPriceUpdate);
  }, []);

  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const ptaTaxEstimate = useMemo(() => getPtaTaxEstimate(phone), [phone]);
  const displayName = getPhoneDisplayName(phone);
  const activeVariant = phone.variants[selectedVariantIdx] ?? phone.variants[0];
  const activePrice = activeVariant?.pricePkr ?? phone.pricePkr;
  const activeNonPta = ptaEligible
    ? getPositivePrice(activeVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr)
    : undefined;
  const likeNewMarketPrice = getPositivePrice(phone.likeNewPricePkr);
  const usedMarketPrice = getPositivePrice(phone.usedPricePkr);
  const ptaPriceDifference =
    activeNonPta !== undefined && activePrice > activeNonPta
      ? activePrice - activeNonPta
      : undefined;

  const isCompared = compareIds.includes(phone.id);
  const brandMeta = getBrandMeta(phone.brand);
  const allMarketRanges = useMemo(() => {
    void marketPriceNonce;
    if (!ptaEligible) return [];
    return getMarketPriceRangesForPhone(phone.id);
  }, [phone.id, marketPriceNonce, ptaEligible]);
  const groupedMarketRanges = useMemo(
    () => groupMarketRangesByCategory(allMarketRanges),
    [allMarketRanges]
  );
  const phoneFaqs = useMemo(
    () => buildPhoneFaqs(phone, allMarketRanges),
    [phone, allMarketRanges]
  );
  const freshPage = useMemo(() => getFreshOnePlusPage(phone.slug), [phone.slug]);
  const hideImages = useMemo(() => isImageRemovalTestSlug(phone.slug), [phone.slug]);
  const dossier = useMemo(
    () => (freshPage ? undefined : getPhoneEditorialDossier(phone.slug)),
    [freshPage, phone.slug]
  );
  const displayedFaqs = freshPage?.faqs ?? dossier?.faqs ?? phoneFaqs;
  const { variantMatches: activeMarketRanges, otherVariantEntries: otherMarketRanges } = useMemo(
    () => filterMarketRangesForVariant(allMarketRanges, activeVariant),
    [allMarketRanges, activeVariant]
  );
  const safeSources =
    allMarketRanges.length > 0
      ? []
      : (phone.verification?.sources ?? []).filter((src) => /^https?:\/\//i.test(src.url));

  const rivalPhone = useMemo(
    () => selectRivalPhone(phone, allPhones),
    [phone, allPhones]
  );

  const insights = useMemo(() => buildPhoneInsights(phone), [phone]);

  const relatedPhones = allPhones
    .filter((p) => p.id !== phone.id)
    .sort((a, b) => {
      const aSameBrand = a.brandSlug === phone.brandSlug ? 0 : 1;
      const bSameBrand = b.brandSlug === phone.brandSlug ? 0 : 1;
      if (aSameBrand !== bSameBrand) return aSameBrand - bSameBrand;
      return Math.abs(a.pricePkr - phone.pricePkr) - Math.abs(b.pricePkr - phone.pricePkr);
    })
    .slice(0, 3);

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}/phones/${phone.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  const shortChipset = phone.specs.performance.chipset
    .replace('Qualcomm ', '')
    .replace('MediaTek ', '')
    .replace('Samsung ', '')
    .replace(/\s*\([^)]*\)/g, '');

  const specSections = [
    {
      id: 'spec-display',
      title: 'Display',
      rows: [
        { label: 'Screen Size', value: `${phone.specs.display.sizeInches} inches` },
        { label: 'Panel Type', value: phone.specs.display.type },
        { label: 'Resolution', value: phone.specs.display.resolution },
        { label: 'Refresh Rate', value: `${phone.specs.display.refreshRateHz} Hz` },
        {
          label: 'Peak Brightness',
          value: `${new Intl.NumberFormat('en-PK').format(phone.specs.display.peakBrightnessNits)} nits`,
        },
        { label: 'Glass Protection', value: phone.specs.display.protection },
        { label: 'Edge Design', value: phone.curvedDisplay ? 'Curved Edge Display' : 'Flat Display' },
      ],
    },
    {
      id: 'spec-performance',
      title: 'Performance',
      rows: [
        { label: 'Processor (Chipset)', value: phone.specs.performance.chipset },
        { label: 'CPU Architecture', value: phone.specs.performance.cpu },
        { label: 'Graphics (GPU)', value: phone.specs.performance.gpu },
        { label: 'Operating System', value: phone.specs.performance.os },
        ...(phone.specs.performance.antutuScore
          ? [
              {
                label: 'AnTuTu Benchmark (v10)',
                value: new Intl.NumberFormat('en-PK').format(phone.specs.performance.antutuScore),
              },
            ]
          : []),
      ],
    },
    {
      id: 'spec-memory',
      title: 'Memory & Storage',
      rows: [
        ...(activeVariant
          ? [{ label: 'Selected Variant', value: activeVariant.label }]
          : []),
        {
          label: 'RAM Options',
          value: `${phone.specs.memory.ramOptionsGb.join(' / ')} GB`,
        },
        {
          label: 'Internal Storage Options',
          value: `${phone.specs.memory.storageOptionsGb.join(' / ')} GB`,
        },
        { label: 'Storage Standard', value: phone.specs.memory.storageType },
        { label: 'Expandable Card Slot', value: phone.specs.memory.cardSlot },
      ],
    },
    {
      id: 'spec-camera',
      title: 'Camera System',
      rows: [
        { label: 'Primary Rear Sensor', value: `${phone.specs.camera.mainMp} MP` },
        { label: 'Rear Camera Setup', value: phone.specs.camera.rearSetup },
        { label: 'Camera Features', value: phone.specs.camera.rearFeatures },
        { label: 'Rear Video Recording', value: phone.specs.camera.video },
        { label: 'Front Selfie Camera', value: `${phone.specs.camera.frontMp} MP` },
        { label: 'Front Camera Details', value: phone.specs.camera.frontDetails },
      ],
    },
    {
      id: 'spec-battery',
      title: 'Battery & Charging',
      rows: [
        {
          label: 'Battery Capacity',
          value: `${new Intl.NumberFormat('en-PK').format(phone.specs.battery.capacityMah)} mAh`,
        },
        { label: 'Wired Charging', value: `${phone.specs.battery.wiredChargingW}W` },
        {
          label: 'Wireless Charging',
          value: phone.specs.battery.wirelessChargingW
            ? `${phone.specs.battery.wirelessChargingW}W`
            : 'Not Supported',
        },
        { label: 'Charging Benchmark', value: phone.specs.battery.chargingNote },
      ],
    },
    {
      id: 'spec-connectivity',
      title: 'Connectivity & Network',
      rows: [
        { label: 'Network Support', value: phone.specs.connectivity.network },
        { label: 'SIM Configuration', value: phone.specs.connectivity.sim },
        { label: 'Wi-Fi Standard', value: phone.specs.connectivity.wifi },
        { label: 'Bluetooth Version', value: `Bluetooth ${phone.specs.connectivity.bluetooth}` },
        { label: 'USB Interface', value: phone.specs.connectivity.usb },
        { label: 'NFC Support', value: phone.specs.connectivity.nfc ? 'Yes' : 'No' },
      ],
    },
    {
      id: 'spec-build',
      title: 'Build & Market Details',
      rows: [
        { label: 'Dimensions', value: `${phone.specs.build.dimensionsMm} mm` },
        { label: 'Weight', value: `${phone.specs.build.weightG} g` },
        { label: 'Build Materials', value: phone.specs.build.materials },
        { label: 'Water & Dust Rating', value: phone.specs.build.ipRating },
        { label: 'Biometrics & Security', value: phone.specs.build.biometrics },
        {
          label: 'Available Finishes',
          value: phone.colors.map((c) => c.name).join(', '),
        },
        { label: 'Release Date', value: phone.releaseDate },
        ...(phone.condition
          ? [{ label: 'Device Condition', value: formatConditionLabel(phone.condition) }]
          : []),
        ...(ptaEligible ? [{ label: 'PTA Compliance', value: phone.ptaStatus }] : []),
        { label: 'Official Warranty', value: getPublicPhoneWarranty(phone) },
      ],
    },
  ];

  const scrollToSpecSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <nav aria-label="Breadcrumb" className="text-xs text-[var(--ds-text-muted)] flex items-center gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/brand/${phone.brandSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/brand/${phone.brandSlug}`);
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
          >
            {phone.brand}
          </a>
          {isIqooModel(phone) && (
            <>
              <span aria-hidden="true">/</span>
              <a
                href="/brand/iqoo"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/brand/iqoo');
                }}
                className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
              >
                iQOO
              </a>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-[var(--ds-text)] font-medium truncate max-w-[180px] sm:max-w-none">
            {phone.model}
          </span>
        </nav>

        <a
          href="/phones"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              onNavigate('/phones');
            }
          }}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-medium text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] rounded-md whitespace-nowrap shrink-0 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Catalog
        </a>
      </div>

      {/* Top Contiguous Overview Module */}
      <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 lg:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Hardware Gallery */}
          <div className={hideImages ? 'lg:col-span-5' : 'lg:col-span-5 lg:sticky lg:top-24'}>
            {!hideImages && (
              <PhoneGallery
                phone={phone}
                selectedColorIdx={selectedColorIdx}
                onSelectColor={setSelectedColorIdx}
              />
            )}
          </div>

          {/* Right Contiguous Summary, Pakistani Pricing & Variant Selection */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ds-text-muted)] mb-2">
              <span className="font-semibold text-[var(--ds-accent-text)]">{phone.brand}</span>
              <span aria-hidden="true">·</span>
              <span>Released {phone.releaseDate}</span>
              <span aria-hidden="true">·</span>
              <span>{phone.specs.connectivity.network}</span>
              {ptaEligible && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{phone.ptaStatus}</span>
                </>
              )}
              {phone.condition && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{formatConditionLabel(phone.condition)}</span>
                </>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ds-text)] tracking-tight text-balance">
              {freshPage ? freshPage.h1 : displayName}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[var(--ds-text-muted)] leading-relaxed">
              {getPublicPhoneSummary(phone)}
            </p>

            {/* Pakistani Pricing Breakdown */}
            <div className="mt-6 rounded-xl bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                    {!ptaEligible
                      ? 'Official Pakistan Price (PKR)'
                      : phone.ptaStatus === 'Non-PTA (Factory Unlocked)'
                      ? 'Market Price (Pakistan)'
                      : `Official Pakistan Price (${phone.ptaStatus})`}
                  </span>
                  <div className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[var(--ds-text)]">
                    {formatPkr(activePrice)}
                  </div>
                  <p className="mt-1 text-xs text-[var(--ds-text-muted)]">
                    {activeVariant ? `${activeVariant.label} configuration` : 'Standard configuration'}
                  </p>
                </div>

                {ptaEligible && activeNonPta !== undefined ? (
                  <div className="sm:border-l sm:border-[var(--ds-border)] sm:pl-5">
                    <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                      Non-PTA (Factory Unlocked)
                    </span>
                    <div className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[var(--ds-text-secondary)]">
                      {formatPkr(activeNonPta)}
                    </div>
                    {ptaPriceDifference !== undefined && (
                      <p className="mt-1 text-xs font-mono tabular-nums text-[var(--ds-accent-text)] font-medium">
                        PTA duty gap: +{formatPkr(ptaPriceDifference)}
                      </p>
                    )}
                  </div>
                ) : ptaEligible ? (
                  <div className="sm:border-l sm:border-[var(--ds-border)] sm:pl-5 flex flex-col justify-center">
                    <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                      SIM &amp; PTA Registration
                    </span>
                    <p className="mt-1 text-xs text-[var(--ds-text)] font-medium">
                      {phone.ptaStatus === 'Non-PTA (Factory Unlocked)'
                        ? 'Requires PTA tax payment after 60-day SIM grace period'
                        : 'Ready for all Pakistani mobile networks (Jazz, Zong, Telenor, Ufone)'}
                    </p>
                  </div>
                ) : (
                  <div className="sm:border-l sm:border-[var(--ds-border)] sm:pl-5 flex flex-col justify-center">
                    <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                      Network &amp; SIM Support
                    </span>
                    <p className="mt-1 text-xs text-[var(--ds-text)] font-medium">
                      {phone.specs.connectivity.network} · {phone.specs.connectivity.sim}
                    </p>
                  </div>
                )}
              </div>

              {(likeNewMarketPrice !== undefined || usedMarketPrice !== undefined) && (
                <div className="mt-3.5 pt-3 border-t border-[var(--ds-border)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {likeNewMarketPrice !== undefined && (
                    <div>
                      <span className="block text-xs text-[var(--ds-text-muted)]">
                        Imported / Like-New Market (PKR)
                      </span>
                      <span className="mt-0.5 block font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)]">
                        {formatPkr(likeNewMarketPrice)}
                      </span>
                    </div>
                  )}
                  {usedMarketPrice !== undefined && (
                    <div>
                      <span className="block text-xs text-[var(--ds-text-muted)]">
                        Used Market Estimate (PKR)
                      </span>
                      <span className="mt-0.5 block font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)]">
                        {formatPkr(usedMarketPrice)}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {ptaEligible && groupedMarketRanges.length > 0 && (
                <div className="mt-4 pt-3.5 border-t border-[var(--ds-border)] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="block text-xs font-semibold text-[var(--ds-text)]">
                        Pakistan Market Price Ranges by Approval Category
                      </span>
                      <span className="block text-[11px] text-[var(--ds-text-muted)]">
                        Listed price ranges in PKR separated by approval tier, RAM/storage variant, and condition.
                      </span>
                    </div>
                    {otherMarketRanges.length > 0 && activeMarketRanges.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAllMarketVariants((prev) => !prev)}
                        className="text-xs font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] min-h-[36px] px-2 rounded-md hover:bg-[var(--ds-accent-soft)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {showAllMarketVariants
                          ? `Highlight ${activeVariant?.label ?? 'Selected'}`
                          : 'View All Categories & Variants'}
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {groupedMarketRanges.map((group) => (
                      <div
                        key={group.category}
                        className="rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 py-2.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[var(--ds-divider)]">
                          <h2 className="font-display text-xs sm:text-sm font-semibold text-[var(--ds-text)]">
                            {displayName} {group.shortLabel}
                          </h2>
                          <span className="text-[11px] font-medium text-[var(--ds-secondary-violet)]">
                            {group.category}
                          </span>
                        </div>
                        <div className="divide-y divide-[var(--ds-divider)]">
                          {group.entries.map((entry) => {
                            const matchesVariant =
                              activeVariant &&
                              (entry.storageGb === null ||
                                entry.storageGb === activeVariant.storageGb) &&
                              (entry.ramGb === null || entry.ramGb === activeVariant.ramGb);
                            return (
                              <div
                                key={entry.id}
                                className={`py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 ${
                                  !showAllMarketVariants &&
                                  activeMarketRanges.length > 0 &&
                                  matchesVariant
                                    ? 'bg-[var(--ds-accent-soft)] -mx-2 px-2 rounded'
                                    : ''
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="text-[11px] text-[var(--ds-text-secondary)]">
                                    <span className="font-mono tabular-nums font-medium text-[var(--ds-text)]">
                                      {entry.variantLabel}
                                    </span>
                                    <span aria-hidden="true"> · </span>
                                    <span>{entry.condition}</span>
                                    <span aria-hidden="true"> · </span>
                                    <span>{entry.simStatus}</span>
                                  </div>
                                  {entry.notes && (
                                    <p className="text-[11px] text-[var(--ds-text-subtle)] mt-0.5">{entry.notes}</p>
                                  )}
                                </div>
                                <div className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[var(--ds-text)] shrink-0">
                                  {formatPriceRangePkr(entry.minPricePkr, entry.maxPricePkr)}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {ptaTaxEstimate && <PtaTaxCard estimate={ptaTaxEstimate} />}

              <div className="mt-3.5 pt-3 border-t border-[var(--ds-border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ds-text-muted)]">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--ds-accent-text)] shrink-0" />
                  <span>{getPublicPhoneWarranty(phone)}</span>
                </span>
                <span className="font-mono tabular-nums text-[var(--ds-text-subtle)]">
                  Updated {phone.updatedAt}
                </span>
              </div>

              {(brandMeta || phone.verification) && (
                <div className="mt-3 pt-3 border-t border-[var(--ds-border)] space-y-1.5 text-xs text-[var(--ds-text-muted)]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-[var(--ds-text)]">Pakistan Channel:</span>
                    <span>
                      {phone.verification?.availabilitySummary ?? brandMeta?.availabilityLabel}
                    </span>
                    {brandMeta?.distributor && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{brandMeta.distributor}</span>
                      </>
                    )}
                  </div>

                  {phone.verification?.unverifiedFields &&
                    phone.verification.unverifiedFields.length > 0 && (
                      <div className="flex items-start gap-1.5 text-[var(--ds-text-subtle)]">
                        <Info className="w-3.5 h-3.5 mt-0.5 text-amber-700 shrink-0" />
                        <span>
                          Unverified or omitted data:{' '}
                          {phone.verification.unverifiedFields.join(' · ')}
                        </span>
                      </div>
                    )}

                  {safeSources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[var(--ds-text-subtle)]">Sources:</span>
                      {safeSources.map((src) => (
                        <a
                          key={`${src.label}-${src.url}`}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] underline underline-offset-2"
                        >
                          <span>{src.label}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* RAM & Storage Variant Selection */}
            {phone.variants.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-semibold text-[var(--ds-text-secondary)]">
                    Select RAM &amp; Storage Variant
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[var(--ds-text-subtle)]">
                    {phone.variants.length} {phone.variants.length === 1 ? 'option' : 'options'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {phone.variants.map((variant, idx) => {
                    const isSelected = selectedVariantIdx === idx;
                    const variantNonPta = getPositivePrice(variant.nonPtaPricePkr);
                    return (
                      <button
                        key={`${variant.label}-${idx}`}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        aria-pressed={isSelected}
                        className={`text-left px-4 py-2.5 min-h-[52px] rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-[var(--ds-cta-dark)] border-[var(--ds-accent)] text-white shadow-sm'
                            : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-mono tabular-nums text-xs sm:text-sm font-semibold">
                            {variant.label}
                          </div>
                          {variantNonPta !== undefined && (
                            <div
                              className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                                isSelected ? 'text-[var(--ds-header-muted)]' : 'text-[var(--ds-text-subtle)]'
                              }`}
                            >
                              Non-PTA {formatPkr(variantNonPta)}
                            </div>
                          )}
                        </div>
                        <div className="font-mono tabular-nums text-xs sm:text-sm font-semibold shrink-0">
                          {formatPkr(variant.pricePkr)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleCompare(phone.id)}
                aria-pressed={isCompared}
                className={`inline-flex items-center gap-2 px-5 min-h-[44px] text-sm font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isCompared
                    ? 'bg-[var(--ds-accent)] text-white hover:bg-[var(--ds-accent-hover)] shadow-sm'
                    : '[background:var(--ds-cta-gradient)] text-white hover:[background:var(--ds-cta-gradient-hover)] shadow-sm'
                }`}
              >
                {isCompared ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Comparison
                  </>
                ) : (
                  <>
                    <ArrowLeftRight className="w-4 h-4" />
                    Add to Compare
                  </>
                )}
              </button>

              {rivalPhone && (
                <a
                  href={buildCanonicalComparePath([phone.slug, rivalPhone.slug])}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate(buildCanonicalComparePath([phone.slug, rivalPhone.slug]));
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 min-h-[44px] text-sm font-medium text-[var(--ds-text)] bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] border border-[var(--ds-border)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Compare vs {rivalPhone.model}
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--ds-accent-text)]" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </>
                )}
              </button>
            </div>

            {/* 6-Metric Key Hardware Strip */}
            <dl className="mt-8 pt-6 border-t border-[var(--ds-border)] grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <dt className="text-xs text-[var(--ds-text-muted)]">Display</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] mt-0.5">
                  {phone.specs.display.sizeInches}&quot; · {phone.specs.display.refreshRateHz}Hz
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ds-text-muted)]">Processor</dt>
                <dd
                  className="text-sm font-semibold text-[var(--ds-text)] mt-0.5 truncate"
                  title={phone.specs.performance.chipset}
                >
                  {shortChipset}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ds-text-muted)]">Active Memory</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] mt-0.5">
                  {activeVariant?.label ?? `${phone.specs.memory.ramOptionsGb[0]}GB`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ds-text-muted)]">Main Camera</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] mt-0.5">
                  {phone.specs.camera.mainMp} MP
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ds-text-muted)]">Battery</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] mt-0.5">
                  {phone.specs.battery.capacityMah} mAh
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ds-text-muted)]">Charging</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] mt-0.5">
                  {phone.specs.battery.wiredChargingW}W Wired
                  {phone.specs.battery.wirelessChargingW
                    ? ` · ${phone.specs.battery.wirelessChargingW}W`
                    : ''}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Full Technical Specifications */}
      <section className="mt-10" aria-labelledby="full-specs-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 id="full-specs-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
            Full Technical Specifications
          </h2>
          <span className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums">
            {specSections.length} specification categories
          </span>
        </div>

        {/* Section Quick-Jump Bar */}
        <nav aria-label="Specification categories" className="mb-4 overflow-x-auto pb-1">
          <div className="flex items-center gap-1.5">
            {specSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSpecSection(sec.id)}
                className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface)] border border-[var(--ds-border)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {sec.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden divide-y divide-[var(--ds-border)]">
          {specSections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="grid grid-cols-1 md:grid-cols-12 scroll-mt-24"
            >
              <div className="md:col-span-3 bg-[var(--ds-surface-subtle)] px-5 py-4 border-b md:border-b-0 md:border-r border-[var(--ds-border)]">
                <h3 className="font-display text-sm font-semibold text-[var(--ds-text)]">
                  {section.title}
                </h3>
              </div>
              <dl className="md:col-span-9 divide-y divide-[var(--ds-divider)]">
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs sm:text-sm text-[var(--ds-text-muted)]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm font-medium text-[var(--ds-text)] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Reconstructed Fresh Editorial Page, Model-Specific Dossier (Pilot TEST), or Quick Verdict & Pros/Cons */}
      {freshPage ? (
        <FreshPhoneEditorialPage page={freshPage} displayName={displayName} />
      ) : dossier ? (
        <PhoneEditorialDossierSection dossier={dossier} displayName={displayName} />
      ) : (
        <section className="mt-10" aria-labelledby="phone-verdict-heading">
          <h2 id="phone-verdict-heading" className="font-display text-2xl font-bold text-[var(--ds-text)] mb-4">
            Quick Verdict &amp; Key Takeaways
          </h2>
          <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-5">
            <p className="text-sm sm:text-base text-[var(--ds-text-secondary)] leading-relaxed">
              {insights.verdict}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[var(--ds-divider)]">
              <div className="rounded-lg bg-emerald-50/60 border border-emerald-200/80 p-4">
                <h3 className="font-display text-sm font-semibold text-emerald-900 mb-2">
                  Strengths (Pros)
                </h3>
                <ul className="space-y-1.5 text-sm text-emerald-950/90 list-disc pl-5">
                  {insights.pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-amber-50/70 border border-amber-200/80 p-4">
                <h3 className="font-display text-sm font-semibold text-amber-900 mb-2">
                  Trade-offs (Cons)
                </h3>
                <ul className="space-y-1.5 text-sm text-amber-950/90 list-disc pl-5">
                  {insights.cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Visible Crawlable FAQ Section */}
      {!freshPage && displayedFaqs.length > 0 && (
        <section className="mt-10" aria-labelledby="phone-faq-heading">
          <h2 id="phone-faq-heading" className="font-display text-2xl font-bold text-[var(--ds-text)] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl divide-y divide-[var(--ds-border)]">
            {displayedFaqs.map((faq) => (
              <div key={faq.question} className="p-5">
                <h3 className="font-display text-sm sm:text-base font-semibold text-[var(--ds-text)]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Buying Guides & Internal Links */}
      <section className="mt-10 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-[var(--ds-text)]">
          Explore Related Smartphone Guides
        </h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <a
            href={`/brand/${phone.brandSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/brand/${phone.brandSlug}`);
            }}
            className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] font-medium text-[var(--ds-text)] transition-colors"
          >
            All {phone.brand} Smartphones
          </a>
          {isIqooModel(phone) && (
            <a
              href="/brand/iqoo"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/brand/iqoo');
              }}
              className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] font-medium text-[var(--ds-text)] transition-colors"
            >
              All iQOO Smartphones
            </a>
          )}
          <a
            href={activePrice <= 50000 ? '/phones-under-50000' : activePrice <= 100000 ? '/phones-under-100000' : '/phones-under-200000'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(
                activePrice <= 50000
                  ? '/phones-under-50000'
                  : activePrice <= 100000
                  ? '/phones-under-100000'
                  : '/phones-under-200000'
              );
            }}
            className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] font-medium text-[var(--ds-text)] transition-colors"
          >
            {activePrice <= 50000
              ? 'Phones Under Rs. 50,000'
              : activePrice <= 100000
              ? 'Phones Under Rs. 100,000'
              : 'Phones Under Rs. 200,000'}
          </a>
          {phone.specs.connectivity.network === '5G' && (
            <a
              href="/best-5g-phones"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/best-5g-phones');
              }}
              className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] font-medium text-[var(--ds-text)] transition-colors"
            >
              Best 5G Phones
            </a>
          )}
          {ptaEligible && (
            <>
              <a
                href="/pta-vs-non-pta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pta-vs-non-pta');
                }}
                className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] font-medium text-[var(--ds-text)] transition-colors"
              >
                PTA vs Non-PTA Guide
              </a>
              <a
                href="/best-pta-approved-phones"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/best-pta-approved-phones');
                }}
                className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] font-medium text-[var(--ds-text)] transition-colors"
              >
                Best PTA Approved Phones
              </a>
            </>
          )}
        </div>
      </section>

      {/* Related Smartphones */}
      {relatedPhones.length > 0 && (
        <section className="mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl font-bold text-[var(--ds-text)]">
              Similar Smartphones in Pakistan
            </h2>
            <a
              href={`/brand/${phone.brandSlug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/brand/${phone.brandSlug}`);
              }}
              className="text-xs font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0"
            >
              All {phone.brand} Phones
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPhones.map((item) => (
              <PhoneCard
                key={item.id}
                phone={item}
                isCompared={compareIds.includes(item.id)}
                hideImage={hideImages}
                onSelectPhone={(slug) => onNavigate(`/phones/${slug}`)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </section>
      )}

      {/* Slim Mobile Bottom Action Bar (only shown when CompareTray is closed so <= 15% mobile sticky cap is preserved) */}
      {compareIds.length === 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--ds-surface)]/95 backdrop-blur-md border-t border-[var(--ds-border)] px-4 py-2 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] text-[var(--ds-text-muted)] truncate">
              {phone.brand} {phone.model} · {activeVariant?.label}
            </div>
            <div className="font-mono tabular-nums text-sm font-bold text-[var(--ds-text)]">
              {formatPkr(activePrice)}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleCompare(phone.id)}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-semibold text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Compare
          </button>
        </div>
      )}
    </div>
  );
}
