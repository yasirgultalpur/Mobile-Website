import { ExternalLink, Maximize2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MEDIA_UPDATED_EVENT, imageMediaRepository } from '../services/imageMediaRepository';
import { ImageViewAngle, PhoneImageAsset, Smartphone } from '../types/smartphone';
import { PhoneHardwareVisual, buildResponsiveWebpSrcSet } from './PhoneHardwareVisual';

interface PhoneGalleryProps {
  phone: Smartphone;
  selectedColorIdx: number;
  onSelectColor: (index: number) => void;
}

const VIEW_ANGLE_LABELS: Record<ImageViewAngle, string> = {
  hero: 'Hero View',
  front: 'Front View',
  rear: 'Rear Camera',
  side: 'Side Profile',
  'color-variant': 'Color Variant',
};

export function PhoneGallery({
  phone,
  selectedColorIdx,
  onSelectColor,
}: PhoneGalleryProps) {
  const [mediaVersion, setMediaVersion] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [activeSlideMode, setActiveSlideMode] = useState<'photo' | 'finish'>('photo');
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const refresh = () => setMediaVersion((v) => v + 1);
    window.addEventListener(MEDIA_UPDATED_EVENT, refresh);
    return () => window.removeEventListener(MEDIA_UPDATED_EVENT, refresh);
  }, []);

  const approvedAssets: PhoneImageAsset[] = useMemo(() => {
    void mediaVersion;
    return imageMediaRepository.getApprovedGalleryAssets(phone);
  }, [phone, mediaVersion]);

  const workingAssets = useMemo(
    () => approvedAssets.filter((asset) => !failedUrls[asset.url]),
    [approvedAssets, failedUrls]
  );

  useEffect(() => {
    setFailedUrls({});
    setLightboxOpen(false);
    if (workingAssets.length > 0) {
      setActiveSlideMode('photo');
      setSelectedAssetId(workingAssets[0].assetId);
    } else {
      setActiveSlideMode('finish');
      setSelectedAssetId(null);
    }
    // Reset cleanly when switching smartphones or primary image
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone.id, phone.imageUrl]);

  useEffect(() => {
    if (workingAssets.length > 0 && !selectedAssetId && activeSlideMode === 'photo') {
      setSelectedAssetId(workingAssets[0].assetId);
    }
  }, [workingAssets, selectedAssetId, activeSlideMode]);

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

  const activeColor = phone.colors[selectedColorIdx] ?? phone.colors[0];
  const activeAsset =
    workingAssets.find((a) => a.assetId === selectedAssetId) ?? workingAssets[0] ?? null;
  const showingPhoto = activeSlideMode === 'photo' && activeAsset !== null;
  const isLocalStudioPhoto = Boolean(activeAsset?.url.startsWith('/src/assets/images/'));

  const handleSelectSwatch = (idx: number) => {
    onSelectColor(idx);
    const chosenColor = phone.colors[idx]?.name.trim().toLowerCase();
    if (chosenColor && workingAssets.length > 0) {
      const matchingPhoto = workingAssets.find(
        (asset) => asset.colorName?.trim().toLowerCase() === chosenColor
      );
      if (matchingPhoto) {
        setSelectedAssetId(matchingPhoto.assetId);
        setActiveSlideMode('photo');
        return;
      }
    }
    setActiveSlideMode('finish');
  };

  return (
    <div>
      {/* Main 4:3 Visual Stage */}
      <div
        className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E2E8F0] ${
          showingPhoto && !isLocalStudioPhoto ? 'bg-white' : 'bg-[#F1F5F9]'
        }`}
      >
        {showingPhoto && activeAsset ? (
          <>
            <img
              src={activeAsset.url}
              srcSet={buildResponsiveWebpSrcSet(activeAsset.url)}
              sizes="(max-width: 1024px) 100vw, 480px"
              width={activeAsset.width ?? 960}
              height={activeAsset.height ?? 717}
              alt={`${phone.brand} ${phone.model} ${VIEW_ANGLE_LABELS[activeAsset.viewAngle]}${
                activeAsset.colorName ? ` in ${activeAsset.colorName}` : ''
              }`}
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
              onError={() => {
                const failedUrl = activeAsset.url;
                setFailedUrls((prev) => ({ ...prev, [failedUrl]: true }));
                const fallbackNext = workingAssets.find((a) => a.url !== failedUrl);
                if (fallbackNext) {
                  setSelectedAssetId(fallbackNext.assetId);
                } else {
                  setActiveSlideMode('finish');
                }
              }}
              className={`w-full h-full ${
                isLocalStudioPhoto ? 'object-cover object-center' : 'object-contain object-center p-4'
              }`}
            />
            <button
              ref={zoomTriggerRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect larger view of ${phone.brand} ${phone.model}`}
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
        {workingAssets.map((asset) => {
          const isSelectedAsset = showingPhoto && activeAsset?.assetId === asset.assetId;
          const isLocalThumb = asset.url.startsWith('/src/assets/images/');
          return (
            <button
              key={asset.assetId}
              type="button"
              onClick={() => {
                setSelectedAssetId(asset.assetId);
                setActiveSlideMode('photo');
                if (asset.colorName) {
                  const matchIdx = phone.colors.findIndex(
                    (c) => c.name.trim().toLowerCase() === asset.colorName!.trim().toLowerCase()
                  );
                  if (matchIdx >= 0) onSelectColor(matchIdx);
                }
              }}
              aria-pressed={isSelectedAsset}
              aria-label={`View ${VIEW_ANGLE_LABELS[asset.viewAngle]}${
                asset.colorName ? ` (${asset.colorName})` : ''
              }`}
              title={`${VIEW_ANGLE_LABELS[asset.viewAngle]}${
                asset.colorName ? ` · ${asset.colorName}` : ''
              }`}
              className={`relative w-20 h-16 rounded-lg overflow-hidden border shrink-0 cursor-pointer transition-colors ${
                isLocalThumb ? 'bg-[#F1F5F9]' : 'bg-white'
              } ${
                isSelectedAsset
                  ? 'border-[#047857] ring-2 ring-[#047857]/25'
                  : 'border-[#CBD5E1] hover:border-[#0F172A]'
              }`}
            >
              <img
                src={asset.url}
                srcSet={buildResponsiveWebpSrcSet(asset.url)}
                sizes="80px"
                width={80}
                height={64}
                alt={`${phone.model} ${VIEW_ANGLE_LABELS[asset.viewAngle]}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() =>
                  setFailedUrls((prev) => ({
                    ...prev,
                    [asset.url]: true,
                  }))
                }
                className={`w-full h-full ${
                  isLocalThumb ? 'object-cover' : 'object-contain p-1.5'
                }`}
              />
              <span className="sr-only">{VIEW_ANGLE_LABELS[asset.viewAngle]}</span>
            </button>
          );
        })}

        {phone.colors.map((color, idx) => {
          const isActiveFinish = !showingPhoto && selectedColorIdx === idx;
          return (
            <button
              key={`${color.name}-${color.hex}-${idx}`}
              type="button"
              onClick={() => {
                onSelectColor(idx);
                setActiveSlideMode('finish');
              }}
              aria-pressed={isActiveFinish}
              aria-label={`Preview ${color.name} hardware finish`}
              title={`${color.name} finish`}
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

      {/* Subtle Attribution / Availability Caption */}
      <div className="mt-2 text-[11px] text-[#475569] flex flex-wrap items-center justify-between gap-2">
        {showingPhoto && activeAsset ? (
          <span>
            {VIEW_ANGLE_LABELS[activeAsset.viewAngle]} · Source: {activeAsset.attribution}
          </span>
        ) : (
          <span>
            {workingAssets.length === 0
              ? 'Official product photography pending verification — showing calibrated hardware spec render'
              : `Finish render · ${activeColor?.name ?? 'Standard'}`}
          </span>
        )}
        {showingPhoto && activeAsset?.sourcePageUrl && (
          <a
            href={activeAsset.sourcePageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#047857] hover:underline font-medium"
          >
            Official Source
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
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
              onClick={() => handleSelectSwatch(idx)}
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
      {lightboxOpen && showingPhoto && activeAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${phone.brand} ${phone.model} enlarged product view`}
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
              <div className="min-w-0">
                <span className="font-display text-sm font-semibold text-[#0F172A] block truncate">
                  {phone.brand} {phone.model} · {VIEW_ANGLE_LABELS[activeAsset.viewAngle]}
                  {activeAsset.colorName ? ` (${activeAsset.colorName})` : ''}
                </span>
                <span className="text-[11px] text-[#475569] block truncate">
                  Source: {activeAsset.attribution} · {activeAsset.permissionNote}
                </span>
              </div>
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  window.requestAnimationFrame(() => zoomTriggerRef.current?.focus());
                }}
                aria-label="Close enlarged view"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div
              className={`aspect-[4/3] w-full flex items-center justify-center ${
                isLocalStudioPhoto ? 'bg-[#F1F5F9]' : 'bg-white p-6'
              }`}
            >
              <img
                src={activeAsset.url}
                srcSet={buildResponsiveWebpSrcSet(activeAsset.url)}
                sizes="(max-width: 768px) 100vw, 768px"
                alt={`${phone.brand} ${phone.model} enlarged ${VIEW_ANGLE_LABELS[activeAsset.viewAngle]}`}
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
