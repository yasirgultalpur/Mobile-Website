import { ExternalLink } from 'lucide-react';
import { PhoneEditorialDossier } from '../data/oneplusPilotDossiers';

interface PhoneEditorialDossierSectionProps {
  dossier: PhoneEditorialDossier;
  displayName: string;
}

export function PhoneEditorialDossierSection({
  dossier,
  displayName,
}: PhoneEditorialDossierSectionProps) {
  return (
    <div className="mt-10 space-y-8">
      <section aria-labelledby="dossier-overview-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2
            id="dossier-overview-heading"
            className="font-display text-2xl font-bold text-[var(--ds-text)]"
          >
            {displayName} Overview
          </h2>
          <span className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums">
            Updated {dossier.lastUpdated}
          </span>
        </div>
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-4">
          <p className="text-sm sm:text-base text-[var(--ds-text-secondary)] leading-relaxed">
            {dossier.overview}
          </p>
          <div className="pt-4 border-t border-[var(--ds-divider)]">
            <h3 className="font-display text-sm font-semibold text-[var(--ds-text)] mb-1.5">
              Pakistan Price &amp; Channel Basis
            </h3>
            <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
              {dossier.priceBasis}
            </p>
          </div>
          <div className="pt-4 border-t border-[var(--ds-divider)] grid grid-cols-1 md:grid-cols-2 gap-4">
            {dossier.specsHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] p-4"
              >
                <h3 className="font-display text-sm font-semibold text-[var(--ds-text)]">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[var(--ds-text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="dossier-comparison-heading">
        <div className="mb-3">
          <h2
            id="dossier-comparison-heading"
            className="font-display text-2xl font-bold text-[var(--ds-text)]"
          >
            {dossier.predecessorComparison.heading}
          </h2>
          <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
            {dossier.predecessorComparison.relationNote}
          </p>
        </div>
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[var(--ds-surface-subtle)] border-b border-[var(--ds-border)]">
              <tr>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]"
                >
                  Specification
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]"
                >
                  {dossier.predecessorComparison.comparisonName}
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]"
                >
                  {displayName}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ds-divider)] text-sm">
              {dossier.predecessorComparison.rows.map((row) => (
                <tr key={row.spec}>
                  <th
                    scope="row"
                    className="px-4 py-3 font-medium text-[var(--ds-text)] whitespace-nowrap"
                  >
                    {row.spec}
                  </th>
                  <td className="px-4 py-3 text-[var(--ds-text-muted)]">{row.baseline}</td>
                  <td className="px-4 py-3 font-medium text-[var(--ds-text)]">{row.current}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="dossier-pros-cons-heading">
        <h2
          id="dossier-pros-cons-heading"
          className="font-display text-2xl font-bold text-[var(--ds-text)] mb-4"
        >
          Strengths &amp; Limitations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-5">
            <h3 className="font-display text-sm font-semibold text-emerald-900 mb-2">
              Strengths
            </h3>
            <ul className="space-y-1.5 text-sm text-emerald-950/90 list-disc pl-5 leading-relaxed">
              {dossier.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-5">
            <h3 className="font-display text-sm font-semibold text-amber-900 mb-2">
              Limitations
            </h3>
            <ul className="space-y-1.5 text-sm text-amber-950/90 list-disc pl-5 leading-relaxed">
              {dossier.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-2.5 text-xs text-[var(--ds-text-muted)]">
          Strengths and limitations are derived directly from published hardware specifications, not independent lab or hands-on testing.
        </p>
      </section>

      <section aria-labelledby="dossier-sources-heading">
        <h2
          id="dossier-sources-heading"
          className="font-display text-lg font-semibold text-[var(--ds-text)] mb-2"
        >
          Specification Sources
        </h2>
        <ul className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl divide-y divide-[var(--ds-divider)]">
          {dossier.sources.map((src) => (
            <li key={src.url} className="px-4 py-3 text-sm">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ds-accent-text)] hover:underline font-medium"
              >
                <span>{src.label}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
