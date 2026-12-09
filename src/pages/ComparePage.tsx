import { ArrowLeftRight, Check, Plus, Share2, X } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import { PhoneHardwareVisual } from '../components/PhoneHardwareVisual';
import { Smartphone, StorageVariant } from '../types/smartphone';
import {
  formatPkr,
  getPositivePrice,
  getPrimaryVariant,
  getPrimaryVariantIndex,
} from '../utils/formatters';
import { getPublicPhoneWarranty, isPtaEligibleBrand } from '../utils/ptaPolicy';

interface ComparePageProps {
  allPhones: Smartphone[];
  selectedIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onNavigate: (path: string, options?: { replace?: boolean; scrollTop?: boolean }) => void;
}

type CompareSection =
  | 'Market & Pricing'
  | 'Display'
  | 'Performance & Memory'
  | 'Camera'
  | 'Battery & Charging'
  | 'Connectivity & Build';

const COMPARE_SECTIONS: CompareSection[] = [
  'Market & Pricing',
  'Display',
  'Performance & Memory',
  'Camera',
  'Battery & Charging',
  'Connectivity & Build',
];

interface SpecRowDef {
  section: CompareSection;
  label: string;
  getValue: (p: Smartphone, variant: StorageVariant | undefined) => string;
  getNumeric?: (p: Smartphone, variant: StorageVariant | undefined) => number | undefined;
  higherIsBetter?: boolean;
  leaderText?: string;
  onlyWhenAnyPresent?: (phones: Smartphone[], getVariant: (p: Smartphone) => StorageVariant | undefined) => boolean;
}

