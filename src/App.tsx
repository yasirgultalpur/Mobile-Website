import { AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CompareTray } from './components/CompareTray';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getBrandLandingMeta } from './data/brands';
import { getFreshOnePlusPage } from './data/oneplusFreshPages';
import { getPhoneEditorialDossier } from './data/oneplusPilotDossiers';
import { isCuratedComparisonPath } from './data/popularComparisons';
import { getSeoGuideBySlug } from './data/seoGuides';
import { UPCOMING_PHONES, findUpcomingPhoneBySlug, getUpcomingPhoneSlug } from './data/upcomingPhones';
import { useFirebaseAuth } from './hooks/useFirebaseAuth';
import { useRouter } from './hooks/useRouter';
import { GuidePage } from './pages/GuidePage';
import {
  FeatureFilter,
  HomePage,
  NetworkFilter,
  PtaFilter,
  RamFilter,
  SortOption,
} from './pages/HomePage';
import { PhoneDetailPage } from './pages/PhoneDetailPage';
import { trackPublicPageView } from './services/analytics';
import {
  isFirebaseConfigured,
  isFirestorePermissionError,
  testFirestoreConnection,
} from './services/firebase';
import { imageMediaRepository } from './services/imageMediaRepository';
import { getMarketPriceRangesForPhone, listMarketPriceRanges } from './services/marketPriceRepository';
import {
  MigrationProgress,
  MigrationResult,
  firestorePhoneRepository,
  localPhoneRepository,
  phoneRepository,
} from './services/phoneRepository';
import { MarketPriceRangeEntry } from './types/marketPrice';
import { Smartphone } from './types/smartphone';
import { PriceRangeKey } from './utils/formatters';
import {
  applySeo,
  buildCanonicalComparePath,
  buildCompareSeo,
  buildGuideSchema,
  buildHomeSchema,
  buildPhoneProductSchema,
  buildPhoneSeoDescription,
  buildPhoneSeoTitle,
  buildUpcomingHubSchema,
  buildUpcomingPhoneSchema,
  buildUpcomingPhoneSeoDescription,
  buildUpcomingPhoneSeoTitle,
  isImageRemovalTestSlug,
  isUpcomingPhoneIndexable,
  resolveCatalogListingSeo,
  resolveComparePhonesForSeo,
} from './utils/seo';

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const ComparePage = lazy(() =>
  import('./pages/ComparePage').then((m) => ({ default: m.ComparePage }))
);
const UpcomingHubPage = lazy(() =>
  import('./pages/UpcomingHubPage').then((m) => ({ default: m.UpcomingHubPage }))
);
const UpcomingPhoneDetailPage = lazy(() =>
  import('./pages/UpcomingPhoneDetailPage').then((m) => ({
    default: m.UpcomingPhoneDetailPage,
  }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="max-w-3xl mx-auto px-4 py-20 text-center"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="w-7 h-7 text-[var(--ds-accent)] animate-spin mx-auto mb-3" />
      <p className="font-display text-lg font-semibold text-[var(--ds-text)]">
        Loading page...
      </p>
    </div>
  );
}

const FIRESTORE_ACTIVE_FLAG = 'dialspecs_firestore_active_v1';

function readFirestoreActiveFlag(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(FIRESTORE_ACTIVE_FLAG) === '1';
  } catch {
    return false;
  }
}

function persistFirestoreActiveFlag(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FIRESTORE_ACTIVE_FLAG, '1');
  } catch {
    // Ignore storage quota issues
  }
}

