import { Check, ChevronDown, ChevronUp, Pencil, RotateCcw, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  MARKET_PRICES_UPDATED_EVENT,
  listMarketPriceRanges,
  resetMarketPriceRangeOverrides,
  saveMarketPriceRange,
} from '../../services/marketPriceRepository';
import {
  CatalogMatchStatus,
  MARKET_APPROVAL_CATEGORIES,
  MarketApprovalCategory,
  MarketDeviceCondition,
  MarketPriceRangeEntry,
  MarketSimStatus,
  TARGET_PRICE_BRANDS,
  TargetPriceBrandSlug,
} from '../../types/marketPrice';
import { Smartphone } from '../../types/smartphone';
import { formatPriceRangePkr } from '../../utils/formatters';

interface MarketPriceRangesPanelProps {
  phones: Smartphone[];
  onNavigate: (path: string) => void;
  onStatusMessage: (msg: string) => void;
  onErrorMessage: (msg: string) => void;
}

const CONDITIONS: MarketDeviceCondition[] = [
  'Sealed / Box-Pack',
  'Fresh / Like-New',
  'Used',
  'Kit Only',
  'Mixed Market Condition',
];

const SIM_STATUSES: MarketSimStatus[] = [
  'Dual SIM',
  'Physical + eSIM',
  'Single SIM',
  'SIM Unlocked',
  'SIM Locked',
  'Standard',
];

const INITIAL_VISIBLE_ROWS = 25;

