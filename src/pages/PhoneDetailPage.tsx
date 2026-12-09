import { ArrowLeft, ArrowLeftRight, Check, ExternalLink, Info, Share2, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PhoneCard } from '../components/PhoneCard';
import { PhoneGallery } from '../components/PhoneGallery';
import { getBrandMeta } from '../data/brands';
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
  isPtaEligibleBrand,
} from '../utils/ptaPolicy';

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
  const { variantMatches: activeMarketRanges, otherVariantEntries: otherMarketRanges } = useMemo(
    () => filterMarketRangesForVariant(allMarketRanges, activeVariant),
    [allMarketRanges, activeVariant]
  );
  const safeSources =
    allMarketRanges.length > 0
      ? []
      : (phone.verification?.sources ?? []).filter((src) => /^https?:\/\//i.test(src.url));

  const rivalPhone =
    allPhones.find(
      (p) =>
        p.id !== phone.id &&
        Math.abs(p.pricePkr - phone.pricePkr) <= Math.max(40000, phone.pricePkr * 0.35)
    ) ?? allPhones.find((p) => p.id !== phone.id);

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
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 ${compareIds.length === 0 ? 'pb-20 lg:pb-8' : ''}`}>
      {/* Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <nav aria-label="Breadcrumb" className="text-xs text-[#475569] flex items-center gap-2">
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
          <a
            href={`/brand/${phone.brandSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/brand/${phone.brandSlug}`);
            }}
            className="hover:text-[#0F172A] inline-flex items-center min-h-[44px] px-1"
          >
            {phone.brand}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-medium truncate max-w-[180px] sm:max-w-none">
            {phone.model}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('/phones')}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer rounded-md whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Catalog
        </button>
      </div>

      {/* Top Contiguous Overview Module */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Hardware Gallery */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <PhoneGallery
              phone={phone}
              selectedColorIdx={selectedColorIdx}
              onSelectColor={setSelectedColorIdx}
            />
          </div>

          {/* Right Contiguous Summary, Pakistani Pricing & Variant Selection */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-2">
              <span className="font-semibold text-[#047857]">{phone.brand}</span>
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

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              {displayName}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {getPublicPhoneSummary(phone)}
            </p>

            {/* Pakistani Pricing Breakdown */}
            <div className="mt-6 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-[#475569]">
                    {!ptaEligible
                      ? 'Official Pakistan Price (PKR)'
                      : phone.ptaStatus === 'Non-PTA (Factory Unlocked)'
                      ? 'Market Price (Pakistan)'
                      : `Official Pakistan Price (${phone.ptaStatus})`}
                  </span>
                  <div className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    {formatPkr(activePrice)}
                  </div>
                  <p className="mt-1 text-xs text-[#475569]">
                    {activeVariant ? `${activeVariant.label} configuration` : 'Standard configuration'}
                  </p>
                </div>

                {ptaEligible && activeNonPta !== undefined ? (
                  <div className="sm:border-l sm:border-[#E2E8F0] sm:pl-5">
                    <span className="block text-xs font-medium text-[#475569]">
                      Non-PTA (Factory Unlocked)
                    </span>
                    <div className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#334155]">
                      {formatPkr(activeNonPta)}
                    </div>
                    {ptaPriceDifference !== undefined && (
                      <p className="mt-1 text-xs font-mono tabular-nums text-[#047857] font-medium">
                        PTA duty gap: +{formatPkr(ptaPriceDifference)}
                      </p>
                    )}
                  </div>
                ) : ptaEligible ? (
                  <div className="sm:border-l sm:border-[#E2E8F0] sm:pl-5 flex flex-col justify-center">
                    <span className="block text-xs font-medium text-[#475569]">
                      SIM &amp; PTA Registration
                    </span>
                    <p className="mt-1 text-xs text-[#0F172A] font-medium">
                      {phone.ptaStatus === 'Non-PTA (Factory Unlocked)'
                        ? 'Requires PTA tax payment after 60-day SIM grace period'
                        : 'Ready for all Pakistani mobile networks (Jazz, Zong, Telenor, Ufone)'}
                    </p>
                  </div>
                ) : (
                  <div className="sm:border-l sm:border-[#E2E8F0] sm:pl-5 flex flex-col justify-center">
                    <span className="block text-xs font-medium text-[#475569]">
                      Network &amp; SIM Support
                    </span>
                    <p className="mt-1 text-xs text-[#0F172A] font-medium">
                      {phone.specs.connectivity.network} · {phone.specs.connectivity.sim}
                    </p>
                  </div>
                )}
              </div>

              {(likeNewMarketPrice !== undefined || usedMarketPrice !== undefined) && (
                <div className="mt-3.5 pt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {likeNewMarketPrice !== undefined && (
                    <div>
                      <span className="block text-xs text-[#475569]">
                        Imported / Like-New Market (PKR)
                      </span>
                      <span className="mt-0.5 block font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
                        {formatPkr(likeNewMarketPrice)}
                      </span>
                    </div>
                  )}
                  {usedMarketPrice !== undefined && (
                    <div>
                      <span className="block text-xs text-[#475569]">
                        Used Market Estimate (PKR)
                      </span>
                      <span className="mt-0.5 block font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
                        {formatPkr(usedMarketPrice)}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {ptaEligible && groupedMarketRanges.length > 0 && (
                <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="block text-xs font-semibold text-[#0F172A]">
                        Pakistan Market Price Ranges by Approval Category
                      </span>
                      <span className="block text-[11px] text-[#475569]">
                        Verified PKR asking-price ranges separated by approval tier, RAM/storage variant, and condition.
                      </span>
                    </div>
                    {otherMarketRanges.length > 0 && activeMarketRanges.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAllMarketVariants((prev) => !prev)}
                        className="text-xs font-medium text-[#047857] hover:text-[#065F46] min-h-[36px] px-2 rounded-md hover:bg-[#047857]/10 transition-colors cursor-pointer whitespace-nowrap"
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
                        className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#F1F5F9]">
                          <h2 className="font-display text-xs sm:text-sm font-semibold text-[#0F172A]">
                            {displayName} {group.shortLabel}
                          </h2>
                          <span className="text-[11px] font-medium text-[#047857]">
                            {group.category}
                          </span>
                        </div>
                        <div className="divide-y divide-[#F1F5F9]">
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
                                    ? 'bg-[#047857]/[0.04] -mx-2 px-2 rounded'
                                    : ''
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="text-[11px] text-[#334155]">
                                    <span className="font-mono tabular-nums font-medium text-[#0F172A]">
                                      {entry.variantLabel}
                                    </span>
                                    <span aria-hidden="true"> · </span>
                                    <span>{entry.condition}</span>
                                    <span aria-hidden="true"> · </span>
                                    <span>{entry.simStatus}</span>
                                  </div>
                                  {entry.notes && (
                                    <p className="text-[11px] text-[#64748B] mt-0.5">{entry.notes}</p>
                                  )}
                                </div>
                                <div className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#0F172A] shrink-0">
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

              <div className="mt-3.5 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" />
                  <span>{getPublicPhoneWarranty(phone)}</span>
                </span>
                <span className="font-mono tabular-nums text-[#64748B]">
                  Updated {phone.updatedAt}
                </span>
              </div>

              {(brandMeta || phone.verification) && (
                <div className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-1.5 text-xs text-[#475569]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-[#0F172A]">Pakistan Channel:</span>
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
                      <div className="flex items-start gap-1.5 text-[#64748B]">
                        <Info className="w-3.5 h-3.5 mt-0.5 text-amber-700 shrink-0" />
                        <span>
                          Unverified or omitted data:{' '}
                          {phone.verification.unverifiedFields.join(' · ')}
                        </span>
                      </div>
                    )}

                  {safeSources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[#64748B]">Sources:</span>
                      {safeSources.map((src) => (
                        <a
                          key={`${src.label}-${src.url}`}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#047857] hover:text-[#065F46] underline underline-offset-2"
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
                  <span className="text-xs font-semibold text-[#334155]">
                    Select RAM &amp; Storage Variant
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#64748B]">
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
                            ? 'bg-[#0F172A] border-[#0F172A] text-white'
                            : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-mono tabular-nums text-xs sm:text-sm font-semibold">
                            {variant.label}
                          </div>
                          {variantNonPta !== undefined && (
                            <div
                              className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                                isSelected ? 'text-[#CBD5E1]' : 'text-[#64748B]'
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
                className={`inline-flex items-center gap-2 px-5 min-h-[44px] text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCompared
                    ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                    : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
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
                <button
                  type="button"
                  onClick={() => onNavigate(`/compare/${phone.slug}-vs-${rivalPhone.slug}`)}
                  className="inline-flex items-center gap-2 px-4 min-h-[44px] text-sm font-medium text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Compare vs {rivalPhone.model}
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#047857]" />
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
            <dl className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <dt className="text-xs text-[#475569]">Display</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.display.sizeInches}&quot; · {phone.specs.display.refreshRateHz}Hz
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Processor</dt>
                <dd
                  className="text-sm font-semibold text-[#0F172A] mt-0.5 truncate"
                  title={phone.specs.performance.chipset}
                >
                  {shortChipset}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Active Memory</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {activeVariant?.label ?? `${phone.specs.memory.ramOptionsGb[0]}GB`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Main Camera</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.camera.mainMp} MP
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Battery</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.battery.capacityMah} mAh
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Charging</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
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
          <h2 id="full-specs-heading" className="font-display text-2xl font-bold text-[#0F172A]">
            Full Technical Specifications
          </h2>
          <span className="text-xs text-[#475569] font-mono tabular-nums">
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
                className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#334155] bg-white border border-[#E2E8F0] hover:border-[#047857] hover:text-[#047857] rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {sec.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden divide-y divide-[#E2E8F0]">
          {specSections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="grid grid-cols-1 md:grid-cols-12 scroll-mt-24"
            >
              <div className="md:col-span-3 bg-[#F8F9FA] px-5 py-4 border-b md:border-b-0 md:border-r border-[#E2E8F0]">
                <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                  {section.title}
                </h3>
              </div>
              <dl className="md:col-span-9 divide-y divide-[#F1F5F9]">
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs sm:text-sm text-[#475569]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm font-medium text-[#0F172A] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Visible Crawlable FAQ Section */}
      {phoneFaqs.length > 0 && (
        <section className="mt-10" aria-labelledby="phone-faq-heading">
          <h2 id="phone-faq-heading" className="font-display text-2xl font-bold text-[#0F172A] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            {phoneFaqs.map((faq) => (
              <div key={faq.question} className="p-5">
                <h3 className="font-display text-sm sm:text-base font-semibold text-[#0F172A]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Buying Guides & Internal Links */}
      <section className="mt-10 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-[#0F172A]">
          Explore Related Smartphone Guides
        </h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <a
            href={`/brand/${phone.brandSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/brand/${phone.brandSlug}`);
            }}
            className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FA] hover:border-[#047857] hover:text-[#047857] font-medium text-[#0F172A] transition-colors"
          >
            All {phone.brand} Smartphones
          </a>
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
            className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FA] hover:border-[#047857] hover:text-[#047857] font-medium text-[#0F172A] transition-colors"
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
              className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FA] hover:border-[#047857] hover:text-[#047857] font-medium text-[#0F172A] transition-colors"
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
                className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FA] hover:border-[#047857] hover:text-[#047857] font-medium text-[#0F172A] transition-colors"
              >
                PTA vs Non-PTA Guide
              </a>
              <a
                href="/best-pta-approved-phones"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/best-pta-approved-phones');
                }}
                className="min-h-[40px] px-3.5 inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8F9FA] hover:border-[#047857] hover:text-[#047857] font-medium text-[#0F172A] transition-colors"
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
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Similar Smartphones in Pakistan
            </h2>
            <a
              href={`/brand/${phone.brandSlug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/brand/${phone.brandSlug}`);
              }}
              className="text-xs font-medium text-[#047857] hover:text-[#065F46] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0"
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
                onSelectPhone={(slug) => onNavigate(`/phones/${slug}`)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </section>
      )}

      {/* Slim Mobile Bottom Action Bar (only shown when CompareTray is closed so <= 15% mobile sticky cap is preserved) */}
      {compareIds.length === 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-2 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] text-[#475569] truncate">
              {phone.brand} {phone.model} · {activeVariant?.label}
            </div>
            <div className="font-mono tabular-nums text-sm font-bold text-[#0F172A]">
              {formatPkr(activePrice)}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleCompare(phone.id)}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Compare
          </button>
        </div>
      )}
    </div>
  );
}
