import { buildResponsiveWebpSrcSet } from '../components/PhoneHardwareVisual';
import { UpcomingPhone } from '../types/smartphone';

export interface UpcomingPhoneImageMeta {
  url: string;
  srcSet?: string;
  isAiGenerated: boolean;
  label: 'AI Concept — Not Official' | 'AI Concept Render' | 'Concept Render' | 'Unofficial Render' | 'Official Render';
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
  'upcoming-samsung-galaxy-s27-pro':
    '/src/assets/images/galaxy_s27_pro_concept_1798709275232.webp',
  'upcoming-google-pixel-11a':
    '/src/assets/images/pixel_11a_concept_1798709276282.webp',
  'upcoming-vivo-x500-ultra':
    '/src/assets/images/vivo_x500_ultra_concept_1798709277959.webp',
  'upcoming-realme-17-ultra':
    '/src/assets/images/realme_17_ultra_concept_1798709278091.webp',
  'upcoming-motorola-razr-flex-27':
    '/src/assets/images/razr_flex_27_concept_1798709278776.webp',
  'upcoming-tecno-pova-8-pro-5g':
    '/src/assets/images/tecno_pova_8_pro_concept_1798709278527.webp',
  'upcoming-nothing-phone-4c':
    '/src/assets/images/nothing_phone_4c_concept_1798710402546.webp',
  'upcoming-apple-iphone-18':
    '/src/assets/images/apple_iphone_18_base_concept_1798710403900.webp',
  'upcoming-apple-iphone-19-pro':
    '/src/assets/images/apple_iphone_19_pro_concept_1798710404356.webp',
  'upcoming-samsung-galaxy-s27':
    '/src/assets/images/samsung_galaxy_s27_base_concept_1798710404720.webp',
  'upcoming-samsung-galaxy-s28-ultra':
    '/src/assets/images/samsung_galaxy_s28_ultra_concept_1798710405856.webp',
  'upcoming-honor-magic9-pro-max':
    '/src/assets/images/honor_magic9_pro_max_v2_concept_1798710710531.webp',
  'upcoming-redmi-note-16':
    '/src/assets/images/redmi_note_16_concept_1798710712107.webp',
  'upcoming-redmi-note-16-pro':
    '/src/assets/images/redmi_note_16_pro_concept_1798710711723.webp',
  'upcoming-redmi-note-16-pro-plus-5g':
    '/src/assets/images/redmi_note_16_pro_plus_concept_1798710712600.webp',
  'upcoming-samsung-galaxy-a58-5g':
    '/src/assets/images/samsung_galaxy_a58_5g_concept_1798710713651.webp',
  'upcoming-xiaomi-18':
    '/src/assets/images/xiaomi_18_base_concept_1798710714183.webp',
  'upcoming-apple-iphone-18e':
    '/src/assets/images/apple_iphone_18e_concept_1798712369770.webp',
  'upcoming-apple-iphone-19':
    '/src/assets/images/apple_iphone_19_concept_1798712370631.webp',
  'upcoming-google-pixel-10a':
    '/src/assets/images/google_pixel_10a_concept_1798712371086.webp',
  'upcoming-google-pixel-11':
    '/src/assets/images/google_pixel_11_concept_1798712372804.webp',
  'upcoming-google-pixel-11-pro':
    '/src/assets/images/google_pixel_11_pro_concept_1798712373225.webp',
  'upcoming-apple-iphone-air-2':
    '/src/assets/images/apple_iphone_air_2_v2_concept_1798712526588.webp',
  'upcoming-hmd-ivalo':
    '/src/assets/images/hmd_ivalo_concept_1798712527052.webp',
  'upcoming-hmd-skyline-2':
    '/src/assets/images/hmd_skyline_2_concept_1798712527383.webp',
  'upcoming-hmd-solo-2':
    '/src/assets/images/hmd_solo_2_concept_1798712528997.webp',
  'upcoming-google-pixel-11-pro-fold':
    '/src/assets/images/google_pixel_11_pro_fold_v2_concept_1798713710872.webp',
  'upcoming-honor-500-pro':
    '/src/assets/images/honor_500_pro_v2_concept_1798713711290.webp',
  'upcoming-honor-magic-v5':
    '/src/assets/images/honor_magic_v5_concept_1798713712635.webp',
  'upcoming-honor-magic-v7':
    '/src/assets/images/honor_magic_v7_concept_1798713713836.webp',
  'upcoming-honor-magic8':
    '/src/assets/images/honor_magic8_concept_1798713714611.webp',
  'upcoming-honor-magic8-pro':
    '/src/assets/images/honor_magic8_pro_concept_1798713714358.webp',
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
      label: 'AI Concept — Not Official',
      disclaimer: `AI Concept — Not Official. Illustrative pre-launch artwork for ${phone.brand} ${phone.model}; not the confirmed retail design.`,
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
