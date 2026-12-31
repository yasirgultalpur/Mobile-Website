import { ArrowRight, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { BrandComingSoonSection } from '../components/BrandComingSoonSection';
import { BrandMarketTabs } from '../components/BrandMarketTabs';
import { PhoneCard } from '../components/PhoneCard';
import { BRANDS, getBrandLandingMeta } from '../data/brands';
import { SEO_GUIDES, SeoGuideCategory } from '../data/seoGuides';
import { getUpcomingPhonesForBrand } from '../data/upcomingPhones';
import { BrandLandingSlug, BrandMarketTab, Smartphone } from '../types/smartphone';
import {
  computeCameraGamingScore,
  getReleaseSortKey,
  selectCuratedHomepageCategories,
} from '../utils/curatedHome';
import { PRICE_RANGES, PriceRangeKey, getPositivePrice, getPrimaryVariant } from '../utils/formatters';
import { isPtaEligibleBrand, matchesBrandLandingFilter } from '../utils/ptaPolicy';
import { buildCanonicalComparePath } from '../utils/seo';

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
  initialBrand?: BrandLandingSlug | 'all';
  initialQuery?: string;
  initialBudget?: PriceRangeKey;
  initialNetwork?: NetworkFilter;
  initialPta?: PtaFilter;
  initialRam?: RamFilter;
  initialFeature?: FeatureFilter;
  initialSort?: SortOption;
  initialPage?: number;
  initialTab?: BrandMarketTab;
  isCatalogView?: boolean;
  isLoadingCatalog?: boolean;
  onSelectPhone: (slug: string) => void;
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string, options?: { hash?: string; scrollTop?: boolean; replace?: boolean }) => void;
}

const PAGE_SIZE = 24;
const TAB_KEYS: (BrandLandingSlug | 'all')[] = [
  'all',
  ...BRANDS.flatMap((b): BrandLandingSlug[] =>
    b.slug === 'samsung' ? ['samsung', 'samsung-flagships'] : [b.slug]
  ),
  'iqoo',
];

