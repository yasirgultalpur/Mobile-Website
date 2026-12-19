import { ArrowLeft, Info } from 'lucide-react';
import { BrandLandingSlug, UpcomingPhone } from '../types/smartphone';
import { UpcomingPhoneCard } from './UpcomingPhoneCard';

interface BrandComingSoonSectionProps {
  brandSlug: BrandLandingSlug;
  brandName: string;
  upcomingPhones: UpcomingPhone[];
  currentMarketCount: number;
  onSelectUpcomingPhone: (path: string) => void;
  onSwitchToCurrentMarket: () => void;
}

export function BrandComingSoonSection({
  brandSlug,
  brandName,
  upcomingPhones,
  currentMarketCount,
  onSelectUpcomingPhone,
  onSwitchToCurrentMarket,
}: BrandComingSoonSectionProps) {
  return (
    <div
      id="catalog-tabpanel-coming-soon"
      role="tabpanel"
      aria-labelledby={`brand-market-tab-coming-soon-${brandSlug}`}
      className="space-y-5"
    >
      {/* Compact Accuracy & Certainty Note */}
      <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ds-text-muted)]">
        <div className="flex items-start sm:items-center gap-2">
          <Info className="w-4 h-4 text-[var(--ds-accent-text)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            Upcoming {brandName} models use <strong className="text-amber-700 font-medium">Rumored</strong>,{' '}
            <strong className="text-[var(--ds-secondary-violet)] font-medium">Expected</strong> &amp;{' '}
            <strong className="text-[var(--ds-accent-text)] font-medium">Estimated</strong> pre-launch specs. Select any model for its full expected spec sheet.
          </span>
        </div>
      </div>

      {upcomingPhones.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {upcomingPhones.map((item) => (
            <UpcomingPhoneCard
              key={item.id}
              phone={item}
              brandLandingSlug={brandSlug}
              onSelectUpcomingPhone={onSelectUpcomingPhone}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <h3 className="font-display text-lg font-semibold text-[var(--ds-text)]">
            No upcoming {brandName} models listed right now
          </h3>
          <p className="text-sm text-[var(--ds-text-muted)] mt-2 leading-relaxed">
            DialSpecs only adds upcoming models when credible product-cycle reporting or an official announcement is available. Browse all {currentMarketCount} currently available {brandName} devices in the Current Market catalog.
          </p>
          <a
            href={`/brand/${brandSlug}`}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onSwitchToCurrentMarket();
              }
            }}
            className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] text-white text-sm font-medium rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Browse Current Market ({currentMarketCount})</span>
          </a>
        </div>
      )}
    </div>
  );
}
