import { ArrowLeft, ArrowLeftRight, Check, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { PhoneCard } from '../components/PhoneCard';
import { PhoneHardwareVisual } from '../components/PhoneHardwareVisual';
import { Smartphone } from '../types/smartphone';
import { formatPkr, getPositivePrice, getPrimaryVariantIndex } from '../utils/formatters';

interface PhoneDetailPageProps {
  phone: Smartphone;
  allPhones: Smartphone[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string) => void;
}

export function PhoneDetailPage({
  phone,
  allPhones,
  compareIds,
  onToggleCompare,
  onNavigate,
}: PhoneDetailPageProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(() =>
    getPrimaryVariantIndex(phone)
  );
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [showColorPreview, setShowColorPreview] = useState(false);

  const activeVariant = phone.variants[selectedVariantIdx] ?? phone.variants[0];
  const activeColor = phone.colors[selectedColorIdx] ?? phone.colors[0];
  const isCompared = compareIds.includes(phone.id);

  // Pick a relevant default rival for quick 1-click head-to-head comparison
  const rivalPhone =
    allPhones.find(
      (p) =>
        p.id !== phone.id &&
        Math.abs(p.pricePkr - phone.pricePkr) <= Math.max(40000, phone.pricePkr * 0.35)
    ) ?? allPhones.find((p) => p.id !== phone.id);

  const relatedPhones = allPhones
    .filter((p) => p.id !== phone.id)
    .sort((a, b) => {
      const aSameBrand = a.brandSlug === phone.brandSlug ? 0 : 1;
      const bSameBrand = b.brandSlug === phone.brandSlug ? 0 : 1;
      if (aSameBrand !== bSameBrand) return aSameBrand - bSameBrand;
      return Math.abs(a.pricePkr - phone.pricePkr) - Math.abs(b.pricePkr - phone.pricePkr);
    })
    .slice(0, 3);

  const specSections = [
    {
      title: 'Display',
      rows: [
        { label: 'Screen Size', value: `${phone.specs.display.sizeInches} inches` },
        { label: 'Panel Type', value: phone.specs.display.type },
        { label: 'Resolution', value: phone.specs.display.resolution },
        { label: 'Refresh Rate', value: `${phone.specs.display.refreshRateHz} Hz` },
        { label: 'Peak Brightness', value: `${phone.specs.display.peakBrightnessNits} nits` },
        { label: 'Glass Protection', value: phone.specs.display.protection },
      ],
    },
    {
      title: 'Performance & Memory',
      rows: [
        { label: 'Chipset', value: phone.specs.performance.chipset },
        { label: 'CPU', value: phone.specs.performance.cpu },
        { label: 'GPU', value: phone.specs.performance.gpu },
        { label: 'Operating System', value: phone.specs.performance.os },
        { label: 'RAM Options', value: `${phone.specs.memory.ramOptionsGb.join(' / ')} GB` },
        { label: 'Internal Storage', value: `${phone.specs.memory.storageOptionsGb.join(' / ')} GB (${phone.specs.memory.storageType})` },
        { label: 'Memory Card Slot', value: phone.specs.memory.cardSlot },
        ...(phone.specs.performance.antutuScore
          ? [{ label: 'AnTuTu Benchmark (v10)', value: new Intl.NumberFormat('en-PK').format(phone.specs.performance.antutuScore) }]
          : []),
      ],
    },
    {
      title: 'Camera System',
      rows: [
        { label: 'Primary Sensor', value: `${phone.specs.camera.mainMp} MP` },
        { label: 'Rear Camera Setup', value: phone.specs.camera.rearSetup },
        { label: 'Camera Features', value: phone.specs.camera.rearFeatures },
        { label: 'Rear Video Recording', value: phone.specs.camera.video },
        { label: 'Front Selfie Camera', value: `${phone.specs.camera.frontMp} MP — ${phone.specs.camera.frontDetails}` },
      ],
    },
    {
      title: 'Battery & Charging',
      rows: [
        { label: 'Battery Capacity', value: `${phone.specs.battery.capacityMah} mAh` },
        { label: 'Wired Charging', value: `${phone.specs.battery.wiredChargingW}W` },
        {
          label: 'Wireless Charging',
          value: phone.specs.battery.wirelessChargingW ? `${phone.specs.battery.wirelessChargingW}W` : 'Not Supported',
        },
        { label: 'Charging Benchmark', value: phone.specs.battery.chargingNote },
      ],
    },
    {
      title: 'Connectivity & Body',
      rows: [
        { label: 'Network Support', value: phone.specs.connectivity.network },
        { label: 'SIM Configuration', value: phone.specs.connectivity.sim },
        { label: 'Wi-Fi / Bluetooth', value: `${phone.specs.connectivity.wifi} · Bluetooth ${phone.specs.connectivity.bluetooth}` },
        { label: 'USB Port', value: phone.specs.connectivity.usb },
        { label: 'NFC', value: phone.specs.connectivity.nfc ? 'Yes' : 'No' },
        { label: 'Dimensions & Weight', value: `${phone.specs.build.dimensionsMm} mm · ${phone.specs.build.weightG} g` },
        { label: 'Build & Ingress Rating', value: `${phone.specs.build.materials} (${phone.specs.build.ipRating})` },
        { label: 'Biometrics', value: phone.specs.build.biometrics },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#475569] flex items-center gap-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#0F172A] inline-flex items-center min-h-[44px] px-1"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/brand/${phone.brandSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/brand/${phone.brandSlug}`);
            }}
            className="hover:text-[#0F172A] inline-flex items-center min-h-[44px] px-1"
          >
            {phone.brand}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-medium">{phone.model}</span>
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('/phones')}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer rounded-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Catalog
        </button>
      </div>

      {/* Top Contiguous Overview Module */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Hardware Gallery */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F1F5F9] border border-[#E2E8F0]">
              <PhoneHardwareVisual
                phone={phone}
                selectedHex={activeColor?.hex}
                forceVector={showColorPreview}
              />
            </div>

            {/* Colorway Selector with 44x44px hit targets */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#475569]">
                Finish: <span className="font-medium text-[#0F172A]">{activeColor?.name}</span>
              </div>
              <div className="flex items-center gap-0.5">
                {phone.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => {
                      setSelectedColorIdx(idx);
                      if (phone.imageUrl && idx > 0) {
                        setShowColorPreview(true);
                      } else {
                        setShowColorPreview(false);
                      }
                    }}
                    title={color.name}
                    aria-label={`Select ${color.name} finish`}
                    aria-pressed={selectedColorIdx === idx}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full cursor-pointer"
                  >
                    <span
                      className={`w-6 h-6 rounded-full border transition-transform ${
                        selectedColorIdx === idx
                          ? 'ring-2 ring-offset-2 ring-[#047857] border-[#0F172A] scale-105'
                          : 'border-[#CBD5E1] hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Contiguous Summary & Pricing Module */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-2">
              <span className="font-semibold text-[#047857]">{phone.brand}</span>
              <span aria-hidden="true">·</span>
              <span>Released {phone.releaseDate}</span>
              <span aria-hidden="true">·</span>
              <span>{phone.specs.connectivity.network}</span>
              <span aria-hidden="true">·</span>
              <span>{phone.ptaStatus}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              {phone.brand} {phone.model}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {phone.summary}
            </p>

            {/* PKR Pricing Box */}
            <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
              {(() => {
                const displayNonPta = getPositivePrice(
                  activeVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr
                );
                return (
                  <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                    <div>
                      <span className="block text-xs text-[#475569]">Official Pakistan Price ({phone.ptaStatus})</span>
                      <span className="font-mono tabular-nums text-3xl font-bold text-[#0F172A]">
                        {formatPkr(activeVariant?.pricePkr ?? phone.pricePkr)}
                      </span>
                    </div>

                    {displayNonPta !== undefined && (
                      <div>
                        <span className="block text-xs text-[#475569]">Non-PTA Factory Unlocked</span>
                        <span className="font-mono tabular-nums text-xl font-semibold text-[#475569]">
                          {formatPkr(displayNonPta)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="mt-2.5 flex items-center gap-2 text-xs text-[#475569]">
                <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" />
                <span>{phone.warranty}</span>
              </div>
            </div>

            {/* Storage / RAM Variant Picker */}
            {phone.variants.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-medium text-[#475569] mb-2">
                  RAM &amp; Storage Configuration
                </div>
                <div className="flex flex-wrap gap-2">
                  {phone.variants.map((variant, idx) => (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      aria-pressed={selectedVariantIdx === idx}
                      className={`px-4 min-h-[44px] text-xs font-mono tabular-nums font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selectedVariantIdx === idx
                          ? 'bg-[#0F172A] border-[#0F172A] text-white'
                          : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]'
                      }`}
                    >
                      {variant.label} — {formatPkr(variant.pricePkr)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleCompare(phone.id)}
                aria-pressed={isCompared}
                className={`inline-flex items-center gap-2 px-5 min-h-[44px] text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCompared
                    ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                    : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
                }`}
              >
                {isCompared ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Comparison
                  </>
                ) : (
                  <>
                    <ArrowLeftRight className="w-4 h-4" />
                    Add to Compare
                  </>
                )}
              </button>

              {rivalPhone && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/compare/${phone.slug}-vs-${rivalPhone.slug}`)}
                  className="inline-flex items-center gap-2 px-4 min-h-[44px] text-sm font-medium text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Compare vs {rivalPhone.model}
                </button>
              )}
            </div>

            {/* 4-Metric Key Hardware Strip */}
            <dl className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <dt className="text-xs text-[#475569]">Display</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.display.sizeInches}&quot; · {phone.specs.display.refreshRateHz}Hz
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Main Camera</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.camera.mainMp} MP
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Battery</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.battery.capacityMah} mAh
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569]">Charging</dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] mt-0.5">
                  {phone.specs.battery.wiredChargingW}W Wired
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Detailed Specification Tables */}
      <section className="mt-10">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Full Technical Specifications
          </h2>
          <span className="text-xs text-[#475569] font-mono tabular-nums">
            Updated {phone.updatedAt}
          </span>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden divide-y divide-[#E2E8F0]">
          {specSections.map((section) => (
            <div key={section.title} className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-3 bg-[#F8F9FA] px-5 py-4 border-b md:border-b-0 md:border-r border-[#E2E8F0]">
                <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                  {section.title}
                </h3>
              </div>
              <div className="md:col-span-9 divide-y divide-[#F1F5F9]">
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 gap-1 sm:gap-4"
                  >
                    <div className="sm:col-span-4 text-xs sm:text-sm text-[#475569]">
                      {row.label}
                    </div>
                    <div className="sm:col-span-8 text-sm font-medium text-[#0F172A] tabular-nums">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Smartphones */}
      {relatedPhones.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
            Similar Smartphones in Pakistan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPhones.map((item) => (
              <PhoneCard
                key={item.id}
                phone={item}
                isCompared={compareIds.includes(item.id)}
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