export function buildCatalogUrl(
  paramsState: {
    brand: BrandLandingSlug | 'all';
    query: string;
    budget: PriceRangeKey;
    network: NetworkFilter;
    pta: PtaFilter;
    ram: RamFilter;
    feature: FeatureFilter;
    sort: SortOption;
    pageNumber?: number;
    tab?: BrandMarketTab;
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
  if (paramsState.brand !== 'all' && paramsState.tab === 'coming-soon') {
    params.set('tab', 'coming-soon');
    const qsTab = params.toString();
    return qsTab ? `${base}?${qsTab}` : base;
  }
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
  initialTab = 'current-market',
  isCatalogView = false,
  isLoadingCatalog = false,
  onSelectPhone,
  onToggleCompare,
  onNavigate,
}: HomePageProps) {
  const [selectedBrand, setSelectedBrand] = useState<BrandLandingSlug | 'all'>(initialBrand);
  const [activeMarketTab, setActiveMarketTab] = useState<BrandMarketTab>(initialTab);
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

  // Sync external URL changes (e.g., browser back/forward)
  useEffect(() => {
    setSelectedBrand(initialBrand);
  }, [initialBrand]);

  useEffect(() => {
    setActiveMarketTab(initialBrand === 'all' ? 'current-market' : initialTab);
  }, [initialBrand, initialTab]);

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
    () => (selectedBrand !== 'all' ? getBrandLandingMeta(selectedBrand) : undefined),
    [selectedBrand]
  );

  const brandCurrentMarketCount = useMemo(
    () =>
      selectedBrand !== 'all'
        ? phones.filter((p) => matchesBrandLandingFilter(p, selectedBrand)).length
        : phones.length,
    [phones, selectedBrand]
  );

  const brandUpcomingPhones = useMemo(
    () => (selectedBrand !== 'all' ? getUpcomingPhonesForBrand(selectedBrand) : []),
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

      if (selectedBrand !== 'all' && !matchesBrandLandingFilter(phone, selectedBrand)) return false;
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
      brand: BrandLandingSlug | 'all';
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

  const handleBrandTab = (slug: BrandLandingSlug | 'all') => {
    setSelectedBrand(slug);
    setActiveMarketTab('current-market');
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
      tab: 'current-market' as BrandMarketTab,
    };
    onNavigate(buildCatalogUrl(nextState, false), {
      scrollTop: !isCatalogView,
    });
  };

  const handleMarketTabChange = (nextTab: BrandMarketTab) => {
    if (selectedBrand === 'all') return;
    setActiveMarketTab(nextTab);
    setCurrentPage(1);
    const nextUrl = buildCatalogUrl(
      {
        brand: selectedBrand,
        query: nextTab === 'current-market' ? searchInput : '',
        budget: nextTab === 'current-market' ? budget : 'all',
        network: nextTab === 'current-market' ? networkFilter : 'all',
        pta: nextTab === 'current-market' ? ptaFilter : 'all',
        ram: nextTab === 'current-market' ? ramFilter : 'all',
        feature: nextTab === 'current-market' ? featureFilter : 'all',
        sort: nextTab === 'current-market' ? sortBy : 'popular',
        pageNumber: 1,
        tab: nextTab,
      },
      false
    );
    onNavigate(nextUrl, { scrollTop: false, replace: false });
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
    setActiveMarketTab('current-market');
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

  const buildPageHref = (targetPage: number) =>
    buildCatalogUrl(
      {
        brand: selectedBrand,
        query: searchInput,
        budget,
        network: networkFilter,
        pta: ptaFilter,
        ram: ramFilter,
        feature: featureFilter,
        sort: sortBy,
        pageNumber: targetPage,
      },
      selectedBrand === 'all' && !isCatalogView
    );

  const paginationTokens = useMemo(
    () => getPaginationTokens(safePage, totalPages),
    [safePage, totalPages]
  );

  return (
    <div>
      {/* Hero / Page Header */}
      {!isCatalogView ? (
        <section className="[background:var(--ds-hero-bg)] border-b border-[var(--ds-hero-border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Copy & Search Anchor */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[var(--ds-hero-kicker)] tracking-wide mb-3">
                  DialSpecs · Explore Technology.
                </p>
                <h1 className="font-display text-[clamp(1.95rem,3.8vw,3.35rem)] font-bold tracking-tight text-[var(--ds-hero-text)] leading-[1.1] text-balance">
                  Mobile specs and listed price in PKR, side by side.
                </h1>
                <p className="mt-4 text-base text-[var(--ds-hero-muted)] leading-relaxed max-w-xl">
                  Compare PTA-approved prices, AMOLED displays, camera sensors, chipsets, and battery charging across leading smartphone brands in Pakistan including Samsung, Apple, Xiaomi, Redmi, POCO, Vivo, Oppo, Infinix, Tecno, Realme, HONOR, OnePlus, Motorola, Nothing, and local manufacturers.
                </p>

                {/* Primary Hero Search (navigates to full /phones catalog) */}
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-xl"
                >
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[var(--ds-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      placeholder="Search Galaxy S24 Ultra, iPhone 16, Snapdragon, 5G..."
                      aria-label="Search smartphones by model or processor"
                      className="w-full h-11 pl-10 pr-4 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-accent)] focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)]/25 shadow-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-5 [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] text-white text-sm font-medium rounded-lg transition-all duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                  >
                    Find Specs
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Quick Budget Shortcuts & Direct Full Catalog Link */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ds-hero-muted)]">
                  <span className="font-medium text-[var(--ds-hero-text)] py-2">Popular tiers:</span>
                  <a
                    href="/phones-under-50000"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onNavigate('/phones-under-50000');
                      }
                    }}
                    className="min-h-[44px] inline-flex items-center hover:text-[var(--ds-hero-kicker)] underline underline-offset-4 decoration-[var(--ds-hero-border)] hover:decoration-[var(--ds-hero-kicker)] transition-colors"
                  >
                    Under Rs. 50,000
                  </a>
                  <a
                    href="/phones-under-100000"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onNavigate('/phones-under-100000');
                      }
                    }}
                    className="min-h-[44px] inline-flex items-center hover:text-[var(--ds-hero-kicker)] underline underline-offset-4 decoration-[var(--ds-hero-border)] hover:decoration-[var(--ds-hero-kicker)] transition-colors"
                  >
                    Rs. 50k – 100k
                  </a>
                  <a
                    href={buildCanonicalComparePath([
                      'samsung-galaxy-s24-ultra',
                      'apple-iphone-16-pro-max',
                    ])}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onNavigate(
                          buildCanonicalComparePath([
                            'samsung-galaxy-s24-ultra',
                            'apple-iphone-16-pro-max',
                          ])
                        );
                      }
                    }}
                    className="min-h-[44px] inline-flex items-center hover:text-[var(--ds-hero-kicker)] underline underline-offset-4 decoration-[var(--ds-hero-border)] hover:decoration-[var(--ds-hero-kicker)] transition-colors"
                  >
                    S24 Ultra vs iPhone 16 Pro Max
                  </a>
                </div>
              </div>

              {/* Right Showcase Banner (Responsive AVIF/WebP/progressive JPEG + explicit 16:9 dimensions + fetchPriority=high) */}
              <div className="lg:col-span-6 flex items-center">
                <div className="w-full rounded-xl overflow-hidden bg-[var(--ds-surface)] border border-[var(--ds-hero-border)] shadow-[0_20px_48px_-14px_rgba(37,99,235,0.28)]">
                  <div className="w-full bg-[var(--ds-surface)]">
                    <picture className="block w-full">
                      <source
                        type="image/avif"
                        srcSet="/assets/showcase/hero-showcase-v1-640.avif 640w, /assets/showcase/hero-showcase-v1-960.avif 960w, /assets/showcase/hero-showcase-v1-1280.avif 1280w, /assets/showcase/hero-showcase-v1-2048.avif 2048w"
                        sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) calc(50vw - 3.5rem), 584px"
                      />
                      <source
                        type="image/webp"
                        srcSet="/assets/showcase/hero-showcase-v1-640.webp 640w, /assets/showcase/hero-showcase-v1-960.webp 960w, /assets/showcase/hero-showcase-v1-1280.webp 1280w, /assets/showcase/hero-showcase-v1-2048.webp 2048w"
                        sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) calc(50vw - 3.5rem), 584px"
                      />
                      <img
                        src="/assets/showcase/hero-showcase-v1-1280.jpg"
                        srcSet="/assets/showcase/hero-showcase-v1-640.jpg 640w, /assets/showcase/hero-showcase-v1-960.jpg 960w, /assets/showcase/hero-showcase-v1-1280.jpg 1280w, /assets/showcase/hero-showcase-v1-2048.jpg 2048w"
                        sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) calc(50vw - 3.5rem), 584px"
                        width={2048}
                        height={1152}
                        fetchPriority="high"
                        decoding="sync"
                        alt="Modern flagship smartphones arranged on neutral architectural limestone surface"
                        className="block w-full h-auto aspect-video object-contain"
                      />
                    </picture>
                  </div>
                  <div className="border-t border-[var(--ds-hero-border)] bg-[var(--ds-surface)] px-4 py-3.5 sm:px-5 sm:py-4">
                    <p className="text-xs font-medium text-[var(--ds-hero-kicker)]">
                      Featured Flagship Showcase
                    </p>
                    <p className="font-display text-sm sm:text-base font-semibold text-[var(--ds-hero-text)] mt-0.5">
                      2024–2026 PTA-Approved Flagships &amp; Mid-Range Leaders
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Market Strip */}
            <div className="mt-10 pt-8 border-t border-[var(--ds-hero-border)] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[var(--ds-hero-text)]">
                  Full Specs
                </div>
                <p className="text-xs text-[var(--ds-hero-muted)] mt-1">
                  Detailed chipset, camera &amp; display specs
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[var(--ds-hero-text)]">
                  Top Brands
                </div>
                <p className="text-xs text-[var(--ds-hero-muted)] mt-1">
                  Official local assembly, authorized distributors &amp; import channels
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[var(--ds-hero-text)]">
                  PKR Prices
                </div>
                <p className="text-xs text-[var(--ds-hero-muted)] mt-1">
                  PTA-approved &amp; Non-PTA market rates
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[var(--ds-hero-text)]">
                  3-Way Matrix
                </div>
                <p className="text-xs text-[var(--ds-hero-muted)] mt-1">
                  Instant side-by-side specification differences
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="[background:var(--ds-hero-bg)] border-b border-[var(--ds-hero-border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <nav aria-label="Breadcrumb" className="text-xs text-[var(--ds-hero-muted)] flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-[var(--ds-hero-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--ds-hero-text)] font-medium">
                {activeBrandMeta
                  ? activeBrandMeta.slug === 'samsung'
                    ? 'All Samsung Smartphones'
                    : activeBrandMeta.slug === 'samsung-flagships'
                    ? 'Samsung Flagship Models'
                    : `${activeBrandMeta.name} Smartphones`
                  : 'All Smartphones'}
              </span>
            </nav>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ds-hero-text)]">
              {activeBrandMeta
                ? activeBrandMeta.slug === 'samsung'
                  ? 'Samsung Mobile Prices in Pakistan 2026 & Specifications'
                  : activeBrandMeta.slug === 'samsung-flagships'
                  ? 'Samsung Flagship Mobile Prices in Pakistan (Galaxy S & Z Series)'
                  : `${activeBrandMeta.name} Mobile Prices & Specs in Pakistan`
                : 'All Smartphone Specifications & PKR Prices'}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ds-hero-muted)] max-w-3xl">
              {activeBrandMeta
                ? `${activeBrandMeta.tagline} · ${activeBrandMeta.availabilityLabel} · ${activeBrandMeta.distributor}`
                : 'Filter across active smartphone brands in Pakistan by PKR budget, hardware specifications, PTA status, or model name.'}
            </p>
            {(selectedBrand === 'samsung' || selectedBrand === 'samsung-flagships') && (
              <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Samsung catalog views">
                <a
                  href="/brand/samsung"
                  aria-current={selectedBrand === 'samsung' ? 'page' : undefined}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate('/brand/samsung');
                    }
                  }}
                  className={`inline-flex items-center min-h-[44px] px-4 rounded-lg text-xs font-medium border transition-colors ${
                    selectedBrand === 'samsung'
                      ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white shadow-xs'
                      : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)]'
                  }`}
                >
                  All Samsung Phones
                </a>
                <a
                  href="/brand/samsung-flagships"
                  aria-current={selectedBrand === 'samsung-flagships' ? 'page' : undefined}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate('/brand/samsung-flagships');
                    }
                  }}
                  className={`inline-flex items-center min-h-[44px] px-4 rounded-lg text-xs font-medium border transition-colors ${
                    selectedBrand === 'samsung-flagships'
                      ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white shadow-xs'
                      : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)]'
                  }`}
                >
                  Samsung Flagship Models
                </a>
              </div>
            )}
            {activeBrandMeta && isPtaEligibleBrand(activeBrandMeta.slug) && (
              <p className="mt-2 text-xs text-[var(--ds-hero-muted)]">
                <strong className="font-medium text-[var(--ds-hero-text)]">PTA &amp; Market Status:</strong>{' '}
                {activeBrandMeta.ptaSummary}
              </p>
            )}
            {activeBrandMeta && (
              <div className="mt-4 rounded-xl bg-[var(--ds-hero-card-bg)] border border-[var(--ds-hero-border)] p-4 sm:p-5">
                <p className="text-sm text-[var(--ds-hero-text)] leading-relaxed">
                  {activeBrandMeta.editorialOverview}
                </p>
                <ul className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-[var(--ds-hero-muted)] leading-relaxed">
                  {activeBrandMeta.seriesHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[var(--ds-hero-kicker)] font-bold">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Curated Homepage Showcase OR Full Paginated Catalog */}
      {!isCatalogView ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
          {/* Compact Brand Directory Strip (#brands anchor target) */}
          <section id="brands" aria-labelledby="homepage-brands-heading" className="pb-8 border-b border-[var(--ds-border)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <h2 id="homepage-brands-heading" className="font-display text-xl sm:text-2xl font-bold text-[var(--ds-text)]">
                  Browse by Brand
                </h2>
                <p className="text-sm text-[var(--ds-text-muted)] mt-0.5">
                  Jump straight into any smartphone brand or open the full searchable catalog.
                </p>
              </div>
              <a
                href="/phones"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/phones');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] text-white text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>View All Phones</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                ...BRANDS.flatMap((brand) =>
                  brand.slug === 'samsung'
                    ? [
                        { slug: 'samsung', label: 'All Samsung Phones' },
                        { slug: 'samsung-flagships', label: 'Samsung Flagship Models' },
                      ]
                    : [{ slug: brand.slug, label: brand.name }]
                ),
                { slug: 'iqoo', label: 'iQOO' },
              ].map((item) => (
                <a
                  key={item.slug}
                  href={`/brand/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/brand/${item.slug}`);
                  }}
                  className="inline-flex items-center min-h-[44px] px-3.5 bg-[var(--ds-surface)] border border-[var(--ds-border)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] hover:bg-[var(--ds-accent-soft)] rounded-lg text-sm font-medium text-[var(--ds-text)] transition-colors"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </section>

          {/* Four Curated Categories (strictly 6 phones per category, non-repeating) */}
          {isLoadingCatalog && phones.length === 0 ? (
            <div className="space-y-10" aria-label="Loading curated smartphone categories">
              {[0, 1].map((row) => (
                <div key={row} className="space-y-4">
                  <div className="h-6 w-56 bg-[var(--ds-border)] rounded animate-pulse" />
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 animate-pulse space-y-4"
                      >
                        <div className="h-44 [background:var(--ds-card-stage)] rounded-lg" />
                        <div className="h-4 w-2/3 bg-[var(--ds-border)] rounded" />
                        <div className="h-3 w-1/2 bg-[var(--ds-surface-subtle)] rounded" />
                        <div className="h-8 w-full bg-[var(--ds-surface-subtle)] rounded-lg" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-14">
              {curatedCategories.map((category, idx) => (
                <section
                  key={category.id}
                  aria-labelledby={`category-heading-${category.id}`}
                  className="pt-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[var(--ds-border)]">
                    <div>
                      <h2
                        id={`category-heading-${category.id}`}
                        className="font-display text-2xl font-bold text-[var(--ds-text)]"
                      >
                        <span
                          className={`font-mono text-lg mr-2 ${
                            idx % 2 === 0
                              ? 'text-[var(--ds-accent-text)]'
                              : 'text-[var(--ds-secondary-violet)]'
                          }`}
                        >
                          {category.numberLabel}
                        </span>
                        {category.title}
                      </h2>
                      <p className="text-sm text-[var(--ds-text-muted)] mt-1">
                        {category.subtitle}
                      </p>
                    </div>
                    <a
                      href={category.viewAllHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(category.viewAllHref);
                      }}
                      className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[var(--ds-accent-soft-border)] hover:decoration-[var(--ds-accent-hover)]"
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
          <section className="[background:var(--ds-banner-bg)] border border-[var(--ds-hero-border)] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--ds-banner-text)]">
                Explore the Complete DialSpecs Catalog
              </h2>
              <p className="text-sm text-[var(--ds-banner-muted)] mt-1">
                Browse smartphones across leading brands with RAM, chipset, camera, and PKR budget filters.
              </p>
            </div>
            <a
              href="/phones"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/phones');
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] text-white text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 shadow-sm"
            >
              <span>View All Phones</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </section>

          {/* Guides & Best Phones Directory (#guides) */}
          <section
            id="guides"
            aria-labelledby="guides-heading"
            className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-6 sm:p-8"
          >
            <div className="max-w-2xl mb-7">
              <h2 id="guides-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
                Guides &amp; Best Phones
              </h2>
              <p className="text-sm text-[var(--ds-text-muted)] mt-1.5 leading-relaxed">
                Explore curated buying guides by hardware strength, PKR budget tier, and imported approval category across Pakistan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(
                [
                  {
                    category: 'Best Smartphone Guides' as SeoGuideCategory,
                    label: '01. Best by Feature',
                    accentClass: 'text-[var(--ds-accent-text)]',
                  },
                  {
                    category: 'Budget-Based Guides' as SeoGuideCategory,
                    label: '02. By Budget in PKR',
                    accentClass: 'text-[var(--ds-secondary-violet)]',
                  },
                  {
                    category: 'PTA & Imported Guides' as SeoGuideCategory,
                    label: '03. PTA & Imported Guides',
                    accentClass: 'text-[var(--ds-secondary-cyan)]',
                  },
                ] as const
              ).map((group) => {
                const items = SEO_GUIDES.filter((g) => g.category === group.category);
                return (
                  <div key={group.category}>
                    <h3 className={`font-display text-sm font-semibold pb-2 mb-3 border-b border-[var(--ds-border)] ${group.accentClass}`}>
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
                            className="inline-flex items-center justify-between w-full min-h-[40px] py-1.5 text-sm text-[var(--ds-text-secondary)] hover:text-[var(--ds-accent-text)] transition-colors group"
                          >
                            <span>{guide.shortTitle}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[var(--ds-text-subtle)] group-hover:text-[var(--ds-accent-text)] shrink-0" />
                          </a>
                        </li>
                      ))}
                    </ul>
                    {group.category === 'PTA & Imported Guides' && (
                      <p className="mt-3 text-xs text-[var(--ds-text-subtle)] leading-relaxed">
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
                <h2 className="font-display text-2xl font-bold text-[var(--ds-text)]">
                  Browse Smartphones
                </h2>
                <p className="text-sm text-[var(--ds-text-muted)] mt-0.5">
                  {selectedBrand !== 'all' && activeMarketTab === 'coming-soon'
                    ? `Tracking upcoming, expected & rumored ${activeBrandMeta?.name ?? 'brand'} smartphones`
                    : filteredPhones.length === 0
                    ? 'No matching devices found'
                    : selectedBrand === 'samsung'
                    ? 'Showing all Samsung smartphones across Galaxy S, Z Fold/Flip, A, and M series'
                    : selectedBrand === 'samsung-flagships'
                    ? 'Showing Samsung flagship models across Galaxy S and Galaxy Z Fold/Flip series'
                    : selectedBrand !== 'all' && activeBrandMeta
                    ? `Showing smartphones from ${activeBrandMeta.name}`
                    : 'Showing smartphones across all brands'}
                </p>
              </div>

              {hasAnyFilter && !(selectedBrand !== 'all' && activeMarketTab === 'coming-soon') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] cursor-pointer rounded-md whitespace-nowrap"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset all filters
                </button>
              )}
            </div>

            {/* Crawlable Brand Navigation Links */}
            <nav
              aria-label="Filter smartphones by brand"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[var(--ds-border)]"
            >
              {TAB_KEYS.map((slug) => {
                const active = selectedBrand === slug;
                const brandName =
                  slug === 'all'
                    ? 'All Brands'
                    : slug === 'samsung'
                    ? 'All Samsung Phones'
                    : slug === 'samsung-flagships'
                    ? 'Samsung Flagship Models'
                    : slug === 'iqoo'
                    ? 'iQOO'
                    : BRANDS.find((b) => b.slug === slug)?.name ?? slug;
                const brandHref = slug === 'all' ? '/phones' : `/brand/${slug}`;
                return (
                  <a
                    key={slug}
                    id={`brand-tab-${slug}`}
                    href={brandHref}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        handleBrandTab(slug);
                      }
                    }}
                    className={`px-3.5 min-h-[44px] inline-flex items-center text-sm font-medium rounded-t-lg border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[var(--ds-accent)] text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)]'
                        : 'border-transparent text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
                    }`}
                  >
                    <span>{brandName}</span>
                  </a>
                );
              })}
            </nav>

            {/* Two-Tab System (Current Market & Coming Soon) on Every Brand Page */}
            {selectedBrand !== 'all' && activeBrandMeta && (
              <BrandMarketTabs
                brandSlug={selectedBrand}
                brandName={activeBrandMeta.name}
                activeTab={activeMarketTab}
                currentMarketCount={brandCurrentMarketCount}
                comingSoonCount={brandUpcomingPhones.length}
                onTabChange={handleMarketTabChange}
              />
            )}

            {/* Primary Search, Budget, Sort & Spec Filters Toggle (Current Market Only) */}
            {(selectedBrand === 'all' || activeMarketTab === 'current-market') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
                <div className="sm:col-span-2 lg:col-span-5 relative">
                  <Search className="w-4 h-4 text-[var(--ds-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search model, chipset, RAM, camera, or PTA status..."
                  aria-label="Filter phones by name or specifications"
                  className="w-full h-11 pl-10 pr-10 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-accent)] focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)]/25"
                />
                  {searchInput.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Clear search query"
                      className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-md text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] hover:bg-[var(--ds-surface-subtle)] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="lg:col-span-3">
                  <select
                    value={budget}
                    onChange={(e) => handleBudgetChange(e.target.value as PriceRangeKey)}
                    aria-label="Filter by PKR budget"
                    className="w-full h-11 px-3 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
                  >
                    {PRICE_RANGES.map((range) => (
                      <option key={range.key} value={range.key}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      const next = e.target.value as SortOption;
                      setSortBy(next);
                      setCurrentPage(1);
                      syncUrlParams({ sort: next, pageNumber: 1 });
                    }}
                    aria-label="Sort smartphones"
                    className="w-full h-11 px-3 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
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

                <div className="sm:col-span-2 lg:col-span-2">
                  <button
                    type="button"
                    aria-expanded={specFiltersOpen}
                    onClick={() => setSpecFiltersOpen((prev) => !prev)}
                    className={`w-full h-11 px-3 inline-flex items-center justify-center gap-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      specFiltersOpen || activeSpecFilterCount > 0
                        ? 'bg-[var(--ds-accent-soft)] border-[var(--ds-accent)] text-[var(--ds-accent-text)]'
                        : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-accent)]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Spec Filters{activeSpecFilterCount > 0 ? ` (${activeSpecFilterCount})` : ''}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Expandable Specification Filters (Network, PTA Status, RAM, Key Hardware) */}
            {(selectedBrand === 'all' || activeMarketTab === 'current-market') && specFiltersOpen && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 p-3.5 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl">
                <div>
                  <label htmlFor="filter-network" className="block text-[11px] font-medium text-[var(--ds-text-muted)] mb-1">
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
                    className="w-full h-11 px-2.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)]"
                  >
                    <option value="all">All Networks (5G &amp; 4G)</option>
                    <option value="5G">5G Capable Only</option>
                    <option value="4G LTE">4G LTE Only</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-pta" className="block text-[11px] font-medium text-[var(--ds-text-muted)] mb-1">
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
                    className="w-full h-11 px-2.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)]"
                  >
                    <option value="all">All PTA Statuses</option>
                    <option value="pta-ready">PTA Approved &amp; Official</option>
                    <option value="official-pta">Official PTA Only</option>
                    <option value="non-pta-available">Non-PTA Price Listed</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-ram" className="block text-[11px] font-medium text-[var(--ds-text-muted)] mb-1">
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
                    className="w-full h-11 px-2.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)]"
                  >
                    <option value="all">Any RAM Capacity</option>
                    <option value="6">6 GB RAM or higher</option>
                    <option value="8">8 GB RAM or higher</option>
                    <option value="12">12 GB RAM or higher</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-feature" className="block text-[11px] font-medium text-[var(--ds-text-muted)] mb-1">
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
                    className="w-full h-11 px-2.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-xs text-[var(--ds-text)]"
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

          {/* Tab Panel: Coming Soon OR Current Market Phone Grid */}
          {selectedBrand !== 'all' && activeBrandMeta && activeMarketTab === 'coming-soon' ? (
            <BrandComingSoonSection
              brandSlug={selectedBrand}
              brandName={activeBrandMeta.name}
              upcomingPhones={brandUpcomingPhones}
              currentMarketCount={brandCurrentMarketCount}
              onSelectUpcomingPhone={(path) => onNavigate(path)}
              onSwitchToCurrentMarket={() => handleMarketTabChange('current-market')}
            />
          ) : (
            <div
              id={selectedBrand !== 'all' ? 'catalog-tabpanel-current-market' : 'catalog-results'}
              role={selectedBrand !== 'all' ? 'tabpanel' : undefined}
              aria-labelledby={
                selectedBrand !== 'all' ? `brand-market-tab-current-${selectedBrand}` : undefined
              }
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
                      className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-3 sm:p-5 animate-pulse space-y-4"
                    >
                      <div className="h-36 sm:h-44 [background:var(--ds-card-stage)] rounded-lg" />
                      <div className="h-4 w-2/3 bg-[var(--ds-border)] rounded" />
                      <div className="h-3 w-1/2 bg-[var(--ds-surface-subtle)] rounded" />
                      <div className="h-8 w-full bg-[var(--ds-surface-subtle)] rounded-lg" />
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
                      className="mt-10 pt-6 border-t border-[var(--ds-border)] flex flex-col sm:flex-row items-center justify-between gap-4"
                    >
                      <p className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums">
                        Page {safePage} of {totalPages}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {safePage > 1 ? (
                          <a
                            href={buildPageHref(safePage - 1)}
                            rel="prev"
                            onClick={(e) => {
                              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                e.preventDefault();
                                handlePageChange(safePage - 1);
                              }
                            }}
                            className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-sm font-medium text-[var(--ds-text)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] transition-colors"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Previous</span>
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-sm font-medium text-[var(--ds-text)] opacity-45 pointer-events-none"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Previous</span>
                          </span>
                        )}

                        {paginationTokens.map((token, idx) =>
                          token === 'ellipsis' ? (
                            <span
                              key={`ellipsis-${idx}`}
                              aria-hidden="true"
                              className="min-h-[44px] px-2 inline-flex items-center text-sm text-[var(--ds-text-subtle)]"
                            >
                              …
                            </span>
                          ) : (
                            <a
                              key={token}
                              href={buildPageHref(token)}
                              aria-current={token === safePage ? 'page' : undefined}
                              onClick={(e) => {
                                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                  e.preventDefault();
                                  handlePageChange(token);
                                }
                              }}
                              className={`min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center rounded-lg border text-sm font-mono tabular-nums font-medium transition-colors ${
                                token === safePage
                                  ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white'
                                  : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)]'
                              }`}
                            >
                              {token}
                            </a>
                          )
                        )}

                        {safePage < totalPages ? (
                          <a
                            href={buildPageHref(safePage + 1)}
                            rel="next"
                            onClick={(e) => {
                              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                e.preventDefault();
                                handlePageChange(safePage + 1);
                              }
                            }}
                            className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-sm font-medium text-[var(--ds-text)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] transition-colors"
                          >
                            <span>Next</span>
                            <ChevronRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-sm font-medium text-[var(--ds-text)] opacity-45 pointer-events-none"
                          >
                            <span>Next</span>
                            <ChevronRight className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                    </nav>
                  )}

                  {selectedBrand !== 'all' && activeBrandMeta && brandUpcomingPhones.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-[var(--ds-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm text-[var(--ds-text-muted)]">
                        Looking ahead? Explore {brandUpcomingPhones.length} expected &amp; rumored upcoming {activeBrandMeta.name} releases.
                      </p>
                      <a
                        href={`/brand/${selectedBrand}?tab=coming-soon`}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                            e.preventDefault();
                            handleMarketTabChange('coming-soon');
                            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-xs sm:text-sm font-medium text-[var(--ds-accent-text)] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>View Coming Soon ({brandUpcomingPhones.length})</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-12 text-center">
                  <h3 className="font-display text-lg font-semibold text-[var(--ds-text)]">
                    No smartphones match these filters
                  </h3>
                  <p className="text-sm text-[var(--ds-text-muted)] mt-1">
                    Try clearing your search term or relaxing one of the specification or budget filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 px-5 min-h-[44px] text-sm font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg transition-colors cursor-pointer"
                  >
                    Show All Smartphones
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Pakistani Market & PTA Pricing Guide Section */}
      <section id="market-guide" className="bg-[var(--ds-surface)] border-t border-[var(--ds-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl font-bold text-[var(--ds-text)]">
              Pakistan Mobile Market &amp; PTA Buying Guide
            </h2>
            <p className="text-sm text-[var(--ds-text-muted)] mt-1.5 leading-relaxed">
              Essential checks before buying a smartphone in Karachi, Lahore, Islamabad, or online across Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--ds-text)] mb-2">
                01. PTA Approved vs Non-PTA Rates
              </h3>
              <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
                Local and official Pakistan market phones ship ready for local networks, while imported and flagship devices from Samsung, Apple, Google Pixel, Motorola, and OnePlus maintain separate Official PTA, PTA Approved, Server/CPID, Non-PTA, and JV market ranges.
              </p>
              <a
                href="/pta-vs-non-pta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pta-vs-non-pta');
                }}
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] underline underline-offset-4"
              >
                <span>Read full PTA vs Non-PTA guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--ds-text)] mb-2">
                02. Official Warranty Networks
              </h3>
              <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
                Verify the distributor seal before unsealing: Mercantile for Apple, Airlink and M&amp;P for Samsung, SmartLink for Xiaomi, and Carlcare service centers for Infinix and Tecno handsets nationwide.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--ds-text)] mb-2">
                03. Value Sweet Spots in PKR
              </h3>
              <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
                Under Rs. 60,000 delivers 120Hz AMOLED displays and 5000mAh batteries, while Rs. 90,000–150,000 unlocks 5G Dimensity/Snapdragon chipsets, OIS Sony sensors, and IP68 water resistance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
