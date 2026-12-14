import { useEffect, useMemo, useState } from 'react';
import { MEDIA_UPDATED_EVENT, imageMediaRepository } from '../services/imageMediaRepository';
import { Smartphone } from '../types/smartphone';

interface PhoneHardwareVisualProps {
  phone: Smartphone;
  selectedHex?: string;
  fitMode?: 'auto' | 'contain';
  className?: string;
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
  fitMode = 'auto',
  className = '',
}: PhoneHardwareVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [mediaVersion, setMediaVersion] = useState(0);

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

  const showImage = Boolean(safeImageUrl) && !imgFailed;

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
      className={`relative w-full h-full flex items-center justify-center ${
        fitMode === 'contain' ? 'bg-white p-2' : '[background:var(--ds-card-stage)] p-4'
      } ${className}`}
      aria-label={`${phone.brand} ${phone.model} image unavailable`}
    />
  );
}
