import { ArrowRight, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { PhoneCard } from '../components/PhoneCard';
import { BRANDS } from '../data/brands';
import { SEO_GUIDES, SeoGuideCategory } from '../data/seoGuides';
import { BrandSlug, Smartphone } from '../types/smartphone';
import {
  computeCameraGamingScore,
  getReleaseSortKey,
  selectCuratedHomepageCategories,
} from '../utils/curatedHome';
import { PRICE_RANGES, PriceRangeKey, getPositivePrice, getPrimaryVariant } from '../utils/formatters';
import { isPtaEligibleBrand } from '../utils/ptaPolicy';

export type NetworkFilter = 'all' | '5G' | '4G LTE';
export type PtaFilter = 'all' | 'pta-ready' | 'official-pta' | 'non-pta-available';
export type RamFilter = 'all' | '6' | '8' | '12';
export type FeatureFilter = 'all' | 'battery-5000' | 'refresh-120' | 'wireless' | 'nfc';
export type SortOption =
  | 'popular'
  | 'latest'
  | 'camera-gaming'
  | 'price-asc'
  | 'price-desc'
  | 'battery-desc'
  | 'camera-desc';

interface HomePageProps {
  phones: Smartphone[];
  compareIds: string[];
  initialBrand?: BrandSlug | 'all';
  initialQuery?: string;
  initialBudget?: PriceRangeKey;
  initialNetwork?: NetworkFilter;
  initialPta?: PtaFilter;
  initialRam?: RamFilter;
  initialFeature?: FeatureFilter;
  initialSort?: SortOption;
  initialPage?: number;
  isCatalogView?: boolean;
  isLoadingCatalog?: boolean;
  onSelectPhone: (slug: string) => void;
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string, options?: { hash?: string; scrollTop?: boolean; replace?: boolean }) => void;
}

const PAGE_SIZE = 24;
const TAB_KEYS: (BrandSlug | 'all')[] = ['all', ...BRANDS.map((b) => b.slug)];