export default function App() {
  const { route, navigate } = useRouter();
  const firebaseAuth = useFirebaseAuth();

  const [firestorePhones, setFirestorePhones] = useState<Smartphone[]>(
    () => firestorePhoneRepository?.readCachedPhones() ?? []
  );
  const [fallbackPhones, setFallbackPhones] = useState<Smartphone[]>(() =>
    localPhoneRepository.readStore()
  );
  const [firestoreCatalogActive, setFirestoreCatalogActive] = useState<boolean>(
    readFirestoreActiveFlag
  );
  const isAdminRoute = route.page === 'admin';
  const [catalogLoading, setCatalogLoading] = useState<boolean>(
    () => isAdminRoute && Boolean(firestorePhoneRepository)
  );
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [catalogErrorIsPermission, setCatalogErrorIsPermission] = useState(false);
  const [catalogNoticeDismissed, setCatalogNoticeDismissed] = useState(false);
  const [retryNonce, setRetryNonce] = useState(0);
  const [isMigrating, setIsMigrating] = useState(false);
  const [migrationProgress, setMigrationProgress] = useState<MigrationProgress | null>(null);
  const [lastMigrationResult, setLastMigrationResult] = useState<MigrationResult | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const lastPublicFetchKeyRef = useRef<string | null>(null);
  const directSlugCheckedRef = useRef<Set<string>>(new Set());
  const hasBundledOrLocalCatalog = fallbackPhones.length > 0;

  useEffect(() => {
    if (!firestorePhoneRepository) {
      setCatalogLoading(false);
      setFallbackPhones(localPhoneRepository.readStore());
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setCatalogLoading(false);
      if (isAdminRoute || !hasBundledOrLocalCatalog) {
        setCatalogErrorIsPermission(false);
        setCatalogError('You appear to be offline. Displaying local backup catalog.');
      }
      setFallbackPhones(localPhoneRepository.readStore());
      const handleOnline = () => setRetryNonce((prev) => prev + 1);
      window.addEventListener('online', handleOnline);
      return () => window.removeEventListener('online', handleOnline);
    }

    const fetchKey = `${retryNonce}:${firebaseAuth.user?.uid ?? 'anon'}`;

    // Reserve persistent real-time onSnapshot listener for the Admin console only.
    // Public routes render immediately from the bundled/cached catalog and only refresh
    // from Firestore asynchronously in the background when the TTL cache is stale.
    if (!isAdminRoute) {
      const isManualRetry = retryNonce > 0;
      const shouldBlockForCatalog = !hasBundledOrLocalCatalog && firestorePhones.length === 0;

      if (!isManualRetry && lastPublicFetchKeyRef.current === fetchKey) {
        setCatalogLoading(false);
        return;
      }

      if (!isManualRetry) {
        const freshCached = firestorePhoneRepository.readCachedPhones();
        if (freshCached) {
          lastPublicFetchKeyRef.current = fetchKey;
          setFirestorePhones(freshCached);
          setCatalogLoading(false);
          persistFirestoreActiveFlag();
          setFirestoreCatalogActive(true);
          return;
        }
      }

      let active = true;
      let cancelScheduledRefresh: (() => void) | null = null;
      let fallbackTimer: number | null = null;

      if (shouldBlockForCatalog) {
        setCatalogLoading(true);
        fallbackTimer = window.setTimeout(() => {
          if (!active) return;
          setCatalogLoading(false);
          setFallbackPhones(localPhoneRepository.readStore());
        }, 8000);
      } else {
        setCatalogLoading(false);
      }

      if (isManualRetry) {
        setCatalogError(null);
        setCatalogErrorIsPermission(false);
        setCatalogNoticeDismissed(false);
        void testFirestoreConnection(true);
      }

      const repo = firestorePhoneRepository;
      const runBackgroundRefresh = () => {
        if (!active) return;
        repo
          .listPhones({ forceRefresh: isManualRetry })
          .then((loaded) => {
            if (!active) return;
            if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
            lastPublicFetchKeyRef.current = fetchKey;
            setFirestorePhones(loaded);
            setCatalogError(null);
            setCatalogErrorIsPermission(false);
            setCatalogLoading(false);
            if (loaded.length > 0) {
              persistFirestoreActiveFlag();
              setFirestoreCatalogActive(true);
            }
          })
          .catch((error) => {
            if (!active) return;
            if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
            setCatalogLoading(false);
            setFallbackPhones(localPhoneRepository.readStore());
            // Keep public pages clean when bundled catalog data is already rendered;
            // only display an error banner on manual retry or empty local fallback.
            if (isManualRetry || shouldBlockForCatalog) {
              setCatalogErrorIsPermission(isFirestorePermissionError(error));
              setCatalogError(
                'Showing saved smartphone directory while live price updates refresh.'
              );
            }
          });
      };

      if (isManualRetry || shouldBlockForCatalog) {
        runBackgroundRefresh();
      } else {
        const win = window as Window & {
          requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
          cancelIdleCallback?: (handle: number) => void;
        };
        if (typeof win.requestIdleCallback === 'function') {
          const idleId = win.requestIdleCallback(runBackgroundRefresh, { timeout: 2500 });
          cancelScheduledRefresh = () => win.cancelIdleCallback?.(idleId);
        } else {
          const timerId = window.setTimeout(runBackgroundRefresh, 1500);
          cancelScheduledRefresh = () => window.clearTimeout(timerId);
        }
      }

      return () => {
        active = false;
        if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
        cancelScheduledRefresh?.();
      };
    }

    let active = true;
    setCatalogLoading(true);
    setCatalogError(null);
    setCatalogErrorIsPermission(false);
    setCatalogNoticeDismissed(false);

    const fallbackTimer = window.setTimeout(() => {
      if (!active) return;
      setCatalogLoading(false);
      setFallbackPhones(localPhoneRepository.readStore());
    }, 8000);

    void testFirestoreConnection(retryNonce > 0);

    const unsubscribe = firestorePhoneRepository.subscribeToPhones(
      (loaded) => {
        if (!active) return;
        window.clearTimeout(fallbackTimer);
        lastPublicFetchKeyRef.current = fetchKey;
        setFirestorePhones(loaded);
        setCatalogError(null);
        setCatalogErrorIsPermission(false);
        setCatalogLoading(false);
        if (loaded.length > 0) {
          persistFirestoreActiveFlag();
          setFirestoreCatalogActive(true);
        }
      },
      (error) => {
        if (!active) return;
        window.clearTimeout(fallbackTimer);
        setCatalogErrorIsPermission(isFirestorePermissionError(error));
        setCatalogError(
          'Showing saved smartphone directory while live price updates refresh.'
        );
        setCatalogLoading(false);
        setFallbackPhones(localPhoneRepository.readStore());
      }
    );

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
      unsubscribe();
    };
  }, [isAdminRoute, retryNonce, firebaseAuth.user?.uid, hasBundledOrLocalCatalog, firestorePhones.length]);

  const catalogSource: 'firestore' | 'local-fallback' | 'local-only' = useMemo(() => {
    if (!firestorePhoneRepository) return 'local-only';
    if (catalogError) return 'local-fallback';
    if (firestorePhones.length > 0 || firestoreCatalogActive) return 'firestore';
    return 'local-fallback';
  }, [catalogError, firestorePhones.length, firestoreCatalogActive]);

  const phones = useMemo(() => {
    if (catalogSource === 'firestore') {
      const seenIds = new Set(firestorePhones.map((p) => p.id));
      const seenSlugs = new Set(firestorePhones.map((p) => p.slug));
      // Append un-migrated seed models, verified Pakistan catalog expansion, and local
      // non-whitelisted brand models while letting Firestore remain authoritative for synced docs.
      const directoryExtras: Smartphone[] = [];
      for (const p of fallbackPhones) {
        if (!seenIds.has(p.id) && !seenSlugs.has(p.slug)) {
          seenIds.add(p.id);
          seenSlugs.add(p.slug);
          directoryExtras.push(p);
        }
      }
      return [...firestorePhones, ...directoryExtras].sort(
        (a, b) => a.popularityRank - b.popularityRank || a.model.localeCompare(b.model)
      );
    }
    const seenIds = new Set<string>();
    const seenSlugs = new Set<string>();
    const uniqueFallback: Smartphone[] = [];
    for (const p of fallbackPhones) {
      if (!seenIds.has(p.id) && !seenSlugs.has(p.slug)) {
        seenIds.add(p.id);
        seenSlugs.add(p.slug);
        uniqueFallback.push(p);
      }
    }
    return uniqueFallback.sort(
      (a, b) => a.popularityRank - b.popularityRank || a.model.localeCompare(b.model)
    );
  }, [catalogSource, firestorePhones, fallbackPhones]);

  // Prune invalid comparison IDs once catalog has finished loading
  useEffect(() => {
    if (catalogLoading) return;
    setCompareIds((prev) => prev.filter((id) => phones.some((p) => p.id === id)));
  }, [catalogLoading, phones]);

  // Sync compareIds when user visits a direct SEO comparison URL (/compare/a-vs-b)
  useEffect(() => {
    if (route.page === 'compare' && route.slugs && route.slugs.length > 0 && phones.length > 0) {
      const matched = route.slugs
        .map((slug) => phones.find((p) => p.slug === slug)?.id)
        .filter((id): id is string => Boolean(id));
      if (matched.length > 0) {
        setCompareIds(matched.slice(0, 3));
      }
    }
  }, [route, phones]);

  const activePhone = useMemo(() => {
    if (route.page !== 'phone') return undefined;
    return phones.find((p) => p.slug === route.slug);
  }, [route, phones]);

  // Direct single-doc lookup fallback if a visitor opens a newly published phone URL not in the initial snapshot
  useEffect(() => {
    if (
      route.page !== 'phone' ||
      activePhone ||
      catalogLoading ||
      !firestorePhoneRepository ||
      directSlugCheckedRef.current.has(route.slug)
    ) {
      return;
    }
    directSlugCheckedRef.current.add(route.slug);
    let active = true;
    firestorePhoneRepository
      .getPhoneBySlug(route.slug)
      .then((found) => {
        if (!active || !found) return;
        setFirestorePhones((prev) =>
          prev.some((p) => p.id === found.id) ? prev : [...prev, found]
        );
        persistFirestoreActiveFlag();
        setFirestoreCatalogActive(true);
      })
      .catch(() => {
        // Ignore; standard 404 or fallback handling already covers missing slugs
      });
    return () => {
      active = false;
    };
  }, [route, activePhone, catalogLoading]);

  const compareSeoResolution = useMemo(() => {
    if (route.page !== 'compare') {
      return { phones: [], isValidRoute: true, canonicalPath: '/compare' };
    }
    return resolveComparePhonesForSeo(route.slugs, phones);
  }, [route, phones]);

  const activeGuide = useMemo(() => {
    if (route.page !== 'guide') return undefined;
    return getSeoGuideBySlug(route.slug);
  }, [route]);

  const activeUpcomingPhone = useMemo(() => {
    if (route.page !== 'upcoming-phone') return undefined;
    return findUpcomingPhoneBySlug(route.slug);
  }, [route]);

  // Dynamic SEO title, description, robots, canonical URL, OpenGraph, JSON-LD, and GA4 SPA page views
  useEffect(() => {
    const cleanPathname = window.location.pathname || '/';

    if (route.page === 'phone' && activePhone) {
      const marketRanges = getMarketPriceRangesForPhone(activePhone.id);
      const freshPage = getFreshOnePlusPage(activePhone.slug);
      const dossier = freshPage ? undefined : getPhoneEditorialDossier(activePhone.slug);
      const title = freshPage?.seoTitle ?? buildPhoneSeoTitle(activePhone, marketRanges);
      const description =
        freshPage?.seoDescription ?? buildPhoneSeoDescription(activePhone, marketRanges);
      const path = `/phones/${activePhone.slug}`;
      const omitImage = isImageRemovalTestSlug(activePhone.slug);
      applySeo({
        title,
        description,
        path,
        robots: 'index, follow',
        ogType: 'product',
        omitImage,
        image: omitImage
          ? undefined
          : imageMediaRepository.getPrimaryProductImageUrl(activePhone) ?? activePhone.imageUrl,
        structuredData: buildPhoneProductSchema(
          activePhone,
          marketRanges,
          freshPage?.faqs ?? dossier?.faqs
        ),
      });
      trackPublicPageView({ route, title, path });
      return;
    }

    if (route.page === 'phone' && !activePhone) {
      if (catalogLoading) {
        applySeo({
          title: 'Smartphone Specifications – DialSpecs',
          description: 'Checking verified smartphone specifications and PKR pricing from DialSpecs.',
          path: cleanPathname,
          robots: 'index, follow',
        });
        return;
      }
      const title = 'Smartphone Not Found (404) – DialSpecs';
      applySeo({
        title,
        description: 'The requested smartphone specification page could not be found in the DialSpecs catalog.',
        path: cleanPathname,
        robots: 'noindex, nofollow',
      });
      trackPublicPageView({ route, title, path: cleanPathname, isNotFoundPhone: true });
      return;
    }

    if (route.page === 'upcoming-hub') {
      const indexableUpcoming = UPCOMING_PHONES.filter(isUpcomingPhoneIndexable).sort(
        (a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
      );
      const title = 'Upcoming Phones in Pakistan 2026–2027 | DialSpecs';
      const description =
        `Browse ${indexableUpcoming.length} upcoming smartphones in Pakistan with expected release windows, preliminary specifications, and tentative PKR price ranges on DialSpecs.`;
      applySeo({
        title,
        description,
        path: '/upcoming',
        robots: 'index, follow',
        structuredData: buildUpcomingHubSchema(
          indexableUpcoming.map((item) => ({
            slug: getUpcomingPhoneSlug(item),
            name: `${item.brand} ${item.model}`,
          }))
        ),
      });
      trackPublicPageView({ route, title, path: '/upcoming' });
      return;
    }

    if (route.page === 'upcoming-phone') {
      if (activeUpcomingPhone) {
        const upcomingPath = `/upcoming/${getUpcomingPhoneSlug(activeUpcomingPhone)}`;
        const title = buildUpcomingPhoneSeoTitle(activeUpcomingPhone);
        const description = buildUpcomingPhoneSeoDescription(activeUpcomingPhone);
        const isIndexable = isUpcomingPhoneIndexable(activeUpcomingPhone);
        applySeo({
          title,
          description,
          path: upcomingPath,
          robots: isIndexable ? 'index, follow' : 'noindex, follow',
          structuredData: isIndexable
            ? buildUpcomingPhoneSchema(activeUpcomingPhone, upcomingPath)
            : undefined,
        });
        trackPublicPageView({ route, title, path: upcomingPath });
        return;
      }
      const title = 'Upcoming Smartphone Not Found (404) – DialSpecs';
      applySeo({
        title,
        description: 'The requested upcoming smartphone page could not be found on DialSpecs.',
        path: cleanPathname,
        robots: 'noindex, nofollow',
      });
      trackPublicPageView({ route, title, path: cleanPathname, isNotFoundPhone: true });
      return;
    }

    if (route.page === 'guide' && activeGuide) {
      const rangesByPhoneId = new Map<string, MarketPriceRangeEntry[]>();
      for (const entry of listMarketPriceRanges()) {
        if (!entry.phoneId) continue;
        const bucket = rangesByPhoneId.get(entry.phoneId) ?? [];
        bucket.push(entry);
        rangesByPhoneId.set(entry.phoneId, bucket);
      }
      const guideMatches = activeGuide.selectPhones(phones, rangesByPhoneId);
      const guidePath = `/${activeGuide.slug}`;
      applySeo({
        title: activeGuide.seoTitle,
        description: activeGuide.metaDescription,
        path: guidePath,
        robots: 'index, follow',
        structuredData: buildGuideSchema({
          title: activeGuide.h1,
          description: activeGuide.metaDescription,
          path: guidePath,
          breadcrumbName: activeGuide.shortTitle,
          phones: guideMatches.map((m) => m.phone),
          faqs: activeGuide.faqs,
        }),
      });
      if (!catalogLoading) {
        trackPublicPageView({ route, title: activeGuide.seoTitle, path: guidePath });
      }
      return;
    }

    if (route.page === 'not-found') {
      const title =
        route.reason === 'brand'
          ? 'Brand Not Found (404) – DialSpecs'
          : 'Page Not Found (404) – DialSpecs';
      applySeo({
        title,
        description: 'The requested page or smartphone brand does not exist on DialSpecs.',
        path: route.path,
        robots: 'noindex, nofollow',
      });
      trackPublicPageView({ route, title, path: route.path });
      return;
    }

    if (route.page === 'brand') {
      const brand = getBrandLandingMeta(route.brandSlug);
      const seoResult = resolveCatalogListingSeo({
        brandSlug: route.brandSlug,
        brandName: brand?.name ?? 'Smartphones',
        query: route.query,
        budget: route.budget,
        network: route.network,
        pta: route.pta,
        ram: route.ram,
        feature: route.feature,
        sort: route.sort,
        pageNumber: route.pageNumber,
        phones,
      });
      const finalSeo =
        route.tab === 'coming-soon'
          ? { ...seoResult, robots: 'noindex, follow' }
          : seoResult;
      applySeo(finalSeo);
      trackPublicPageView({ route, title: finalSeo.title, path: finalSeo.path });
      return;
    }

    if (route.page === 'compare') {
      const compareSeo = buildCompareSeo(
        compareSeoResolution.phones,
        compareSeoResolution.canonicalPath
      );
      const isCompareHub =
        compareSeoResolution.isValidRoute &&
        !route.isQueryBased &&
        compareSeoResolution.phones.length === 0;
      const isCuratedComparePair =
        compareSeoResolution.isValidRoute &&
        !route.isQueryBased &&
        compareSeoResolution.phones.length === 2 &&
        isCuratedComparisonPath(compareSeoResolution.canonicalPath);
      const compareRobots =
        isCompareHub || isCuratedComparePair
          ? 'index, follow'
          : 'noindex, follow';
      applySeo({
        title: compareSeo.title,
        description: compareSeo.description,
        path: compareSeoResolution.canonicalPath,
        robots: compareRobots,
        structuredData: compareSeo.structuredData,
      });
      if (!catalogLoading) {
        trackPublicPageView({
          route,
          title: compareSeo.title,
          path: compareSeoResolution.canonicalPath,
        });
      }
      return;
    }

    if (route.page === 'admin') {
      const title = 'Catalog Admin – DialSpecs';
      applySeo({
        title,
        description: 'Manage smartphone listings and regional market pricing in the DialSpecs catalog.',
        path: '/admin',
        robots: 'noindex, nofollow',
      });
      trackPublicPageView({ route, title, path: '/admin' });
      return;
    }

    if (route.page === 'catalog') {
      const queriedBrand =
        route.brand && route.brand !== 'all'
          ? getBrandLandingMeta(route.brand)
          : undefined;
      const seoResult = resolveCatalogListingSeo({
        brandSlug: route.brand ?? 'all',
        brandName: queriedBrand?.name,
        query: route.query,
        budget: route.budget,
        network: route.network,
        pta: route.pta,
        ram: route.ram,
        feature: route.feature,
        sort: route.sort,
        pageNumber: route.pageNumber,
        phones,
        isViaCatalogBrandQuery: Boolean(route.brand && route.brand !== 'all'),
      });
      applySeo(seoResult);
      trackPublicPageView({ route, title: seoResult.title, path: seoResult.path });
      return;
    }

    const homeTitle = 'DialSpecs – Mobile Prices in Pakistan 2026 & Full Specs';
    const hasHomeQueryParams =
      route.page === 'home' &&
      Boolean(
        route.query?.trim() ||
          (route.budget && route.budget !== 'all') ||
          (route.network && route.network !== 'all') ||
          (route.pta && route.pta !== 'all') ||
          (route.ram && route.ram !== 'all') ||
          (route.feature && route.feature !== 'all') ||
          (route.sort && route.sort !== 'popular') ||
          (route.pageNumber && route.pageNumber > 1)
      );
    applySeo({
      title: homeTitle,
      description:
        'DialSpecs – Explore Technology. Compare 2026 smartphone specifications, Pakistani market prices (PKR), cameras, processors, and battery life across leading brands.',
      path: '/',
      robots: hasHomeQueryParams ? 'noindex, follow' : 'index, follow',
      structuredData: buildHomeSchema(),
    });
    trackPublicPageView({ route, title: homeTitle, path: '/' });
  }, [route, activePhone, activeUpcomingPhone, activeGuide, phones, catalogLoading, compareSeoResolution]);

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedPhones = useMemo(
    () =>
      compareIds
        .map((id) => phones.find((p) => p.id === id))
        .filter((p): p is Smartphone => Boolean(p)),
    [compareIds, phones]
  );

  const handleOpenCompare = () => {
    if (comparedPhones.length >= 2) {
      navigate(buildCanonicalComparePath(comparedPhones.map((p) => p.slug)));
    } else if (comparedPhones.length === 1) {
      navigate(`/compare?models=${comparedPhones[0].slug}`);
    } else {
      navigate('/compare');
    }
  };

  const assertAuthorizedWrite = useCallback(() => {
    if (isFirebaseConfigured && firestorePhoneRepository && !firebaseAuth.isAuthorizedAdmin) {
      throw new Error('permission-denied: Administrator authentication is required.');
    }
  }, [firebaseAuth.isAuthorizedAdmin]);

  const handleSavePhone = async (
    phone: Smartphone
  ): Promise<'firestore' | 'local-directory'> => {
    assertAuthorizedWrite();
    if (firestorePhoneRepository) {
      const repo = firestorePhoneRepository;
      const saved = await repo.savePhone(phone);
      persistFirestoreActiveFlag();
      setFirestoreCatalogActive(true);
      setFirestorePhones((prev) => {
        const next = prev.some((p) => p.id === saved.id)
          ? prev.map((p) => (p.id === saved.id ? saved : p))
          : [saved, ...prev];
        repo.updateCache(next);
        return next;
      });
      return 'firestore';
    }
    await localPhoneRepository.savePhone(phone);
    const updated = await localPhoneRepository.listPhones();
    setFallbackPhones(updated);
    return 'local-directory';
  };

  const handleDeletePhone = async (id: string) => {
    assertAuthorizedWrite();
    const isInFirestore = firestorePhones.some((p) => p.id === id);
    if (firestorePhoneRepository && isInFirestore) {
      const repo = firestorePhoneRepository;
      persistFirestoreActiveFlag();
      setFirestoreCatalogActive(true);
      await repo.deletePhone(id);
      setFirestorePhones((prev) => {
        const next = prev.filter((p) => p.id !== id);
        if (next.length > 0) {
          repo.updateCache(next);
        } else {
          repo.invalidateCache();
        }
        return next;
      });
    }
    await localPhoneRepository.deletePhone(id);
    const updatedLocal = await localPhoneRepository.listPhones();
    setFallbackPhones(updatedLocal);
    setCompareIds((prev) => prev.filter((c) => c !== id));
  };

  const handleResetCatalog = async () => {
    assertAuthorizedWrite();
    const reset = await phoneRepository.resetCatalog();
    if (firestorePhoneRepository) {
      persistFirestoreActiveFlag();
      setFirestoreCatalogActive(true);
      setFirestorePhones(reset);
    } else {
      setFallbackPhones(reset);
    }
    setCompareIds((prev) => prev.filter((id) => reset.some((p) => p.id === id)));
  };

  const handleMigrateSeedPhones = async (options?: {
    overwriteExisting?: boolean;
  }): Promise<MigrationResult | null> => {
    assertAuthorizedWrite();
    if (!firestorePhoneRepository) return null;
    setIsMigrating(true);
    setMigrationProgress(null);
    try {
      const result = await firestorePhoneRepository.migrateSeedPhones({
        overwriteExisting: options?.overwriteExisting,
        onProgress: (progress) => setMigrationProgress(progress),
      });
      setLastMigrationResult(result);
      persistFirestoreActiveFlag();
      setFirestoreCatalogActive(true);
      const updated = await firestorePhoneRepository.listPhones({ forceRefresh: true });
      setFirestorePhones(updated);
      return result;
    } finally {
      setIsMigrating(false);
      setMigrationProgress(null);
    }
  };

  const handleRetryCatalog = useCallback(() => {
    setRetryNonce((prev) => prev + 1);
  }, []);

  const showCompareTray = route.page !== 'compare' && comparedPhones.length > 0;
  const isCatalogListingRoute =
    route.page === 'home' || route.page === 'catalog' || route.page === 'brand';

  const showPhoneMobileBar =
    route.page === 'phone' && Boolean(activePhone) && comparedPhones.length === 0;

  return (
    <div
      className={`min-h-screen flex flex-col bg-[var(--ds-bg)] text-[var(--ds-text)] transition-colors duration-200 ${
        showCompareTray ? 'pb-20' : showPhoneMobileBar ? 'pb-16 lg:pb-0' : ''
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[var(--ds-cta-dark)] focus:text-white focus:text-sm focus:font-medium focus:rounded-lg focus:ring-2 focus:ring-[var(--ds-accent)]"
      >
        Skip to main content
      </a>

      <Header
        currentPage={route.page}
        compareCount={comparedPhones.length}
        onNavigate={navigate}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {catalogError && !catalogErrorIsPermission && !catalogNoticeDismissed && route.page !== 'admin' && (
          <div
            role="status"
            className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs"
          >
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
                <span>{catalogError}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRetryCatalog}
                  className="inline-flex items-center gap-1 px-3 min-h-[36px] font-medium bg-white border border-amber-300 rounded-md hover:bg-amber-100/70 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogNoticeDismissed(true)}
                  className="px-2.5 min-h-[36px] font-medium text-amber-800 hover:text-amber-950 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {isCatalogListingRoute && (
          <HomePage
            phones={phones}
            compareIds={compareIds}
            initialBrand={
              route.page === 'brand'
                ? route.brandSlug
                : route.page === 'catalog'
                ? route.brand ?? 'all'
                : 'all'
            }
            initialQuery={route.query ?? ''}
            initialBudget={(route.budget as PriceRangeKey) ?? 'all'}
            initialNetwork={(route.network as NetworkFilter) ?? 'all'}
            initialPta={(route.pta as PtaFilter) ?? 'all'}
            initialRam={(route.ram as RamFilter) ?? 'all'}
            initialFeature={(route.feature as FeatureFilter) ?? 'all'}
            initialSort={(route.sort as SortOption) ?? 'popular'}
            initialPage={route.pageNumber ?? 1}
            initialTab={route.page === 'brand' || route.page === 'catalog' ? route.tab ?? 'current-market' : 'current-market'}
            isCatalogView={route.page !== 'home'}
            isLoadingCatalog={catalogLoading}
            onSelectPhone={(slug) => navigate(`/phones/${slug}`)}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'phone' && activePhone && (
          <PhoneDetailPage
            key={activePhone.id}
            phone={activePhone}
            allPhones={phones}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'phone' && !activePhone && catalogLoading && (
          <div className="max-w-3xl mx-auto px-4 py-20 text-center" role="status" aria-live="polite">
            <Loader2 className="w-7 h-7 text-[var(--ds-accent)] animate-spin mx-auto mb-3" />
            <p className="font-display text-lg font-semibold text-[var(--ds-text)]">
              Loading smartphone specifications...
            </p>
            <p className="text-sm text-[var(--ds-text-muted)] mt-1">
              Loading latest smartphone specifications and PKR pricing.
            </p>
          </div>
        )}

        {route.page === 'phone' && !activePhone && !catalogLoading && (
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <p className="text-xs font-mono font-semibold text-[var(--ds-accent-text)] uppercase tracking-wider mb-2">
              404 · Not Found
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ds-text)]">
              Smartphone Not Found
            </h1>
            <p className="text-sm text-[var(--ds-text-muted)] mt-2">
              This device specification page could not be found in the current catalog.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/phones"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/phones');
                  }
                }}
                className="inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg"
              >
                Browse All Smartphones
              </a>
              <a
                href="/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/');
                  }
                }}
                className="inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-[var(--ds-text)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg"
              >
                Back to Homepage
              </a>
            </div>
            <div className="mt-8 pt-6 border-t border-[var(--ds-border)] flex flex-wrap justify-center gap-2 text-xs">
              <a
                href="/phones-under-50000"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/phones-under-50000');
                }}
                className="px-3.5 min-h-[40px] inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-[var(--ds-text)]"
              >
                Phones Under Rs. 50,000
              </a>
              <a
                href="/best-camera-phones"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/best-camera-phones');
                }}
                className="px-3.5 min-h-[40px] inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-[var(--ds-text)]"
              >
                Best Camera Phones
              </a>
              <a
                href="/pta-vs-non-pta"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/pta-vs-non-pta');
                }}
                className="px-3.5 min-h-[40px] inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-[var(--ds-text)]"
              >
                PTA vs Non-PTA Guide
              </a>
            </div>
          </div>
        )}

        {route.page === 'upcoming-hub' && (
          <Suspense fallback={<RouteLoadingFallback />}>
            <UpcomingHubPage onNavigate={navigate} />
          </Suspense>
        )}

        {route.page === 'upcoming-phone' && activeUpcomingPhone && (
          <Suspense fallback={<RouteLoadingFallback />}>
            <UpcomingPhoneDetailPage
              key={activeUpcomingPhone.id}
              upcomingPhone={activeUpcomingPhone}
              fromBrand={route.fromBrand}
              allPhones={phones}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onNavigate={navigate}
            />
          </Suspense>
        )}

        {route.page === 'upcoming-phone' && !activeUpcomingPhone && (
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <p className="text-xs font-mono font-semibold text-[var(--ds-accent-text)] uppercase tracking-wider mb-2">
              404 · Not Found
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ds-text)]">
              Upcoming Smartphone Not Found
            </h1>
            <p className="text-sm text-[var(--ds-text-muted)] mt-2">
              This pre-launch smartphone entry could not be found in our Coming Soon directory.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/phones"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/phones');
                  }
                }}
                className="inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg"
              >
                Browse All Smartphones
              </a>
              <a
                href="/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/');
                  }
                }}
                className="inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-[var(--ds-text)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg"
              >
                Back to Homepage
              </a>
            </div>
          </div>
        )}

        {route.page === 'guide' && activeGuide && (
          <GuidePage
            guide={activeGuide}
            phones={phones}
            compareIds={compareIds}
            onSelectPhone={(slug) => navigate(`/phones/${slug}`)}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'not-found' && (
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <p className="text-xs font-mono font-semibold text-[var(--ds-accent-text)] uppercase tracking-wider mb-2">
              404 · Not Found
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ds-text)]">
              {route.reason === 'brand'
                ? 'Smartphone Brand Not Found'
                : 'Page Not Found'}
            </h1>
            <p className="text-sm text-[var(--ds-text-muted)] mt-2">
              {route.reason === 'brand'
                ? `The brand "${route.brandSlug ?? ''}" is not in DialSpecs's supported directory yet. Browse all Pakistani market smartphone brands in our catalog.`
                : `We could not find a page matching "${route.path}".`}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/phones"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/phones');
                  }
                }}
                className="inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg"
              >
                Browse All Smartphones
              </a>
              <a
                href="/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/');
                  }
                }}
                className="inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-[var(--ds-text)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg"
              >
                Back to Homepage
              </a>
            </div>
            <div className="mt-8 pt-6 border-t border-[var(--ds-border)] flex flex-wrap justify-center gap-2 text-xs">
              <a
                href="/phones-under-50000"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/phones-under-50000');
                }}
                className="px-3.5 min-h-[40px] inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-[var(--ds-text)]"
              >
                Phones Under Rs. 50,000
              </a>
              <a
                href="/best-camera-phones"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/best-camera-phones');
                }}
                className="px-3.5 min-h-[40px] inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-[var(--ds-text)]"
              >
                Best Camera Phones
              </a>
              <a
                href="/pta-vs-non-pta"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/pta-vs-non-pta');
                }}
                className="px-3.5 min-h-[40px] inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] hover:border-[var(--ds-accent)] text-[var(--ds-text)]"
              >
                PTA vs Non-PTA Guide
              </a>
            </div>
          </div>
        )}

        {route.page === 'compare' && (
          <Suspense fallback={<RouteLoadingFallback />}>
            <ComparePage
              allPhones={phones}
              selectedIds={compareIds}
              onSetCompareIds={setCompareIds}
              onNavigate={navigate}
            />
          </Suspense>
        )}

        {route.page === 'admin' && (
          <Suspense fallback={<RouteLoadingFallback />}>
            <AdminPage
              phones={phones}
              firestoreCount={firestorePhones.length}
              catalogSource={catalogSource}
              catalogLoading={catalogLoading}
              catalogError={catalogError}
              isMigrating={isMigrating}
              migrationProgress={migrationProgress}
              lastMigrationResult={lastMigrationResult}
              auth={{
                user: firebaseAuth.user,
                authLoading: firebaseAuth.authLoading,
                isAuthorizedAdmin: firebaseAuth.isAuthorizedAdmin,
                isFirebaseConfigured: firebaseAuth.isFirebaseConfigured,
                isSubmittingAuth: firebaseAuth.isSubmittingAuth,
                authError: firebaseAuth.authError,
                onLogin: firebaseAuth.loginWithEmail,
                onLogout: firebaseAuth.logout,
                onClearAuthError: firebaseAuth.clearAuthError,
              }}
              onSavePhone={handleSavePhone}
              onDeletePhone={handleDeletePhone}
              onResetCatalog={handleResetCatalog}
              onMigrateSeedPhones={handleMigrateSeedPhones}
              onRetryCatalog={handleRetryCatalog}
              onNavigate={navigate}
            />
          </Suspense>
        )}
      </main>

      <Footer onNavigate={navigate} flushTop={isCatalogListingRoute} />

      {showCompareTray && (
        <CompareTray
          phones={comparedPhones}
          onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
          onClear={() => setCompareIds([])}
          onOpenCompare={handleOpenCompare}
        />
      )}
    </div>
  );
}