export function MarketPriceRangesPanel({
  phones,
  onNavigate,
  onStatusMessage,
  onErrorMessage,
}: MarketPriceRangesPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const [entriesNonce, setEntriesNonce] = useState(0);
  const [brandFilter, setBrandFilter] = useState<TargetPriceBrandSlug | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<MarketApprovalCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<CatalogMatchStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_ROWS);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftMin, setDraftMin] = useState('');
  const [draftMax, setDraftMax] = useState('');
  const [draftCondition, setDraftCondition] = useState<MarketDeviceCondition>('Mixed Market Condition');
  const [draftSim, setDraftSim] = useState<MarketSimStatus>('Standard');

  useEffect(() => {
    const handleUpdate = () => setEntriesNonce((n) => n + 1);
    window.addEventListener(MARKET_PRICES_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(MARKET_PRICES_UPDATED_EVENT, handleUpdate);
  }, []);

  const allEntries = useMemo(() => {
    void entriesNonce;
    return listMarketPriceRanges();
  }, [entriesNonce]);

  const phoneSlugById = useMemo(
    () => new Map(phones.map((p) => [p.id, p.slug])),
    [phones]
  );

  const summary = useMemo(() => {
    const uniqueCatalogModels = new Set<string>();
    const uniqueUncataloguedModels = new Set<string>();
    const categoryCounts = new Map<MarketApprovalCategory, number>();
    for (const cat of MARKET_APPROVAL_CATEGORIES) {
      categoryCounts.set(cat, 0);
    }
    for (const entry of allEntries) {
      categoryCounts.set(entry.approvalCategory, (categoryCounts.get(entry.approvalCategory) ?? 0) + 1);
      if (entry.phoneId) {
        uniqueCatalogModels.add(entry.phoneId);
      } else {
        uniqueUncataloguedModels.add(`${entry.brandSlug}:${entry.modelName}`);
      }
    }
    return {
      totalRanges: allEntries.length,
      catalogModelsCount: uniqueCatalogModels.size,
      uncataloguedModelsCount: uniqueUncataloguedModels.size,
      categoryCounts,
    };
  }, [allEntries]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((entry) => {
      if (brandFilter !== 'all' && entry.brandSlug !== brandFilter) return false;
      if (categoryFilter !== 'all' && entry.approvalCategory !== categoryFilter) return false;
      if (statusFilter !== 'all' && entry.catalogStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        entry.brand.toLowerCase().includes(q) ||
        entry.modelName.toLowerCase().includes(q) ||
        entry.variantLabel.toLowerCase().includes(q) ||
        entry.approvalCategory.toLowerCase().includes(q)
      );
    });
  }, [allEntries, brandFilter, categoryFilter, statusFilter, query]);

  const visibleEntries = filteredEntries.slice(0, visibleLimit);

  const startEdit = (entry: MarketPriceRangeEntry) => {
    setEditingId(entry.id);
    setDraftMin(String(entry.minPricePkr));
    setDraftMax(String(entry.maxPricePkr));
    setDraftCondition(entry.condition);
    setDraftSim(entry.simStatus);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const commitEdit = (entry: MarketPriceRangeEntry) => {
    const minVal = Math.round(Number(draftMin));
    const maxVal = Math.round(Number(draftMax));
    if (!Number.isFinite(minVal) || !Number.isFinite(maxVal) || minVal < 1000 || maxVal < minVal) {
      onErrorMessage('Market price range must have valid PKR values with max >= min (at least Rs. 1,000).');
      return;
    }
    try {
      saveMarketPriceRange({
        ...entry,
        minPricePkr: minVal,
        maxPricePkr: maxVal,
        condition: draftCondition,
        simStatus: draftSim,
      });
      setEditingId(null);
      onStatusMessage(
        `Updated market price range for ${entry.brand} ${entry.modelName} (${entry.variantLabel} · ${entry.approvalCategory}).`
      );
    } catch (error) {
      onErrorMessage(error instanceof Error ? error.message : 'Unable to save market price range.');
    }
  };

  const handleResetOverrides = () => {
    resetMarketPriceRangeOverrides();
    setEditingId(null);
    onStatusMessage('Restored researched Pakistan market price ranges across all 5 target brands.');
  };

  return (
    <section
      aria-label="Researched Pakistan Market Price Ranges"
      className="mt-6 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden"
    >
      <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            Pakistan Market Price Ranges (5 Target Brands)
          </h2>
          <p className="text-xs text-[#475569] leading-relaxed max-w-3xl">
            Clean multi-source market PKR ranges for Samsung Flagships, Apple iPhone, Google Pixel,
            Motorola, and OnePlus across all 7 PTA/approval categories. Existing phone specs, images,
            and catalog IDs remain untouched.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums text-[#334155]">
            <span>
              <strong>{summary.totalRanges}</strong> market ranges
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong>{summary.catalogModelsCount}</strong> catalogued models covered
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong>{summary.uncataloguedModelsCount}</strong> uncatalogued market models flagged
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleResetOverrides}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Ranges
          </button>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer whitespace-nowrap"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide Price Matrix
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Manage Price Ranges
              </>
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-[#E2E8F0] p-5 bg-[#F8F9FA]/50 space-y-4">
          {/* 7-Category Coverage Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {MARKET_APPROVAL_CATEGORIES.map((category) => {
              const count = summary.categoryCounts.get(category) ?? 0;
              const isSelected = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setCategoryFilter(isSelected ? 'all' : category);
                    setVisibleLimit(INITIAL_VISIBLE_ROWS);
                  }}
                  className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#047857]/10 border-[#047857] text-[#065F46]'
                      : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="font-mono tabular-nums text-sm font-bold">{count}</div>
                  <div className="text-[11px] leading-tight mt-0.5 line-clamp-2">{category}</div>
                </button>
              );
            })}
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-4 relative">
              <Search className="w-4 h-4 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(INITIAL_VISIBLE_ROWS);
                }}
                placeholder="Filter model, variant, or approval..."
                aria-label="Filter market price ranges"
                className="w-full h-11 pl-9 pr-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A]"
              />
            </div>

            <div className="sm:col-span-3">
              <select
                value={brandFilter}
                onChange={(e) => {
                  setBrandFilter(e.target.value as TargetPriceBrandSlug | 'all');
                  setVisibleLimit(INITIAL_VISIBLE_ROWS);
                }}
                aria-label="Filter by target brand"
                className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A]"
              >
                <option value="all">All 5 Target Brands</option>
                {TARGET_PRICE_BRANDS.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as CatalogMatchStatus | 'all');
                  setVisibleLimit(INITIAL_VISIBLE_ROWS);
                }}
                aria-label="Filter by catalog match status"
                className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A]"
              >
                <option value="all">All Catalog States</option>
                <option value="matched">Catalogued Models</option>
                <option value="variant-mismatch">Variant Mismatch</option>
                <option value="uncatalogued">Uncatalogued Models</option>
              </select>
            </div>

            <div className="sm:col-span-2 text-xs font-mono tabular-nums text-[#475569] sm:text-right">
              {filteredEntries.length} / {allEntries.length} rows
            </div>
          </div>

          {/* Ranges Table */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8F9FA] text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-4">Model &amp; Variant</th>
                  <th className="py-3 px-4">Approval Category</th>
                  <th className="py-3 px-4">Condition &amp; SIM</th>
                  <th className="py-3 px-4">Market Price Range</th>
                  <th className="py-3 px-4 text-right">Edit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {visibleEntries.map((entry) => {
                  const isEditing = editingId === entry.id;
                  const matchedSlug = entry.phoneId ? phoneSlugById.get(entry.phoneId) : undefined;
                  return (
                    <tr key={entry.id} className="hover:bg-[#F8F9FA]">
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#0F172A]">
                          {matchedSlug ? (
                            <a
                              href={`/phones/${matchedSlug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`/phones/${matchedSlug}`);
                              }}
                              className="hover:text-[#047857]"
                            >
                              {entry.brand} {entry.modelName}
                            </a>
                          ) : (
                            <span>
                              {entry.brand} {entry.modelName}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#475569] mt-0.5">
                          <span className="font-mono tabular-nums">{entry.variantLabel}</span>
                          {entry.catalogStatus !== 'matched' && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="text-amber-800 font-medium">
                                {entry.catalogStatus === 'variant-mismatch'
                                  ? 'Variant not in catalog'
                                  : 'Not in phone catalog'}
                              </span>
                            </>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4 text-xs font-medium text-[#0F172A]">
                        {entry.approvalCategory}
                      </td>

                      <td className="py-3 px-4 text-xs text-[#475569]">
                        {isEditing ? (
                          <div className="flex flex-col gap-1.5">
                            <select
                              value={draftCondition}
                              onChange={(e) =>
                                setDraftCondition(e.target.value as MarketDeviceCondition)
                              }
                              aria-label="Edit device condition"
                              className="h-9 px-2 bg-white border border-[#CBD5E1] rounded-md text-xs text-[#0F172A]"
                            >
                              {CONDITIONS.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                            <select
                              value={draftSim}
                              onChange={(e) => setDraftSim(e.target.value as MarketSimStatus)}
                              aria-label="Edit SIM status"
                              className="h-9 px-2 bg-white border border-[#CBD5E1] rounded-md text-xs text-[#0F172A]"
                            >
                              {SIM_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <span>
                            {entry.condition} · {entry.simStatus}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#0F172A]">
                        {isEditing ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min={1000}
                              value={draftMin}
                              onChange={(e) => setDraftMin(e.target.value)}
                              aria-label="Minimum PKR"
                              className="w-24 h-9 px-2 bg-white border border-[#CBD5E1] rounded-md text-xs font-mono tabular-nums"
                            />
                            <span className="text-[#64748B]">–</span>
                            <input
                              type="number"
                              min={1000}
                              value={draftMax}
                              onChange={(e) => setDraftMax(e.target.value)}
                              aria-label="Maximum PKR"
                              className="w-24 h-9 px-2 bg-white border border-[#CBD5E1] rounded-md text-xs font-mono tabular-nums"
                            />
                          </div>
                        ) : (
                          formatPriceRangePkr(entry.minPricePkr, entry.maxPricePkr)
                        )}
                      </td>

                      <td className="py-3 px-4 text-right">
                        {isEditing ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => commitEdit(entry)}
                              aria-label="Save price range"
                              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#047857] hover:bg-[#047857]/10 cursor-pointer"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={cancelEdit}
                              aria-label="Cancel edit"
                              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => startEdit(entry)}
                            aria-label={`Edit price range for ${entry.modelName}`}
                            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#475569] hover:text-[#047857] hover:bg-[#047857]/10 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {visibleEntries.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-sm text-[#475569]">
                      No market price ranges match the active filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filteredEntries.length > visibleLimit && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 40)}
                className="px-4 min-h-[40px] text-xs font-medium text-[#047857] bg-white border border-[#CBD5E1] hover:border-[#047857] rounded-lg cursor-pointer"
              >
                Show More ({filteredEntries.length - visibleLimit} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
