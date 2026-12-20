import { Info, ShieldCheck } from 'lucide-react';
import {
  PTA_FBR_DISCLAIMER,
  PTA_LAUNCH_DISCLAIMER,
  PtaTaxEstimate,
} from '../data/ptaTaxEstimates';
import { formatPkr } from '../utils/formatters';

interface PtaTaxCardProps {
  estimate: PtaTaxEstimate;
}

export function PtaTaxCard({ estimate }: PtaTaxCardProps) {
  const isFbr = estimate.basis === 'fbr-used';

  const containerClass = isFbr
    ? 'border-emerald-200 bg-emerald-50/60'
    : 'border-amber-200 bg-amber-50/60';

  const badgeClass = isFbr
    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
    : 'bg-amber-100 text-amber-800 border-amber-200';

  const tileClass = isFbr
    ? 'border-emerald-200/80 bg-white'
    : 'border-amber-200/80 bg-white';

  const headingText = isFbr
    ? 'FBR Valuation Based Estimate'
    : 'Estimated Tax – Launch Price Based';

  const disclaimer = isFbr ? PTA_FBR_DISCLAIMER : PTA_LAUNCH_DISCLAIMER;

  return (
    <div
      className={`mt-4 pt-3.5 rounded-xl border p-3.5 sm:p-4 ${containerClass}`}
      data-pta-basis={estimate.basis}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {isFbr ? (
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          ) : (
            <Info className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <h3 className="text-xs sm:text-sm font-semibold text-[var(--ds-text)]">
            PTA Tax Estimate (Pakistan)
          </h3>
        </div>
        <span
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${badgeClass}`}
        >
          {headingText}
        </span>
      </div>

      {!isFbr && estimate.launchBasisNote && (
        <p className="mt-1.5 text-[11px] text-amber-900/90">
          Calculation basis: <span className="font-medium">{estimate.launchBasisNote}</span>{' '}
          (indicative only — not an FBR used-phone valuation).
        </p>
      )}

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className={`rounded-lg border px-3 py-2.5 ${tileClass}`}>
          <span className="block text-[11px] font-medium text-[var(--ds-text-muted)]">
            Passport
          </span>
          <span className="mt-0.5 block font-mono tabular-nums text-sm sm:text-base font-semibold text-[var(--ds-text)]">
            {formatPkr(estimate.passportPkr)}
          </span>
        </div>
        <div className={`rounded-lg border px-3 py-2.5 ${tileClass}`}>
          <span className="block text-[11px] font-medium text-[var(--ds-text-muted)]">
            CNIC (Filer)
          </span>
          <span className="mt-0.5 block font-mono tabular-nums text-sm sm:text-base font-semibold text-[var(--ds-text)]">
            {formatPkr(estimate.cnicFilerPkr)}
          </span>
        </div>
        <div className={`rounded-lg border px-3 py-2.5 ${tileClass}`}>
          <span className="block text-[11px] font-medium text-[var(--ds-text-muted)]">
            CNIC (Non-Filer)
          </span>
          <span className="mt-0.5 block font-mono tabular-nums text-sm sm:text-base font-semibold text-[var(--ds-text)]">
            {formatPkr(estimate.cnicNonFilerPkr)}
          </span>
        </div>
      </div>

      <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--ds-text-secondary)]">
        {disclaimer}
      </p>
    </div>
  );
}
