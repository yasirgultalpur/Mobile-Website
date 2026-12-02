import { Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Smartphone } from '../types/smartphone';
import { sanitizeImageUrl } from '../utils/formatters';
import { PhoneHardwareVisual } from './PhoneHardwareVisual';

interface PhoneGalleryProps {
  phone: Smartphone;
  selectedColorIdx: number;
  onSelectColor: (index: number) => void;
}

export function PhoneGallery({
  phone,
  selectedColorIdx,
  onSelectColor,
}: PhoneGalleryProps) {
  const safeImageUrl = sanitizeImageUrl(phone.imageUrl);
  const [imageFailed, setImageFailed] = useState(false);
  const [viewMode, setViewMode] = useState<'studio' | 'finish'>(() =>
    safeImageUrl ? 'studio' : 'finish'
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setImageFailed(false);
    setViewMode(safeImageUrl ? 'studio' : 'finish');
    setLightboxOpen(false);
  }, [phone.id, safeImageUrl]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const frame = window.requestAnimationFrame(() => {
      lightboxCloseRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxOpen(false);
        window.requestAnimationFrame(() => zoomTriggerRef.current?.focus());
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  const hasStudioPhoto = Boolean(safeImageUrl) && !imageFailed;
  const activeColor = phone.colors[selectedColorIdx] ?? phone.colors[0];
  const showingStudio = hasStudioPhoto && viewMode === 'studio';

  return (
    <div>
      {/* Main 4:3 Visual Stage */}
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F1F5F9] border border-[#E2E8F0]">
        {showingStudio && safeImageUrl ? (
          <>
            <img
              src={safeImageUrl}
              alt={`${phone.brand} ${phone.model} studio view`}
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
              onError={() => {
                setImageFailed(true);
                setViewMode('finish');
              }}
              className="w-full h-full object-cover object-center"
            />
            <button
              ref={zoomTriggerRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect larger studio view of ${phone.brand} ${phone.model}`}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg bg-white/95 hover:bg-white text-[#0F172A] border border-[#E2E8F0] text-xs font-medium shadow-sm cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Expand
            </button>
          </>
        ) : (
          <PhoneHardwareVisual
            phone={phone}
            selectedHex={activeColor?.hex}
            forceVector
          />
        )}
      </div>

      {/* Interactive Gallery Thumbnails Strip */}
      <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
        {hasStudioPhoto && safeImageUrl && (
          <button
            type="button"
            onClick={() => setViewMode('studio')}
            aria-pressed={showingStudio}
            aria-label="View official studio photo"
            className={`relative w-20 h-16 rounded-lg overflow-hidden border bg-[#F1F5F9] shrink-0 cursor-pointer transition-colors ${
              showingStudio
                ? 'border-[#047857] ring-2 ring-[#047857]/25'
                : 'border-[#CBD5E1] hover:border-[#0F172A]'
            }`}
          >
            <img
              src={safeImageUrl}
              alt={`${phone.model} studio thumbnail`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => {
                setImageFailed(true);
                setViewMode('finish');
              }}
              className="w-full h-full object-cover"
            />
          </button>
        )}

        {phone.colors.map((color, idx) => {
          const isActiveFinish = !showingStudio && selectedColorIdx === idx;
          return (
            <button
              key={`${color.name}-${color.hex}-${idx}`}
              type="button"
              onClick={() => {
                onSelectColor(idx);
                setViewMode('finish');
              }}
              aria-pressed={isActiveFinish}
              aria-label={`View ${color.name} finish`}
              title={color.name}
              className={`w-20 h-16 rounded-lg border bg-[#F8F9FA] shrink-0 cursor-pointer flex flex-col items-center justify-center gap-1 px-1.5 transition-colors ${
                isActiveFinish
                  ? 'border-[#047857] ring-2 ring-[#047857]/25 bg-white'
                  : 'border-[#CBD5E1] hover:border-[#0F172A]'
              }`}
            >
              <span
                className="w-6 h-6 rounded-full border border-[#0F172A]/20 shrink-0"
                style={{ backgroundColor: color.hex }}
              />
              <span className="text-[10px] font-medium text-[#334155] truncate max-w-full">
                {color.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Colorway Swatches & View Switch */}
      <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-[#475569]">
          Finish:{' '}
          <span className="font-medium text-[#0F172A]">
            {activeColor?.name ?? 'Standard'}
          </span>
          {phone.colors.length > 1 && (
            <span className="text-[#64748B] ml-1.5 font-mono tabular-nums">
              ({selectedColorIdx + 1}/{phone.colors.length})
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5">
          {phone.colors.map((color, idx) => (
            <button
              key={`swatch-${color.name}-${idx}`}
              type="button"
              onClick={() => {
                onSelectColor(idx);
                if (hasStudioPhoto && idx === 0 && viewMode === 'studio') {
                  setViewMode('studio');
                } else {
                  setViewMode('finish');
                }
              }}
              title={color.name}
              aria-label={`Select ${color.name} colorway`}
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

      {/* Studio Photo Lightbox */}
      {lightboxOpen && hasStudioPhoto && safeImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${phone.brand} ${phone.model} enlarged studio view`}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxOpen(false);
              window.requestAnimationFrame(() => zoomTriggerRef.current?.focus());
            }
          }}
        >
          <div className="relative bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E2E8F0]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0]">
              <span className="font-display text-sm font-semibold text-[#0F172A]">
                {phone.brand} {phone.model}
              </span>
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  window.requestAnimationFrame(() => zoomTriggerRef.current?.focus());
                }}
                aria-label="Close enlarged view"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F1F5F9] aspect-[4/3] w-full flex items-center justify-center">
              <img
                src={safeImageUrl}
                alt={`${phone.brand} ${phone.model} enlarged studio photo`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
