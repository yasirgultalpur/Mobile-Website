import { ImageSourceType, ImageViewAngle, PhoneImageAsset, Smartphone } from '../types/smartphone';
import { sanitizeImageUrl } from '../utils/formatters';

const MEDIA_STORAGE_KEY = 'specora_phone_media_v1';
export const MEDIA_UPDATED_EVENT = 'specora-media-updated';

function seedHero(
  assetId: string,
  url: string,
  sourceType: ImageSourceType,
  sourcePageUrl: string,
  attribution: string,
  permissionNote: string,
  verifiedAt = '2026-12-03',
  width?: number,
  height?: number
): PhoneImageAsset {
  return {
    assetId,
    url,
    viewAngle: 'hero',
    ...(sourcePageUrl ? { sourcePageUrl } : {}),
    sourceType,
    attribution,
    permissionNote,
    status: 'approved',
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
    verifiedAt,
  };
}

function seedColor(
  assetId: string,
  colorName: string,
  url: string,
  sourceType: ImageSourceType,
  sourcePageUrl: string,
  attribution: string,
  permissionNote: string,
  viewAngle: ImageViewAngle = 'color-variant',
  verifiedAt = '2026-12-03',
  width?: number,
  height?: number
): PhoneImageAsset {
  return {
    assetId,
    url,
    viewAngle,
    colorName,
    ...(sourcePageUrl ? { sourcePageUrl } : {}),
    sourceType,
    attribution,
    permissionNote,
    status: 'approved',
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
    verifiedAt,
  };
}

function po(
  assetId: string,
  colorName: string,
  url: string,
  sourcePageUrl: string,
  viewAngle: ImageViewAngle = 'color-variant'
): PhoneImageAsset {
  return seedColor(
    assetId,
    colorName,
    url,
    'authorized-distributor',
    sourcePageUrl,
    'PriceOye Pakistan Authorized Retail',
    'Verified direct HTTPS product studio cutout',
    viewAngle
  );
}

