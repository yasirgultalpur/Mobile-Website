import { Clock, Smartphone as SmartphoneIcon } from 'lucide-react';
import { BrandLandingSlug, BrandMarketTab } from '../types/smartphone';

interface BrandMarketTabsProps {
  brandSlug: BrandLandingSlug;
  brandName: string;
  activeTab: BrandMarketTab;
  currentMarketCount: number;
  comingSoonCount: number;
  onTabChange: (nextTab: BrandMarketTab) => void;
}

export function BrandMarketTabs({
  brandSlug,
  brandName,
  activeTab,
  currentMarketCount,
  comingSoonCount,
  onTabChange,
}: BrandMarketTabsProps) {
  const currentHref = `/brand/${brandSlug}`;
  const comingSoonHref = `/brand/${brandSlug}?tab=coming-soon`;

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetTab: BrandMarketTab
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      if (targetTab !== activeTab) {
        onTabChange(targetTab);
      }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--ds-border)]">
      <div
        role="tablist"
        aria-label={`${brandName} market status tabs`}
        className="inline-flex w-full sm:w-auto p-1 rounded-xl bg-[var(--ds-surface)] border border-[var(--ds-border)] shadow-2xs gap-1"
      >
        <a
          id={`brand-market-tab-current-${brandSlug}`}
          role="tab"
          aria-selected={activeTab === 'current-market'}
          aria-controls="catalog-tabpanel-current-market"
          href={currentHref}
          onClick={(e) => handleClick(e, 'current-market')}
          className={`flex-1 sm:flex-initial min-h-[44px] px-4 sm:px-5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
            activeTab === 'current-market'
              ? 'bg-[var(--ds-accent)] text-white shadow-xs'
              : 'text-[var(--ds-text-secondary)] hover:bg-[var(--ds-surface-subtle)] hover:text-[var(--ds-text)]'
          }`}
        >
          <SmartphoneIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Current Market</span>
          <span
            className={`font-mono tabular-nums text-xs ${
              activeTab === 'current-market'
                ? 'text-blue-100'
                : 'text-[var(--ds-text-muted)]'
            }`}
          >
            ({currentMarketCount})
          </span>
        </a>

        <a
          id={`brand-market-tab-coming-soon-${brandSlug}`}
          role="tab"
          aria-selected={activeTab === 'coming-soon'}
          aria-controls="catalog-tabpanel-coming-soon"
          href={comingSoonHref}
          onClick={(e) => handleClick(e, 'coming-soon')}
          className={`flex-1 sm:flex-initial min-h-[44px] px-4 sm:px-5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
            activeTab === 'coming-soon'
              ? 'bg-[var(--ds-accent)] text-white shadow-xs'
              : 'text-[var(--ds-text-secondary)] hover:bg-[var(--ds-surface-subtle)] hover:text-[var(--ds-text)]'
          }`}
        >
          <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Coming Soon</span>
          <span
            className={`font-mono tabular-nums text-xs ${
              activeTab === 'coming-soon'
                ? 'text-blue-100'
                : 'text-[var(--ds-text-muted)]'
            }`}
          >
            ({comingSoonCount})
          </span>
        </a>
      </div>

      <p className="text-xs text-[var(--ds-text-muted)]">
        {activeTab === 'current-market'
          ? `Showing ${brandName} models currently available in Pakistan with specs & listed price in PKR.`
          : `Tracking upcoming, expected & rumored ${brandName} models not yet released in Pakistan.`}
      </p>
    </div>
  );
}
