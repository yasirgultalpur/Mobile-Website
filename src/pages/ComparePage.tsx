import { Plus, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PhoneHardwareVisual } from '../components/PhoneHardwareVisual';
import { Smartphone } from '../types/smartphone';
import { formatPkr, getPrimaryVariant } from '../utils/formatters';

interface ComparePageProps {
  allPhones: Smartphone[];
  selectedIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onNavigate: (path: string, options?: { replace?: boolean; scrollTop?: boolean }) => void;
}

interface SpecRowDef {
  section: string;
  label: string;
  getValue: (p: Smartphone) => string;
  getNumeric?: (p: Smartphone) => number | undefined;
  higherIsBetter?: boolean;
}

const COMPARE_ROWS: SpecRowDef[] = [
  {
    section: 'Market & Pricing',
    label: 'Official Price (PKR)',
    getValue: (p) => formatPkr(getPrimaryVariant(p)?.pricePkr ?? p.pricePkr),
    getNumeric: (p) => getPrimaryVariant(p)?.pricePkr ?? p.pricePkr,
    higherIsBetter: false,
  },
  {
    section: 'Market & Pricing',
    label: 'PTA Approval Status',
    getValue: (p) => p.ptaStatus,
  },
  {
    section: 'Market & Pricing',
    label: 'Network',
    getValue: (p) => p.specs.connectivity.network,
  },
  {
    section: 'Display',
    label: 'Screen Size & Panel',
    getValue: (p) => `${p.specs.display.sizeInches}" ${p.specs.display.type}`,
  },
  {
    section: 'Display',
    label: 'Refresh Rate',
    getValue: (p) => `${p.specs.display.refreshRateHz} Hz`,
    getNumeric: (p) => p.specs.display.refreshRateHz,
    higherIsBetter: true,
  },
  {
    section: 'Display',
    label: 'Peak Brightness',
    getValue: (p) => `${p.specs.display.peakBrightnessNits} nits`,
    getNumeric: (p) => p.specs.display.peakBrightnessNits,
    higherIsBetter: true,
  },
  {
    section: 'Performance & Memory',
    label: 'Processor (Chipset)',
    getValue: (p) => p.specs.performance.chipset,
  },
  {
    section: 'Performance & Memory',
    label: 'RAM & Storage',
    getValue: (p) => getPrimaryVariant(p)?.label ?? `${p.specs.memory.ramOptionsGb[0]}GB`,
    getNumeric: (p) => getPrimaryVariant(p)?.ramGb ?? p.specs.memory.ramOptionsGb[0],
    higherIsBetter: true,
  },
  {
    section: 'Performance & Memory',
    label: 'Operating System',
    getValue: (p) => p.specs.performance.os,
  },
  {
    section: 'Performance & Memory',
    label: 'AnTuTu Score (v10)',
    getValue: (p) =>
      p.specs.performance.antutuScore
        ? new Intl.NumberFormat('en-PK').format(p.specs.performance.antutuScore)
        : '—',
    getNumeric: (p) => p.specs.performance.antutuScore,
    higherIsBetter: true,
  },
  {
    section: 'Camera',
    label: 'Main Camera Sensor',
    getValue: (p) => `${p.specs.camera.mainMp} MP`,
    getNumeric: (p) => p.specs.camera.mainMp,
    higherIsBetter: true,
  },
  {
    section: 'Camera',
    label: 'Rear Setup',
    getValue: (p) => p.specs.camera.rearSetup,
  },
  {
    section: 'Camera',
    label: 'Front Selfie Camera',
    getValue: (p) => `${p.specs.camera.frontMp} MP`,
    getNumeric: (p) => p.specs.camera.frontMp,
    higherIsBetter: true,
  },
  {
    section: 'Battery & Charging',
    label: 'Battery Capacity',
    getValue: (p) => `${p.specs.battery.capacityMah} mAh`,
    getNumeric: (p) => p.specs.battery.capacityMah,
    higherIsBetter: true,
  },
  {
    section: 'Battery & Charging',
    label: 'Fast Charging Speed',
    getValue: (p) => `${p.specs.battery.wiredChargingW}W Wired`,
    getNumeric: (p) => p.specs.battery.wiredChargingW,
    higherIsBetter: true,
  },
  {
    section: 'Build & Extras',
    label: 'Water / Dust Rating',
    getValue: (p) => p.specs.build.ipRating,
  },
  {
    section: 'Build & Extras',
    label: 'Weight',
    getValue: (p) => `${p.specs.build.weightG} g`,
    getNumeric: (p) => p.specs.build.weightG,
    higherIsBetter: false,
  },
];

