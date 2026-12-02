import { useMemo } from 'react';
import { BRANDS } from '../../data/brands';
import { BrandSlug, Smartphone } from '../../types/smartphone';
import { formatPkr, getPrimaryVariant } from '../../utils/formatters';

interface AdminCatalogOverviewProps {
  phones: Smartphone[];
  firestoreCount: number;
  catalogSource: 'firestore' | 'local-fallback' | 'local-only';
  catalogLoading: boolean;
  selectedBrand: BrandSlug | 'all';
  onSelectBrand: (brand: BrandSlug | 'all') => void;
}

export function AdminCatalogOverview({
  phones,
  firestoreCount,
  catalogSource,
  catalogLoading,
  selectedBrand,
  onSelectBrand,
}: AdminCatalogOverviewProps) {
  const stats = useMemo(() => {
    let ptaReadyCount = 0;
    let fiveGCount = 0;
    let featuredCount = 0;
    let minPrice = Number.POSITIVE_INFINITY;
    let maxPrice = 0;

    const brandCounts = new Map<BrandSlug, number>();
    for (const brand of BRANDS) {
      brandCounts.set(brand.slug, 0);
    }

    for (const phone of phones) {
      if (phone.ptaStatus !== 'Non-PTA (Factory Unlocked)') {
        ptaReadyCount += 1;
      }
      if (phone.specs.connectivity.network === '5G') {
        fiveGCount += 1;
      }
      if (phone.featured) {
        featuredCount += 1;
      }
      const primaryPrice = getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr;
      if (primaryPrice < minPrice) minPrice = primaryPrice;
      if (primaryPrice > maxPrice) maxPrice = primaryPrice;

      brandCounts.set(phone.brandSlug, (brandCounts.get(phone.brandSlug) ?? 0) + 1);
    }

    const activeBrandsCount = Array.from(brandCounts.values()).filter((c) => c > 0).length;

    return {
      totalPhones: phones.length,
      ptaReadyCount,
      fiveGCount,
      featuredCount,
      activeBrandsCount,
      minPrice: Number.isFinite(minPrice) ? minPrice : null,
      maxPrice: maxPrice > 0 ? maxPrice : null,
      brandCounts,
    };
  }, [phones]);

  return (
    <section
      aria-label="Smartphone Catalog Overview"
      className="mt-6 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden"
    >
      {/* Top KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]">
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#475569]">Total Smartphones</p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
              {catalogLoading && phones.length === 0 ? '—' : stats.totalPhones}
            </span>
            <span className="text-xs text-[#475569] font-mono tabular-nums">
              {catalogSource === 'firestore'
                ? `${firestoreCount} in Firestore`
                : 'Local backup'}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#64748B] tabular-nums">
            {stats.activeBrandsCount} of {BRANDS.length} brands active
          </p>
        </div>

        <div className="p-4 sm:p-5 border-l border-[#E2E8F0] lg:border-l-0">
          <p className="text-xs font-medium text-[#475569]">PTA Approved / Official</p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
              {catalogLoading && phones.length === 0 ? '—' : stats.ptaReadyCount}
            </span>
            <span className="text-xs text-[#475569] font-mono tabular-nums">
              / {stats.totalPhones}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#64748B] tabular-nums">
            {stats.totalPhones - stats.ptaReadyCount} factory unlocked
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-[#475569]">5G &amp; Flagships</p>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
              {catalogLoading && phones.length === 0 ? '—' : stats.fiveGCount}
            </span>
            <span className="text-xs text-[#475569]">5G models</span>
          </div>
          <p className="mt-1 text-xs text-[#64748B] tabular-nums">
            {stats.featuredCount} featured flagships
          </p>
        </div>

        <div className="p-4 sm:p-5 border-l border-[#E2E8F0] lg:border-l-0">
          <p className="text-xs font-medium text-[#475569]">Catalog PKR Range</p>
          <div className="mt-1.5 font-mono text-sm sm:text-base font-semibold text-[#0F172A] tabular-nums">
            {stats.minPrice !== null && stats.maxPrice !== null
              ? `${formatPkr(stats.minPrice)}`
              : '—'}
          </div>
          <p className="mt-1 text-xs text-[#64748B] font-mono tabular-nums">
            {stats.maxPrice !== null ? `Up to ${formatPkr(stats.maxPrice)}` : 'No active listings'}
          </p>
        </div>
      </div>

      {/* Brand-wise Distribution */}
      <div className="border-t border-[#E2E8F0] bg-[#F8F9FA]/70 px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <h2 className="font-display text-sm font-semibold text-[#0F172A]">
              Brand-Wise Catalog Breakdown
            </h2>
            <span aria-hidden="true">·</span>
            <span>Select a brand to filter listings</span>
          </div>

          {selectedBrand !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectBrand('all')}
              className="inline-flex items-center px-3 min-h-[36px] text-xs font-medium text-[#047857] hover:text-[#065F46] hover:bg-[#047857]/10 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              Show All Brands ({stats.totalPhones})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {BRANDS.map((brand) => {
            const count = stats.brandCounts.get(brand.slug) ?? 0;
            const isSelected = selectedBrand === brand.slug;
            return (
              <button
                key={brand.slug}
                type="button"
                aria-pressed={isSelected}
                title={`${brand.name} — ${brand.availabilityLabel}${
                  brand.firestoreRulesCompatible ? '' : ' (Local Directory)'
                }`}
                onClick={() => onSelectBrand(isSelected ? 'all' : brand.slug)}
                className={`min-h-[44px] px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#047857]/10 border-[#047857] text-[#065F46]'
                    : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#94A3B8]'
                }`}
              >
                <span className="text-xs font-medium truncate">{brand.name}</span>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                    isSelected
                      ? 'text-[#065F46]'
                      : count > 0
                      ? 'text-[#0F172A]'
                      : 'text-[#94A3B8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