const SEEDED_VERIFIED_MEDIA: Record<string, PhoneImageAsset[]> = {
  "samsung-galaxy-s24-ultra": [
    seedColor("seed-samsung-galaxy-s24-ultra-titanium-gray", "Titanium Gray", "/src/assets/images/phone_samsung_s24_ultra_1796114072964.webp", 'local-verified', '', "Specora Local Studio Asset", "Bundled project WebP asset (960x717, responsive 480w/960w)", "hero", '2026-12-01', 960, 717),
    po("seed-samsung-galaxy-s24-ultra-titanium-black", "Titanium Black", "https://images.priceoye.pk/samsung-galaxy-s24-ultra-pakistan-priceoye-0kp8e-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra"),
    po("seed-samsung-galaxy-s24-ultra-titanium-violet", "Titanium Violet", "https://images.priceoye.pk/samsung-galaxy-s24-ultra-pakistan-priceoye-k3tm5-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra"),
  ],
  "apple-iphone-16-pro-max": [
    seedColor("seed-apple-iphone-16-pro-max-desert-titanium", "Desert Titanium", "/src/assets/images/phone_iphone_16_pro_1796114074267.webp", 'local-verified', '', "Specora Local Studio Asset", "Bundled project WebP asset (960x717, responsive 480w/960w)", "hero", '2026-12-01', 960, 717),
    po("seed-apple-iphone-16-pro-max-natural-titanium", "Natural Titanium", "https://images.priceoye.pk/apple-iphone-16-pro-max-pakistan-priceoye-4kurn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16-pro-max"),
    po("seed-apple-iphone-16-pro-max-black-titanium", "Black Titanium", "https://images.priceoye.pk/apple-iphone-16-pro-max-pakistan-priceoye-o2qpn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16-pro-max"),
  ],
  "xiaomi-14t-pro": [
    po("seed-xiaomi-14t-pro-titan-black", "Titan Black", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-u48zd-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro"),
    seedColor("seed-xiaomi-14t-pro-titan-gray", "Titan Gray", "/src/assets/images/phone_xiaomi_14t_pro_1796114075390.webp", 'local-verified', '', "Specora Local Studio Asset", "Bundled project WebP asset (960x717, responsive 480w/960w)", "hero", '2026-12-01', 960, 717),
    po("seed-xiaomi-14t-pro-titan-blue", "Titan Blue", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-b4ov8-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro"),
  ],
  "vivo-v40-5g": [
    seedHero("seed-vivo-v40-hero", "/src/assets/images/phone_vivo_v40_1796114074830.webp", "local-verified", "", "Specora Local Studio Asset", "Bundled project WebP asset (960x717, responsive 480w/960w)", "2026-12-01", 960, 717),
    po("seed-vivo-v40-5g-moonlight-silver", "Moonlight Silver", "https://images.priceoye.pk/vivo-v40-pakistan-priceoye-15rhx-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v40"),
    po("seed-vivo-v40-5g-nebula-purple", "Nebula Purple", "https://images.priceoye.pk/vivo-v40-pakistan-priceoye-msyhd-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v40"),
  ],
  "infinix-note-40-pro": [
    seedColor("seed-infinix-note-40-pro-vintage-green", "Vintage Green", "/src/assets/images/phone_infinix_note40_pro_1796114075607.webp", 'local-verified', '', "Specora Local Studio Asset", "Bundled project WebP asset (960x717, responsive 480w/960w)", "hero", '2026-12-01', 960, 717),
    po("seed-infinix-note-40-pro-titan-gold", "Titan Gold", "https://images.priceoye.pk/infinix-note-40-pro-pakistan-priceoye-n4uwu-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-40-pro"),
  ],
  "samsung-galaxy-a55-5g": [
    po("seed-samsung-galaxy-a55-5g-awesome-iceblue", "Awesome Iceblue", "https://images.priceoye.pk/samsung-galaxy-a55-5g-pakistan-priceoye-y8qkp-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a55-5g", 'hero'),
    po("seed-samsung-galaxy-a55-5g-awesome-navy", "Awesome Navy", "https://images.priceoye.pk/samsung-galaxy-a55-5g-pakistan-priceoye-otyr1-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a55-5g"),
    po("seed-samsung-galaxy-a55-5g-awesome-lilac", "Awesome Lilac", "https://images.priceoye.pk/samsung-galaxy-a55-5g-pakistan-priceoye-5ybpv-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a55-5g"),
  ],
  "apple-iphone-15": [
    po("seed-apple-iphone-15-black", "Black", "https://images.priceoye.pk/apple-iphone-15-pakistan-priceoye-mxvta-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-15", 'hero'),
    po("seed-apple-iphone-15-blue", "Blue", "https://images.priceoye.pk/apple-iphone-15-pakistan-priceoye-e2wm8-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-15"),
    po("seed-apple-iphone-15-pink", "Pink", "https://images.priceoye.pk/apple-iphone-15-pakistan-priceoye-mue4c-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-15"),
  ],
  "xiaomi-redmi-note-13-pro": [
    po("seed-xiaomi-redmi-note-13-pro-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-13-pro-pakistan-priceoye-8zikv-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13-pro", 'hero'),
    po("seed-xiaomi-redmi-note-13-pro-forest-green", "Forest Green", "https://images.priceoye.pk/xiaomi-redmi-note-13-pro-pakistan-priceoye-yunsm-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13-pro"),
    po("seed-xiaomi-redmi-note-13-pro-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/xiaomi-redmi-note-13-pro-pakistan-priceoye-mcnm6-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13-pro"),
  ],
  "vivo-y100": [
    po("seed-vivo-y100-breeze-green", "Breeze Green", "https://images.priceoye.pk/vivo-y100-pakistan-priceoye-hi11w-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y100", 'hero'),
    po("seed-vivo-y100-crystal-black", "Crystal Black", "https://images.priceoye.pk/vivo-y100-pakistan-priceoye-felpy-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y100"),
  ],
  "oppo-reno-12f-5g": [
    po("seed-oppo-reno-12f-5g-amber-orange", "Amber Orange", "https://images.priceoye.pk/oppo-reno-12f-5g-pakistan-priceoye-6h5y8-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12f-5g", 'hero'),
    po("seed-oppo-reno-12f-5g-olive-green", "Olive Green", "https://images.priceoye.pk/oppo-reno-12f-5g-pakistan-priceoye-up4qr-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12f-5g"),
  ],
  "oppo-a3": [
    po("seed-oppo-a3-sparkle-black", "Sparkle Black", "https://images.priceoye.pk/oppo-a3-pakistan-priceoye-aiblq-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a3", 'hero'),
    po("seed-oppo-a3-starlight-white", "Starlight White", "https://images.priceoye.pk/oppo-a3-pakistan-priceoye-yjvsc-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a3"),
  ],
  "infinix-hot-50-pro-plus": [
    po("seed-infinix-hot-50-pro-plus-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-hot-50-pro-plus-pakistan-priceoye-7mekx-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro-plus", 'hero'),
    po("seed-infinix-hot-50-pro-plus-dreamy-purple", "Dreamy Purple", "https://images.priceoye.pk/infinix-hot-50-pro-plus-pakistan-priceoye-krkvs-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro-plus"),
    po("seed-infinix-hot-50-pro-plus-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-50-pro-plus-pakistan-priceoye-0z7gp-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro-plus"),
  ],
  "tecno-camon-30-pro-5g": [
    po("seed-tecno-camon-30-pro-5g-iceland-basaltic-dark", "Iceland Basaltic Dark", "https://images.priceoye.pk/tecno-camon-30-pro-5g-pakistan-priceoye-opnl3-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30-pro-5g", 'hero'),
    po("seed-tecno-camon-30-pro-5g-alps-snowy-silver", "Alps Snowy Silver", "https://images.priceoye.pk/tecno-camon-30-pro-5g-pakistan-priceoye-1flhc-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30-pro-5g"),
  ],
  "tecno-spark-30c": [
    po("seed-tecno-spark-30c-orbit-black", "Orbit Black", "https://images.priceoye.pk/tecno-spark-30c-pakistan-priceoye-zheaz-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30c", 'hero'),
    po("seed-tecno-spark-30c-orbit-white", "Orbit White", "https://images.priceoye.pk/tecno-spark-30c-pakistan-priceoye-uwx49-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30c"),
  ],
  "realme-13-plus-5g": [
    seedColor("seed-realme-13-plus-5g-victory-gold", "Victory Gold", "https://static2.realme.net/images/realme-13-plus-5g/specs/gold.png", "official-manufacturer", "https://www.realme.com/in/realme-13-plus-5g", "Realme Official Product CDN", "Verified direct HTTPS Realme color variant asset", "hero"),
    seedColor("seed-realme-13-plus-5g-speed-green", "Speed Green", "https://static2.realme.net/images/realme-13-plus-5g/specs/green.png", "official-manufacturer", "https://www.realme.com/in/realme-13-plus-5g", "Realme Official Product CDN", "Verified direct HTTPS Realme color variant asset"),
  ],
  "realme-c67": [
    po("seed-realme-c67-sunny-oasis", "Sunny Oasis", "https://images.priceoye.pk/realme-c67-pakistan-priceoye-5qg8f-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c67", 'hero'),
    po("seed-realme-c67-black-rock", "Black Rock", "https://images.priceoye.pk/realme-c67-pakistan-priceoye-ug90z-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c67"),
  ],
  "samsung-galaxy-s25-ultra": [
    po("seed-samsung-galaxy-s25-ultra-titanium-silverblue", "Titanium Silverblue", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-c7mzk-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra", 'hero'),
    po("seed-samsung-galaxy-s25-ultra-titanium-black", "Titanium Black", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-bbrjh-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra"),
    po("seed-samsung-galaxy-s25-ultra-titanium-gray", "Titanium Gray", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-t8bu2-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra"),
    po("seed-samsung-galaxy-s25-ultra-titanium-whitesilver", "Titanium Whitesilver", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-ra80n-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra"),
  ],
  "samsung-galaxy-a56-5g": [
    po("seed-samsung-galaxy-a56-5g-awesome-graphite", "Awesome Graphite", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-flj6a-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g", 'hero'),
    po("seed-samsung-galaxy-a56-5g-awesome-lightgray", "Awesome Lightgray", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-nigrr-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g"),
    po("seed-samsung-galaxy-a56-5g-awesome-olive", "Awesome Olive", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-j72a2-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g"),
    po("seed-samsung-galaxy-a56-5g-awesome-pink", "Awesome Pink", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-xdz17-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g"),
  ],
  "samsung-galaxy-a16": [
    po("seed-samsung-galaxy-a16-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a16-pakistan-priceoye-t80oz-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a16", 'hero'),
    po("seed-samsung-galaxy-a16-light-green", "Light Green", "https://images.priceoye.pk/samsung-galaxy-a16-pakistan-priceoye-ppyz0-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a16"),
    po("seed-samsung-galaxy-a16-gray", "Gray", "https://images.priceoye.pk/samsung-galaxy-a16-pakistan-priceoye-v7l1c-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a16"),
  ],
  "samsung-galaxy-a06": [
    po("seed-samsung-galaxy-a06-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a06-pakistan-priceoye-hvk7q-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a06", 'hero'),
    po("seed-samsung-galaxy-a06-light-blue", "Light Blue", "https://images.priceoye.pk/samsung-galaxy-a06-pakistan-priceoye-3fjzw-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a06"),
    po("seed-samsung-galaxy-a06-gold", "Gold", "https://images.priceoye.pk/samsung-galaxy-a06-pakistan-priceoye-ld45y-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a06"),
  ],
  "apple-iphone-16e": [
    po("seed-apple-iphone-16e-black", "Black", "https://images.priceoye.pk/apple-iphone-16e-pakistan-priceoye-yvkjb-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16e", 'hero'),
    po("seed-apple-iphone-16e-white", "White", "https://images.priceoye.pk/apple-iphone-16e-pakistan-priceoye-3d27e-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16e"),
  ],
  "apple-iphone-16": [
    po("seed-apple-iphone-16-ultramarine", "Ultramarine", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-93x9e-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16", 'hero'),
    po("seed-apple-iphone-16-teal", "Teal", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-1idui-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
    po("seed-apple-iphone-16-pink", "Pink", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-vkh22-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
    po("seed-apple-iphone-16-white", "White", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-uig0w-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
    po("seed-apple-iphone-16-black", "Black", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-dlnsf-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
  ],
  "xiaomi-15": [
    po("seed-xiaomi-15-black", "Black", "https://images.priceoye.pk/xiaomi-15-pakistan-priceoye-6uvis-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15", 'hero'),
    po("seed-xiaomi-15-white", "White", "https://images.priceoye.pk/xiaomi-15-pakistan-priceoye-3tz3v-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15"),
    po("seed-xiaomi-15-mint-green", "Mint Green", "https://images.priceoye.pk/xiaomi-15-pakistan-priceoye-win33-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15"),
  ],
  "redmi-note-14-pro-plus-5g": [
    po("seed-redmi-note-14-pro-plus-5g-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dcuyr-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro-plus", 'hero'),
    po("seed-redmi-note-14-pro-plus-5g-frost-blue", "Frost Blue", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-futbw-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro-plus"),
    po("seed-redmi-note-14-pro-plus-5g-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-pqiez-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro-plus"),
  ],
  "redmi-note-14-pro": [
    po("seed-redmi-note-14-pro-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-pakistan-priceoye-1o4ij-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro", 'hero'),
    po("seed-redmi-note-14-pro-aurora-purple", "Aurora Purple", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-pakistan-priceoye-ruiew-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro"),
    po("seed-redmi-note-14-pro-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-pakistan-priceoye-kw3ds-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro"),
  ],
  "redmi-note-14": [
    po("seed-redmi-note-14-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-14-pakistan-priceoye-zper5-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14", 'hero'),
    po("seed-redmi-note-14-mist-purple", "Mist Purple", "https://images.priceoye.pk/xiaomi-redmi-note-14-pakistan-priceoye-c25un-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14"),
    po("seed-redmi-note-14-lime-green", "Lime Green", "https://images.priceoye.pk/xiaomi-redmi-note-14-pakistan-priceoye-eli5s-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14"),
  ],
  "poco-x7-pro-5g": [
    po("seed-poco-x7-pro-5g-black-yellow", "Black / Yellow", "https://images.priceoye.pk/xiaomi-poco-x7-pro-pakistan-priceoye-54y5r-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x7-pro", 'hero'),
    po("seed-poco-x7-pro-5g-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/xiaomi-poco-x7-pro-pakistan-priceoye-vjkkq-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x7-pro"),
    po("seed-poco-x7-pro-5g-green", "Green", "https://images.priceoye.pk/xiaomi-poco-x7-pro-pakistan-priceoye-tt57r-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x7-pro"),
  ],
  "poco-c75": [
    po("seed-poco-c75-black", "Black", "https://images.priceoye.pk/xiaomi-poco-c75-pakistan-priceoye-neoe0-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c75", 'hero'),
    po("seed-poco-c75-gold", "Gold", "https://images.priceoye.pk/xiaomi-poco-c75-pakistan-priceoye-z87fx-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c75"),
    po("seed-poco-c75-green", "Green", "https://images.priceoye.pk/xiaomi-poco-c75-pakistan-priceoye-cey2t-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c75"),
  ],
  "vivo-v50-5g": [
    seedColor("seed-vivo-v50-5g-rose-red", "Rose Red", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1739850044979/f893bbacc6ad4d8d152e542280a43e3a.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v50", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset", "hero"),
    seedColor("seed-vivo-v50-5g-starry-night", "Starry Night", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1739850049648/2c6a933404819259b253d50189fbed4f.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v50", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset"),
    seedColor("seed-vivo-v50-5g-titanium-grey", "Titanium Grey", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1739850054680/c80e59cb3532b0240deb3c10b2576a06.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v50", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset"),
  ],
  "vivo-y29": [
    po("seed-vivo-y29-noble-brown", "Noble Brown", "https://images.priceoye.pk/vivo-y29-pakistan-priceoye-2233y-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y29", 'hero'),
    po("seed-vivo-y29-elegant-white", "Elegant White", "https://images.priceoye.pk/vivo-y29-pakistan-priceoye-atc7c-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y29"),
  ],
  "oppo-reno-13-5g": [
    po("seed-oppo-reno-13-5g-plume-white", "Plume White", "https://images.priceoye.pk/oppo-reno-13-pakistan-priceoye-7tov3-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13", 'hero'),
    po("seed-oppo-reno-13-5g-luminous-blue", "Luminous Blue", "https://images.priceoye.pk/oppo-reno-13-pakistan-priceoye-l2ny5-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13"),
  ],
  "oppo-reno-13f-5g": [
    po("seed-oppo-reno-13f-5g-plume-purple", "Plume Purple", "https://images.priceoye.pk/oppo-reno-13f-pakistan-priceoye-18dw9-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13f", 'hero'),
    po("seed-oppo-reno-13f-5g-graphite-grey", "Graphite Grey", "https://images.priceoye.pk/oppo-reno-13f-pakistan-priceoye-zgi3h-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13f"),
  ],
  "infinix-note-50-pro": [
    po("seed-infinix-note-50-pro-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-note-50-pro-pakistan-priceoye-l01ra-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50-pro", 'hero'),
    po("seed-infinix-note-50-pro-enchanted-purple", "Enchanted Purple", "https://images.priceoye.pk/infinix-note-50-pro-pakistan-priceoye-9g190-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50-pro"),
    po("seed-infinix-note-50-pro-racing-edition", "Racing Edition", "https://images.priceoye.pk/infinix-note-50-pro-pakistan-priceoye-cnwtj-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50-pro"),
  ],
  "infinix-note-50": [
    po("seed-infinix-note-50-mountain-shade", "Mountain Shade", "https://images.priceoye.pk/infinix-note-50-pakistan-priceoye-vdo4l-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50", 'hero'),
    po("seed-infinix-note-50-ruby-red", "Ruby Red", "https://images.priceoye.pk/infinix-note-50-pakistan-priceoye-kqoc6-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50"),
    po("seed-infinix-note-50-shadow-black", "Shadow Black", "https://images.priceoye.pk/infinix-note-50-pakistan-priceoye-m318o-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50"),
  ],
  "tecno-camon-40-pro": [
    po("seed-tecno-camon-40-pro-emerald-lake-green", "Emerald Lake Green", "https://images.priceoye.pk/tecno-camon-40-pro-pakistan-priceoye-wcoa0-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-pro", 'hero'),
    po("seed-tecno-camon-40-pro-galaxy-black", "Galaxy Black", "https://images.priceoye.pk/tecno-camon-40-pro-pakistan-priceoye-9ml75-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-pro"),
    po("seed-tecno-camon-40-pro-glacier-white", "Glacier White", "https://images.priceoye.pk/tecno-camon-40-pro-pakistan-priceoye-1hfqu-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-pro"),
  ],
  "tecno-camon-40": [
    po("seed-tecno-camon-40-emerald-glow-green", "Emerald Glow Green", "https://images.priceoye.pk/tecno-camon-40-pakistan-priceoye-s4dmv-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40", 'hero'),
    po("seed-tecno-camon-40-galaxy-black", "Galaxy Black", "https://images.priceoye.pk/tecno-camon-40-pakistan-priceoye-tmgyn-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40"),
    po("seed-tecno-camon-40-glacier-white", "Glacier White", "https://images.priceoye.pk/tecno-camon-40-pakistan-priceoye-w1xqa-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40"),
  ],
  "tecno-spark-30-pro": [
    po("seed-tecno-spark-30-pro-obsidian-edge", "Obsidian Edge", "https://images.priceoye.pk/tecno-spark-30-pro-pakistan-priceoye-78fry-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30-pro", 'hero'),
    po("seed-tecno-spark-30-pro-arctic-glow", "Arctic Glow", "https://images.priceoye.pk/tecno-spark-30-pro-pakistan-priceoye-ulqot-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30-pro"),
  ],
  "realme-14-pro-plus-5g": [
    seedColor("seed-realme-14-pro-plus-5g-pearl-white", "Pearl White", "https://image01.realme.net/general/20250115/1736912228515483d1ef6d376481fbccf52a9bd3c1fce.png", "official-manufacturer", "https://www.realme.com/in/realme-14-pro-plus-5g", "Realme Official Product CDN", "Verified direct HTTPS Realme color variant asset", "hero"),
    seedColor("seed-realme-14-pro-plus-5g-suede-grey", "Suede Grey", "https://image01.realme.net/general/20250115/173691224676592ceda8c0b434267a660c29241eb4d98.png", "official-manufacturer", "https://www.realme.com/in/realme-14-pro-plus-5g", "Realme Official Product CDN", "Verified direct HTTPS Realme color variant asset"),
  ],
  "realme-c75": [
    po("seed-realme-c75-lightning-gold", "Lightning Gold", "https://images.priceoye.pk/realme-c75-pakistan-priceoye-jr6z6-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75", 'hero'),
    po("seed-realme-c75-storm-black", "Storm Black", "https://images.priceoye.pk/realme-c75-pakistan-priceoye-laaii-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75"),
  ],
  "honor-x9c-5g": [
    po("seed-honor-x9c-5g-titanium-purple", "Titanium Purple", "https://images.priceoye.pk/honor-x9c-pakistan-priceoye-rqu3f-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x9c", 'hero'),
    po("seed-honor-x9c-5g-jade-cyan", "Jade Cyan", "https://images.priceoye.pk/honor-x9c-pakistan-priceoye-763f5-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x9c"),
    po("seed-honor-x9c-5g-titanium-black", "Titanium Black", "https://images.priceoye.pk/honor-x9c-pakistan-priceoye-gun55-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x9c"),
  ],
  "honor-200-lite-5g": [
    seedColor("seed-honor-200-lite-5g-starry-blue", "Starry Blue", "https://www-file.honor.com/content/dam/honor/global/specs/smartphone/honor-200-lite/honor-200-lite-blue.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-lite/spec/", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR color variant asset", "hero"),
    seedColor("seed-honor-200-lite-5g-cyan-lake", "Cyan Lake", "https://www-file.honor.com/content/dam/honor/global/specs/smartphone/honor-200-lite/honor-200-lite-cyan.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-lite/spec/", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR color variant asset"),
    seedColor("seed-honor-200-lite-5g-midnight-black", "Midnight Black", "https://www-file.honor.com/content/dam/honor/global/specs/smartphone/honor-200-lite/honor-200-lite-black.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-lite/spec/", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR color variant asset"),
  ],
  "honor-x6c": [
    po("seed-honor-x6c-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x6c-pakistan-priceoye-ebn3t-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x6c", 'hero'),
    po("seed-honor-x6c-ocean-cyan", "Ocean Cyan", "https://images.priceoye.pk/honor-x6c-pakistan-priceoye-hrksg-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x6c"),
  ],
  "motorola-edge-50-fusion": [
    seedColor("seed-motorola-edge-50-fusion-forest-blue", "Forest Blue", "https://p1-ofp.static.pub//medias/26452271467_newForest_202404120539221713183349080.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-fusion/pmipmgy39md", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero"),
    seedColor("seed-motorola-edge-50-fusion-marshmallow-blue", "Marshmallow Blue", "https://p1-ofp.static.pub//medias/26452270691_newMarshmellow_202404120538101713183198483.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-fusion/pmipmgy39md", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset"),
    seedColor("seed-motorola-edge-50-fusion-hot-pink", "Hot Pink", "https://p1-ofp.static.pub//medias/26452273490_newpink_202404120540081713183306422.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-fusion/pmipmgy39md", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset"),
  ],
  "motorola-moto-g55-5g": [
    seedColor("seed-motorola-moto-g55-5g-forest-grey", "Forest Grey", "https://p1-ofp.static.pub/medias/26663266743_forestgrey_202408220553591724408016769.png", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/moto-g/55-5g/pmipmhf39mn", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero"),
    seedColor("seed-motorola-moto-g55-5g-smoky-green", "Smoky Green", "https://p1-ofp.static.pub/medias/26663266750_smokygreen_202408220554331724408014565.png", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/moto-g/55-5g/pmipmhf39mn", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset"),
    seedColor("seed-motorola-moto-g55-5g-twilight-purple", "Twilight Purple", "https://p1-ofp.static.pub/medias/26663266755_purple_202408220554541724408013365.png", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/moto-g/55-5g/pmipmhf39mn", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset"),
  ],
  "oneplus-13": [
    seedColor("seed-oneplus-13-midnight-ocean", "Midnight Ocean", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-blue.png", "official-manufacturer", "https://www.oneplus.com/13", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero"),
    seedColor("seed-oneplus-13-black-eclipse", "Black Eclipse", "https://www.oneplus.com/content/dam/oneplus/2024/nav/13-Black.png", "official-manufacturer", "https://www.oneplus.com/13", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset"),
    seedColor("seed-oneplus-13-arctic-dawn", "Arctic Dawn", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-white.png", "official-manufacturer", "https://www.oneplus.com/13", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset"),
  ],
  "oneplus-13r": [
    seedColor("seed-oneplus-13r-nebula-noir", "Nebula Noir", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13r/specs/13R-Noir.png", "official-manufacturer", "https://www.oneplus.com/13r", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero"),
    seedColor("seed-oneplus-13r-astral-trail", "Astral Trail", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13r/specs/13R-Trail.png", "official-manufacturer", "https://www.oneplus.com/13r", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset"),
  ],
  "oneplus-nord-ce-4": [
    seedColor("seed-oneplus-nord-ce-4-dark-chrome", "Dark Chrome", "https://oasis.opstatics.com/content/dam/oasis/page/2024/in/benz/benz-black.png", "official-manufacturer", "https://www.oneplus.in/nord-ce4-5g/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero"),
    seedColor("seed-oneplus-nord-ce-4-celadon-marble", "Celadon Marble", "https://oasis.opstatics.com/content/dam/oasis/page/2024/in/benz/benz-green-v2.png", "official-manufacturer", "https://www.oneplus.in/nord-ce4-5g/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset"),
  ],
  "google-pixel-9-pro-xl": [
    seedColor("seed-google-pixel-9-pro-xl-obsidian", "Obsidian", "https://lh3.googleusercontent.com/GbybTzapkZ1zIQWcXChKTrnNcnjwTA2TRn8AIuIjeIYOsBzBlnT7RSENT81vldfPnZUlHFB_Kg4v0hDs5Ia5CABE7oYhCH3m19aN=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "hero"),
    seedColor("seed-google-pixel-9-pro-xl-porcelain", "Porcelain", "https://lh3.googleusercontent.com/Yu6rKsYmZOcOKtE5E353NyBa6-Y-iUUkHBPOo16-4eINQRfzpRD_u5VoID0FcHkNJr_6tRUvoZMm9P74cAdbdzYB_wxknSLFMg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
    seedColor("seed-google-pixel-9-pro-xl-hazel", "Hazel", "https://lh3.googleusercontent.com/thYgs2YXHTfnZa1HgocDby57Gid77sLDv2TlFfvAl8YOwxl5Sj-pjgxmUxYeLo40XDW2gtWAVL_k0G8DmGVOw_8wOPp1ibttxqM=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
    seedColor("seed-google-pixel-9-pro-xl-rose-quartz", "Rose Quartz", "https://lh3.googleusercontent.com/1tEsMxVrzQ3wpPFWzo75xSaiSI-oPLc1O15Y9CUt_xDvO4Cay6-OkQ7VTaclqGynJWs3YRhqtWIqsj1j1HkVdwLLi4kZArGfxEk=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
  ],
  "nothing-phone-3a": [
    po("seed-nothing-phone-3a-black", "Black", "https://images.priceoye.pk/nothing-phone-3a-pakistan-priceoye-vzy2o-500x500.webp", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a", 'hero'),
    po("seed-nothing-phone-3a-white", "White", "https://images.priceoye.pk/nothing-phone-3a-pakistan-priceoye-wad58-500x500.webp", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a"),
    po("seed-nothing-phone-3a-blue", "Blue", "https://images.priceoye.pk/nothing-phone-3a-pakistan-priceoye-iu49p-500x500.webp", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a"),
  ],
  "nothing-cmf-phone-1": [
    seedColor("seed-nothing-cmf-phone-1-orange", "Orange", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0059_CMF-Phone-1-Orange.png", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "hero"),
    seedColor("seed-nothing-cmf-phone-1-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0062_CMF-Phone-1-Black.png", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset"),
    seedColor("seed-nothing-cmf-phone-1-light-green", "Light Green", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0060_CMF-Phone-1-Lightgreen.png", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset"),
  ],
  "itel-s25-ultra": [
    po("seed-itel-s25-ultra-meteor-titanium", "Meteor Titanium", "https://images.priceoye.pk/itel-s25-ultra-pakistan-priceoye-o287r-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25-ultra", 'hero'),
    po("seed-itel-s25-ultra-bromo-black", "Bromo Black", "https://images.priceoye.pk/itel-s25-ultra-pakistan-priceoye-oyh5y-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25-ultra"),
    po("seed-itel-s25-ultra-komodo-ocean", "Komodo Ocean", "https://images.priceoye.pk/itel-s25-ultra-pakistan-priceoye-tet05-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25-ultra"),
  ],
  "itel-p55-plus": [
    po("seed-itel-p55-plus-royal-green", "Royal Green", "https://images.priceoye.pk/itel-p55-plus-pakistan-priceoye-f79x5-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-p55-plus", 'hero'),
  ],
  "itel-a70": [
    po("seed-itel-a70-brilliant-gold", "Brilliant Gold", "https://images.priceoye.pk/itel-a70-pakistan-priceoye-bmw5f-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a70", 'hero'),
    po("seed-itel-a70-starlish-black", "Starlish Black", "https://images.priceoye.pk/itel-a70-pakistan-priceoye-7ofbb-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a70"),
    po("seed-itel-a70-azure-blue", "Azure Blue", "https://images.priceoye.pk/itel-a70-pakistan-priceoye-uubyp-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a70"),
  ],
  "dcode-cygnal-3-pro": [
    po("seed-dcode-cygnal-3-pro-blue", "Blue", "https://images.priceoye.pk/dcode-cygnal-3-pro-pakistan-priceoye-yjp42-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-pro", 'hero'),
  ],
  "zte-nubia-focus-5g": [
    po("seed-zte-nubia-focus-5g-black", "Black", "https://images.priceoye.pk/zte-nubia-focus-5g-pakistan-priceoye-0bym0-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-focus-5g", 'hero'),
  ],
  "zte-nubia-v60-design": [
    po("seed-zte-nubia-v60-design-dark-blue", "Dark Blue", "https://images.priceoye.pk/zte-nubia-v60-design-pakistan-priceoye-xyj5f-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-v60-design", 'hero'),
    po("seed-zte-nubia-v60-design-champagne-gold", "Champagne Gold", "https://images.priceoye.pk/zte-nubia-v60-design-pakistan-priceoye-u7gm3-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-v60-design"),
    po("seed-zte-nubia-v60-design-sunrise-violet", "Sunrise Violet", "https://images.priceoye.pk/zte-nubia-v60-design-pakistan-priceoye-yj6j3-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-v60-design"),
  ],
  "hmd-crest-5g": [
    seedColor("seed-hmd-crest-5g-midnight-blue", "Midnight Blue", "https://cdn.sanity.io/images/nsyec4mj/production/4a317a9cd44d096cc81f1a4dfb70c786f531399a-1886x4000.png", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "hero"),
    seedColor("seed-hmd-crest-5g-luxe-pink", "Luxe Pink", "https://cdn.sanity.io/images/nsyec4mj/production/8472decdbcbf151b59bc92bbbf57a51643c83fa9-1887x4000.png", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset"),
    seedColor("seed-hmd-crest-5g-royal-lilac", "Royal Lilac", "https://cdn.sanity.io/images/nsyec4mj/production/c72cdfb6295f545884f940f4eae04853b2e4f042-1886x4000.png", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset"),
  ],
  "hmd-pulse-pro": [
    seedColor("seed-hmd-pulse-pro-black-ocean", "Black Ocean", "https://cdn.sanity.io/images/nsyec4mj/production/7d6c448b41ed57c073d6519379ceb25000793982-1850x4000.png", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "hero"),
    seedColor("seed-hmd-pulse-pro-glacier-green", "Glacier Green", "https://cdn.sanity.io/images/nsyec4mj/production/a97d10b579788c01d54405a54fecb3eabb224d2a-1850x4000.png", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset"),
    seedColor("seed-hmd-pulse-pro-twilight-purple", "Twilight Purple", "https://cdn.sanity.io/images/nsyec4mj/production/20bfe4960c407b634e5414075eec94cb83ef24b0-1850x4000.png", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset"),
  ],
  "huawei-pura-70": [
    seedColor("seed-huawei-pura-70-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70/list-black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "hero"),
    seedColor("seed-huawei-pura-70-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70/list-white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset"),
    seedColor("seed-huawei-pura-70-sakura-pink", "Sakura Pink", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70/list-pink.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset"),
  ],
  "huawei-nova-12s": [
    seedColor("seed-huawei-nova-12s-blue", "Blue", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12s/list/blue.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12s/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "hero"),
    seedColor("seed-huawei-nova-12s-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12s/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12s/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset"),
    seedColor("seed-huawei-nova-12s-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12s/list/white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12s/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset"),
  ],
  "samsung-galaxy-a36-5g": [
    seedHero("seed-samsung-a36-5g-hero", "https://images.samsung.com/is/image/samsung/p6pim/latin_en/sm-a366ezabgto/gallery/latin-en-galaxy-a36-5g-sm-a366-sm-a366ezabgto-545594027?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/pk/smartphones/galaxy-a/galaxy-a36-5g-awesome-black-256gb-sm-a366bzkcpkd/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-samsung-galaxy-a36-5g-awesome-black", "Awesome Black", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-pw8pt-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    po("seed-samsung-galaxy-a36-5g-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-gxt26-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    po("seed-samsung-galaxy-a36-5g-awesome-lime", "Awesome Lime", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-1lpqe-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    po("seed-samsung-galaxy-a36-5g-awesome-lavender", "Awesome Lavender", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-nbnh8-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
  ],
  "samsung-galaxy-a26-5g": [
    seedColor("seed-samsung-galaxy-a26-5g-black", "Black", "https://images.samsung.com/is/image/samsung/p6pim/nl/sm-a266bzkbeub/gallery/nl-galaxy-a26-5g-sm-a266-sm-a266bzkbeub-545281558?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "hero"),
    po("seed-samsung-galaxy-a26-5g-white", "White", "https://images.priceoye.pk/samsung-galaxy-a26-5g-pakistan-priceoye-8lusw-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a26-5g"),
    seedColor("seed-samsung-galaxy-a26-5g-mint", "Mint", "https://images.samsung.com/is/image/samsung/p6pim/latin_en/sm-a266mlghtpa/gallery/latin-en-galaxy-a26-5g-sm-a266-544347-sm-a266mlghtpa-545857025?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/latin_en/smartphones/galaxy-a/galaxy-a26-5g-mint-256gb-sm-a266mlghtpa/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset"),
    po("seed-samsung-galaxy-a26-5g-peach-pink", "Peach Pink", "https://images.priceoye.pk/samsung-galaxy-a26-5g-pakistan-priceoye-in4eg-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a26-5g"),
  ],
  "apple-iphone-17-pro-max": [
    seedHero("seed-iphone-17-pro-max-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-17-pro-17-pro-max-hero.png", "official-manufacturer", "https://www.apple.com", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-apple-iphone-17-pro-max-cosmic-orange", "Cosmic Orange", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-60rbn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max"),
    po("seed-apple-iphone-17-pro-max-deep-blue", "Deep Blue", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-5k9fi-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max"),
    po("seed-apple-iphone-17-pro-max-silver", "Silver", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-jgn6b-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max"),
  ],
  "apple-iphone-17": [
    seedHero("seed-iphone-17-hero", "https://www.apple.com/v/iphone-17/k/images/meta/iphone-17_overview__cg0rlzmbhl7m_og.png", "official-manufacturer", "https://www.apple.com/iphone-17/", "Apple Official Product Overview Asset", "Verified direct HTTPS Apple asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-apple-iphone-17-black", "Black", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-wr7vg-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-white", "White", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-bhxgm-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-mist-blue", "Mist Blue", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-9fkkr-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-sage", "Sage", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-yknw6-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-lavender", "Lavender", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-8ajbm-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
  ],
  "xiaomi-15t-pro": [
    seedHero("seed-xiaomi-15t-pro-hero", "https://i02.appmifile.com/866_operatorx_operatorx_xm/19/09/2025/f25258b1fe293171376412a95b902263.png", "official-manufacturer", "https://www.mi.com/global/product/xiaomi-15t-pro/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-xiaomi-15t-pro-black", "Black", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-tckin-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro"),
    po("seed-xiaomi-15t-pro-gray", "Gray", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-p9x4t-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro"),
    po("seed-xiaomi-15t-pro-mocha-gold", "Mocha Gold", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-pc5qt-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro"),
  ],
  "redmi-14c": [
    po("seed-redmi-14c-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-14jvh-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c", 'hero'),
    po("seed-redmi-14c-sage-green", "Sage Green", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-iojz3-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c"),
    po("seed-redmi-14c-dreamy-purple", "Dreamy Purple", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-qmyro-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c"),
    po("seed-redmi-14c-starry-blue", "Starry Blue", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-ih6pw-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c"),
  ],
  "poco-m8-5g": [
    po("seed-poco-m8-5g-carbon-black", "Carbon Black", "https://images.priceoye.pk/xiaomi-poco-m8-5g-pakistan-priceoye-xr21o-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-5g", 'hero'),
    po("seed-poco-m8-5g-frost-silver", "Frost Silver", "https://images.priceoye.pk/xiaomi-poco-m8-5g-pakistan-priceoye-85790-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-5g"),
  ],
  "vivo-v50-lite-5g": [
    seedHero("seed-vivo-v50-lite-5g-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/product/1743651739554/zip/img/wap/vivo-v50-lite-5g.png", "official-manufacturer", "https://www.vivo.com", "Vivo Official Product CDN", "Verified direct HTTPS Vivo asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-vivo-v50-lite-5g-titanium-gold", "Titanium Gold", "https://images.priceoye.pk/vivo-v50-lite-5g-pakistan-priceoye-34xq2-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v50-lite-5g"),
    po("seed-vivo-v50-lite-5g-phantom-black", "Phantom Black", "https://images.priceoye.pk/vivo-v50-lite-5g-pakistan-priceoye-2w067-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v50-lite-5g"),
    seedColor("seed-vivo-v50-lite-5g-fantasy-purple", "Fantasy Purple", "https://eu-exstatic-vivofs.vivo.com/8Xa6evfY85lu15Pb/1741761758816/fc78b50a42821149586500c58027bcbb.png", "official-manufacturer", "https://www.vivo.com/eu/products/param/v50-lite", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset"),
  ],
  "oppo-a5-pro": [
    seedHero("seed-oppo-a5-pro-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-pro/specs/a5-pro/brown-green-v1.png", "official-manufacturer", "https://www.oppo.com", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-oppo-a5-pro-mocha-brown", "Mocha Brown", "https://images.priceoye.pk/oppo-a5-pro-pakistan-priceoye-95j3a-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a5-pro"),
    po("seed-oppo-a5-pro-olive-green", "Olive Green", "https://images.priceoye.pk/oppo-a5-pro-pakistan-priceoye-s1ytq-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a5-pro"),
    seedColor("seed-oppo-a5-pro-silk-blue", "Silk Blue", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-pro/list-page/blue-427-600-v1.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a5-pro/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO color variant asset"),
  ],
  "infinix-hot-60-pro-plus": [
    po("seed-infinix-hot-60-pro-plus-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-hot-60-pro-plus-pakistan-priceoye-kerst-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro-plus", 'hero'),
    po("seed-infinix-hot-60-pro-plus-misty-violet", "Misty Violet", "https://images.priceoye.pk/infinix-hot-60-pro-plus-pakistan-priceoye-ycgx6-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro-plus"),
  ],
  "tecno-camon-40-premier-5g": [
    seedHero("seed-tecno-camon-40-premier-5g-hero", "https://d13pvy8xd75yde.cloudfront.net/global/phones/camon/camon40/camon%2040%20premier%205g/CM8%20B.png", "official-manufacturer", "https://www.tecno-mobile.com", "Tecno Mobile Official Global CDN", "Verified direct HTTPS Tecno asset (HTTP 200 image/png)", "2026-12-03"),
    po("seed-tecno-camon-40-premier-5g-emerald-lake-green", "Emerald Lake Green", "https://images.priceoye.pk/camon-40-premier-5g-pakistan-priceoye-eaft5-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-premier-5g"),
    po("seed-tecno-camon-40-premier-5g-galaxy-black", "Galaxy Black", "https://images.priceoye.pk/camon-40-premier-5g-pakistan-priceoye-zre0i-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-premier-5g"),
  ],
  "realme-c75x": [
    po("seed-realme-c75x-coral-pink", "Coral Pink", "https://images.priceoye.pk/realme-c75x-pakistan-priceoye-6zl1h-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75x", 'hero'),
    po("seed-realme-c75x-oceanic-blue", "Oceanic Blue", "https://images.priceoye.pk/realme-c75x-pakistan-priceoye-8hn7r-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75x"),
  ],
  "honor-x7c": [
    seedColor("seed-honor-x7c-midnight-black", "Midnight Black", "https://www-file.honor.com/content/dam/honor/np/specs/smartphone/honor-x7c/honor-x7c-black.png", "official-manufacturer", "https://www.honor.com", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR asset", "hero"),
    po("seed-honor-x7c-forest-green", "Forest Green", "https://images.priceoye.pk/honor-x7c-pakistan-priceoye-9icj5-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x7c"),
    po("seed-honor-x7c-moonlight-white", "Moonlight White", "https://images.priceoye.pk/honor-x7c-pakistan-priceoye-4bxx4-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x7c"),
  ],
  "motorola-edge-60-fusion": [
    seedColor("seed-motorola-edge-60-fusion-pantone-slipstream", "Pantone Slipstream", "https://p1-ofp.static.pub/MOTO/edge60fusion/Edge_60_Fusion_slipstream_bundle_product.png", "official-manufacturer", "https://www.motorola.com", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero"),
    seedColor("seed-motorola-edge-60-fusion-pantone-zephyr", "Pantone Zephyr", "https://assets.motorola.com/global/milos_full/moto_edge_60s_cmf_design_zephyr_01_d_.jpg", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/motorola-edge/smartphones-motorola-edge-60-fusion/pmipmhq40mz", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset"),
    seedColor("seed-motorola-edge-60-fusion-pantone-amazonite", "Pantone Amazonite", "https://assets.motorola.com/global/milos_full/moto_edge_60s_cmf_design_amazonite_01_d_.jpg", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/motorola-edge/smartphones-motorola-edge-60-fusion/pmipmhq40mz", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset"),
  ],
  "google-pixel-9a": [
    seedHero("seed-google-pixel-9a-hero", "https://lh3.googleusercontent.com/0FQnNXFGulZ3DGGAPJJOfgwwAW3qEPyjpWg2SLBkmuIU3-c6FxDcmGBEspqPxKFZzTRHXuiCilf-VlDVAEEZzVb4TeP3JNuKnPQi=rj-sc0xffffffff", "official-manufacturer", "https://store.google.com/product/pixel_9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (HTTP 200 image/jpeg)", "2026-12-03"),
    seedColor("seed-google-pixel-9a-obsidian", "Obsidian", "https://lh3.googleusercontent.com/HHRClBV0tvIjRDP3ngCiJoMEDydZ62qYH2vTRxW2LxUSBAhTP6oRcvWvDTPGiiIgTj_jfWz18ZwfNPRJ_V_2x0osp14SY0pPp7Y=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
    seedColor("seed-google-pixel-9a-porcelain", "Porcelain", "https://lh3.googleusercontent.com/PoUGDl7bJcvvJGjrIIbfBs47ljadYZ7gsTuPCiT4k2wYjHpiPpOV67f1vRbHvEUDcDVrhXJMZ2EZBSLVINIGOCePMO-_lR5FQBtm=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
    seedColor("seed-google-pixel-9a-iris", "Iris", "https://lh3.googleusercontent.com/5B3wb1REWQicvtcEG3za4uiIE8LTK3_4HBnTXpIO3vVoBwg7OTj0g0VW5joV212s8qmu7HgIyTe6J0af7eKjPS4_L4kBXTqGdHk=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
    seedColor("seed-google-pixel-9a-peony", "Peony", "https://lh3.googleusercontent.com/DdR2a1nwEQRKbxD_Jt2OPtG7LD7Ct-niayBPWQ75i5sUUOpvdpieZH8kzlvlEjLH-YcTA3lGkhlc4mLuQX58VeV6XkajqOqmMg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset"),
  ],
};

const VALID_ANGLES = new Set<ImageViewAngle>(['hero', 'front', 'rear', 'side', 'color-variant']);
const VALID_SOURCE_TYPES = new Set<ImageSourceType>([
  'official-manufacturer',
  'official-press',
  'authorized-distributor',
  'local-verified',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeHttpUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return undefined;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? trimmed : undefined;
  } catch {
    return undefined;
  }
}

function sanitizeAsset(raw: unknown): PhoneImageAsset | null {
  if (!isRecord(raw)) return null;
  const safeUrl = sanitizeImageUrl(typeof raw.url === 'string' ? raw.url : undefined);
  if (!safeUrl) return null;

  const viewAngle: ImageViewAngle =
    typeof raw.viewAngle === 'string' && VALID_ANGLES.has(raw.viewAngle as ImageViewAngle)
      ? (raw.viewAngle as ImageViewAngle)
      : 'hero';

  const sourceType: ImageSourceType =
    typeof raw.sourceType === 'string' &&
    VALID_SOURCE_TYPES.has(raw.sourceType as ImageSourceType)
      ? (raw.sourceType as ImageSourceType)
      : 'official-manufacturer';

  const status =
    raw.status === 'approved' || raw.status === 'rejected' || raw.status === 'pending'
      ? raw.status
      : 'approved';

  const sourcePageUrl = sanitizeHttpUrl(raw.sourcePageUrl);

  return {
    assetId:
      typeof raw.assetId === 'string' && raw.assetId.trim()
        ? raw.assetId.trim().slice(0, 128)
        : `asset-${Date.now()}`,
    url: safeUrl,
    viewAngle,
    ...(typeof raw.colorName === 'string' && raw.colorName.trim()
      ? { colorName: raw.colorName.trim().slice(0, 80) }
      : {}),
    ...(sourcePageUrl ? { sourcePageUrl } : {}),
    sourceType,
    attribution:
      typeof raw.attribution === 'string' && raw.attribution.trim()
        ? raw.attribution.trim().slice(0, 160)
        : 'Official Source',
    permissionNote:
      typeof raw.permissionNote === 'string' && raw.permissionNote.trim()
        ? raw.permissionNote.trim().slice(0, 240)
        : 'External HTTPS reference link',
    status,
    ...(typeof raw.width === 'number' && Number.isFinite(raw.width) && raw.width > 0
      ? { width: Math.round(raw.width) }
      : {}),
    ...(typeof raw.height === 'number' && Number.isFinite(raw.height) && raw.height > 0
      ? { height: Math.round(raw.height) }
      : {}),
    verifiedAt:
      typeof raw.verifiedAt === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw.verifiedAt)
        ? raw.verifiedAt
        : new Date().toISOString().slice(0, 10),
  };
}

function normalizeColorKey(name: string | undefined): string {
  return (name ?? '').trim().toLowerCase();
}

export class ProductMediaRepository {
  readAll(): Record<string, PhoneImageAsset[]> {
    const merged: Record<string, PhoneImageAsset[]> = {};
    for (const [phoneId, list] of Object.entries(SEEDED_VERIFIED_MEDIA)) {
      merged[phoneId] = [...list];
    }
    if (typeof window === 'undefined') return merged;

    try {
      const raw = window.localStorage.getItem(MEDIA_STORAGE_KEY);
      if (!raw) return merged;
      const parsed: unknown = JSON.parse(raw);
      if (!isRecord(parsed)) return merged;

      for (const [phoneId, rawList] of Object.entries(parsed)) {
        if (!Array.isArray(rawList)) continue;
        const cleanList = rawList.map(sanitizeAsset).filter((a): a is PhoneImageAsset => a !== null);
        if (cleanList.length > 0) {
          merged[phoneId] = cleanList;
        }
      }
      return merged;
    } catch {
      return merged;
    }
  }

  private writeAll(map: Record<string, PhoneImageAsset[]>): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(map));
      window.dispatchEvent(new CustomEvent(MEDIA_UPDATED_EVENT));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  getPhoneAssets(phoneId: string): PhoneImageAsset[] {
    const all = this.readAll();
    return all[phoneId] ?? [];
  }

  getApprovedGalleryAssets(phone: Smartphone): PhoneImageAsset[] {
    const storedApproved = this.getPhoneAssets(phone.id).filter((a) => a.status === 'approved');
    const primarySafe = sanitizeImageUrl(phone.imageUrl);
    if (!primarySafe) return storedApproved;

    const alreadyIncludesPrimary = storedApproved.some((a) => a.url === primarySafe);
    if (alreadyIncludesPrimary) return storedApproved;

    const isLocal = primarySafe.startsWith('/src/assets/images/');
    return [
      {
        assetId: `primary-${phone.id}`,
        url: primarySafe,
        viewAngle: 'hero',
        ...(storedApproved.length === 0 && phone.colors[0]?.name
          ? { colorName: phone.colors[0].name }
          : {}),
        sourceType: isLocal ? 'local-verified' : 'official-manufacturer',
        attribution: isLocal
          ? 'Specora Local Studio Asset'
          : `${phone.brand} Official External Image`,
        permissionNote: isLocal
          ? 'Bundled WebP studio image'
          : 'Admin-approved external HTTPS image reference (not redistributed)',
        status: 'approved',
        verifiedAt: phone.updatedAt,
      },
      ...storedApproved,
    ];
  }

  getApprovedAssetForColor(phone: Smartphone, colorName?: string): PhoneImageAsset | undefined {
    const key = normalizeColorKey(colorName);
    if (!key) return undefined;
    const assets = this.getApprovedGalleryAssets(phone);
    return assets.find((asset) => normalizeColorKey(asset.colorName) === key);
  }

  getPrimaryProductImageUrl(phone: Smartphone, colorName?: string): string | undefined {
    if (colorName !== undefined) {
      return this.getApprovedAssetForColor(phone, colorName)?.url;
    }

    const primarySafe = sanitizeImageUrl(phone.imageUrl);
    if (primarySafe) return primarySafe;

    const assets = this.getApprovedGalleryAssets(phone);
    if (assets.length === 0) return undefined;

    const defaultColorKey = normalizeColorKey(phone.colors[0]?.name);
    const defaultColorAsset = defaultColorKey
      ? assets.find((asset) => normalizeColorKey(asset.colorName) === defaultColorKey)
      : undefined;
    if (defaultColorAsset) return defaultColorAsset.url;

    const heroAsset = assets.find((asset) => asset.viewAngle === 'hero');
    return (heroAsset ?? assets[0]).url;
  }

  upsertAsset(phoneId: string, asset: PhoneImageAsset): PhoneImageAsset[] {
    const clean = sanitizeAsset(asset);
    if (!clean) return this.getPhoneAssets(phoneId);

    const all = this.readAll();
    const existing = all[phoneId] ?? [];
    const idx = existing.findIndex(
      (item) => item.assetId === clean.assetId || item.url === clean.url
    );
    const nextList =
      idx >= 0
        ? existing.map((item, i) => (i === idx ? clean : item))
        : [clean, ...existing.slice(0, 11)];

    all[phoneId] = nextList;
    this.writeAll(all);
    return nextList;
  }

  removeAsset(phoneId: string, assetId: string): PhoneImageAsset[] {
    const all = this.readAll();
    const existing = all[phoneId] ?? [];
    const nextList = existing.filter((item) => item.assetId !== assetId);
    all[phoneId] = nextList;
    this.writeAll(all);
    return nextList;
  }
}

export const imageMediaRepository = new ProductMediaRepository();
