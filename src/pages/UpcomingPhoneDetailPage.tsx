import { ArrowLeft, Check, Info, Share2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PhoneCard } from '../components/PhoneCard';
import { UpcomingPhoneCard } from '../components/UpcomingPhoneCard';
import { getBrandLandingMeta } from '../data/brands';
import { getUpcomingPhoneImageMeta } from '../data/upcomingPhoneImages';
import {
  getUpcomingCardSummary,
  getUpcomingPhoneSlug,
  getUpcomingPhonesForBrand,
} from '../data/upcomingPhones';
import {
  BrandLandingSlug,
  Smartphone,
  UpcomingExpectationLabel,
  UpcomingInfoLevel,
  UpcomingPhone,
} from '../types/smartphone';
import {
  getPhoneDisplayName,
  isIqooModel,
  matchesBrandLandingFilter,
} from '../utils/ptaPolicy';
import {
  isImportedUpcomingPhone,
  resolveUpcomingSeoYear,
} from '../utils/seo';

interface UpcomingPhoneDetailPageProps {
  upcomingPhone: UpcomingPhone;
  fromBrand?: BrandLandingSlug;
  allPhones: Smartphone[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string) => void;
}

interface UpcomingSpecRow {
  label: string;
  value: string;
  level: UpcomingInfoLevel;
}

interface UpcomingSpecSection {
  id: string;
  title: string;
  rows: UpcomingSpecRow[];
}

function getLevelTextClass(level: UpcomingInfoLevel): string {
  if (level === 'Available in Pakistan') return 'text-emerald-700';
  if (level === 'Launched Internationally') return 'text-teal-700';
  if (level === 'Officially Announced') return 'text-sky-700';
  if (level === 'Rumored' || level === 'Rumoured') return 'text-amber-700';
  if (level === 'Expected') return 'text-[var(--ds-secondary-violet)]';
  if (level === 'Estimated') return 'text-[var(--ds-accent-text)]';
  return 'text-[var(--ds-text-subtle)]';
}

function getStatusBadgeClass(status: UpcomingPhone['status']): string {
  if (status === 'Available in Pakistan') {
    return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  }
  if (status === 'Launched Internationally') {
    return 'bg-teal-50 text-teal-800 border-teal-200';
  }
  if (status === 'Officially Announced') {
    return 'bg-sky-50 text-sky-800 border-sky-200';
  }
  if (status === 'Rumored' || status === 'Rumoured') {
    return 'bg-amber-50 text-amber-800 border-amber-200';
  }
  return 'bg-violet-50 text-violet-800 border-violet-200';
}

function getExpectationBadgeClass(label: UpcomingExpectationLabel): string {
  if (label === 'Official') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  if (label === 'Reported') return 'bg-sky-50 text-sky-800 border-sky-200';
  if (label === 'Leaked') return 'bg-amber-50 text-amber-800 border-amber-200';
  return 'bg-violet-50 text-violet-800 border-violet-200';
}