const COMPARE_ROWS: SpecRowDef[] = [
  {
    section: 'Market & Pricing',
    label: 'Official Price (PKR)',
    getValue: (p, v) => formatPkr(v?.pricePkr ?? p.pricePkr),
    getNumeric: (p, v) => v?.pricePkr ?? p.pricePkr,
    higherIsBetter: false,
    leaderText: 'Lowest Price',
  },
  {
    section: 'Market & Pricing',
    label: 'Non-PTA Price (PKR)',
    getValue: (p, v) => {
      if (!isPtaEligibleBrand(p.brandSlug)) return '—';
      const nonPta = getPositivePrice(v?.nonPtaPricePkr ?? p.nonPtaPricePkr);
      return nonPta !== undefined ? formatPkr(nonPta) : '—';
    },
    getNumeric: (p, v) =>
      isPtaEligibleBrand(p.brandSlug)
        ? getPositivePrice(v?.nonPtaPricePkr ?? p.nonPtaPricePkr)
        : undefined,
    higherIsBetter: false,
    leaderText: 'Lowest Non-PTA',
    onlyWhenAnyPresent: (phones, getV) =>
      phones.some(
        (p) =>
          isPtaEligibleBrand(p.brandSlug) &&
          getPositivePrice(getV(p)?.nonPtaPricePkr ?? p.nonPtaPricePkr) !== undefined
      ),
  },
  {
    section: 'Market & Pricing',
    label: 'PTA Compliance Status',
    getValue: (p) => (isPtaEligibleBrand(p.brandSlug) ? p.ptaStatus : 'Standard Retail'),
    onlyWhenAnyPresent: (phones) => phones.some((p) => isPtaEligibleBrand(p.brandSlug)),
  },
  {
    section: 'Market & Pricing',
    label: 'Official Warranty',
    getValue: (p) => getPublicPhoneWarranty(p),
  },
  {
    section: 'Market & Pricing',
    label: 'Release Date',
    getValue: (p) => p.releaseDate,
  },
  {
    section: 'Display',
    label: 'Screen Size & Panel',
    getValue: (p) => `${p.specs.display.sizeInches}" ${p.specs.display.type}`,
  },
  {
    section: 'Display',
    label: 'Resolution',
    getValue: (p) => p.specs.display.resolution,
  },
  {
    section: 'Display',
    label: 'Refresh Rate',
    getValue: (p) => `${p.specs.display.refreshRateHz} Hz`,
    getNumeric: (p) => p.specs.display.refreshRateHz,
    higherIsBetter: true,
    leaderText: 'Fastest Refresh',
  },
  {
    section: 'Display',
    label: 'Peak Brightness',
    getValue: (p) => `${new Intl.NumberFormat('en-PK').format(p.specs.display.peakBrightnessNits)} nits`,
    getNumeric: (p) => p.specs.display.peakBrightnessNits,
    higherIsBetter: true,
    leaderText: 'Brightest Panel',
  },
  {
    section: 'Display',
    label: 'Glass Protection',
    getValue: (p) => p.specs.display.protection,
  },
  {
    section: 'Display',
    label: 'Edge Style',
    getValue: (p) => (p.curvedDisplay ? 'Curved Display' : 'Flat Display'),
  },
  {
    section: 'Performance & Memory',
    label: 'Processor (Chipset)',
    getValue: (p) => p.specs.performance.chipset,
  },
  {
    section: 'Performance & Memory',
    label: 'CPU & GPU',
    getValue: (p) => `${p.specs.performance.cpu} · ${p.specs.performance.gpu}`,
  },
  {
    section: 'Performance & Memory',
    label: 'Operating System',
    getValue: (p) => p.specs.performance.os,
  },
  {
    section: 'Performance & Memory',
    label: 'Selected RAM & Storage',
    getValue: (p, v) =>
      v?.label ?? `${p.specs.memory.ramOptionsGb[0]}GB / ${p.specs.memory.storageOptionsGb[0]}GB`,
    getNumeric: (p, v) => v?.ramGb ?? p.specs.memory.ramOptionsGb[0],
    higherIsBetter: true,
    leaderText: 'Highest RAM',
  },
  {
    section: 'Performance & Memory',
    label: 'Storage Type & Card Slot',
    getValue: (p) => `${p.specs.memory.storageType} · Card slot: ${p.specs.memory.cardSlot}`,
  },
  {
    section: 'Performance & Memory',
    label: 'AnTuTu Benchmark (v10)',
    getValue: (p) =>
      p.specs.performance.antutuScore
        ? new Intl.NumberFormat('en-PK').format(p.specs.performance.antutuScore)
        : '—',
    getNumeric: (p) => p.specs.performance.antutuScore,
    higherIsBetter: true,
    leaderText: 'Top Benchmark',
    onlyWhenAnyPresent: (phones) => phones.some((p) => Boolean(p.specs.performance.antutuScore)),
  },
  {
    section: 'Camera',
    label: 'Main Camera Sensor',
    getValue: (p) => `${p.specs.camera.mainMp} MP`,
    getNumeric: (p) => p.specs.camera.mainMp,
    higherIsBetter: true,
    leaderText: 'Highest MP',
  },
  {
    section: 'Camera',
    label: 'Rear Camera Setup',
    getValue: (p) => p.specs.camera.rearSetup,
  },
  {
    section: 'Camera',
    label: 'Rear Video Recording',
    getValue: (p) => p.specs.camera.video,
  },
  {
    section: 'Camera',
    label: 'Front Selfie Camera',
    getValue: (p) => `${p.specs.camera.frontMp} MP (${p.specs.camera.frontDetails})`,
    getNumeric: (p) => p.specs.camera.frontMp,
    higherIsBetter: true,
    leaderText: 'Highest Selfie MP',
  },
  {
    section: 'Battery & Charging',
    label: 'Battery Capacity',
    getValue: (p) => `${new Intl.NumberFormat('en-PK').format(p.specs.battery.capacityMah)} mAh`,
    getNumeric: (p) => p.specs.battery.capacityMah,
    higherIsBetter: true,
    leaderText: 'Largest Battery',
  },
  {
    section: 'Battery & Charging',
    label: 'Wired Charging Speed',
    getValue: (p) => `${p.specs.battery.wiredChargingW}W Wired`,
    getNumeric: (p) => p.specs.battery.wiredChargingW,
    higherIsBetter: true,
    leaderText: 'Fastest Wired',
  },
  {
    section: 'Battery & Charging',
    label: 'Wireless Charging',
    getValue: (p) =>
      p.specs.battery.wirelessChargingW ? `${p.specs.battery.wirelessChargingW}W` : 'Not Supported',
    getNumeric: (p) => p.specs.battery.wirelessChargingW ?? 0,
    higherIsBetter: true,
    leaderText: 'Fastest Wireless',
    onlyWhenAnyPresent: (phones) =>
      phones.some((p) => getPositivePrice(p.specs.battery.wirelessChargingW) !== undefined),
  },
  {
    section: 'Connectivity & Build',
    label: 'Network & SIM',
    getValue: (p) => `${p.specs.connectivity.network} · ${p.specs.connectivity.sim}`,
  },
  {
    section: 'Connectivity & Build',
    label: 'Wi-Fi · Bluetooth · NFC',
    getValue: (p) =>
      `${p.specs.connectivity.wifi} · BT ${p.specs.connectivity.bluetooth} · ${
        p.specs.connectivity.nfc ? 'NFC Yes' : 'No NFC'
      }`,
  },
  {
    section: 'Connectivity & Build',
    label: 'USB Interface',
    getValue: (p) => p.specs.connectivity.usb,
  },
  {
    section: 'Connectivity & Build',
    label: 'Water & Dust Rating',
    getValue: (p) => p.specs.build.ipRating,
  },
  {
    section: 'Connectivity & Build',
    label: 'Dimensions & Materials',
    getValue: (p) => `${p.specs.build.dimensionsMm} mm · ${p.specs.build.materials}`,
  },
  {
    section: 'Connectivity & Build',
    label: 'Weight',
    getValue: (p) => `${p.specs.build.weightG} g`,
    getNumeric: (p) => p.specs.build.weightG,
    higherIsBetter: false,
    leaderText: 'Lightest',
  },
  {
    section: 'Connectivity & Build',
    label: 'Biometrics',
    getValue: (p) => p.specs.build.biometrics,
  },
];

