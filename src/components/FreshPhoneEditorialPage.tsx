import { ExternalLink } from 'lucide-react';
import { FreshEvidenceLabel, FreshReconstructedPhonePage } from '../data/oneplusFreshPages';

interface FreshPhoneEditorialPageProps {
  page: FreshReconstructedPhonePage;
  displayName: string;
}

function getEvidenceBadgeClass(label: FreshEvidenceLabel): string {
  if (label === 'Official') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  if (label === 'Regional Official') return 'bg-sky-50 text-sky-800 border-sky-200';
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

export function FreshPhoneEditorialPage({
  page,
  displayName,
}: FreshPhoneEditorialPageProps) {
  return (
    <div className="mt-10 space-y-8">
      {/* Fresh Introduction + 6-Metric Hardware Snapshot (S27 Ultra depth/layout) */}
      <section aria-labelledby="fresh-overview-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2
            id="fresh-overview-heading"
            className="font-display text-2xl font-bold text-[var(--ds-text)]"
          >
            {displayName} Overview
          </h2>
          <span className="text-xs font-mono tabular-nums text-[var(--ds-text-muted)]">
            Updated {page.lastUpdated}
          </span>
        </div>
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-5">
          <p className="text-xs font-medium text-[var(--ds-accent-text)]">
            {page.releaseBadge}
          </p>
          <p className="text-sm sm:text-base text-[var(--ds-text-secondary)] leading-relaxed">
            {page.introParagraph}
          </p>
          <dl className="pt-5 border-t border-[var(--ds-divider)] grid grid-cols-2 sm:grid-cols-3 gap-4">
            {page.keyMetrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="text-xs text-[var(--ds-text-muted)]">{metric.label}</dt>
                <dd className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] truncate">
                  {metric.value}
                </dd>
                <dd className="text-[11px] text-[var(--ds-text-subtle)]">{metric.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Model-Specific Specifications (S27 Ultra card layout adapted for released devices) */}
      <section
        aria-labelledby="fresh-spec-facts-heading"
        className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden"
      >
        <div className="px-5 py-4 sm:px-6 bg-[var(--ds-surface-subtle)] border-b border-[var(--ds-border)] flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="fresh-spec-facts-heading"
            className="font-display text-xl font-bold text-[var(--ds-text)]"
          >
            Model-Specific Specifications
          </h2>
          <span className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums">
            {page.specFacts.length} tracked points
          </span>
        </div>
        <div className="divide-y divide-[var(--ds-divider)]">
          {page.specFacts.map((item) => (
            <div key={item.category} className="p-5 sm:px-6 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--ds-text)]">
                  {item.category}: <span className="font-medium">{item.value}</span>
                </h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold shrink-0 ${getEvidenceBadgeClass(
                    item.evidence
                  )}`}
                >
                  {item.evidence}
                </span>
              </div>
              <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Model-Specific Editorial Sections */}
      <section aria-labelledby="fresh-breakdown-heading" className="space-y-4">
        <h2
          id="fresh-breakdown-heading"
          className="font-display text-2xl font-bold text-[var(--ds-text)]"
        >
          In-Depth Hardware &amp; Market Breakdown
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {page.sections.map((section) => (
            <div
              key={section.id}
              id={`fresh-${section.id}`}
              className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 space-y-2.5"
            >
              <h3 className="font-display text-base font-semibold text-[var(--ds-text)]">
                {section.heading}
              </h3>
              {section.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 48)}
                  className="text-sm text-[var(--ds-text-secondary)] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Predecessor / Sibling Comparison Table */}
      <section
        aria-labelledby="fresh-comparison-heading"
        className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden"
      >
        <div className="px-5 py-4 sm:px-6 bg-[var(--ds-surface-subtle)] border-b border-[var(--ds-border)]">
          <h2
            id="fresh-comparison-heading"
            className="font-display text-xl font-bold text-[var(--ds-text)]"
          >
            {page.comparison.heading}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--ds-text-muted)]">
            {page.comparison.relationNote}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--ds-border)] bg-[var(--ds-surface-subtle)]">
                <th scope="col" className="px-5 py-3 font-semibold text-[var(--ds-text-muted)]">
                  Specification
                </th>
                <th scope="col" className="px-5 py-3 font-semibold text-[var(--ds-text-muted)]">
                  {page.comparison.baselineName}
                </th>
                <th scope="col" className="px-5 py-3 font-semibold text-[var(--ds-text)]">
                  {displayName}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ds-divider)]">
              {page.comparison.rows.map((row) => (
                <tr key={row.spec}>
                  <th
                    scope="row"
                    className="px-5 py-3 font-medium text-[var(--ds-text-muted)] whitespace-nowrap"
                  >
                    {row.spec}
                  </th>
                  <td className="px-5 py-3 text-[var(--ds-text-secondary)]">{row.baseline}</td>
                  <td className="px-5 py-3 font-medium text-[var(--ds-text)]">{row.current}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Advantages & Limitations */}
      <section aria-labelledby="fresh-pros-cons-heading">
        <h2
          id="fresh-pros-cons-heading"
          className="font-display text-2xl font-bold text-[var(--ds-text)] mb-4"
        >
          Advantages &amp; Limitations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-5">
            <h3 className="font-display text-sm font-semibold text-emerald-900 mb-2">
              Advantages
            </h3>
            <ul className="space-y-1.5 text-sm text-emerald-950/90 list-disc pl-5 leading-relaxed">
              {page.advantages.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-5">
            <h3 className="font-display text-sm font-semibold text-amber-900 mb-2">
              Limitations
            </h3>
            <ul className="space-y-1.5 text-sm text-amber-950/90 list-disc pl-5 leading-relaxed">
              {page.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-2.5 text-xs text-[var(--ds-text-muted)]">
          Advantages and limitations derive solely from published hardware specifications and official product documentation, not hands-on or lab testing.
        </p>
      </section>

      {/* Model-Specific FAQs (1:1 parity with FAQPage JSON-LD) */}
      <section aria-labelledby="fresh-faq-heading">
        <h2
          id="fresh-faq-heading"
          className="font-display text-2xl font-bold text-[var(--ds-text)] mb-4"
        >
          Frequently Asked Questions
        </h2>
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl divide-y divide-[var(--ds-border)]">
          {page.faqs.map((faq) => (
            <div key={faq.question} className="p-5">
              <h3 className="font-display text-sm sm:text-base font-semibold text-[var(--ds-text)]">
                {faq.question}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Change Log & Official Manufacturer Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section
          aria-labelledby="fresh-changelog-heading"
          className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-2"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="fresh-changelog-heading"
              className="font-display text-base font-semibold text-[var(--ds-text)]"
            >
              Change Log
            </h2>
            <span className="text-xs font-mono tabular-nums text-[var(--ds-text-muted)]">
              Last updated: {page.lastUpdated}
            </span>
          </div>
          <ul className="space-y-1.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">
            {page.changeLog.map((entry) => (
              <li key={`${entry.date}-${entry.note}`}>
                <strong className="font-mono text-[var(--ds-text)] font-medium">
                  {entry.date}:
                </strong>{' '}
                {entry.note}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="fresh-sources-heading"
          className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-2"
        >
          <h2
            id="fresh-sources-heading"
            className="font-display text-base font-semibold text-[var(--ds-text)]"
          >
            Official Manufacturer Sources
          </h2>
          <ul className="space-y-2 text-sm">
            {page.sources.map((src) => (
              <li key={src.url}>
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
    </div>
  );
}
