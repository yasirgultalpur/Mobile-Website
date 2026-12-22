import { Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { UpcomingPhoneCard } from '../components/UpcomingPhoneCard';
import { getBrandMeta } from '../data/brands';
import { UPCOMING_PHONES } from '../data/upcomingPhones';
import { isUpcomingPhoneIndexable } from '../utils/seo';

interface UpcomingHubPageProps {
  onNavigate: (path: string, options?: { hash?: string; scrollTop?: boolean; replace?: boolean }) => void;
}

export function UpcomingHubPage({ onNavigate }: UpcomingHubPageProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  const indexableUpcomingPhones = useMemo(
    () =>
      UPCOMING_PHONES.filter(isUpcomingPhoneIndexable).sort(
        (a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
      ),
    []
  );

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

  const visiblePhones = useMemo(() => {
    if (selectedBrand === 'all') return indexableUpcomingPhones;
    return indexableUpcomingPhones.filter((phone) => phone.brandSlug === selectedBrand);
  }, [indexableUpcomingPhones, selectedBrand]);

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
            Browse {indexableUpcomingPhones.length} pre-launch smartphone previews with expected release windows, preliminary specifications, and tentative PKR price ranges. Unconfirmed details remain clearly labeled until official launch.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl px-4 py-3 flex items-start sm:items-center gap-2.5 text-xs text-[var(--ds-text-muted)]">
          <Info className="w-4 h-4 text-[var(--ds-accent-text)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            Every device listed here uses <strong className="text-amber-700 font-medium">Rumored</strong>,{' '}
            <strong className="text-[var(--ds-secondary-violet)] font-medium">Expected</strong>, or{' '}
            <strong className="text-[var(--ds-accent-text)] font-medium">Estimated</strong> pre-launch specifications and indicative PKR price ranges. These are not confirmed retail listings or official prices.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter upcoming phones by brand">
          <button
            type="button"
            onClick={() => setSelectedBrand('all')}
            aria-pressed={selectedBrand === 'all'}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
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
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                selectedBrand === brand.slug
                  ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white'
                  : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] hover:border-[var(--ds-accent)]'
              }`}
            >
              {brand.name} ({brand.count})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {visiblePhones.map((phone) => (
            <UpcomingPhoneCard
              key={phone.id}
              phone={phone}
              onSelectUpcomingPhone={(path) => onNavigate(path)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
