import { ArrowLeftRight, Check, ChevronRight } from 'lucide-react';
import { Smartphone } from '../types/smartphone';
import { formatPkr, getPositivePrice, getPrimaryVariant } from '../utils/formatters';
import { getPhoneDisplayName, isPtaEligibleBrand } from '../utils/ptaPolicy';
import { PhoneHardwareVisual } from './PhoneHardwareVisual';

interface PhoneCardProps {
  phone: Smartphone;
  isCompared: boolean;
  onSelectPhone: (slug: string) => void;
  onToggleCompare: (id: string) => void;
}

export function PhoneCard({
  phone,
  isCompared,
  onSelectPhone,
  onToggleCompare,
}: PhoneCardProps) {
  const primaryVariant = getPrimaryVariant(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const displayName = getPhoneDisplayName(phone);
  const displayPrice = getPositivePrice(primaryVariant?.pricePkr ?? phone.pricePkr);
  const displayNonPtaPrice = ptaEligible
    ? getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr)
    : undefined;
  const hasAnyPrice = displayPrice !== undefined || displayNonPtaPrice !== undefined;

  const shortChipset = phone.specs.performance.chipset
    .replace('Qualcomm ', '')
    .replace('MediaTek ', '')
    .replace('Samsung ', '')
    .replace(/\s*\([^)]*\)/g, '');

  const memorySummary = primaryVariant?.label ?? `${phone.specs.memory.ramOptionsGb[0]}GB`;
  const extraVariantLabel =
    phone.variants.length > 1 ? ` (+${phone.variants.length - 1})` : '';

  return (
    <article className="@container group bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(15,23,42,0.08)]">
      {/* Image Stage */}
      <a
        href={`/phones/${phone.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectPhone(phone.slug);
        }}
        className="block aspect-[4/3] w-full bg-[#F1F5F9] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#047857]"
      >
        <PhoneHardwareVisual phone={phone} />
      </a>

      {/* Card Body */}
      <div className="p-3 @[260px]:p-4 @xs:p-5 flex-1 flex flex-col min-w-0">
        {/* Unboxed Metadata Kicker (Zero-Pill Discipline, WCAG AA #475569) */}
        <div className="flex items-center gap-1 @[260px]:gap-2 text-[11px] @[260px]:text-xs text-[#475569] mb-1.5 min-w-0 overflow-hidden whitespace-nowrap">
          <span className="font-semibold text-[#334155] shrink-0">{phone.brand}</span>
          <span aria-hidden="true" className="shrink-0">·</span>
          <span className="shrink-0">{phone.specs.connectivity.network}</span>
          <span aria-hidden="true" className="shrink-0">·</span>
          <span className="truncate">{ptaEligible ? phone.ptaStatus : phone.releaseDate}</span>
        </div>

        {/* Phone Model Name (2-line clamp with matched height for row alignment) */}
        <h3 className="font-display text-sm @[260px]:text-base @xs:text-[17px] font-semibold text-[#0F172A] leading-snug mb-2.5 @[260px]:mb-3 min-h-[2.45rem] @[260px]:min-h-[2.75rem] @xs:min-h-[2.95rem]">
          <a
            href={`/phones/${phone.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectPhone(phone.slug);
            }}
            className="line-clamp-2 hover:text-[#047857] transition-colors rounded-sm"
          >
            {phone.model}
          </a>
        </h3>

        {/* Clean 2x2 Tabular Hardware Specs */}
        <dl className="grid grid-cols-2 gap-x-2 @[260px]:gap-x-3 gap-y-1.5 @[260px]:gap-y-2 text-[11px] @[260px]:text-xs border-t border-[#F1F5F9] pt-2.5 @[260px]:pt-3 mb-3 @[260px]:mb-4">
          <div className="min-w-0">
            <dt className="text-[#475569]">Display</dt>
            <dd className="font-mono tabular-nums font-medium text-[#0F172A] truncate">
              {phone.specs.display.sizeInches}&quot; {phone.specs.display.refreshRateHz}Hz
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[#475569]">Memory</dt>
            <dd className="font-mono tabular-nums font-medium text-[#0F172A] truncate">
              {memorySummary}
              {extraVariantLabel}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[#475569]">Processor</dt>
            <dd className="font-medium text-[#0F172A] truncate" title={phone.specs.performance.chipset}>
              {shortChipset}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[#475569]">Battery</dt>
            <dd className="font-mono tabular-nums font-medium text-[#0F172A] truncate">
              {phone.specs.battery.capacityMah} mAh · {phone.specs.battery.wiredChargingW}W
            </dd>
          </div>
        </dl>

        {/* Price & Actions Footer */}
        <div
          className={`mt-auto pt-2.5 @[260px]:pt-3 border-t border-[#E2E8F0] flex flex-col items-stretch gap-2.5 @xs:flex-row @xs:items-center @xs:gap-2 ${
            hasAnyPrice ? '@xs:justify-between' : '@xs:justify-end'
          }`}
        >
          {hasAnyPrice && (
            <div className="min-w-0">
              {displayPrice !== undefined && (
                <div className="font-mono tabular-nums text-sm @[260px]:text-base font-semibold text-[#0F172A] truncate">
                  {formatPkr(displayPrice)}
                </div>
              )}
              {displayNonPtaPrice !== undefined && (
                <div className="font-mono tabular-nums text-[10px] @[260px]:text-[11px] text-[#475569] truncate">
                  Non-PTA {formatPkr(displayNonPtaPrice)}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-1.5 @xs:gap-2 shrink-0 @xs:ml-auto">
            <button
              type="button"
              onClick={() => onToggleCompare(phone.id)}
              aria-pressed={isCompared}
              className={`flex-1 @xs:flex-initial justify-center inline-flex items-center gap-1.5 px-2.5 @xs:px-3.5 min-h-[44px] text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isCompared
                  ? 'bg-[#047857] border-[#047857] text-white'
                  : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0F172A] hover:text-[#0F172A]'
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
              aria-label={`View full specifications for ${displayName}`}
              className="inline-flex items-center justify-center w-10 @xs:w-11 h-11 rounded-lg bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0] transition-colors shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
