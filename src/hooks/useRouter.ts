import { useCallback, useEffect, useState } from 'react';
import { BRANDS } from '../data/phones';
import { SEO_GUIDE_SLUGS, SeoGuideSlug } from '../data/seoGuides';
import { BrandLandingSlug, BrandMarketTab } from '../types/smartphone';

const VALID_BRAND_LANDING_SLUGS = new Set<string>([
  ...BRANDS.map((b) => b.slug),
  'samsung-flagships',
  'iqoo',
]);

export interface CatalogFilterParams {
  query?: string;
  budget?: string;
  network?: string;
  pta?: string;
  ram?: string;
  feature?: string;
  sort?: string;
  pageNumber?: number;
  tab?: BrandMarketTab;
}

export type AppRoute =
  | ({ page: 'home' } & CatalogFilterParams)
  | ({ page: 'catalog'; brand?: BrandLandingSlug | 'all' } & CatalogFilterParams)
  | ({ page: 'brand'; brandSlug: BrandLandingSlug } & CatalogFilterParams)
  | { page: 'guide'; slug: SeoGuideSlug }
  | { page: 'phone'; slug: string }
  | { page: 'upcoming-hub' }
  | { page: 'upcoming-phone'; slug: string; fromBrand?: BrandLandingSlug }
  | { page: 'compare'; slugs?: string[]; isQueryBased?: boolean }
  | { page: 'admin' }
  | { page: 'not-found'; path: string; reason?: 'page' | 'brand'; brandSlug?: string };

function parsePageParam(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : undefined;
}

function parseCatalogParams(params: URLSearchParams): CatalogFilterParams {
  const rawTab = params.get('tab');
  const tab: BrandMarketTab | undefined =
    rawTab === 'coming-soon'
      ? 'coming-soon'
      : rawTab === 'current-market'
      ? 'current-market'
      : undefined;

  return {
    query: params.get('q') ?? undefined,
    budget: params.get('budget') ?? undefined,
    network: params.get('network') ?? undefined,
    pta: params.get('pta') ?? undefined,
    ram: params.get('ram') ?? undefined,
    feature: params.get('feature') ?? undefined,
    sort: params.get('sort') ?? undefined,
    pageNumber: parsePageParam(params.get('page')),
    tab,
  };
}

function parseLocation(): AppRoute {
  const rawPathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const pathname = rawPathname;
  const params = new URLSearchParams(window.location.search);
  const catalogParams = parseCatalogParams(params);

  if (pathname === '/') {
    return { page: 'home', ...catalogParams };
  }

  if (pathname === '/phones') {
    const brandParam = params.get('brand');
    if (brandParam && brandParam !== 'all' && !VALID_BRAND_LANDING_SLUGS.has(brandParam.toLowerCase())) {
      return {
        page: 'not-found',
        path: pathname,
        reason: 'brand',
        brandSlug: brandParam.toLowerCase(),
      };
    }
    return {
      page: 'catalog',
      brand: (brandParam?.toLowerCase() as BrandLandingSlug | 'all') ?? 'all',
      ...catalogParams,
    };
  }

  if (pathname.startsWith('/brand/')) {
    const brandSlug = pathname.slice('/brand/'.length).toLowerCase();
    if (!brandSlug || brandSlug.includes('/') || !VALID_BRAND_LANDING_SLUGS.has(brandSlug)) {
      return {
        page: 'not-found',
        path: pathname,
        reason: 'brand',
        brandSlug: brandSlug || undefined,
      };
    }
    return { page: 'brand', brandSlug: brandSlug as BrandLandingSlug, ...catalogParams };
  }

  if (pathname.startsWith('/phones/')) {
    const slug = pathname.slice('/phones/'.length).toLowerCase();
    if (!slug || slug.includes('/')) {
      return { page: 'not-found', path: pathname, reason: 'page' };
    }
    return { page: 'phone', slug };
  }

  if (pathname === '/upcoming') {
    return { page: 'upcoming-hub' };
  }

  if (pathname.startsWith('/upcoming/')) {
    const slug = pathname.slice('/upcoming/'.length).toLowerCase();
    if (!slug || slug.includes('/')) {
      return { page: 'not-found', path: pathname, reason: 'page' };
    }
    const fromParam = params.get('from')?.toLowerCase();
    const fromBrand =
      fromParam && VALID_BRAND_LANDING_SLUGS.has(fromParam)
        ? (fromParam as BrandLandingSlug)
        : undefined;
    return { page: 'upcoming-phone', slug, fromBrand };
  }

  if (pathname === '/compare') {
    const hasModelsParam = params.has('models');
    const ids = params.get('models')?.split(',').filter(Boolean);
    return { page: 'compare', slugs: ids, isQueryBased: hasModelsParam };
  }

  if (pathname.startsWith('/compare/')) {
    const raw = pathname.slice('/compare/'.length).toLowerCase();
    if (!raw || raw.includes('/')) {
      return { page: 'not-found', path: pathname, reason: 'page' };
    }
    const slugs = raw.split('-vs-').filter(Boolean);
    return { page: 'compare', slugs, isQueryBased: false };
  }

  const guideSlug = pathname.startsWith('/') ? pathname.slice(1).toLowerCase() : '';
  if (guideSlug && !guideSlug.includes('/') && SEO_GUIDE_SLUGS.has(guideSlug)) {
    return { page: 'guide', slug: guideSlug as SeoGuideSlug };
  }

  if (pathname === '/admin') {
    return { page: 'admin' };
  }

  return { page: 'not-found', path: pathname, reason: 'page' };
}

function scrollToElementWithRetry(elementId: string, attempts = 8) {
  const el = document.getElementById(elementId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (attempts > 0) {
    window.requestAnimationFrame(() => scrollToElementWithRetry(elementId, attempts - 1));
  }
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() => parseLocation());

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (
      path: string,
      options?: { scrollTop?: boolean; hash?: string; replace?: boolean }
    ) => {
      const currentFull = `${window.location.pathname}${window.location.search}`;
      if (currentFull !== path) {
        if (options?.replace) {
          window.history.replaceState({}, '', path);
        } else {
          window.history.pushState({}, '', path);
        }
      }
      setRoute(parseLocation());

      if (options?.hash) {
        window.requestAnimationFrame(() => scrollToElementWithRetry(options.hash!));
      } else if (options?.scrollTop !== false) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  return { route, navigate };
}