export function ComparePage({
  allPhones,
  selectedIds,
  onSetCompareIds,
  onNavigate,
}: ComparePageProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CompareSection | 'all'>('all');
  const [slotVariantMap, setSlotVariantMap] = useState<Record<string, number>>({});
  const [copiedShare, setCopiedShare] = useState(false);

  const comparedPhones = useMemo(() => {
    const resolved = selectedIds
      .map((id) => allPhones.find((p) => p.id === id))
      .filter((p): p is Smartphone => Boolean(p));

    if (resolved.length > 0) return resolved.slice(0, 3);
    return allPhones.slice(0, 2);
  }, [allPhones, selectedIds]);

  const getActiveVariantForPhone = (phone: Smartphone): StorageVariant | undefined => {
    if (!phone.variants || phone.variants.length === 0) return undefined;
    const chosenIdx = slotVariantMap[phone.id] ?? getPrimaryVariantIndex(phone);
    return phone.variants[chosenIdx] ?? getPrimaryVariant(phone);
  };

  const syncCompareUrl = (ids: string[]) => {
    const slugs = ids
      .map((id) => allPhones.find((p) => p.id === id)?.slug)
      .filter((slug): slug is string => Boolean(slug));

    if (slugs.length >= 2) {
      onNavigate(`/compare/${slugs.join('-vs-')}`, { replace: true, scrollTop: false });
    } else if (slugs.length === 1) {
      onNavigate(`/compare?models=${slugs[0]}`, { replace: true, scrollTop: false });
    } else {
      onNavigate('/compare', { replace: true, scrollTop: false });
    }
  };

  const handleReplaceSlot = (slotIndex: number, newId: string) => {
    const nextIds = comparedPhones.map((p) => p.id);
    if (slotIndex < nextIds.length) {
      nextIds[slotIndex] = newId;
    } else {
      nextIds.push(newId);
    }
    const deduped = Array.from(new Set(nextIds)).slice(0, 3);
    onSetCompareIds(deduped);
    syncCompareUrl(deduped);
  };

  const handleRemoveSlot = (id: string) => {
    const nextIds = comparedPhones.filter((p) => p.id !== id).map((p) => p.id);
    onSetCompareIds(nextIds);
    syncCompareUrl(nextIds);
  };

  const handleAddThird = () => {
    const nextCandidate = allPhones.find((p) => !comparedPhones.some((c) => c.id === p.id));
    if (nextCandidate && comparedPhones.length < 3) {
      const nextIds = [...comparedPhones.map((p) => p.id), nextCandidate.id];
      onSetCompareIds(nextIds);
      syncCompareUrl(nextIds);
    }
  };

  const handleSwapTwo = () => {
    if (comparedPhones.length !== 2) return;
    const swapped = [comparedPhones[1].id, comparedPhones[0].id];
    onSetCompareIds(swapped);
    syncCompareUrl(swapped);
  };

  const handleCopyShareLink = async () => {
    const slugs = comparedPhones.map((p) => p.slug);
    const path =
      slugs.length >= 2 ? `/compare/${slugs.join('-vs-')}` : `/compare`;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${path}`);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      setCopiedShare(false);
    }
  };

  const visibleRows = useMemo(() => {
    return COMPARE_ROWS.filter((row) => {
      if (activeCategory !== 'all' && row.section !== activeCategory) return false;
      if (row.onlyWhenAnyPresent && !row.onlyWhenAnyPresent(comparedPhones, getActiveVariantForPhone)) {
        return false;
      }
      if (!onlyDifferences || comparedPhones.length < 2) return true;
      const vals = comparedPhones.map((p) =>
        row.getValue(p, getActiveVariantForPhone(p))
      );
      return new Set(vals).size > 1;
    });
  }, [onlyDifferences, activeCategory, comparedPhones, slotVariantMap]);

  const groupedVisibleRows = useMemo(() => {
    const groups: { section: CompareSection; rows: SpecRowDef[] }[] = [];
    for (const section of COMPARE_SECTIONS) {
      const sectionRows = visibleRows.filter((r) => r.section === section);
      if (sectionRows.length > 0) {
        groups.push({ section, rows: sectionRows });
      }
    }
    return groups;
  }, [visibleRows]);

  const computeBestValue = (row: SpecRowDef): number | undefined => {
    if (!row.getNumeric) return undefined;
    const numericValues = comparedPhones
      .map((p) => row.getNumeric!(p, getActiveVariantForPhone(p)))
      .filter((n): n is number => n !== undefined && Number.isFinite(n));
    if (numericValues.length < 2 || new Set(numericValues).size <= 1) return undefined;
    return row.higherIsBetter ? Math.max(...numericValues) : Math.min(...numericValues);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[#475569] mb-1.5 flex items-center gap-2">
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
            <span className="text-[#0F172A] font-medium">Compare Phones</span>
          </nav>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] text-balance">
            Side-by-Side Specification Comparison
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Compare up to 3 smartphones across Pakistani PTA/Non-PTA pricing, RAM variants, cameras, and battery endurance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-[#0F172A] cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={onlyDifferences}
              onChange={(e) => setOnlyDifferences(e.target.checked)}
              className="w-4 h-4 accent-[#047857] rounded"
            />
            Differences only
          </label>

          {comparedPhones.length === 2 && (
            <button
              type="button"
              onClick={handleSwapTwo}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Swap
            </button>
          )}

          {comparedPhones.length >= 2 && (
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedShare ? (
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
          )}

          {allPhones.length > comparedPhones.length && comparedPhones.length < 3 && (
            <button
              type="button"
              onClick={handleAddThird}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add 3rd Phone
            </button>
          )}
        </div>
      </div>

      {comparedPhones.length === 0 ? (
        <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl p-12 text-center">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            No smartphones available to compare
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Browse the smartphone catalog and select up to three devices to run side-by-side comparisons.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/phones')}
            className="mt-4 px-5 min-h-[44px] text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
          >
            Browse Smartphones
          </button>
        </div>
      ) : (
        <>
          {/* Category Filter Strip */}
          <div className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              aria-pressed={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[40px] px-3.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#0F172A] border-[#0F172A] text-white'
                  : 'bg-white border-[#E2E8F0] text-[#334155] hover:border-[#0F172A]'
              }`}
            >
              All Specifications
            </button>
            {COMPARE_SECTIONS.map((sec) => (
              <button
                key={sec}
                type="button"
                aria-pressed={activeCategory === sec}
                onClick={() => setActiveCategory(sec)}
                className={`min-h-[40px] px-3.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === sec
                    ? 'bg-[#0F172A] border-[#0F172A] text-white'
                    : 'bg-white border-[#E2E8F0] text-[#334155] hover:border-[#0F172A]'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          {/* Mobile Experience (< md): Native Stacked Phone Pickers + Side-by-Side Comparison Cards */}
          <div className="md:hidden mt-5 space-y-5">
            {/* Mobile Device Slots */}
            <div
              className={`grid ${
                comparedPhones.length === 3
                  ? 'grid-cols-3 gap-2'
                  : comparedPhones.length === 2
                    ? 'grid-cols-2 gap-3'
                    : 'grid-cols-1 gap-3'
              }`}
            >
              {comparedPhones.map((phone, idx) => {
                const activeVariant = getActiveVariantForPhone(phone);
                const selectedVariantIdx =
                  slotVariantMap[phone.id] ?? getPrimaryVariantIndex(phone);
                const isThreeUp = comparedPhones.length === 3;
                return (
                  <div
                    key={phone.id}
                    className={`min-w-0 bg-white border border-[#E2E8F0] rounded-xl flex flex-col ${
                      isThreeUp ? 'p-2 gap-1.5' : 'p-3 gap-2'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 min-h-[28px]">
                      <span className="text-[10px] font-mono text-[#64748B] truncate">
                        Phone {idx + 1}
                      </span>
                      {comparedPhones.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(phone.id)}
                          aria-label={`Remove ${phone.model}`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-red-700 hover:bg-red-50 cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <select
                      aria-label={`Select phone for slot ${idx + 1}`}
                      value={phone.id}
                      onChange={(e) => handleReplaceSlot(idx, e.target.value)}
                      className={`w-full min-w-0 px-1.5 font-medium bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-[#0F172A] truncate ${
                        isThreeUp ? 'h-9 text-[11px]' : 'h-10 text-xs'
                      }`}
                    >
                      {allPhones.map((candidate) => (
                        <option key={candidate.id} value={candidate.id}>
                          {candidate.brand} {candidate.model}
                        </option>
                      ))}
                    </select>

                    {phone.variants.length > 1 && (
                      <select
                        aria-label={`Select RAM and storage variant for ${phone.model}`}
                        value={selectedVariantIdx}
                        onChange={(e) =>
                          setSlotVariantMap((prev) => ({
                            ...prev,
                            [phone.id]: Number(e.target.value),
                          }))
                        }
                        className={`w-full min-w-0 px-1.5 font-mono bg-white border border-[#CBD5E1] rounded-lg text-[#334155] truncate ${
                          isThreeUp ? 'h-8 text-[10px]' : 'h-9 text-[11px]'
                        }`}
                      >
                        {phone.variants.map((v, vIdx) => (
                          <option key={v.label} value={vIdx}>
                            {v.label}
                          </option>
                        ))}
                      </select>
                    )}

                    <div className="mt-auto pt-1 flex flex-col gap-1.5">
                      <a
                        href={`/phones/${phone.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/phones/${phone.slug}`);
                        }}
                        className={`flex items-center justify-center w-full rounded-lg overflow-hidden bg-white border border-[#F1F5F9] ${
                          isThreeUp ? 'h-20' : 'h-24'
                        }`}
                      >
                        <PhoneHardwareVisual phone={phone} fitMode="contain" />
                      </a>

                      <div className="min-w-0">
                        <a
                          href={`/phones/${phone.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/phones/${phone.slug}`);
                          }}
                          className={`font-display font-bold text-[#0F172A] hover:text-[#047857] block leading-tight line-clamp-2 ${
                            isThreeUp ? 'text-[11px] min-h-[1.75rem]' : 'text-xs min-h-[2rem]'
                          }`}
                        >
                          {phone.brand} {phone.model}
                        </a>
                        <div
                          className={`font-mono tabular-nums font-semibold text-[#047857] mt-0.5 truncate ${
                            isThreeUp ? 'text-[11px]' : 'text-xs'
                          }`}
                        >
                          {formatPkr(activeVariant?.pricePkr ?? phone.pricePkr)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Side-by-Side Spec Groups */}
            {groupedVisibleRows.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 text-center text-sm text-[#475569]">
                All compared specifications in this view are identical. Uncheck{' '}
                <strong className="font-medium text-[#0F172A]">Differences only</strong> to view full specs.
              </div>
            ) : (
              groupedVisibleRows.map((group) => (
                <section
                  key={group.section}
                  className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden"
                >
                  <div className="bg-[#F8F9FA] px-4 py-3 border-b border-[#E2E8F0]">
                    <h2 className="font-display text-sm font-semibold text-[#0F172A]">
                      {group.section}
                    </h2>
                  </div>
                  <div className="divide-y divide-[#E2E8F0]">
                    {group.rows.map((row) => {
                      const bestValue = computeBestValue(row);
                      return (
                        <div key={row.label} className="p-3.5 space-y-2">
                          <div className="text-xs font-medium text-[#475569]">{row.label}</div>
                          <div
                            className={`grid gap-2 ${
                              comparedPhones.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                            }`}
                          >
                            {comparedPhones.map((phone) => {
                              const variant = getActiveVariantForPhone(phone);
                              const num = row.getNumeric ? row.getNumeric(phone, variant) : undefined;
                              const isLeader = bestValue !== undefined && num === bestValue;
                              return (
                                <div
                                  key={`${phone.id}-${row.label}`}
                                  className={`p-2.5 rounded-lg border text-xs tabular-nums ${
                                    isLeader
                                      ? 'bg-[#047857]/[0.06] border-[#047857]/35 text-[#0F172A]'
                                      : 'bg-[#F8F9FA] border-[#E2E8F0] text-[#334155]'
                                  }`}
                                >
                                  <div className="text-[11px] font-medium text-[#64748B] truncate mb-0.5">
                                    {phone.model}
                                  </div>
                                  <div className={isLeader ? 'font-semibold text-[#0F172A]' : 'font-medium'}>
                                    {row.getValue(phone, variant)}
                                  </div>
                                  {isLeader && (
                                    <div className="text-[10px] font-semibold text-[#047857] mt-0.5">
                                      {row.leaderText ?? (row.higherIsBetter ? 'Leader' : 'Best')}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </div>

          {/* Desktop Comparison Matrix (md and above) */}
          <div className="hidden md:block mt-5 bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2E8F0]">
                  <th className="sticky left-0 z-20 w-56 p-5 align-top bg-[#F8F9FA] border-r border-[#E2E8F0] shadow-[2px_0_6px_-2px_rgba(15,23,42,0.06)]">
                    <span className="text-xs font-semibold text-[#475569]">Models Compared</span>
                    <p className="mt-1 text-xs font-normal text-[#64748B] leading-relaxed">
                      Switch devices or RAM/storage configurations to compare PKR pricing and hardware.
                    </p>
                  </th>
                  {comparedPhones.map((phone, idx) => {
                    const activeVariant = getActiveVariantForPhone(phone);
                    const selectedVariantIdx =
                      slotVariantMap[phone.id] ?? getPrimaryVariantIndex(phone);
                    return (
                      <th
                        key={phone.id}
                        className="p-5 align-top min-w-[230px] border-r last:border-r-0 border-[#E2E8F0]"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <select
                            aria-label={`Select phone for slot ${idx + 1}`}
                            value={phone.id}
                            onChange={(e) => handleReplaceSlot(idx, e.target.value)}
                            className="w-full h-11 px-2.5 text-xs font-medium bg-[#F8F9FA] border border-[#CBD5E1] rounded-md text-[#0F172A] focus:border-[#047857]"
                          >
                            {allPhones.map((candidate) => (
                              <option key={candidate.id} value={candidate.id}>
                                {candidate.brand} {candidate.model}
                              </option>
                            ))}
                          </select>

                          {comparedPhones.length > 2 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSlot(phone.id)}
                              aria-label={`Remove ${phone.model}`}
                              className="w-11 h-11 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] shrink-0 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        {phone.variants.length > 1 && (
                          <select
                            aria-label={`Select configuration for ${phone.model}`}
                            value={selectedVariantIdx}
                            onChange={(e) =>
                              setSlotVariantMap((prev) => ({
                                ...prev,
                                [phone.id]: Number(e.target.value),
                              }))
                            }
                            className="w-full h-10 px-2.5 mb-3 text-xs font-mono bg-white border border-[#CBD5E1] rounded-md text-[#334155] focus:border-[#047857]"
                          >
                            {phone.variants.map((v, vIdx) => (
                              <option key={v.label} value={vIdx}>
                                {v.label} — {formatPkr(v.pricePkr)}
                              </option>
                            ))}
                          </select>
                        )}

                        <a
                          href={`/phones/${phone.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/phones/${phone.slug}`);
                          }}
                          className="block aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F1F5F9] mb-3"
                        >
                          <PhoneHardwareVisual phone={phone} />
                        </a>

                        <a
                          href={`/phones/${phone.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/phones/${phone.slug}`);
                          }}
                          className="font-display text-base font-bold text-[#0F172A] hover:text-[#047857] transition-colors block"
                        >
                          {phone.brand} {phone.model}
                        </a>
                        <div className="font-mono tabular-nums text-sm font-semibold text-[#047857] mt-1">
                          {formatPkr(activeVariant?.pricePkr ?? phone.pricePkr)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E2E8F0]">
                {groupedVisibleRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={comparedPhones.length + 1}
                      className="p-10 text-center text-sm text-[#475569]"
                    >
                      All specifications in this category are identical across the selected models. Uncheck{' '}
                      <strong className="font-medium text-[#0F172A]">Differences only</strong> to show matching specs.
                    </td>
                  </tr>
                ) : (
                  groupedVisibleRows.map((group) => (
                    <Fragment key={group.section}>
                      <tr className="bg-[#F8F9FA]">
                        <th
                          colSpan={comparedPhones.length + 1}
                          scope="colgroup"
                          className="py-2.5 px-5 text-xs font-display font-semibold text-[#0F172A] border-b border-[#E2E8F0]"
                        >
                          {group.section}
                        </th>
                      </tr>
                      {group.rows.map((row) => {
                        const bestValue = computeBestValue(row);
                        return (
                          <tr key={row.label} className="hover:bg-[#F8F9FA]/70">
                            <td className="sticky left-0 z-10 p-4 bg-[#F8F9FA] border-r border-[#E2E8F0] align-top shadow-[2px_0_6px_-2px_rgba(15,23,42,0.06)]">
                              <div className="text-sm font-medium text-[#0F172A]">
                                {row.label}
                              </div>
                            </td>
                            {comparedPhones.map((phone) => {
                              const variant = getActiveVariantForPhone(phone);
                              const num = row.getNumeric ? row.getNumeric(phone, variant) : undefined;
                              const isLeader = bestValue !== undefined && num === bestValue;
                              return (
                                <td
                                  key={`${phone.id}-${row.label}`}
                                  className={`p-4 text-sm align-top border-r last:border-r-0 border-[#E2E8F0] tabular-nums ${
                                    isLeader
                                      ? 'bg-[#047857]/[0.05] font-semibold text-[#0F172A]'
                                      : 'text-[#334155]'
                                  }`}
                                >
                                  <div>{row.getValue(phone, variant)}</div>
                                  {isLeader && (
                                    <div className="text-[11px] font-medium text-[#047857] mt-0.5">
                                      {row.leaderText ??
                                        (row.higherIsBetter
                                          ? 'Category Leader'
                                          : 'Lowest Cost / Weight')}
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