function splitImportedUpcomingPrices(phone: UpcomingPhone): {
  ptaPrice: string;
  nonPtaPrice: string;
} {
  const raw = phone.expectedPriceRangePkr?.trim() ?? '';
  const explicitNonPta = phone.expectedNonPtaPriceRangePkr?.trim();

  if (explicitNonPta) {
    return {
      ptaPrice: raw || 'Not available yet',
      nonPtaPrice: explicitNonPta,
    };
  }

  if (!raw || raw.toLowerCase().startsWith('not available yet')) {
    return {
      ptaPrice: 'Not available yet',
      nonPtaPrice: 'Not available yet',
    };
  }

  // Only split on slashes outside parentheses so tags like "(Estimated Import / PTA)" stay intact
  const topLevelParts = raw
    .split(/\s*\/\s*(?![^()]*\))/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (topLevelParts.length >= 2) {
    const ptaPart = topLevelParts[0];
    const nonPtaRaw = topLevelParts.slice(1).join(' / ').trim();
    const nonPtaPart = nonPtaRaw.toLowerCase().includes('lower tier')
      ? 'Lower tier expected (exact Non-PTA rate unconfirmed)'
      : nonPtaRaw || 'Not available yet';
    return {
      ptaPrice: ptaPart,
      nonPtaPrice: nonPtaPart,
    };
  }

  if (/non-pta/i.test(raw) && !/\(estimated pta|\(estimated official pta|import \/ pta/i.test(raw)) {
    return {
      ptaPrice: 'Not available yet (official PTA tax unconfirmed)',
      nonPtaPrice: raw,
    };
  }

  return {
    ptaPrice: raw,
    nonPtaPrice: 'Not available yet (Non-PTA import rate unconfirmed)',
  };
}

export function UpcomingPhoneDetailPage({
  upcomingPhone,
  fromBrand,
  allPhones,
  compareIds,
  onToggleCompare,
  onNavigate,
}: UpcomingPhoneDetailPageProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setCopiedLink(false);
  }, [upcomingPhone.id]);

  const backBrandSlug: BrandLandingSlug =
    fromBrand ?? (isIqooModel(upcomingPhone) ? 'iqoo' : upcomingPhone.brandSlug);
  const backBrandMeta = getBrandLandingMeta(backBrandSlug);
  const backBrandLabel = backBrandMeta?.name ?? upcomingPhone.brand;
  const comingSoonBackPath = `/brand/${backBrandSlug}?tab=coming-soon`;
  const currentMarketBrandPath = `/brand/${backBrandSlug}`;
  const upcomingSlug = getUpcomingPhoneSlug(upcomingPhone);

  const isImportedModel = isImportedUpcomingPhone(upcomingPhone);
  const seoYear = resolveUpcomingSeoYear(upcomingPhone);
  const importedPriceSplit = isImportedModel
    ? splitImportedUpcomingPrices(upcomingPhone)
    : undefined;
  const displayName = getPhoneDisplayName({
    brand: upcomingPhone.brand,
    brandSlug: upcomingPhone.brandSlug,
    model: upcomingPhone.model,
  });

  const imageMeta = getUpcomingPhoneImageMeta(upcomingPhone);
  const summary = getUpcomingCardSummary(upcomingPhone);
  const ds = upcomingPhone.detailedSpecs;

  const metricItems: { label: string; value: string; level: UpcomingInfoLevel }[] = [
    {
      label: 'Display',
      value: summary.display,
      level: ds?.display.level ?? upcomingPhone.highlightSpecs[0]?.level ?? 'Not available yet',
    },
    {
      label: 'Processor',
      value: summary.chipset,
      level: ds?.chipset.level ?? 'Not available yet',
    },
    {
      label: 'Memory (RAM)',
      value: ds?.ram.value ?? 'Not available yet',
      level: ds?.ram.level ?? 'Not available yet',
    },
    {
      label: 'Main Camera',
      value: summary.camera,
      level: ds?.mainCamera.level ?? upcomingPhone.highlightSpecs[1]?.level ?? 'Not available yet',
    },
    {
      label: 'Battery',
      value: summary.battery.includes('·')
        ? summary.battery.split('·')[0].trim()
        : summary.battery,
      level: ds?.battery.level ?? upcomingPhone.highlightSpecs[2]?.level ?? 'Not available yet',
    },
    {
      label: 'Charging',
      value: ds?.charging.value ?? 'Not available yet',
      level: ds?.charging.level ?? 'Not available yet',
    },
  ];

  const specSections: UpcomingSpecSection[] = useMemo(() => {
    const highlightFallback = (idx: number, defaultLabel = 'Not available yet'): UpcomingSpecRow => {
      const entry = upcomingPhone.highlightSpecs[idx];
      if (!entry) {
        return { label: '', value: defaultLabel, level: 'Not available yet' };
      }
      return { label: '', value: entry.value, level: entry.level };
    };

    const displayRow = ds?.display ?? highlightFallback(0);
    const cameraHighlight = highlightFallback(1);
    const batteryHighlight = highlightFallback(2);

    const launchOutlookRows: UpcomingSpecRow[] = [
      {
        label: 'Release Status',
        value: `${upcomingPhone.status} (${upcomingPhone.announcementStatus})`,
        level: upcomingPhone.status,
      },
      ...(upcomingPhone.launchCountry
        ? [
            {
              label: 'Launch Country / Market',
              value: upcomingPhone.launchCountry,
              level: upcomingPhone.expectedLaunchLevel,
            },
          ]
        : []),
      ...(upcomingPhone.launchDate
        ? [
            {
              label: 'Launch Date',
              value: upcomingPhone.launchDate,
              level: upcomingPhone.expectedLaunchLevel,
            },
          ]
        : []),
      {
        label: 'Launch Window',
        value: upcomingPhone.expectedLaunch,
        level: upcomingPhone.expectedLaunchLevel,
      },
      ...(upcomingPhone.internationalPrice
        ? [
            {
              label: 'International Launch Price',
              value: upcomingPhone.internationalPrice,
              level: upcomingPhone.expectedLaunchLevel,
            },
          ]
        : []),
      {
        label: 'Pakistan Launch',
        value: upcomingPhone.pakistanLaunchStatus ?? 'Unconfirmed',
        level: upcomingPhone.expectedLaunchLevel,
      },
      ...(upcomingPhone.trialDossier
        ? [
            {
              label: upcomingPhone.trialDossier.priceOutlook.amountPkr
                ? 'Pakistan Price — Expected (Not Official)'
                : 'Pakistan Price',
              value:
                upcomingPhone.trialDossier.priceOutlook.amountPkr ?? 'Not enough data yet',
              level: upcomingPhone.expectedPriceLevel,
            },
          ]
        : upcomingPhone.priceCalculation?.amountPkr
        ? [
            {
              label: 'Pakistan Price — Expected (Not Official)',
              value: upcomingPhone.priceCalculation.amountPkr,
              level: 'Estimated' as UpcomingInfoLevel,
            },
          ]
        : isImportedModel && importedPriceSplit
        ? [
            {
              label: 'PTA Price (PKR) — Expected (Not Official)',
              value:
                upcomingPhone.pakistanPriceStatus === 'Not Announced'
                  ? 'Not enough data yet'
                  : importedPriceSplit.ptaPrice,
              level: upcomingPhone.expectedPriceLevel,
            },
            {
              label: 'Non-PTA Price (PKR) — Expected (Not Official)',
              value:
                upcomingPhone.pakistanPriceStatus === 'Not Announced'
                  ? 'Not enough data yet'
                  : importedPriceSplit.nonPtaPrice,
              level: upcomingPhone.expectedPriceLevel,
            },
          ]
        : [
            {
              label:
                upcomingPhone.pakistanPriceStatus === 'Not Announced'
                  ? 'Pakistan Price'
                  : 'Pakistan Price — Expected (Not Official)',
              value:
                upcomingPhone.pakistanPriceStatus === 'Not Announced'
                  ? 'Not enough data yet'
                  : upcomingPhone.expectedPriceRangePkr ?? 'Not enough data yet',
              level: upcomingPhone.expectedPriceLevel,
            },
          ]),
      ...(upcomingPhone.durability
        ? [
            {
              label: 'Build & Durability',
              value: upcomingPhone.durability,
              level: 'Officially Announced' as UpcomingInfoLevel,
            },
          ]
        : []),
      ...(upcomingPhone.colors?.length
        ? [
            {
              label: 'Colors',
              value: upcomingPhone.colors.join(', '),
              level: 'Officially Announced' as UpcomingInfoLevel,
            },
          ]
        : []),
      {
        label: 'Pakistan Availability',
        value: upcomingPhone.pakistanAvailability,
        level: upcomingPhone.expectedLaunchLevel,
      },
      {
        label: isImportedModel ? 'PTA & Network Status' : 'Local Channel & Warranty',
        value: upcomingPhone.ptaStatusNote,
        level: 'Expected' as UpcomingInfoLevel,
      },
      ...(upcomingPhone.internalResearch.lastVerifiedAt
        ? [
            {
              label: 'Last Updated',
              value: upcomingPhone.internalResearch.lastVerifiedAt,
              level: 'Officially Announced' as UpcomingInfoLevel,
            },
          ]
        : []),
    ];

    return [
      {
        id: 'spec-display',
        title: 'Display',
        rows: [
          {
            label: 'Expected Panel & Size',
            value: displayRow.value,
            level: displayRow.level,
          },
          {
            label: 'Specification Status',
            value: upcomingPhone.specStatus,
            level: displayRow.level,
          },
        ],
      },
      {
        id: 'spec-performance',
        title: 'Performance & Software',
        rows: [
          {
            label: 'Expected Processor (Chipset)',
            value: ds?.chipset.value ?? 'Not available yet',
            level: ds?.chipset.level ?? 'Not available yet',
          },
          {
            label: 'Expected Operating System',
            value: ds?.os.value ?? 'Not available yet',
            level: ds?.os.level ?? 'Not available yet',
          },
        ],
      },
      {
        id: 'spec-memory',
        title: 'Memory & Storage',
        rows: [
          {
            label: 'Expected RAM Options',
            value: ds?.ram.value ?? 'Not available yet',
            level: ds?.ram.level ?? 'Not available yet',
          },
          {
            label: 'Expected Storage Options',
            value: ds?.storage.value ?? 'Not available yet',
            level: ds?.storage.level ?? 'Not available yet',
          },
        ],
      },
      {
        id: 'spec-camera',
        title: 'Camera System',
        rows: [
          {
            label: 'Primary Rear Camera',
            value: ds?.mainCamera.value ?? (cameraHighlight.value || 'Not available yet'),
            level: ds?.mainCamera.level ?? cameraHighlight.level,
          },
          {
            label: 'Ultrawide / Secondary Camera',
            value: ds?.ultrawideCamera.value ?? 'Not available yet',
            level: ds?.ultrawideCamera.level ?? 'Not available yet',
          },
          ...(ds?.telephotoCamera
            ? [
                {
                  label: 'Telephoto / Zoom Lens',
                  value: ds.telephotoCamera.value,
                  level: ds.telephotoCamera.level,
                },
              ]
            : []),
          {
            label: 'Front Selfie Camera',
            value: ds?.frontCamera.value ?? 'Not available yet',
            level: ds?.frontCamera.level ?? 'Not available yet',
          },
        ],
      },
      {
        id: 'spec-battery',
        title: 'Battery & Charging',
        rows: [
          {
            label: 'Battery Capacity',
            value: ds?.battery.value ?? (batteryHighlight.value || 'Not available yet'),
            level: ds?.battery.level ?? batteryHighlight.level,
          },
          {
            label: 'Charging Support',
            value: ds?.charging.value ?? 'Not available yet',
            level: ds?.charging.level ?? 'Not available yet',
          },
        ],
      },
      {
        id: 'spec-launch',
        title: 'Launch & Pakistan Outlook',
        rows: launchOutlookRows,
      },
    ];
  }, [upcomingPhone, ds, isImportedModel, importedPriceSplit]);

  const otherUpcomingFromBrand = useMemo(
    () =>
      getUpcomingPhonesForBrand(backBrandSlug)
        .filter((item) => item.id !== upcomingPhone.id)
        .slice(0, 4),
    [backBrandSlug, upcomingPhone.id]
  );

  const liveBrandPhones = useMemo(
    () =>
      allPhones
        .filter((phone) => matchesBrandLandingFilter(phone, backBrandSlug))
        .slice(0, 4),
    [allPhones, backBrandSlug]
  );

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}/upcoming/${upcomingSlug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  const scrollToSpecSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Breadcrumb & Back to Coming Soon Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <nav aria-label="Breadcrumb" className="text-xs text-[var(--ds-text-muted)] flex items-center gap-2 min-w-0">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors shrink-0"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={currentMarketBrandPath}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate(currentMarketBrandPath);
              }
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors shrink-0"
          >
            {backBrandLabel}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={comingSoonBackPath}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate(comingSoonBackPath);
              }
            }}
            className="hover:text-[var(--ds-text)] inline-flex items-center min-h-[44px] px-1 transition-colors shrink-0"
          >
            Coming Soon
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--ds-text)] font-medium truncate max-w-[160px] sm:max-w-none">
            {upcomingPhone.model}
          </span>
        </nav>

        <a
          href={comingSoonBackPath}
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              onNavigate(comingSoonBackPath);
            }
          }}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-medium text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] rounded-md whitespace-nowrap shrink-0 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to {backBrandLabel} Coming Soon
        </a>
      </div>

      {/* Top Contiguous Overview Module — Exact Parity With PhoneDetailPage */}
      <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 lg:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Pre-Launch Visual Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[var(--ds-border)] [background:var(--ds-card-stage)]">
              <img
                src={imageMeta.url}
                srcSet={imageMeta.srcSet}
                sizes="(max-width: 1024px) 100vw, 480px"
                width={960}
                height={720}
                alt={`${displayName} ${imageMeta.label.toLowerCase()}`}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute bottom-2.5 right-2.5 text-[11px] font-medium text-[var(--ds-text-secondary)] bg-white/90 backdrop-blur-xs border border-[var(--ds-border)] px-2 py-0.5 rounded-md pointer-events-none">
                {imageMeta.label}
              </span>
            </div>

            <div className="mt-3 pt-3 border-t border-[var(--ds-border)] space-y-1.5 text-xs text-[var(--ds-text-muted)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  Status:{' '}
                  <strong className={`font-semibold ${getLevelTextClass(upcomingPhone.status)}`}>
                    {upcomingPhone.status}
                  </strong>
                </span>
                <span className="font-mono tabular-nums text-[var(--ds-text-subtle)]">
                  {upcomingPhone.specStatus}
                </span>
              </div>
              <p className="text-[11px] text-[var(--ds-text-subtle)] leading-relaxed">
                {imageMeta.disclaimer}
              </p>
            </div>
          </div>

          {/* Right Contiguous Summary, Expected Pakistan Pricing & Key Specs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ds-text-muted)] mb-2.5">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${getStatusBadgeClass(
                  upcomingPhone.status
                )}`}
              >
                {upcomingPhone.status}
              </span>
              <span className="font-semibold text-[var(--ds-accent-text)]">{upcomingPhone.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{upcomingPhone.announcementStatus}</span>
              {upcomingPhone.internalResearch.lastVerifiedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--ds-text-subtle)]">
                    Updated {upcomingPhone.internalResearch.lastVerifiedAt}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--ds-text)] tracking-tight text-balance">
              {upcomingPhone.trialDossier
                ? upcomingPhone.trialDossier.priceOutlook.amountPkr
                  ? `${displayName} Price in Pakistan ${seoYear} & Specifications`
                  : `${displayName} Launch Date & Specifications (${seoYear})`
                : upcomingPhone.priceCalculation?.amountPkr
                ? `${displayName} Price in Pakistan ${seoYear} & Specifications`
                : upcomingPhone.pakistanPriceStatus === 'Not Announced' ||
                  !upcomingPhone.expectedPriceRangePkr ||
                  /^not available yet/i.test(upcomingPhone.expectedPriceRangePkr)
                ? `${displayName} Launch Date & Specifications (${seoYear})`
                : `${displayName} Price in Pakistan ${seoYear} & Specifications`}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[var(--ds-text-muted)] leading-relaxed">
              {upcomingPhone.trialDossier?.statusParagraph ?? upcomingPhone.summaryNote}
            </p>

            {/* Pricing & Pakistan Market Outlook Box */}
            <div className="mt-6 rounded-xl bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  {upcomingPhone.internationalPrice && (
                    <div>
                      <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                        International Price{upcomingPhone.launchCountry ? ` (${upcomingPhone.launchCountry})` : ''}
                      </span>
                      <div className="mt-0.5 font-mono tabular-nums text-lg sm:text-xl font-bold text-[var(--ds-text)] leading-snug">
                        {upcomingPhone.internationalPrice}
                      </div>
                    </div>
                  )}

                  {upcomingPhone.trialDossier ? (
                    <div className={upcomingPhone.internationalPrice ? 'pt-2.5 border-t border-[var(--ds-border)]' : ''}>
                      <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                        {upcomingPhone.trialDossier.priceOutlook.amountPkr
                          ? 'Pakistan Price (PKR) · Expected (Not Official)'
                          : 'Pakistan Price Outlook'}
                      </span>
                      <div className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[var(--ds-text)]">
                        {upcomingPhone.trialDossier.priceOutlook.amountPkr ?? 'Not enough data yet'}
                      </div>
                      <p className="mt-1 text-xs text-[var(--ds-text-muted)] leading-relaxed">
                        {upcomingPhone.trialDossier.priceOutlook.statusLabel} · Confidence:{' '}
                        <strong className="font-semibold capitalize text-[var(--ds-text)]">
                          {upcomingPhone.trialDossier.priceOutlook.confidence}
                        </strong>
                      </p>
                    </div>
                  ) : upcomingPhone.priceCalculation?.amountPkr ? (
                    <div className={upcomingPhone.internationalPrice ? 'pt-2.5 border-t border-[var(--ds-border)]' : ''}>
                      <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                        Pakistan Price (PKR) · Expected (Not Official)
                      </span>
                      <div className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[var(--ds-text)]">
                        {upcomingPhone.priceCalculation.amountPkr}
                      </div>
                      <p className="mt-1 text-xs text-[var(--ds-text-muted)] leading-relaxed">
                        {upcomingPhone.priceCalculation.statusLabel} · Confidence:{' '}
                        <strong className="font-semibold capitalize text-[var(--ds-text)]">
                          {upcomingPhone.priceCalculation.confidence}
                        </strong>
                      </p>
                    </div>
                  ) : upcomingPhone.pakistanPriceStatus === 'Not Announced' ? (
                    <div className={upcomingPhone.internationalPrice ? 'pt-2.5 border-t border-[var(--ds-border)]' : ''}>
                      <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                        Pakistan Price Outlook
                      </span>
                      <div className="mt-0.5 font-mono tabular-nums text-base sm:text-lg font-bold text-[var(--ds-text)]">
                        Not enough data yet
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ds-text-subtle)]">
                        Pakistan Launch: {upcomingPhone.pakistanLaunchStatus ?? 'Awaited'}
                      </p>
                    </div>
                  ) : isImportedModel && importedPriceSplit ? (
                    <div className={upcomingPhone.internationalPrice ? 'pt-2.5 border-t border-[var(--ds-border)] space-y-2.5' : 'space-y-2.5'}>
                      <div>
                        <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                          PTA Price (PKR) · Expected (Not Official)
                        </span>
                        <div className="mt-0.5 font-mono tabular-nums text-lg sm:text-xl font-bold text-[var(--ds-text)] leading-snug">
                          {importedPriceSplit.ptaPrice}
                        </div>
                      </div>
                      <div className="pt-2 border-t border-[var(--ds-border)]">
                        <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                          Non-PTA Price (PKR) · Expected (Not Official)
                        </span>
                        <div className="mt-0.5 font-mono tabular-nums text-base sm:text-lg font-semibold text-[var(--ds-text)] leading-snug">
                          {importedPriceSplit.nonPtaPrice}
                        </div>
                      </div>
                      <p className={`text-xs font-medium ${getLevelTextClass(upcomingPhone.expectedPriceLevel)}`}>
                        {upcomingPhone.expectedPriceLevel === 'Not available yet'
                          ? 'Not enough data yet for a historical PKR estimate'
                          : `Expected (Not Official) — official PTA approval & final tax unconfirmed`}
                      </p>
                    </div>
                  ) : (
                    <div className={upcomingPhone.internationalPrice ? 'pt-2.5 border-t border-[var(--ds-border)]' : ''}>
                      <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                        Pakistan Price (PKR) · Expected (Not Official)
                      </span>
                      <div className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-bold text-[var(--ds-text)]">
                        {upcomingPhone.expectedPriceRangePkr ?? 'Not enough data yet'}
                      </div>
                      <p className={`mt-1 text-xs font-medium ${getLevelTextClass(upcomingPhone.expectedPriceLevel)}`}>
                        {upcomingPhone.expectedPriceLevel === 'Not available yet'
                          ? 'Not enough data yet for a historical PKR estimate'
                          : `Expected (Not Official) pre-launch price projection`}
                      </p>
                    </div>
                  )}
                </div>

                <div className="sm:border-l sm:border-[var(--ds-border)] sm:pl-5 space-y-2">
                  <div>
                    <span className="block text-xs font-medium text-[var(--ds-text-muted)]">
                      {isImportedModel ? 'Pakistan Channel & PTA Status' : 'Pakistan Availability'}
                    </span>
                    <p className="mt-1 text-xs text-[var(--ds-text)] font-medium leading-relaxed">
                      {upcomingPhone.pakistanAvailability}
                    </p>
                    <p className="mt-1.5 text-xs text-[var(--ds-text-muted)] leading-relaxed">
                      {upcomingPhone.ptaStatusNote}
                    </p>
                  </div>

                  {upcomingPhone.variants && upcomingPhone.variants.length > 0 && (
                    <div className="pt-2.5 border-t border-[var(--ds-border)]">
                      <span className="block text-[11px] font-medium text-[var(--ds-text-muted)] mb-1.5">
                        International Launch Variants
                      </span>
                      <div className="grid grid-cols-1 gap-1">
                        {upcomingPhone.variants.map((variant) => (
                          <div
                            key={variant.storage}
                            className="flex items-center justify-between text-xs font-mono tabular-nums"
                          >
                            <span className="text-[var(--ds-text-secondary)]">{variant.storage}</span>
                            <span className="font-semibold text-[var(--ds-text)]">{variant.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--ds-border)] flex items-start gap-2 text-xs text-[var(--ds-text-muted)]">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  {upcomingPhone.status === 'Launched Internationally' || upcomingPhone.status === 'Officially Announced'
                    ? 'International specifications and launch pricing reflect official overseas announcements. Local Pakistan launch dates, retail prices, and PTA taxes may differ if released domestically.'
                    : 'This model has not launched officially in Pakistan. Expected specifications, launch timeline, and pricing are pre-launch projections that may change before official release.'}
                </p>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={comingSoonBackPath}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onNavigate(comingSoonBackPath);
                  }
                }}
                className="inline-flex items-center gap-2 px-5 min-h-[44px] text-sm font-medium text-white [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to {backBrandLabel} Coming Soon
              </a>

              <a
                href={currentMarketBrandPath}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onNavigate(currentMarketBrandPath);
                  }
                }}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] text-sm font-medium text-[var(--ds-text)] bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] border border-[var(--ds-border)] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Browse Current {backBrandLabel} Phones
              </a>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--ds-accent-text)]" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </>
                )}
              </button>
            </div>

            {/* 6-Metric Key Hardware Strip */}
            <dl className="mt-8 pt-6 border-t border-[var(--ds-border)] grid grid-cols-2 sm:grid-cols-3 gap-4">
              {metricItems.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <dt className="text-xs text-[var(--ds-text-muted)] flex items-center gap-1.5">
                    <span>{metric.label}</span>
                    <span className={`text-[10px] font-medium ${getLevelTextClass(metric.level)}`}>
                      ({metric.level})
                    </span>
                  </dt>
                  <dd
                    className="font-mono tabular-nums text-sm font-semibold text-[var(--ds-text)] mt-0.5 truncate"
                    title={metric.value}
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Stage 2 Structured Pre-Launch Dossier */}
      {upcomingPhone.trialDossier && (
        <div className="mt-10 space-y-8">
          <section
            aria-labelledby="expectations-heading"
            className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 sm:px-6 bg-[var(--ds-surface-subtle)] border-b border-[var(--ds-border)] flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="expectations-heading" className="font-display text-xl font-bold text-[var(--ds-text)]">
                Model-Specific Expectations
              </h2>
              <span className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums">
                {upcomingPhone.trialDossier.expectations.length} tracked points
              </span>
            </div>
            <div className="divide-y divide-[var(--ds-divider)]">
              {upcomingPhone.trialDossier.expectations.map((item) => (
                <div key={item.category} className="p-5 sm:px-6 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ds-text)]">
                      {item.category}: <span className="font-medium">{item.value}</span>
                    </h3>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold shrink-0 ${getExpectationBadgeClass(
                        item.label
                      )}`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="predecessor-heading"
            className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 sm:px-6 bg-[var(--ds-surface-subtle)] border-b border-[var(--ds-border)]">
              <h2 id="predecessor-heading" className="font-display text-xl font-bold text-[var(--ds-text)]">
                Comparison vs {upcomingPhone.trialDossier.predecessorComparison.predecessorName}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--ds-border)] bg-[var(--ds-surface-subtle)]">
                    <th scope="col" className="px-5 py-3 font-semibold text-[var(--ds-text-muted)]">
                      Specification
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold text-[var(--ds-text-muted)]">
                      {upcomingPhone.trialDossier.predecessorComparison.predecessorName}
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold text-[var(--ds-text)]">
                      {displayName}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ds-divider)]">
                  {upcomingPhone.trialDossier.predecessorComparison.rows.map((row) => (
                    <tr key={row.spec}>
                      <th scope="row" className="px-5 py-3 font-medium text-[var(--ds-text-muted)] whitespace-nowrap">
                        {row.spec}
                      </th>
                      <td className="px-5 py-3 text-[var(--ds-text-secondary)]">
                        {row.predecessor || ''}
                      </td>
                      <td className="px-5 py-3 font-medium text-[var(--ds-text)]">
                        {row.upcoming || ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            aria-labelledby="price-outlook-heading"
            className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="price-outlook-heading" className="font-display text-xl font-bold text-[var(--ds-text)]">
                Pakistan Price Outlook &amp; Calculation
              </h2>
              <span className="text-xs font-medium text-[var(--ds-text-muted)]">
                {upcomingPhone.trialDossier.priceOutlook.statusLabel} · Confidence:{' '}
                <strong className="capitalize text-[var(--ds-text)]">
                  {upcomingPhone.trialDossier.priceOutlook.confidence}
                </strong>
              </span>
            </div>
            <p className="font-mono tabular-nums text-2xl font-bold text-[var(--ds-text)]">
              {upcomingPhone.trialDossier.priceOutlook.amountPkr ?? 'Not enough data yet'}
            </p>
            <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
              <strong className="text-[var(--ds-text)] font-medium">Basis:</strong>{' '}
              {upcomingPhone.trialDossier.priceOutlook.marketBasis}
            </p>
            {upcomingPhone.trialDossier.priceOutlook.inputs &&
              upcomingPhone.trialDossier.priceOutlook.inputs.length > 0 && (
                <div className="overflow-x-auto border border-[var(--ds-border)] rounded-lg">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[var(--ds-border)] bg-[var(--ds-surface-subtle)]">
                        <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                          Model
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                          Variant
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                          Launch Date
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                          Launch Price
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                          Source
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--ds-divider)]">
                      {upcomingPhone.trialDossier.priceOutlook.inputs.map((inp) => (
                        <tr key={`${inp.model}-${inp.variant}`}>
                          <td className="px-3.5 py-2.5 font-medium text-[var(--ds-text)] whitespace-nowrap">
                            {inp.model}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--ds-text-secondary)]">
                            {inp.variant}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--ds-text-secondary)] whitespace-nowrap">
                            {inp.launchDate}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono tabular-nums font-semibold text-[var(--ds-text)] whitespace-nowrap">
                            {inp.pricePkr}
                          </td>
                          <td className="px-3.5 py-2.5">
                            <a
                              href={inp.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--ds-accent-text)] hover:underline"
                            >
                              {inp.sourceLabel}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            {upcomingPhone.trialDossier.priceOutlook.calculation && (
              <p className="text-sm text-[var(--ds-text-secondary)] leading-relaxed bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] rounded-lg p-3.5 font-mono">
                {upcomingPhone.trialDossier.priceOutlook.calculation}
              </p>
            )}
            {upcomingPhone.trialDossier.priceOutlook.sources.length > 0 && (
              <div className="pt-1">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--ds-text-muted)] mb-1.5">
                  Sources
                </h3>
                <ul className="space-y-1 text-sm">
                  {upcomingPhone.trialDossier.priceOutlook.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--ds-accent-text)] hover:underline"
                      >
                        {src.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section
            aria-labelledby="changelog-heading"
            className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-2"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="changelog-heading" className="font-display text-base font-semibold text-[var(--ds-text)]">
                Change Log
              </h2>
              <span className="text-xs font-mono tabular-nums text-[var(--ds-text-muted)]">
                Last updated: {upcomingPhone.trialDossier.lastUpdated}
              </span>
            </div>
            <ul className="space-y-1.5 text-sm text-[var(--ds-text-muted)]">
              {upcomingPhone.trialDossier.changeLog.map((entry) => (
                <li key={`${entry.date}-${entry.note}`}>
                  <strong className="font-mono text-[var(--ds-text)] font-medium">{entry.date}:</strong>{' '}
                  {entry.note}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {!upcomingPhone.trialDossier && upcomingPhone.priceCalculation && (
        <section
          aria-labelledby="historical-price-calc-heading"
          className="mt-10 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 space-y-3"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="historical-price-calc-heading"
              className="font-display text-xl font-bold text-[var(--ds-text)]"
            >
              Pakistan Price Outlook &amp; Calculation
            </h2>
            <span className="text-xs font-medium text-[var(--ds-text-muted)]">
              {upcomingPhone.priceCalculation.statusLabel} · Confidence:{' '}
              <strong className="capitalize text-[var(--ds-text)]">
                {upcomingPhone.priceCalculation.confidence}
              </strong>
            </span>
          </div>
          <p className="font-mono tabular-nums text-2xl font-bold text-[var(--ds-text)]">
            {upcomingPhone.priceCalculation.amountPkr ?? 'Not enough data yet'}
          </p>
          <p className="text-sm text-[var(--ds-text-muted)] leading-relaxed">
            <strong className="text-[var(--ds-text)] font-medium">Basis:</strong>{' '}
            {upcomingPhone.priceCalculation.marketBasis}
          </p>
          {upcomingPhone.priceCalculation.inputs &&
            upcomingPhone.priceCalculation.inputs.length > 0 && (
              <div className="overflow-x-auto border border-[var(--ds-border)] rounded-lg">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--ds-border)] bg-[var(--ds-surface-subtle)]">
                      <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                        Model
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                        Variant
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                        Launch Date
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                        Historical Price
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold text-[var(--ds-text-muted)]">
                        Reference
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--ds-divider)]">
                    {upcomingPhone.priceCalculation.inputs.map((inp) => {
                      const isExternal = /^https?:\/\//i.test(inp.sourceUrl);
                      return (
                        <tr key={`${inp.model}-${inp.variant}`}>
                          <td className="px-3.5 py-2.5 font-medium text-[var(--ds-text)] whitespace-nowrap">
                            {inp.model}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--ds-text-secondary)]">
                            {inp.variant}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--ds-text-secondary)] whitespace-nowrap">
                            {inp.launchDate}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono tabular-nums font-semibold text-[var(--ds-text)] whitespace-nowrap">
                            {inp.pricePkr}
                          </td>
                          <td className="px-3.5 py-2.5">
                            <a
                              href={inp.sourceUrl}
                              {...(isExternal
                                ? { target: '_blank', rel: 'noopener noreferrer' }
                                : {})}
                              className="text-[var(--ds-accent-text)] hover:underline"
                            >
                              {inp.sourceLabel}
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          {upcomingPhone.priceCalculation.calculation && (
            <p className="text-sm text-[var(--ds-text-secondary)] leading-relaxed bg-[var(--ds-surface-subtle)] border border-[var(--ds-border)] rounded-lg p-3.5 font-mono">
              {upcomingPhone.priceCalculation.calculation}
            </p>
          )}
        </section>
      )}

      {/* Full Expected Specifications Table — Exact Parity With PhoneDetailPage */}
      <section className="mt-10" aria-labelledby="full-specs-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 id="full-specs-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
            Expected Technical Specifications
          </h2>
          <span className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums">
            {specSections.length} specification categories
          </span>
        </div>

        {/* Section Quick-Jump Bar */}
        <nav aria-label="Specification categories" className="mb-4 overflow-x-auto pb-1">
          <div className="flex items-center gap-1.5">
            {specSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSpecSection(sec.id)}
                className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface)] border border-[var(--ds-border)] hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent-text)] rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {sec.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-hidden divide-y divide-[var(--ds-border)]">
          {specSections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="grid grid-cols-1 md:grid-cols-12 scroll-mt-24"
            >
              <div className="md:col-span-3 bg-[var(--ds-surface-subtle)] px-5 py-4 border-b md:border-b-0 md:border-r border-[var(--ds-border)]">
                <h3 className="font-display text-sm font-semibold text-[var(--ds-text)]">
                  {section.title}
                </h3>
              </div>
              <dl className="md:col-span-9 divide-y divide-[var(--ds-divider)]">
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 gap-1 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-xs sm:text-sm text-[var(--ds-text-muted)]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="text-sm font-medium text-[var(--ds-text)] tabular-nums">
                        {row.value}
                      </span>
                      <span className={`text-[11px] font-medium shrink-0 ${getLevelTextClass(row.level)}`}>
                        {row.level}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Pre-Launch Editorial Accuracy Notice */}
      <section className="mt-8 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-[var(--ds-text)]">
          Pre-Launch Information &amp; Spec Certainty Key
        </h2>
        <p className="mt-2 text-sm text-[var(--ds-text-muted)] leading-relaxed">
          <strong className="text-emerald-700 font-medium">Officially Announced</strong> marks specifications published by {upcomingPhone.brand}.{' '}
          <strong className="text-amber-700 font-medium">Rumored</strong> reflects pre-release reporting or supply-chain leaks.{' '}
          <strong className="text-[var(--ds-secondary-violet)] font-medium">Expected</strong> and{' '}
          <strong className="text-[var(--ds-accent-text)] font-medium">Estimated</strong> represent DialSpecs projections based on previous-generation {upcomingPhone.brand} hardware and Pakistani pricing patterns. Unverified entries are explicitly listed as{' '}
          <strong className="text-[var(--ds-text)] font-medium">Not available yet</strong> until official confirmation.
        </p>
      </section>

      {/* More Coming Soon From Same Brand */}
      {otherUpcomingFromBrand.length > 0 && (
        <section className="mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl font-bold text-[var(--ds-text)]">
              More Upcoming {backBrandLabel} Smartphones
            </h2>
            <a
              href={comingSoonBackPath}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onNavigate(comingSoonBackPath);
                }
              }}
              className="text-xs font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0"
            >
              All {backBrandLabel} Coming Soon
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {otherUpcomingFromBrand.map((item) => (
              <UpcomingPhoneCard
                key={item.id}
                phone={item}
                brandLandingSlug={backBrandSlug}
                onSelectUpcomingPhone={(path) => onNavigate(path)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Currently Available Models From Same Brand (Live Market Reference) */}
      {liveBrandPhones.length > 0 && (
        <section className="mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl font-bold text-[var(--ds-text)]">
              Currently Available {backBrandLabel} Phones in Pakistan
            </h2>
            <a
              href={currentMarketBrandPath}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onNavigate(currentMarketBrandPath);
                }
              }}
              className="text-xs font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0"
            >
              View Current Market
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {liveBrandPhones.map((phone) => (
              <PhoneCard
                key={phone.id}
                phone={phone}
                isCompared={compareIds.includes(phone.id)}
                onSelectPhone={(slug) => onNavigate(`/phones/${slug}`)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
