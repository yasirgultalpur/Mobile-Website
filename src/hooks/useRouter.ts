import { useCallback, useEffect, useState } from 'react';
import { BrandSlug } from '../types/smartphone';

export type AppRoute =
  | { page: 'home' }
  | { page: 'catalog'; query?: string; brand?: BrandSlug | 'all'; budget?: string }
  | { page: 'brand'; brandSlug: BrandSlug }
  | { page: 'phone'; slug: string }
  | { page: 'compare'; slugs?: string[] }
  | { page: 'admin' };

function parseLocation(): AppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (pathname === '/') {
    return { page: 'home' };
  }

  if (pathname === '/phones') {
    const brandParam = params.get('brand') as BrandSlug | 'all' | null;
    return {
      page: 'catalog',
      query: params.get('q') ?? undefined,
      brand: brandParam ?? 'all',
      budget: params.get('budget') ?? undefined,
    };
  }

  if (pathname.startsWith('/brand/')) {
    const brandSlug = pathname.replace('/brand/', '').toLowerCase() as BrandSlug;
    return { page: 'brand', brandSlug };
  }

  if (pathname.startsWith('/phones/')) {
    const slug = pathname.replace('/phones/', '').toLowerCase();
    return { page: 'phone', slug };
  }

  if (pathname === '/compare') {
    const ids = params.get('models')?.split(',').filter(Boolean);
    return { page: 'compare', slugs: ids };
  }

  if (pathname.startsWith('/compare/')) {
    const raw = pathname.replace('/compare/', '').toLowerCase();
    const slugs = raw.split('-vs-').filter(Boolean);
    return { page: 'compare', slugs };
  }

  if (pathname === '/admin') {
    return { page: 'admin' };
  }

  return { page: 'home' };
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

  const navigate = useCallback((path: string, options?: { scrollTop?: boolean; hash?: string }) => {
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(parseLocation());

    if (options?.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(options.hash!);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else if (options?.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}
