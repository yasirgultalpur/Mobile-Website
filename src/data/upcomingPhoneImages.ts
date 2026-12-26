import { buildResponsiveWebpSrcSet } from '../components/PhoneHardwareVisual';
import { UpcomingPhone } from '../types/smartphone';

export interface UpcomingPhoneImageMeta {
  url: string;
  srcSet?: string;
  isAiGenerated: boolean;
  label: 'AI Concept Render' | 'Concept Render' | 'Unofficial Render' | 'Official Render';
  disclaimer: string;
}

const AI_CONCEPT_RENDERS: Record<string, string> = {
  'upcoming-samsung-galaxy-s27-ultra':
    '/src/assets/images/concept_galaxy_s27_ultra_1797420975126.webp',
  'upcoming-samsung-galaxy-z-fold8':
    '/src/assets/images/concept_galaxy_z_fold8_1797420976467.webp',
  'upcoming-apple-iphone-19-pro-max':
    '/src/assets/images/concept_iphone_19_pro_max_1797420977295.webp',
  'upcoming-google-pixel-11-pro-xl':
    '/src/assets/images/concept_pixel_11_pro_xl_1797420975947.webp',
  'upcoming-xiaomi-18-ultra':
    '/src/assets/images/concept_xiaomi_18_ultra_1797420977707.webp',
  'upcoming-nothing-phone-5':
    '/src/assets/images/concept_nothing_phone_5_1797420978880.webp',
  'upcoming-redmi-note-18':
    '/src/assets/images/redmi_note_18_concept_1798104855373.jpg',
  'upcoming-redmi-note-18-pro':
    '/src/assets/images/redmi_note_18_pro_concept_1798104854395.jpg',
  'upcoming-redmi-note-18-pro-max':
    '/src/assets/images/redmi_note_18_pro_max_concept_1798104929648.jpg',
};

export function resolveUpcomingSlugFromId(id: string): string {
  return id.replace(/^upcoming-/, '').toLowerCase();
}

export function getUpcomingPhoneImageMeta(
  phone: Pick<UpcomingPhone, 'id' | 'brand' | 'model' | 'expectedImageUrl' | 'expectedImageLabel'>
): UpcomingPhoneImageMeta {
  const aiUrl = AI_CONCEPT_RENDERS[phone.id];
  if (aiUrl) {
    return {
      url: aiUrl,
      srcSet: buildResponsiveWebpSrcSet(aiUrl),
      isAiGenerated: true,
      label: 'AI Concept Render',
      disclaimer: `Illustrative AI concept render for ${phone.brand} ${phone.model}; not an official press image.`,
    };
  }

  const fallbackSvgUrl = `/upcoming-renders/${resolveUpcomingSlugFromId(phone.id)}.svg`;
  const url = phone.expectedImageUrl || fallbackSvgUrl;
  const srcSet = buildResponsiveWebpSrcSet(url);
  const label = phone.expectedImageLabel ?? 'Concept Render';

  return {
    url,
    ...(srcSet ? { srcSet } : {}),
    isAiGenerated: false,
    label,
    disclaimer: `Illustrative pre-launch concept render for ${phone.brand} ${phone.model}; final retail design may differ.`,
  };
}
