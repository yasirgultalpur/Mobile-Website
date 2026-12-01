import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { PhoneCard } from '../components/PhoneCard';
import { BRANDS } from '../data/phones';
import { BrandSlug, Smartphone } from '../types/smartphone';
import { PRICE_RANGES, PriceRangeKey } from '../utils/formatters';

interface HomePageProps {
  phones: Smartphone[];
  compareIds: string[];
  initialBrand?: BrandSlug | 'all';
  initialQuery?: string;
  initialBudget?: PriceRangeKey;
  isCatalogView?: boolean;
  isLoadingCatalog?: boolean;
  onSelectPhone: (slug: string) => void;
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string, options?: { hash?: string; scrollTop?: boolean; replace?: boolean }) => void;
}

type SortOption = 'popular' | 'price-asc' | 'price-desc';

const TAB_KEYS: (BrandSlug | 'all')[] = ['all', ...BRANDS.map((b) => b.slug)];

function buildCatalogUrl(brand: BrandSlug | 'all', query: string, budget: PriceRangeKey, isHomeBase: boolean): string {
  const base = brand !== 'all' ? `/brand/${brand}` : isHomeBase ? '/' : '/phones';
  const params = new URLSearchParams();
  const trimmed = query.trim();
  if (trimmed) params.set('q', trimmed);
  if (budget !== 'all') params.set('budget', budget);
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function HomePage({
  phones,
  compareIds,
  initialBrand = 'all',
  initialQuery = '',
  initialBudget = 'all',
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
  const [sortBy, setSortBy] = useState<SortOption>('popular');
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

  const activeBrandMeta = useMemo(
    () => BRANDS.find((b) => b.slug === selectedBrand),
    [selectedBrand]
  );

  const filteredPhones = useMemo(() => {
    const query = searchInput.trim().toLowerCase();
    const budgetDef = PRICE_RANGES.find((r) => r.key === budget) ?? PRICE_RANGES[0];

    const list = phones.filter((phone) => {
      if (selectedBrand !== 'all' && phone.brandSlug !== selectedBrand) return false;
      if (phone.pricePkr < budgetDef.min || phone.pricePkr > budgetDef.max) return false;
      if (!query) return true;

      const haystack = [
        phone.brand,
        phone.model,
        phone.specs.performance.chipset,
        phone.specs.display.type,
        phone.ptaStatus,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePkr - b.pricePkr;
      if (sortBy === 'price-desc') return b.pricePkr - a.pricePkr;
      return a.popularityRank - b.popularityRank;
    });
  }, [phones, selectedBrand, searchInput, budget, sortBy]);

  const syncUrlParams = (nextBrand: BrandSlug | 'all', nextQuery: string, nextBudget: PriceRangeKey) => {
    const targetUrl = buildCatalogUrl(nextBrand, nextQuery, nextBudget, !isCatalogView);
    onNavigate(targetUrl, { replace: true, scrollTop: false });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setHeroSearch(value);
    syncUrlParams(selectedBrand, value, budget);
  };

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSearchInput(heroSearch);
    syncUrlParams(selectedBrand, heroSearch, budget);
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBudgetChange = (nextBudget: PriceRangeKey) => {
    setBudget(nextBudget);
    syncUrlParams(selectedBrand, searchInput, nextBudget);
  };

  const handleBrandTab = (slug: BrandSlug | 'all', fromKeyboard = false) => {
    setSelectedBrand(slug);
    const targetUrl = buildCatalogUrl(slug, searchInput, budget, false);
    if (slug === 'all' && !isCatalogView) {
      const homeUrl = buildCatalogUrl('all', searchInput, budget, true);
      onNavigate(homeUrl, { scrollTop: false });
      return;
    }
    onNavigate(targetUrl, { scrollTop: !fromKeyboard && !isCatalogView });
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

  const resetFilters = () => {
    setSelectedBrand('all');
    setSearchInput('');
    setHeroSearch('');
    setBudget('all');
    setSortBy('popular');
    onNavigate(isCatalogView ? '/phones' : '/', { scrollTop: false });
  };

  const activeTabId = `brand-tab-${selectedBrand}`;

  return (
    <div>
      {/* Hero Section */}
      {!isCatalogView ? (
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Copy & Search Anchor */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#047857] tracking-wide mb-3">
                  Specora · Explore Technology.
                </p>
                <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.35rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1] text-balance">
                  Verified mobile specs and PKR rates, side by side.
                </h1>
                <p className="mt-4 text-base text-[#475569] leading-relaxed max-w-xl">
                  Compare PTA-approved prices, AMOLED displays, camera sensors, chipsets, and battery charging across Samsung, Apple, Xiaomi, Vivo, Oppo, Infinix, Tecno, and Realme.
                </p>

                {/* Primary Hero Search (synchronized with catalog search & URL ?q=) */}
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-xl"
                >
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={heroSearch}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      placeholder="Search Galaxy S24 Ultra, iPhone 16, Infinix Note 40..."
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

                {/* Quick Budget Shortcuts */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
                  <span className="font-medium text-[#0F172A] py-2">Popular tiers:</span>
                  <button
                    type="button"
                    onClick={() => {
                      handleBudgetChange('under-50k');
                      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="min-h-[44px] inline-flex items-center hover:text-[#047857] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#047857] cursor-pointer"
                  >
                    Under Rs. 50,000
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleBudgetChange('50k-100k');
                      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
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
                  {phones.length} Models
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Detailed chipset, camera &amp; display specs
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A]">
                  8 Brands
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Samsung, Apple, Xiaomi, Vivo, Oppo, Infinix, Tecno, Realme
                </p>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A]">
                  PKR Verified
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Official PTA-approved &amp; Non-PTA benchmarks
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
              <span className="text-[#0F172A] font-medium">
                {activeBrandMeta ? `${activeBrandMeta.name} Smartphones` : 'All Smartphones'}
              </span>
            </nav>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {activeBrandMeta
                ? `${activeBrandMeta.name} Mobile Prices & Specs in Pakistan`
                : 'All Smartphone Specifications & PKR Prices'}
            </h1>
            <p className="mt-1.5 text-sm text-[#475569] max-w-2xl">
              {activeBrandMeta
                ? `${activeBrandMeta.tagline} · ${activeBrandMeta.distributor}`
                : 'Filter across 8 leading mobile brands in Pakistan by PKR budget, hardware processor, or model name.'}
            </p>
          </div>
        </section>
      )}

      {/* Catalog & Filter Section */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div id="brands" className="flex flex-col gap-5 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Browse Smartphones
              </h2>
              <p className="text-sm text-[#475569] mt-0.5">
                Showing <span className="font-mono tabular-nums font-semibold text-[#0F172A]">{filteredPhones.length}</span> devices
                {selectedBrand !== 'all' && activeBrandMeta ? ` from ${activeBrandMeta.name}` : ' across all brands'}
              </p>
            </div>

            {(selectedBrand !== 'all' || searchInput || budget !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs font-medium text-[#047857] hover:text-[#065F46] cursor-pointer rounded-md"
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
              const label =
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
                  {label}
                </button>
              );
            })}
          </div>

          {/* Search, Budget & Sort Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Filter by phone name, chipset (Snapdragon, Dimensity)..."
                aria-label="Filter phones by name"
                className="w-full h-11 pl-10 pr-4 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#047857] focus-visible:ring-2 focus-visible:ring-[#047857]/25"
              />
            </div>

            <div className="md:col-span-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#475569] shrink-0" />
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

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort smartphones"
                className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] focus:border-[#047857]"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="price-asc">Price: Low to High (PKR)</option>
                <option value="price-desc">Price: High to Low (PKR)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Phone Grid Tabpanel */}
        <div
          id="catalog-results"
          role="tabpanel"
          aria-labelledby={activeTabId}
          aria-busy={isLoadingCatalog && phones.length === 0}
        >
          {isLoadingCatalog && phones.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Loading smartphones">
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
          ) : filteredPhones.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhones.map((phone) => (
                <PhoneCard
                  key={phone.id}
                  phone={phone}
                  isCompared={compareIds.includes(phone.id)}
                  onSelectPhone={(slug) => onNavigate(`/phones/${slug}`)}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center">
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                No smartphones match these filters
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Try clearing your search term or switching to a broader PKR price range.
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
                Locally assembled brands (Samsung, Xiaomi, Vivo, Oppo, Infinix, Tecno, Realme) ship factory PTA-approved. Imported flagships like Apple iPhones list both Official Mercantile PTA and Non-PTA factory-unlocked prices.
              </p>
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