export function ComparePage({
  allPhones,
  selectedIds,
  onSetCompareIds,
  onNavigate,
}: ComparePageProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const comparedPhones = useMemo(() => {
    const resolved = selectedIds
      .map((id) => allPhones.find((p) => p.id === id))
      .filter((p): p is Smartphone => Boolean(p));

    if (resolved.length > 0) return resolved.slice(0, 3);
    return allPhones.slice(0, 2);
  }, [allPhones, selectedIds]);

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

  const visibleRows = useMemo(() => {
    if (!onlyDifferences || comparedPhones.length < 2) return COMPARE_ROWS;
    return COMPARE_ROWS.filter((row) => {
      const vals = comparedPhones.map((p) => row.getValue(p));
      return new Set(vals).size > 1;
    });
  }, [onlyDifferences, comparedPhones]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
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
            <span className="text-[#0F172A] font-medium">Compare Phones</span>
          </nav>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Side-by-Side Specification Comparison
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Compare up to 3 smartphones across PKR pricing, processors, cameras, and battery endurance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <label className="inline-flex items-center gap-2 min-h-[44px] px-1 text-xs font-medium text-[#0F172A] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyDifferences}
              onChange={(e) => setOnlyDifferences(e.target.checked)}
              className="w-4 h-4 accent-[#047857] rounded"
            />
            Highlight differences only
          </label>

          {allPhones.length > comparedPhones.length && comparedPhones.length < 3 && (
            <button
              type="button"
              onClick={handleAddThird}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
            Add smartphones in the Catalog Admin or restore the default catalog to run side-by-side comparisons.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="mt-4 px-5 min-h-[44px] text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
          >
            Open Catalog Admin
          </button>
        </div>
      ) : (
      /* Comparison Matrix with sticky specification label column on mobile */
      <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0]">
              <th className="sticky left-0 z-20 w-36 sm:w-48 p-3.5 sm:p-5 align-top bg-[#F8F9FA] border-r border-[#E2E8F0] shadow-[2px_0_6px_-2px_rgba(15,23,42,0.06)]">
                <span className="text-xs font-semibold text-[#475569]">Models Compared</span>
                <p className="mt-1 text-xs font-normal text-[#475569]">
                  Switch any slot to compare another device.
                </p>
              </th>
              {comparedPhones.map((phone, idx) => (
                <th key={phone.id} className="p-4 sm:p-5 align-top min-w-[210px] border-r last:border-r-0 border-[#E2E8F0]">
                  <div className="flex items-center justify-between gap-2 mb-3">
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
                    {formatPkr(getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8F0]">
            {visibleRows.map((row) => {
              const numericValues = row.getNumeric
                ? comparedPhones.map((p) => row.getNumeric!(p)).filter((n): n is number => n !== undefined)
                : [];
              const bestValue =
                numericValues.length >= 2 && new Set(numericValues).size > 1
                  ? row.higherIsBetter
                    ? Math.max(...numericValues)
                    : Math.min(...numericValues)
                  : undefined;

              return (
                <tr key={row.label} className="hover:bg-[#F8F9FA]/70">
                  <td className="sticky left-0 z-10 p-3.5 sm:p-4 bg-[#F8F9FA] border-r border-[#E2E8F0] align-top shadow-[2px_0_6px_-2px_rgba(15,23,42,0.06)]">
                    <div className="text-[11px] text-[#475569]">{row.section}</div>
                    <div className="text-xs sm:text-sm font-medium text-[#0F172A]">{row.label}</div>
                  </td>
                  {comparedPhones.map((phone) => {
                    const num = row.getNumeric ? row.getNumeric(phone) : undefined;
                    const isLeader = bestValue !== undefined && num === bestValue;
                    return (
                      <td
                        key={`${phone.id}-${row.label}`}
                        className={`p-4 text-sm align-top border-r last:border-r-0 border-[#E2E8F0] tabular-nums ${
                          isLeader ? 'bg-[#047857]/[0.04] font-semibold text-[#0F172A]' : 'text-[#334155]'
                        }`}
                      >
                        <div>{row.getValue(phone)}</div>
                        {isLeader && (
                          <div className="text-[11px] font-medium text-[#047857] mt-0.5">
                            {row.higherIsBetter ? 'Category Leader' : 'Lowest Cost / Weight'}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
}
