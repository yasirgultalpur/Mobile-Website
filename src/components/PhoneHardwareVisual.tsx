import { useEffect, useId, useMemo, useState } from 'react';
import { MEDIA_UPDATED_EVENT, imageMediaRepository } from '../services/imageMediaRepository';
import { Smartphone } from '../types/smartphone';

interface PhoneHardwareVisualProps {
  phone: Smartphone;
  selectedHex?: string;
  forceVector?: boolean;
  fitMode?: 'auto' | 'contain';
  className?: string;
}

function getShortPanelLabel(displayType: string): string {
  const upper = displayType.toUpperCase();
  if (upper.includes('IPS LCD') || upper.includes('LCD')) return 'IPS LCD';
  if (upper.includes('AMOLED')) return 'AMOLED';
  if (upper.includes('OLED')) return 'OLED';
  return 'HD+';
}

export function buildResponsiveWebpSrcSet(imageUrl: string): string | undefined {
  if (!imageUrl.startsWith('/src/assets/images/') || !imageUrl.endsWith('.webp')) {
    return undefined;
  }
  const small = imageUrl.replace(/\.webp$/, '-480w.webp');
  return `${small} 480w, ${imageUrl} 960w`;
}

export function PhoneHardwareVisual({
  phone,
  selectedHex,
  forceVector = false,
  fitMode = 'auto',
  className = '',
}: PhoneHardwareVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [mediaVersion, setMediaVersion] = useState(0);
  const uid = useId().replace(/:/g, '');
  const screenGradId = `screen-${uid}`;
  const shineGradId = `shine-${uid}`;

  useEffect(() => {
    const refresh = () => setMediaVersion((v) => v + 1);
    window.addEventListener(MEDIA_UPDATED_EVENT, refresh);
    return () => window.removeEventListener(MEDIA_UPDATED_EVENT, refresh);
  }, []);

  const matchedColorName = useMemo(() => {
    if (!selectedHex) return undefined;
    const normalizedHex = selectedHex.trim().toLowerCase();
    return phone.colors.find((c) => c.hex.trim().toLowerCase() === normalizedHex)?.name;
  }, [phone.colors, selectedHex]);

  const safeImageUrl = useMemo(() => {
    void mediaVersion;
    return imageMediaRepository.getPrimaryProductImageUrl(phone, matchedColorName);
  }, [phone, matchedColorName, mediaVersion]);

  useEffect(() => {
    setImgFailed(false);
  }, [safeImageUrl]);

  const bodyColor = selectedHex ?? phone.colors[0]?.hex ?? '#334155';
  const showImage = Boolean(safeImageUrl) && !imgFailed && !forceVector;
  const panelLabel = getShortPanelLabel(phone.specs.display.type);

  if (showImage && safeImageUrl) {
    const isLocalStudio = safeImageUrl.startsWith('/src/assets/images/');
    const useContain = fitMode === 'contain' || !isLocalStudio;
    const srcSet = buildResponsiveWebpSrcSet(safeImageUrl);
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${
          isLocalStudio && fitMode !== 'contain'
            ? '[background:var(--ds-card-stage)]'
            : fitMode === 'contain'
              ? 'bg-white'
              : '[background:var(--ds-card-stage)] p-1.5'
        } ${className}`}
      >
        <img
          src={safeImageUrl}
          srcSet={srcSet}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          width={960}
          height={717}
          alt={`${phone.brand} ${phone.model}${matchedColorName ? ` in ${matchedColorName}` : ''} official product photo`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            useContain
              ? fitMode === 'contain'
                ? 'object-contain object-center p-1'
                : 'object-contain object-center p-3 rounded-lg bg-white'
              : 'object-cover object-center'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center [background:var(--ds-card-stage)] ${
        fitMode === 'contain' ? 'p-1.5' : 'p-4'
      } select-none ${className}`}
      aria-label={`${phone.brand} ${phone.model} hardware render`}
    >
      <svg
        viewBox="0 0 280 220"
        className="w-full h-full max-h-[220px] drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)]"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={screenGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#070C1C" />
            <stop offset="52%" stopColor="#16234D" />
            <stop offset="100%" stopColor="var(--ds-accent)" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={shineGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Front Display Chassis (slightly behind on left) */}
        <g transform="translate(52, 22)">
          <rect
            x="0"
            y="0"
            width="86"
            height="176"
            rx={phone.brand === 'Samsung' && phone.model.includes('Ultra') ? 6 : 15}
            fill="#1E293B"
            stroke="#475569"
            strokeWidth="1.5"
          />
          <rect
            x="3.5"
            y="3.5"
            width="79"
            height="169"
            rx={phone.brand === 'Samsung' && phone.model.includes('Ultra') ? 4 : 12}
            fill={`url(#${screenGradId})`}
          />
          {phone.curvedDisplay && (
            <rect
              x="3.5"
              y="3.5"
              width="79"
              height="169"
              rx="12"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          )}
          {phone.brand === 'Apple' ? (
            <rect x="31" y="9" width="24" height="6.5" rx="3.25" fill="#020617" />
          ) : (
            <circle cx="43" cy="11" r="2.4" fill="#020617" />
          )}
          <path
            d="M4 128 C 28 96, 56 112, 82 74 L 82 172 L 4 172 Z"
            fill="var(--ds-accent)"
            fillOpacity="0.28"
          />
          <text
            x="43"
            y="54"
            textAnchor="middle"
            fill="#F8FAFC"
            fillOpacity="0.88"
            fontSize="13"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            {phone.specs.display.refreshRateHz}Hz
          </text>
          <text
            x="43"
            y="68"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="7"
            fontFamily="DM Sans, sans-serif"
          >
            {phone.specs.display.sizeInches}&quot; {panelLabel}
          </text>
        </g>

        {/* Rear Camera & Chassis View (foreground right) */}
        <g transform="translate(128, 16)">
          <rect
            x="0"
            y="0"
            width="92"
            height="186"
            rx={phone.brand === 'Samsung' && phone.model.includes('Ultra') ? 6 : 16}
            fill={bodyColor}
            stroke="#0F172A"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <rect
            x="0"
            y="0"
            width="92"
            height="186"
            rx={phone.brand === 'Samsung' && phone.model.includes('Ultra') ? 6 : 16}
            fill={`url(#${shineGradId})`}
          />

          {phone.cameraStyle === 'pro-triangle' && (
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="42" height="44" rx="10" fill="#0F172A" fillOpacity="0.16" stroke="#FFFFFF" strokeOpacity="0.25" />
              <circle cx="13" cy="13" r="6.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
              <circle cx="13" cy="31" r="6.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
              <circle cx="30" cy="22" r="6.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
              <circle cx="30" cy="10" r="2.2" fill="#FEF3C7" />
            </g>
          )}

          {phone.cameraStyle === 'square-matrix' && (
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="42" height="44" rx="9" fill="#0F172A" fillOpacity="0.82" stroke="#FFFFFF" strokeOpacity="0.18" />
              <circle cx="13" cy="13" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.1" />
              <circle cx="29" cy="13" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.1" />
              <circle cx="13" cy="31" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.1" />
              <circle cx="29" cy="31" r="3" fill="#FEF3C7" />
            </g>
          )}

          {phone.cameraStyle === 'halo-circle' && (
            <g transform="translate(22, 14)">
              <circle cx="24" cy="24" r="23" fill="#0F172A" fillOpacity="0.88" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="19" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="0.8" />
              <circle cx="16" cy="18" r="5.5" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
              <circle cx="32" cy="18" r="5.5" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
              <circle cx="24" cy="33" r="5.5" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
            </g>
          )}

          {phone.cameraStyle === 'triple-vertical' && (
            <g transform="translate(12, 12)">
              <circle cx="10" cy="10" r="6.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
              <circle cx="10" cy="27" r="6.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
              <circle cx="10" cy="44" r="6.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
              <circle cx="24" cy="18" r="2.2" fill="#FEF3C7" />
            </g>
          )}

          {phone.cameraStyle === 'quad-vertical' && (
            <g transform="translate(10, 10)">
              <circle cx="10" cy="10" r="6.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
              <circle cx="10" cy="27" r="6.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
              <circle cx="10" cy="44" r="6.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
              <circle cx="24" cy="18" r="4" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1" />
              <circle cx="24" cy="33" r="4" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1" />
            </g>
          )}

          {phone.cameraStyle === 'pill-aura' && (
            <g transform="translate(12, 12)">
              <rect x="0" y="0" width="24" height="58" rx="12" fill="#0F172A" fillOpacity="0.82" stroke="#CBD5E1" strokeWidth="1" />
              <circle cx="12" cy="12" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
              <circle cx="12" cy="28" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
              <circle cx="12" cy="45" r="5" fill="none" stroke="#FEF3C7" strokeWidth="1.6" />
            </g>
          )}

          {phone.cameraStyle === 'dual-ring' && (
            <g transform="translate(12, 12)">
              <rect x="0" y="0" width="26" height="46" rx="8" fill="#0F172A" fillOpacity="0.16" stroke="#FFFFFF" strokeOpacity="0.28" />
              <circle cx="13" cy="13" r="7" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
              <circle cx="13" cy="33" r="7" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
            </g>
          )}

          <text
            x="46"
            y="162"
            textAnchor="middle"
            fill="#FFFFFF"
            fillOpacity="0.48"
            fontSize="8"
            fontWeight="600"
            letterSpacing="1.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {phone.brand.toUpperCase()}
          </text>
        </g>
      </svg>
    </div>
  );
}
