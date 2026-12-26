import { ChevronRight } from 'lucide-react';
import { getUpcomingPhoneImageMeta } from '../data/upcomingPhoneImages';
import { buildUpcomingPhonePath, getUpcomingCardSummary } from '../data/upcomingPhones';
import { BrandLandingSlug, UpcomingPhone, UpcomingStatus } from '../types/smartphone';

interface UpcomingPhoneCardProps {
  phone: UpcomingPhone;
  brandLandingSlug?: BrandLandingSlug;
  onSelectUpcomingPhone: (path: string) => void;
}

function getStatusAccentClass(status: UpcomingStatus): string {
  if (status === 'Available in Pakistan') return 'text-emerald-700';
  if (status === 'Launched Internationally') return 'text-teal-700';
  if (status === 'Officially Announced') return 'text-sky-700';
  if (status === 'Rumored' || status === 'Rumoured') return 'text-amber-700';
  return 'text-[var(--ds-secondary-violet)]';
}

export function UpcomingPhoneCard({
  phone,
  brandLandingSlug,
  onSelectUpcomingPhone,
}: UpcomingPhoneCardProps) {
  const imageMeta = getUpcomingPhoneImageMeta(phone);
  const detailPath = buildUpcomingPhonePath(phone, brandLandingSlug);
  const summary = getUpcomingCardSummary(phone);

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onSelectUpcomingPhone(detailPath);
    }
  };

  return (
    <article className="@container group bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ds-accent-soft-border)] hover:[box-shadow:var(--ds-card-hover-shadow)]">
      {/* Image Stage — Matches PhoneCard aspect-[4/3] & [background:var(--ds-card-stage)] */}
      <a
        href={detailPath}
        onClick={handleOpen}
        className="relative block aspect-[4/3] w-full [background:var(--ds-card-stage)] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ds-accent)]"
      >
        <img
          src={imageMeta.url}
          srcSet={imageMeta.srcSet}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          width={800}
          height={600}
          alt={`${phone.brand} ${phone.model} ${imageMeta.label.toLowerCase()}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-1.5 right-1.5 text-[9px] @[260px]:text-[10px] font-medium text-[var(--ds-text-secondary)] bg-white/90 backdrop-blur-xs border border-[var(--ds-border)] px-1.5 py-0.5 rounded pointer-events-none">
          {imageMeta.label}
        </span>
      </a>

      {/* Card Body — Matches PhoneCard Padding & Hierarchy */}
      <div className="p-3 @[260px]:p-4 @xs:p-5 flex-1 flex flex-col min-w-0">
        {/* Unboxed Metadata Kicker (Zero-Pill Discipline) */}
        <div className="flex items-center gap-1 @[260px]:gap-1.5 text-[11px] @[260px]:text-xs text-[var(--ds-text-muted)] mb-1.5 min-w-0 overflow-hidden whitespace-nowrap">
          <span className="font-semibold text-[var(--ds-accent-text)] shrink-0">{phone.brand}</span>
          <span aria-hidden="true" className="shrink-0">·</span>
          <span className={`font-semibold shrink-0 ${getStatusAccentClass(phone.status)}`}>
            {phone.status}
          </span>
          <span aria-hidden="true" className="shrink-0">·</span>
          <span className="truncate">{summary.launchShort}</span>
        </div>

        {/* Phone Model Name (2-line clamp with matched height for row alignment) */}
        <h3 className="font-display text-sm @[260px]:text-base @xs:text-[17px] font-semibold text-[var(--ds-text)] leading-snug mb-2.5 @[260px]:mb-3 min-h-[2.45rem] @[260px]:min-h-[2.75rem] @xs:min-h-[2.95rem]">
          <a
            href={detailPath}
            onClick={handleOpen}
            className="line-clamp-2 hover:text-[var(--ds-accent-text)] transition-colors rounded-sm"
          >
            {phone.model}
          </a>
        </h3>

        {/* Clean 2x2 Tabular Hardware Specs — Exact Parity With PhoneCard */}
        <dl className="grid grid-cols-2 gap-x-2 @[260px]:gap-x-3 gap-y-1.5 @[260px]:gap-y-2 text-[11px] @[260px]:text-xs border-t border-[var(--ds-divider)] pt-2.5 @[260px]:pt-3 mb-3 @[260px]:mb-4">
          <div className="min-w-0">
            <dt className="text-[var(--ds-text-muted)]">Display</dt>
            <dd className="font-mono tabular-nums font-medium text-[var(--ds-text)] truncate">
              {summary.display}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[var(--ds-text-muted)]">Camera</dt>
            <dd className="font-mono tabular-nums font-medium text-[var(--ds-text)] truncate">
              {summary.camera}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[var(--ds-text-muted)]">Processor</dt>
            <dd
              className="font-medium text-[var(--ds-text)] truncate"
              title={phone.detailedSpecs?.chipset.value ?? summary.chipset}
            >
              {summary.chipset}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[var(--ds-text-muted)]">Battery</dt>
            <dd className="font-mono tabular-nums font-medium text-[var(--ds-text)] truncate">
              {summary.battery}
            </dd>
          </div>
        </dl>

        {/* Estimated Price & Details Footer — Exact Parity With PhoneCard */}
        <div className="mt-auto pt-2.5 @[260px]:pt-3 border-t border-[var(--ds-border)] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="font-mono tabular-nums text-xs @[260px]:text-sm font-semibold text-[var(--ds-text)] truncate">
              {summary.priceShort}
            </div>
            <div className="text-[10px] @[260px]:text-[11px] text-[var(--ds-text-muted)] truncate">
              {phone.announcementStatus}
            </div>
          </div>

          <a
            href={detailPath}
            onClick={handleOpen}
            aria-label={`View expected specifications for ${phone.brand} ${phone.model}`}
            className="inline-flex items-center justify-center w-9 @[260px]:w-10 @xs:w-11 h-11 rounded-lg bg-[var(--ds-surface-subtle)] text-[var(--ds-text)] hover:bg-[var(--ds-accent)] hover:text-white transition-colors shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
