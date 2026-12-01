import { useCallback, useEffect, useState } from 'react';
import { BRANDS } from '../data/phones';
import { BrandSlug } from '../types/smartphone';

const VALID_BRAND_SLUGS = new Set<string>(BRANDS.map((b) => b.slug));

export type AppRoute =
  | { page: 'home'; query?: string; budget?: string }
  | { page: 'catalog'; query?: string; brand?: BrandSlug | 'all'; budget?: string }
  | { page: 'brand'; brandSlug: BrandSlug; query?: string; budget?: string }
  | { page: 'phone'; slug: string }
  | { page: 'compare'; slugs?: string[] }
  | { page: 'admin' }
  | { page: 'not-found'; path: string; reason?: 'page' | 'brand'; brandSlug?: string };

function parseLocation(): AppRoute {
  const rawPathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const pathname = rawPathname;
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q') ?? undefined;
  const budget = params.get('budget') ?? undefined;

  if (pathname === '/') {
    return { page: 'home', query, budget };
  }

  if (pathname === '/phones') {
    const brandParam = params.get('brand');
    if (brandParam && brandParam !== 'all' && !VALID_BRAND_SLUGS.has(brandParam.toLowerCase())) {
      return {
        page: 'not-found',
        path: pathname,
        reason: 'brand',
        brandSlug: brandParam.toLowerCase(),
      };
    }
    return {
      page: 'catalog',
      query,
      brand: (brandParam?.toLowerCase() as BrandSlug | 'all') ?? 'all',
      budget,
    };
  }

  if (pathname.startsWith('/brand/')) {
    const brandSlug = pathname.slice('/brand/'.length).toLowerCase();
    if (!brandSlug || brandSlug.includes('/') || !VALID_BRAND_SLUGS.has(brandSlug)) {
      return {
        page: 'not-found',
        path: pathname,
        reason: 'brand',
        brandSlug: brandSlug || undefined,
      };
    }
    return { page: 'brand', brandSlug: brandSlug as BrandSlug, query, budget };
  }

  if (pathname.startsWith('/phones/')) {
    const slug = pathname.slice('/phones/'.length).toLowerCase();
    if (!slug || slug.includes('/')) {
      return { page: 'not-found', path: pathname, reason: 'page' };
    }
    return { page: 'phone', slug };
  }

  if (pathname === '/compare') {
    const ids = params.get('models')?.split(',').filter(Boolean);
    return { page: 'compare', slugs: ids };
  }

  if (pathname.startsWith('/compare/')) {
    const raw = pathname.slice('/compare/'.length).toLowerCase();
    if (!raw || raw.includes('/')) {
      return { page: 'not-found', path: pathname, reason: 'page' };
    }
    const slugs = raw.split('-vs-').filter(Boolean);
    return { page: 'compare', slugs };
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
