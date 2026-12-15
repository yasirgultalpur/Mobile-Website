import { ArrowLeft, ArrowLeftRight, Check, ChevronRight, Info } from 'lucide-react';
import { useMemo } from 'react';
import { PhoneHardwareVisual } from '../components/PhoneHardwareVisual';
import {
  GuidePhoneMatch,
  SEO_GUIDE_BY_SLUG,
  SeoGuideConfig,
} from '../data/seoGuides';
import { listMarketPriceRanges } from '../services/marketPriceRepository';
import { MarketPriceRangeEntry } from '../types/marketPrice';
import { Smartphone } from '../types/smartphone';
import { getPhoneDisplayName, isPtaEligibleBrand } from '../utils/ptaPolicy';

interface GuidePageProps {
  guide: SeoGuideConfig;
  phones: Smartphone[];
  compareIds: string[];
  onSelectPhone: (slug: string) => void;
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string, options?: { hash?: string }) => void;
}

const PTA_CATEGORY_DEFINITIONS = [
  {
    name: 'Official PTA / Tax Paid',
    simUse: 'All Pakistani SIMs & eSIMs work permanently',
    summary:
      'Factory PTA-approved in Pakistan or officially duty-paid against FBR/DIRBS with original IMEI verification.',
  },
  {
    name: 'PTA Approved',
    simUse: 'Pakistani SIMs active',
    summary:
      'Listed as PTA Approved in market listings where official FBR duty receipt status is not explicitly specified.',
  },
  {
    name: 'Server Approved / CPID',
    simUse: 'Pakistani SIMs active',
    summary:
      'Android server-level IMEI approval (common on select Samsung and Google Pixel imports); priced below Official Tax-Paid units.',
  },
  {
    name: 'Non-PTA',
    simUse: 'Wi-Fi only after 60-day SIM grace period',
    summary:
      'Imported device without Pakistani PTA tax payment; ideal for camera, gaming, or secondary Wi-Fi usage until duty is paid.',
  },
  {
    name: 'Factory Unlocked Non-PTA',
    simUse: 'Carrier unlocked globally; Non-PTA in Pakistan',
    summary:
      'Not locked to any foreign mobile carrier; works overseas and remains eligible for official PTA tax registration.',
  },
  {
    name: 'JV / Factory Locked / SIM Locked',
    simUse: 'Locked to an overseas carrier (no direct local SIM)',
    summary:
      'Carrier-restricted import priced below Factory Unlocked Non-PTA; do not confuse with unlocked Non-PTA or PTA Approved.',
  },
  {
    name: 'Unverified Approval Status',
    simUse: 'Must verify IMEI before buying',
    summary:
      'Market listing without confirmed approval documentation; always verify IMEI on PTA DIRBS (8484) before paying.',
  },
];

