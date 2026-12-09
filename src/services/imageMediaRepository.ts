import { ImageSourceType, ImageViewAngle, PhoneImageAsset, Smartphone } from '../types/smartphone';
import { sanitizeImageUrl } from '../utils/formatters';

const MEDIA_STORAGE_KEY = 'dialspecs_phone_media_v1';
export const MEDIA_UPDATED_EVENT = 'dialspecs-media-updated';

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
    seedColor("seed-samsung-galaxy-s24-ultra-titanium-gray", "Titanium Gray", "https://images.samsung.com/is/image/samsung/p6pim/uk/2401/gallery/uk-galaxy-s24-ultra-491396-sm-s928bztgeub-539464101?$1164_776_PNG$", 'official-manufacturer', 'https://www.samsung.com/uk/smartphones/galaxy-s24-ultra/buy/', "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "hero", '2026-12-05', 1164, 776),
    po("seed-samsung-galaxy-s24-ultra-titanium-black", "Titanium Black", "https://images.priceoye.pk/samsung-galaxy-s24-ultra-pakistan-priceoye-0kp8e-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra"),
    po("seed-samsung-galaxy-s24-ultra-titanium-violet", "Titanium Violet", "https://images.priceoye.pk/samsung-galaxy-s24-ultra-pakistan-priceoye-k3tm5-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra"),
  ],
  "apple-iphone-16-pro-max": [
    seedColor("seed-apple-iphone-16-pro-max-desert-titanium", "Desert Titanium", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121032-iphone-16-pro-max.png", 'official-manufacturer', 'https://support.apple.com/en-us/121032', "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "hero", '2026-12-05', 1000, 1000),
    po("seed-apple-iphone-16-pro-max-natural-titanium", "Natural Titanium", "https://images.priceoye.pk/apple-iphone-16-pro-max-pakistan-priceoye-4kurn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16-pro-max"),
    po("seed-apple-iphone-16-pro-max-black-titanium", "Black Titanium", "https://images.priceoye.pk/apple-iphone-16-pro-max-pakistan-priceoye-o2qpn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16-pro-max"),
  ],
  "xiaomi-14t-pro": [
    po("seed-xiaomi-14t-pro-titan-black", "Titan Black", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-u48zd-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro", "hero"),
    po("seed-xiaomi-14t-pro-titan-blue", "Titan Blue", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-b4ov8-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro"),
  ],
  "vivo-v40-5g": [
    seedHero("seed-vivo-v40-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1724299274550/c3ec6883e368956ed04f64504e860273.png", "official-manufacturer", "https://www.vivo.com/en/products/param/v40", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
    po("seed-vivo-v40-5g-moonlight-silver", "Moonlight Silver", "https://images.priceoye.pk/vivo-v40-pakistan-priceoye-15rhx-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v40"),
    po("seed-vivo-v40-5g-nebula-purple", "Nebula Purple", "https://images.priceoye.pk/vivo-v40-pakistan-priceoye-msyhd-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v40"),
  ],
  "infinix-note-40-pro": [
    po("seed-infinix-note-40-pro-titan-gold", "Titan Gold", "https://images.priceoye.pk/infinix-note-40-pro-pakistan-priceoye-n4uwu-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-40-pro", "hero"),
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
    po("seed-realme-13-plus-5g-victory-gold", "Victory Gold", "https://images.priceoye.pk/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-13-plus-5g", "hero"),
    po("seed-realme-13-plus-5g-speed-green", "Speed Green", "https://images.priceoye.pk/realme-13-plus-5g-pakistan-priceoye-le1dk-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-13-plus-5g"),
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
    seedColor("seed-nothing-cmf-phone-1-orange", "Orange", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0059_CMF-Phone-1-Orange.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-1-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0062_CMF-Phone-1-Black.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "color-variant", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-1-light-green", "Light Green", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0060_CMF-Phone-1-Lightgreen.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "color-variant", "2026-12-06", 800, 800),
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
    seedColor("seed-hmd-crest-5g-midnight-blue", "Midnight Blue", "https://cdn.sanity.io/images/nsyec4mj/production/4a317a9cd44d096cc81f1a4dfb70c786f531399a-1886x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "hero", "2026-12-06", 800, 1697),
    seedColor("seed-hmd-crest-5g-luxe-pink", "Luxe Pink", "https://cdn.sanity.io/images/nsyec4mj/production/8472decdbcbf151b59bc92bbbf57a51643c83fa9-1887x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "color-variant", "2026-12-06", 800, 1696),
    seedColor("seed-hmd-crest-5g-royal-lilac", "Royal Lilac", "https://cdn.sanity.io/images/nsyec4mj/production/c72cdfb6295f545884f940f4eae04853b2e4f042-1886x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "color-variant", "2026-12-06", 800, 1697),
  ],
  "hmd-pulse-pro": [
    seedColor("seed-hmd-pulse-pro-black-ocean", "Black Ocean", "https://cdn.sanity.io/images/nsyec4mj/production/7d6c448b41ed57c073d6519379ceb25000793982-1850x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "hero", "2026-12-06", 800, 1730),
    seedColor("seed-hmd-pulse-pro-glacier-green", "Glacier Green", "https://cdn.sanity.io/images/nsyec4mj/production/a97d10b579788c01d54405a54fecb3eabb224d2a-1850x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "color-variant", "2026-12-06", 800, 1730),
    seedColor("seed-hmd-pulse-pro-twilight-purple", "Twilight Purple", "https://cdn.sanity.io/images/nsyec4mj/production/20bfe4960c407b634e5414075eec94cb83ef24b0-1850x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com", "HMD Official Product CDN", "Verified direct HTTPS HMD color variant asset", "color-variant", "2026-12-06", 800, 1730),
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
    seedHero("seed-apple-iphone-17-pro-max-hero", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-5k9fi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS single-device studio cutout", "2026-12-06", 500, 500),
    po("seed-apple-iphone-17-pro-max-silver", "Silver", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-jgn6b-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max"),
  ],
  "apple-iphone-17": [
    seedHero("seed-iphone-17-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-17-hero.png", "official-manufacturer", "https://support.apple.com/en-us/125089", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
    po("seed-apple-iphone-17-black", "Black", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-wr7vg-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-white", "White", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-bhxgm-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-mist-blue", "Mist Blue", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-9fkkr-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-sage", "Sage", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-yknw6-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-lavender", "Lavender", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-8ajbm-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
  ],
  "xiaomi-15t-pro": [
    po("seed-xiaomi-15t-pro-black", "Black", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-tckin-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro", "hero"),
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
    po("seed-vivo-v50-lite-5g-titanium-gold", "Titanium Gold", "https://images.priceoye.pk/vivo-v50-lite-5g-pakistan-priceoye-34xq2-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v50-lite-5g", "hero"),
    po("seed-vivo-v50-lite-5g-phantom-black", "Phantom Black", "https://images.priceoye.pk/vivo-v50-lite-5g-pakistan-priceoye-2w067-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v50-lite-5g"),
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
    po("seed-honor-x7c-forest-green", "Forest Green", "https://images.priceoye.pk/honor-x7c-pakistan-priceoye-9icj5-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x7c", "hero"),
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
  "samsung-galaxy-s25": [
    seedHero("seed-samsung-galaxy-s25-hero", "https://images.samsung.com/is/image/samsung/p6pim/pk/2501/gallery/pk-galaxy-s25-s931-sm-s931bdbppkd-544666505?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/pk/smartphones/galaxy-s25/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s25-plus": [
    seedHero("seed-samsung-galaxy-s25-plus-hero", "https://images.samsung.com/is/image/samsung/p6pim/de/2501/gallery/de-galaxy-s25-s936-sm-s936bdbdeub-544649255?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/de/smartphones/galaxy-s25/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s24": [
    seedHero("seed-samsung-galaxy-s24-hero", "https://images.samsung.com/is/image/samsung/p6pim/uk/2401/gallery/uk-galaxy-s24-sm-s921bzkdeub-539353772?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s24/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s24-fe": [
    seedHero("seed-samsung-galaxy-s24-fe-hero", "https://images.samsung.com/is/image/samsung/p6pim/pk/sm-s721blbcpkd/gallery/pk-galaxy-s24-fe-s721-sm-s721blbcpkd-543637922?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/pk/smartphones/galaxy-s24-fe/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s23-ultra": [
    seedHero("seed-samsung-galaxy-s23-ultra-hero", "https://images.samsung.com/is/image/samsung/p6pim/uk/2302/gallery/uk-galaxy-s23-s918-sm-s918bzedeub-534793076?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s23-ultra/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s23-fe": [
    seedHero("seed-samsung-galaxy-s23-fe-hero", "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-s711blgdeub/gallery/uk-galaxy-s23-fe-s711-sm-s711blgdeub-538686399?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s23-fe/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-z-fold-6": [
    seedHero("seed-samsung-galaxy-z-fold-6-hero", "https://images.samsung.com/is/image/samsung/p6pim/nl/sm-f956bdbbeub/gallery/nl-galaxy-z-fold6-f956-sm-f956bdbbeub-543114187?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/nl/smartphones/galaxy-z-fold6/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-z-flip-6": [
    seedHero("seed-samsung-galaxy-z-flip-6-hero", "https://images.samsung.com/is/image/samsung/p6pim/nl/sm-f741blbgeub/gallery/nl-galaxy-zflip6-f741-sm-f741blbgeub-543163315?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/nl/smartphones/galaxy-z-flip6/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-a15": [
    seedHero("seed-samsung-galaxy-a15-hero", "https://images.samsung.com/is/image/samsung/p6pim/ae/sm-a155fzkdmea/gallery/ae-galaxy-a15-sm-a155-sm-a155fzkdmea-thumb-539461353?$684_547_PNG$", "official-manufacturer", "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a15-blue-black-128gb-sm-a155fzkdmea/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 684, 547),
  ],
  "apple-iphone-17-pro": [
    seedColor("seed-apple-iphone-17-pro-hero", "Cosmic Orange", "https://images.priceoye.pk/apple-iphone-17-pro-pakistan-priceoye-wflsi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS single-device studio cutout", "hero", "2026-12-06", 500, 500),
  ],
  "apple-iphone-16-pro": [
    seedHero("seed-apple-iphone-16-pro-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121031-iphone-16-pro.png", "official-manufacturer", "https://support.apple.com/en-us/121031", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "apple-iphone-16-plus": [
    seedHero("seed-apple-iphone-16-plus-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121030-iphone-16-plus.png", "official-manufacturer", "https://support.apple.com/en-us/121030", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 960, 960),
  ],
  "apple-iphone-15-pro-max": [
    seedHero("seed-apple-iphone-15-pro-max-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-15-pro-max.png", "official-manufacturer", "https://support.apple.com/en-us/111828", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "apple-iphone-15-pro": [
    seedHero("seed-apple-iphone-15-pro-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_pro.png", "official-manufacturer", "https://support.apple.com/en-us/111829", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "apple-iphone-15-plus": [
    seedColor("seed-apple-iphone-15-plus-hero", "Black", "https://images.priceoye.pk/apple-iphone-15-plus-pakistan-priceoye-tauhi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-15-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
  ],
  "apple-iphone-14-pro-max": [
    seedHero("seed-apple-iphone-14-pro-max-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111846_sp875-sp876-iphone14-pro-promax.png", "official-manufacturer", "https://support.apple.com/en-us/111846", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 920, 674),
  ],
  "apple-iphone-14": [
    seedHero("seed-apple-iphone-14-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111850_iphone-14_1.png", "official-manufacturer", "https://support.apple.com/en-us/111850", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 916, 646),
  ],
  "apple-iphone-13-pro-max": [
    seedHero("seed-apple-iphone-13-pro-max-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111870_iphone13-pro-max-colors-480.png", "official-manufacturer", "https://support.apple.com/en-us/111870", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 472, 321),
  ],
  "apple-iphone-13": [
    seedHero("seed-apple-iphone-13-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111872_iphone13-colors-480.png", "official-manufacturer", "https://support.apple.com/en-us/111872", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 472, 288),
  ],
  "xiaomi-15-ultra": [
    seedHero("seed-xiaomi-15-ultra-hero", "https://images.priceoye.pk/xiaomi-15-ultra-pakistan-priceoye-u0nrx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "xiaomi-15t": [
    seedHero("seed-xiaomi-15t-hero", "https://images.priceoye.pk/xiaomi-15t-pakistan-priceoye-rofyi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "xiaomi-14t": [
    seedHero("seed-xiaomi-14t-hero", "https://images.priceoye.pk/xiaomi-14t-pakistan-priceoye-ykxzz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "xiaomi-14": [
    seedHero("seed-xiaomi-14-hero", "https://images.priceoye.pk/xiaomi-14-pakistan-priceoye-wl6f4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "xiaomi-13t-pro": [
    seedHero("seed-xiaomi-13t-pro-hero", "https://images.priceoye.pk/xiaomi-13t-pro-pakistan-priceoye-qc2xi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "redmi-note-14-pro-5g": [
    seedHero("seed-redmi-note-14-pro-5g-hero", "https://i02.appmifile.com/177_operatorx_operatorx_opx/10/01/2025/9e49d2cf6f1afe7ab8255aef590af500.png", "official-manufacturer", "https://www.mi.com/global/product/redmi-note-14-pro-5g/specs/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "redmi-note-14-5g": [
    seedHero("seed-redmi-note-14-5g-hero", "https://i02.appmifile.com/613_operatorx_operatorx_opx/10/01/2025/7657db17736d4f4480de86d11341aabe.png", "official-manufacturer", "https://www.mi.com/global/product/redmi-note-14-5g/specs/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "redmi-note-14s": [
    seedHero("seed-redmi-note-14s-hero", "https://i02.appmifile.com/779_operatorx_operatorx_opx/20/03/2025/2e0ec67e782186d247ff702c84126950.png", "official-manufacturer", "https://www.mi.com/global/product/redmi-note-14s/specs/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "redmi-note-13-pro-plus-5g": [
    seedHero("seed-redmi-note-13-pro-plus-5g-hero", "https://images.priceoye.pk/redmi-note-13-pro-plus-pakistan-priceoye-sxs6b-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/redmi-note-13-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "redmi-note-13": [
    seedHero("seed-redmi-note-13-hero", "https://images.priceoye.pk/xiaomi-redmi-note-13-pakistan-priceoye-7igla-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "redmi-13": [
    seedHero("seed-redmi-13-hero", "https://images.priceoye.pk/redmi-13-pakistan-priceoye-lzhpt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "redmi-13c": [
    seedHero("seed-redmi-13c-hero", "https://images.priceoye.pk/xiaomi-redmi-13c-pakistan-priceoye-bp0bi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "redmi-a3": [
    seedHero("seed-redmi-a3-hero", "https://images.priceoye.pk/xiaomi-redmi-a3-pakistan-priceoye-0sexf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "poco-f7-pro": [
    seedHero("seed-poco-f7-pro-hero", "https://cdn.shopify.com/s/files/1/0231/3627/2464/files/Poco_F7_Pro_Product_Image_Silver.jpg?v=1745845708&width=800", "authorized-distributor", "https://mistore.pk/products/poco-f7-pro", "MiStore Pakistan Official Store", "Verified direct HTTPS MiStore Pakistan Shopify asset", "2026-12-06", 800, 800),
  ],
  "poco-f6": [
    seedHero("seed-poco-f6-hero", "https://images.priceoye.pk/xiaomi-poco-f6-pakistan-priceoye-0x4ad-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-f6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "poco-x7-5g": [
    seedHero("seed-poco-x7-5g-hero", "https://i02.appmifile.com/570_operatorx_operatorx_opx/09/01/2025/0adbdc473ff18bd313ae2278a0d961e3.png", "official-manufacturer", "https://www.mi.com/global/product/poco-x7/specs/", "Xiaomi / POCO Global Official CDN", "Verified direct HTTPS POCO product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "poco-x6-pro-5g": [
    seedHero("seed-poco-x6-pro-5g-hero", "https://images.priceoye.pk/poco-x6-pro-5g-pakistan-priceoye-j8knh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-x6-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "poco-m7-pro-5g": [
    seedHero("seed-poco-m7-pro-5g-hero", "https://i02.appmifile.com/434_operatorx_operatorx_opx/03/04/2025/a4dec0a716198d8fb4ead74c1ddfc600.png", "official-manufacturer", "https://www.mi.com/global/product/poco-m7-pro-5g/specs/", "Xiaomi / POCO Global Official CDN", "Verified direct HTTPS POCO product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "vivo-x200-pro": [
    seedHero("seed-vivo-x200-pro-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293591023/9e4fa6877ae4b32eea20a3a4c6d616a9.png", "official-manufacturer", "https://www.vivo.com/en/products/param/x200-pro", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-x200": [
    seedHero("seed-vivo-x200-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293779230/e5dbebf91ead6bd033227371488fd687.png", "official-manufacturer", "https://www.vivo.com/en/products/param/x200", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-v40e": [
    seedHero("seed-vivo-v40e-hero", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1726630597368/ed965e22879b30719b20d95d63d70a92.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v40e", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-v30-5g": [
    seedHero("seed-vivo-v30-5g-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1709209809479/14d0527ff5b2d011971f978f72a7ee80.png", "official-manufacturer", "https://www.vivo.com/en/products/param/v30", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-v30e": [
    seedHero("seed-vivo-v30e-hero", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1713954730435/2790d5c514e887f3b87a593b3c3532db.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v30e", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-y28": [
    seedHero("seed-vivo-y28-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1715063961330/5eda7f2b71c5ea21c63d6bcfc7f0c92e.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y28", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-y19s": [
    seedHero("seed-vivo-y19s-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1728895061706/e9c0688f849188a57ecb6768b74044d5.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y19s", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-y18": [
    seedHero("seed-vivo-y18-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1713944139416/591073b2b43f06a4956de5ee67cfdba2.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y18", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-y03": [
    seedHero("seed-vivo-y03-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1710751699513/ffc5d757cfc72db980b8486a447b3c33.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y03", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "oppo-reno-14-5g": [
    seedHero("seed-oppo-reno-14-5g-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno14-series/specs/reno14/green-white-v1.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/series-reno/reno14/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 1224, 720),
  ],
  "oppo-reno-13-pro-5g": [
    seedHero("seed-oppo-reno-13-pro-5g-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-pro-5g/grey-purple.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/series-reno/reno13-pro/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 718, 720),
  ],
  "oppo-reno-12f-4g": [
    seedHero("seed-oppo-reno-12f-4g-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno12-f-4g-en/listpage/427-600-orange.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-reno/reno12-f-4g/", "OPPO Official Product Catalog Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 427, 600),
  ],
  "oppo-a60": [
    seedHero("seed-oppo-a60-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-a60/product-image/860-720-specs.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a60/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 860, 720),
  ],
  "oppo-a3x": [
    seedHero("seed-oppo-a3x-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a20-a3x/listpage/427-600-blue.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a3x/", "OPPO Official Product Catalog Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 427, 600),
  ],
  "oppo-a38": [
    seedHero("seed-oppo-a38-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a38-en/specs/a38.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a38/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 860, 720),
  ],
  "oppo-a18": [
    seedHero("seed-oppo-a18-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a18-en/listpage/a18-427_600-blue.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a18/", "OPPO Official Product Catalog Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 427, 600),
  ],
  "realme-gt-7-pro": [
    seedHero("seed-realme-gt-7-pro-hero", "https://image01.realme.net/general/20241118/1731921216848a1184a3a0905421f997098cce4eaeb8f.png", "official-manufacturer", "https://www.realme.com/global/realme-gt-7-pro", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1080, 1080),
  ],
  "realme-gt-6": [
    seedHero("seed-realme-gt-6-hero", "https://image01.realme.net/general/20240930/17276900542087384988e264e48b28f06e74590b36c55.png", "official-manufacturer", "https://www.realme.com/pk/realme-gt-6", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "realme-gt-6t": [
    seedHero("seed-realme-gt-6t-hero", "https://image01.realme.net/general/20250220/17400465158867526120e8c3a483db0d5d91fba90f8d8.webp", "official-manufacturer", "https://www.realme.com/global/realme-gt-6t", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "realme-14-5g": [
    seedHero("seed-realme-14-5g-hero", "https://images.priceoye.pk/realme-14-5g-pakistan-priceoye-ip3nh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-14-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "realme-narzo-70-pro-5g": [
    seedHero("seed-realme-narzo-70-pro-5g-hero", "https://image01.realme.net/general/20250109/17363960259713a314f4e93ee4737befa7151166bec91.png", "official-manufacturer", "https://www.realme.com/global/realme-narzo-70-pro", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "realme-note-60": [
    seedHero("seed-realme-note-60-hero", "https://image01.realme.net/general/20240919/1726727360877317107e81a38435b84521b9aac3aa030.png", "official-manufacturer", "https://www.realme.com/pk/realme-note60", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "honor-magic7-pro": [
    seedHero("seed-honor-magic7-pro-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-magic7-pro/honor-magic7-pro-id-gary-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-magic7-pro/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 255, 532),
  ],
  "honor-magic6-pro": [
    seedHero("seed-honor-magic6-pro-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-magic6-pro/honor-magic6-pro-id-green-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-magic6-pro/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 251, 532),
  ],
  "honor-magic-v3": [
    seedHero("seed-honor-magic-v3-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-magic-v3/honor-magic-v3-id-green.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-magic-v3/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 412, 532),
  ],
  "honor-200-pro": [
    seedHero("seed-honor-200-pro-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-200-Pro/honor-200-pro-id-cyan-back.webp", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-pro/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 240, 532),
  ],
  "honor-200": [
    seedHero("seed-honor-200-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-200/honor-200-id-white-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 241, 532),
  ],
  "honor-90": [
    seedHero("seed-honor-90-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-90/honor-90-silver-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-90/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 246, 532),
  ],
  "honor-x9b": [
    seedHero("seed-honor-x9b-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x9b/honor-x9b-orange-back.webp", "official-manufacturer", "https://www.honor.com/global/phones/honor-x9b/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 248, 532),
  ],
  "honor-x8c": [
    seedHero("seed-honor-x8c-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x8c/honor-x8c-g-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-x8c/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 249, 532),
  ],
  "honor-x8b": [
    seedHero("seed-honor-x8b-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x8b/honor-x8b-id-green-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-x8b/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 249, 532),
  ],
  "honor-x7b": [
    seedHero("seed-honor-x7b-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x7b-5g/honor-x7b-5g-id-silver-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-x7b/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 246, 532),
  ],
  "motorola-edge-50-ultra": [
    seedHero("seed-motorola-edge-50-ultra-hero", "https://p1-ofp.static.pub//medias/26452054156_ForestNew_202404120359051713183159323.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-ultra", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-edge-50-pro": [
    seedHero("seed-motorola-edge-50-pro-hero", "https://p1-ofp.static.pub//medias/26451898033_motorolaedge50proBlackBeauty_202404120235291713183456570.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-pro", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-razr-50-ultra": [
    seedHero("seed-motorola-razr-50-ultra-hero", "https://p1-ofp.static.pub//medias/26553667840_PeachFuzz_202406201010461718897134861.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/razr/razr-50-ultra", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-moto-g85": [
    seedHero("seed-motorola-moto-g85-hero", "https://p1-ofp.static.pub//medias/26557853810_UGnew_202406240523561719223663677.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/moto-g/moto-g85-5g", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-moto-g34": [
    seedHero("seed-motorola-moto-g34-hero", "https://p1-ofp.static.pub//medias/26298335705_Motog345GIceBlueIMG_202401240554171706094425170.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/moto-g/moto-g34-5g", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-moto-g-stylus-5g-2024": [
    seedHero("seed-motorola-moto-g-stylus-5g-2024-hero", "https://p1-ofp.static.pub/medias/moto-g-stylus-ecom-render-2-color1-mr7b3rsf1725071155037.png", "official-manufacturer", "https://www.motorola.com/us/en/p/phones/moto-g/moto-g-stylus-5g-2024", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "oneplus-12r": [
    seedHero("seed-oneplus-12r-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/aston/nav-blue.png", "official-manufacturer", "https://www.oneplus.com/12r", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "oneplus-11": [
    seedHero("seed-oneplus-11-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2023/nav/OnePlus115G.png", "official-manufacturer", "https://www.oneplus.com/11", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "oneplus-nord-3": [
    seedHero("seed-oneplus-nord-3-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2023/nav/Vitamin-black1.png", "official-manufacturer", "https://www.oneplus.com/nord-3", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "oneplus-nord-ce-4-lite": [
    seedHero("seed-oneplus-nord-ce-4-lite-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/fanli/nav_cyan.png", "official-manufacturer", "https://www.oneplus.com/nord-ce-4-lite", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "google-pixel-9-pro": [
    seedColor("seed-google-pixel-9-pro-obsidian", "Obsidian", "https://lh3.googleusercontent.com/Yiy7WDm3ohut3pyTX_nCkgE1y188AI1WDWTq8P86cyQB35gzGz_9YwKoUNHEpeVztkPwAzjkvSGQiGJ6WlS6PMtB1x5ZfQ97nDg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "hero", "2026-12-05", 800, 598),
    seedColor("seed-google-pixel-9-pro-porcelain", "Porcelain", "https://lh3.googleusercontent.com/qJcDlY7jsK_q33r52eLXZBs0AuIE1Y8EQna0QkeMMBD8Qmgpe8uiwXdkSBs88Nsz6UA7S0A0AS72mcUFhjsXLKUnQrALmCy-3tQ=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "color-variant", "2026-12-05", 800, 598),
    seedColor("seed-google-pixel-9-pro-hazel", "Hazel", "https://lh3.googleusercontent.com/Niv7LjTmEEA6rGxiqKC3MGG4nKYIIVD2nQen-bsuvSgCCgZ193C8bLuDr1ME_UbEx3XoZQ8AFPMj161nN2AHcG59KCXSoMrwavdl=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "color-variant", "2026-12-05", 800, 598),
  ],
  "google-pixel-9-pro-fold": [
    seedColor("seed-google-pixel-9-pro-fold-obsidian", "Obsidian", "https://lh3.googleusercontent.com/lmKUNVGhMC7qWveQJmiX3wBkO1w_w9qdGCW4igZeXfULlbqkmPAB-thEa9Bk0ZalzWSlWOKQE496lyM3LXAVC35nJRz9dV8nTsCcxa46Ws13sJ5hKzJKHTlTUDqrrPs8x3EC=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro-fold", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "hero", "2026-12-05", 800, 800),
    seedColor("seed-google-pixel-9-pro-fold-porcelain", "Porcelain", "https://lh3.googleusercontent.com/KYKj3eZHU5JbHDEcv9a715QZgUqMTsTN0a4CEh7Inlri50wOL714zRwE6jOYyyuR6hXrRsYBE_-6821g9VofYg9fW9AQyPzxQP7FxUkXIRZa8V9q1vWwAAsJMcKLvK9K3sDxOA=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro-fold", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "color-variant", "2026-12-05", 800, 800),
  ],
  "google-pixel-9": [
    seedHero("seed-google-pixel-9-hero", "https://lh3.googleusercontent.com/XqkN2Gn3CXJj_WbyUJ9hUZKn8Ac2J5O70d90s0UNN_yuLdwkCRVjhkO2HFWoJHuzB3EOLxblHHrjYbx05C4GRAfnmJbir-SmfaA=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "2026-12-05", 800, 800),
  ],
  "nothing-phone-3a-pro": [
    seedColor("seed-nothing-phone-3a-pro-grey", "Grey", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0009_Phone-3a-Pro-grey.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-3a-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-phone-3a-pro-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0010_Phone-3a-Pro-black.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-3a-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-06", 800, 800),
  ],
  "nothing-phone-2a": [
    seedColor("seed-nothing-phone-2a-milk", "Milk", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0017_Phone-2a-milk.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-2a", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-phone-2a-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0020_Phone-2a-black.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-2a", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-06", 800, 800),
  ],
  "nothing-cmf-phone-2-pro": [
    seedColor("seed-nothing-cmf-phone-2-pro-orange", "Orange", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0054_CMF-Phone-2-Pro-Orange.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-2-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF product asset (external reference link)", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-2-pro-white", "White", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0055_CMF-Phone-2-Pro-lightgrey.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-2-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF product asset (external reference link)", "color-variant", "2026-12-06", 800, 800),
  ],
  "huawei-mate-x6": [
    seedColor("seed-huawei-mate-x6-nebula-red", "Nebula Red", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/mate-x6/list/red.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/mate-x6/specs/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 756, 960),
    seedColor("seed-huawei-mate-x6-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/mate-x6/specs/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/mate-x6/specs/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 300, 800),
  ],
  "huawei-pura-70-ultra": [
    seedColor("seed-huawei-pura-70-ultra-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-ultra/list-black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-ultra/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-pura-70-ultra-chanson-green", "Chanson Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-ultra/list-green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-ultra/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
  ],
  "huawei-pura-70-pro": [
    seedColor("seed-huawei-pura-70-pro-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-pro/list-white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-pro/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
  ],
  "huawei-nova-13": [
    seedColor("seed-huawei-nova-13-loden-green", "Loden Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova13/list/green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova13/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-nova-13-feather-white", "Feather White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova13/list/white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova13/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
    seedColor("seed-huawei-nova-13-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova13/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova13/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
  ],
  "huawei-nova-12i": [
    seedColor("seed-huawei-nova-12i-emerald-green", "Emerald Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12i/list/green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12i/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-nova-12i-midnight-black", "Midnight Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12i/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12i/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
  ],
  "hmd-skyline": [
    seedHero("seed-hmd-skyline-hero", "https://cdn.sanity.io/images/nsyec4mj/production/0ff28bb8c1109ed2748a079a7546626b07ce54d3-2474x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-skyline", "HMD Official Product CDN", "Verified direct HTTPS HMD product asset (external reference link)", "2026-12-05", 800, 1293),
  ],
  "hmd-fusion": [
    seedHero("seed-hmd-fusion-hero", "https://cdn.sanity.io/images/nsyec4mj/production/b1301f4a7fbc9992b98d349ef549160ef92e041f-2200x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-fusion", "HMD Official Product CDN", "Verified direct HTTPS HMD product asset (external reference link)", "2026-12-05", 800, 1455),
  ],
  "hmd-pulse-plus": [
    seedHero("seed-hmd-pulse-plus-hero", "https://cdn.sanity.io/images/nsyec4mj/production/0358d950fde441ef2105c7437f49f7c069acc17f-1842x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-pulse-plus", "HMD Official Product CDN", "Verified direct HTTPS HMD product asset (external reference link)", "2026-12-05", 800, 1737),
  ],
  "zte-redmagic-10-pro": [
    seedHero("seed-zte-redmagic-10-pro-hero", "https://cdn.shopify.com/s/files/1/0024/0684/2441/files/10p_89ad42a7-c9bf-4053-88fd-7a75ef9be02d.png?v=1745412738&width=800", "official-manufacturer", "https://global.redmagic.gg/products/redmagic-10-pro", "REDMAGIC Official Product Storefront", "Verified direct HTTPS REDMAGIC product asset (external reference link)", "2026-12-06", 800, 800),
  ],
  "samsung-galaxy-s24-plus": [
    seedColor("seed-samsung-galaxy-s24-plus-hero", "Onyx Black", "https://images.priceoye.pk/samsung-galaxy-s24-plus-pakistan-priceoye-lbaex-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "samsung-galaxy-a25-5g": [
    seedColor("seed-samsung-galaxy-a25-5g-hero", "Brave Black", "https://images.priceoye.pk/samsung-galaxy-a25-pakistan-priceoye-pv407-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "apple-iphone-air": [
    seedHero("seed-apple-iphone-air-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-air-hero.png", "official-manufacturer", "https://support.apple.com/en-us/125072", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-06"),
  ],
  "apple-iphone-14-pro": [
    seedColor("seed-apple-iphone-14-pro-hero", "Space Black", "https://images.priceoye.pk/iphone-14-pro-pakistan-priceoye-sibh5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/iphone-14-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "apple-iphone-13-pro": [
    seedColor("seed-apple-iphone-13-pro-hero", "Graphite", "https://images.priceoye.pk/apple-iphone-13-pro-pakistan-priceoye-qvjw4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "apple-iphone-12": [
    seedColor("seed-apple-iphone-12-hero", "Black", "https://images.priceoye.pk/apple-iphone-12-pakistan-priceoye-3p8na-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "xiaomi-14-ultra": [
    seedColor("seed-xiaomi-14-ultra-hero", "Black", "https://images.priceoye.pk/xiaomi-14-ultra-pakistan-priceoye-lsl64-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "xiaomi-13t": [
    seedColor("seed-xiaomi-13t-hero", "Alpine Blue", "https://images.priceoye.pk/xiaomi-13t-pakistan-priceoye-6zv62-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "redmi-12": [
    seedColor("seed-redmi-12-hero", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-12-pakistan-priceoye-g4nsm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "poco-f7-ultra": [
    seedColor("seed-poco-f7-ultra-hero", "Black", "https://images.priceoye.pk/xiaomi-poco-f7-ultra-pakistan-priceoye-961md-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-f7-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "motorola-razr-50": [
    seedColor("seed-motorola-razr-50-hero", "Spritz Orange", "https://images.priceoye.pk/motorola-razr-50-pakistan-priceoye-eyz2d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/motorola/motorola-razr-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "vivo-v40-pro-5g": [
    seedColor("seed-vivo-v40-pro-5g-hero", "Meteor Blue", "https://images.priceoye.pk/vivo-v40-pro-pakistan-priceoye-5qihy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v40-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "realme-gt-7": [
    seedColor("seed-realme-gt-7-hero", "IceSense Blue", "https://images.priceoye.pk/realme-gt-7-pakistan-priceoye-27qz0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-gt-7", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "nothing-phone-3": [
    seedColor("seed-nothing-phone-3-hero", "White", "https://images.priceoye.pk/nothing-phone-3-pakistan-priceoye-lr06s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
  ],
  "samsung-galaxy-a54-5g": [
    po("seed-samsung-galaxy-a54-5g-awesome-graphite", "Awesome Graphite", "https://images.priceoye.pk/samsung-galaxy-a54-5g-pakistan-priceoye-sem0b-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a54-5g", "hero"),
    po("seed-samsung-galaxy-a54-5g-awesome-lime", "Awesome Lime", "https://images.priceoye.pk/samsung-galaxy-a54-5g-pakistan-priceoye-wmmpy-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a54-5g"),
    po("seed-samsung-galaxy-a54-5g-awesome-violet", "Awesome Violet", "https://images.priceoye.pk/samsung-galaxy-a54-5g-pakistan-priceoye-41gvz-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a54-5g"),
    po("seed-samsung-galaxy-a54-5g-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a54-5g-pakistan-priceoye-nwjoh-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a54-5g"),
  ],
  "samsung-galaxy-a35-5g": [
    po("seed-samsung-galaxy-a35-5g-awesome-iceblue", "Awesome Iceblue", "https://images.priceoye.pk/samsung-galaxy-a35-5g-pakistan-priceoye-ucxhj-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a35-5g", "hero"),
    po("seed-samsung-galaxy-a35-5g-awesome-navy", "Awesome Navy", "https://images.priceoye.pk/samsung-galaxy-a35-5g-pakistan-priceoye-tv9l0-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a35-5g"),
    po("seed-samsung-galaxy-a35-5g-awesome-lilac", "Awesome Lilac", "https://images.priceoye.pk/samsung-galaxy-a35-5g-pakistan-priceoye-qqryd-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a35-5g"),
  ],
  "samsung-galaxy-a05s": [
    po("seed-samsung-galaxy-a05s-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a05s-pakistan-priceoye-batq6-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05s", "hero"),
    po("seed-samsung-galaxy-a05s-silver", "Silver", "https://images.priceoye.pk/samsung-galaxy-a05s-pakistan-priceoye-b7x8a-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05s"),
    po("seed-samsung-galaxy-a05s-violet", "Violet", "https://images.priceoye.pk/samsung-galaxy-a05s-pakistan-priceoye-z59el-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05s"),
  ],
  "samsung-galaxy-z-fold7": [
    seedColor("seed-samsung-galaxy-z-fold7-blue-shadow", "Blue Shadow", "https://images.samsung.com/uk/smartphones/galaxy-z-fold7/buy/05_Color_Selection/Q7_Color_Selection_BlueShadow_TAB.png?imbypass=true", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-z-fold7/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "hero", "2026-12-06", 944, 510),
    seedColor("seed-samsung-galaxy-z-fold7-silver-shadow", "Silver Shadow", "https://images.samsung.com/uk/smartphones/galaxy-z-fold7/buy/05_Color_Selection/Q7_Color_Selection_SilverShadow_TAB.png?imbypass=true", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-z-fold7/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "color-variant", "2026-12-06", 944, 510),
    seedColor("seed-samsung-galaxy-z-fold7-jetblack", "Jetblack", "https://images.samsung.com/uk/smartphones/galaxy-z-fold7/buy/05_Color_Selection/Q7_Color_Selection_Jetblack_TAB.png?imbypass=true", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-z-fold7/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "color-variant", "2026-12-06", 944, 510),
  ],
  "samsung-galaxy-z-flip7": [
    seedColor("seed-samsung-galaxy-z-flip7-blue-shadow", "Blue Shadow", "https://images.samsung.com/uk/smartphones/galaxy-z-flip7/buy/05_Color_Selection/B7_Color_Selection_BlueShadow_TAB.png?imbypass=true", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-z-flip7/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "hero", "2026-12-06", 944, 510),
    seedColor("seed-samsung-galaxy-z-flip7-jetblack", "Jetblack", "https://images.samsung.com/uk/smartphones/galaxy-z-flip7/buy/05_Color_Selection/B7_Color_Selection_Jetblack_TAB.png?imbypass=true", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-z-flip7/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "color-variant", "2026-12-06", 944, 510),
    seedColor("seed-samsung-galaxy-z-flip7-coralred", "Coralred", "https://images.samsung.com/uk/smartphones/galaxy-z-flip7/buy/05_Color_Selection/B7_Color_Selection_Coralred_TAB.png?imbypass=true", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-z-flip7/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "color-variant", "2026-12-06", 944, 510),
  ],
  "samsung-galaxy-m55-5g": [
    seedHero("seed-samsung-galaxy-m55-5g-hero", "https://images.samsung.com/is/image/samsung/p6pim/in/sm-m556blgains/gallery/in-galaxy-m55-5g-sm-m556-sm-m556blgains-thumb-541574407?$684_547_PNG$", "official-manufacturer", "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55-5g-light-green-128gb-sm-m556blgains/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "2026-12-06", 684, 547),
  ],
  "google-pixel-8-pro": [
    seedColor("seed-google-pixel-8-pro-obsidian", "Obsidian", "https://lh3.googleusercontent.com/IJhf5ZCUbU31kma4RCM1XWEJ5bnmPRWVhjdl05h6MEOOwUCOF2VUm7kXc7UfbGElWSREDywALW_ZKkzgAee49KX4r3RKPM_YsC0=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8_pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "hero", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8-pro-porcelain", "Porcelain", "https://lh3.googleusercontent.com/TOcZSwRVklpjJaBQWw5efaj9S0IG8566ayw3R40Rfbqma3o6w5qUOecqmKb9rCZFGl1dEq1an46wpcSuxAwn916MPkaz90odEaw=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8_pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8-pro-bay", "Bay", "https://lh3.googleusercontent.com/xkIzvLV45oPN-zmrtSsuminYVzLyebvK3WpJsHCbxS7Dt7Gu5TtGUBSCV0nLUQ-YOp1g5X7MtTZFoCieMpWZ7yKNiUPVDci9kqLO=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8_pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8-pro-mint", "Mint", "https://lh3.googleusercontent.com/6PiNYB6iFFFM2aEFn_8uxw-Fi9QR8A-eAPK21-D5pIbxjq9ipTaMTHogQuB18uh10lPtFW6QEMEhp_J_aFdKqe7i7CN0wWW8pNQ=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8_pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
  ],
  "google-pixel-8": [
    seedColor("seed-google-pixel-8-obsidian", "Obsidian", "https://lh3.googleusercontent.com/IigjdpP92zuyA1JFiHUMCdnxq0Lo2HtHF5VmSeQDkxmLsHLE85holHTfuFXq21OsMrxxYCwmVmEelST9Xi86j-iGlZTiVHO0NLg=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "hero", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8-hazel", "Hazel", "https://lh3.googleusercontent.com/mDtt--B3GKB8-L6LUk0TsSYiECRRcFQ2hh8E4RcCbudapfvymf0alNHxgSbpvKhknvOi8_39pCEjPmRm3_vM2UzhdpXSx2FzdhA=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8-rose", "Rose", "https://lh3.googleusercontent.com/SX3p7XZRxFWEVTe67lwsl36XlVFehim9KsiKLBvw5MeHQiUwwcI9iBLyQM_hnee66zzsBYFWotKSOF46Ow4Jxu_ZBkjupt8Tses=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8-mint", "Mint", "https://lh3.googleusercontent.com/eJAtZ8tTkDr0Cpp0AXdy8Z_jemoIYcrXT6fK01cRldcboPCQdOJgb-MH5Iu3xB4h3x1Aa3zlPBQbbGNIJ9BO-ZFvhJLGRWlZ_tk=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
  ],
  "google-pixel-8a": [
    seedColor("seed-google-pixel-8a-obsidian", "Obsidian", "https://lh3.googleusercontent.com/nEPqkuCsXV-djpMJsKpmJ9RbiJIHUys0jhIL08vMmeXXM5VweRqRFVcrtiJLGs_W2sIwl8fNakAi1JqT-fZXpa4xUxszJoNZMbc=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "hero", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-8a-porcelain", "Porcelain", "https://lh3.googleusercontent.com/oLqC4LTjR3aBct3yjkLhQD989mODr_djv4QZZ7Awm1rkvC73reGsv7OuJkphbEhXb0QU2VLmKk30AxMXxPUpEYK37IJbP-TUf80=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 320, 320),
    seedColor("seed-google-pixel-8a-bay", "Bay", "https://lh3.googleusercontent.com/3tGshz_0HRlmq2QEU2nUayT6CoJnvZgqQJZMDrdSPcDNJyZU1aBHcEuufIYxFaMD4z_rQxBZbpnDjhUIwqNQECnFz6tpN5osS7yq=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_8a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
  ],
  "google-pixel-7-pro": [
    seedColor("seed-google-pixel-7-pro-obsidian", "Obsidian", "https://cdnlive.mymobile.pk/uploads/images/438-6a8305f969cfb-google-pixel-7-pro-3.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-7-pro/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "hero", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-7-pro-snow", "Snow", "https://cdnlive.mymobile.pk/uploads/images/440-6a8306026a9de-google-pixel-7-pro-1.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-7-pro/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-7-pro-hazel", "Hazel", "https://cdnlive.mymobile.pk/uploads/images/439-6a8305fde3774-google-pixel-7-pro-2.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-7-pro/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
  ],
  "google-pixel-7": [
    seedColor("seed-google-pixel-7-obsidian", "Obsidian", "https://cdnlive.mymobile.pk/uploads/images/374-6a7f154f753b4-google-pixel-7.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-7/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "hero", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-7-snow", "Snow", "https://cdnlive.mymobile.pk/uploads/images/375-6a7f15527d53b-google-pixel-7-2.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-7/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-7-lemongrass", "Lemongrass", "https://cdnlive.mymobile.pk/uploads/images/376-6a7f15557a1f6-google-pixel-7-1.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-7/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
  ],
  "google-pixel-7a": [
    seedColor("seed-google-pixel-7a-charcoal", "Charcoal", "https://lh3.googleusercontent.com/jR31PRNVGL5j75jo2nDrT4rvulxQrOBbcntDOoqIrjO9yaIDGO-5dK2FShQCkzml8vmixKQ4JG5VLJY9685xwmWxh3GbAk1_eks=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_7a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "hero", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-7a-snow", "Snow", "https://lh3.googleusercontent.com/5_eAQrXTDhaQ7pZ4jXZ3ZEZC0IUSP6X0brTemfMv77Ayx9vaL03iPARGgPdv9t9UNmNJeSGySN80R7I9oKGceFMCWxvpr1mcG0o=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_7a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-7a-sea", "Sea", "https://lh3.googleusercontent.com/xYuKNBOFptSZK8xVRSWuS4mZrPOAWTjKZl0vXvsE7-bOJYbvDV6fNMhoaDtt4pgsPc15NN0ADS_Mv71qtCU_3plNQn-l5Boe-gKN=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_7a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
    seedColor("seed-google-pixel-7a-coral", "Coral", "https://lh3.googleusercontent.com/e1axBnq_hQ-QCj6iXHb-e5fqtOcg70AJXtugMCsCY5RRS5qxvMfOvPEgqtKAbXTAMxGY88bGucFIe_BA7WoKlJBitG1Y_GANfIg=w800", "official-manufacturer", "https://store.google.com/us/config/refurbished_pixel_7a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 512, 512),
  ],
  "google-pixel-6-pro": [
    po("seed-google-pixel-6-pro-stormy-black", "Stormy Black", "https://images.priceoye.pk/google-pixel-6-pro-pakistan-priceoye-lan48-500x500.webp", "https://priceoye.pk/mobiles/google/google-pixel-6-pro", "hero"),
    seedColor("seed-google-pixel-6-pro-cloudy-white", "Cloudy White", "https://cdnlive.mymobile.pk/uploads/images/557-6a8ec098bb616-google-pixel-6-pro.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6-pro/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
  ],
  "google-pixel-6": [
    seedColor("seed-google-pixel-6-stormy-black", "Stormy Black", "https://cdnlive.mymobile.pk/uploads/images/357-6a7d92a259cdb-google-pixel-6.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "hero", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-6-kinda-coral", "Kinda Coral", "https://cdnlive.mymobile.pk/uploads/images/358-6a7d92a5b7f19-google-pixel-6-2.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-6-sorta-seafoam", "Sorta Seafoam", "https://cdnlive.mymobile.pk/uploads/images/359-6a7d92aa3e934-google-pixel-6-1.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
  ],
  "google-pixel-6a": [
    seedColor("seed-google-pixel-6a-charcoal", "Charcoal", "https://cdnlive.mymobile.pk/uploads/images/463-6a8592b576e6e-google-pixel-6a-4.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6a/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "hero", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-6a-chalk", "Chalk", "https://cdnlive.mymobile.pk/uploads/images/464-6a8592b83f873-google-pixel-6a-1.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6a/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
    seedColor("seed-google-pixel-6a-sage", "Sage", "https://cdnlive.mymobile.pk/uploads/images/465-6a8592bab61b0-google-pixel-6a.webp", "authorized-distributor", "https://mymobile.pk/products/google-pixel-6a/", "MyMobile Pakistan Retail Catalog", "Verified direct HTTPS WebP cutout", "color-variant", "2026-12-07", 1200, 1400),
  ],
  "google-pixel-10": [
    seedColor("seed-google-pixel-10-obsidian", "Obsidian", "https://lh3.googleusercontent.com/uKS6tpepgnOv8cPyZiguZjy78QN3u4t8AYgtrLNJPbNUYwq1RXBC9R3q4xx-4gCSYkKJXzxAJvFfurgmkGLB28VcSMRAEMvHNQ=w800", "official-manufacturer", "https://store.google.com/us/product/pixel_10", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "hero", "2026-12-07", 800, 800),
    seedColor("seed-google-pixel-10-frost", "Frost", "https://lh3.googleusercontent.com/kZe13KTBUHP0gilMpAsn_sNj4CNPsDN2sdaawTFpFHkXnsnKPsKzkak0rV8RETT8mMIXi2CqovidA5BAjdq8slaRhcLZO3eeXu4=w800", "official-manufacturer", "https://store.google.com/us/product/pixel_10", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 800, 800),
    seedColor("seed-google-pixel-10-indigo", "Indigo", "https://lh3.googleusercontent.com/0udrEfNYmIpHmSaNU6fWHp3S0YJ4faYdDghUveqZxK4CfJB54EqAuQhJ9KLzY8q0xtRIBFLAQNKPnongqMjW5ry9p4KMpE6Ay7c=w800", "official-manufacturer", "https://store.google.com/us/product/pixel_10", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 800, 800),
    seedColor("seed-google-pixel-10-lemongrass", "Lemongrass", "https://lh3.googleusercontent.com/INS1FNcKTpxGrrtrSv4L2Mde41meyin4qz9N-vghnFJWwhhOY-LF2KUoywzG5E1AIDg09qjemweZHHAAcFrrTKsP1qsvU-I-QpmB=w800", "official-manufacturer", "https://store.google.com/us/product/pixel_10", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN cutout", "color-variant", "2026-12-07", 800, 800),
  ],
  "google-pixel-10-pro": [
    seedColor("seed-google-pixel-10-pro-obsidian", "Obsidian", "https://lh3.googleusercontent.com/7hikSWB2l-Ud3D5ViIpeHdgAb9CrI0TJDM7RLCh0Y2_NNlPCIWjk31UbRLEHLOy0X57rW_ylX5o_qMP5XcCTobrXEhryVXHW=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "hero", "2026-12-07", 800, 598),
    seedColor("seed-google-pixel-10-pro-porcelain", "Porcelain", "https://lh3.googleusercontent.com/bcUVbUQMLQN1ZNMtHeYu9jb_taQtU_wEX1UA7UHHL_watRVemdeXEXJRryHWT8f_iHQDTJrFxZ2sFrfsG9PMsSZA3QJNx3sPCifc=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-07", 800, 598),
    seedColor("seed-google-pixel-10-pro-moonstone", "Moonstone", "https://lh3.googleusercontent.com/QCPwh7yJYZn98Z_BYGfl-uQ9Lr_mOkmcM3dT76qqKVX7zTK_SlRmBdQEGNE9fkRjDcj_-Y5JABqFVJebYL4iKc5DqFprhZ-0udya=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-07", 800, 598),
    seedColor("seed-google-pixel-10-pro-jade", "Jade", "https://lh3.googleusercontent.com/GQbdGxh93Vb1YNo4IHpgAIPrD63ogoxy2yZPIGZDF0R3-EcAzXHYVA5BqsLZac0bMJS5zSeP_-ketDlzT8_kwEUQ2C38c5ofl7us=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-07", 800, 598),
  ],
  "google-pixel-10-pro-xl": [
    seedColor("seed-google-pixel-10-pro-xl-obsidian", "Obsidian", "https://lh3.googleusercontent.com/QldY14IRFx9ouxph8vzQl5uDQ3RHD35RGVV5-ZUGNNrsW7zdcKmVBzOxJpRajy_N-Hamh0KoMaYNLkUJB6jG7MMq3zutxv0R6g=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "hero", "2026-12-07", 800, 598),
    seedColor("seed-google-pixel-10-pro-xl-porcelain", "Porcelain", "https://lh3.googleusercontent.com/QhZ-aIaCQ7wBXs4ECcq6DKJFj8uj8YhYU9q4eVGEz2M4z_yO3LEOteTBoPizW2BFYiJiTQaXiM4niFx_NdW-p4Gw2u-UCLqSzKhe=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-07", 800, 598),
    seedColor("seed-google-pixel-10-pro-xl-moonstone", "Moonstone", "https://lh3.googleusercontent.com/5ZfBB1xdhyVEVqfF0LefrVH5J08uBFlRzi6AmVZKOQKWhPDw9h_sIRzBsmJy5We7hYJL64THHCo0T5_i9U9zFX_ck4SFJADJPSQ=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-07", 800, 598),
    seedColor("seed-google-pixel-10-pro-xl-jade", "Jade", "https://lh3.googleusercontent.com/Xh481EpE6k8HC5Km05AoRoHH9VXnwAEmZipKsBDhcRMfHBsWJ4OokxnqCnsllv6XOAP2IEL4Nug-STfgQv--X_QEjpacTn7kLXg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-10-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-07", 800, 598),
  ],
  "oneplus-12": [
    seedColor("seed-oneplus-12-flowy-emerald", "Flowy Emerald", "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-green.png", "official-manufacturer", "https://www.oneplus.in/12/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-12-silky-black", "Silky Black", "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-black.png", "official-manufacturer", "https://www.oneplus.in/12/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-12-glacial-white", "Glacial White", "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-whtie.png", "official-manufacturer", "https://www.oneplus.in/12/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-11r": [
    seedColor("seed-oneplus-11r-sonic-black", "Sonic Black", "https://oasis.opstatics.com/content/dam/oasis/page/2023/in/oneplus-10t/specs/10r-black.png", "official-manufacturer", "https://www.oneplus.in/11r/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-11r-galactic-silver", "Galactic Silver", "https://oasis.opstatics.com/content/dam/oasis/page/2023/in/oneplus-10t/specs/10r-blue.png", "official-manufacturer", "https://www.oneplus.in/11r/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-11r-solar-red", "Solar Red", "https://oasis.opstatics.com/content/dam/oasis/page/2023/in/product/11r/11r-red.png", "official-manufacturer", "https://www.oneplus.in/11r/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-10-pro": [
    seedColor("seed-oneplus-10-pro-volcanic-black", "Volcanic Black", "https://oasis.opstatics.com/content/dam/oasis/page/2022/operation/mar/0317/EU-IN_Black.png", "official-manufacturer", "https://www.oneplus.in/10-pro/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-10-pro-emerald-forest", "Emerald Forest", "https://oasis.opstatics.com/content/dam/oasis/page/2022/operation/mar/0317/EU-IN_Green.png", "official-manufacturer", "https://www.oneplus.in/10-pro/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-9-pro": [
    seedColor("seed-oneplus-9-pro-morning-mist", "Morning Mist", "https://oasis.opstatics.com/content/dam/oasis/page/2021/9-series/spec-image/9-pro/Morning%20mist-gallery.png", "official-manufacturer", "https://www.oneplus.in/9-pro/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1040, 1040),
    seedColor("seed-oneplus-9-pro-pine-green", "Pine Green", "https://oasis.opstatics.com/content/dam/oasis/page/2021/9-series/spec-image/9-pro/Pine%20green-gallery..png", "official-manufacturer", "https://www.oneplus.in/9-pro/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1040, 1040),
    seedColor("seed-oneplus-9-pro-stellar-black", "Stellar Black", "https://oasis.opstatics.com/content/dam/oasis/page/2021/9-series/spec-image/9-pro/Stellar%20Black-gallery..png", "official-manufacturer", "https://www.oneplus.in/9-pro/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1040, 1040),
  ],
  "oneplus-9": [
    seedColor("seed-oneplus-9-winter-mist", "Winter Mist", "https://oasis.opstatics.com/content/dam/oasis/page/2021/9-series/spec-image/9/Wintermist_9.png", "official-manufacturer", "https://www.oneplus.in/9/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1040, 1040),
    seedColor("seed-oneplus-9-arctic-sky", "Arctic Sky", "https://oasis.opstatics.com/content/dam/oasis/page/2021/9-series/spec-image/9/Arcticsky_9.png", "official-manufacturer", "https://www.oneplus.in/9/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1040, 1040),
    seedColor("seed-oneplus-9-astral-black", "Astral Black", "https://oasis.opstatics.com/content/dam/oasis/page/2021/9-series/spec-image/9/Astralblack_9-min.png", "official-manufacturer", "https://www.oneplus.in/9/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1040, 1040),
  ],
  "oneplus-8-pro": [
    po("seed-oneplus-8-pro-onyx-black", "Onyx Black", "https://images.priceoye.pk/one-plus-8-pro-pakistan-priceoye-u3z0o-500x500.webp", "https://priceoye.pk/mobiles/oneplus/one-plus-8-pro", "hero"),
    po("seed-oneplus-8-pro-glacial-green", "Glacial Green", "https://images.priceoye.pk/one-plus-8-pro-pakistan-priceoye-8169c-500x500.webp", "https://priceoye.pk/mobiles/oneplus/one-plus-8-pro"),
    po("seed-oneplus-8-pro-ultramarine-blue", "Ultramarine Blue", "https://images.priceoye.pk/one-plus-8-pro-pakistan-priceoye-q034g-500x500.webp", "https://priceoye.pk/mobiles/oneplus/one-plus-8-pro"),
  ],
  "oneplus-nord-4": [
    seedColor("seed-oneplus-nord-4-mercurial-silver", "Mercurial Silver", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/avalon/gray.png", "official-manufacturer", "https://www.oneplus.in/nord-4/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-nord-4-oasis-green", "Oasis Green", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/avalon/green.png", "official-manufacturer", "https://www.oneplus.in/nord-4/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-nord-4-obsidian-midnight", "Obsidian Midnight", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/avalon/black.png", "official-manufacturer", "https://www.oneplus.in/nord-4/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-13s": [
    seedColor("seed-oneplus-13s-black-velvet", "Black Velvet", "https://www.oneplus.in/content/dam/oneplus/2025/specs/13s/images/OnePlus13S-Black-Velvet-1080x1080.png", "official-manufacturer", "https://www.oneplus.in/13s/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-13s-pink-satin", "Pink Satin", "https://www.oneplus.in/content/dam/oneplus/2025/specs/13s/images/OnePlus13S-Pink-Satin-1080x1080.png", "official-manufacturer", "https://www.oneplus.in/13s/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-13s-green-silk", "Green Silk", "https://www.oneplus.in/content/dam/oneplus/2025/specs/13s/images/OnePlus13S-Green-Silk-1080x1080.png", "official-manufacturer", "https://www.oneplus.in/13s/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-open": [
    seedColor("seed-oneplus-open-emerald-dusk", "Emerald Dusk", "https://oasis.opstatics.com/content/dam/oasis/page/2023/global/product/hedwig/hedwig-specs-green.png", "official-manufacturer", "https://www.oneplus.in/open/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-open-voyager-black", "Voyager Black", "https://oasis.opstatics.com/content/dam/oasis/page/2023/global/product/hedwig/hedwig-specs-black.png", "official-manufacturer", "https://www.oneplus.in/open/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-10t-5g": [
    seedColor("seed-oneplus-10t-5g-moonstone-black", "Moonstone Black", "https://oasis.opstatics.com/content/dam/oasis/page/2022/operation/july/ovaltine/10T-Black-L.png", "official-manufacturer", "https://www.oneplus.in/10t/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-10t-5g-jade-green", "Jade Green", "https://oasis.opstatics.com/content/dam/oasis/page/2022/operation/july/ovaltine/10T-Green-L.png", "official-manufacturer", "https://www.oneplus.in/10t/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oppo-reno-12-5g": [
    po("seed-oppo-reno-12-5g-astro-silver", "Astro Silver", "https://images.priceoye.pk/oppo-reno-12-pakistan-priceoye-rxq46-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12", "hero"),
    po("seed-oppo-reno-12-5g-matte-brown", "Matte Brown", "https://images.priceoye.pk/oppo-reno-12-pakistan-priceoye-dpk0b-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12"),
  ],
  "oppo-reno-11f-5g": [
    po("seed-oppo-reno-11f-5g-palm-green", "Palm Green", "https://images.priceoye.pk/oppo-reno-11f-5g-pakistan-priceoye-pd9q9-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-11f-5g", "hero"),
    po("seed-oppo-reno-11f-5g-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/oppo-reno-11f-5g-pakistan-priceoye-5mde1-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-11f-5g"),
  ],
  "oppo-f27-pro-plus-5g": [
    seedColor("seed-oppo-f27-pro-plus-5g-midnight-navy", "Midnight Navy", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/f27-pro-plus-5g/listpage-new/427_600-blue-v2.png", "official-manufacturer", "https://www.oppo.com/in/smartphones/series-f/f27-pro-plus-5g/", "Oppo Official Product CDN", "Verified direct HTTPS Oppo color variant asset", "hero", "2026-12-07", 427, 600),
    seedColor("seed-oppo-f27-pro-plus-5g-dusk-pink", "Dusk Pink", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/f27-pro-plus-5g/listpage-new/427_600-pink-v2.png", "official-manufacturer", "https://www.oppo.com/in/smartphones/series-f/f27-pro-plus-5g/", "Oppo Official Product CDN", "Verified direct HTTPS Oppo color variant asset", "color-variant", "2026-12-07", 427, 600),
  ],
  "oppo-f25-pro-5g": [
    seedColor("seed-oppo-f25-pro-5g-lava-red", "Lava Red", "https://rukminim2.flixcart.com/image/832/832/xif0q/mobile/e/q/j/-resized-original-imagybz8gbfsaevs.jpeg?q=80", "authorized-distributor", "https://www.flipkart.com/search?q=oppo+f25+pro+5g+lava+red", "Flipkart Authorized Retail", "Verified direct HTTPS retail product cutout", "hero", "2026-12-07", 624, 832),
    seedColor("seed-oppo-f25-pro-5g-ocean-blue", "Ocean Blue", "https://rukminim2.flixcart.com/image/832/832/xif0q/mobile/z/r/x/-resized-original-imagybz8cxfampzh.jpeg?q=80", "authorized-distributor", "https://www.flipkart.com/search?q=oppo+f25+pro+5g+ocean+blue", "Flipkart Authorized Retail", "Verified direct HTTPS retail product cutout", "color-variant", "2026-12-07", 624, 832),
  ],
  "oppo-find-x8-pro": [
    seedColor("seed-oppo-find-x8-pro-space-black", "Space Black", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x8-series-en/find-x8-pro/listpage/432-600-black.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/", "Oppo Official Product CDN", "Verified direct HTTPS Oppo color variant asset", "hero", "2026-12-07", 433, 600),
    seedColor("seed-oppo-find-x8-pro-pearl-white", "Pearl White", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x8-series-en/find-x8-pro/listpage/432-600-white.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/", "Oppo Official Product CDN", "Verified direct HTTPS Oppo color variant asset", "color-variant", "2026-12-07", 432, 600),
  ],
  "realme-13-pro-plus-5g": [
    seedColor("seed-realme-13-pro-plus-5g-monet-gold", "Monet Gold", "https://rukminim2.flixcart.com/image/832/832/xif0q/mobile/r/u/k/-original-imah38dbzpraunnj.jpeg?q=80", "authorized-distributor", "https://www.flipkart.com/search?q=realme+13+pro+plus+5g", "Flipkart Authorized Retail", "Verified direct HTTPS retail product cutout", "hero", "2026-12-07", 688, 832),
    seedColor("seed-realme-13-pro-plus-5g-emerald-green", "Emerald Green", "https://rukminim2.flixcart.com/image/832/832/xif0q/mobile/2/s/y/-original-imah38dbntayzhpk.jpeg?q=80", "authorized-distributor", "https://www.flipkart.com/search?q=realme+13+pro+plus+5g", "Flipkart Authorized Retail", "Verified direct HTTPS retail product cutout", "color-variant", "2026-12-07", 687, 832),
  ],
  "realme-12-4g": [
    po("seed-realme-12-4g-skyline-silver", "Skyline Silver", "https://images.priceoye.pk/realme-12-pakistan-priceoye-vdabg-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-12", "hero"),
    po("seed-realme-12-4g-pioneer-green", "Pioneer Green", "https://images.priceoye.pk/realme-12-pakistan-priceoye-wp160-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-12"),
  ],
  "realme-12-plus-5g": [
    po("seed-realme-12-plus-5g-navigator-beige", "Navigator Beige", "https://images.priceoye.pk/realme-12-plus-pakistan-priceoye-2wkpg-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-12-5g", "hero"),
    po("seed-realme-12-plus-5g-pioneer-green", "Pioneer Green", "https://images.priceoye.pk/realme-12-plus-pakistan-priceoye-b5vbz-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-12-5g"),
  ],
  "realme-c65": [
    po("seed-realme-c65-starlight-black", "Starlight Black", "https://images.priceoye.pk/realme-c65-pakistan-priceoye-ggqvp-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c65", "hero"),
    po("seed-realme-c65-starlight-purple", "Starlight Purple", "https://images.priceoye.pk/realme-c65-pakistan-priceoye-2l7tg-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c65"),
  ],
  "realme-c63": [
    po("seed-realme-c63-leather-blue", "Leather Blue", "https://images.priceoye.pk/realme-c63-pakistan-priceoye-bsuip-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c63", "hero"),
    po("seed-realme-c63-jade-green", "Jade Green", "https://images.priceoye.pk/realme-c63-pakistan-priceoye-fdmp9-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c63"),
  ],
  "nothing-phone-2a-plus": [
    seedColor("seed-nothing-phone-2a-plus-grey", "Grey", "https://www.mobiledokan.com/media/nothing-phone-2a-plus-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/nothing-phone-2a-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-07", 700, 700),
    seedColor("seed-nothing-phone-2a-plus-black", "Black", "https://www.mobiledokan.com/media/nothing-phone-2a-plus-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/nothing-phone-2a-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-07", 600, 600),
  ],
  "nothing-phone-2": [
    seedColor("seed-nothing-phone-2-dark-grey", "Dark Grey", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/BA_ALAK_200.1001.png?v=1688652012&width=800&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-2?Colour=Dark+Grey", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-07", 800, 528),
    seedColor("seed-nothing-phone-2-white", "White", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/BA_ALAK_190.1001.png?v=1688652012&width=800&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-2?Colour=White", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-07", 800, 528),
  ],
  "nothing-phone-1": [
    seedColor("seed-nothing-phone-1-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/phone1black1600x2160.png?v=1658472677&width=600&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-1?colour=Black", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-07", 600, 810),
    seedColor("seed-nothing-phone-1-white", "White", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/phone1white1600x2160.png?v=1658472677&width=600&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-1?colour=White", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-07", 600, 810),
  ],
  "motorola-edge-40": [
    seedColor("seed-motorola-edge-40-eclipse-black", "Eclipse Black", "https://motorolain.vtexassets.com/arquivos/ids/158547-500-auto/edge40_Black_new.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-08", 500, 500),
    seedColor("seed-motorola-edge-40-nebula-green", "Nebula Green", "https://motorolain.vtexassets.com/arquivos/ids/158549-500-auto/edge40_Reseda-green.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-edge-40-lunar-blue", "Lunar Blue", "https://motorolain.vtexassets.com/arquivos/ids/158548-500-auto/edge40_Blue.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-edge-40-viva-magenta", "Viva Magenta", "https://motorolain.vtexassets.com/arquivos/ids/158550-500-auto/egde40_Viva-Magenta.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
  ],
  "motorola-edge-40-neo": [
    seedColor("seed-motorola-edge-40-neo-black-beauty", "Black Beauty", "https://motorolain.vtexassets.com/arquivos/ids/158521-500-auto/moto-edge-40-neo-pdp-ecom-render-16-color-2-v18wffz1.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40-neo/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-08", 500, 500),
    seedColor("seed-motorola-edge-40-neo-soothing-sea", "Soothing Sea", "https://motorolain.vtexassets.com/arquivos/ids/158526-500-auto/moto-edge-40-neo-pdp-ecom-render-17-color-3-smqzdx76.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40-neo/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-edge-40-neo-caneel-bay", "Caneel Bay", "https://motorolain.vtexassets.com/arquivos/ids/158516-500-auto/moto-edge-40-neo-pdp-ecom-render-5-color-1-9dvdsaf6.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40-neo/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-edge-40-neo-peach-fuzz", "Peach Fuzz", "https://motorolain.vtexassets.com/arquivos/ids/158639-500-auto/edge401.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-edge-40-neo/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
  ],
  "motorola-razr-40-ultra": [
    seedColor("seed-motorola-razr-40-ultra-infinite-black", "Infinite Black", "https://motorolain.vtexassets.com/arquivos/ids/158264-500-auto/razr-40-ultra-ecom-render-1-phantom-black-e32u1b0f.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-08", 500, 500),
    seedColor("seed-motorola-razr-40-ultra-glacier-blue", "Glacier Blue", "https://motorolain.vtexassets.com/arquivos/ids/158628-500-auto/Glacier.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-razr-40-ultra-viva-magenta", "Viva Magenta", "https://motorolain.vtexassets.com/arquivos/ids/158269-500-auto/razr-40-ultra-ecom-render-11-viva-magenta-gj459i2v.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-razr-40-ultra-peach-fuzz", "Peach Fuzz", "https://motorolain.vtexassets.com/arquivos/ids/158633-500-auto/peach1.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
  ],
  "motorola-moto-g84": [
    seedColor("seed-motorola-moto-g84-marshmallow-blue", "Marshmallow Blue", "https://motorolain.vtexassets.com/arquivos/ids/158488-500-auto/motorola-g84-pdp-ecom-render-5-color-1-.png", "official-manufacturer", "https://www.motorola.in/smartphones-moto-g84-5g/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-08", 500, 500),
    seedColor("seed-motorola-moto-g84-midnight-blue", "Midnight Blue", "https://motorolain.vtexassets.com/arquivos/ids/158493-500-auto/motorola-g84-pdp-ecom-render-16-color-2-.png", "official-manufacturer", "https://www.motorola.in/smartphones-moto-g84-5g/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-moto-g84-viva-magenta", "Viva Magenta", "https://motorolain.vtexassets.com/arquivos/ids/158498-500-auto/motorola-g84-pdp-ecom-render-17-color-3-.png", "official-manufacturer", "https://www.motorola.in/smartphones-moto-g84-5g/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
  ],
  "motorola-moto-g54": [
    po("seed-motorola-moto-g54-midnight-blue", "Midnight Blue", "https://images.priceoye.pk/motorola-moto-g54-pakistan-priceoye-mxlga-500x500.webp", "https://priceoye.pk/mobiles/motorola/motorola-moto-g54", "hero"),
    seedColor("seed-motorola-moto-g54-mint-green", "Mint Green", "https://motorolain.vtexassets.com/arquivos/ids/158554-500-auto/g54_Ambrosia.png", "official-manufacturer", "https://www.motorola.in/smartphones-moto-g54-5g/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-moto-g54-pearl-blue", "Pearl Blue", "https://motorolain.vtexassets.com/arquivos/ids/158556-500-auto/g54_little-Boy-Blue.png", "official-manufacturer", "https://www.motorola.in/smartphones-moto-g54-5g/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
  ],
  "infinix-gt-30-pro": [
    seedColor("seed-infinix-gt-30-pro-dark-flare", "Dark Flare", "https://www.mobiledokan.com/media/infinix-gt-30-pro-dark-flare-official-color.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-gt-30-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 900, 900),
    seedColor("seed-infinix-gt-30-pro-shadow-ash", "Shadow Ash", "https://www.mobiledokan.com/media/infinix-gt-30-pro-shadow-ash-official-color-side-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-gt-30-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-infinix-gt-30-pro-blade-white", "Blade White", "https://www.mobiledokan.com/media/infinix-gt-30-pro-blade-white-official-color.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-gt-30-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 900, 900),
  ],
  "infinix-gt-20-pro": [
    po("seed-infinix-gt-20-pro-mecha-blue", "Mecha Blue", "https://images.priceoye.pk/infinix-gt-20-pro-pakistan-priceoye-1nnqg-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-gt-20-pro", "hero"),
    po("seed-infinix-gt-20-pro-mecha-orange", "Mecha Orange", "https://images.priceoye.pk/infinix-gt-20-pro-pakistan-priceoye-0hew4-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-gt-20-pro"),
    po("seed-infinix-gt-20-pro-mecha-silver", "Mecha Silver", "https://images.priceoye.pk/infinix-gt-20-pro-pakistan-priceoye-fzbct-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-gt-20-pro"),
  ],
  "infinix-zero-40-5g": [
    po("seed-infinix-zero-40-5g-rock-black", "Rock Black", "https://images.priceoye.pk/infinix-zero-40-5g-pakistan-priceoye-kovvu-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-zero-40-5g", "hero"),
    po("seed-infinix-zero-40-5g-violet-garden", "Violet Garden", "https://images.priceoye.pk/infinix-zero-40-5g-pakistan-priceoye-t3zks-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-zero-40-5g"),
    po("seed-infinix-zero-40-5g-moving-titanium", "Moving Titanium", "https://images.priceoye.pk/infinix-zero-40-5g-pakistan-priceoye-942sd-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-zero-40-5g"),
  ],
  "infinix-zero-40-4g": [
    po("seed-infinix-zero-40-4g-misty-aqua", "Misty Aqua", "https://images.priceoye.pk/infinix-zero-40-4g-pakistan-priceoye-klaya-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-zero-40", "hero"),
    po("seed-infinix-zero-40-4g-rock-black", "Rock Black", "https://images.priceoye.pk/infinix-zero-40-4g-pakistan-priceoye-li5ro-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-zero-40"),
    po("seed-infinix-zero-40-4g-blossom-glow", "Blossom Glow", "https://images.priceoye.pk/infinix-zero-40-4g-pakistan-priceoye-bbehf-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-zero-40"),
  ],
  "infinix-note-50-pro-plus-5g": [
    seedColor("seed-infinix-note-50-pro-plus-5g-titanium-grey", "Titanium Grey", "https://www.mobiledokan.com/media/infinix-note-50-pro-plus-titanium-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-50-pro-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-infinix-note-50-pro-plus-5g-enchanted-purple", "Enchanted Purple", "https://www.mobiledokan.com/media/infinix-note-50-pro-plus-enchanted-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-50-pro-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
    seedColor("seed-infinix-note-50-pro-plus-5g-racing-edition", "Racing Edition", "https://www.mobiledokan.com/media/infinix-note-50-pro-plus-racing-edition-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-50-pro-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "infinix-note-40": [
    po("seed-infinix-note-40-titan-gold", "Titan Gold", "https://images.priceoye.pk/infinix-note-40-pakistan-priceoye-8cync-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-40", "hero"),
    po("seed-infinix-note-40-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/infinix-note-40-pakistan-priceoye-v1crh-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-40"),
    seedColor("seed-infinix-note-40-racing-edition", "Racing Edition", "https://www.mobiledokan.com/media/infinix-note-40-racing-edition-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "infinix-hot-50-pro": [
    po("seed-infinix-hot-50-pro-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-50-pro-pakistan-priceoye-rtqfq-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro", "hero"),
    po("seed-infinix-hot-50-pro-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-hot-50-pro-pakistan-priceoye-nx569-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro"),
    po("seed-infinix-hot-50-pro-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/infinix-hot-50-pro-pakistan-priceoye-1upew-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro"),
  ],
  "infinix-hot-50": [
    po("seed-infinix-hot-50-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-50-pakistan-priceoye-rfh2y-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50", "hero"),
    po("seed-infinix-hot-50-sage-green", "Sage Green", "https://images.priceoye.pk/infinix-hot-50-pakistan-priceoye-wroth-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50"),
    po("seed-infinix-hot-50-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-hot-50-pakistan-priceoye-qxotu-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50"),
  ],
  "infinix-hot-40-pro": [
    po("seed-infinix-hot-40-pro-palm-blue", "Palm Blue", "https://images.priceoye.pk/infinix-hot-40-pro-pakistan-priceoye-ql92l-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-40-pro", "hero"),
    po("seed-infinix-hot-40-pro-horizon-gold", "Horizon Gold", "https://images.priceoye.pk/infinix-hot-40-pro-pakistan-priceoye-5zlis-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-40-pro"),
    po("seed-infinix-hot-40-pro-starlit-black", "Starlit Black", "https://images.priceoye.pk/infinix-hot-40-pro-pakistan-priceoye-rbk4j-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-40-pro"),
    po("seed-infinix-hot-40-pro-starfall-green", "Starfall Green", "https://images.priceoye.pk/infinix-hot-40-pro-pakistan-priceoye-vwat4-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-40-pro"),
  ],
  "infinix-smart-9": [
    po("seed-infinix-smart-9-metallic-black", "Metallic Black", "https://images.priceoye.pk/infinix-smart-9-pakistan-priceoye-4p4kk-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-9", "hero"),
    po("seed-infinix-smart-9-neo-titanium", "Neo Titanium", "https://images.priceoye.pk/infinix-smart-9-pakistan-priceoye-u1t33-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-9"),
    po("seed-infinix-smart-9-mint-green", "Mint Green", "https://images.priceoye.pk/infinix-smart-9-pakistan-priceoye-yvwoe-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-9"),
    po("seed-infinix-smart-9-sandstone-gold", "Sandstone Gold", "https://images.priceoye.pk/infinix-smart-9-pakistan-priceoye-ncns4-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-9"),
  ],
  "infinix-smart-8-pro": [
    po("seed-infinix-smart-8-pro-rainbow-blue", "Rainbow Blue", "https://images.priceoye.pk/infinix-smart-8-pro-pakistan-priceoye-m6h5c-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-8-pro", "hero"),
    po("seed-infinix-smart-8-pro-galaxy-white", "Galaxy White", "https://images.priceoye.pk/infinix-smart-8-pro-pakistan-priceoye-w3vsy-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-8-pro"),
    po("seed-infinix-smart-8-pro-shiny-gold", "Shiny Gold", "https://images.priceoye.pk/infinix-smart-8-pro-pakistan-priceoye-jdztv-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-8-pro"),
    po("seed-infinix-smart-8-pro-timber-black", "Timber Black", "https://images.priceoye.pk/infinix-smart-8-pro-pakistan-priceoye-1pgz0-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-smart-8-pro"),
  ],
  "infinix-note-40x-5g": [
    seedColor("seed-infinix-note-40x-5g-starlit-black", "Starlit Black", "https://www.mobiledokan.com/media/infinix-note-40x-5g-starlit-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40x-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-infinix-note-40x-5g-lime-green", "Lime Green", "https://www.mobiledokan.com/media/infinix-note-40x-5g-lime-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40x-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
    seedColor("seed-infinix-note-40x-5g-palm-blue", "Palm Blue", "https://www.mobiledokan.com/media/infinix-note-40x-5g-palm-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40x-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "tecno-phantom-v-fold2-5g": [
    po("seed-tecno-phantom-v-fold2-5g-karst-green", "Karst Green", "https://images.priceoye.pk/tecno-phantom-v-fold-2-5g-pakistan-priceoye-me94u-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-phantom-v-fold-2-5g", "hero"),
    po("seed-tecno-phantom-v-fold2-5g-rippling-blue", "Rippling Blue", "https://images.priceoye.pk/tecno-phantom-v-fold-2-5g-pakistan-priceoye-8bo1r-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-phantom-v-fold-2-5g"),
  ],
  "tecno-phantom-v-flip2-5g": [
    po("seed-tecno-phantom-v-flip2-5g-travertine-green", "Travertine Green", "https://images.priceoye.pk/tecno-phantom-v-flip-2-5g-pakistan-priceoye-3ob52-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-phantom-v-flip-2-5g", "hero"),
    po("seed-tecno-phantom-v-flip2-5g-moondust-grey", "Moondust Grey", "https://images.priceoye.pk/tecno-phantom-v-flip-2-5g-pakistan-priceoye-ucfme-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-phantom-v-flip-2-5g"),
  ],
  "tecno-camon-30-premier-5g": [
    po("seed-tecno-camon-30-premier-5g-hawaii-lava-black", "Hawaii Lava Black", "https://images.priceoye.pk/tecno-camon-30-premier-5g-pakistan-priceoye-by08k-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30-premier-5g", "hero"),
    po("seed-tecno-camon-30-premier-5g-alps-snowy-silver", "Alps Snowy Silver", "https://images.priceoye.pk/tecno-camon-30-premier-5g-pakistan-priceoye-ns94x-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30-premier-5g"),
  ],
  "tecno-camon-30s": [
    po("seed-tecno-camon-30s-celestial-black", "Celestial Black", "https://images.priceoye.pk/tecno-camon-v30s-pakistan-priceoye-2hope-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30s", "hero"),
    po("seed-tecno-camon-30s-dawn-gold", "Dawn Gold", "https://images.priceoye.pk/tecno-camon-v30s-pakistan-priceoye-nnxme-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30s"),
    po("seed-tecno-camon-30s-nebula-violet", "Nebula Violet", "https://images.priceoye.pk/tecno-camon-v30s-pakistan-priceoye-4gstc-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30s"),
  ],
  "tecno-camon-30": [
    po("seed-tecno-camon-30-iceland-basaltic-dark", "Iceland Basaltic Dark", "https://images.priceoye.pk/camon-30-pakistan-priceoye-ws0kt-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30", "hero"),
    po("seed-tecno-camon-30-uyuni-salt-white", "Uyuni Salt White", "https://images.priceoye.pk/camon-30-pakistan-priceoye-zotl8-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30"),
    po("seed-tecno-camon-30-sahara-sand-brown", "Sahara Sand Brown", "https://images.priceoye.pk/camon-30-pakistan-priceoye-xuqix-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30"),
  ],
  "tecno-pova-7": [
    seedColor("seed-tecno-pova-7-geek-black", "Geek Black", "https://www.mobiledokan.com/media/tecno-pova-7-geek-black-official.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-pova-7/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 850, 850),
    seedColor("seed-tecno-pova-7-magic-silver", "Magic Silver", "https://www.mobiledokan.com/media/tecno-pova-7-magic-silver-official.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-pova-7/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 850, 850),
  ],
  "tecno-pova-6-pro-5g": [
    po("seed-tecno-pova-6-pro-5g-comet-green", "Comet Green", "https://images.priceoye.pk/tecno-pova-6-pro-pakistan-priceoye-g5acb-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-pova-6-pro", "hero"),
    po("seed-tecno-pova-6-pro-5g-meteorite-grey", "Meteorite Grey", "https://images.priceoye.pk/tecno-pova-6-pro-pakistan-priceoye-89ubh-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-pova-6-pro"),
  ],
  "tecno-pova-6": [
    po("seed-tecno-pova-6-interstellar-blue", "Interstellar Blue", "https://images.priceoye.pk/tecno-pova-6-pakistan-priceoye-2l0uc-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-pova-6", "hero"),
    po("seed-tecno-pova-6-comet-green", "Comet Green", "https://images.priceoye.pk/tecno-pova-6-pakistan-priceoye-6lhg8-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-pova-6"),
    po("seed-tecno-pova-6-meteorite-grey", "Meteorite Grey", "https://images.priceoye.pk/tecno-pova-6-pakistan-priceoye-7cg84-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-pova-6"),
  ],
  "tecno-spark-30": [
    po("seed-tecno-spark-30-orbit-white", "Orbit White", "https://images.priceoye.pk/tecno-spark-30-pakistan-priceoye-6hxpd-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30", "hero"),
    po("seed-tecno-spark-30-orbit-black", "Orbit Black", "https://images.priceoye.pk/tecno-spark-30-pakistan-priceoye-krkzv-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30"),
    po("seed-tecno-spark-30-bumblebee-edition", "Bumblebee Edition", "https://images.priceoye.pk/tecno-spark-30-pakistan-priceoye-j7vm7-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30"),
  ],
  "tecno-spark-20-pro-plus": [
    po("seed-tecno-spark-20-pro-plus-temporal-orbits", "Temporal Orbits", "https://images.priceoye.pk/tecno-spark-20-pro-plus-pakistan-priceoye-vhy8v-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro-plus", "hero"),
    po("seed-tecno-spark-20-pro-plus-lunar-frost", "Lunar Frost", "https://images.priceoye.pk/tecno-spark-20-pro-plus-pakistan-priceoye-51xm0-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro-plus"),
  ],
  "tecno-spark-go-1": [
    po("seed-tecno-spark-go-1-startrail-black", "Startrail Black", "https://images.priceoye.pk/tecno-spark-go-1-pakistan-priceoye-0nxsr-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-1", "hero"),
    po("seed-tecno-spark-go-1-glittery-white", "Glittery White", "https://images.priceoye.pk/tecno-spark-go-1-pakistan-priceoye-ljx8q-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-1"),
    po("seed-tecno-spark-go-1-lime-green", "Lime Green", "https://images.priceoye.pk/tecno-spark-go-1-pakistan-priceoye-g705k-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-1"),
  ],
  "tecno-camon-30s-pro": [
    seedColor("seed-tecno-camon-30s-pro-interstellar-grey", "Interstellar Grey", "https://www.mobiledokan.com/media/tecno-camon-30s-pro-interstellar-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-camon-30s-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 500, 500),
    seedColor("seed-tecno-camon-30s-pro-pearl-gold", "Pearl Gold", "https://www.mobiledokan.com/media/tecno-camon-30s-pro-pearl-gold-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-camon-30s-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-tecno-camon-30s-pro-shim-silver-green", "Shim Silver Green", "https://www.mobiledokan.com/media/tecno-camon-30s-pro-shim-silver-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-camon-30s-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "vivo-v40-lite": [
    seedColor("seed-vivo-v40-lite-titanium-silver", "Titanium Silver", "https://www.mobiledokan.com/media/vivo-v40-lite-titanium-silver-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/vivo-v40-lite/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 1000, 1000),
    seedColor("seed-vivo-v40-lite-carbon-black", "Carbon Black", "https://www.mobiledokan.com/media/vivo-v40-lite-5g-carbon-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/vivo-v40-lite-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "vivo-y200-4g": [
    po("seed-vivo-y200-4g-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/vivo-y200-4g-pakistan-priceoye-djzci-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y200", "hero"),
    po("seed-vivo-y200-4g-emerald-green", "Emerald Green", "https://images.priceoye.pk/vivo-y200-pakistan-priceoye-nwwja-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y200"),
  ],
  "redmi-note-13-pro-5g": [
    seedColor("seed-redmi-note-13-pro-5g-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/1711429379ImSBb.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-redmi-note-13-pro-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 500, 500),
    seedColor("seed-redmi-note-13-pro-5g-aurora-purple", "Aurora Purple", "https://www.mobiledokan.com/media/xiaomi-redmi-note-13-pro-5g-aurora-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-redmi-note-13-pro-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-redmi-note-13-pro-5g-ocean-teal", "Ocean Teal", "https://www.mobiledokan.com/media/xiaomi-redmi-note-13-pro-5g-ocean-teal-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-redmi-note-13-pro-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "poco-x6-5g": [
    seedColor("seed-poco-x6-5g-black", "Black", "https://www.mobiledokan.com/media/xiaomi-poco-x6-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-x6/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 500, 500),
    seedColor("seed-poco-x6-5g-white", "White", "https://www.mobiledokan.com/media/xiaomi-poco-x6-white-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-x6/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-poco-x6-5g-blue", "Blue", "https://www.mobiledokan.com/media/xiaomi-poco-x6-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-x6/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "poco-m6-pro": [
    seedColor("seed-poco-m6-pro-black", "Black", "https://www.mobiledokan.com/media/xiaomi-poco-m6-pro-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-m6-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 500, 500),
    seedColor("seed-poco-m6-pro-blue", "Blue", "https://www.mobiledokan.com/media/xiaomi-poco-m6-pro-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-m6-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-poco-m6-pro-purple", "Purple", "https://www.mobiledokan.com/media/xiaomi-poco-m6-pro-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-m6-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "honor-400-pro": [
    seedColor("seed-honor-400-pro-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-400-pro-midnight-black-official-image-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-400-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-honor-400-pro-lunar-grey", "Lunar Grey", "https://www.mobiledokan.com/media/honor-400-pro-lunar-grey-official-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-400-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
    seedColor("seed-honor-400-pro-tidal-blue", "Tidal Blue", "https://www.mobiledokan.com/media/honor-400-pro-tidal-blue-official-image-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-400-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "huawei-nova-12-se": [
    seedColor("seed-huawei-nova-12-se-green", "Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova12-se/list/green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova12-se/", "Huawei Official Product Gallery", "Verified direct HTTPS Huawei CDN asset (external reference link)", "hero", "2026-12-08", 378, 480),
    seedColor("seed-huawei-nova-12-se-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova12-se/list/white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova12-se/", "Huawei Official Product Gallery", "Verified direct HTTPS Huawei CDN asset (external reference link)", "color-variant", "2026-12-08", 378, 480),
    seedColor("seed-huawei-nova-12-se-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova12-se/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova12-se/", "Huawei Official Product Gallery", "Verified direct HTTPS Huawei CDN asset (external reference link)", "color-variant", "2026-12-08", 378, 480),
  ],
  "nokia-g42-5g": [
    seedColor("seed-nokia-g42-5g-so-purple", "So Purple", "https://cdn.sanity.io/images/nsyec4mj/production/98383668705f1a3ae2c868be023afe7f4b173f79-3234x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-g-42", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "hero", "2026-12-08", 600, 742),
    seedColor("seed-nokia-g42-5g-so-grey", "So Grey", "https://cdn.sanity.io/images/nsyec4mj/production/5a125810d07d9ebbb0b43cab3482e2405e1a869c-3234x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-g-42", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 742),
    seedColor("seed-nokia-g42-5g-so-pink", "So Pink", "https://cdn.sanity.io/images/nsyec4mj/production/3524ad744c2a0d902562ad6950dd3d2951100200-3234x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-g-42", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 742),
  ],
  "nokia-g22": [
    seedColor("seed-nokia-g22-meteor-grey", "Meteor Grey", "https://cdn.sanity.io/images/nsyec4mj/production/69b442eabcf1606bc5534dd66db763370dc6fa53-3254x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-g-22", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "hero", "2026-12-08", 600, 738),
    seedColor("seed-nokia-g22-lagoon-blue", "Lagoon Blue", "https://cdn.sanity.io/images/nsyec4mj/production/a1a7b76e2ac3e59433b103a11fe58830878bad04-1952x2400.webp?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-g-22", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 738),
    seedColor("seed-nokia-g22-so-peach", "So Peach", "https://cdn.sanity.io/images/nsyec4mj/production/8e202498553456c7937c049a5e62459a340cbf8e-3254x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_au/nokia-g-22", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 738),
  ],
  "nokia-c32": [
    seedColor("seed-nokia-c32-charcoal", "Charcoal", "https://cdn.sanity.io/images/nsyec4mj/production/e66375cb08c0137a373f83c4b363848bc5197d20-3247x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-c-32", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "hero", "2026-12-08", 600, 739),
    seedColor("seed-nokia-c32-autumn-green", "Autumn Green", "https://cdn.sanity.io/images/nsyec4mj/production/803868f8759f28bfa1f1dc0bdead5a7551280750-3247x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-c-32", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 739),
    seedColor("seed-nokia-c32-beach-pink", "Beach Pink", "https://cdn.sanity.io/images/nsyec4mj/production/0e3120e918f79f21061b9c4f434c5e50e624519a-3247x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-c-32", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 739),
  ],
  "itel-super-26-ultra": [
    seedColor("seed-itel-super-26-ultra-titanium-silver", "Titanium Silver", "https://www.mobiledokan.com/media/itel-super-26-ultra-silver-official-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-super-26-ultra/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 700, 700),
  ],
  "itel-s25": [
    po("seed-itel-s25-sahara-gleam", "Sahara Gleam", "https://images.priceoye.pk/itel-s25-pakistan-priceoye-bsp3w-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25", "hero"),
    po("seed-itel-s25-mambo-mint", "Mambo Mint", "https://images.priceoye.pk/itel-s25-pakistan-priceoye-tjs7b-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25"),
    po("seed-itel-s25-bromo-black", "Bromo Black", "https://images.priceoye.pk/itel-s25-pakistan-priceoye-foilt-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25"),
  ],
  "itel-s24": [
    po("seed-itel-s24-dawn-white", "Dawn White", "https://images.priceoye.pk/itel-s24-pakistan-priceoye-gdzkl-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s24", "hero"),
    po("seed-itel-s24-starry-black", "Starry Black", "https://images.priceoye.pk/itel-s24-pakistan-priceoye-yovcn-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s24"),
    po("seed-itel-s24-coastline-blue", "Coastline Blue", "https://images.priceoye.pk/itel-s24-pakistan-priceoye-xj9vf-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s24"),
  ],
  "itel-rs4": [
    seedColor("seed-itel-rs4-silvery-white", "Silvery White", "https://www.mobiledokan.com/media/itel-rs4-silvery-white-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-rs4/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-itel-rs4-elegant-beige", "Elegant Beige", "https://www.mobiledokan.com/media/itel-rs4-elegant-beige-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-rs4/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
    seedColor("seed-itel-rs4-lurex-black", "Lurex Black", "https://www.mobiledokan.com/media/itel-rs4-lurex-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-rs4/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "itel-city-100": [
    po("seed-itel-city-100-navy-blue", "Navy Blue", "https://images.priceoye.pk/itel-city-100-pakistan-priceoye-iq3ly-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-city-100", "hero"),
    po("seed-itel-city-100-pure-titanium", "Pure Titanium", "https://images.priceoye.pk/itel-city-100-pakistan-priceoye-thda0-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-city-100"),
    po("seed-itel-city-100-fairy-purple", "Fairy Purple", "https://images.priceoye.pk/itel-city-100-pakistan-priceoye-zo7vy-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-city-100"),
  ],
  "itel-p65": [
    po("seed-itel-p65-cyber-black", "Cyber Black", "https://images.priceoye.pk/itel-p65-pakistan-priceoye-fppon-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-p65", "hero"),
    po("seed-itel-p65-cyber-blaze", "Cyber Blaze", "https://images.priceoye.pk/itel-p65-pakistan-priceoye-blv5p-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-p65"),
    po("seed-itel-p65-cyber-titanium", "Cyber Titanium", "https://images.priceoye.pk/itel-p65-pakistan-priceoye-flxc2-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-p65"),
  ],
  "itel-power-70": [
    seedColor("seed-itel-power-70-black", "Black", "https://www.mobiledokan.com/media/itel-power-70-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-power-70/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-itel-power-70-silver", "Silver", "https://www.mobiledokan.com/media/itel-power-70-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-power-70/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "itel-a80": [
    po("seed-itel-a80-sandstone-black", "Sandstone Black", "https://images.priceoye.pk/itel-a80-pakistan-priceoye-bhk4c-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a80", "hero"),
    po("seed-itel-a80-glacier-white", "Glacier White", "https://images.priceoye.pk/itel-a80-pakistan-priceoye-wagja-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a80"),
    po("seed-itel-a80-wave-blue", "Wave Blue", "https://images.priceoye.pk/itel-a80-pakistan-priceoye-51tyi-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a80"),
  ],
  "zte-redmagic-9s-pro": [
    seedColor("seed-zte-redmagic-9s-pro-sleet", "Sleet (Black)", "https://cdn.shopify.com/s/files/1/0013/1235/8460/files/01.png?v=1722245370&width=800", "official-manufacturer", "https://eu.redmagic.gg/products/redmagic-9s-pro", "REDMAGIC Official Product Storefront", "Verified direct HTTPS REDMAGIC product asset (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-zte-redmagic-9s-pro-cyclone", "Cyclone (Transparent Black)", "https://cdn.shopify.com/s/files/1/0013/1235/8460/files/1-1389.png?v=1722245478&width=800", "official-manufacturer", "https://eu.redmagic.gg/products/redmagic-9s-pro", "REDMAGIC Official Product Storefront", "Verified direct HTTPS REDMAGIC product asset (external reference link)", "color-variant", "2026-12-08", 800, 800),
    seedColor("seed-zte-redmagic-9s-pro-frost", "Frost (White)", "https://cdn.shopify.com/s/files/1/0013/1235/8460/files/1-1388.png?v=1726132975&width=800", "official-manufacturer", "https://eu.redmagic.gg/products/redmagic-9s-pro", "REDMAGIC Official Product Storefront", "Verified direct HTTPS REDMAGIC product asset (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "zte-nubia-neo-3-5g": [
    po("seed-zte-nubia-neo-3-5g-cyber-silver", "Cyber Silver", "https://images.priceoye.pk/zte-nubia-neo-3-pakistan-priceoye-cphc3-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-3-5g", "hero"),
    po("seed-zte-nubia-neo-3-5g-shadow-black", "Shadow Black", "https://images.priceoye.pk/zte-nubia-neo-3-pakistan-priceoye-djqrs-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-3-5g"),
    po("seed-zte-nubia-neo-3-5g-titanium-gold", "Titanium Gold", "https://images.priceoye.pk/zte-nubia-neo-3-pakistan-priceoye-ci3hh-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-3-5g"),
  ],
  "zte-nubia-focus-pro-5g": [
    po("seed-zte-nubia-focus-pro-5g-classic-black", "Classic Black", "https://images.priceoye.pk/zte-nubia-focus-pro-pakistan-priceoye-yq3d8-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-focus-pro-5g", "hero"),
    po("seed-zte-nubia-focus-pro-5g-light-brown", "Light Brown (Vegan Leather)", "https://images.priceoye.pk/zte-nubia-focus-pro-pakistan-priceoye-1rzw3-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-focus-pro-5g"),
  ],
  "zte-nubia-neo-2-5g": [
    po("seed-zte-nubia-neo-2-5g-storm-gray", "Storm Gray", "https://images.priceoye.pk/zte-nubia-neo2-pakistan-priceoye-zvxgs-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-2-5g", "hero"),
    po("seed-zte-nubia-neo-2-5g-sunfire-yellow", "Sunfire Yellow", "https://images.priceoye.pk/zte-nubia-neo2-pakistan-priceoye-9ql8c-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-2-5g"),
    po("seed-zte-nubia-neo-2-5g-frost-silver", "Frost Silver", "https://images.priceoye.pk/zte-nubia-neo2-pakistan-priceoye-zgl2n-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-2-5g"),
  ],
  "zte-blade-v50-design": [
    po("seed-zte-blade-v50-design-diamond-black", "Diamond Black", "https://images.priceoye.pk/zte-blade-v50-design-pakistan-priceoye-bli16-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-blade-v50-design", "hero"),
    po("seed-zte-blade-v50-design-sunrise-violet", "Sunrise Violet", "https://images.priceoye.pk/zte-blade-v50-design-pakistan-priceoye-tmswd-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-blade-v50-design"),
    po("seed-zte-blade-v50-design-beach-green", "Beach Green", "https://images.priceoye.pk/zte-blade-v50-design-pakistan-priceoye-1rw9d-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-blade-v50-design"),
  ],
  "zte-nubia-music": [
    po("seed-zte-nubia-music-pop-art", "Pop Art", "https://images.priceoye.pk/zte-nubia-music-pakistan-priceoye-k0bca-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-music", "hero"),
    po("seed-zte-nubia-music-zeal-orange", "Zeal Orange", "https://images.priceoye.pk/zte-nubia-music-pakistan-priceoye-pnoe2-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-music"),
  ],
  "sparx-note-20": [
    seedColor("seed-sparx-note-20-midnight-black", "Midnight Black", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Note-20-Elegant-Black.jpg?v=1764165995&width=800", "official-manufacturer", "https://sparx.pk/products/note-20", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "sparx-neo-16-pro": [
    seedColor("seed-sparx-neo-16-pro-ocean-blue", "Ocean Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Productimages_06.webp?v=1794215889&width=800", "official-manufacturer", "https://sparx.pk/products/neo-16-pro", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "sparx-edge-20-pro": [
    seedColor("seed-sparx-edge-20-pro-twilight-black", "Twilight Black", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Edge-20-Pro-Twilight-Black.jpg?v=1719561640&width=800", "official-manufacturer", "https://sparx.pk/products/edge-20-pro", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-sparx-edge-20-pro-sparkling-blue", "Sparkling Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Edge-20-Pro-Sparkling-Blue.jpg?v=1721641402&width=800", "official-manufacturer", "https://sparx.pk/products/edge-20-pro", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "sparx-edge-20": [
    po("seed-sparx-edge-20-emerald-green", "Emerald Green", "https://images.priceoye.pk/sparx-edge-20-pakistan-priceoye-wnah4-500x500.webp", "https://priceoye.pk/mobiles/sparx/sparx-edge-20", "hero"),
    seedColor("seed-sparx-edge-20-majestic-golden", "Majestic Golden", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Edge-20-Majestic-Golden.jpg?v=1757068946&width=800", "official-manufacturer", "https://sparx.pk/products/edge-20", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
    po("seed-sparx-edge-20-elegant-grey", "Elegant Grey", "https://images.priceoye.pk/sparx-edge-20-pakistan-priceoye-62mhs-500x500.webp", "https://priceoye.pk/mobiles/sparx/sparx-edge-20"),
  ],
  "sparx-note-12": [
    seedColor("seed-sparx-note-12-lime-green", "Lime Green", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Note12.jpg?v=1744199272&width=800", "official-manufacturer", "https://sparx.pk/products/note-12", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-sparx-note-12-aqua-blue", "Aqua Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/SParxNote12AquaBlue.jpg?v=1744199272&width=800", "official-manufacturer", "https://sparx.pk/products/note-12", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "sparx-neo-7-ultra": [
    seedColor("seed-sparx-neo-7-ultra-luxury-gold", "Luxury Gold", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo7-Ultra-Luxury-Gold_2.jpg?v=1710410479&width=800", "official-manufacturer", "https://sparx.pk/products/neo-7-ultra", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-sparx-neo-7-ultra-arctic-pearl", "Arctic Pearl", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo7ultraBlue_jpg_png.jpg?v=1710410479&width=800", "official-manufacturer", "https://sparx.pk/products/neo-7-ultra", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
    po("seed-sparx-neo-7-ultra-golden-haze", "Golden Haze", "https://images.priceoye.pk/sparx-neo-7-ultra-pakistan-priceoye-8fxyz-500x500.webp", "https://priceoye.pk/mobiles/sparx/sparx-neo-7-ultra"),
  ],
  "sparx-neo-8-plus": [
    seedHero("seed-sparx-neo-8-plus-hero", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo8-Plus-Mystique-Blue_2.jpg?v=1723208491&width=800", "official-manufacturer", "https://sparx.pk/products/neo-8-plus", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "2026-12-08", 800, 800),
  ],
  "sparx-neo-8-pro": [
    seedHero("seed-sparx-neo-8-pro-hero", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo8-Plus-Mystique-Blue_2_5ebeea4e-54aa-471f-a245-5bc57366be0b.jpg?v=1721642368&width=800", "official-manufacturer", "https://sparx.pk/products/neo-8-pro", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "2026-12-08", 800, 800),
  ],
  "vgotel-note-24": [
    seedColor("seed-vgotel-note-24-midnight-black", "Midnight Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Note-24-1000x1000-glory-black.jpg?v=1755198035&width=800", "official-manufacturer", "https://www.vgotel.com/products/note-24", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "vgotel-new-16-pro": [
    seedColor("seed-vgotel-new-16-pro-carbon-black", "Carbon Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New16-Pro-1000x1000-Black.jpg?v=1755498503&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-16-pro", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-new-16-pro-emerald-blue", "Emerald Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New16-Pro-1000x1000-Blue.jpg?v=1755498503&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-16-pro", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "vgotel-note-23": [
    seedColor("seed-vgotel-note-23-dark-green", "Dark Green", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Note-23-1000x1000-dark-green.jpg?v=1755198077&width=800", "official-manufacturer", "https://www.vgotel.com/products/note-23", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-note-23-dark-blue", "Dark Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Note-23-1000x1000-dark-blue.jpg?v=1755198077&width=800", "official-manufacturer", "https://www.vgotel.com/products/note-23", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "vgotel-new-24": [
    seedColor("seed-vgotel-new-24-midnight-black", "Midnight Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-24-1000x1000-Black.jpg?v=1755198072&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-24", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-new-24-ocean-blue", "Ocean Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-24-1000x1000-Indigo.jpg?v=1755198072&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-24", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "vgotel-new-20": [
    seedColor("seed-vgotel-new-20-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-20-1000x1000-Black.jpg?v=1755198068&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-20", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-new-20-blue", "Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-20-1000x1000-Blue.jpg?v=1755198068&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-20", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "vgotel-smart-8": [
    seedColor("seed-vgotel-smart-8-cyber-blue", "Cyber Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart-8-1000x1000-Cyber-Blue.jpg?v=1755198027&width=800", "official-manufacturer", "https://www.vgotel.com/products/smart-8", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "vgotel-new-15": [
    seedColor("seed-vgotel-new-15-gold", "Gold", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/new15-gold.jpg?v=1755198069&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-15", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-new-15-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/new15-black.jpg?v=1755198069&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-15", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "vgotel-new-12": [
    seedHero("seed-vgotel-new-12-hero", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-12-1000x1000-Gray.jpg?v=1755198074&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-12", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-new-12-blue", "Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-12-1000x1000-silver-blue.jpg?v=1755198074&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-12", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "dcode-bold-3-pro": [
    seedHero("seed-dcode-bold-3-pro-hero", "https://images.priceoye.pk/dcode-bold-3-pro-pakistan-priceoye-ev9rv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-bold-3-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-09", 500, 500),
    po("seed-dcode-bold-3-pro-emerald-green", "Emerald Green", "https://images.priceoye.pk/dcode-bold-3-pro-pakistan-priceoye-41dh5-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-bold-3-pro"),
  ],
  "dcode-bold-4": [
    po("seed-dcode-bold-4-arctic-white", "Arctic White", "https://images.priceoye.pk/decode-bold-4-pakistan-priceoye-b0vxc-500x500.webp", "https://priceoye.pk/mobiles/dcode/decode-bold-4", "hero"),
  ],
  "dcode-bold-3": [
    po("seed-dcode-bold-3-berry-purple", "Berry Purple", "https://images.priceoye.pk/dcode-bold-3-pakistan-priceoye-g42xf-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-bold-3", "hero"),
    po("seed-dcode-bold-3-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-bold-3-pakistan-priceoye-xzyga-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-bold-3"),
  ],
  "dcode-cygnal-4-pro": [
    seedHero("seed-dcode-cygnal-4-pro-hero", "https://images.priceoye.pk/dcode-cygnal-4-pro-pakistan-priceoye-suboj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-09", 500, 500),
    po("seed-dcode-cygnal-4-pro-sapphire-blue", "Sapphire Blue", "https://images.priceoye.pk/dcode-cygnal-4-pro-pakistan-priceoye-mes50-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4-pro"),
  ],
  "dcode-cygnal-4": [
    po("seed-dcode-cygnal-4-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-refh7-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4", "hero"),
    po("seed-dcode-cygnal-4-iris-purple", "Iris Purple", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-1qr3l-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4"),
    po("seed-dcode-cygnal-4-sapphire-blue", "Sapphire Blue", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-3xovd-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4"),
    po("seed-dcode-cygnal-4-arctic-white", "Arctic White", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-2vcno-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4"),
  ],
  "dcode-cygnal-3": [
    seedHero("seed-dcode-cygnal-3-hero", "https://images.priceoye.pk/dcode-cygnal-3-pakistan-priceoye-50x0c-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-09", 500, 500),
    po("seed-dcode-cygnal-3-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-3-pakistan-priceoye-bt3c6-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3"),
  ],
  "dcode-cygnal-3-lite": [
    po("seed-dcode-cygnal-3-lite-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-xaoac-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite", "hero"),
    po("seed-dcode-cygnal-3-lite-berry-purple", "Berry Purple", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-gpvh6-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite"),
    po("seed-dcode-cygnal-3-lite-morning-blue", "Morning Blue", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-cfpsj-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite"),
    po("seed-dcode-cygnal-3-lite-gunmetal-gray", "Gunmetal Gray", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-o0kjh-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite"),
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
          ? 'DialSpecs Local Studio Asset'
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