function buildCatalogUrl(
  paramsState: {
    brand: BrandSlug | 'all';
    query: string;
    budget: PriceRangeKey;
    network: NetworkFilter;
    pta: PtaFilter;
    ram: RamFilter;
    feature: FeatureFilter;
    sort: SortOption;
    pageNumber?: number;
  },
  isHomeBase: boolean
): string {
  const base =
    paramsState.brand !== 'all'
      ? `/brand/${paramsState.brand}`
      : isHomeBase
      ? '/'
      : '/phones';
  const params = new URLSearchParams();
  const trimmed = paramsState.query.trim();
  if (trimmed) params.set('q', trimmed);
  if (paramsState.budget !== 'all') params.set('budget', paramsState.budget);
  if (paramsState.network !== 'all') params.set('network', paramsState.network);
  if (paramsState.pta !== 'all') params.set('pta', paramsState.pta);
  if (paramsState.ram !== 'all') params.set('ram', paramsState.ram);
  if (paramsState.feature !== 'all') params.set('feature', paramsState.feature);
  if (paramsState.sort !== 'popular') params.set('sort', paramsState.sort);
  if (paramsState.pageNumber && paramsState.pageNumber > 1) {
    params.set('page', String(paramsState.pageNumber));
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

function getPaginationTokens(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }
  const tokens: (number | 'ellipsis')[] = [1];
  const windowStart = Math.max(2, currentPage - 1);
  const windowEnd = Math.min(totalPages - 1, currentPage + 1);

  if (windowStart > 2) tokens.push('ellipsis');
  for (let p = windowStart; p <= windowEnd; p += 1) {
    tokens.push(p);
  }
  if (windowEnd < totalPages - 1) tokens.push('ellipsis');
  tokens.push(totalPages);
  return tokens;
}

export function HomePage({
  phones,
  compareIds,
  initialBrand = 'all',
  initialQuery = '',
  initialBudget = 'all',
  initialNetwork = 'all',
  initialPta = 'all',
  initialRam = 'all',
  initialFeature = 'all',
  initialSort = 'popular',
  initialPage = 1,
  isCatalogView = false,
  isLoadingCatalog = false,
  onSelectPhone,
  onToggleCompare,
  onNavigate,
}: HomePageProps) {
  const [selectedBrand, setSelectedBrand] = useState<BrandSlug | 'all'>(initialBrand);
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [heroSearch, setHeroSearch] = useState(initialQuery);
  const [budget, setBudget] = useState<PriceRangeKey>(initialBudget);
  const [networkFilter, setNetworkFilter] = useState<NetworkFilter>(initialNetwork);
  const [ptaFilter, setPtaFilter] = useState<PtaFilter>(initialPta);
  const [ramFilter, setRamFilter] = useState<RamFilter>(initialRam);
  const [featureFilter, setFeatureFilter] = useState<FeatureFilter>(initialFeature);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [currentPage, setCurrentPage] = useState<number>(Math.max(1, initialPage));
  const [specFiltersOpen, setSpecFiltersOpen] = useState<boolean>(
    initialNetwork !== 'all' ||
      initialPta !== 'all' ||
      initialRam !== 'all' ||
      initialFeature !== 'all'
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Sync external URL changes (e.g., browser back/forward)
  useEffect(() => {
    setSelectedBrand(initialBrand);
  }, [initialBrand]);

  useEffect(() => {
    setSearchInput((prev) => (prev.trim() === initialQuery.trim() ? prev : initialQuery));
    setHeroSearch((prev) => (prev.trim() === initialQuery.trim() ? prev : initialQuery));
  }, [initialQuery]);

  useEffect(() => {
    setBudget(initialBudget);
  }, [initialBudget]);

  useEffect(() => {
    setNetworkFilter(initialNetwork);
    setPtaFilter(initialPta);
    setRamFilter(initialRam);
    setFeatureFilter(initialFeature);
    setSortBy(initialSort);
    if (
      initialNetwork !== 'all' ||
      initialPta !== 'all' ||
      initialRam !== 'all' ||
      initialFeature !== 'all'
    ) {
      setSpecFiltersOpen(true);
    }
  }, [initialNetwork, initialPta, initialRam, initialFeature, initialSort]);

  useEffect(() => {
    setCurrentPage(Math.max(1, initialPage));
  }, [initialPage]);

  const activeBrandMeta = useMemo(
    () => BRANDS.find((b) => b.slug === selectedBrand),
    [selectedBrand]
  );

  const curatedCategories = useMemo(
    () => (isCatalogView ? [] : selectCuratedHomepageCategories(phones)),
    [isCatalogView, phones]
  );

  const filteredPhones = useMemo(() => {
    if (!isCatalogView) return [];

    const query = searchInput.trim().toLowerCase();
    const budgetDef = PRICE_RANGES.find((r) => r.key === budget) ?? PRICE_RANGES[0];
    const minRam = ramFilter === 'all' ? 0 : Number(ramFilter);

    const list = phones.filter((phone) => {
      const effectivePrice = getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr;

      if (selectedBrand !== 'all' && phone.brandSlug !== selectedBrand) return false;
      if (effectivePrice < budgetDef.min || effectivePrice > budgetDef.max) return false;

      if (networkFilter !== 'all' && phone.specs.connectivity.network !== networkFilter) {
        return false;
      }

      if (ptaFilter === 'pta-ready' && phone.ptaStatus === 'Non-PTA (Factory Unlocked)') {
        return false;
      }
      if (ptaFilter === 'official-pta' && phone.ptaStatus !== 'Official PTA') {
        return false;
      }
      if (ptaFilter === 'non-pta-available') {
        const hasNonPta =
          phone.ptaStatus === 'Non-PTA (Factory Unlocked)' ||
          getPositivePrice(phone.nonPtaPricePkr) !== undefined ||
          phone.variants.some((v) => getPositivePrice(v.nonPtaPricePkr) !== undefined);
        if (!hasNonPta) return false;
      }

      if (minRam > 0) {
        const maxPhoneRam = Math.max(
          ...phone.specs.memory.ramOptionsGb,
          ...phone.variants.map((v) => v.ramGb),
          0
        );
        if (maxPhoneRam < minRam) return false;
      }

      if (featureFilter === 'battery-5000' && phone.specs.battery.capacityMah < 5000) {
        return false;
      }
      if (featureFilter === 'refresh-120' && phone.specs.display.refreshRateHz < 120) {
        return false;
      }
      if (
        featureFilter === 'wireless' &&
        getPositivePrice(phone.specs.battery.wirelessChargingW) === undefined
      ) {
        return false;
      }
      if (featureFilter === 'nfc' && !phone.specs.connectivity.nfc) {
        return false;
      }

      if (!query) return true;

      const haystack = [
        phone.brand,
        phone.model,
        phone.slug,
        phone.specs.performance.chipset,
        phone.specs.performance.cpu,
        phone.specs.performance.os,
        phone.specs.display.type,
        phone.specs.camera.rearSetup,
        phone.specs.connectivity.network,
        phone.ptaStatus,
        ...phone.specs.memory.ramOptionsGb.map((r) => `${r}gb`),
        ...phone.specs.memory.storageOptionsGb.map((s) => `${s}gb`),
        phone.summary,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    return [...list].sort((a, b) => {
      const aPrice = getPrimaryVariant(a)?.pricePkr ?? a.pricePkr;
      const bPrice = getPrimaryVariant(b)?.pricePkr ?? b.pricePkr;
      if (sortBy === 'latest') {
        return (
          getReleaseSortKey(b).localeCompare(getReleaseSortKey(a)) ||
          a.popularityRank - b.popularityRank
        );
      }
      if (sortBy === 'camera-gaming') {
        return (
          computeCameraGamingScore(b) - computeCameraGamingScore(a) ||
          a.popularityRank - b.popularityRank
        );
      }
      if (sortBy === 'price-asc') return aPrice - bPrice;
      if (sortBy === 'price-desc') return bPrice - aPrice;
      if (sortBy === 'battery-desc') {
        return b.specs.battery.capacityMah - a.specs.battery.capacityMah;
      }
      if (sortBy === 'camera-desc') {
        return b.specs.camera.mainMp - a.specs.camera.mainMp;
      }
      return a.popularityRank - b.popularityRank;
    });
  }, [
    isCatalogView,
    phones,
    selectedBrand,
    searchInput,
    budget,
    networkFilter,
    ptaFilter,
    ramFilter,
    featureFilter,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredPhones.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedPhones = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredPhones.slice(start, start + PAGE_SIZE);
  }, [filteredPhones, safePage]);

  const syncUrlParams = (
    overrides: Partial<{
      brand: BrandSlug | 'all';
      query: string;
      budget: PriceRangeKey;
      network: NetworkFilter;
      pta: PtaFilter;
      ram: RamFilter;
      feature: FeatureFilter;
      sort: SortOption;
      pageNumber: number;
    }>,
    options?: { scrollTop?: boolean; replace?: boolean }
  ) => {
    const nextPage = overrides.pageNumber ?? 1;
    const nextState = {
      brand: overrides.brand ?? selectedBrand,
      query: overrides.query ?? searchInput,
      budget: overrides.budget ?? budget,
      network: overrides.network ?? networkFilter,
      pta: overrides.pta ?? ptaFilter,
      ram: overrides.ram ?? ramFilter,
      feature: overrides.feature ?? featureFilter,
      sort: overrides.sort ?? sortBy,
      pageNumber: nextPage,
    };
    const isHome = nextState.brand === 'all' && !isCatalogView;
    const targetUrl = buildCatalogUrl(nextState, isHome);
    onNavigate(targetUrl, {
      replace: options?.replace ?? true,
      scrollTop: options?.scrollTop ?? false,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setHeroSearch(value);
    setCurrentPage(1);
    syncUrlParams({ query: value, pageNumber: 1 });
  };

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = heroSearch.trim();
    const target = trimmed ? `/phones?q=${encodeURIComponent(trimmed)}` : '/phones';
    onNavigate(target);
  };

  const handleBudgetChange = (nextBudget: PriceRangeKey) => {
    setBudget(nextBudget);
    setCurrentPage(1);
    syncUrlParams({ budget: nextBudget, pageNumber: 1 });
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    setCurrentPage(clamped);
    syncUrlParams(
      { pageNumber: clamped },
      { replace: false, scrollTop: false }
    );
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBrandTab = (slug: BrandSlug | 'all', fromKeyboard = false) => {
    setSelectedBrand(slug);
    setCurrentPage(1);
    const nextState = {
      brand: slug,
      query: searchInput,
      budget,
      network: networkFilter,
      pta: ptaFilter,
      ram: ramFilter,
      feature: featureFilter,
      sort: sortBy,
      pageNumber: 1,
    };
    onNavigate(buildCatalogUrl(nextState, false), {
      scrollTop: !fromKeyboard && !isCatalogView,
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % TAB_KEYS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TAB_KEYS.length) % TAB_KEYS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = TAB_KEYS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetSlug = TAB_KEYS[nextIndex];
      handleBrandTab(targetSlug, true);
      window.requestAnimationFrame(() => {
        tabRefs.current[nextIndex]?.focus();
      });
    }
  };

  const activeSpecFilterCount =
    (networkFilter !== 'all' ? 1 : 0) +
    (ptaFilter !== 'all' ? 1 : 0) +
    (ramFilter !== 'all' ? 1 : 0) +
    (featureFilter !== 'all' ? 1 : 0);

  const hasAnyFilter =
    selectedBrand !== 'all' ||
    Boolean(searchInput.trim()) ||
    budget !== 'all' ||
    activeSpecFilterCount > 0 ||
    sortBy !== 'popular';

  const resetFilters = () => {
    setSelectedBrand('all');
    setSearchInput('');
    setHeroSearch('');
    setBudget('all');
    setNetworkFilter('all');
    setPtaFilter('all');
    setRamFilter('all');
    setFeatureFilter('all');
    setSortBy('popular');
    setCurrentPage(1);
    onNavigate(isCatalogView ? '/phones' : '/', { scrollTop: false });
  };

  const activeTabId = `brand-tab-${selectedBrand}`;
  const paginationTokens = useMemo(
    () => getPaginationTokens(safePage, totalPages),
    [safePage, totalPages]
  );

  return (
    <div>
      {/* Hero / Page Header */}
      {!isCatalogView ? (
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Copy & Search Anchor */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#047857] tracking-wide mb-3">
                  DialSpecs · Explore Technology.
                </p>
                <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.35rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1] text-balance">
                  Verified mobile specs and PKR rates, side by side.
                </h1>
                <p className="mt-4 text-base text-[#475569] leading-relaxed max-w-xl">
                  Compare PTA-approved prices, AMOLED displays, camera sensors, chipsets, and battery charging across leading smartphone brands in Pakistan including Samsung, Apple, Xiaomi, Redmi, POCO, Vivo, Oppo, Infinix, Tecno, Realme, HONOR, OnePlus, Motorola, Nothing, and local manufacturers.
                </p>

                {/* Primary Hero Search (navigates to full /phones catalog) */}
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-xl"
                >
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      placeholder="Search Galaxy S24 Ultra, iPhone 16, Snapdragon, 5G..."
                      aria-label="Search smartphones by model or processor"
                      className="w-full h-11 pl-10 pr-4 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#047857] focus-visible:ring-2 focus-visible:ring-[#047857]/25"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-5 bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium rounded-lg transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Find Specs
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Quick Budget Shortcuts & Direct Full Catalog Link */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
                  <span className="font-medium text-[#0F172A] py-2">Popular tiers:</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/phones?budget=under-50k')}
                    className="min-h-[44px] inline-flex items-center hover:text-[#047857] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#047857] cursor-pointer"
                  >
                    Under Rs. 50,000
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/phones?budget=50k-100k')}
                    className="min-h-[44px] inline-flex items-center hover:text-[#047857] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#047857] cursor-pointer"
                  >
                    Rs. 50k – 100k
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('/compare/samsung-galaxy-s24-ultra-vs-apple-iphone-16-pro-max');
                    }}
                    className="min-h-[44px] inline-flex items-center hover:text-[#047857] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#047857] cursor-pointer"
                  >
                    S24 Ultra vs iPhone 16 Pro Max
                  </button>
                </div>
              </div>

              {/* Right Studio Hardware Photography (Optimized WebP + explicit dimensions + fetchPriority=high) */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[260px] lg:min-h-[380px] rounded-xl overflow-hidden bg-[#F1F5F9] border border-[#E2E8F0]">
                  <img
                    src="/src/assets/images/hero_smartphones_pakistan_1796114072853.webp"
                    srcSet="/src/assets/images/hero_smartphones_pakistan_1796114072853-800w.webp 800w, /src/assets/images/hero_smartphones_pakistan_1796114072853.webp 1376w"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    width={1376}
                    height={768}
                    fetchPriority="high"
                    decoding="sync"
                    alt="Modern flagship smartphones arranged on neutral architectural limestone surface"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center lg:h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
                    <p className="text-xs text-white/90">Featured Flagship Showcase</p>
                    <p className="font-display text-base font-semibold">
                      2024–2026 PTA-Approved Flagships &amp; Mid-Range Leaders
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Market Strip */}
            <div className="mt-10 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A]">
                  Full Specs
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Detailed chipset, camera &amp; display specs
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A]">
                  Top Brands
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Official local assembly, authorized distributors &amp; import channels
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A]">
                  PKR Prices
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  PTA-approved &amp; Non-PTA market rates
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A]">
                  3-Way Matrix
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Instant side-by-side specification differences
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <nav aria-label="Breadcrumb" className="text-xs text-[#475569] mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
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
              <span className="text-[#0F172A] font-medium">
                {activeBrandMeta ? `${activeBrandMeta.name} Smartphones` : 'All Smartphones'}
              </span>
            </nav>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {activeBrandMeta
                ? `${activeBrandMeta.name} Mobile Prices & Specs in Pakistan`
                : 'All Smartphone Specifications & PKR Prices'}
            </h1>
            <p className="mt-1.5 text-sm text-[#475569] max-w-3xl">
              {activeBrandMeta
                ? `${activeBrandMeta.tagline} · ${activeBrandMeta.availabilityLabel} · ${activeBrandMeta.distributor}`
                : 'Filter across active smartphone brands in Pakistan by PKR budget, hardware specifications, PTA status, or model name.'}
            </p>
            {activeBrandMeta && isPtaEligibleBrand(activeBrandMeta.slug) && (
              <p className="mt-1.5 text-xs text-[#475569]">
                <strong className="font-medium text-[#0F172A]">PTA &amp; Market Status:</strong>{' '}
                {activeBrandMeta.ptaSummary}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Curated Homepage Showcase OR Full Paginated Catalog */}
      {!isCatalogView ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
          {/* Compact Brand Directory Strip (#brands anchor target) */}
          <section id="brands" aria-labelledby="homepage-brands-heading" className="pb-8 border-b border-[#E2E8F0]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <h2 id="homepage-brands-heading" className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Browse by Brand
                </h2>
                <p className="text-sm text-[#475569] mt-0.5">
                  Jump straight into any smartphone brand or open the full searchable catalog.
                </p>
              </div>
              <a
                href="/phones"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/phones');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>View All Phones</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {BRANDS.map((brand) => (
                <a
                  key={brand.slug}
                  href={`/brand/${brand.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/brand/${brand.slug}`);
                  }}
                  className="inline-flex items-center min-h-[44px] px-3.5 bg-white border border-[#E2E8F0] hover:border-[#047857] hover:text-[#047857] rounded-lg text-sm font-medium text-[#0F172A] transition-colors"
                >
                  <span>{brand.name}</span>
                </a>
              ))}
            </div>
          </section>

          {/* Four Curated Categories (strictly 6 phones per category, non-repeating) */}
          {isLoadingCatalog && phones.length === 0 ? (
            <div className="space-y-10" aria-label="Loading curated smartphone categories">
              {[0, 1].map((row) => (
                <div key={row} className="space-y-4">
                  <div className="h-6 w-56 bg-[#E2E8F0] rounded animate-pulse" />
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-[#E2E8F0] rounded-xl p-5 animate-pulse space-y-4"
                      >
                        <div className="h-44 bg-[#F1F5F9] rounded-lg" />
                        <div className="h-4 w-2/3 bg-[#E2E8F0] rounded" />
                        <div className="h-3 w-1/2 bg-[#F1F5F9] rounded" />
                        <div className="h-8 w-full bg-[#F1F5F9] rounded-lg" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-14">
              {curatedCategories.map((category) => (
                <section
                  key={category.id}
                  aria-labelledby={`category-heading-${category.id}`}
                  className="pt-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0]">
                    <div>
                      <h2
                        id={`category-heading-${category.id}`}
                        className="font-display text-2xl font-bold text-[#0F172A]"
                      >
                        <span className="font-mono text-lg text-[#047857] mr-2">
                          {category.numberLabel}
                        </span>
                        {category.title}
                      </h2>
                      <p className="text-sm text-[#475569] mt-1">
                        {category.subtitle}
                      </p>
                    </div>
                    <a
                      href={category.viewAllHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(category.viewAllHref);
                      }}
                      className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-medium text-[#047857] hover:text-[#065F46] whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#047857]/35 hover:decoration-[#065F46]"
                    >
                      <span>{category.viewAllLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
                    {category.phones.map((phone) => (
                      <PhoneCard
                        key={phone.id}
                        phone={phone}
                        isCompared={compareIds.includes(phone.id)}
                        onSelectPhone={onSelectPhone}
                        onToggleCompare={onToggleCompare}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* Bottom Full Catalog CTA Banner */}
          <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Explore the Complete DialSpecs Catalog
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                Browse smartphones across leading brands with RAM, chipset, camera, and PKR budget filters.
              </p>
            </div>
            <a
              href="/phones"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/phones');
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Phones</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </section>

          {/* Guides & Best Phones Directory (#guides) */}
          <section
            id="guides"
            aria-labelledby="guides-heading"
            className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8"
          >
            <div className="max-w-2xl mb-7">
              <h2 id="guides-heading" className="font-display text-2xl font-bold text-[#0F172A]">
                Guides &amp; Best Phones
              </h2>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                Explore curated buying guides by hardware strength, PKR budget tier, and imported approval category across Pakistan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(
                [
                  {
                    category: 'Best Smartphone Guides' as SeoGuideCategory,
                    label: '01. Best by Feature',
                  },
                  {
                    category: 'Budget-Based Guides' as SeoGuideCategory,
                    label: '02. By Budget in PKR',
                  },
                  {
                    category: 'PTA & Imported Guides' as SeoGuideCategory,
                    label: '03. PTA & Imported Guides',
                  },
                ] as const
              ).map((group) => {
                const items = SEO_GUIDES.filter((g) => g.category === group.category);
                return (
                  <div key={group.category}>
                    <h3 className="font-display text-sm font-semibold text-[#0F172A] pb-2 mb-3 border-b border-[#E2E8F0]">
                      {group.label}
                    </h3>
                    <ul className="space-y-1">
                      {items.map((guide) => (
                        <li key={guide.slug}>
                          <a
                            href={`/${guide.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/${guide.slug}`);
                            }}
                            className="inline-flex items-center justify-between w-full min-h-[40px] py-1.5 text-sm text-[#334155] hover:text-[#047857] transition-colors group"
                          >
                            <span>{guide.shortTitle}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#047857] shrink-0" />
                          </a>
                        </li>
                      ))}
                    </ul>
                    {group.category === 'PTA & Imported Guides' && (
                      <p className="mt-3 text-xs text-[#64748B] leading-relaxed">
                        PTA approval guides apply strictly to Samsung, Apple, Google Pixel, Motorola, and OnePlus devices.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div id="brands" className="flex flex-col gap-4 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Browse Smartphones
                </h2>
                <p className="text-sm text-[#475569] mt-0.5">
                  {filteredPhones.length === 0
                    ? 'No matching devices found'
                    : selectedBrand !== 'all' && activeBrandMeta
                    ? `Showing smartphones from ${activeBrandMeta.name}`
                    : 'Showing smartphones across all brands'}
                </p>
              </div>

              {hasAnyFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-medium text-[#047857] hover:text-[#065F46] cursor-pointer rounded-md whitespace-nowrap"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset all filters
                </button>
              )}
            </div>

            {/* Accessible Keyboard-Navigable Brand Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter smartphones by brand"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#E2E8F0]"
            >
              {TAB_KEYS.map((slug, index) => {
                const active = selectedBrand === slug;
                const brandName =
                  slug === 'all'
                    ? 'All Brands'
                    : BRANDS.find((b) => b.slug === slug)?.name ?? slug;
                return (
                  <button
                    key={slug}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`brand-tab-${slug}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="catalog-results"
                    tabIndex={active ? 0 : -1}
                    onClick={() => handleBrandTab(slug)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`px-3.5 min-h-[44px] inline-flex items-center text-sm font-medium rounded-t-lg border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#047857] text-[#047857] bg-[#047857]/5'
                        : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{brandName}</span>
                  </button>
                );
              })}
            </div>

            {/* Primary Search, Budget, Sort & Spec Filters Toggle */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search model, chipset, RAM, camera, or PTA status..."
                  aria-label="Filter phones by name or specifications"
                  className="w-full h-11 pl-10 pr-10 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#047857] focus-visible:ring-2 focus-visible:ring-[#047857]/25"
                />
                {searchInput.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="md:col-span-3">
                <select
                  value={budget}
                  onChange={(e) => handleBudgetChange(e.target.value as PriceRangeKey)}
                  aria-label="Filter by PKR budget"
                  className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] focus:border-[#047857]"
                >
                  {PRICE_RANGES.map((range) => (
                    <option key={range.key} value={range.key}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => {
                    const next = e.target.value as SortOption;
                    setSortBy(next);
                    setCurrentPage(1);
                    syncUrlParams({ sort: next, pageNumber: 1 });
                  }}
                  aria-label="Sort smartphones"
                  className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] focus:border-[#047857]"
                >
                  <option value="popular">Sort: Popular</option>
                  <option value="latest">Sort: Latest Releases</option>
                  <option value="camera-gaming">Sort: Camera &amp; Gaming</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="battery-desc">Battery: Largest</option>
                  <option value="camera-desc">Camera: Highest MP</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  type="button"
                  aria-expanded={specFiltersOpen}
                  onClick={() => setSpecFiltersOpen((prev) => !prev)}
                  className={`w-full h-11 px-3 inline-flex items-center justify-center gap-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    specFiltersOpen || activeSpecFilterCount > 0
                      ? 'bg-[#047857]/10 border-[#047857] text-[#065F46]'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0F172A]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Spec Filters{activeSpecFilterCount > 0 ? ` (${activeSpecFilterCount})` : ''}
                  </span>
                </button>
              </div>
            </div>

            {/* Expandable Specification Filters (Network, PTA Status, RAM, Key Hardware) */}
            {specFiltersOpen && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 p-3.5 bg-white border border-[#E2E8F0] rounded-xl">
                <div>
                  <label htmlFor="filter-network" className="block text-[11px] font-medium text-[#475569] mb-1">
                    Network
                  </label>
                  <select
                    id="filter-network"
                    value={networkFilter}
                    onChange={(e) => {
                      const next = e.target.value as NetworkFilter;
                      setNetworkFilter(next);
                      setCurrentPage(1);
                      syncUrlParams({ network: next, pageNumber: 1 });
                    }}
                    className="w-full h-11 px-2.5 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-xs text-[#0F172A]"
                  >
                    <option value="all">All Networks (5G &amp; 4G)</option>
                    <option value="5G">5G Capable Only</option>
                    <option value="4G LTE">4G LTE Only</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-pta" className="block text-[11px] font-medium text-[#475569] mb-1">
                    PTA Compliance
                  </label>
                  <select
                    id="filter-pta"
                    value={ptaFilter}
                    onChange={(e) => {
                      const next = e.target.value as PtaFilter;
                      setPtaFilter(next);
                      setCurrentPage(1);
                      syncUrlParams({ pta: next, pageNumber: 1 });
                    }}
                    className="w-full h-11 px-2.5 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-xs text-[#0F172A]"
                  >
                    <option value="all">All PTA Statuses</option>
                    <option value="pta-ready">PTA Approved &amp; Official</option>
                    <option value="official-pta">Official PTA Only</option>
                    <option value="non-pta-available">Non-PTA Price Listed</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-ram" className="block text-[11px] font-medium text-[#475569] mb-1">
                    Minimum RAM
                  </label>
                  <select
                    id="filter-ram"
                    value={ramFilter}
                    onChange={(e) => {
                      const next = e.target.value as RamFilter;
                      setRamFilter(next);
                      setCurrentPage(1);
                      syncUrlParams({ ram: next, pageNumber: 1 });
                    }}
                    className="w-full h-11 px-2.5 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-xs text-[#0F172A]"
                  >
                    <option value="all">Any RAM Capacity</option>
                    <option value="6">6 GB RAM or higher</option>
                    <option value="8">8 GB RAM or higher</option>
                    <option value="12">12 GB RAM or higher</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-feature" className="block text-[11px] font-medium text-[#475569] mb-1">
                    Hardware Feature
                  </label>
                  <select
                    id="filter-feature"
                    value={featureFilter}
                    onChange={(e) => {
                      const next = e.target.value as FeatureFilter;
                      setFeatureFilter(next);
                      setCurrentPage(1);
                      syncUrlParams({ feature: next, pageNumber: 1 });
                    }}
                    className="w-full h-11 px-2.5 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg text-xs text-[#0F172A]"
                  >
                    <option value="all">All Hardware Features</option>
                    <option value="battery-5000">5,000 mAh+ Battery</option>
                    <option value="refresh-120">120 Hz+ Smooth Display</option>
                    <option value="wireless">Wireless Charging</option>
                    <option value="nfc">NFC Enabled</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Phone Grid Tabpanel */}
          <div
            id="catalog-results"
            role="tabpanel"
            aria-labelledby={activeTabId}
            aria-busy={isLoadingCatalog && phones.length === 0}
          >
            {isLoadingCatalog && phones.length === 0 ? (
              <div
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
                aria-label="Loading smartphones"
              >
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-3 sm:p-5 animate-pulse space-y-4"
                  >
                    <div className="h-36 sm:h-44 bg-[#F1F5F9] rounded-lg" />
                    <div className="h-4 w-2/3 bg-[#E2E8F0] rounded" />
                    <div className="h-3 w-1/2 bg-[#F1F5F9] rounded" />
                    <div className="h-8 w-full bg-[#F1F5F9] rounded-lg" />
                  </div>
                ))}
              </div>
            ) : paginatedPhones.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                  {paginatedPhones.map((phone) => (
                    <PhoneCard
                      key={phone.id}
                      phone={phone}
                      isCompared={compareIds.includes(phone.id)}
                      onSelectPhone={onSelectPhone}
                      onToggleCompare={onToggleCompare}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="Catalog pagination"
                    className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4"
                  >
                    <p className="text-xs text-[#475569] font-mono tabular-nums">
                      Page {safePage} of {totalPages}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => handlePageChange(safePage - 1)}
                        className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white text-sm font-medium text-[#0F172A] hover:border-[#047857] hover:text-[#047857] disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>

                      {paginationTokens.map((token, idx) =>
                        token === 'ellipsis' ? (
                          <span
                            key={`ellipsis-${idx}`}
                            aria-hidden="true"
                            className="min-h-[44px] px-2 inline-flex items-center text-sm text-[#64748B]"
                          >
                            …
                          </span>
                        ) : (
                          <button
                            key={token}
                            type="button"
                            aria-current={token === safePage ? 'page' : undefined}
                            onClick={() => handlePageChange(token)}
                            className={`min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center rounded-lg border text-sm font-mono tabular-nums font-medium transition-colors cursor-pointer ${
                              token === safePage
                                ? 'bg-[#047857] border-[#047857] text-white'
                                : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#047857] hover:text-[#047857]'
                            }`}
                          >
                            {token}
                          </button>
                        )
                      )}

                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => handlePageChange(safePage + 1)}
                        className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white text-sm font-medium text-[#0F172A] hover:border-[#047857] hover:text-[#047857] disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </nav>
                )}
              </>
            ) : (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center">
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  No smartphones match these filters
                </h3>
                <p className="text-sm text-[#475569] mt-1">
                  Try clearing your search term or relaxing one of the specification or budget filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-5 min-h-[44px] text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
                >
                  Show All Smartphones
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Pakistani Market & PTA Pricing Guide Section */}
      <section id="market-guide" className="bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Pakistan Mobile Market &amp; PTA Buying Guide
            </h2>
            <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
              Essential checks before buying a smartphone in Karachi, Lahore, Islamabad, or online across Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F172A] mb-2">
                01. PTA Approved vs Non-PTA Rates
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Local and official Pakistan market phones ship ready for local networks, while imported and flagship devices from Samsung, Apple, Google Pixel, Motorola, and OnePlus maintain separate Official PTA, PTA Approved, Server/CPID, Non-PTA, and JV market ranges.
              </p>
              <a
                href="/pta-vs-non-pta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pta-vs-non-pta');
                }}
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[#047857] hover:text-[#065F46] underline underline-offset-4"
              >
                <span>Read full PTA vs Non-PTA guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F172A] mb-2">
                02. Official Warranty Networks
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Verify the distributor seal before unsealing: Mercantile for Apple, Airlink and M&amp;P for Samsung, SmartLink for Xiaomi, and Carlcare service centers for Infinix and Tecno handsets nationwide.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F172A] mb-2">
                03. Value Sweet Spots in PKR
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Under Rs. 60,000 delivers 120Hz AMOLED displays and 5000mAh batteries, while Rs. 90,000–150,000 unlocks 5G Dimensity/Snapdragon chipsets, OIS Sony sensors, and IP68 water resistance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