export function GuidePage({
  guide,
  phones,
  compareIds,
  onSelectPhone,
  onToggleCompare,
  onNavigate,
}: GuidePageProps) {
  const rangesByPhoneId = useMemo(() => {
    const map = new Map<string, MarketPriceRangeEntry[]>();
    for (const entry of listMarketPriceRanges()) {
      if (!entry.phoneId) continue;
      const bucket = map.get(entry.phoneId) ?? [];
      bucket.push(entry);
      map.set(entry.phoneId, bucket);
    }
    return map;
  }, []);

  const matchedPhones: GuidePhoneMatch[] = useMemo(
    () => guide.selectPhones(phones, rangesByPhoneId),
    [guide, phones, rangesByPhoneId]
  );

  const relatedGuides = useMemo(
    () =>
      guide.relatedSlugs
        .map((slug) => SEO_GUIDE_BY_SLUG.get(slug))
        .filter((g): g is SeoGuideConfig => Boolean(g)),
    [guide.relatedSlugs]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
      {/* Breadcrumb + Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="text-xs text-[var(--ds-text-muted)] flex flex-wrap items-center gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/#guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', { hash: 'guides' });
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
          >
            Guides &amp; Best Phones
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--ds-text)] font-medium">{guide.shortTitle}</span>
        </nav>

        <a
          href="/phones"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              onNavigate('/phones');
            }
          }}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-medium text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] rounded-md whitespace-nowrap shrink-0 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Browse All Smartphones
        </a>
      </div>

      {/* Hero Editorial Header */}
      <header className="[background:var(--ds-hero-bg)] border border-[var(--ds-hero-border)] rounded-xl p-5 sm:p-7 shadow-xs">
        <p className="text-xs font-semibold text-[var(--ds-hero-kicker)] tracking-wide mb-2">
          DialSpecs · {guide.category}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--ds-hero-text)] tracking-tight leading-tight text-balance">
          {guide.h1}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[var(--ds-hero-muted)] leading-relaxed max-w-3xl">
          {guide.intro}
        </p>

        <div className="mt-5 rounded-xl bg-[var(--ds-hero-card-bg)] border border-[var(--ds-hero-border)] p-3.5 flex items-start gap-2.5 text-xs text-[var(--ds-hero-muted)] leading-relaxed">
          <Info className="w-4 h-4 text-[var(--ds-hero-kicker)] shrink-0 mt-0.5" />
          <span>{guide.eligibilityNote}</span>
        </div>
      </header>

      {/* Special 7-Category Comparison Table for /pta-vs-non-pta */}
      {guide.isComparisonGuide && (
        <section aria-labelledby="approval-categories-heading" className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-[var(--ds-surface-subtle)] border-b border-[var(--ds-border)]">
            <h2 id="approval-categories-heading" className="font-display text-lg font-bold text-[var(--ds-text)]">
              Pakistan Imported Phone Approval Categories Explained
            </h2>
            <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
              Applies strictly to Samsung, Apple iPhone, Google Pixel, Motorola, and OnePlus market references.
            </p>
          </div>
          <div className="divide-y divide-[var(--ds-border)]">
            {PTA_CATEGORY_DEFINITIONS.map((cat) => (
              <div key={cat.name} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start">
                <div className="md:col-span-4">
                  <h3 className="font-display text-sm font-semibold text-[var(--ds-text)]">{cat.name}</h3>
                  <p className="text-xs font-medium text-[var(--ds-accent-text)] mt-0.5">{cat.simUse}</p>
                </div>
                <p className="md:col-span-8 text-xs sm:text-sm text-[var(--ds-text-muted)] leading-relaxed">
                  {cat.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dynamic Matching Smartphones Section */}
      <section aria-labelledby="guide-phones-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h2 id="guide-phones-heading" className="font-display text-xl sm:text-2xl font-bold text-[var(--ds-text)]">
              {guide.isComparisonGuide
                ? 'Live Market Price Comparison Examples'
                : 'Recommended Smartphones'}
            </h2>
            <p className="text-sm text-[var(--ds-text-muted)] mt-0.5">
              Verified specifications, RAM/storage options, and 2026 Pakistani PKR market pricing.
            </p>
          </div>
          <a
            href="/compare"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/compare');
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Open Comparison Matrix
          </a>
        </div>

        {matchedPhones.length === 0 ? (
          <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-8 text-center">
            <p className="text-sm text-[var(--ds-text-muted)]">
              No verified devices currently meet every condition for this filter. Browse all smartphones to explore available models.
            </p>
            <a
              href="/phones"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onNavigate('/phones');
                }
              }}
              className="mt-4 inline-flex items-center px-5 min-h-[44px] text-sm font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg"
            >
              View All Smartphones
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {matchedPhones.map((item) => {
              const { phone } = item;
              const displayName = getPhoneDisplayName(phone);
              const isCompared = compareIds.includes(phone.id);
              const ptaEligible = isPtaEligibleBrand(phone.brandSlug);

              return (
                <article
                  key={phone.id}
                  className="group bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ds-accent-soft-border)] hover:[box-shadow:var(--ds-card-hover-shadow)] min-w-0"
                >
                  <a
                    href={`/phones/${phone.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPhone(phone.slug);
                    }}
                    className="block aspect-[4/3] w-full [background:var(--ds-card-stage)] overflow-hidden"
                  >
                    <PhoneHardwareVisual phone={phone} />
                  </a>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-[var(--ds-text-muted)] mb-1.5 min-w-0 overflow-hidden whitespace-nowrap">
                      <span className="font-semibold text-[var(--ds-accent-text)] shrink-0">{phone.brand}</span>
                      <span aria-hidden="true" className="shrink-0">·</span>
                      <span className="shrink-0">{phone.specs.connectivity.network}</span>
                      {item.conditionLabel && (
                        <>
                          <span aria-hidden="true" className="shrink-0">·</span>
                          <span className="font-medium text-[var(--ds-text)] truncate">{item.conditionLabel}</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ds-text)] leading-snug min-h-[2.75rem]">
                      <a
                        href={`/phones/${phone.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectPhone(phone.slug);
                        }}
                        className="line-clamp-2 hover:text-[var(--ds-accent-text)] transition-colors"
                      >
                        {displayName}
                      </a>
                    </h3>

                    <div className="mt-2 rounded-lg bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] px-3 py-2">
                      <div className="text-[11px] font-medium text-[var(--ds-text-muted)]">
                        {ptaEligible || item.conditionLabel ? item.eligibilityLabel : `Variant: ${item.eligibilityLabel}`}
                      </div>
                      <div className="font-mono tabular-nums text-sm font-bold text-[var(--ds-text)] mt-0.5">
                        {item.priceHeadline}
                      </div>
                      {item.secondaryPriceNote && (
                        <div className="text-[11px] font-mono tabular-nums text-[var(--ds-secondary-cyan)] mt-0.5">
                          {item.secondaryPriceNote}
                        </div>
                      )}
                    </div>

                    <ul className="mt-3 space-y-1 text-xs text-[var(--ds-text-secondary)] border-t border-[var(--ds-divider)] pt-3 mb-4">
                      {item.highlightSpecs.map((specLine) => (
                        <li key={specLine} className="truncate" title={specLine}>
                          • {specLine}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-3 border-t border-[var(--ds-border)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(phone.id)}
                        aria-pressed={isCompared}
                        className={`flex-1 justify-center inline-flex items-center gap-1.5 px-3 min-h-[44px] text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          isCompared
                            ? 'bg-[var(--ds-accent)] border-[var(--ds-accent)] text-white'
                            : 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)]'
                        }`}
                      >
                        {isCompared ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <ArrowLeftRight className="w-3.5 h-3.5" />
                            Compare
                          </>
                        )}
                      </button>

                      <a
                        href={`/phones/${phone.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectPhone(phone.slug);
                        }}
                        aria-label={`View full specifications and price for ${displayName}`}
                        className="inline-flex items-center justify-center gap-1 px-3.5 min-h-[44px] text-xs font-medium text-[var(--ds-text)] bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-accent)] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Full Specs</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Buying Advice, Pros & Considerations */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ds-text)] mb-3">
            Smart Buying Advice
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">
            {guide.buyingAdvice.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ds-text)] mb-3">
            Key Strengths
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">
            {guide.pros.map((pro) => (
              <li key={pro}>• {pro}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ds-text)] mb-3">
            Important Considerations
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">
            {guide.considerations.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visible Crawlable FAQ Section */}
      {guide.faqs.length > 0 && (
        <section aria-labelledby="guide-faq-heading">
          <h2 id="guide-faq-heading" className="font-display text-2xl font-bold text-[var(--ds-text)] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl divide-y divide-[var(--ds-border)]">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="p-5">
                <h3 className="font-display text-sm sm:text-base font-semibold text-[var(--ds-text)]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ds-text-muted)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-[var(--ds-text)] mb-3">
            Explore Related Buying Guides
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {relatedGuides.map((rel) => (
              <a
                key={rel.slug}
                href={`/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${rel.slug}`);
                }}
                className="min-h-[44px] px-4 inline-flex items-center rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] text-xs sm:text-sm font-medium text-[var(--ds-text)] transition-colors"
              >
                {rel.shortTitle}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
