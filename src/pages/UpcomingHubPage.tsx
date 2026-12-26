import { Info, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { UpcomingPhoneCard } from '../components/UpcomingPhoneCard';
import { getBrandMeta } from '../data/brands';
import { UPCOMING_PHONES } from '../data/upcomingPhones';
import { UpcomingPhone } from '../types/smartphone';
import { isUpcomingPhoneIndexable } from '../utils/seo';

interface UpcomingHubPageProps {
  onNavigate: (path: string, options?: { hash?: string; scrollTop?: boolean; replace?: boolean }) => void;
}

type StatusFilter =
  | 'all'
  | 'Launched Internationally'
  | 'Officially Announced'
  | 'Rumoured'
  | 'Expected'
  | 'Available in Pakistan';

type SortMode = 'latest' | 'announced' | 'brand';

function matchesStatusFilter(phone: UpcomingPhone, filter: StatusFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'Rumoured') {
    return phone.status === 'Rumoured' || phone.status === 'Rumored';
  }
  return phone.status === filter;
}

function getAnnouncementSortKey(phone: UpcomingPhone): string {
  return phone.launchDate ?? phone.addedAt ?? '';
}

export function UpcomingHubPage({ onNavigate }: UpcomingHubPageProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<SortMode>('latest');

  const indexableUpcomingPhones = useMemo(
    () =>
      UPCOMING_PHONES.filter(isUpcomingPhoneIndexable).sort(
        (a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
      ),
    []
  );

  const latestAdditions = useMemo(
    () =>
      indexableUpcomingPhones
        .filter((phone) => Boolean(phone.addedAt))
        .sort((a, b) => {
          const d = (b.addedAt ?? '').localeCompare(a.addedAt ?? '');
          if (d !== 0) return d;
          return (b.launchDate ?? '').localeCompare(a.launchDate ?? '');
        })
        .slice(0, 4),
    [indexableUpcomingPhones]
  );

  const recentlyAnnounced = useMemo(
    () =>
      indexableUpcomingPhones
        .filter(
          (phone) =>
            phone.status === 'Launched Internationally' ||
            phone.status === 'Officially Announced'
        )
        .sort((a, b) => {
          const d = getAnnouncementSortKey(b).localeCompare(getAnnouncementSortKey(a));
          if (d !== 0) return d;
          return a.brand.localeCompare(b.brand);
        })
        .slice(0, 4),
    [indexableUpcomingPhones]
  );

  const statusOptions = useMemo(() => {
    const candidates: { value: StatusFilter; label: string }[] = [
      { value: 'all', label: 'All Statuses' },
      { value: 'Launched Internationally', label: 'Launched Internationally' },
      { value: 'Officially Announced', label: 'Officially Announced' },
      { value: 'Rumoured', label: 'Rumoured' },
      { value: 'Expected', label: 'Expected' },
      { value: 'Available in Pakistan', label: 'Available in Pakistan' },
    ];
    return candidates
      .map((item) => ({
        ...item,
        count: indexableUpcomingPhones.filter((p) => matchesStatusFilter(p, item.value)).length,
      }))
      .filter((item) => item.value === 'all' || item.count > 0);
  }, [indexableUpcomingPhones]);

  const brandOptions = useMemo(() => {
    const counts = new Map<string, { slug: string; name: string; count: number }>();
    for (const phone of indexableUpcomingPhones) {
      const existing = counts.get(phone.brandSlug);
      if (existing) {
        existing.count += 1;
      } else {
        const meta = getBrandMeta(phone.brandSlug);
        counts.set(phone.brandSlug, {
          slug: phone.brandSlug,
          name: meta?.name ?? phone.brand,
          count: 1,
        });
      }
    }
    return Array.from(counts.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [indexableUpcomingPhones]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visiblePhones = useMemo(() => {
    const filtered = indexableUpcomingPhones.filter((phone) => {
      if (selectedBrand !== 'all' && phone.brandSlug !== selectedBrand) return false;
      if (!matchesStatusFilter(phone, selectedStatus)) return false;
      if (normalizedQuery) {
        const haystack = `${phone.brand} ${phone.model} ${phone.launchCountry ?? ''}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });

    if (sortMode === 'announced') {
      return [...filtered].sort((a, b) => {
        const d = getAnnouncementSortKey(b).localeCompare(getAnnouncementSortKey(a));
        if (d !== 0) return d;
        return a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model);
      });
    }
    if (sortMode === 'latest') {
      return [...filtered].sort((a, b) => {
        const d = (b.addedAt ?? '').localeCompare(a.addedAt ?? '');
        if (d !== 0) return d;
        const ld = (b.launchDate ?? '').localeCompare(a.launchDate ?? '');
        if (ld !== 0) return ld;
        return a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model);
      });
    }
    return filtered;
  }, [indexableUpcomingPhones, selectedBrand, selectedStatus, normalizedQuery, sortMode]);

  const isUnfiltered =
    selectedBrand === 'all' && selectedStatus === 'all' && !normalizedQuery;

  const handleResetFilters = () => {
    setSelectedBrand('all');
    setSelectedStatus('all');
    setSearchQuery('');
    setSortMode('latest');
  };

  return (
    <div>
      <section className="[background:var(--ds-hero-bg)] border-b border-[var(--ds-hero-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[var(--ds-hero-muted)] flex flex-wrap items-center gap-x-2 gap-y-1 mb-2"
          >
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onNavigate('/');
                }
              }}
              className="hover:text-[var(--ds-hero-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--ds-hero-text)] font-medium">Upcoming Phones</span>
          </nav>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ds-hero-text)]">
            Upcoming Smartphones in Pakistan (2026–2027)
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ds-hero-muted)] max-w-3xl leading-relaxed">
            Browse {indexableUpcomingPhones.length} internationally launched, officially announced, and rumoured smartphones awaiting official Pakistan availability. Verified international launch prices are shown separately from local PKR pricing.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl px-4 py-3 flex items-start sm:items-center gap-2.5 text-xs text-[var(--ds-text-muted)]">
          <Info className="w-4 h-4 text-[var(--ds-accent-text)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            Each phone clearly states its market status:{' '}
            <strong className="text-teal-700 font-medium">Launched Internationally</strong>,{' '}
            <strong className="text-sky-700 font-medium">Officially Announced</strong>,{' '}
            <strong className="text-amber-700 font-medium">Rumoured</strong>, or{' '}
            <strong className="text-[var(--ds-secondary-violet)] font-medium">Expected</strong>. International prices do not include Pakistan import duties or PTA taxes.
          </span>
        </div>

        {/* Highlight Sections on default view */}
        {isUnfiltered && latestAdditions.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[var(--ds-text)]">
                Latest Additions
              </h2>
              <span className="text-xs text-[var(--ds-text-muted)]">
                Newly tracked models &amp; December 2026 launches
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {latestAdditions.map((phone) => (
                <UpcomingPhoneCard
                  key={`latest-${phone.id}`}
                  phone={phone}
                  onSelectUpcomingPhone={(path) => onNavigate(path)}
                />
              ))}
            </div>
          </div>
        )}

        {isUnfiltered && recentlyAnnounced.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[var(--ds-text)]">
                Recently Announced &amp; Launched Internationally
              </h2>
              <span className="text-xs text-[var(--ds-text-muted)]">
                Pakistan Launch: Awaited
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {recentlyAnnounced.map((phone) => (
                <UpcomingPhoneCard
                  key={`announced-${phone.id}`}
                  phone={phone}
                  onSelectUpcomingPhone={(path) => onNavigate(path)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Search, Status Filter & Brand Filter Controls */}
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[var(--ds-text-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model or brand (e.g. Redmi Note 18, Fold8)..."
                aria-label="Search upcoming smartphones by model name"
                className="w-full min-h-[42px] pl-9 pr-9 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-bg)] text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-subtle)] focus:outline-none focus:border-[var(--ds-accent)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ds-text-subtle)] hover:text-[var(--ds-text)] p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="upcoming-sort" className="text-xs text-[var(--ds-text-muted)] font-medium">
                Sort:
              </label>
              <select
                id="upcoming-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="min-h-[40px] px-3 rounded-lg border border-[var(--ds-border-strong)] bg-[var(--ds-bg)] text-xs font-medium text-[var(--ds-text)] focus:outline-none focus:border-[var(--ds-accent)] cursor-pointer"
              >
                <option value="latest">Latest Added</option>
                <option value="announced">Newest Launch Date</option>
                <option value="brand">Brand (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter upcoming phones by status">
            {statusOptions.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setSelectedStatus(item.value)}
                aria-pressed={selectedStatus === item.value}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  selectedStatus === item.value
                    ? 'bg-[var(--ds-text)] border-[var(--ds-text)] text-white'
                    : 'bg-[var(--ds-surface-subtle)] border-[var(--ds-border)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-border-strong)]'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>

          {/* Brand Filters */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--ds-divider)]" role="group" aria-label="Filter upcoming phones by brand">
            <button
              type="button"
              onClick={() => setSelectedBrand('all')}
              aria-pressed={selectedBrand === 'all'}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                selectedBrand === 'all'
                  ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white'
                  : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)]'
              }`}
            >
              All Brands ({indexableUpcomingPhones.length})
            </button>
            {brandOptions.map((brand) => (
              <button
                key={brand.slug}
                type="button"
                onClick={() => setSelectedBrand(brand.slug)}
                aria-pressed={selectedBrand === brand.slug}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  selectedBrand === brand.slug
                    ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white'
                    : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)]'
                }`}
              >
                {brand.name} ({brand.count})
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[var(--ds-text)]">
            {isUnfiltered ? 'All Upcoming & Awaited Smartphones' : `Matching Models (${visiblePhones.length})`}
          </h2>
          {!isUnfiltered && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-[var(--ds-accent-text)] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {visiblePhones.length === 0 ? (
          <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-8 text-center">
            <p className="text-sm font-medium text-[var(--ds-text)]">
              No upcoming smartphones matched your current filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-3 inline-flex items-center min-h-[40px] px-4 rounded-lg bg-[var(--ds-accent)] text-white text-xs font-medium cursor-pointer"
            >
              Show All Upcoming Phones
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {visiblePhones.map((phone) => (
              <UpcomingPhoneCard
                key={phone.id}
                phone={phone}
                onSelectUpcomingPhone={(path) => onNavigate(path)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
