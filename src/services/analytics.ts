import { logEvent } from 'firebase/analytics';
import { AppRoute } from '../hooks/useRouter';
import { getPublicAnalytics, setAdminAnalyticsPaused } from './firebase';

let lastTrackedViewKey: string | null = null;
let latestRequestToken = 0;

function isAdminPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/admin' || normalized.startsWith('/admin/');
}

function buildViewKey(route: AppRoute, normalizedPath: string, isNotFoundPhone: boolean): string {
  if (route.page === 'not-found') {
    return `not-found:${normalizedPath}`;
  }
  if (route.page === 'phone') {
    return isNotFoundPhone ? `not-found-phone:${normalizedPath}` : `phone:${normalizedPath}`;
  }
  return `${route.page}:${normalizedPath}`;
}

export function trackPublicPageView(params: {
  route: AppRoute;
  title: string;
  path: string;
  isNotFoundPhone?: boolean;
}): void {
  if (typeof window === 'undefined') return;

  const currentPathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (params.route.page === 'admin' || isAdminPath(currentPathname) || isAdminPath(params.path)) {
    setAdminAnalyticsPaused(true);
    lastTrackedViewKey = null;
    latestRequestToken += 1;
    return;
  }

  setAdminAnalyticsPaused(false);

  const normalizedPath = params.path.startsWith('/') ? params.path : `/${params.path}`;
  const viewKey = buildViewKey(params.route, normalizedPath, Boolean(params.isNotFoundPhone));
  if (lastTrackedViewKey === viewKey) {
    return;
  }

  const requestToken = ++latestRequestToken;
  const pageTitle = params.title;
  const pagePath = `${normalizedPath}${window.location.search}`;
  const pageLocation = `${window.location.origin}${pagePath}`;

  void getPublicAnalytics().then((analytics) => {
    if (!analytics || requestToken !== latestRequestToken) return;
    const livePathname = window.location.pathname.replace(/\/+$/, '') || '/';
    if (isAdminPath(livePathname)) return;

    lastTrackedViewKey = viewKey;
    logEvent(analytics, 'page_view', {
      page_title: pageTitle,
      page_location: pageLocation,
      page_path: pagePath,
    });
  });
}
