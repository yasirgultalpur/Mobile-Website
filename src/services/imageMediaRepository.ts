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
    seedColor("seed-samsung-galaxy-s24-ultra-titanium-gray", "Titanium Gray", "https://images.samsung.com/is/image/samsung/p6pim/uk/2401/gallery/uk-galaxy-s24-ultra-491396-sm-s928bztgeub-539464101?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s24-ultra/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "hero", "2026-12-05", 1164, 776),
    po("seed-samsung-galaxy-s24-ultra-titanium-black", "Titanium Black", "https://images.priceoye.pk/samsung-galaxy-s24-ultra-pakistan-priceoye-0kp8e-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra"),
    po("seed-samsung-galaxy-s24-ultra-titanium-violet", "Titanium Violet", "https://images.priceoye.pk/samsung-galaxy-s24-ultra-pakistan-priceoye-k3tm5-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-ultra"),
  ],
  "apple-iphone-16-pro-max": [
    seedColor("seed-apple-iphone-16-pro-max-desert-titanium", "Desert Titanium", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121032-iphone-16-pro-max.png", "official-manufacturer", "https://support.apple.com/en-us/121032", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "hero", "2026-12-05", 1000, 1000),
    po("seed-apple-iphone-16-pro-max-natural-titanium", "Natural Titanium", "https://images.priceoye.pk/apple-iphone-16-pro-max-pakistan-priceoye-4kurn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16-pro-max"),
    po("seed-apple-iphone-16-pro-max-black-titanium", "Black Titanium", "https://images.priceoye.pk/apple-iphone-16-pro-max-pakistan-priceoye-o2qpn-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16-pro-max"),
  ],
  "xiaomi-14t-pro": [
    po("seed-xiaomi-14t-pro-titan-black", "Titan Black", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-u48zd-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro", "hero"),
    po("seed-xiaomi-14t-pro-titan-blue", "Titan Blue", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-b4ov8-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro"),
    seedColor("seed-xiaomi-14t-pro-titan-gray", "Titan Gray", "https://images.priceoye.pk/xiaomi-14t-pro-pakistan-priceoye-na3cg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v40-5g": [
    po("seed-vivo-v40-5g-moonlight-silver", "Moonlight Silver", "https://images.priceoye.pk/vivo-v40-pakistan-priceoye-15rhx-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v40"),
    po("seed-vivo-v40-5g-nebula-purple", "Nebula Purple", "https://images.priceoye.pk/vivo-v40-pakistan-priceoye-msyhd-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v40"),
    seedHero("seed-vivo-v40-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1724299274550/c3ec6883e368956ed04f64504e860273.png", "official-manufacturer", "https://www.vivo.com/en/products/param/v40", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "infinix-note-40-pro": [
    po("seed-infinix-note-40-pro-titan-gold", "Titan Gold", "https://images.priceoye.pk/infinix-note-40-pro-pakistan-priceoye-n4uwu-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-40-pro", "hero"),
    seedColor("seed-infinix-note-40-pro-vintage-green", "Vintage Green", "https://images.priceoye.pk/infinix-note-40-pro-pakistan-priceoye-r52ud-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-40-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a55-5g": [
    po("seed-samsung-galaxy-a55-5g-awesome-iceblue", "Awesome Iceblue", "https://images.priceoye.pk/samsung-galaxy-a55-5g-pakistan-priceoye-y8qkp-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a55-5g", "hero"),
    po("seed-samsung-galaxy-a55-5g-awesome-navy", "Awesome Navy", "https://images.priceoye.pk/samsung-galaxy-a55-5g-pakistan-priceoye-otyr1-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a55-5g"),
    po("seed-samsung-galaxy-a55-5g-awesome-lilac", "Awesome Lilac", "https://images.priceoye.pk/samsung-galaxy-a55-5g-pakistan-priceoye-5ybpv-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a55-5g"),
  ],
  "apple-iphone-15": [
    po("seed-apple-iphone-15-black", "Black", "https://images.priceoye.pk/apple-iphone-15-pakistan-priceoye-mxvta-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-15", "hero"),
    po("seed-apple-iphone-15-blue", "Blue", "https://images.priceoye.pk/apple-iphone-15-pakistan-priceoye-e2wm8-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-15"),
    po("seed-apple-iphone-15-pink", "Pink", "https://images.priceoye.pk/apple-iphone-15-pakistan-priceoye-mue4c-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-15"),
  ],
  "xiaomi-redmi-note-13-pro": [
    po("seed-xiaomi-redmi-note-13-pro-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-13-pro-pakistan-priceoye-8zikv-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13-pro", "hero"),
    po("seed-xiaomi-redmi-note-13-pro-forest-green", "Forest Green", "https://images.priceoye.pk/xiaomi-redmi-note-13-pro-pakistan-priceoye-yunsm-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13-pro"),
    po("seed-xiaomi-redmi-note-13-pro-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/xiaomi-redmi-note-13-pro-pakistan-priceoye-mcnm6-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13-pro"),
  ],
  "vivo-y100": [
    po("seed-vivo-y100-breeze-green", "Breeze Green", "https://images.priceoye.pk/vivo-y100-pakistan-priceoye-hi11w-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y100", "hero"),
    po("seed-vivo-y100-crystal-black", "Crystal Black", "https://images.priceoye.pk/vivo-y100-pakistan-priceoye-felpy-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y100"),
  ],
  "oppo-reno-12f-5g": [
    po("seed-oppo-reno-12f-5g-amber-orange", "Amber Orange", "https://images.priceoye.pk/oppo-reno-12f-5g-pakistan-priceoye-6h5y8-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12f-5g", "hero"),
    po("seed-oppo-reno-12f-5g-olive-green", "Olive Green", "https://images.priceoye.pk/oppo-reno-12f-5g-pakistan-priceoye-up4qr-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12f-5g"),
  ],
  "oppo-a3": [
    po("seed-oppo-a3-sparkle-black", "Sparkle Black", "https://images.priceoye.pk/oppo-a3-pakistan-priceoye-aiblq-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a3", "hero"),
    po("seed-oppo-a3-starlight-white", "Starlight White", "https://images.priceoye.pk/oppo-a3-pakistan-priceoye-yjvsc-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a3"),
  ],
  "infinix-hot-50-pro-plus": [
    po("seed-infinix-hot-50-pro-plus-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-hot-50-pro-plus-pakistan-priceoye-7mekx-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro-plus", "hero"),
    po("seed-infinix-hot-50-pro-plus-dreamy-purple", "Dreamy Purple", "https://images.priceoye.pk/infinix-hot-50-pro-plus-pakistan-priceoye-krkvs-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro-plus"),
    po("seed-infinix-hot-50-pro-plus-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-50-pro-plus-pakistan-priceoye-0z7gp-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-50-pro-plus"),
  ],
  "tecno-camon-30-pro-5g": [
    po("seed-tecno-camon-30-pro-5g-iceland-basaltic-dark", "Iceland Basaltic Dark", "https://images.priceoye.pk/tecno-camon-30-pro-5g-pakistan-priceoye-opnl3-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30-pro-5g", "hero"),
    po("seed-tecno-camon-30-pro-5g-alps-snowy-silver", "Alps Snowy Silver", "https://images.priceoye.pk/tecno-camon-30-pro-5g-pakistan-priceoye-1flhc-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-30-pro-5g"),
  ],
  "tecno-spark-30c": [
    po("seed-tecno-spark-30c-orbit-black", "Orbit Black", "https://images.priceoye.pk/tecno-spark-30c-pakistan-priceoye-zheaz-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30c", "hero"),
    po("seed-tecno-spark-30c-orbit-white", "Orbit White", "https://images.priceoye.pk/tecno-spark-30c-pakistan-priceoye-uwx49-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30c"),
  ],
  "realme-13-plus-5g": [
    po("seed-realme-13-plus-5g-victory-gold", "Victory Gold", "https://images.priceoye.pk/realme-13-plus-5g-pakistan-priceoye-269o1-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-13-plus-5g", "hero"),
    po("seed-realme-13-plus-5g-speed-green", "Speed Green", "https://images.priceoye.pk/realme-13-plus-5g-pakistan-priceoye-le1dk-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-13-plus-5g"),
  ],
  "realme-c67": [
    po("seed-realme-c67-sunny-oasis", "Sunny Oasis", "https://images.priceoye.pk/realme-c67-pakistan-priceoye-5qg8f-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c67", "hero"),
    po("seed-realme-c67-black-rock", "Black Rock", "https://images.priceoye.pk/realme-c67-pakistan-priceoye-ug90z-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c67"),
  ],
  "samsung-galaxy-s25-ultra": [
    po("seed-samsung-galaxy-s25-ultra-titanium-silverblue", "Titanium Silverblue", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-c7mzk-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra", "hero"),
    po("seed-samsung-galaxy-s25-ultra-titanium-black", "Titanium Black", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-bbrjh-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra"),
    po("seed-samsung-galaxy-s25-ultra-titanium-gray", "Titanium Gray", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-t8bu2-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra"),
    po("seed-samsung-galaxy-s25-ultra-titanium-whitesilver", "Titanium Whitesilver", "https://images.priceoye.pk/samsung-galaxy-s25-ultra-pakistan-priceoye-ra80n-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-ultra"),
  ],
  "samsung-galaxy-a56-5g": [
    po("seed-samsung-galaxy-a56-5g-awesome-graphite", "Awesome Graphite", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-flj6a-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g", "hero"),
    po("seed-samsung-galaxy-a56-5g-awesome-lightgray", "Awesome Lightgray", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-nigrr-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g"),
    po("seed-samsung-galaxy-a56-5g-awesome-olive", "Awesome Olive", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-j72a2-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g"),
    po("seed-samsung-galaxy-a56-5g-awesome-pink", "Awesome Pink", "https://images.priceoye.pk/samsung-galaxy-a56-pakistan-priceoye-xdz17-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a56-5g"),
  ],
  "samsung-galaxy-a16": [
    po("seed-samsung-galaxy-a16-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a16-pakistan-priceoye-t80oz-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a16", "hero"),
    po("seed-samsung-galaxy-a16-light-green", "Light Green", "https://images.priceoye.pk/samsung-galaxy-a16-pakistan-priceoye-ppyz0-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a16"),
    po("seed-samsung-galaxy-a16-gray", "Gray", "https://images.priceoye.pk/samsung-galaxy-a16-pakistan-priceoye-v7l1c-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a16"),
  ],
  "samsung-galaxy-a06": [
    po("seed-samsung-galaxy-a06-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a06-pakistan-priceoye-hvk7q-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a06", "hero"),
    po("seed-samsung-galaxy-a06-light-blue", "Light Blue", "https://images.priceoye.pk/samsung-galaxy-a06-pakistan-priceoye-3fjzw-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a06"),
    po("seed-samsung-galaxy-a06-gold", "Gold", "https://images.priceoye.pk/samsung-galaxy-a06-pakistan-priceoye-ld45y-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a06"),
  ],
  "apple-iphone-16e": [
    po("seed-apple-iphone-16e-black", "Black", "https://images.priceoye.pk/apple-iphone-16e-pakistan-priceoye-yvkjb-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16e", "hero"),
    po("seed-apple-iphone-16e-white", "White", "https://images.priceoye.pk/apple-iphone-16e-pakistan-priceoye-3d27e-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16e"),
  ],
  "apple-iphone-16": [
    po("seed-apple-iphone-16-ultramarine", "Ultramarine", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-93x9e-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16", "hero"),
    po("seed-apple-iphone-16-teal", "Teal", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-1idui-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
    po("seed-apple-iphone-16-pink", "Pink", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-vkh22-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
    po("seed-apple-iphone-16-white", "White", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-uig0w-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
    po("seed-apple-iphone-16-black", "Black", "https://images.priceoye.pk/apple-iphone-16-pakistan-priceoye-dlnsf-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-16"),
  ],
  "xiaomi-15": [
    po("seed-xiaomi-15-black", "Black", "https://images.priceoye.pk/xiaomi-15-pakistan-priceoye-6uvis-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15", "hero"),
    po("seed-xiaomi-15-white", "White", "https://images.priceoye.pk/xiaomi-15-pakistan-priceoye-3tz3v-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15"),
    po("seed-xiaomi-15-mint-green", "Mint Green", "https://images.priceoye.pk/xiaomi-15-pakistan-priceoye-win33-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15"),
  ],
  "redmi-note-14-pro-plus-5g": [
    po("seed-redmi-note-14-pro-plus-5g-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-dcuyr-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro-plus", "hero"),
    po("seed-redmi-note-14-pro-plus-5g-frost-blue", "Frost Blue", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-futbw-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro-plus"),
    po("seed-redmi-note-14-pro-plus-5g-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-plus-pakistan-priceoye-pqiez-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro-plus"),
  ],
  "redmi-note-14-pro": [
    po("seed-redmi-note-14-pro-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-pakistan-priceoye-1o4ij-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro", "hero"),
    po("seed-redmi-note-14-pro-aurora-purple", "Aurora Purple", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-pakistan-priceoye-ruiew-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro"),
    po("seed-redmi-note-14-pro-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/xiaomi-redmi-note-14-pro-pakistan-priceoye-kw3ds-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14-pro"),
  ],
  "redmi-note-14": [
    po("seed-redmi-note-14-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-14-pakistan-priceoye-zper5-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14", "hero"),
    po("seed-redmi-note-14-mist-purple", "Mist Purple", "https://images.priceoye.pk/xiaomi-redmi-note-14-pakistan-priceoye-c25un-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14"),
    po("seed-redmi-note-14-lime-green", "Lime Green", "https://images.priceoye.pk/xiaomi-redmi-note-14-pakistan-priceoye-eli5s-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-14"),
  ],
  "poco-x7-pro-5g": [
    po("seed-poco-x7-pro-5g-black-yellow", "Black / Yellow", "https://images.priceoye.pk/xiaomi-poco-x7-pro-pakistan-priceoye-54y5r-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x7-pro", "hero"),
    po("seed-poco-x7-pro-5g-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/xiaomi-poco-x7-pro-pakistan-priceoye-vjkkq-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x7-pro"),
    po("seed-poco-x7-pro-5g-green", "Green", "https://images.priceoye.pk/xiaomi-poco-x7-pro-pakistan-priceoye-tt57r-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x7-pro"),
  ],
  "poco-c75": [
    po("seed-poco-c75-black", "Black", "https://images.priceoye.pk/xiaomi-poco-c75-pakistan-priceoye-neoe0-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c75", "hero"),
    po("seed-poco-c75-gold", "Gold", "https://images.priceoye.pk/xiaomi-poco-c75-pakistan-priceoye-z87fx-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c75"),
    po("seed-poco-c75-green", "Green", "https://images.priceoye.pk/xiaomi-poco-c75-pakistan-priceoye-cey2t-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c75"),
  ],
  "vivo-v50-5g": [
    seedColor("seed-vivo-v50-5g-rose-red", "Rose Red", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1739850044979/f893bbacc6ad4d8d152e542280a43e3a.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v50", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset", "hero", "2026-12-03"),
    seedColor("seed-vivo-v50-5g-starry-night", "Starry Night", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1739850049648/2c6a933404819259b253d50189fbed4f.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v50", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-vivo-v50-5g-titanium-grey", "Titanium Grey", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1739850054680/c80e59cb3532b0240deb3c10b2576a06.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v50", "Vivo Official Product CDN", "Verified direct HTTPS Vivo color variant asset", "color-variant", "2026-12-03"),
  ],
  "vivo-y29": [
    po("seed-vivo-y29-noble-brown", "Noble Brown", "https://images.priceoye.pk/vivo-y29-pakistan-priceoye-2233y-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y29", "hero"),
    po("seed-vivo-y29-elegant-white", "Elegant White", "https://images.priceoye.pk/vivo-y29-pakistan-priceoye-atc7c-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y29"),
  ],
  "oppo-reno-13-5g": [
    po("seed-oppo-reno-13-5g-plume-white", "Plume White", "https://images.priceoye.pk/oppo-reno-13-pakistan-priceoye-7tov3-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13", "hero"),
    po("seed-oppo-reno-13-5g-luminous-blue", "Luminous Blue", "https://images.priceoye.pk/oppo-reno-13-pakistan-priceoye-l2ny5-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13"),
  ],
  "oppo-reno-13f-5g": [
    po("seed-oppo-reno-13f-5g-plume-purple", "Plume Purple", "https://images.priceoye.pk/oppo-reno-13f-pakistan-priceoye-18dw9-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13f", "hero"),
    po("seed-oppo-reno-13f-5g-graphite-grey", "Graphite Grey", "https://images.priceoye.pk/oppo-reno-13f-pakistan-priceoye-zgi3h-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-13f"),
  ],
  "infinix-note-50-pro": [
    po("seed-infinix-note-50-pro-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-note-50-pro-pakistan-priceoye-l01ra-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50-pro", "hero"),
    po("seed-infinix-note-50-pro-enchanted-purple", "Enchanted Purple", "https://images.priceoye.pk/infinix-note-50-pro-pakistan-priceoye-9g190-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50-pro"),
    po("seed-infinix-note-50-pro-racing-edition", "Racing Edition", "https://images.priceoye.pk/infinix-note-50-pro-pakistan-priceoye-cnwtj-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50-pro"),
  ],
  "infinix-note-50": [
    po("seed-infinix-note-50-mountain-shade", "Mountain Shade", "https://images.priceoye.pk/infinix-note-50-pakistan-priceoye-vdo4l-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50", "hero"),
    po("seed-infinix-note-50-ruby-red", "Ruby Red", "https://images.priceoye.pk/infinix-note-50-pakistan-priceoye-kqoc6-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50"),
    po("seed-infinix-note-50-shadow-black", "Shadow Black", "https://images.priceoye.pk/infinix-note-50-pakistan-priceoye-m318o-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-note-50"),
  ],
  "tecno-camon-40-pro": [
    po("seed-tecno-camon-40-pro-emerald-lake-green", "Emerald Lake Green", "https://images.priceoye.pk/tecno-camon-40-pro-pakistan-priceoye-wcoa0-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-pro", "hero"),
    po("seed-tecno-camon-40-pro-galaxy-black", "Galaxy Black", "https://images.priceoye.pk/tecno-camon-40-pro-pakistan-priceoye-9ml75-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-pro"),
    po("seed-tecno-camon-40-pro-glacier-white", "Glacier White", "https://images.priceoye.pk/tecno-camon-40-pro-pakistan-priceoye-1hfqu-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-pro"),
  ],
  "tecno-camon-40": [
    po("seed-tecno-camon-40-emerald-glow-green", "Emerald Glow Green", "https://images.priceoye.pk/tecno-camon-40-pakistan-priceoye-s4dmv-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40", "hero"),
    po("seed-tecno-camon-40-galaxy-black", "Galaxy Black", "https://images.priceoye.pk/tecno-camon-40-pakistan-priceoye-tmgyn-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40"),
    po("seed-tecno-camon-40-glacier-white", "Glacier White", "https://images.priceoye.pk/tecno-camon-40-pakistan-priceoye-w1xqa-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40"),
  ],
  "tecno-spark-30-pro": [
    po("seed-tecno-spark-30-pro-obsidian-edge", "Obsidian Edge", "https://images.priceoye.pk/tecno-spark-30-pro-pakistan-priceoye-78fry-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30-pro", "hero"),
    po("seed-tecno-spark-30-pro-arctic-glow", "Arctic Glow", "https://images.priceoye.pk/tecno-spark-30-pro-pakistan-priceoye-ulqot-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-30-pro"),
  ],
  "realme-14-pro-plus-5g": [
    seedColor("seed-realme-14-pro-plus-5g-pearl-white", "Pearl White", "https://image01.realme.net/general/20250115/1736912228515483d1ef6d376481fbccf52a9bd3c1fce.png", "official-manufacturer", "https://www.realme.com/in/realme-14-pro-plus-5g", "Realme Official Product CDN", "Verified direct HTTPS Realme color variant asset", "hero", "2026-12-03"),
    seedColor("seed-realme-14-pro-plus-5g-suede-grey", "Suede Grey", "https://image01.realme.net/general/20250115/173691224676592ceda8c0b434267a660c29241eb4d98.png", "official-manufacturer", "https://www.realme.com/in/realme-14-pro-plus-5g", "Realme Official Product CDN", "Verified direct HTTPS Realme color variant asset", "color-variant", "2026-12-03"),
  ],
  "realme-c75": [
    po("seed-realme-c75-lightning-gold", "Lightning Gold", "https://images.priceoye.pk/realme-c75-pakistan-priceoye-jr6z6-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75", "hero"),
    po("seed-realme-c75-storm-black", "Storm Black", "https://images.priceoye.pk/realme-c75-pakistan-priceoye-laaii-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75"),
  ],
  "honor-x9c-5g": [
    po("seed-honor-x9c-5g-titanium-purple", "Titanium Purple", "https://images.priceoye.pk/honor-x9c-pakistan-priceoye-rqu3f-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x9c", "hero"),
    po("seed-honor-x9c-5g-jade-cyan", "Jade Cyan", "https://images.priceoye.pk/honor-x9c-pakistan-priceoye-763f5-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x9c"),
    po("seed-honor-x9c-5g-titanium-black", "Titanium Black", "https://images.priceoye.pk/honor-x9c-pakistan-priceoye-gun55-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x9c"),
  ],
  "honor-200-lite-5g": [
    seedColor("seed-honor-200-lite-5g-starry-blue", "Starry Blue", "https://www-file.honor.com/content/dam/honor/global/specs/smartphone/honor-200-lite/honor-200-lite-blue.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-lite/spec/", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR color variant asset", "hero", "2026-12-03"),
    seedColor("seed-honor-200-lite-5g-cyan-lake", "Cyan Lake", "https://www-file.honor.com/content/dam/honor/global/specs/smartphone/honor-200-lite/honor-200-lite-cyan.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-lite/spec/", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-honor-200-lite-5g-midnight-black", "Midnight Black", "https://www-file.honor.com/content/dam/honor/global/specs/smartphone/honor-200-lite/honor-200-lite-black.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-lite/spec/", "HONOR Official Product Spec Asset", "Verified direct HTTPS HONOR color variant asset", "color-variant", "2026-12-03"),
  ],
  "honor-x6c": [
    po("seed-honor-x6c-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x6c-pakistan-priceoye-ebn3t-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x6c", "hero"),
    po("seed-honor-x6c-ocean-cyan", "Ocean Cyan", "https://images.priceoye.pk/honor-x6c-pakistan-priceoye-hrksg-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x6c"),
  ],
  "motorola-edge-50-fusion": [
    seedColor("seed-motorola-edge-50-fusion-forest-blue", "Forest Blue", "https://p1-ofp.static.pub//medias/26452271467_newForest_202404120539221713183349080.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-fusion/pmipmgy39md", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-03"),
    seedColor("seed-motorola-edge-50-fusion-marshmallow-blue", "Marshmallow Blue", "https://p1-ofp.static.pub//medias/26452270691_newMarshmellow_202404120538101713183198483.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-fusion/pmipmgy39md", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-motorola-edge-50-fusion-hot-pink", "Hot Pink", "https://p1-ofp.static.pub//medias/26452273490_newpink_202404120540081713183306422.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-fusion/pmipmgy39md", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-03"),
  ],
  "motorola-moto-g55-5g": [
    seedColor("seed-motorola-moto-g55-5g-forest-grey", "Forest Grey", "https://p1-ofp.static.pub/medias/26663266743_forestgrey_202408220553591724408016769.png", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/moto-g/55-5g/pmipmhf39mn", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-03"),
    seedColor("seed-motorola-moto-g55-5g-smoky-green", "Smoky Green", "https://p1-ofp.static.pub/medias/26663266750_smokygreen_202408220554331724408014565.png", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/moto-g/55-5g/pmipmhf39mn", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-motorola-moto-g55-5g-twilight-purple", "Twilight Purple", "https://p1-ofp.static.pub/medias/26663266755_purple_202408220554541724408013365.png", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/moto-g/55-5g/pmipmhf39mn", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-03"),
  ],
  "oneplus-13": [
    seedColor("seed-oneplus-13-midnight-ocean", "Midnight Ocean", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-blue.png", "official-manufacturer", "https://www.oneplus.com/13", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-03"),
    seedColor("seed-oneplus-13-black-eclipse", "Black Eclipse", "https://www.oneplus.com/content/dam/oneplus/2024/nav/13-Black.png", "official-manufacturer", "https://www.oneplus.com/13", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-oneplus-13-arctic-dawn", "Arctic Dawn", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-white.png", "official-manufacturer", "https://www.oneplus.com/13", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-03"),
  ],
  "oneplus-13r": [
    seedColor("seed-oneplus-13r-nebula-noir", "Nebula Noir", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13r/specs/13R-Noir.png", "official-manufacturer", "https://www.oneplus.com/13r", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-03"),
    seedColor("seed-oneplus-13r-astral-trail", "Astral Trail", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13r/specs/13R-Trail.png", "official-manufacturer", "https://www.oneplus.com/13r", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-03"),
  ],
  "oneplus-nord-ce-4": [
    seedColor("seed-oneplus-nord-ce-4-dark-chrome", "Dark Chrome", "https://oasis.opstatics.com/content/dam/oasis/page/2024/in/benz/benz-black.png", "official-manufacturer", "https://www.oneplus.in/nord-ce4-5g/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-03"),
    seedColor("seed-oneplus-nord-ce-4-celadon-marble", "Celadon Marble", "https://oasis.opstatics.com/content/dam/oasis/page/2024/in/benz/benz-green-v2.png", "official-manufacturer", "https://www.oneplus.in/nord-ce4-5g/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-03"),
  ],
  "google-pixel-9-pro-xl": [
    seedColor("seed-google-pixel-9-pro-xl-obsidian", "Obsidian", "https://lh3.googleusercontent.com/GbybTzapkZ1zIQWcXChKTrnNcnjwTA2TRn8AIuIjeIYOsBzBlnT7RSENT81vldfPnZUlHFB_Kg4v0hDs5Ia5CABE7oYhCH3m19aN=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "hero", "2026-12-03"),
    seedColor("seed-google-pixel-9-pro-xl-porcelain", "Porcelain", "https://lh3.googleusercontent.com/Yu6rKsYmZOcOKtE5E353NyBa6-Y-iUUkHBPOo16-4eINQRfzpRD_u5VoID0FcHkNJr_6tRUvoZMm9P74cAdbdzYB_wxknSLFMg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
    seedColor("seed-google-pixel-9-pro-xl-hazel", "Hazel", "https://lh3.googleusercontent.com/thYgs2YXHTfnZa1HgocDby57Gid77sLDv2TlFfvAl8YOwxl5Sj-pjgxmUxYeLo40XDW2gtWAVL_k0G8DmGVOw_8wOPp1ibttxqM=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
    seedColor("seed-google-pixel-9-pro-xl-rose-quartz", "Rose Quartz", "https://lh3.googleusercontent.com/1tEsMxVrzQ3wpPFWzo75xSaiSI-oPLc1O15Y9CUt_xDvO4Cay6-OkQ7VTaclqGynJWs3YRhqtWIqsj1j1HkVdwLLi4kZArGfxEk=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
  ],
  "nothing-phone-3a": [
    po("seed-nothing-phone-3a-black", "Black", "https://images.priceoye.pk/nothing-phone-3a-pakistan-priceoye-vzy2o-500x500.webp", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a", "hero"),
    po("seed-nothing-phone-3a-white", "White", "https://images.priceoye.pk/nothing-phone-3a-pakistan-priceoye-wad58-500x500.webp", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a"),
    po("seed-nothing-phone-3a-blue", "Blue", "https://images.priceoye.pk/nothing-phone-3a-pakistan-priceoye-iu49p-500x500.webp", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a"),
  ],
  "nothing-cmf-phone-1": [
    seedColor("seed-nothing-cmf-phone-1-orange", "Orange", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0059_CMF-Phone-1-Orange.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-1-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0062_CMF-Phone-1-Black.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "color-variant", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-1-light-green", "Light Green", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0060_CMF-Phone-1-Lightgreen.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-1", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF color variant asset", "color-variant", "2026-12-06", 800, 800),
  ],
  "itel-s25-ultra": [
    po("seed-itel-s25-ultra-meteor-titanium", "Meteor Titanium", "https://images.priceoye.pk/itel-s25-ultra-pakistan-priceoye-o287r-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25-ultra", "hero"),
    po("seed-itel-s25-ultra-bromo-black", "Bromo Black", "https://images.priceoye.pk/itel-s25-ultra-pakistan-priceoye-oyh5y-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25-ultra"),
    po("seed-itel-s25-ultra-komodo-ocean", "Komodo Ocean", "https://images.priceoye.pk/itel-s25-ultra-pakistan-priceoye-tet05-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-s25-ultra"),
  ],
  "itel-p55-plus": [
    po("seed-itel-p55-plus-royal-green", "Royal Green", "https://images.priceoye.pk/itel-p55-plus-pakistan-priceoye-f79x5-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-p55-plus", "hero"),
  ],
  "itel-a70": [
    po("seed-itel-a70-brilliant-gold", "Brilliant Gold", "https://images.priceoye.pk/itel-a70-pakistan-priceoye-bmw5f-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a70", "hero"),
    po("seed-itel-a70-starlish-black", "Starlish Black", "https://images.priceoye.pk/itel-a70-pakistan-priceoye-7ofbb-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a70"),
    po("seed-itel-a70-azure-blue", "Azure Blue", "https://images.priceoye.pk/itel-a70-pakistan-priceoye-uubyp-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a70"),
  ],
  "sparx-note-20": [
    seedColor("seed-sparx-note-20-midnight-black", "Midnight Black", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Note-20-Elegant-Black.jpg?v=1764165995&width=800", "official-manufacturer", "https://sparx.pk/products/note-20", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "sparx-neo-16-pro": [
    seedColor("seed-sparx-neo-16-pro-ocean-blue", "Ocean Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Productimages_06.webp?v=1794215889&width=800", "official-manufacturer", "https://sparx.pk/products/neo-16-pro", "Sparx Pakistan Official Storefront", "Verified direct HTTPS Sparx official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "vgotel-note-24": [
    seedColor("seed-vgotel-note-24-midnight-black", "Midnight Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Note-24-1000x1000-glory-black.jpg?v=1755198035&width=800", "official-manufacturer", "https://www.vgotel.com/products/note-24", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
  ],
  "vgotel-new-16-pro": [
    seedColor("seed-vgotel-new-16-pro-carbon-black", "Carbon Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New16-Pro-1000x1000-Black.jpg?v=1755498503&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-16-pro", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "hero", "2026-12-08", 800, 800),
    seedColor("seed-vgotel-new-16-pro-emerald-blue", "Emerald Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New16-Pro-1000x1000-Blue.jpg?v=1755498503&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-16-pro", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
  ],
  "dcode-bold-3-pro": [
    po("seed-dcode-bold-3-pro-emerald-green", "Emerald Green", "https://images.priceoye.pk/dcode-bold-3-pro-pakistan-priceoye-41dh5-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-bold-3-pro"),
    seedHero("seed-dcode-bold-3-pro-hero", "https://images.priceoye.pk/dcode-bold-3-pro-pakistan-priceoye-ev9rv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-bold-3-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-09", 500, 500),
  ],
  "dcode-cygnal-3-pro": [
    po("seed-dcode-cygnal-3-pro-blue", "Blue", "https://images.priceoye.pk/dcode-cygnal-3-pro-pakistan-priceoye-yjp42-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-pro", "hero"),
  ],
  "zte-nubia-focus-5g": [
    po("seed-zte-nubia-focus-5g-black", "Black", "https://images.priceoye.pk/zte-nubia-focus-5g-pakistan-priceoye-0bym0-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-focus-5g", "hero"),
  ],
  "zte-nubia-v60-design": [
    po("seed-zte-nubia-v60-design-dark-blue", "Dark Blue", "https://images.priceoye.pk/zte-nubia-v60-design-pakistan-priceoye-xyj5f-500x500.webp", "https://priceoye.pk/mobiles/zte/zte-nubia-v60-design", "hero"),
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
    seedColor("seed-huawei-pura-70-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70/list-black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "hero", "2026-12-03"),
    seedColor("seed-huawei-pura-70-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70/list-white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-huawei-pura-70-sakura-pink", "Sakura Pink", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70/list-pink.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "color-variant", "2026-12-03"),
  ],
  "huawei-nova-12s": [
    seedColor("seed-huawei-nova-12s-blue", "Blue", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12s/list/blue.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12s/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "hero", "2026-12-03"),
    seedColor("seed-huawei-nova-12s-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12s/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12s/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-huawei-nova-12s-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12s/list/white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12s/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei color variant asset", "color-variant", "2026-12-03"),
  ],
  "samsung-galaxy-a36-5g": [
    po("seed-samsung-galaxy-a36-5g-awesome-black", "Awesome Black", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-pw8pt-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    po("seed-samsung-galaxy-a36-5g-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-gxt26-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    po("seed-samsung-galaxy-a36-5g-awesome-lime", "Awesome Lime", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-1lpqe-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    po("seed-samsung-galaxy-a36-5g-awesome-lavender", "Awesome Lavender", "https://images.priceoye.pk/samsung-galaxy-a36-5g-pakistan-priceoye-nbnh8-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a36-5g"),
    seedHero("seed-samsung-a36-5g-hero", "https://images.samsung.com/is/image/samsung/p6pim/latin_en/sm-a366ezabgto/gallery/latin-en-galaxy-a36-5g-sm-a366-sm-a366ezabgto-545594027?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/pk/smartphones/galaxy-a/galaxy-a36-5g-awesome-black-256gb-sm-a366bzkcpkd/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (HTTP 200 image/png)", "2026-12-03"),
  ],
  "samsung-galaxy-a26-5g": [
    seedColor("seed-samsung-galaxy-a26-5g-black", "Black", "https://images.samsung.com/is/image/samsung/p6pim/nl/sm-a266bzkbeub/gallery/nl-galaxy-a26-5g-sm-a266-sm-a266bzkbeub-545281558?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "hero", "2026-12-03"),
    po("seed-samsung-galaxy-a26-5g-white", "White", "https://images.priceoye.pk/samsung-galaxy-a26-5g-pakistan-priceoye-8lusw-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a26-5g"),
    seedColor("seed-samsung-galaxy-a26-5g-mint", "Mint", "https://images.samsung.com/is/image/samsung/p6pim/latin_en/sm-a266mlghtpa/gallery/latin-en-galaxy-a26-5g-sm-a266-544347-sm-a266mlghtpa-545857025?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/latin_en/smartphones/galaxy-a/galaxy-a26-5g-mint-256gb-sm-a266mlghtpa/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "color-variant", "2026-12-03"),
    po("seed-samsung-galaxy-a26-5g-peach-pink", "Peach Pink", "https://images.priceoye.pk/samsung-galaxy-a26-5g-pakistan-priceoye-in4eg-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a26-5g"),
  ],
  "apple-iphone-17-pro-max": [
    po("seed-apple-iphone-17-pro-max-silver", "Silver", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-jgn6b-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max"),
    seedColor("seed-apple-iphone-17-pro-max-cosmic-orange", "Cosmic Orange", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-60rbn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-17-pro-max-hero", "Deep Blue", "https://images.priceoye.pk/apple-17-pro-max-pakistan-priceoye-5k9fi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS single-device studio cutout", "hero", "2026-12-06", 500, 500),
  ],
  "apple-iphone-17": [
    po("seed-apple-iphone-17-black", "Black", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-wr7vg-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-white", "White", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-bhxgm-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-mist-blue", "Mist Blue", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-9fkkr-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-sage", "Sage", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-yknw6-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    po("seed-apple-iphone-17-lavender", "Lavender", "https://images.priceoye.pk/apple-iphone-17-pakistan-priceoye-8ajbm-500x500.webp", "https://priceoye.pk/mobiles/apple/apple-iphone-17"),
    seedHero("seed-iphone-17-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-17-hero.png", "official-manufacturer", "https://support.apple.com/en-us/125089", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "xiaomi-15t-pro": [
    po("seed-xiaomi-15t-pro-black", "Black", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-tckin-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro", "hero"),
    po("seed-xiaomi-15t-pro-gray", "Gray", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-p9x4t-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro"),
    po("seed-xiaomi-15t-pro-mocha-gold", "Mocha Gold", "https://images.priceoye.pk/xiaomi-15t-pro-pakistan-priceoye-pc5qt-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t-pro"),
  ],
  "redmi-14c": [
    po("seed-redmi-14c-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-14jvh-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c", "hero"),
    po("seed-redmi-14c-sage-green", "Sage Green", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-iojz3-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c"),
    po("seed-redmi-14c-dreamy-purple", "Dreamy Purple", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-qmyro-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c"),
    po("seed-redmi-14c-starry-blue", "Starry Blue", "https://images.priceoye.pk/xiaomi-redmi-14c-pakistan-priceoye-ih6pw-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-14c"),
  ],
  "poco-m8-5g": [
    po("seed-poco-m8-5g-carbon-black", "Carbon Black", "https://images.priceoye.pk/xiaomi-poco-m8-5g-pakistan-priceoye-xr21o-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-5g", "hero"),
    po("seed-poco-m8-5g-frost-silver", "Frost Silver", "https://images.priceoye.pk/xiaomi-poco-m8-5g-pakistan-priceoye-85790-500x500.webp", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-5g"),
    seedColor("seed-poco-m8-5g-glacial-blue", "Glacial Blue", "https://images.priceoye.pk/xiaomi-poco-m8-5g-pakistan-priceoye-dth5a-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-m8-5g", "PriceOye Pakistan Authorized Retail", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
  ],
  "vivo-v50-lite-5g": [
    po("seed-vivo-v50-lite-5g-titanium-gold", "Titanium Gold", "https://images.priceoye.pk/vivo-v50-lite-5g-pakistan-priceoye-34xq2-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v50-lite-5g", "hero"),
    po("seed-vivo-v50-lite-5g-phantom-black", "Phantom Black", "https://images.priceoye.pk/vivo-v50-lite-5g-pakistan-priceoye-2w067-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-v50-lite-5g"),
    seedColor("seed-vivo-v50-lite-5g-fantasy-purple", "Fantasy Purple", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1742461604114/a77e23eb94b79f9b2f866f55e20978fa.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v50-lite-5g", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-a5-pro": [
    po("seed-oppo-a5-pro-mocha-brown", "Mocha Brown", "https://images.priceoye.pk/oppo-a5-pro-pakistan-priceoye-95j3a-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a5-pro"),
    po("seed-oppo-a5-pro-olive-green", "Olive Green", "https://images.priceoye.pk/oppo-a5-pro-pakistan-priceoye-s1ytq-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-a5-pro"),
    seedColor("seed-oppo-a5-pro-silk-blue", "Silk Blue", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-pro/list-page/blue-427-600-v1.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a5-pro/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO color variant asset", "color-variant", "2026-12-03"),
    seedHero("seed-oppo-a5-pro-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-pro/specs/a5-pro/brown-green-v1.png", "official-manufacturer", "https://www.oppo.com", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO asset (HTTP 200 image/png)", "2026-12-03"),
  ],
  "infinix-hot-60-pro-plus": [
    po("seed-infinix-hot-60-pro-plus-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-hot-60-pro-plus-pakistan-priceoye-kerst-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro-plus", "hero"),
    po("seed-infinix-hot-60-pro-plus-misty-violet", "Misty Violet", "https://images.priceoye.pk/infinix-hot-60-pro-plus-pakistan-priceoye-ycgx6-500x500.webp", "https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro-plus"),
    seedColor("seed-infinix-hot-60-pro-plus-coral-tides", "Coral Tides", "https://www.mobiledokan.com/media/infinix-hot-60-pro-plus-coral-tides-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-hot-60-pro-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-infinix-hot-60-pro-plus-sleek-black", "Sleek Black", "https://www.mobiledokan.com/media/infinix-hot-60-pro-plus-sleek-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-hot-60-pro-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-camon-40-premier-5g": [
    po("seed-tecno-camon-40-premier-5g-emerald-lake-green", "Emerald Lake Green", "https://images.priceoye.pk/camon-40-premier-5g-pakistan-priceoye-eaft5-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-premier-5g"),
    po("seed-tecno-camon-40-premier-5g-galaxy-black", "Galaxy Black", "https://images.priceoye.pk/camon-40-premier-5g-pakistan-priceoye-zre0i-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-camon-40-premier-5g"),
    seedHero("seed-tecno-camon-40-premier-5g-hero", "https://d13pvy8xd75yde.cloudfront.net/global/phones/camon/camon40/camon%2040%20premier%205g/CM8%20B.png", "official-manufacturer", "https://www.tecno-mobile.com", "Tecno Mobile Official Global CDN", "Verified direct HTTPS Tecno asset (HTTP 200 image/png)", "2026-12-03"),
  ],
  "realme-c75x": [
    po("seed-realme-c75x-coral-pink", "Coral Pink", "https://images.priceoye.pk/realme-c75x-pakistan-priceoye-6zl1h-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75x", "hero"),
    po("seed-realme-c75x-oceanic-blue", "Oceanic Blue", "https://images.priceoye.pk/realme-c75x-pakistan-priceoye-8hn7r-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c75x"),
  ],
  "honor-x7c": [
    po("seed-honor-x7c-forest-green", "Forest Green", "https://images.priceoye.pk/honor-x7c-pakistan-priceoye-9icj5-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x7c", "hero"),
    po("seed-honor-x7c-moonlight-white", "Moonlight White", "https://images.priceoye.pk/honor-x7c-pakistan-priceoye-4bxx4-500x500.webp", "https://priceoye.pk/mobiles/honor/honor-x7c"),
    seedColor("seed-honor-x7c-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x7c-pakistan-priceoye-1e9zq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x7c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "motorola-edge-60-fusion": [
    seedColor("seed-motorola-edge-60-fusion-pantone-slipstream", "Pantone Slipstream", "https://p1-ofp.static.pub/MOTO/edge60fusion/Edge_60_Fusion_slipstream_bundle_product.png", "official-manufacturer", "https://www.motorola.com", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-03"),
    seedColor("seed-motorola-edge-60-fusion-pantone-zephyr", "Pantone Zephyr", "https://assets.motorola.com/global/milos_full/moto_edge_60s_cmf_design_zephyr_01_d_.jpg", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/motorola-edge/smartphones-motorola-edge-60-fusion/pmipmhq40mz", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-03"),
    seedColor("seed-motorola-edge-60-fusion-pantone-amazonite", "Pantone Amazonite", "https://assets.motorola.com/global/milos_full/moto_edge_60s_cmf_design_amazonite_01_d_.jpg", "official-manufacturer", "https://www.motorola.com/nl/nl/p/phones/motorola-edge/smartphones-motorola-edge-60-fusion/pmipmhq40mz", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-03"),
  ],
  "google-pixel-9a": [
    seedColor("seed-google-pixel-9a-obsidian", "Obsidian", "https://lh3.googleusercontent.com/HHRClBV0tvIjRDP3ngCiJoMEDydZ62qYH2vTRxW2LxUSBAhTP6oRcvWvDTPGiiIgTj_jfWz18ZwfNPRJ_V_2x0osp14SY0pPp7Y=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
    seedColor("seed-google-pixel-9a-porcelain", "Porcelain", "https://lh3.googleusercontent.com/PoUGDl7bJcvvJGjrIIbfBs47ljadYZ7gsTuPCiT4k2wYjHpiPpOV67f1vRbHvEUDcDVrhXJMZ2EZBSLVINIGOCePMO-_lR5FQBtm=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
    seedColor("seed-google-pixel-9a-iris", "Iris", "https://lh3.googleusercontent.com/5B3wb1REWQicvtcEG3za4uiIE8LTK3_4HBnTXpIO3vVoBwg7OTj0g0VW5joV212s8qmu7HgIyTe6J0af7eKjPS4_L4kBXTqGdHk=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
    seedColor("seed-google-pixel-9a-peony", "Peony", "https://lh3.googleusercontent.com/DdR2a1nwEQRKbxD_Jt2OPtG7LD7Ct-niayBPWQ75i5sUUOpvdpieZH8kzlvlEjLH-YcTA3lGkhlc4mLuQX58VeV6XkajqOqmMg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset", "color-variant", "2026-12-03"),
    seedHero("seed-google-pixel-9a-hero", "https://lh3.googleusercontent.com/0FQnNXFGulZ3DGGAPJJOfgwwAW3qEPyjpWg2SLBkmuIU3-c6FxDcmGBEspqPxKFZzTRHXuiCilf-VlDVAEEZzVb4TeP3JNuKnPQi=rj-sc0xffffffff", "official-manufacturer", "https://store.google.com/product/pixel_9a", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (HTTP 200 image/jpeg)", "2026-12-03"),
  ],
  "samsung-galaxy-s25": [
    seedColor("seed-samsung-galaxy-s25-icyblue", "Icyblue", "https://images.priceoye.pk/samsung-galaxy-s25-pakistan-priceoye-5hblq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-navy", "Navy", "https://images.priceoye.pk/samsung-galaxy-s25-pakistan-priceoye-ks2r9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-mint", "Mint", "https://images.priceoye.pk/samsung-galaxy-s25-pakistan-priceoye-vzlz5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-silver-shadow", "Silver Shadow", "https://images.priceoye.pk/samsung-galaxy-s25-pakistan-priceoye-po141-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-s25-hero", "https://images.samsung.com/is/image/samsung/p6pim/pk/2501/gallery/pk-galaxy-s25-s931-sm-s931bdbppkd-544666505?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/pk/smartphones/galaxy-s25/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s25-plus": [
    seedColor("seed-samsung-galaxy-s25-plus-silver-shadow", "Silver Shadow", "https://www.mobiledokan.com/media/samsung-galaxy-s25-plus-silver-shadow-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s25-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-plus-icyblue", "Icyblue", "https://www.mobiledokan.com/media/samsung-galaxy-s25-plus-icy-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s25-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-plus-mint", "Mint", "https://www.mobiledokan.com/media/samsung-galaxy-s25-plus-mint-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s25-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-plus-navy", "Navy", "https://www.mobiledokan.com/media/samsung-galaxy-s25-plus-navy-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s25-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-s25-plus-hero", "https://images.samsung.com/is/image/samsung/p6pim/de/2501/gallery/de-galaxy-s25-s936-sm-s936bdbdeub-544649255?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/de/smartphones/galaxy-s25/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s24": [
    seedColor("seed-samsung-galaxy-s24-onyx-black", "Onyx Black", "https://images.priceoye.pk/samsung-galaxy-s24-pakistan-priceoye-82ixq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-marble-gray", "Marble Gray", "https://images.priceoye.pk/samsung-galaxy-s24-pakistan-priceoye-f3ddf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-cobalt-violet", "Cobalt Violet", "https://images.priceoye.pk/samsung-galaxy-s24-pakistan-priceoye-dv3jk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-amber-yellow", "Amber Yellow", "https://images.priceoye.pk/samsung-galaxy-s24-pakistan-priceoye-c0gib-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-s24-hero", "https://images.samsung.com/is/image/samsung/p6pim/uk/2401/gallery/uk-galaxy-s24-sm-s921bzkdeub-539353772?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s24/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s24-fe": [
    seedColor("seed-samsung-galaxy-s24-fe-blue", "Blue", "https://images.priceoye.pk/samsung-galaxy-s24-fe-pakistan-priceoye-36dyu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-fe-graphite", "Graphite", "https://images.priceoye.pk/samsung-galaxy-s24-fe-pakistan-priceoye-12prg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-fe-mint", "Mint", "https://images.priceoye.pk/samsung-galaxy-s24-fe-pakistan-priceoye-7nmbv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-fe-gray", "Gray", "https://images.priceoye.pk/samsung-galaxy-s24-fe-pakistan-priceoye-ry23f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-s24-fe-hero", "https://images.samsung.com/is/image/samsung/p6pim/pk/sm-s721blbcpkd/gallery/pk-galaxy-s24-fe-s721-sm-s721blbcpkd-543637922?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/pk/smartphones/galaxy-s24-fe/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s23-ultra": [
    seedColor("seed-samsung-galaxy-s23-ultra-phantom-black", "Phantom Black", "https://images.priceoye.pk/samsung-galaxy-s23-ultra-pakistan-priceoye-s4z8j-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s23-ultra-green", "Green", "https://images.priceoye.pk/samsung-galaxy-s23-ultra-pakistan-priceoye-5q93g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s23-ultra-cream", "Cream", "https://images.priceoye.pk/samsung-galaxy-s23-ultra-pakistan-priceoye-r9g5r-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s23-ultra-lavender", "Lavender", "https://images.priceoye.pk/samsung-galaxy-s23-ultra-pakistan-priceoye-ndm7s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-s23-ultra-hero", "https://images.samsung.com/is/image/samsung/p6pim/uk/2302/gallery/uk-galaxy-s23-s918-sm-s918bzedeub-534793076?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s23-ultra/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-s23-fe": [
    seedColor("seed-samsung-galaxy-s23-fe-mint", "Mint", "https://images.priceoye.pk/samsung-galaxy-s23-fe-pakistan-priceoye-g80vp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s23-fe-cream", "Cream", "https://images.priceoye.pk/samsung-galaxy-s23-fe-pakistan-priceoye-zby9f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s23-fe-graphite", "Graphite", "https://images.priceoye.pk/samsung-galaxy-s23-fe-pakistan-priceoye-9gcgl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s23-fe-purple", "Purple", "https://images.priceoye.pk/samsung-galaxy-s23-fe-pakistan-priceoye-f67nu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s23-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-s23-fe-hero", "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-s711blgdeub/gallery/uk-galaxy-s23-fe-s711-sm-s711blgdeub-538686399?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/uk/smartphones/galaxy-s23-fe/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-z-fold-6": [
    seedColor("seed-samsung-galaxy-z-fold-6-silver-shadow", "Silver Shadow", "https://images.priceoye.pk/samsung-galaxy-z-fold-6-pakistan-priceoye-f5s5a-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-z-fold-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-z-fold-6-navy", "Navy", "https://images.priceoye.pk/samsung-galaxy-z-fold-6-pakistan-priceoye-bdvbl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-z-fold-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-z-fold-6-pink", "Pink", "https://images.priceoye.pk/samsung-galaxy-z-fold-6-pakistan-priceoye-906j8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-z-fold-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-z-fold-6-hero", "https://images.samsung.com/is/image/samsung/p6pim/nl/sm-f956bdbbeub/gallery/nl-galaxy-z-fold6-f956-sm-f956bdbbeub-543114187?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/nl/smartphones/galaxy-z-fold6/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
  ],
  "samsung-galaxy-z-flip-6": [
    seedColor("seed-samsung-galaxy-z-flip-6-silver-shadow", "Silver Shadow", "https://images.priceoye.pk/z-flip-6-pakistan-priceoye-4tj90-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/z-flip-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-z-flip-6-blue", "Blue", "https://images.priceoye.pk/z-flip-6-pakistan-priceoye-f4kb8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/z-flip-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-z-flip-6-mint", "Mint", "https://images.priceoye.pk/z-flip-6-pakistan-priceoye-vc60v-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/z-flip-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-z-flip-6-yellow", "Yellow", "https://images.priceoye.pk/z-flip-6-pakistan-priceoye-9bqlw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/z-flip-6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-z-flip-6-hero", "https://images.samsung.com/is/image/samsung/p6pim/nl/sm-f741blbgeub/gallery/nl-galaxy-zflip6-f741-sm-f741blbgeub-543163315?$1164_776_PNG$", "official-manufacturer", "https://www.samsung.com/nl/smartphones/galaxy-z-flip6/buy/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 1164, 776),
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
  "samsung-galaxy-a15": [
    seedColor("seed-samsung-galaxy-a15-brave-black", "Brave Black", "https://images.priceoye.pk/samsung-galaxy-a15-pakistan-priceoye-32bm9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a15-personality-yellow", "Personality Yellow", "https://images.priceoye.pk/samsung-galaxy-a15-pakistan-priceoye-pkyfb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a15-optimistic-blue", "Optimistic Blue", "https://images.priceoye.pk/samsung-galaxy-a15-pakistan-priceoye-0jqkq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-a15-hero", "https://images.samsung.com/is/image/samsung/p6pim/ae/sm-a155fzkdmea/gallery/ae-galaxy-a15-sm-a155-sm-a155fzkdmea-thumb-539461353?$684_547_PNG$", "official-manufacturer", "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a15-blue-black-128gb-sm-a155fzkdmea/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset (external reference link)", "2026-12-05", 684, 547),
  ],
  "samsung-galaxy-a05s": [
    po("seed-samsung-galaxy-a05s-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a05s-pakistan-priceoye-batq6-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05s", "hero"),
    po("seed-samsung-galaxy-a05s-silver", "Silver", "https://images.priceoye.pk/samsung-galaxy-a05s-pakistan-priceoye-b7x8a-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05s"),
    po("seed-samsung-galaxy-a05s-violet", "Violet", "https://images.priceoye.pk/samsung-galaxy-a05s-pakistan-priceoye-z59el-500x500.webp", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05s"),
    seedColor("seed-samsung-galaxy-a05s-light-green", "Light Green", "https://www.mobiledokan.com/media/samsung-galaxy-a05s-light-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-a05s/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-17-pro": [
    seedColor("seed-apple-iphone-17-pro-hero", "Cosmic Orange", "https://images.priceoye.pk/apple-iphone-17-pro-pakistan-priceoye-wflsi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS single-device studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-apple-iphone-17-pro-deep-blue", "Deep Blue", "https://images.priceoye.pk/apple-iphone-17-pro-pakistan-priceoye-btno7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-17-pro-silver", "Silver", "https://images.priceoye.pk/apple-iphone-17-pro-pakistan-priceoye-u2t8w-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-16-pro": [
    seedColor("seed-apple-iphone-16-pro-desert-titanium", "Desert Titanium", "https://www.mobiledokan.com/media/apple-iphone-16-pro-desert-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-16-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-pro-black-titanium", "Black Titanium", "https://www.mobiledokan.com/media/apple-iphone-16-pro-black-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-16-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-pro-white-titanium", "White Titanium", "https://www.mobiledokan.com/media/apple-iphone-16-pro-white-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-16-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-pro-natural-titanium", "Natural Titanium", "https://www.mobiledokan.com/media/apple-iphone-16-pro-natural-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-16-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-16-pro-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121031-iphone-16-pro.png", "official-manufacturer", "https://support.apple.com/en-us/121031", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "apple-iphone-16-plus": [
    seedColor("seed-apple-iphone-16-plus-ultramarine", "Ultramarine", "https://images.priceoye.pk/apple-iphone-16-plus-pakistan-priceoye-ny9wy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-16-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-plus-teal", "Teal", "https://images.priceoye.pk/apple-iphone-16-plus-pakistan-priceoye-0yb6q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-16-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-plus-pink", "Pink", "https://images.priceoye.pk/apple-iphone-16-plus-pakistan-priceoye-k82xi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-16-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-plus-black", "Black", "https://images.priceoye.pk/apple-iphone-16-plus-pakistan-priceoye-ju5n1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-16-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-16-plus-white", "White", "https://images.priceoye.pk/apple-iphone-16-plus-pakistan-priceoye-27z7e-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-16-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-16-plus-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121030-iphone-16-plus.png", "official-manufacturer", "https://support.apple.com/en-us/121030", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 960, 960),
  ],
  "apple-iphone-15-pro-max": [
    seedColor("seed-apple-iphone-15-pro-max-natural-titanium", "Natural Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-max-natural-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-pro-max-black-titanium", "Black Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-max-black-titanium.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-pro-max-white-titanium", "White Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-max-white-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-pro-max-blue-titanium", "Blue Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-max-blue-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-15-pro-max-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-15-pro-max.png", "official-manufacturer", "https://support.apple.com/en-us/111828", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "apple-iphone-15-pro": [
    seedColor("seed-apple-iphone-15-pro-natural-titanium", "Natural Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-natural-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-pro-blue-titanium", "Blue Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-blue-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-pro-black-titanium", "Black Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-black-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-pro-white-titanium", "White Titanium", "https://www.mobiledokan.com/media/apple-iphone-15-pro-white-titanium-official-image-1-1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-15-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-15-pro-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_pro.png", "official-manufacturer", "https://support.apple.com/en-us/111829", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "apple-iphone-15-plus": [
    seedColor("seed-apple-iphone-15-plus-hero", "Black", "https://images.priceoye.pk/apple-iphone-15-plus-pakistan-priceoye-tauhi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-15-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-apple-iphone-15-plus-blue", "Blue", "https://images.priceoye.pk/apple-iphone-15-plus-pakistan-priceoye-oeyfg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-15-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-plus-green", "Green", "https://images.priceoye.pk/apple-iphone-15-plus-pakistan-priceoye-s6o6n-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-15-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-plus-yellow", "Yellow", "https://images.priceoye.pk/apple-iphone-15-plus-pakistan-priceoye-ukcvm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-15-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-15-plus-pink", "Pink", "https://images.priceoye.pk/apple-iphone-15-plus-pakistan-priceoye-ugmqg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-15-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-14-pro-max": [
    seedColor("seed-apple-iphone-14-pro-max-gold", "Gold", "https://www.mobiledokan.com/media/apple-iphone-14-pro-max-gold-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-pro-max-silver", "Silver", "https://www.mobiledokan.com/media/apple-iphone-14-pro-max-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-pro-max-space-black", "Space Black", "https://www.mobiledokan.com/media/apple-iphone-14-pro-max-space-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-pro-max-deep-purple", "Deep Purple", "https://www.mobiledokan.com/media/apple-iphone-14-pro-max-deep-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-14-pro-max-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111846_sp875-sp876-iphone14-pro-promax.png", "official-manufacturer", "https://support.apple.com/en-us/111846", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 920, 674),
  ],
  "apple-iphone-14": [
    seedColor("seed-apple-iphone-14-midnight", "Midnight", "https://images.priceoye.pk/apple-iphone-14-pakistan-priceoye-07ty3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-starlight", "Starlight", "https://images.priceoye.pk/apple-iphone-14-pakistan-priceoye-czome-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-blue", "Blue", "https://images.priceoye.pk/apple-iphone-14-pakistan-priceoye-vvw9o-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-purple", "Purple", "https://images.priceoye.pk/apple-iphone-14-pakistan-priceoye-4q8o2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-14-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111850_iphone-14_1.png", "official-manufacturer", "https://support.apple.com/en-us/111850", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 916, 646),
  ],
  "apple-iphone-13-pro-max": [
    seedColor("seed-apple-iphone-13-pro-max-sierra-blue", "Sierra Blue", "https://www.mobiledokan.com/media/apple-iphone-13-pro-max-sierra-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-13-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-pro-max-gold", "Gold", "https://www.mobiledokan.com/media/apple-iphone-13-pro-max-gold-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-13-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-pro-max-graphite", "Graphite", "https://www.mobiledokan.com/media/apple-iphone-13-pro-max-graphite-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-13-pro-max/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-13-pro-max-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111870_iphone13-pro-max-colors-480.png", "official-manufacturer", "https://support.apple.com/en-us/111870", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 472, 321),
  ],
  "apple-iphone-13": [
    seedColor("seed-apple-iphone-13-midnight", "Midnight", "https://images.priceoye.pk/apple-iphone-13-pakistan-priceoye-2nziq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-starlight", "Starlight", "https://images.priceoye.pk/apple-iphone-13-pakistan-priceoye-y1wwo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-blue", "Blue", "https://images.priceoye.pk/apple-iphone-13-pakistan-priceoye-n6uie-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-green", "Green", "https://images.priceoye.pk/apple-iphone-13-pakistan-priceoye-198ir-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-pink", "Pink", "https://images.priceoye.pk/apple-iphone-13-pakistan-priceoye-c35bo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-13-hero", "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111872_iphone13-colors-480.png", "official-manufacturer", "https://support.apple.com/en-us/111872", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-05", 472, 288),
  ],
  "xiaomi-15-ultra": [
    seedColor("seed-xiaomi-15-ultra-black", "Black", "https://images.priceoye.pk/xiaomi-15-ultra-pakistan-priceoye-mn0ds-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-15-ultra-hero", "White", "https://images.priceoye.pk/xiaomi-15-ultra-pakistan-priceoye-u0nrx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-xiaomi-15-ultra-silver-chrome", "Silver Chrome", "https://images.priceoye.pk/xiaomi-15-ultra-pakistan-priceoye-og7ms-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-15t": [
    seedColor("seed-xiaomi-15t-hero", "Black", "https://images.priceoye.pk/xiaomi-15t-pakistan-priceoye-rofyi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-xiaomi-15t-gray", "Gray", "https://images.priceoye.pk/xiaomi-15t-pakistan-priceoye-zbkkm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-15t-rose-gold", "Rose Gold", "https://images.priceoye.pk/xiaomi-15t-pakistan-priceoye-aauhx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-15t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-14t": [
    seedColor("seed-xiaomi-14t-titan-gray", "Titan Gray", "https://images.priceoye.pk/xiaomi-14t-pakistan-priceoye-8wb24-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-14t-titan-black", "Titan Black", "https://images.priceoye.pk/xiaomi-14t-pakistan-priceoye-sundi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-14t-titan-blue", "Titan Blue", "https://images.priceoye.pk/xiaomi-14t-pakistan-priceoye-pywps-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-14t-hero", "Lemon Green", "https://images.priceoye.pk/xiaomi-14t-pakistan-priceoye-ykxzz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
  ],
  "xiaomi-14": [
    seedColor("seed-xiaomi-14-hero", "Black", "https://images.priceoye.pk/xiaomi-14-pakistan-priceoye-wl6f4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-xiaomi-14-white", "White", "https://images.priceoye.pk/xiaomi-14-pakistan-priceoye-chn0n-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-14-jade-green", "Jade Green", "https://images.priceoye.pk/xiaomi-14-pakistan-priceoye-06v37-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-13t-pro": [
    seedColor("seed-xiaomi-13t-pro-black", "Black", "https://images.priceoye.pk/xiaomi-13t-pro-pakistan-priceoye-rkl9y-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-13t-pro-hero", "Meadow Green", "https://images.priceoye.pk/xiaomi-13t-pro-pakistan-priceoye-qc2xi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-xiaomi-13t-pro-alpine-blue", "Alpine Blue", "https://images.priceoye.pk/xiaomi-13t-pro-pakistan-priceoye-wqlwy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-note-14-pro-5g": [
    seedColor("seed-redmi-note-14-pro-5g-lavender-purple", "Lavender Purple", "https://www.mobiledokan.com/media/xiaomi-redmi-note-14-pro-5g-lavender-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/redmi-note-14-pro-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-14-pro-5g-coral-green", "Coral Green", "https://www.mobiledokan.com/media/xiaomi-redmi-note-14-pro-5g-coral-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/redmi-note-14-pro-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-14-pro-5g-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/xiaomi-redmi-note-14-pro-5g-midnight-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/redmi-note-14-pro-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-redmi-note-14-pro-5g-hero", "https://i02.appmifile.com/177_operatorx_operatorx_opx/10/01/2025/9e49d2cf6f1afe7ab8255aef590af500.png", "official-manufacturer", "https://www.mi.com/global/product/redmi-note-14-pro-5g/specs/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "redmi-note-14-5g": [
    seedHero("seed-redmi-note-14-5g-hero", "https://i02.appmifile.com/613_operatorx_operatorx_opx/10/01/2025/7657db17736d4f4480de86d11341aabe.png", "official-manufacturer", "https://www.mi.com/global/product/redmi-note-14-5g/specs/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "redmi-note-14s": [
    seedColor("seed-redmi-note-14s-ocean-blue", "Ocean Blue", "https://www.mobiledokan.com/media/xiaomi-redmi-note-14s-ocean-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/redmi-note-14s/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-14s-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/xiaomi-redmi-note-14s-midnight-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/redmi-note-14s/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-14s-aurora-purple", "Aurora Purple", "https://www.mobiledokan.com/media/xiaomi-redmi-note-14s-aurora-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/redmi-note-14s/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-redmi-note-14s-hero", "https://i02.appmifile.com/779_operatorx_operatorx_opx/20/03/2025/2e0ec67e782186d247ff702c84126950.png", "official-manufacturer", "https://www.mi.com/global/product/redmi-note-14s/specs/", "Xiaomi Global Official CDN", "Verified direct HTTPS Xiaomi product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "redmi-note-13-pro-plus-5g": [
    seedColor("seed-redmi-note-13-pro-plus-5g-midnight-black", "Midnight Black", "https://images.priceoye.pk/redmi-note-13-pro-plus-pakistan-priceoye-i148t-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/redmi-note-13-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-13-pro-plus-5g-hero", "Moonlight White", "https://images.priceoye.pk/redmi-note-13-pro-plus-pakistan-priceoye-sxs6b-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/redmi-note-13-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-redmi-note-13-pro-plus-5g-aurora-purple", "Aurora Purple", "https://images.priceoye.pk/redmi-note-13-pro-plus-pakistan-priceoye-kpqse-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/redmi-note-13-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-note-13": [
    seedColor("seed-redmi-note-13-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-note-13-pakistan-priceoye-5bmcz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-13-mint-green", "Mint Green", "https://images.priceoye.pk/xiaomi-redmi-note-13-pakistan-priceoye-47be2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-13-ice-blue", "Ice Blue", "https://images.priceoye.pk/xiaomi-redmi-note-13-pakistan-priceoye-3qnqc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-13-hero", "Ocean Sunset", "https://images.priceoye.pk/xiaomi-redmi-note-13-pakistan-priceoye-7igla-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
  ],
  "redmi-13": [
    seedColor("seed-redmi-13-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-13-pakistan-priceoye-uyj1g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-13-sandy-gold", "Sandy Gold", "https://images.priceoye.pk/xiaomi-redmi-13-pakistan-priceoye-thryc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-13-pearl-pink", "Pearl Pink", "https://images.priceoye.pk/xiaomi-redmi-13-pakistan-priceoye-9h9hs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-13-hero", "Ocean Blue", "https://images.priceoye.pk/redmi-13-pakistan-priceoye-lzhpt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
  ],
  "redmi-13c": [
    seedColor("seed-redmi-13c-hero", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-13c-pakistan-priceoye-bp0bi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-redmi-13c-navy-blue", "Navy Blue", "https://images.priceoye.pk/xiaomi-redmi-13c-pakistan-priceoye-0al9u-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-13c-clover-green", "Clover Green", "https://images.priceoye.pk/xiaomi-redmi-13c-pakistan-priceoye-gkt7m-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-13c-glacier-white", "Glacier White", "https://images.priceoye.pk/xiaomi-redmi-13c-pakistan-priceoye-s93gs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-13c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-a3": [
    seedColor("seed-redmi-a3-hero", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-a3-pakistan-priceoye-0sexf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-redmi-a3-olive-green", "Olive Green", "https://images.priceoye.pk/xiaomi-redmi-a3-pakistan-priceoye-wq3vl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-a3-lake-blue", "Lake Blue", "https://images.priceoye.pk/xiaomi-redmi-a3-pakistan-priceoye-qwxwf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "poco-f7-pro": [
    seedColor("seed-poco-f7-pro-black", "Black", "https://images.priceoye.pk/xiaomi-poco-f7-pro-pakistan-priceoye-sw7ph-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-f7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-f7-pro-silver", "Silver", "https://images.priceoye.pk/xiaomi-poco-f7-pro-pakistan-priceoye-y8a12-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-f7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-f7-pro-blue", "Blue", "https://images.priceoye.pk/xiaomi-poco-f7-pro-pakistan-priceoye-fnego-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-f7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-poco-f7-pro-hero", "https://cdn.shopify.com/s/files/1/0231/3627/2464/files/Poco_F7_Pro_Product_Image_Silver.jpg?v=1745845708&width=800", "authorized-distributor", "https://mistore.pk/products/poco-f7-pro", "MiStore Pakistan Official Store", "Verified direct HTTPS MiStore Pakistan Shopify asset", "2026-12-06", 800, 800),
  ],
  "poco-f6": [
    seedColor("seed-poco-f6-hero", "Black", "https://images.priceoye.pk/xiaomi-poco-f6-pakistan-priceoye-0x4ad-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-f6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-poco-f6-green", "Green", "https://images.priceoye.pk/xiaomi-poco-f6-pakistan-priceoye-o9pdi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-f6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-f6-titanium", "Titanium", "https://images.priceoye.pk/poco-f6-pakistan-priceoye-t9w26-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-f6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "poco-x7-5g": [
    seedColor("seed-poco-x7-5g-black-yellow", "Black / Yellow", "https://www.mobiledokan.com/media/xiaomi-poco-x7-poco-yellow-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-x7/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-poco-x7-5g-silver", "Silver", "https://www.mobiledokan.com/media/xiaomi-poco-x7-white-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-x7/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-poco-x7-5g-green", "Green", "https://www.mobiledokan.com/media/xiaomi-poco-x7-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/poco-x7-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-poco-x7-5g-hero", "https://i02.appmifile.com/570_operatorx_operatorx_opx/09/01/2025/0adbdc473ff18bd313ae2278a0d961e3.png", "official-manufacturer", "https://www.mi.com/global/product/poco-x7/specs/", "Xiaomi / POCO Global Official CDN", "Verified direct HTTPS POCO product asset (external reference link)", "2026-12-05", 1600, 1600),
  ],
  "poco-x6-pro-5g": [
    seedColor("seed-poco-x6-pro-5g-black", "Black", "https://images.priceoye.pk/poco-x6-5g-pakistan-priceoye-kno5y-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-x6-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-x6-pro-5g-gray", "Gray", "https://images.priceoye.pk/poco-x6-5g-pakistan-priceoye-wiqbj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-x6-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-poco-x6-pro-5g-hero", "https://images.priceoye.pk/poco-x6-pro-5g-pakistan-priceoye-j8knh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-x6-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06", 500, 500),
  ],
  "poco-m7-pro-5g": [
    seedColor("seed-poco-m7-pro-5g-green", "Green", "https://www.mobiledokan.com/media/xiaomi-poco-m7-pro-5g-olive-twilight-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-poco-m7-pro-5g/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-poco-m7-pro-5g-lavender-frost", "Lavender Frost", "https://www.mobiledokan.com/media/xiaomi-poco-m7-pro-5g-lavender-frost-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/poco-m7-pro-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-m7-pro-5g-lunar-dust", "Lunar Dust", "https://www.mobiledokan.com/media/xiaomi-poco-m7-pro-5g-lunar-dust-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/poco-m7-pro-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-poco-m7-pro-5g-hero", "https://i02.appmifile.com/434_operatorx_operatorx_opx/03/04/2025/a4dec0a716198d8fb4ead74c1ddfc600.png", "official-manufacturer", "https://www.mi.com/global/product/poco-m7-pro-5g/specs/", "Xiaomi / POCO Global Official CDN", "Verified direct HTTPS POCO product asset (external reference link)", "2026-12-05", 1600, 1600),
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
    seedColor("seed-tecno-spark-20-pro-plus-magic-skin-2-0-green", "Magic Skin 2.0 Green", "https://images.priceoye.pk/tecno-spark-20-pro-plus-pakistan-priceoye-olwbx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-go-1": [
    po("seed-tecno-spark-go-1-startrail-black", "Startrail Black", "https://images.priceoye.pk/tecno-spark-go-1-pakistan-priceoye-0nxsr-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-1", "hero"),
    po("seed-tecno-spark-go-1-glittery-white", "Glittery White", "https://images.priceoye.pk/tecno-spark-go-1-pakistan-priceoye-ljx8q-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-1"),
    po("seed-tecno-spark-go-1-lime-green", "Lime Green", "https://images.priceoye.pk/tecno-spark-go-1-pakistan-priceoye-g705k-500x500.webp", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-1"),
  ],
  "vivo-x200-pro": [
    seedColor("seed-vivo-x200-pro-hero", "Titanium Grey", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293591023/9e4fa6877ae4b32eea20a3a4c6d616a9.png", "official-manufacturer", "https://www.vivo.com/en/products/param/x200-pro", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-x200-pro-midnight-black", "Midnight Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293584584/d9d41d0bd9d4c41001a7fef2ef2b42b4.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x200-pro", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-x200-pro-sapphire-blue", "Sapphire Blue", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293597524/28f1fb2ee17139d8890da308c9d701b3.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x200-pro", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-x200": [
    seedColor("seed-vivo-x200-hero", "Aurora Green", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293779230/e5dbebf91ead6bd033227371488fd687.png", "official-manufacturer", "https://www.vivo.com/en/products/param/x200", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-x200-carbon-black", "Carbon Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293786306/b9492bb0c7a9d646007d909652af03bc.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x200", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-x200-sapphire-blue", "Sapphire Blue", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293796518/003861ab0723e3d67ab5741b92eacd15.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x200", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-x200-natural-white", "Natural White", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1731293803965/61c8c3a32741bc501f1a8f7bf98525d9.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x200", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v40e": [
    seedColor("seed-vivo-v40e-hero", "Royal Bronze", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1726630597368/ed965e22879b30719b20d95d63d70a92.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v40e", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-v40e-mint-green", "Mint Green", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1726630614436/e3984aa90afb23cd1f7656f372c2fb5f.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v40e", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v40-lite": [
    seedColor("seed-vivo-v40-lite-titanium-silver", "Titanium Silver", "https://www.mobiledokan.com/media/vivo-v40-lite-titanium-silver-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/vivo-v40-lite/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 1000, 1000),
    seedColor("seed-vivo-v40-lite-carbon-black", "Carbon Black", "https://www.mobiledokan.com/media/vivo-v40-lite-5g-carbon-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/vivo-v40-lite-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "vivo-v30-5g": [
    seedColor("seed-vivo-v30-5g-hero", "Noble Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1709209809479/14d0527ff5b2d011971f978f72a7ee80.png", "official-manufacturer", "https://www.vivo.com/en/products/param/v30", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-v30-5g-peacock-green", "Peacock Green", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1709209814057/1b674778f808441a1df914595cc76efa.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v30-5g", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-v30-5g-bloom-white", "Bloom White", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1709209819605/5ddc19ac671fb0e1d8b0f92a96336f32.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v30-5g", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v30e": [
    seedColor("seed-vivo-v30e-hero", "Velvet Red", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1713954730435/2790d5c514e887f3b87a593b3c3532db.png", "official-manufacturer", "https://www.vivo.com/in/products/param/v30e", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-v30e-silk-blue", "Silk Blue", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1713954756728/7679983127c4d5f13c8dd7b08f9a7b8f.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v30e", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y200-4g": [
    po("seed-vivo-y200-4g-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/vivo-y200-4g-pakistan-priceoye-djzci-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y200", "hero"),
    po("seed-vivo-y200-4g-emerald-green", "Emerald Green", "https://images.priceoye.pk/vivo-y200-pakistan-priceoye-nwwja-500x500.webp", "https://priceoye.pk/mobiles/vivo/vivo-y200"),
  ],
  "vivo-y28": [
    seedColor("seed-vivo-y28-hero", "Agate Green", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1715063961330/5eda7f2b71c5ea21c63d6bcfc7f0c92e.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y28", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-y28-gleaming-orange", "Gleaming Orange", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1715063967973/df34aed73a96fcdff0e222cae01e04af.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y28", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y19s": [
    seedColor("seed-vivo-y19s-hero", "Pearl Silver", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1728895061706/e9c0688f849188a57ecb6768b74044d5.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y19s", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "hero", "2026-12-05", 640, 640),
    seedColor("seed-vivo-y19s-glossy-black", "Glossy Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1728385859102/d7a7d72b88805763007a4dcb3d5fb1d4.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y19s", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-y19s-glacier-blue", "Glacier Blue", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1728385877633/db0e5a94f19279bd545f14c7f0d85e5c.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y19s", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y18": [
    seedColor("seed-vivo-y18-wave-aqua", "Wave Aqua", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1713944125876/9e151cdb61472861f748b154e94a6600.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y18", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-y18-space-black", "Space Black", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1714126379642/fe899a935b3540bbbaab0bf00f52c445.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y18", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-y18-gem-green", "Gem Green", "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1714126385089/efbb2d09671fdd09116c42f8544d011c.jpg", "official-manufacturer", "https://www.vivo.com/pk/products/param/y18", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
    seedHero("seed-vivo-y18-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1713944139416/591073b2b43f06a4956de5ee67cfdba2.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y18", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "vivo-y03": [
    seedColor("seed-vivo-y03-space-black", "Space Black", "https://images.priceoye.pk/vivo-y03-pakistan-priceoye-k5v2s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y03", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-y03-gem-green", "Gem Green", "https://images.priceoye.pk/vivo-y03-pakistan-priceoye-e8mx9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y03", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-vivo-y03-hero", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1710751699513/ffc5d757cfc72db980b8486a447b3c33.png", "official-manufacturer", "https://www.vivo.com/en/products/param/y03", "Vivo Official Product CDN", "Verified direct HTTPS Vivo product asset (external reference link)", "2026-12-05", 640, 640),
  ],
  "oppo-reno-14-5g": [
    seedHero("seed-oppo-reno-14-5g-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno14-series/specs/reno14/green-white-v1.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/series-reno/reno14/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 1224, 720),
  ],
  "oppo-reno-13-pro-5g": [
    seedColor("seed-oppo-reno-13-pro-5g-graphite-grey", "Graphite Grey", "https://images.priceoye.pk/oppo-reno-13-pro-pakistan-priceoye-3q09n-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-13-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oppo-reno-13-pro-5g-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-pro-5g/grey-purple.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/series-reno/reno13-pro/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 718, 720),
  ],
  "oppo-reno-12-5g": [
    po("seed-oppo-reno-12-5g-astro-silver", "Astro Silver", "https://images.priceoye.pk/oppo-reno-12-pakistan-priceoye-rxq46-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12", "hero"),
    po("seed-oppo-reno-12-5g-matte-brown", "Matte Brown", "https://images.priceoye.pk/oppo-reno-12-pakistan-priceoye-dpk0b-500x500.webp", "https://priceoye.pk/mobiles/oppo/oppo-reno-12"),
  ],
  "oppo-reno-12f-4g": [
    seedColor("seed-oppo-reno-12f-4g-amber-orange", "Amber Orange", "https://www.mobiledokan.com/media/oppo-reno12-f-4g-amber-orange-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oppo-reno-12f-4g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oppo-reno-12f-4g-olive-green", "Olive Green", "https://www.mobiledokan.com/media/oppo-reno12-f-4g-olive-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oppo-reno-12f-4g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oppo-reno-12f-4g-matte-grey", "Matte Grey", "https://www.mobiledokan.com/media/oppo-reno12-f-4g-matte-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oppo-reno-12f-4g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oppo-reno-12f-4g-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno12-f-4g-en/listpage/427-600-orange.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-reno/reno12-f-4g/", "OPPO Official Product Catalog Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 427, 600),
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
  "oppo-a60": [
    seedColor("seed-oppo-a60-ripple-blue", "Ripple Blue", "https://images.priceoye.pk/oppo-a60-pakistan-priceoye-7ognw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a60", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oppo-a60-midnight-purple", "Midnight Purple", "https://images.priceoye.pk/oppo-a60-pakistan-priceoye-35e5g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a60", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oppo-a60-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-a60/product-image/860-720-specs.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a60/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 860, 720),
  ],
  "oppo-a3x": [
    seedColor("seed-oppo-a3x-sparkle-black", "Sparkle Black", "https://www.mobiledokan.com/media/oppo-a3x-sparkle-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oppo-a3x/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oppo-a3x-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a20-a3x/listpage/427-600-blue.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a3x/", "OPPO Official Product Catalog Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 427, 600),
  ],
  "oppo-a38": [
    seedColor("seed-oppo-a38-glowing-black", "Glowing Black", "https://images.priceoye.pk/oppo-a38-pakistan-priceoye-1fc2g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a38", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oppo-a38-glowing-gold", "Glowing Gold", "https://images.priceoye.pk/oppo-a38-pakistan-priceoye-z6ew4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a38", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oppo-a38-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a38-en/specs/a38.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a38/specs/", "OPPO Official Product Spec Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 860, 720),
  ],
  "oppo-a18": [
    seedColor("seed-oppo-a18-glowing-black", "Glowing Black", "https://images.priceoye.pk/oppo-a18-pakistan-priceoye-pgkr1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a18", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oppo-a18-glowing-blue", "Glowing Blue", "https://images.priceoye.pk/oppo-a18-pakistan-priceoye-93un4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a18", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oppo-a18-hero", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a18-en/listpage/a18-427_600-blue.png", "official-manufacturer", "https://www.oppo.com/pk/smartphones/series-a/a18/", "OPPO Official Product Catalog Asset", "Verified direct HTTPS OPPO product asset (external reference link)", "2026-12-05", 427, 600),
  ],
  "realme-gt-7-pro": [
    seedColor("seed-realme-gt-7-pro-mars-orange", "Mars Orange", "https://www.mobiledokan.com/media/realme-gt-7-pro-mars-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-gt-7-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-realme-gt-7-pro-galaxy-grey", "Galaxy Grey", "https://www.mobiledokan.com/media/realme-gt-7-pro-star-trail-titanium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-gt-7-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedHero("seed-realme-gt-7-pro-hero", "https://image01.realme.net/general/20241118/1731921216848a1184a3a0905421f997098cce4eaeb8f.png", "official-manufacturer", "https://www.realme.com/global/realme-gt-7-pro", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1080, 1080),
  ],
  "realme-gt-6": [
    seedColor("seed-realme-gt-6-fluid-silver", "Fluid Silver", "https://www.mobiledokan.com/media/realme-gt-6-fluid-sliver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-gt-6/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-realme-gt-6-razor-green", "Razor Green", "https://www.mobiledokan.com/media/realme-gt-6-razor-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-gt-6/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-realme-gt-6-hero", "https://image01.realme.net/general/20240930/17276900542087384988e264e48b28f06e74590b36c55.png", "official-manufacturer", "https://www.realme.com/pk/realme-gt-6", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "realme-gt-6t": [
    seedColor("seed-realme-gt-6t-razor-green", "Razor Green", "https://www.mobiledokan.com/media/realme-gt-6t-razor-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-gt-6t/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-realme-gt-6t-fluid-silver", "Fluid Silver", "https://www.mobiledokan.com/media/realme-gt-6t-fluid-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-gt-6t/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-realme-gt-6t-hero", "https://image01.realme.net/general/20250220/17400465158867526120e8c3a483db0d5d91fba90f8d8.webp", "official-manufacturer", "https://www.realme.com/global/realme-gt-6t", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "realme-14-5g": [
    seedColor("seed-realme-14-5g-hero", "Mecha Silver", "https://images.priceoye.pk/realme-14-5g-pakistan-priceoye-ip3nh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-14-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06", 500, 500),
    seedColor("seed-realme-14-5g-storm-titanium", "Storm Titanium", "https://images.priceoye.pk/realme-14-5g-pakistan-priceoye-cqduv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-14-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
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
  "realme-narzo-70-pro-5g": [
    seedHero("seed-realme-narzo-70-pro-5g-hero", "https://image01.realme.net/general/20250109/17363960259713a314f4e93ee4737befa7151166bec91.png", "official-manufacturer", "https://www.realme.com/global/realme-narzo-70-pro", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "realme-c65": [
    po("seed-realme-c65-starlight-black", "Starlight Black", "https://images.priceoye.pk/realme-c65-pakistan-priceoye-ggqvp-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c65", "hero"),
    po("seed-realme-c65-starlight-purple", "Starlight Purple", "https://images.priceoye.pk/realme-c65-pakistan-priceoye-2l7tg-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c65"),
  ],
  "realme-c63": [
    po("seed-realme-c63-leather-blue", "Leather Blue", "https://images.priceoye.pk/realme-c63-pakistan-priceoye-bsuip-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c63", "hero"),
    po("seed-realme-c63-jade-green", "Jade Green", "https://images.priceoye.pk/realme-c63-pakistan-priceoye-fdmp9-500x500.webp", "https://priceoye.pk/mobiles/realme/realme-c63"),
  ],
  "realme-note-60": [
    seedColor("seed-realme-note-60-voyage-blue", "Voyage Blue", "https://www.mobiledokan.com/media/realme-note-60-voyage-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-note-60/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-realme-note-60-marble-black", "Marble Black", "https://www.mobiledokan.com/media/realme-note-60-marble-black-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-note-60/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-realme-note-60-hero", "https://image01.realme.net/general/20240919/1726727360877317107e81a38435b84521b9aac3aa030.png", "official-manufacturer", "https://www.realme.com/pk/realme-note60", "Realme Official Product CDN", "Verified direct HTTPS Realme product asset (external reference link)", "2026-12-05", 1440, 1440),
  ],
  "motorola-edge-50-ultra": [
    seedColor("seed-motorola-edge-50-ultra-nordic-wood", "Nordic Wood", "https://www.mobiledokan.com/media/motorola-edge-50-ultra-nordic-wood-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-edge-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-edge-50-ultra-forest-grey", "Forest Grey", "https://www.mobiledokan.com/media/motorola-edge-50-ultra-forest-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-edge-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-edge-50-ultra-peach-fuzz", "Peach Fuzz", "https://www.mobiledokan.com/media/motorola-edge-50-ultra-peach-fuzz-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-edge-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-motorola-edge-50-ultra-hero", "https://p1-ofp.static.pub//medias/26452054156_ForestNew_202404120359051713183159323.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-ultra", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-edge-50-pro": [
    seedColor("seed-motorola-edge-50-pro-luxe-lavender", "Luxe Lavender", "https://www.mobiledokan.com/media/motorola-edge-50-pro-luxe-lavender-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-edge-50-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-edge-50-pro-moonlight-pearl", "Moonlight Pearl", "https://www.mobiledokan.com/media/motorola-edge-50-pro-moonlight-pearl-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-edge-50-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-edge-50-pro-black-beauty", "Black Beauty", "https://www.mobiledokan.com/media/motorola-edge-50-pro-black-beauty-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-edge-50-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-motorola-edge-50-pro-hero", "https://p1-ofp.static.pub//medias/26451898033_motorolaedge50proBlackBeauty_202404120235291713183456570.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-pro", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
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
  "motorola-razr-50-ultra": [
    seedColor("seed-motorola-razr-50-ultra-midnight-blue", "Midnight Blue", "https://www.mobiledokan.com/media/motorola-razr-50-ultra-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-razr-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-razr-50-ultra-spring-green", "Spring Green", "https://www.mobiledokan.com/media/motorola-razr-50-ultra-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-razr-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-razr-50-ultra-peach-fuzz", "Peach Fuzz", "https://www.mobiledokan.com/media/motorola-razr-50-ultra-peach-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-razr-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-razr-50-ultra-hot-pink", "Hot Pink", "https://www.mobiledokan.com/media/motorola-razr-50-ultra-pink-official.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-razr-50-ultra/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedHero("seed-motorola-razr-50-ultra-hero", "https://p1-ofp.static.pub//medias/26553667840_PeachFuzz_202406201010461718897134861.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/razr/razr-50-ultra", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-razr-40-ultra": [
    seedColor("seed-motorola-razr-40-ultra-infinite-black", "Infinite Black", "https://motorolain.vtexassets.com/arquivos/ids/158264-500-auto/razr-40-ultra-ecom-render-1-phantom-black-e32u1b0f.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "hero", "2026-12-08", 500, 500),
    seedColor("seed-motorola-razr-40-ultra-glacier-blue", "Glacier Blue", "https://motorolain.vtexassets.com/arquivos/ids/158628-500-auto/Glacier.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-razr-40-ultra-viva-magenta", "Viva Magenta", "https://motorolain.vtexassets.com/arquivos/ids/158269-500-auto/razr-40-ultra-ecom-render-11-viva-magenta-gj459i2v.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-motorola-razr-40-ultra-peach-fuzz", "Peach Fuzz", "https://motorolain.vtexassets.com/arquivos/ids/158633-500-auto/peach1.png", "official-manufacturer", "https://www.motorola.in/smartphones-motorola-razr-40-ultra/p", "Motorola Official Product CDN", "Verified direct HTTPS Motorola color variant asset", "color-variant", "2026-12-08", 500, 500),
  ],
  "motorola-moto-g85": [
    seedColor("seed-motorola-moto-g85-cobalt-blue", "Cobalt Blue", "https://www.mobiledokan.com/media/motorola-moto-g85-cobalt-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g85/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-moto-g85-olive-green", "Olive Green", "https://www.mobiledokan.com/media/motorola-moto-g85-olive-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g85/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-moto-g85-urban-grey", "Urban Grey", "https://www.mobiledokan.com/media/motorola-moto-g85-urban-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g85/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-motorola-moto-g85-hero", "https://p1-ofp.static.pub//medias/26557853810_UGnew_202406240523561719223663677.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/moto-g/moto-g85-5g", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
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
  "motorola-moto-g34": [
    seedColor("seed-motorola-moto-g34-ocean-green", "Ocean Green", "https://www.mobiledokan.com/media/motorola-moto-g34-ocean-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g34/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-moto-g34-charcoal-black", "Charcoal Black", "https://www.mobiledokan.com/media/motorola-moto-g34-charcoal-black-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g34/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-moto-g34-ice-blue", "Ice Blue", "https://www.mobiledokan.com/media/motorola-moto-g34-ice-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g34/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-motorola-moto-g34-hero", "https://p1-ofp.static.pub//medias/26298335705_Motog345GIceBlueIMG_202401240554171706094425170.png", "official-manufacturer", "https://www.motorola.com/gb/en/p/phones/moto-g/moto-g34-5g", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 420, 420),
  ],
  "motorola-moto-g-stylus-5g-2024": [
    seedColor("seed-motorola-moto-g-stylus-5g-2024-scarlet-wave", "Scarlet Wave", "https://www.mobiledokan.com/media/motorola-moto-g-stylus-5g-2024-scarlet-wave-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g-stylus-5g-2024/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-moto-g-stylus-5g-2024-caramel-latte", "Caramel Latte", "https://www.mobiledokan.com/media/motorola-moto-g-stylus-5g-2024-caramel-latte-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/motorola-moto-g-stylus-5g-2024/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-motorola-moto-g-stylus-5g-2024-hero", "https://p1-ofp.static.pub/medias/moto-g-stylus-ecom-render-2-color1-mr7b3rsf1725071155037.png", "official-manufacturer", "https://www.motorola.com/us/en/p/phones/moto-g/moto-g-stylus-5g-2024", "Motorola Official Product CDN", "Verified direct HTTPS Motorola product asset (external reference link)", "2026-12-05", 1000, 1000),
  ],
  "google-pixel-9-pro-fold": [
    seedColor("seed-google-pixel-9-pro-fold-obsidian", "Obsidian", "https://lh3.googleusercontent.com/lmKUNVGhMC7qWveQJmiX3wBkO1w_w9qdGCW4igZeXfULlbqkmPAB-thEa9Bk0ZalzWSlWOKQE496lyM3LXAVC35nJRz9dV8nTsCcxa46Ws13sJ5hKzJKHTlTUDqrrPs8x3EC=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro-fold", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "hero", "2026-12-05", 800, 800),
    seedColor("seed-google-pixel-9-pro-fold-porcelain", "Porcelain", "https://lh3.googleusercontent.com/KYKj3eZHU5JbHDEcv9a715QZgUqMTsTN0a4CEh7Inlri50wOL714zRwE6jOYyyuR6hXrRsYBE_-6821g9VofYg9fW9AQyPzxQP7FxUkXIRZa8V9q1vWwAAsJMcKLvK9K3sDxOA=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro-fold", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "color-variant", "2026-12-05", 800, 800),
  ],
  "google-pixel-9-pro": [
    seedColor("seed-google-pixel-9-pro-obsidian", "Obsidian", "https://lh3.googleusercontent.com/Yiy7WDm3ohut3pyTX_nCkgE1y188AI1WDWTq8P86cyQB35gzGz_9YwKoUNHEpeVztkPwAzjkvSGQiGJ6WlS6PMtB1x5ZfQ97nDg=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "hero", "2026-12-05", 800, 598),
    seedColor("seed-google-pixel-9-pro-porcelain", "Porcelain", "https://lh3.googleusercontent.com/qJcDlY7jsK_q33r52eLXZBs0AuIE1Y8EQna0QkeMMBD8Qmgpe8uiwXdkSBs88Nsz6UA7S0A0AS72mcUFhjsXLKUnQrALmCy-3tQ=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "color-variant", "2026-12-05", 800, 598),
    seedColor("seed-google-pixel-9-pro-hazel", "Hazel", "https://lh3.googleusercontent.com/Niv7LjTmEEA6rGxiqKC3MGG4nKYIIVD2nQen-bsuvSgCCgZ193C8bLuDr1ME_UbEx3XoZQ8AFPMj161nN2AHcG59KCXSoMrwavdl=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9-pro", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "color-variant", "2026-12-05", 800, 598),
    seedColor("seed-google-pixel-9-pro-rose-quartz", "Rose Quartz", "https://www.mobiledokan.com/media/google-pixel-9-pro-rose-quartz-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/google-pixel-9-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "google-pixel-9": [
    seedColor("seed-google-pixel-9-peony", "Peony", "https://www.mobiledokan.com/media/google-pixel-9-peony-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/google-pixel-9/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-google-pixel-9-obsidian", "Obsidian", "https://www.mobiledokan.com/media/google-pixel-9-obsidian-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/google-pixel-9/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-google-pixel-9-porcelain", "Porcelain", "https://www.mobiledokan.com/media/google-pixel-9-porcelain-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/google-pixel-9/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-google-pixel-9-wintergreen", "Wintergreen", "https://www.mobiledokan.com/media/google-pixel-9-wintergreen-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/google-pixel-9/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-google-pixel-9-hero", "https://lh3.googleusercontent.com/XqkN2Gn3CXJj_WbyUJ9hUZKn8Ac2J5O70d90s0UNN_yuLdwkCRVjhkO2HFWoJHuzB3EOLxblHHrjYbx05C4GRAfnmJbir-SmfaA=w800", "official-manufacturer", "https://fi.google.com/about/phones/pixel-9", "Google Store Official Product Asset", "Verified direct HTTPS Google CDN asset (external reference link)", "2026-12-05", 800, 800),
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
    seedColor("seed-google-pixel-8a-aloe", "Aloe", "https://www.mobiledokan.com/media/google-pixel-8a-aloe-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/google-pixel-8a/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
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
    seedColor("seed-google-pixel-6-pro-sorta-sunny", "Sorta Sunny", "https://images.priceoye.pk/google-pixel-6-pro-pakistan-priceoye-1hdi5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/google/google-pixel-6-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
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
  "oneplus-12": [
    seedColor("seed-oneplus-12-flowy-emerald", "Flowy Emerald", "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-green.png", "official-manufacturer", "https://www.oneplus.in/12/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "hero", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-12-silky-black", "Silky Black", "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-black.png", "official-manufacturer", "https://www.oneplus.in/12/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
    seedColor("seed-oneplus-12-glacial-white", "Glacial White", "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-whtie.png", "official-manufacturer", "https://www.oneplus.in/12/specs", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus color variant asset", "color-variant", "2026-12-07", 1080, 1080),
  ],
  "oneplus-12r": [
    seedColor("seed-oneplus-12r-cool-blue", "Cool Blue", "https://www.mobiledokan.com/media/oneplus-12r-cool-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-12r/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oneplus-12r-iron-gray", "Iron Gray", "https://www.mobiledokan.com/media/oneplus-12r-iron-gray-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-12r/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oneplus-12r-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/aston/nav-blue.png", "official-manufacturer", "https://www.oneplus.com/12r", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "oneplus-11": [
    seedColor("seed-oneplus-11-eternal-green", "Eternal Green", "https://www.mobiledokan.com/media/oneplus-11-5g-eternal-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-11/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oneplus-11-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2023/nav/OnePlus115G.png", "official-manufacturer", "https://www.oneplus.com/11", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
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
  "oneplus-nord-3": [
    seedColor("seed-oneplus-nord-3-misty-green", "Misty Green", "https://www.mobiledokan.com/media/oneplus-nord-3-5g-misty-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-nord-3/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oneplus-nord-3-tempest-gray", "Tempest Gray", "https://www.mobiledokan.com/media/oneplus-nord-3-5g-tempest-gray-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-nord-3/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oneplus-nord-3-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2023/nav/Vitamin-black1.png", "official-manufacturer", "https://www.oneplus.com/nord-3", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "oneplus-nord-ce-4-lite": [
    seedColor("seed-oneplus-nord-ce-4-lite-mega-blue", "Mega Blue", "https://www.mobiledokan.com/media/oneplus-nord-ce4-lite-mega-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-nord-ce-4-lite/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-oneplus-nord-ce-4-lite-super-silver", "Super Silver", "https://www.mobiledokan.com/media/oneplus-nord-ce4-lite-super-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/oneplus-nord-ce-4-lite/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-oneplus-nord-ce-4-lite-hero", "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/fanli/nav_cyan.png", "official-manufacturer", "https://www.oneplus.com/nord-ce-4-lite", "OnePlus Official Product CDN", "Verified direct HTTPS OnePlus product asset (external reference link)", "2026-12-05", 296, 296),
  ],
  "honor-magic7-pro": [
    seedColor("seed-honor-magic7-pro-lunar-shadow-grey", "Lunar Shadow Grey", "https://www.mobiledokan.com/media/honor-magic7-pro-gray-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic7-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-magic7-pro-breeze-blue", "Breeze Blue", "https://www.mobiledokan.com/media/honor-magic7-pro-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic7-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-magic7-pro-snow-white", "Snow White", "https://www.mobiledokan.com/media/honor-magic7-pro-white-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic7-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-magic7-pro-black", "Black", "https://www.mobiledokan.com/media/honor-magic7-pro-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic7-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-magic7-pro-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-magic7-pro/honor-magic7-pro-id-gary-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-magic7-pro/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 255, 532),
  ],
  "honor-magic6-pro": [
    seedColor("seed-honor-magic6-pro-epi-green", "Epi Green", "https://www.mobiledokan.com/media/honor-magic6-pro-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic6-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-magic6-pro-black", "Black", "https://www.mobiledokan.com/media/honor-magic6-pro-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic6-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-magic6-pro-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-magic6-pro/honor-magic6-pro-id-green-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-magic6-pro/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 251, 532),
  ],
  "honor-magic-v3": [
    seedColor("seed-honor-magic-v3-black", "Black", "https://www.mobiledokan.com/media/honor-magic-v3-black_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic-v3/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-magic-v3-green", "Green", "https://www.mobiledokan.com/media/honor-magic-v3-green.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-magic-v3/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-magic-v3-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-magic-v3/honor-magic-v3-id-green.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-magic-v3/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 412, 532),
  ],
  "honor-200-pro": [
    seedColor("seed-honor-200-pro-ocean-cyan", "Ocean Cyan", "https://www.mobiledokan.com/media/honor-200-pro-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-200-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-200-pro-moonlight-white", "Moonlight White", "https://www.mobiledokan.com/media/honor-200-pro-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-200-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-200-pro-black", "Black", "https://www.mobiledokan.com/media/honor-200-pro-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-200-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-200-pro-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-200-Pro/honor-200-pro-id-cyan-back.webp", "official-manufacturer", "https://www.honor.com/global/phones/honor-200-pro/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 240, 532),
  ],
  "honor-200": [
    seedColor("seed-honor-200-moonlight-white", "Moonlight White", "https://www.mobiledokan.com/media/honor-200-silver-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-200/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-honor-200-velvet-black", "Velvet Black", "https://www.mobiledokan.com/media/honor-200-black-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-200/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedHero("seed-honor-200-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-200/honor-200-id-white-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-200/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 241, 532),
  ],
  "honor-90": [
    seedColor("seed-honor-90-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-90-midnight-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-90/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-90-diamond-silver", "Diamond Silver", "https://www.mobiledokan.com/media/honor-90-diamond-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-90/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-90-emerald-green", "Emerald Green", "https://www.mobiledokan.com/media/honor-90-emerald-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-90/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-90-peacock-blue", "Peacock Blue", "https://www.mobiledokan.com/media/honor-90-peacock-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-90/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-90-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-90/honor-90-silver-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-90/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 246, 532),
  ],
  "honor-x9b": [
    seedColor("seed-honor-x9b-emerald-green", "Emerald Green", "https://www.mobiledokan.com/media/honor-x9b-emerald-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x9b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x9b-sunrise-orange", "Sunrise Orange", "https://www.mobiledokan.com/media/honor-x9b-sunrise-orange-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x9b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x9b-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-x9b-midnight-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x9b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-x9b-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x9b/honor-x9b-orange-back.webp", "official-manufacturer", "https://www.honor.com/global/phones/honor-x9b/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 248, 532),
  ],
  "honor-x8c": [
    seedColor("seed-honor-x8c-marrs-green", "Marrs Green", "https://www.mobiledokan.com/media/honor-x8c-marrs-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x8c/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x8c-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-x8c-midnight-black-official-image_1.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x8c/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x8c-moonlight-white", "Moonlight White", "https://www.mobiledokan.com/media/honor-x8c-moonlight-white-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x8c/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-x8c-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x8c/honor-x8c-g-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-x8c/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 249, 532),
  ],
  "honor-x8b": [
    seedColor("seed-honor-x8b-glamorous-green", "Glamorous Green", "https://www.mobiledokan.com/media/honor-x8b-glamorous-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x8b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x8b-titanium-silver", "Titanium Silver", "https://www.mobiledokan.com/media/honor-x8b-titanium-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x8b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x8b-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-x8b-midnight-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x8b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-x8b-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x8b/honor-x8b-id-green-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-x8b/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 249, 532),
  ],
  "honor-x7b": [
    seedColor("seed-honor-x7b-flowing-silver", "Flowing Silver", "https://www.mobiledokan.com/media/honor-x7b-flowing-silver-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x7b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x7b-emerald-green", "Emerald Green", "https://www.mobiledokan.com/media/honor-x7b-emerald-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x7b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-honor-x7b-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-x7b-midnight-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-x7b/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-honor-x7b-hero", "https://www-file.honor.com/content/dam/honor/common/product-list/product-series/honor-x7b-5g/honor-x7b-5g-id-silver-back.png", "official-manufacturer", "https://www.honor.com/global/phones/honor-x7b/", "HONOR Official Product Asset", "Verified direct HTTPS HONOR product asset (external reference link)", "2026-12-05", 246, 532),
  ],
  "nothing-phone-3a-pro": [
    seedColor("seed-nothing-phone-3a-pro-grey", "Grey", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0009_Phone-3a-Pro-grey.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-3a-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-phone-3a-pro-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0010_Phone-3a-Pro-black.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-3a-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-06", 800, 800),
  ],
  "nothing-phone-2a-plus": [
    seedColor("seed-nothing-phone-2a-plus-grey", "Grey", "https://www.mobiledokan.com/media/nothing-phone-2a-plus-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/nothing-phone-2a-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-07", 700, 700),
    seedColor("seed-nothing-phone-2a-plus-black", "Black", "https://www.mobiledokan.com/media/nothing-phone-2a-plus-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/nothing-phone-2a-plus/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-07", 600, 600),
  ],
  "nothing-phone-2a": [
    seedColor("seed-nothing-phone-2a-milk", "Milk", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0017_Phone-2a-milk.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-2a", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-phone-2a-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0020_Phone-2a-black.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/phone-2a", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-06", 800, 800),
    seedColor("seed-nothing-phone-2a-white", "White", "https://images.priceoye.pk/nothing-phone-2a-pakistan-priceoye-lqcrg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-2a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-nothing-phone-2a-blue", "Blue", "https://www.mobiledokan.com/media/nothing-phone-2a-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/nothing-phone-2a/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "nothing-phone-2": [
    seedColor("seed-nothing-phone-2-dark-grey", "Dark Grey", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/BA_ALAK_200.1001.png?v=1688652012&width=800&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-2?Colour=Dark+Grey", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-07", 800, 528),
    seedColor("seed-nothing-phone-2-white", "White", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/BA_ALAK_190.1001.png?v=1688652012&width=800&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-2?Colour=White", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-07", 800, 528),
  ],
  "nothing-phone-1": [
    seedColor("seed-nothing-phone-1-black", "Black", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/phone1black1600x2160.png?v=1658472677&width=600&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-1?colour=Black", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "hero", "2026-12-07", 600, 810),
    seedColor("seed-nothing-phone-1-white", "White", "https://cdn.shopify.com/s/files/1/0585/2479/5086/products/phone1white1600x2160.png?v=1658472677&width=600&format=webp", "official-manufacturer", "https://intl.nothing.tech/products/phone-1?colour=White", "Nothing Official Product CDN", "Verified direct HTTPS Nothing product asset (external reference link)", "color-variant", "2026-12-07", 600, 810),
  ],
  "nothing-cmf-phone-2-pro": [
    seedColor("seed-nothing-cmf-phone-2-pro-orange", "Orange", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0054_CMF-Phone-2-Pro-Orange.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-2-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF product asset (external reference link)", "hero", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-2-pro-white", "White", "https://cdn.shopify.com/s/files/1/0585/2479/5086/files/0000s_0055_CMF-Phone-2-Pro-lightgrey.png?width=800", "official-manufacturer", "https://intl.nothing.tech/pages/cmf-phone-2-pro", "Nothing Official Product CDN", "Verified direct HTTPS Nothing CMF product asset (external reference link)", "color-variant", "2026-12-06", 800, 800),
    seedColor("seed-nothing-cmf-phone-2-pro-black", "Black", "https://images.priceoye.pk/nothing-cmf-phone-2-pro-pakistan-priceoye-3znbm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-cmf-phone-2-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-nothing-cmf-phone-2-pro-light-green", "Light Green", "https://www.mobiledokan.com/media/nothing-cmf-phone-2-pro-light-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/nothing-cmf-phone-2-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "itel-super-26-ultra": [
    seedColor("seed-itel-super-26-ultra-titanium-silver", "Titanium Silver", "https://www.mobiledokan.com/media/itel-super-26-ultra-silver-official-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-super-26-ultra/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 700, 700),
    seedColor("seed-itel-super-26-ultra-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/itel-super-s26-ultra-pakistan-priceoye-jg2my-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-super-s26-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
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
    seedColor("seed-itel-power-70-marine", "Marine", "https://www.mobiledokan.com/media/itel-power-70-marine-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/itel-power-70/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
  ],
  "itel-a80": [
    po("seed-itel-a80-sandstone-black", "Sandstone Black", "https://images.priceoye.pk/itel-a80-pakistan-priceoye-bhk4c-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a80", "hero"),
    po("seed-itel-a80-glacier-white", "Glacier White", "https://images.priceoye.pk/itel-a80-pakistan-priceoye-wagja-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a80"),
    po("seed-itel-a80-wave-blue", "Wave Blue", "https://images.priceoye.pk/itel-a80-pakistan-priceoye-51tyi-500x500.webp", "https://priceoye.pk/mobiles/itel/itel-a80"),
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
    seedColor("seed-vgotel-new-12-blue", "Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-12-1000x1000-silver-blue.jpg?v=1755198074&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-12", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "color-variant", "2026-12-08", 800, 800),
    seedHero("seed-vgotel-new-12-hero", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-12-1000x1000-Gray.jpg?v=1755198074&width=800", "official-manufacturer", "https://www.vgotel.com/products/new-12", "VGO TEL Official Storefront", "Verified direct HTTPS VGO TEL official product cutout (external reference link)", "2026-12-08", 800, 800),
  ],
  "dcode-bold-4": [
    po("seed-dcode-bold-4-arctic-white", "Arctic White", "https://images.priceoye.pk/decode-bold-4-pakistan-priceoye-b0vxc-500x500.webp", "https://priceoye.pk/mobiles/dcode/decode-bold-4", "hero"),
  ],
  "dcode-bold-3": [
    po("seed-dcode-bold-3-berry-purple", "Berry Purple", "https://images.priceoye.pk/dcode-bold-3-pakistan-priceoye-g42xf-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-bold-3", "hero"),
    po("seed-dcode-bold-3-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-bold-3-pakistan-priceoye-xzyga-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-bold-3"),
  ],
  "dcode-cygnal-4-pro": [
    po("seed-dcode-cygnal-4-pro-sapphire-blue", "Sapphire Blue", "https://images.priceoye.pk/dcode-cygnal-4-pro-pakistan-priceoye-mes50-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4-pro"),
    seedHero("seed-dcode-cygnal-4-pro-hero", "https://images.priceoye.pk/dcode-cygnal-4-pro-pakistan-priceoye-suboj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-09", 500, 500),
  ],
  "dcode-cygnal-4": [
    po("seed-dcode-cygnal-4-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-refh7-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4", "hero"),
    po("seed-dcode-cygnal-4-iris-purple", "Iris Purple", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-1qr3l-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4"),
    po("seed-dcode-cygnal-4-sapphire-blue", "Sapphire Blue", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-3xovd-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4"),
    po("seed-dcode-cygnal-4-arctic-white", "Arctic White", "https://images.priceoye.pk/dcode-cygnal-4-pakistan-priceoye-2vcno-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-4"),
  ],
  "dcode-cygnal-3": [
    po("seed-dcode-cygnal-3-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-3-pakistan-priceoye-bt3c6-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3"),
    seedHero("seed-dcode-cygnal-3-hero", "https://images.priceoye.pk/dcode-cygnal-3-pakistan-priceoye-50x0c-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-09", 500, 500),
  ],
  "dcode-cygnal-3-lite": [
    po("seed-dcode-cygnal-3-lite-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-xaoac-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite", "hero"),
    po("seed-dcode-cygnal-3-lite-berry-purple", "Berry Purple", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-gpvh6-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite"),
    po("seed-dcode-cygnal-3-lite-morning-blue", "Morning Blue", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-cfpsj-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite"),
    po("seed-dcode-cygnal-3-lite-gunmetal-gray", "Gunmetal Gray", "https://images.priceoye.pk/dcode-cygnal-3-lite-pakistan-priceoye-o0kjh-500x500.webp", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-3-lite"),
  ],
  "zte-redmagic-10-pro": [
    seedColor("seed-zte-redmagic-10-pro-shadow", "Shadow", "https://www.mobiledokan.com/media/zte-nubia-red-magic-10-pro-dark-knight-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/zte-nubia-red-magic-10-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-zte-redmagic-10-pro-dusk-transparent", "Dusk (Transparent)", "https://www.mobiledokan.com/media/zte-nubia-red-magic-10-pro-transparent-dark-knight-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/zte-nubia-red-magic-10-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-zte-redmagic-10-pro-moonlight-silver", "Moonlight (Silver)", "https://www.mobiledokan.com/media/zte-nubia-red-magic-10-pro-transparent-silver-deuterium-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/zte-nubia-red-magic-10-pro/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedHero("seed-zte-redmagic-10-pro-hero", "https://cdn.shopify.com/s/files/1/0024/0684/2441/files/10p_89ad42a7-c9bf-4053-88fd-7a75ef9be02d.png?v=1745412738&width=800", "official-manufacturer", "https://global.redmagic.gg/products/redmagic-10-pro", "REDMAGIC Official Product Storefront", "Verified direct HTTPS REDMAGIC product asset (external reference link)", "2026-12-06", 800, 800),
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
  "hmd-skyline": [
    seedColor("seed-hmd-skyline-neon-pink", "Neon Pink", "https://www.mobiledokan.com/media/hmd-skyline-neon-pink-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/hmd-skyline/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-hmd-skyline-twisted-black", "Twisted Black", "https://www.mobiledokan.com/media/hmd-skyline-twisted-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/hmd-skyline/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-hmd-skyline-hero", "https://cdn.sanity.io/images/nsyec4mj/production/0ff28bb8c1109ed2748a079a7546626b07ce54d3-2474x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-skyline", "HMD Official Product CDN", "Verified direct HTTPS HMD product asset (external reference link)", "2026-12-05", 800, 1293),
  ],
  "hmd-fusion": [
    seedColor("seed-hmd-fusion-noir", "Noir", "https://www.mobiledokan.com/media/hmd-fusion-noir-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/hmd-fusion/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-hmd-fusion-hero", "https://cdn.sanity.io/images/nsyec4mj/production/b1301f4a7fbc9992b98d349ef549160ef92e041f-2200x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-fusion", "HMD Official Product CDN", "Verified direct HTTPS HMD product asset (external reference link)", "2026-12-05", 800, 1455),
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
  "hmd-pulse-plus": [
    seedColor("seed-hmd-pulse-plus-glacier-green", "Glacier Green", "https://cdn.sanity.io/images/nsyec4mj/production/5af348288de264ceca8c4fcc85371ef6b55f0fd6-1109x2400.webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-pulse-plus", "HMD Official Product CDN", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-hmd-pulse-plus-midnight-black", "Midnight Black", "https://cdn.sanity.io/images/nsyec4mj/production/2232df75dc136a04054044855ab7d0dc669f9616-1109x2400.webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-pulse-plus", "HMD Official Product CDN", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-hmd-pulse-plus-apricot-crush", "Apricot Crush", "https://cdn.sanity.io/images/nsyec4mj/production/c799b48994f1e17a83518bb1828aa1f173b8670a-1109x2400.webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-pulse-plus", "HMD Official Product CDN", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedHero("seed-hmd-pulse-plus-hero", "https://cdn.sanity.io/images/nsyec4mj/production/0358d950fde441ef2105c7437f49f7c069acc17f-1842x4000.png?w=800&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/hmd-pulse-plus", "HMD Official Product CDN", "Verified direct HTTPS HMD product asset (external reference link)", "2026-12-05", 800, 1737),
  ],
  "nokia-c32": [
    seedColor("seed-nokia-c32-charcoal", "Charcoal", "https://cdn.sanity.io/images/nsyec4mj/production/e66375cb08c0137a373f83c4b363848bc5197d20-3247x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-c-32", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "hero", "2026-12-08", 600, 739),
    seedColor("seed-nokia-c32-autumn-green", "Autumn Green", "https://cdn.sanity.io/images/nsyec4mj/production/803868f8759f28bfa1f1dc0bdead5a7551280750-3247x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-c-32", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 739),
    seedColor("seed-nokia-c32-beach-pink", "Beach Pink", "https://cdn.sanity.io/images/nsyec4mj/production/0e3120e918f79f21061b9c4f434c5e50e624519a-3247x4000.png?w=600&fm=webp", "official-manufacturer", "https://www.hmd.com/en_int/nokia-c-32", "HMD Global Official Product Gallery", "Verified direct HTTPS HMD CDN asset (external reference link)", "color-variant", "2026-12-08", 600, 739),
  ],
  "huawei-mate-x6": [
    seedColor("seed-huawei-mate-x6-nebula-red", "Nebula Red", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/mate-x6/list/red.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/mate-x6/specs/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 756, 960),
    seedColor("seed-huawei-mate-x6-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/mate-x6/specs/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/mate-x6/specs/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 300, 800),
    seedColor("seed-huawei-mate-x6-nebula-gray", "Nebula Gray", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/mate-x6/specs/grey.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/mate-x6/specs/", "Huawei Official Product CDN", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
  ],
  "huawei-pura-70-ultra": [
    seedColor("seed-huawei-pura-70-ultra-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-ultra/list-black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-ultra/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-pura-70-ultra-chanson-green", "Chanson Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-ultra/list-green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-ultra/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
    seedColor("seed-huawei-pura-70-ultra-mocha-brown", "Mocha Brown", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-ultra/list-brown.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-ultra/specs/", "Huawei Official Product CDN", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
  ],
  "huawei-pura-70-pro": [
    seedColor("seed-huawei-pura-70-pro-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-pro/list-white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-pro/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-pura-70-pro-purple", "Purple", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/pura70-pro/list-purple.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/pura70-pro/specs/", "Huawei Official Product CDN", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
  ],
  "huawei-nova-13": [
    seedColor("seed-huawei-nova-13-loden-green", "Loden Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova13/list/green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova13/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-nova-13-feather-white", "Feather White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova13/list/white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova13/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
    seedColor("seed-huawei-nova-13-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova13/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova13/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
  ],
  "huawei-nova-12-se": [
    seedColor("seed-huawei-nova-12-se-green", "Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova12-se/list/green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova12-se/", "Huawei Official Product Gallery", "Verified direct HTTPS Huawei CDN asset (external reference link)", "hero", "2026-12-08", 378, 480),
    seedColor("seed-huawei-nova-12-se-white", "White", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova12-se/list/white.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova12-se/", "Huawei Official Product Gallery", "Verified direct HTTPS Huawei CDN asset (external reference link)", "color-variant", "2026-12-08", 378, 480),
    seedColor("seed-huawei-nova-12-se-black", "Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova12-se/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova12-se/", "Huawei Official Product Gallery", "Verified direct HTTPS Huawei CDN asset (external reference link)", "color-variant", "2026-12-08", 378, 480),
  ],
  "huawei-nova-12i": [
    seedColor("seed-huawei-nova-12i-emerald-green", "Emerald Green", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12i/list/green.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12i/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "hero", "2026-12-05", 378, 480),
    seedColor("seed-huawei-nova-12i-midnight-black", "Midnight Black", "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/nova-12i/list/black.png", "official-manufacturer", "https://consumer.huawei.com/en/phones/nova-12i/", "Huawei Consumer Official CDN", "Verified direct HTTPS Huawei product asset (external reference link)", "color-variant", "2026-12-05", 378, 480),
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
  "samsung-galaxy-s24-plus": [
    seedColor("seed-samsung-galaxy-s24-plus-hero", "Onyx Black", "https://images.priceoye.pk/samsung-galaxy-s24-plus-pakistan-priceoye-lbaex-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s24-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-samsung-galaxy-s24-plus-cobalt-violet", "Cobalt Violet", "https://www.mobiledokan.com/media/samsung-galaxy-s24-plus-cobalt-violet-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s24-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-plus-marble-gray", "Marble Gray", "https://www.mobiledokan.com/media/samsung-galaxy-s24-plus-marble-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s24-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s24-plus-amber-yellow", "Amber Yellow", "https://www.mobiledokan.com/media/samsung-galaxy-s24-plus-amber-yellow-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s24-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-m55-5g": [
    seedColor("seed-samsung-galaxy-m55-5g-light-green", "Light Green", "https://www.mobiledokan.com/media/samsung-galaxy-m55-light-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-m55-5g/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedHero("seed-samsung-galaxy-m55-5g-hero", "https://images.samsung.com/is/image/samsung/p6pim/in/sm-m556blgains/gallery/in-galaxy-m55-5g-sm-m556-sm-m556blgains-thumb-541574407?$684_547_PNG$", "official-manufacturer", "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55-5g-light-green-128gb-sm-m556blgains/", "Samsung Official Product Gallery", "Verified direct HTTPS Samsung product asset", "2026-12-06", 684, 547),
  ],
  "samsung-galaxy-a25-5g": [
    seedColor("seed-samsung-galaxy-a25-5g-hero", "Brave Black", "https://images.priceoye.pk/samsung-galaxy-a25-pakistan-priceoye-pv407-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-samsung-galaxy-a25-5g-fantasy-blue", "Fantasy Blue", "https://images.priceoye.pk/samsung-galaxy-a25-pakistan-priceoye-su4sb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a25", "PriceOye Pakistan Authorized Retail", "Verified official manufacturer / gallery color asset", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a25-5g-personality-yellow", "Personality Yellow", "https://images.priceoye.pk/samsung-galaxy-a25-pakistan-priceoye-vlng2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a25", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-air": [
    seedColor("seed-apple-iphone-air-space-black", "Space Black", "https://images.priceoye.pk/apple-iphone-17-air-pakistan-priceoye-s77z9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-air", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-air-cloud-white", "Cloud White", "https://images.priceoye.pk/apple-iphone-17-air-pakistan-priceoye-oasjv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-air", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-air-light-gold", "Light Gold", "https://images.priceoye.pk/apple-iphone-17-air-pakistan-priceoye-j4ave-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-air", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-air-sky-blue", "Sky Blue", "https://images.priceoye.pk/apple-iphone-17-air-pakistan-priceoye-d8n1i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17-air", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-air-hero", "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-air-hero.png", "official-manufacturer", "https://support.apple.com/en-us/125072", "Apple Official Tech Specs Asset", "Verified direct HTTPS Apple CDN asset (external reference link)", "2026-12-06"),
  ],
  "apple-iphone-14-pro": [
    seedColor("seed-apple-iphone-14-pro-hero", "Space Black", "https://images.priceoye.pk/iphone-14-pro-pakistan-priceoye-sibh5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/iphone-14-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-apple-iphone-14-pro-gold", "Gold", "https://www.mobiledokan.com/media/apple-iphone-14-pro-gold-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-pro-deep-purple", "Deep Purple", "https://www.mobiledokan.com/media/apple-iphone-14-pro-deep-purple-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-14-pro-silver", "Silver", "https://www.mobiledokan.com/media/apple-iphone-14-pro-silver-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/apple-iphone-14-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-13-pro": [
    seedColor("seed-apple-iphone-13-pro-hero", "Alpine Green", "https://images.priceoye.pk/apple-iphone-13-pro-pakistan-priceoye-qvjw4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-apple-iphone-13-pro-graphite", "Graphite", "https://images.priceoye.pk/apple-iphone-13-pro-pakistan-priceoye-je0c9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-pro-sierra-blue", "Sierra Blue", "https://images.priceoye.pk/apple-iphone-13-pro-pakistan-priceoye-11v5h-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-13-pro-gold", "Gold", "https://images.priceoye.pk/apple-iphone-13-pro-pakistan-priceoye-fkms7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-13-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-12": [
    seedColor("seed-apple-iphone-12-black", "Black", "https://images.priceoye.pk/apple-iphone-12-pakistan-priceoye-g30dj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-12-white", "White", "https://images.priceoye.pk/apple-iphone-12-pakistan-priceoye-hweom-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-12-blue", "Blue", "https://images.priceoye.pk/apple-iphone-12-pakistan-priceoye-ur9vq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-apple-iphone-12-green", "Green", "https://images.priceoye.pk/apple-iphone-12-pakistan-priceoye-e28gm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedHero("seed-apple-iphone-12-hero", "https://images.priceoye.pk/apple-iphone-12-pakistan-priceoye-3p8na-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "2026-12-06"),
  ],
  "xiaomi-14-ultra": [
    seedColor("seed-xiaomi-14-ultra-hero", "Black", "https://images.priceoye.pk/xiaomi-14-ultra-pakistan-priceoye-lsl64-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-xiaomi-14-ultra-white", "White", "https://images.priceoye.pk/xiaomi-14-ultra-pakistan-priceoye-y3jyx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-14-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-13t": [
    seedColor("seed-xiaomi-13t-hero", "Black", "https://images.priceoye.pk/xiaomi-13t-pakistan-priceoye-6zv62-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-xiaomi-13t-alpine-blue", "Alpine Blue", "https://images.priceoye.pk/xiaomi-13t-pakistan-priceoye-obsk8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-13t-meadow-green", "Meadow Green", "https://images.priceoye.pk/xiaomi-13t-pakistan-priceoye-abm9q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-13t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-note-13-pro-5g": [
    seedColor("seed-redmi-note-13-pro-5g-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/1711429379ImSBb.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-redmi-note-13-pro-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 500, 500),
    seedColor("seed-redmi-note-13-pro-5g-aurora-purple", "Aurora Purple", "https://www.mobiledokan.com/media/xiaomi-redmi-note-13-pro-5g-aurora-purple-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-redmi-note-13-pro-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-redmi-note-13-pro-5g-ocean-teal", "Ocean Teal", "https://www.mobiledokan.com/media/xiaomi-redmi-note-13-pro-5g-ocean-teal-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/xiaomi-redmi-note-13-pro-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "redmi-12": [
    seedColor("seed-redmi-12-hero", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-12-pakistan-priceoye-g4nsm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-redmi-12-sky-blue", "Sky Blue", "https://images.priceoye.pk/xiaomi-redmi-12-pakistan-priceoye-2kwab-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-12-polar-silver", "Polar Silver", "https://images.priceoye.pk/xiaomi-redmi-12-pakistan-priceoye-69hi0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "poco-f7-ultra": [
    seedColor("seed-poco-f7-ultra-hero", "Black", "https://images.priceoye.pk/xiaomi-poco-f7-ultra-pakistan-priceoye-961md-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-f7-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-poco-f7-ultra-yellow", "Yellow", "https://images.priceoye.pk/xiaomi-poco-f7-ultra-pakistan-priceoye-se4oh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-f7-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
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
  "motorola-razr-50": [
    seedColor("seed-motorola-razr-50-hero", "Beach Sand", "https://images.priceoye.pk/motorola-razr-50-pakistan-priceoye-eyz2d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/motorola/motorola-razr-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-motorola-razr-50-spritz-orange", "Spritz Orange", "https://images.priceoye.pk/motorola-razr-50-pakistan-priceoye-jzfco-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/motorola/motorola-razr-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-motorola-razr-50-koala-grey", "Koala Grey", "https://images.priceoye.pk/motorola-razr-50-pakistan-priceoye-2tms8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/motorola/motorola-razr-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v40-pro-5g": [
    seedColor("seed-vivo-v40-pro-5g-hero", "Meteor Blue", "https://images.priceoye.pk/vivo-v40-pro-pakistan-priceoye-5qihy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v40-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-vivo-v40-pro-5g-moonlight-white", "Moonlight White", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1724297720310/4789ea091270ca0d1a647eeceeb0f7f9.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v40-pro-5g", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-find-x8-pro": [
    seedColor("seed-oppo-find-x8-pro-space-black", "Space Black", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x8-series-en/find-x8-pro/listpage/432-600-black.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/", "Oppo Official Product CDN", "Verified direct HTTPS Oppo color variant asset", "hero", "2026-12-07", 433, 600),
    seedColor("seed-oppo-find-x8-pro-pearl-white", "Pearl White", "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x8-series-en/find-x8-pro/listpage/432-600-white.png", "official-manufacturer", "https://www.oppo.com/en/smartphones/", "Oppo Official Product CDN", "Verified direct HTTPS Oppo color variant asset", "color-variant", "2026-12-07", 432, 600),
  ],
  "realme-gt-7": [
    seedColor("seed-realme-gt-7-hero", "IceSense Black", "https://images.priceoye.pk/realme-gt-7-pakistan-priceoye-27qz0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-gt-7", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-realme-gt-7-icesense-blue", "IceSense Blue", "https://images.priceoye.pk/realme-gt-7-pakistan-priceoye-6ydon-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-gt-7", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-note-40x-5g": [
    seedColor("seed-infinix-note-40x-5g-starlit-black", "Starlit Black", "https://www.mobiledokan.com/media/infinix-note-40x-5g-starlit-black-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40x-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-infinix-note-40x-5g-lime-green", "Lime Green", "https://www.mobiledokan.com/media/infinix-note-40x-5g-lime-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40x-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
    seedColor("seed-infinix-note-40x-5g-palm-blue", "Palm Blue", "https://www.mobiledokan.com/media/infinix-note-40x-5g-palm-blue-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/infinix-note-40x-5g/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "tecno-camon-30s-pro": [
    seedColor("seed-tecno-camon-30s-pro-interstellar-grey", "Interstellar Grey", "https://www.mobiledokan.com/media/tecno-camon-30s-pro-interstellar-grey-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-camon-30s-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 500, 500),
    seedColor("seed-tecno-camon-30s-pro-pearl-gold", "Pearl Gold", "https://www.mobiledokan.com/media/tecno-camon-30s-pro-pearl-gold-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-camon-30s-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
    seedColor("seed-tecno-camon-30s-pro-shim-silver-green", "Shim Silver Green", "https://www.mobiledokan.com/media/tecno-camon-30s-pro-shim-silver-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/tecno-camon-30s-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 500, 500),
  ],
  "honor-400-pro": [
    seedColor("seed-honor-400-pro-midnight-black", "Midnight Black", "https://www.mobiledokan.com/media/honor-400-pro-midnight-black-official-image-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-400-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "hero", "2026-12-08", 600, 600),
    seedColor("seed-honor-400-pro-lunar-grey", "Lunar Grey", "https://www.mobiledokan.com/media/honor-400-pro-lunar-grey-official-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-400-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
    seedColor("seed-honor-400-pro-tidal-blue", "Tidal Blue", "https://www.mobiledokan.com/media/honor-400-pro-tidal-blue-official-image-color-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/honor-400-pro/gallery", "MobileDokan Product Media Archive", "Verified direct HTTPS studio cutout", "color-variant", "2026-12-08", 600, 600),
  ],
  "nothing-phone-3": [
    seedColor("seed-nothing-phone-3-hero", "Black", "https://images.priceoye.pk/nothing-phone-3-pakistan-priceoye-lr06s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-06"),
    seedColor("seed-nothing-phone-3-white", "White", "https://images.priceoye.pk/nothing-phone-3-pakistan-priceoye-6maxp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-16": [
    seedColor("seed-sparx-neo-16-cosmic-orange", "Cosmic Orange", "https://images.priceoye.pk/sparx-neo-16-pakistan-priceoye-nky4g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-16", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-sparx-neo-16-silver-cloud-white", "Silver Cloud White", "https://images.priceoye.pk/sparx-neo-16-pakistan-priceoye-vhzc9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-16", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-sparx-neo-16-deep-blue", "Deep Blue", "https://images.priceoye.pk/sparx-neo-16-pakistan-priceoye-egldb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-16", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-sparx-neo-16-burgundy", "Burgundy", "https://images.priceoye.pk/sparx-neo-16-pakistan-priceoye-t5lkk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-16", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-15-ultra": [
    seedColor("seed-sparx-neo-15-ultra-solar-champagne", "Solar Champagne", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/neo-15-ultra-updated-wallpaper_1.png?v=1766994976", "official-manufacturer", "https://sparx.pk/products/neo-15-ultra", "Sparx Official Pakistan Store", "Verified official store single-color product photo", "hero", "2026-12-11"),
  ],
  "sparx-neo-15-pro": [
    seedColor("seed-sparx-neo-15-pro-deep-slate", "Deep Slate", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/neo-15-pro.jpg?v=1765998823", "official-manufacturer", "https://sparx.pk/products/neo-15-pro", "Sparx Official Pakistan Store", "Verified official store single-color product photo", "hero", "2026-12-11"),
  ],
  "sparx-neo-15": [
    seedColor("seed-sparx-neo-15-aura-green", "Aura Green", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo15_13120a1b-9b12-4f88-940b-53a5cd6537ae.webp?v=1766410532", "official-manufacturer", "https://sparx.pk/products/neo-15", "Sparx Official Pakistan Store", "Verified official store single-color product photo", "hero", "2026-12-11"),
  ],
  "sparx-mate-10": [
    seedColor("seed-sparx-mate-10-velvet-night", "Velvet Night", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/WhatsAppImage2025-11-07at4.40.40PM.jpg?v=1762936699", "official-manufacturer", "https://sparx.pk/products/mate-10-8gb", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-mate-10-arctic-sky", "Arctic Sky", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/WhatsAppImage2025-11-07at4.40.40PM_1.jpg?v=1762936699", "official-manufacturer", "https://sparx.pk/products/mate-10-8gb", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-note-x": [
    seedColor("seed-sparx-note-x-elegant-blue", "Elegant Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Note_X_Elegent_Blue_Back_Front_Design.webp?v=1763618854", "official-manufacturer", "https://sparx.pk/products/note-x", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-note-x-crystal-black", "Crystal Black", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo_X_Crystal_Black.webp?v=1763618854", "official-manufacturer", "https://sparx.pk/products/note-x", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-9i": [
    seedColor("seed-sparx-neo-9i-dark-blue", "Dark Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo9i-DarkBlue.webp?v=1737027332", "official-manufacturer", "https://sparx.pk/products/neo-9i", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-neo-9i-light-blue", "Light Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo9i-LightBlue.webp?v=1737027332", "official-manufacturer", "https://sparx.pk/products/neo-9i", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-9": [
    seedColor("seed-sparx-neo-9-deep-chocolate", "Deep Chocolate", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo9-Deep-Chocolate.jpg?v=1735904552", "official-manufacturer", "https://sparx.pk/products/neo-9", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-neo-9-ocean-blue", "Ocean Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo9-Ocean-Blue.jpg?v=1735904552", "official-manufacturer", "https://sparx.pk/products/neo-9", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-7-plus": [
    seedColor("seed-sparx-neo-7-plus-pearl-white", "Pearl White", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo7Plus-Pearl-White.jpg?v=1722514443", "official-manufacturer", "https://sparx.pk/products/neo-7-plus", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-neo-7-plus-lavender-light", "Lavender Light", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo-7-Plus-Lavender.jpg?v=1722514219", "official-manufacturer", "https://sparx.pk/products/neo-7-plus", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-sparx-neo-7-plus-mint-green", "Mint Green", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/neo7plus.png?v=1722514219", "official-manufacturer", "https://sparx.pk/products/neo-7-plus", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-sparx-neo-7-plus-skyline-blue", "Skyline Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/Neo7plusBlus.jpg?v=1722514219", "official-manufacturer", "https://sparx.pk/products/neo-7-plus", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-7-pro": [
    seedColor("seed-sparx-neo-7-pro-seafoam-green", "Seafoam Green", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/neo7pro.png?v=1721642101", "official-manufacturer", "https://sparx.pk/products/neo-7-pro", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-neo-7-pro-charming-blue", "Charming Blue", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/neo7problue.jpg?v=1710410946", "official-manufacturer", "https://sparx.pk/products/neo-7-pro", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-x": [
    seedColor("seed-sparx-neo-x-elite-chocolate", "Elite Chocolate", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/NeoxBrownPTALOGO.jpg?v=1721642419", "official-manufacturer", "https://sparx.pk/products/neo-x", "Sparx Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-sparx-neo-x-blue-breeze", "Blue Breeze", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/NeoxBlue.jpg?v=1710401240", "official-manufacturer", "https://sparx.pk/products/neo-x", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-sparx-neo-x-glow-golden", "Glow Golden", "https://cdn.shopify.com/s/files/1/0799/9373/3435/files/NeoxGold.jpg?v=1710401240", "official-manufacturer", "https://sparx.pk/products/neo-x", "Sparx Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "sparx-neo-11": [
    seedColor("seed-sparx-neo-11-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/sparx-neo-11-pakistan-priceoye-goicj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-11", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "dcode-cygnal-evo": [
    seedColor("seed-dcode-cygnal-evo-slate-blue", "Slate Blue", "https://images.priceoye.pk/dcode-cygnal-evo-pakistan-priceoye-76x1d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-evo", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "dcode-cygnal-prime": [
    seedColor("seed-dcode-cygnal-prime-graphite-black", "Graphite Black", "https://images.priceoye.pk/dcode-cygnal-prime-pakistan-priceoye-o796f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-prime", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "dcode-cygnal-ultra": [
    seedColor("seed-dcode-cygnal-ultra-titanium-gray", "Titanium Gray", "https://images.priceoye.pk/dcode-cygnal-ultra-pakistan-priceoye-nahcu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "vgo-tel-onyx-3": [
    seedColor("seed-vgo-tel-onyx-3-desert-orange", "Desert Orange", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/onyx3-Desert-Orange_023284ff-00f5-4ea7-93e6-dbf0fd1c3365.png?v=1790603150", "official-manufacturer", "https://www.vgotel.com/products/onyx-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-onyx-3-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Onyx_3-Black.png?v=1790603817", "official-manufacturer", "https://www.vgotel.com/products/onyx-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-onyx-3-white", "White", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/onyx3-white.png?v=1790601966", "official-manufacturer", "https://www.vgotel.com/products/onyx-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-onyx-3-storm-blue", "Storm Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/onyx3-Storm-Blue_e7572565-ecb0-41fb-8694-e8252b7b1243.png?v=1790602918", "official-manufacturer", "https://www.vgotel.com/products/onyx-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-onyx-2": [
    seedColor("seed-vgo-tel-onyx-2-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Black.jpg?v=1785759670", "official-manufacturer", "https://www.vgotel.com/products/onyx-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-onyx-2-glacier-mint", "Glacier Mint", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/GlacierMint_8fbcd77f-d862-4e5a-b656-089c003b6ee0.jpg?v=1785759967", "official-manufacturer", "https://www.vgotel.com/products/onyx-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-onyx-2-sunset-orange", "Sunset Orange", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Sunset_Orange.jpg?v=1788440492", "official-manufacturer", "https://www.vgotel.com/products/onyx-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-onyx-2-arctic-mist", "Arctic Mist", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Arctic_Mist.jpg?v=1788440752", "official-manufacturer", "https://www.vgotel.com/products/onyx-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-smart-9-pro": [
    seedColor("seed-vgo-tel-smart-9-pro-blue", "Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/SMART-9-PRO_Blue.jpg_1.jpg?v=1777441266", "official-manufacturer", "https://www.vgotel.com/products/smart-9-pro", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-smart-9-pro-gold", "Gold", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/SMART-9-PRO_Gold.jpg_1.jpg?v=1777441278", "official-manufacturer", "https://www.vgotel.com/products/smart-9-pro", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-smart-8-go": [
    seedColor("seed-vgo-tel-smart-8-go-white", "White", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart8Go-white_1000x1000_c314ddae-b9f2-47b9-a7d5-7aed74a90a65.jpg?v=1774868415", "official-manufacturer", "https://www.vgotel.com/products/smart-8-go", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-smart-8-go-strom-blue", "Strom Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart8Go-midnight-blue_1000x1000_4b660f3b-f998-4206-b60d-2e3272095433.jpg?v=1774868415", "official-manufacturer", "https://www.vgotel.com/products/smart-8-go", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-flex-3": [
    seedColor("seed-vgo-tel-flex-3-royal-orange", "Royal Orange", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex3-Royal-Orange-1000x1000.jpg?v=1773647651", "official-manufacturer", "https://www.vgotel.com/products/flex-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-flex-3-steel-blue", "Steel Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex3-steel-Blue-1000x1000.jpg?v=1773647651", "official-manufacturer", "https://www.vgotel.com/products/flex-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-flex-3-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex3-Black-1000x1000.jpg?v=1773647651", "official-manufacturer", "https://www.vgotel.com/products/flex-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-flex-3-white", "White", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex3-White-1000x1000.jpg?v=1773407524", "official-manufacturer", "https://www.vgotel.com/products/flex-3", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-17": [
    seedColor("seed-vgo-tel-new-17-pearl-white", "Pearl White", "https://www.vgotel.com/cdn/shop/files/New_17_Pearl_White.jpg", "official-manufacturer", "https://www.vgotel.com/products/new-17", "VGO TEL Official Pakistan Store", "Verified official manufacturer / gallery color asset", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-17-iridescence-blue", "Iridescence Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-17-1000x1000-Iridescence-Blue.jpg?v=1760717093", "official-manufacturer", "https://www.vgotel.com/products/new-17", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-new-17-gloomy-night-black", "Gloomy Night Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-17-1000x1000-Gloomy-Night-Black.jpg?v=1760717092", "official-manufacturer", "https://www.vgotel.com/products/new-17", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-smart-13": [
    seedColor("seed-vgo-tel-smart-13-charcoal-black", "Charcoal Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart-13-1000x1000-Charcoal-Black.jpg?v=1758614779", "official-manufacturer", "https://www.vgotel.com/products/smart-13", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-smart-13-ash-gold", "Ash Gold", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart-13-1000x1000-Ash-Gold.jpg?v=1758614779", "official-manufacturer", "https://www.vgotel.com/products/smart-13", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-smart-12": [
    seedColor("seed-vgo-tel-smart-12-glacier-lake", "Glacier Lake", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart-12-1000x1000-Glacier-Lake.jpg?v=1757850086", "official-manufacturer", "https://www.vgotel.com/products/smart-12", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-smart-12-meteor-blue", "Meteor Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Smart-12-1000x1000-Meteor-Blue.jpg?v=1757850086", "official-manufacturer", "https://www.vgotel.com/products/smart-12", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-26-lite": [
    seedColor("seed-vgo-tel-new-26-lite-ice-cloud-blue", "Ice Cloud Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New26-Lite-1000x1000-Glacier_Blue_704d6637-1de4-4fce-a15d-946381b63c04.jpg?v=1755352873", "official-manufacturer", "https://www.vgotel.com/products/new-26-lite", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-26-lite-graphite-black", "Graphite Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New26-Lite-1000x1000-Sand_Gray_d91c1ac8-0e72-47f1-b096-780442d468ae.jpg?v=1755352873", "official-manufacturer", "https://www.vgotel.com/products/new-26-lite", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-new-26-lite-ice-crystal-white", "Ice Crystal White", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New26-Lite-1000x1000-White.jpg?v=1755354051", "official-manufacturer", "https://www.vgotel.com/products/new-26-lite", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-15-pro": [
    seedColor("seed-vgo-tel-new-15-pro-indigo", "Indigo", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New15-Pro-1000x1000-Indigo.jpg?v=1755198010", "official-manufacturer", "https://www.vgotel.com/products/new-15-pro", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-15-pro-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New15-Pro-1000x1000-Black.jpg?v=1755198011", "official-manufacturer", "https://www.vgotel.com/products/new-15-pro", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-new-15-pro-white", "White", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New15-Pro-1000x1000-White.jpg?v=1755198011", "official-manufacturer", "https://www.vgotel.com/products/new-15-pro", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-flex-2": [
    seedColor("seed-vgo-tel-flex-2-indigo", "indigo", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex2-1000x1000-Ingigo.jpg?v=1755198020", "official-manufacturer", "https://www.vgotel.com/products/flex-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-flex-2-light-blue", "Light Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex2-1000x1000-light_blue.jpg?v=1755198020", "official-manufacturer", "https://www.vgotel.com/products/flex-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-flex-2-titanium-gold", "Titanium Gold", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/Flex2-1000x1000-titanium_gold.jpg?v=1755198021", "official-manufacturer", "https://www.vgotel.com/products/flex-2", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-25": [
    seedColor("seed-vgo-tel-new-25-starry-blue", "Starry Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-25-1000x1000-Starry-Blue.jpg?v=1755198024", "official-manufacturer", "https://www.vgotel.com/products/new-25", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-25-pale-blue", "Pale Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-25-1000x1000-Pale-Blue.jpg?v=1755198024", "official-manufacturer", "https://www.vgotel.com/products/new-25", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-26": [
    seedColor("seed-vgo-tel-new-26-icy-black", "Icy Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-26-1000x1000-Black.jpg?v=1755198025", "official-manufacturer", "https://www.vgotel.com/products/new-26", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-26-icy-blue", "Icy Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-26-1000x1000-Light-Blue.jpg?v=1755198025", "official-manufacturer", "https://www.vgotel.com/products/new-26", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-10": [
    seedColor("seed-vgo-tel-new-10-royal-orange", "Royal Orange", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New10-1000x1000-Orange.jpg?v=1755198033", "official-manufacturer", "https://www.vgotel.com/products/new-10", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-10-morning-green", "Morning Green", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New10-1000x1000-Green.jpg?v=1755198033", "official-manufacturer", "https://www.vgotel.com/products/new-10", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-new-10-matte-black", "Matte Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New10-1000x1000-Gray.jpg?v=1755198033", "official-manufacturer", "https://www.vgotel.com/products/new-10", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-22": [
    seedColor("seed-vgo-tel-new-22-black", "Black", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-22-1000x1000-Black.jpg?v=1755198067", "official-manufacturer", "https://www.vgotel.com/products/new-22", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-22-mint-green", "Mint Green", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-22-1000x1000-Green.jpg?v=1755198067", "official-manufacturer", "https://www.vgotel.com/products/new-22", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "vgo-tel-new-16": [
    seedColor("seed-vgo-tel-new-16-light-blue", "Light Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-16-1000x1000-LightBlue.jpg?v=1755198076", "official-manufacturer", "https://www.vgotel.com/products/new-16", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "hero", "2026-12-11"),
    seedColor("seed-vgo-tel-new-16-dark-blue", "Dark Blue", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-16-1000x1000-DarkBlue.jpg?v=1755198076", "official-manufacturer", "https://www.vgotel.com/products/new-16", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
    seedColor("seed-vgo-tel-new-16-white", "White", "https://cdn.shopify.com/s/files/1/0663/5064/5483/files/New-16-1000x1000-White.jpg?v=1755198076", "official-manufacturer", "https://www.vgotel.com/products/new-16", "VGO TEL Official Pakistan Store", "Verified official store color variant photo", "color-variant", "2026-12-11"),
  ],
  "itel-city-300i-5g": [
    seedColor("seed-itel-city-300i-5g-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/city-300i-5g-pakistan-priceoye-4a6yj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/city-300i-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "itel-a300-plus": [
    seedColor("seed-itel-a300-plus-titanium-black", "Titanium Black", "https://images.priceoye.pk/itel-a300-plus-pakistan-priceoye-bg1s9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-a300-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "itel-power-80": [
    seedColor("seed-itel-power-80-metallic-black", "Metallic Black", "https://images.priceoye.pk/itel-power-80-pakistan-priceoye-udajr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-power-80", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "itel-a100c-special-edition": [
    seedColor("seed-itel-a100c-special-edition-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/itel-a100c-special-edition-pakistan-priceoye-98ev9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-a100c-special-edition", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "itel-city-200": [
    seedColor("seed-itel-city-200-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/itel-city-200-pakistan-priceoye-jlhbj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-city-200", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "itel-a100c": [
    seedColor("seed-itel-a100c-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/itel-a100c-pakistan-priceoye-u1c58-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-a100c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-itel-a100c-aqua-blue", "Aqua Blue", "https://images.priceoye.pk/itel-a100c-pakistan-priceoye-693ju-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-a100c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-hot-70-pro-5g": [
    seedColor("seed-infinix-hot-70-pro-5g-night-pulse", "Night Pulse", "https://images.priceoye.pk/infinix-hot-70-pro-5g-pakistan-priceoye-s2yw4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-70-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-hot-70-pro-5g-cyber-green", "Cyber Green", "https://images.priceoye.pk/infinix-hot-70-pro-5g-pakistan-priceoye-blt9u-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-70-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-hot-70": [
    seedColor("seed-infinix-hot-70-silver-dancer", "Silver Dancer", "https://images.priceoye.pk/infinix-hot-70-pakistan-priceoye-m08fk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-hot-70-sky-blue", "Sky Blue", "https://images.priceoye.pk/infinix-hot-70-pakistan-priceoye-t8ra3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-smart-20": [
    seedColor("seed-infinix-smart-20-shadow-black", "Shadow Black", "https://images.priceoye.pk/infinix-smart-20-pakistan-priceoye-4eb98-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-smart-20-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/infinix-smart-20-pakistan-priceoye-kvanw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-gt-50-pro": [
    seedColor("seed-infinix-gt-50-pro-red-blaze", "Red Blaze", "https://images.priceoye.pk/infinix-gt-50-pro-pakistan-priceoye-s1qax-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-gt-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-gt-50-pro-cyber-silver", "Cyber Silver", "https://images.priceoye.pk/infinix-gt-50-pro-pakistan-priceoye-ek9k0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-gt-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-infinix-gt-50-pro-mecha-black", "Mecha Black", "https://images.priceoye.pk/infinix-gt-50-pro-pakistan-priceoye-t6i5d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-gt-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-note-60-edge-5g": [
    seedColor("seed-infinix-note-60-edge-5g-lunar-titanium", "Lunar Titanium", "https://images.priceoye.pk/infinix-note-edge-pakistan-priceoye-4p1qe-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60-edge-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-note-60-edge-5g-shadow-black", "Shadow Black", "https://images.priceoye.pk/infinix-note-edge-pakistan-priceoye-zhzsx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60-edge-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-infinix-note-60-edge-5g-emerald-green", "Emerald Green", "https://images.priceoye.pk/infinix-note-edge-pakistan-priceoye-8e8rr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60-edge-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-note-60-pro": [
    seedColor("seed-infinix-note-60-pro-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-note-60-pro-256gb-8gb-pakistan-priceoye-kiez3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60-pro", "PriceOye Pakistan Authorized Retail", "Verified official manufacturer / gallery color asset", "hero", "2026-12-11"),
    seedColor("seed-infinix-note-60-pro-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/infinix-note-60-pro-256gb-8gb-pakistan-priceoye-gcuip-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60-pro-256gb-8gb", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-note-60": [
    seedColor("seed-infinix-note-60-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-note-60-pakistan-priceoye-cq8ze-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-note-60-shadow-black", "Shadow Black", "https://images.priceoye.pk/infinix-note-60-pakistan-priceoye-ql4df-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-60", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-hot-60-pro": [
    seedColor("seed-infinix-hot-60-pro-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-hot-60-pro-pakistan-priceoye-38od9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-hot-60-pro-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-60-pro-pakistan-priceoye-cwsfl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-60-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-hot-60i": [
    seedColor("seed-infinix-hot-60i-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-hot-60i-pakistan-priceoye-vusni-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-60i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-hot-60i-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-60i-pakistan-priceoye-10258-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-60i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-smart-10-plus": [
    seedColor("seed-infinix-smart-10-plus-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-smart-10-plus-pakistan-priceoye-ppzk9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-smart-10-plus-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-smart-10-plus-pakistan-priceoye-ywtal-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-infinix-smart-10-plus-ruby-red", "Ruby Red", "https://images.priceoye.pk/infinix-smart-10-plus-pakistan-priceoye-6xd5r-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-smart-10": [
    seedColor("seed-infinix-smart-10-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/infinix-smart-10-pakistan-priceoye-gfp7l-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-smart-10-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-smart-10-pakistan-priceoye-gvqkz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-infinix-smart-10-iris-blue", "Iris Blue", "https://images.priceoye.pk/infinix-smart-10-pakistan-priceoye-0gz4s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "infinix-smart-10-hd": [
    seedColor("seed-infinix-smart-10-hd-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-smart-10-hd-pakistan-priceoye-0y97x-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10-hd", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-infinix-smart-10-hd-crystal-green", "Crystal Green", "https://images.priceoye.pk/infinix-smart-10-hd-pakistan-priceoye-p3yaj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10-hd", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-infinix-smart-10-hd-galaxy-white", "Galaxy White", "https://images.priceoye.pk/infinix-smart-10-hd-pakistan-priceoye-jyql6-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-10-hd", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-pova-curve-2-5g": [
    seedColor("seed-tecno-pova-curve-2-5g-melting-silver", "Melting Silver", "https://images.priceoye.pk/tecno-pova-curve-2-5g-pakistan-priceoye-mra3t-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-pova-curve-2-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-pova-curve-2-5g-mystic-purple", "Mystic Purple", "https://images.priceoye.pk/tecno-pova-curve-2-5g-pakistan-priceoye-4tvdp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-pova-curve-2-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-50c": [
    seedColor("seed-tecno-spark-50c-burgundy-red", "Burgundy Red", "https://images.priceoye.pk/tecno-spark-50c-pakistan-priceoye-k74lt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-50c-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-50c-pakistan-priceoye-vkhv5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-50-pro": [
    seedColor("seed-tecno-spark-50-pro-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/tecno-spark-50-pro-pakistan-priceoye-q4jkd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-50-pro-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-50-pro-pakistan-priceoye-0h4ue-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-50": [
    seedColor("seed-tecno-spark-50-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-50-pakistan-priceoye-t2xtg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-50-silver-frost", "Silver Frost", "https://images.priceoye.pk/tecno-spark-50-pakistan-priceoye-z71n1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-tecno-spark-50-sky-blue", "Sky Blue", "https://images.priceoye.pk/tecno-spark-50-pakistan-priceoye-xa4ho-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-camon-50-ultra-5g": [
    seedColor("seed-tecno-camon-50-ultra-5g-moon-shadow-black", "Moon Shadow Black", "https://images.priceoye.pk/tecno-camon-50-ultra-pakistan-priceoye-bir31-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-50-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "tecno-camon-50-pro": [
    seedColor("seed-tecno-camon-50-pro-malachite-green", "Malachite Green", "https://images.priceoye.pk/tecno-camon-50-pro-pakistan-priceoye-bzv4x-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-camon-50-pro-moonshadow-black", "Moonshadow Black", "https://images.priceoye.pk/tecno-camon-50-pro-pakistan-priceoye-rr6ix-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-50-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-camon-50": [
    seedColor("seed-tecno-camon-50-silver-frost", "Silver Frost", "https://images.priceoye.pk/tecno-camon-50-pakistan-priceoye-o1jwt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-50", "PriceOye Pakistan Authorized Retail", "Verified official manufacturer / gallery color asset", "hero", "2026-12-11"),
    seedColor("seed-tecno-camon-50-moonshadow-black", "Moonshadow Black", "https://images.priceoye.pk/tecno-camon-50-pakistan-priceoye-x587u-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-go-3": [
    seedColor("seed-tecno-spark-go-3-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-go-3-pakistan-priceoye-6ysjl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-go-3-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/tecno-spark-go-3-pakistan-priceoye-19a9m-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-3", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-40-pro-plus": [
    seedColor("seed-tecno-spark-40-pro-plus-nebula-black", "Nebula Black", "https://images.priceoye.pk/tecno-spark-40-pro-plus-pakistan-priceoye-dbjm9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-40-pro-plus-aurora-white", "Aurora White", "https://images.priceoye.pk/tecno-spark-40-pro-plus-pakistan-priceoye-pb3tm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-tecno-spark-40-pro-plus-tundra-green", "Tundra Green", "https://images.priceoye.pk/tecno-spark-40-pro-plus-pakistan-priceoye-ahqfm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-40-pro": [
    seedColor("seed-tecno-spark-40-pro-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-40-pro-pakistan-priceoye-wm35a-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-40-pro-moon-titanium", "Moon Titanium", "https://images.priceoye.pk/tecno-spark-40-pro-pakistan-priceoye-r3nii-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-tecno-spark-40-pro-lake-blue", "Lake Blue", "https://images.priceoye.pk/tecno-spark-40-pro-pakistan-priceoye-8mkvf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-40": [
    seedColor("seed-tecno-spark-40-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/tecno-spark-40-pakistan-priceoye-repwd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-40-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-40-pakistan-priceoye-zo089-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-tecno-spark-40-mirage-blue", "Mirage Blue", "https://images.priceoye.pk/tecno-spark-40-pakistan-priceoye-2supi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "tecno-spark-go-2": [
    seedColor("seed-tecno-spark-go-2-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-go-2-pakistan-priceoye-79r61-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-tecno-spark-go-2-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/tecno-spark-go-2-pakistan-priceoye-cn8mj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-tecno-spark-go-2-veil-white", "Veil White", "https://images.priceoye.pk/tecno-spark-go-2-pakistan-priceoye-sw29b-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-go-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v80": [
    seedColor("seed-vivo-v80-emerald-green", "Emerald Green", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1793675608823/c1eed1cc820623ba98fe1c7480ec478d.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/v80", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "hero", "2026-12-11"),
  ],
  "vivo-v80-lite-5g": [
    seedColor("seed-vivo-v80-lite-5g-silk-white", "Silk White", "https://images.priceoye.pk/vivo-v80-lite-5g-pakistan-priceoye-sqp7c-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v80-lite-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-v80-lite-5g-sapphire-blue", "Sapphire Blue", "https://images.priceoye.pk/vivo-v80-lite-5g-pakistan-priceoye-cof0i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v80-lite-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y05e": [
    seedColor("seed-vivo-y05e-grand-black", "Grand Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1785411279188/66588509bedb526b3fdcb81c1a125a2d.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y05e", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "hero", "2026-12-11"),
  ],
  "vivo-x300-fe": [
    seedColor("seed-vivo-x300-fe-urban-olive", "Urban Olive", "https://images.priceoye.pk/vivo-x300-fe-pakistan-priceoye-m3iev-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x300-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-x300-fe-midnight-black", "Midnight Black", "https://images.priceoye.pk/vivo-x300-fe-pakistan-priceoye-o8xgc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x300-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-vivo-x300-fe-silk-white", "Silk White", "https://images.priceoye.pk/vivo-x300-fe-pakistan-priceoye-13xsu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x300-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y500": [
    seedColor("seed-vivo-y500-midnight-blue", "Midnight Blue", "https://images.priceoye.pk/vivo-y500-pakistan-priceoye-1gj5f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y500", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-y500-glacier-white", "Glacier White", "https://images.priceoye.pk/vivo-y500-pakistan-priceoye-ot3o7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y500", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v70-fe": [
    seedColor("seed-vivo-v70-fe-monsoon-blue", "Monsoon Blue", "https://images.priceoye.pk/vivo-v70-fe-pakistan-priceoye-8oef2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v70-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-v70-fe-northern-lights-purple", "Northern Lights Purple", "https://images.priceoye.pk/vivo-v70-fe-pakistan-priceoye-1n1z9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v70-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y31d": [
    seedColor("seed-vivo-y31d-feather-gold", "Feather Gold", "https://images.priceoye.pk/vivo-y31d-pakistan-priceoye-1pvz0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y31d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-y31d-starlight-grey", "Starlight Grey", "https://images.priceoye.pk/vivo-y31d-pakistan-priceoye-0502f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y31d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y11d": [
    seedColor("seed-vivo-y11d-midnight-black", "Midnight Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1773301239026/2ee43f0583a86b4bde50f971e4709a4d.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y11d", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "hero", "2026-12-11"),
  ],
  "vivo-y05": [
    seedColor("seed-vivo-y05-grand-black", "Grand Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1770641047348/7b187e3c0b41b0aebbdafaaa9470bbde.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/y05", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "hero", "2026-12-11"),
  ],
  "vivo-x300-pro": [
    seedColor("seed-vivo-x300-pro-dune-brown", "Dune Brown", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1763116709345/a6b86866111e7fe3fc265990b5ccc085.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x300-pro", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-x300-pro-obsidian-black", "Obsidian Black", "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1763116720275/b38c4bcdba7d35f8edf0f1c05be0ddee.png", "official-manufacturer", "https://www.vivo.com/pk/products/param/x300-pro", "Vivo Official Product CDN", "Verified official Vivo spec page color cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v60-lite-5g": [
    seedColor("seed-vivo-v60-lite-5g-titanium-blue", "Titanium Blue", "https://images.priceoye.pk/vivo-v60-lite-5g-pakistan-priceoye-nj8ry-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v60-lite-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-v60-lite-5g-phantom-black", "Phantom Black", "https://images.priceoye.pk/vivo-v60-lite-5g-pakistan-priceoye-0tp7g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v60-lite-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v60-lite": [
    seedColor("seed-vivo-v60-lite-titanium-blue", "Titanium Blue", "https://images.priceoye.pk/vivo-v60-lite-pakistan-priceoye-30y48-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v60-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-v60-lite-phantom-black", "Phantom Black", "https://images.priceoye.pk/vivo-v60-lite-pakistan-priceoye-fyqf9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v60-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-v60": [
    seedColor("seed-vivo-v60-desert-gold", "Desert Gold", "https://images.priceoye.pk/vivo-v60-pakistan-priceoye-w30gg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v60", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-v60-mist-grey", "Mist Grey", "https://images.priceoye.pk/vivo-v60-pakistan-priceoye-rtz40-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v60", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y400": [
    seedColor("seed-vivo-y400-pearl-white", "Pearl White", "https://images.priceoye.pk/vivo-y400-pakistan-priceoye-4a6s3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y400", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-y400-dynamic-green", "Dynamic Green", "https://images.priceoye.pk/vivo-y400-pakistan-priceoye-thfi2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y400", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-x-fold-5": [
    seedColor("seed-vivo-x-fold-5-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/vivo-x-fold-5-pakistan-priceoye-aw6qk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x-fold-5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-x-fold-5-feather-white", "Feather White", "https://images.priceoye.pk/vivo-x-fold-5-pakistan-priceoye-rhmm0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x-fold-5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-x200-fe": [
    seedColor("seed-vivo-x200-fe-blue-breeze", "Blue Breeze", "https://images.priceoye.pk/vivo-x200-fe-pakistan-priceoye-lvp70-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x200-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-x200-fe-luxe-black", "Luxe Black", "https://images.priceoye.pk/vivo-x200-fe-pakistan-priceoye-avpz4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-x200-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "vivo-y04": [
    seedColor("seed-vivo-y04-jade-green", "Jade Green", "https://images.priceoye.pk/vivo-y04-pakistan-priceoye-7d31n-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y04", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-vivo-y04-titanium-gold", "Titanium Gold", "https://images.priceoye.pk/vivo-y04-pakistan-priceoye-ke6en-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y04", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-a7-pro-5g": [
    seedColor("seed-oppo-a7-pro-5g-shine-titanium", "Shine Titanium", "https://images.priceoye.pk/oppo-a7-pro-5g-pakistan-priceoye-o9v3o-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a7-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "oppo-reno-16-5g": [
    seedColor("seed-oppo-reno-16-5g-twilight-violet", "Twilight Violet", "https://images.priceoye.pk/oppo-reno-16-5g-pakistan-priceoye-l9zt3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-16-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-oppo-reno-16-5g-pop-white", "Pop White", "https://images.priceoye.pk/oppo-reno-16-5g-pakistan-priceoye-b4xk3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-16-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-reno-16f-5g": [
    seedColor("seed-oppo-reno-16f-5g-twilight-violet", "Twilight Violet", "https://images.priceoye.pk/oppo-reno-16f-5g-pakistan-priceoye-6zq8p-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-16f-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-oppo-reno-16f-5g-pop-white", "Pop White", "https://images.priceoye.pk/oppo-reno-16f-5g-pakistan-priceoye-mdiqc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-16f-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-a6c": [
    seedColor("seed-oppo-a6c-stone-brown", "Stone Brown", "https://images.priceoye.pk/oppo-a6c-pakistan-priceoye-ork8i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "oppo-a6s-pro": [
    seedColor("seed-oppo-a6s-pro-lumina-frost", "Lumina Frost", "https://images.priceoye.pk/oppo-a6s-pro-pakistan-priceoye-cth5k-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6s-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "oppo-a6k": [
    seedColor("seed-oppo-a6k-crystal-violet", "Crystal Violet", "https://images.priceoye.pk/oppo-a6k-pakistan-priceoye-cxs0z-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6k", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "oppo-a6s": [
    seedColor("seed-oppo-a6s-cappuccino-brown", "Cappuccino Brown", "https://images.priceoye.pk/oppo-a6s-pakistan-priceoye-air0q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-oppo-a6s-ice-white", "Ice White", "https://images.priceoye.pk/oppo-a6s-pakistan-priceoye-in5ok-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-reno-15-pro": [
    seedColor("seed-oppo-reno-15-pro-dusk-brown", "Dusk Brown", "https://images.priceoye.pk/oppo-reno-15-pro-pakistan-priceoye-t6gjg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-15-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-oppo-reno-15-pro-aurora-blue", "Aurora Blue", "https://images.priceoye.pk/oppo-reno-15-pro-pakistan-priceoye-910z4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-15-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-reno-15": [
    seedColor("seed-oppo-reno-15-twilight-blue", "Twilight Blue", "https://images.priceoye.pk/oppo-reno15-pakistan-priceoye-10d21-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-oppo-reno-15-aurora-white", "Aurora White", "https://images.priceoye.pk/oppo-reno15-pakistan-priceoye-p8n8i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-reno-15f": [
    seedColor("seed-oppo-reno-15f-aurora-blue", "Aurora Blue", "https://images.priceoye.pk/oppo-reno-15f-pakistan-priceoye-4uiqa-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-15f", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "oppo-a6": [
    seedColor("seed-oppo-a6-sapphire-blue", "Sapphire Blue", "https://images.priceoye.pk/oppo-a6-pakistan-priceoye-elznh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-oppo-a6-aurora-gold", "Aurora Gold", "https://images.priceoye.pk/oppo-a6-pakistan-priceoye-spdvo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "oppo-a5": [
    seedColor("seed-oppo-a5-aurora-green", "Aurora Green", "https://images.priceoye.pk/oppo-a5-pakistan-priceoye-mbo95-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "realme-note-80": [
    seedColor("seed-realme-note-80-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/realme-note-80-pakistan-priceoye-m9xxf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-note-80", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-realme-note-80-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/realme-note-80-pakistan-priceoye-odf4k-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-note-80", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "realme-c100": [
    seedColor("seed-realme-c100-glory-white", "Glory White", "https://images.priceoye.pk/realme-c100-pakistan-priceoye-x5phx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c100", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "realme-c100x": [
    seedColor("seed-realme-c100x-golden-coast", "Golden Coast", "https://images.priceoye.pk/realme-c100x-pakistan-priceoye-8dmwg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c100x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "realme-c100i": [
    seedColor("seed-realme-c100i-dawn-purple", "Dawn Purple", "https://images.priceoye.pk/realme-c100i-pakistan-priceoye-2reil-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c100i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "realme-16-5g": [
    seedColor("seed-realme-16-5g-air-white", "Air White", "https://images.priceoye.pk/realme-16-5g-pakistan-priceoye-xp75s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-16-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-realme-16-5g-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/realme-16-5g-pakistan-priceoye-n3czj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-16-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "realme-c85-pro": [
    seedColor("seed-realme-c85-pro-parrot-purple", "Parrot Purple", "https://images.priceoye.pk/realme-c85-pro-pakistan-priceoye-cxlwg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c85-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "realme-15-pro": [
    seedColor("seed-realme-15-pro-velvet-green", "Velvet Green", "https://www.mobiledokan.com/media/realme-15-pro-velvet-green-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-15-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "hero", "2026-12-11"),
    seedColor("seed-realme-15-pro-flowing-silver", "Flowing Silver", "https://www.mobiledokan.com/media/realme-15-pro-flowing-silver-official.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/realme-15-pro/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "realme-note-70": [
    seedColor("seed-realme-note-70-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/realme-note-70-pakistan-priceoye-5gxf4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-note-70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-realme-note-70-beach-gold", "Beach Gold", "https://images.priceoye.pk/realme-note-70-pakistan-priceoye-shj61-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-note-70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "realme-c71": [
    seedColor("seed-realme-c71-white-swan", "White Swan", "https://images.priceoye.pk/realme-c71-pakistan-priceoye-tx37l-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c71", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-realme-c71-forest-owl", "Forest Owl", "https://images.priceoye.pk/realme-c71-pakistan-priceoye-jh7i0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c71", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "realme-note-60x": [
    seedColor("seed-realme-note-60x-wilderness-green", "Wilderness Green", "https://images.priceoye.pk/realme-note-60x-pakistan-priceoye-1qlcp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-note-60x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-realme-note-60x-marble-black", "Marble Black", "https://images.priceoye.pk/realme-note-60x-pakistan-priceoye-7hib8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-note-60x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-17-ultra": [
    seedColor("seed-xiaomi-17-ultra-black", "Black", "https://images.priceoye.pk/xiaomi-17-ultra-pakistan-priceoye-r8f4d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-xiaomi-17-ultra-white", "White", "https://images.priceoye.pk/xiaomi-17-ultra-pakistan-priceoye-drqbl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-17-ultra-starlit-green", "Starlit Green", "https://images.priceoye.pk/xiaomi-17-ultra-pakistan-priceoye-iu6s6-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-17": [
    seedColor("seed-xiaomi-17-black", "Black", "https://images.priceoye.pk/xiaomi-17-pakistan-priceoye-a8ry3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-xiaomi-17-ice-blue", "Ice Blue", "https://images.priceoye.pk/xiaomi-17-pakistan-priceoye-gx45u-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-17t-pro": [
    seedColor("seed-xiaomi-17t-pro-black", "Black", "https://images.priceoye.pk/xiaomi-17t-pro-pakistan-priceoye-840w8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-xiaomi-17t-pro-blue", "Blue", "https://images.priceoye.pk/xiaomi-17t-pro-pakistan-priceoye-f12fb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-17t-pro-violet", "Violet", "https://images.priceoye.pk/xiaomi-17t-pro-pakistan-priceoye-lhuhf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-17t": [
    seedColor("seed-xiaomi-17t-black", "Black", "https://images.priceoye.pk/xiaomi-17t-pakistan-priceoye-v3xqf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-xiaomi-17t-white", "White", "https://images.priceoye.pk/xiaomi-17t-pakistan-priceoye-z0rad-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-xiaomi-17t-violet", "Violet", "https://images.priceoye.pk/xiaomi-17t-pakistan-priceoye-qztdz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-17t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-mix-flip": [
    seedColor("seed-xiaomi-mix-flip-black", "Black", "https://images.priceoye.pk/xiaomi-mix-flip-pakistan-priceoye-mo0ze-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-mix-flip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-xiaomi-mix-flip-purple", "Purple", "https://images.priceoye.pk/xiaomi-mix-flip-pakistan-priceoye-i3szu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-mix-flip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-17-5g": [
    seedColor("seed-redmi-17-5g-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-17-5g-pakistan-priceoye-zyguf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-17-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-17-5g-blue", "Blue", "https://images.priceoye.pk/xiaomi-redmi-17-5g-pakistan-priceoye-j0fko-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-17-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-17": [
    seedColor("seed-redmi-17-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-17-pakistan-priceoye-uke0o-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-17-oak-green", "Oak Green", "https://images.priceoye.pk/xiaomi-redmi-17-pakistan-priceoye-p3ygh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-17-blue", "Blue", "https://images.priceoye.pk/xiaomi-redmi-17-pakistan-priceoye-uw3by-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-17-lotus-purple", "Lotus Purple", "https://images.priceoye.pk/xiaomi-redmi-17-pakistan-priceoye-lhtx3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-a7": [
    seedColor("seed-redmi-a7-lotus-purple", "Lotus Purple", "https://images.priceoye.pk/xiaomi-redmi-a7-pakistan-priceoye-yap7e-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-a7-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-a7-pakistan-priceoye-ivsck-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-a7-blue", "Blue", "https://images.priceoye.pk/xiaomi-redmi-a7-pakistan-priceoye-8jo0g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-note-15-pro-plus-5g": [
    seedColor("seed-redmi-note-15-pro-plus-5g-mocha-brown", "Mocha Brown", "https://images.priceoye.pk/xiaomi-redmi-note-15-pro-plus-pakistan-priceoye-xjdnv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-note-15-pro-plus-5g-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-note-15-pro-plus-pakistan-priceoye-guqcu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-15-pro-plus-5g-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/xiaomi-redmi-note-15-pro-plus-pakistan-priceoye-7c1bu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-a7-pro": [
    seedColor("seed-redmi-a7-pro-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-a7-pro-pakistan-priceoye-1105x-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-a7-pro-mist-blue", "Mist Blue", "https://images.priceoye.pk/xiaomi-redmi-a7-pro-pakistan-priceoye-vgdw2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-a7-pro-palm-green", "Palm Green", "https://images.priceoye.pk/xiaomi-redmi-a7-pro-pakistan-priceoye-0dysa-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-a7-pro-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/xiaomi-redmi-a7-pro-pakistan-priceoye-xt3gl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a7-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-note-15-pro": [
    seedColor("seed-redmi-note-15-pro-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-note-15-pro-pakistan-priceoye-0xfug-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-note-15-pro-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/xiaomi-redmi-note-15-pro-pakistan-priceoye-gs0if-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-15-pro-titanium", "Titanium", "https://images.priceoye.pk/xiaomi-redmi-note-15-pro-pakistan-priceoye-lkphe-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-note-15": [
    seedColor("seed-redmi-note-15-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-note-15-pakistan-priceoye-su1bi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-note-15-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/xiaomi-redmi-note-15-pakistan-priceoye-98pua-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-note-15-forest-green", "Forest Green", "https://images.priceoye.pk/xiaomi-redmi-note-15-pakistan-priceoye-tafon-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-15": [
    seedColor("seed-redmi-15-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-15-pakistan-priceoye-heddi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-15-titan-gray", "Titan Gray", "https://images.priceoye.pk/xiaomi-redmi-15-pakistan-priceoye-goce7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-15-sandy-purple", "Sandy Purple", "https://images.priceoye.pk/xiaomi-redmi-15-pakistan-priceoye-j795p-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-15c": [
    seedColor("seed-redmi-15c-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-15c-pakistan-priceoye-rygof-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-15c-moonlight-blue", "Moonlight Blue", "https://images.priceoye.pk/xiaomi-redmi-15c-pakistan-priceoye-92xh3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-15c-mint-green", "Mint Green", "https://images.priceoye.pk/xiaomi-redmi-15c-pakistan-priceoye-n44ud-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-15c-twilight-orange", "Twilight Orange", "https://images.priceoye.pk/xiaomi-redmi-15c-pakistan-priceoye-xlsa4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-15c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "redmi-a5": [
    seedColor("seed-redmi-a5-sandy-gold", "Sandy Gold", "https://images.priceoye.pk/xiaomi-redmi-a5-pakistan-priceoye-ecocb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-redmi-a5-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-a5-pakistan-priceoye-fc2ju-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-a5-lake-green", "Lake Green", "https://images.priceoye.pk/xiaomi-redmi-a5-pakistan-priceoye-bl4oo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-redmi-a5-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/xiaomi-redmi-a5-pakistan-priceoye-o80pb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a5", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "poco-x8-pro-5g": [
    seedColor("seed-poco-x8-pro-5g-black", "Black", "https://images.priceoye.pk/xiaomi-poco-x8-pro-pakistan-priceoye-jna3m-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x8-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-poco-x8-pro-5g-white", "White", "https://images.priceoye.pk/xiaomi-poco-x8-pro-pakistan-priceoye-vy9bk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x8-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-x8-pro-5g-mint", "Mint", "https://images.priceoye.pk/xiaomi-poco-x8-pro-pakistan-priceoye-ni577-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x8-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "poco-m8-pro-5g": [
    seedColor("seed-poco-m8-pro-5g-black", "Black", "https://images.priceoye.pk/xiaomi-poco-m8-pro-5g-pakistan-priceoye-hhpv6-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-poco-m8-pro-5g-silver", "Silver", "https://images.priceoye.pk/xiaomi-poco-m8-pro-5g-pakistan-priceoye-hx1pc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m8-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "poco-c85": [
    seedColor("seed-poco-c85-black", "Black", "https://images.priceoye.pk/xiaomi-poco-c85-pakistan-priceoye-6ctcp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c85", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-poco-c85-purple", "Purple", "https://images.priceoye.pk/xiaomi-poco-c85-pakistan-priceoye-dpwfd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c85", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-poco-c85-green", "Green", "https://images.priceoye.pk/xiaomi-poco-c85-pakistan-priceoye-nc0p7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c85", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-s26-ultra": [
    seedColor("seed-samsung-galaxy-s26-ultra-cobalt-violet", "Cobalt Violet", "https://images.priceoye.pk/samsung-galaxy-s26-ultra-pakistan-priceoye-v73b1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-ultra-titanium-black", "Titanium Black", "https://images.priceoye.pk/samsung-galaxy-s26-ultra-pakistan-priceoye-is7vv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-ultra-sky-blue", "Sky Blue", "https://images.priceoye.pk/samsung-galaxy-s26-ultra-pakistan-priceoye-x43oo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-ultra", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-s26-plus": [
    seedColor("seed-samsung-galaxy-s26-plus-black", "Black", "https://images.priceoye.pk/samsung-galaxy-s26-plus-pakistan-priceoye-e0xul-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-plus-sky-blue", "Sky Blue", "https://images.priceoye.pk/samsung-galaxy-s26-plus-pakistan-priceoye-5st22-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-plus-silver-shadow", "Silver Shadow", "https://www.mobiledokan.com/media/samsung-galaxy-s26-plus-silver-shadow-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-s26-plus/gallery", "MobileDokan Official Color Gallery", "Verified direct HTTPS product cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-s26": [
    seedColor("seed-samsung-galaxy-s26-sky-blue", "Sky Blue", "https://images.priceoye.pk/samsung-galaxy-s26-pakistan-priceoye-ttlh7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-black", "Black", "https://images.priceoye.pk/samsung-galaxy-s26-pakistan-priceoye-fq28z-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-cobalt-violet", "Cobalt Violet", "https://images.priceoye.pk/samsung-galaxy-s26-pakistan-priceoye-8har9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-s26-fe": [
    seedColor("seed-samsung-galaxy-s26-fe-blueberry", "Blueberry", "https://images.priceoye.pk/samsung-galaxy-s26-fe-pakistan-priceoye-hmiz6-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-fe-graphite", "Graphite", "https://images.priceoye.pk/samsung-galaxy-s26-fe-pakistan-priceoye-36g0f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s26-fe-mint", "Mint", "https://images.priceoye.pk/samsung-galaxy-s26-fe-pakistan-priceoye-d347t-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s26-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-s25-fe": [
    seedColor("seed-samsung-galaxy-s25-fe-ice-blue", "Ice Blue", "https://images.priceoye.pk/samsung-galaxy-s25-fe-pakistan-priceoye-iun52-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-fe-jetblack", "Jetblack", "https://images.priceoye.pk/samsung-galaxy-s25-fe-pakistan-priceoye-pq7fb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-s25-fe-navy", "Navy", "https://images.priceoye.pk/samsung-galaxy-s25-fe-pakistan-priceoye-alfa1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-s25-fe", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a57-5g": [
    seedColor("seed-samsung-galaxy-a57-5g-awesome-navy", "Awesome Navy", "https://images.priceoye.pk/samsung-galaxy-a57-5g-pakistan-priceoye-d4m70-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a57-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a57-5g-awesome-iceblue", "Awesome Iceblue", "https://images.priceoye.pk/samsung-galaxy-a57-5g-pakistan-priceoye-bxvdj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a57-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a57-5g-awesome-lilac", "Awesome Lilac", "https://images.priceoye.pk/samsung-galaxy-a57-5g-pakistan-priceoye-t56km-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a57-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a37-5g": [
    seedColor("seed-samsung-galaxy-a37-5g-awesome-lavender", "Awesome Lavender", "https://www.mobiledokan.com/media/samsung-galaxy-a37-light-violet-official-image.webp", "authorized-distributor", "https://www.mobiledokan.com/mobile/samsung-galaxy-a37/gallery", "MobileDokan Official Color Gallery", "Verified official manufacturer / gallery color asset", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a37-5g-awesome-black", "Awesome Black", "https://images.priceoye.pk/samsung-galaxy-a37-5g-pakistan-priceoye-7h6x3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a37-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a27-5g": [
    seedColor("seed-samsung-galaxy-a27-5g-light-pink", "Light Pink", "https://images.priceoye.pk/samsung-galaxy-a27-fiveg-pakistan-priceoye-cuicy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a27-fiveg", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a27-5g-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a27-fiveg-pakistan-priceoye-8okvn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a27-fiveg", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a17-5g": [
    seedColor("seed-samsung-galaxy-a17-5g-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a17-5g-pakistan-priceoye-sr6wj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a17-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a17-5g-light-blue", "Light Blue", "https://images.priceoye.pk/samsung-galaxy-a17-5g-pakistan-priceoye-drmma-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a17-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a17": [
    seedColor("seed-samsung-galaxy-a17-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a17-pakistan-priceoye-s9wf0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a17-gray", "Gray", "https://images.priceoye.pk/samsung-galaxy-a17-pakistan-priceoye-76shk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a17", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "samsung-galaxy-a08": [
    seedColor("seed-samsung-galaxy-a08-dark-blue", "Dark Blue", "https://images.priceoye.pk/samsung-galaxy-a08-pakistan-priceoye-wb3os-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a08", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "samsung-galaxy-a07": [
    seedColor("seed-samsung-galaxy-a07-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a07-pakistan-priceoye-capqs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a07", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a07-light-violet", "Light Violet", "https://images.priceoye.pk/samsung-galaxy-a07-pakistan-priceoye-zrvwn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a07", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-samsung-galaxy-a07-green", "Green", "https://images.priceoye.pk/samsung-galaxy-a07-pakistan-priceoye-b4qxt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a07", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-x9e-pro-5g": [
    seedColor("seed-honor-x9e-pro-5g-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x9e-pro-pakistan-priceoye-2c8uv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9e-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "honor-x9e-s-5g": [
    seedColor("seed-honor-x9e-s-5g-dawn-orange", "Dawn Orange", "https://images.priceoye.pk/honor-x9e-s-pakistan-priceoye-hovjd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9e-s-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-honor-x9e-s-5g-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x9e-s-pakistan-priceoye-0kis5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9e-s-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-play-20c": [
    seedColor("seed-honor-play-20c-forest-green", "Forest Green", "https://images.priceoye.pk/honor-play-20c-pakistan-priceoye-1jzh7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-play-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-honor-play-20c-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-play-20c-pakistan-priceoye-2hxph-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-play-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-x8d": [
    seedColor("seed-honor-x8d-velvet-black", "Velvet Black", "https://images.priceoye.pk/honor-x8d-pakistan-priceoye-1ou8e-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x8d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-honor-x8d-sky-blue", "Sky Blue", "https://images.priceoye.pk/honor-x8d-pakistan-priceoye-amkr5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x8d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-x5c": [
    seedColor("seed-honor-x5c-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x5c-pakistan-priceoye-o5lav-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-honor-x5c-ocean-cyan", "Ocean Cyan", "https://images.priceoye.pk/honor-x5c-pakistan-priceoye-w7eqx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-x9d": [
    seedColor("seed-honor-x9d-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x9d-pakistan-priceoye-ttjwu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-honor-x9d-sunrise-gold", "Sunrise Gold", "https://images.priceoye.pk/honor-x9d-pakistan-priceoye-zbfmj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-x5c-plus": [
    seedColor("seed-honor-x5c-plus-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x5c-plus-pakistan-priceoye-3nhyh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5c-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-honor-x5c-plus-ocean-cyan", "Ocean Cyan", "https://images.priceoye.pk/honor-x5c-plus-pakistan-priceoye-3e08d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5c-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "honor-play-10": [
    seedColor("seed-honor-play-10-black", "Black", "https://images.priceoye.pk/honor-play-10-pakistan-priceoye-jxfdl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-play-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "zte-nubia-a57": [
    seedColor("seed-zte-nubia-a57-black", "Black", "https://images.priceoye.pk/zte-nubia-a57-pakistan-priceoye-po9a2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-a57", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "zte-nubia-neo-5-max": [
    seedColor("seed-zte-nubia-neo-5-max-cyber-silver", "Cyber Silver", "https://images.priceoye.pk/zte-nubia-neo-5-max-pakistan-priceoye-kjhof-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-5-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-zte-nubia-neo-5-max-mecha-black", "Mecha Black", "https://images.priceoye.pk/zte-nubia-neo-5-max-pakistan-priceoye-dmqak-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-5-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "zte-nubia-neo-5-pro": [
    seedColor("seed-zte-nubia-neo-5-pro-phantom-black", "Phantom Black", "https://images.priceoye.pk/zte-nubia-neo-5-pro-pakistan-priceoye-5jgtl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-neo-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "zte-nubia-air-pro": [
    seedColor("seed-zte-nubia-air-pro-aero-white", "Aero White", "https://images.priceoye.pk/zte-nubia-air-pro-pakistan-priceoye-eqcax-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-air-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-zte-nubia-air-pro-midnight-black", "Midnight Black", "https://images.priceoye.pk/zte-nubia-air-pro-pakistan-priceoye-m6jcr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-air-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "zte-nubia-v80-pro": [
    seedColor("seed-zte-nubia-v80-pro-midnight-black", "Midnight Black", "https://images.priceoye.pk/zte-nubia-v80-pro-pakistan-priceoye-w4sh7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-v80-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "zte-nubia-v80-max": [
    seedColor("seed-zte-nubia-v80-max-space-black", "Space Black", "https://images.priceoye.pk/zte-nubia-v80-max-pakistan-priceoye-fcohi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-v80-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-zte-nubia-v80-max-silver", "Silver", "https://images.priceoye.pk/zte-nubia-v80-max-pakistan-priceoye-prtsa-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-v80-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "zte-blade-a35e": [
    seedColor("seed-zte-blade-a35e-silver-grey", "Silver Grey", "https://images.priceoye.pk/zte-blade-a35e-pakistan-priceoye-ve41q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a35e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-zte-blade-a35e-mint-green", "Mint Green", "https://images.priceoye.pk/zte-blade-a35e-pakistan-priceoye-evkjv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a35e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "zte-nubia-a56": [
    seedColor("seed-zte-nubia-a56-floating-gold", "Floating Gold", "https://images.priceoye.pk/zte-nubia-a56-pakistan-priceoye-0s69q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-a56", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-zte-nubia-a56-celestial-black", "Celestial Black", "https://images.priceoye.pk/zte-nubia-a56-pakistan-priceoye-q319k-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-a56", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "zte-nubia-a36": [
    seedColor("seed-zte-nubia-a36-titanium-gold", "Titanium Gold", "https://images.priceoye.pk/zte-nubia-a36-pakistan-priceoye-or672-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-a36", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-zte-nubia-a36-aqua-green", "Aqua Green", "https://images.priceoye.pk/zte-blade-a36-pakistan-priceoye-x2c2s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-a36", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "hmd-arc-2": [
    seedColor("seed-hmd-arc-2-dark-blue", "Dark Blue", "https://images.priceoye.pk/hmd-arc-2-pakistan-priceoye-lx7s9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/hmd-arc-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
  ],
  "hmd-aura-2": [
    seedColor("seed-hmd-aura-2-midnight-black", "Midnight Black", "https://images.priceoye.pk/hmd-aura-2-pakistan-priceoye-rmi8d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/hmd-aura-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-hmd-aura-2-electric-blue", "Electric Blue", "https://images.priceoye.pk/hmd-aura-2-pakistan-priceoye-ldhl7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/hmd-aura-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "nothing-phone-4b": [
    seedColor("seed-nothing-phone-4b-black", "Black", "https://images.priceoye.pk/nothing-phone-4b-pakistan-priceoye-qhmf8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4b", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-nothing-phone-4b-white", "White", "https://images.priceoye.pk/nothing-phone-4b-pakistan-priceoye-ouufi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4b", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "nothing-phone-4a-pro": [
    seedColor("seed-nothing-phone-4a-pro-pink", "Pink", "https://images.priceoye.pk/nothing-phone-4a-pro-pakistan-priceoye-a834n-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4a-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-nothing-phone-4a-pro-black", "Black", "https://images.priceoye.pk/nothing-phone-4a-pro-pakistan-priceoye-m18ty-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4a-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-nothing-phone-4a-pro-silver", "Silver", "https://images.priceoye.pk/nothing-phone-4a-pro-pakistan-priceoye-8bjga-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4a-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "nothing-phone-4a": [
    seedColor("seed-nothing-phone-4a-black", "Black", "https://images.priceoye.pk/nothing-phone-4a-pakistan-priceoye-lmdm1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-nothing-phone-4a-white", "White", "https://images.priceoye.pk/nothing-phone-4a-pakistan-priceoye-os7qs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
    seedColor("seed-nothing-phone-4a-blue", "Blue", "https://images.priceoye.pk/nothing-phone-4a-pakistan-priceoye-e1fmo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-4a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "nothing-phone-3a-lite-5g": [
    seedColor("seed-nothing-phone-3a-lite-5g-black", "Black", "https://images.priceoye.pk/nothing-phone-3a-lite-pakistan-priceoye-3un1c-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a-lite-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-nothing-phone-3a-lite-5g-white", "White", "https://images.priceoye.pk/nothing-phone-3a-lite-pakistan-priceoye-bz3gu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nothing/nothing-phone-3a-lite-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-18-pro-max": [
    seedColor("seed-apple-iphone-18-pro-max-natural-silver", "Natural Silver", "https://images.priceoye.pk/apple-iphone-18-pro-max-pakistan-priceoye-3jb06-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-18-pro-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-apple-iphone-18-pro-max-space-black", "Space Black", "https://images.priceoye.pk/apple-iphone-18-pro-max-pakistan-priceoye-nf8tk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-18-pro-max", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-18-pro": [
    seedColor("seed-apple-iphone-18-pro-space-black", "Space Black", "https://images.priceoye.pk/apple-iphone-18-pro-pakistan-priceoye-9km7q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-18-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-apple-iphone-18-pro-natural-silver", "Natural Silver", "https://images.priceoye.pk/apple-iphone-18-pro-pakistan-priceoye-mppxj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-18-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "apple-iphone-17e": [
    seedColor("seed-apple-iphone-17e-black", "Black", "https://images.priceoye.pk/apple-iphone-17e-pakistan-priceoye-iw4xd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-11"),
    seedColor("seed-apple-iphone-17e-white", "White", "https://images.priceoye.pk/apple-iphone-17e-pakistan-priceoye-s9w6a-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/apple/apple-iphone-17e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-11"),
  ],
  "xiaomi-11t": [
    seedColor("seed-xiaomi-11t-meteorite-gray", "Meteorite Gray", "https://images.priceoye.pk/xiaomi-mi-11t-pakistan-priceoye-ujqus-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-xiaomi-11t-moonlight-white", "Moonlight White", "https://images.priceoye.pk/xiaomi-mi-11t-pakistan-priceoye-9c1lu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-xiaomi-11t-celestial-blue", "Celestial Blue", "https://images.priceoye.pk/xiaomi-mi-11t-pakistan-priceoye-el0dh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "xiaomi-11t-pro": [
    seedColor("seed-xiaomi-11t-pro-celestial-blue", "Celestial Blue", "https://images.priceoye.pk/xiaomi-11t-pro-pakistan-priceoye-73mr5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-xiaomi-11t-pro-moonlight-white", "Moonlight White", "https://images.priceoye.pk/xiaomi-11t-pro-pakistan-priceoye-ceie5-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-xiaomi-11t-pro-meteorite-gray", "Meteorite Gray", "https://images.priceoye.pk/xiaomi-11t-pro-pakistan-priceoye-jiwwj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11t-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "xiaomi-12": [
    seedColor("seed-xiaomi-12-blue", "Blue", "https://images.priceoye.pk/xiaomi-12-pakistan-priceoye-13uxo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-xiaomi-12-purple", "Purple", "https://images.priceoye.pk/xiaomi-12-pakistan-priceoye-rkh6o-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-xiaomi-12-grey", "Grey", "https://images.priceoye.pk/xiaomi-12-pakistan-priceoye-8zfxq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "xiaomi-11-lite-5g-ne": [
    seedColor("seed-xiaomi-11-lite-5g-ne-truffle-black", "Truffle Black", "https://images.priceoye.pk/xiaomi-11-lite-5g-ne-pakistan-priceoye-b47j3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11-lite-5g-ne", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-xiaomi-11-lite-5g-ne-bubblegum-blue", "Bubblegum Blue", "https://images.priceoye.pk/xiaomi-11-lite-5g-ne-pakistan-priceoye-st8yi-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11-lite-5g-ne", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-xiaomi-11-lite-5g-ne-peach-pink", "Peach Pink", "https://images.priceoye.pk/xiaomi-11-lite-5g-ne-pakistan-priceoye-y0x5o-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11-lite-5g-ne", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-xiaomi-11-lite-5g-ne-snowflake-white", "Snowflake White", "https://images.priceoye.pk/xiaomi-11-lite-5g-ne-pakistan-priceoye-wbang-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-11-lite-5g-ne", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "xiaomi-12-pro": [
    seedColor("seed-xiaomi-12-pro-purple", "Purple", "https://images.priceoye.pk/xiaomi-12-pro-pakistan-priceoye-i12if-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-xiaomi-12-pro-blue", "Blue", "https://images.priceoye.pk/xiaomi-12-pro-pakistan-priceoye-h58ab-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-xiaomi-12-pro-grey", "Grey", "https://images.priceoye.pk/xiaomi-12-pro-pakistan-priceoye-jeai0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-a3x": [
    seedColor("seed-redmi-a3x-midnight-black", "Midnight Black", "https://images.priceoye.pk/xiaomi-redmi-a3x-pakistan-priceoye-pcnjn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-a3x-aurora-green", "Aurora Green", "https://images.priceoye.pk/xiaomi-redmi-a3x-pakistan-priceoye-nzs1m-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-a3x-moonlight-white", "Moonlight White", "https://images.priceoye.pk/xiaomi-redmi-a3x-pakistan-priceoye-9v69d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a3x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-note-12-pro": [
    seedColor("seed-redmi-note-12-pro-glacier-blue", "Glacier Blue", "https://images.priceoye.pk/xiaomi-redmi-note-12-pro-pakistan-priceoye-yyklz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-note-12-pro-polar-white", "Polar White", "https://images.priceoye.pk/xiaomi-redmi-note-12-pro-pakistan-priceoye-jnyoz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-note-12-pro-graphite-gray", "Graphite Gray", "https://images.priceoye.pk/xiaomi-redmi-note-12-pro-pakistan-priceoye-zjomu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-note-12-pro-star-blue", "Star Blue", "https://images.priceoye.pk/xiaomi-redmi-note-12-pro-pakistan-priceoye-tprnm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-12c": [
    seedColor("seed-redmi-12c-graphite-gray", "Graphite Gray", "https://images.priceoye.pk/xiaomi-redmi-12c-pakistan-priceoye-85h0p-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-12c-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/xiaomi-redmi-12c-pakistan-priceoye-dq0rw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-12c-mint-green", "Mint Green", "https://images.priceoye.pk/xiaomi-redmi-12c-pakistan-priceoye-jzzin-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-12c-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/xiaomi-redmi-12c-pakistan-priceoye-hv95g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-12c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-note-12": [
    seedColor("seed-redmi-note-12-onyx-gray", "Onyx Gray", "https://images.priceoye.pk/xiaomi-redmi-note-12-pakistan-priceoye-zroyt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-note-12-ice-blue", "Ice Blue", "https://images.priceoye.pk/xiaomi-redmi-note-12-pakistan-priceoye-a4xmb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-note-12-mint-green", "Mint Green", "https://images.priceoye.pk/xiaomi-redmi-note-12-pakistan-priceoye-p7l5q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-note-12-sunrise-gold", "Sunrise Gold", "https://images.priceoye.pk/xiaomi-redmi-note-12-pakistan-priceoye-znvte-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-12", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-a2-plus": [
    seedColor("seed-redmi-a2-plus-light-blue", "Light Blue", "https://images.priceoye.pk/xiaomi-redmi-a2-plus-pakistan-priceoye-2ws4i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a2-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-a2-plus-light-green", "Light Green", "https://images.priceoye.pk/xiaomi-redmi-a2-plus-pakistan-priceoye-mfadg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a2-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-a2-plus-black", "Black", "https://images.priceoye.pk/xiaomi-redmi-a2-plus-pakistan-priceoye-e82u2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-a2-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "poco-f6-pro": [
    seedColor("seed-poco-f6-pro-white", "White", "https://images.priceoye.pk/xiaomi-poco-f-pakistan-priceoye-5gixf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-f6-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-poco-f6-pro-black", "Black", "https://images.priceoye.pk/poco-f6-pro-pakistan-priceoye-1h9ql-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/poco-f6-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "poco-x5-pro-5g": [
    seedColor("seed-poco-x5-pro-5g-astral-black", "Astral Black", "https://images.priceoye.pk/xiaomi-poco-x5-pro-pakistan-priceoye-jsvp1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-poco-x5-pro-5g-horizon-blue", "Horizon Blue", "https://images.priceoye.pk/xiaomi-poco-x5-pro-pakistan-priceoye-le9g3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-poco-x5-pro-5g-poco-yellow", "Poco Yellow", "https://images.priceoye.pk/xiaomi-poco-x5-pro-pakistan-priceoye-xsv20-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-x5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "poco-c65": [
    seedColor("seed-poco-c65-black", "Black", "https://images.priceoye.pk/xiaomi-poco-c65-pakistan-priceoye-g12o8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c65", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-poco-c65-purple", "Purple", "https://images.priceoye.pk/xiaomi-poco-c65-pakistan-priceoye-nwygh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c65", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-poco-c65-blue", "Blue", "https://images.priceoye.pk/xiaomi-poco-c65-pakistan-priceoye-xbm7n-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-c65", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-note-11-pro": [
    seedColor("seed-redmi-note-11-pro-graphite-gray", "Graphite Gray", "https://images.priceoye.pk/xiaomi-redmi-note-11-pro-pakistan-priceoye-h6dp8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-11-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-note-11-pro-polar-white", "Polar White", "https://images.priceoye.pk/xiaomi-redmi-note-11-pro-pakistan-priceoye-edg5x-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-11-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-note-11-pro-star-blue", "Star Blue", "https://images.priceoye.pk/xiaomi-redmi-note-11-pro-pakistan-priceoye-h05sr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-11-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "redmi-note-11": [
    seedColor("seed-redmi-note-11-star-blue", "Star Blue", "https://images.priceoye.pk/xiaomi-redmi-note-11-pakistan-priceoye-hroyx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-11", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-redmi-note-11-twilight-blue", "Twilight Blue", "https://images.priceoye.pk/xiaomi-redmi-note-11-pakistan-priceoye-ueyau-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-11", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-redmi-note-11-graphite-gray", "Graphite Gray", "https://images.priceoye.pk/xiaomi-redmi-note-11-pakistan-priceoye-2mie2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-redmi-note-11", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-v29": [
    seedColor("seed-vivo-v29-noble-black", "Noble Black", "https://images.priceoye.pk/vivo-v29-pakistan-priceoye-xh3tc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v29", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-v29-peak-blue", "Peak Blue", "https://images.priceoye.pk/vivo-v29-pakistan-priceoye-p8zua-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v29", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-v70": [
    seedColor("seed-vivo-v70-gold", "Gold", "https://images.priceoye.pk/vivo-v70-pakistan-priceoye-68bzj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-v70-black", "Black", "https://images.priceoye.pk/vivo-v70-pakistan-priceoye-swvai-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-vivo-v70-grey", "Grey", "https://images.priceoye.pk/vivo-v70-pakistan-priceoye-kykq1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v70", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "poco-m4-pro": [
    seedColor("seed-poco-m4-pro-cool-blue", "Cool Blue", "https://images.priceoye.pk/xiaomi-poco-m4-pro-pakistan-priceoye-ijhvw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m4-pro-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-poco-m4-pro-power-black", "Power Black", "https://images.priceoye.pk/xiaomi-poco-m4-pro-pakistan-priceoye-3dv0t-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m4-pro-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-poco-m4-pro-poco-yellow", "Poco Yellow", "https://images.priceoye.pk/xiaomi-poco-m4-pro-pakistan-priceoye-7j15p-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/xiaomi/xiaomi-poco-m4-pro-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-y32": [
    seedColor("seed-vivo-y32-twilight-red", "Twilight Red", "https://images.priceoye.pk/vivo-y32-pakistan-priceoye-tcxiw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y32", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-y32-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/vivo-y32-pakistan-priceoye-4k1dt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y32", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-vivo-y32-meteor-white", "Meteor White", "https://images.priceoye.pk/vivo-y32-pakistan-priceoye-buhyp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y32", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-y21d": [
    seedColor("seed-vivo-y21d-jade-green", "Jade Green", "https://images.priceoye.pk/vivo-y21d-pakistan-priceoye-43fqg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y21d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-y21d-coral-red", "Coral Red", "https://images.priceoye.pk/vivo-y21d-pakistan-priceoye-2dni0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y21d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-vivo-y21d-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/vivo-y21d-pakistan-priceoye-7ww9y-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y21d", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-y36": [
    seedColor("seed-vivo-y36-meteor-black", "Meteor Black", "https://images.priceoye.pk/vivo-y36-pakistan-priceoye-9j1ni-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y36", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-y36-vibrant-gold", "Vibrant Gold", "https://images.priceoye.pk/vivo-y36-pakistan-priceoye-5273s-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y36", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-vivo-y36-glitter-aqua", "Glitter Aqua", "https://images.priceoye.pk/vivo-y36-pakistan-priceoye-hri3i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y36", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-v29e": [
    seedColor("seed-vivo-v29e-black", "Black", "https://images.priceoye.pk/vivo-v29e-pakistan-priceoye-x193c-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v29e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-v29e-gold", "Gold", "https://images.priceoye.pk/vivo-v29e-pakistan-priceoye-ab1jc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v29e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-y17s": [
    seedColor("seed-vivo-y17s-purple", "Purple", "https://images.priceoye.pk/vivo-y17s-pakistan-priceoye-v4x58-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y17s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-y17s-forest-green", "Forest Green", "https://images.priceoye.pk/vivo-y17s-pakistan-priceoye-58x81-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y17s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-vivo-y17s-diamond-orange", "Diamond Orange", "https://images.priceoye.pk/vivo-y17s-pakistan-priceoye-y1euh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y17s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-v27e": [
    seedColor("seed-vivo-v27e-lavender-purple", "Lavender Purple", "https://images.priceoye.pk/vivo-v27e-pakistan-priceoye-iwjb4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v27e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-v27e-green", "Green", "https://images.priceoye.pk/vivo-v27e-pakistan-priceoye-s6hiu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v27e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-vivo-v27e-glory-black", "Glory Black", "https://images.priceoye.pk/vivo-v27e-pakistan-priceoye-z7fig-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-v27e", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "vivo-y27s": [
    seedColor("seed-vivo-y27s-burgundy-black", "Burgundy Black", "https://images.priceoye.pk/vivo-y27s-pakistan-priceoye-uv5tp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y27s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-vivo-y27s-green", "Green", "https://images.priceoye.pk/vivo-y27s-pakistan-priceoye-fk7s7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/vivo/vivo-y27s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-a6-pro": [
    seedColor("seed-oppo-a6-pro-stellar-blue", "Stellar Blue", "https://images.priceoye.pk/oppo-a6-pro-pakistan-priceoye-c2nhj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-a6-pro-rosewood-red", "Rosewood Red", "https://images.priceoye.pk/oppo-a6-pro-pakistan-priceoye-l8oqz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-oppo-a6-pro-lunar-titanium", "Lunar Titanium", "https://images.priceoye.pk/oppo-a6-pro-pakistan-priceoye-1qlr8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-a58": [
    seedColor("seed-oppo-a58-glowing-black", "Glowing Black", "https://images.priceoye.pk/oppo-a58-pakistan-priceoye-7zhfw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a58", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-a58-green", "Green", "https://images.priceoye.pk/oppo-a58-pakistan-priceoye-x5asb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a58", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-a6x": [
    seedColor("seed-oppo-a6x-plume-purple", "Plume Purple", "https://images.priceoye.pk/oppo-a6x-pakistan-priceoye-vaagz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-a6x-ice-blue", "Ice Blue", "https://images.priceoye.pk/oppo-a6x-pakistan-priceoye-0lo1e-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-oppo-a6x-violet-purple", "Violet Purple", "https://images.priceoye.pk/oppo-a6x-pakistan-priceoye-8kuif-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a6x", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-a78": [
    seedColor("seed-oppo-a78-aqua-green", "Aqua Green", "https://images.priceoye.pk/oppo-a78-pakistan-priceoye-ga8hq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a78", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-a78-misty-black", "Misty Black", "https://images.priceoye.pk/oppo-a78-pakistan-priceoye-uoqgp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a78", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-reno-14f-5g": [
    seedColor("seed-oppo-reno-14f-5g-luminous-green", "Luminous Green", "https://images.priceoye.pk/oppo-reno-14f-pakistan-priceoye-auhz4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-14f", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-reno-14f-5g-opal-blue", "Opal Blue", "https://images.priceoye.pk/oppo-reno-14f-pakistan-priceoye-fayxo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-reno-14f", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-f21-pro-5g": [
    seedColor("seed-oppo-f21-pro-5g-cosmic-black", "Cosmic Black", "https://images.priceoye.pk/oppo-f21-pro-5g-pakistan-priceoye-525xn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-f21-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-f21-pro-5g-rainbow-spectrum", "Rainbow Spectrum", "https://images.priceoye.pk/oppo-f21-pro-5g-pakistan-priceoye-mgwq4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-f21-pro-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-hot-40": [
    seedColor("seed-infinix-hot-40-palm-blue", "Palm Blue", "https://images.priceoye.pk/infinix-hot-40-pakistan-priceoye-nmw7f-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-hot-40-horizon-gold", "Horizon Gold", "https://images.priceoye.pk/infinix-hot-40-pakistan-priceoye-mdmvq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-40-starlit-black", "Starlit Black", "https://images.priceoye.pk/infinix-hot-40-pakistan-priceoye-nadxm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-40-starfall-green", "Starfall Green", "https://images.priceoye.pk/infinix-hot-40-pakistan-priceoye-b01ep-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-hot-50i": [
    seedColor("seed-infinix-hot-50i-sleek-black", "Sleek Black", "https://images.priceoye.pk/infinix-hot-50i-pakistan-priceoye-6v0r9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-50i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-hot-50i-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/infinix-hot-50i-pakistan-priceoye-tyxta-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-50i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-50i-sage-green", "Sage Green", "https://images.priceoye.pk/infinix-hot-50i-pakistan-priceoye-isd2k-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-50i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-50i-dreamy-purple", "Dreamy Purple", "https://images.priceoye.pk/infinix-hot-50i-pakistan-priceoye-o7bv7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-50i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-a77s": [
    seedColor("seed-oppo-a77s-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/oppo-a77s-pakistan-priceoye-fvhyr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a77s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-a77s-starry-black", "Starry Black", "https://images.priceoye.pk/oppo-a77s-pakistan-priceoye-e2y1j-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-a77s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "oppo-f21-pro": [
    seedColor("seed-oppo-f21-pro-cosmic-black", "Cosmic Black", "https://images.priceoye.pk/oppo-f21-pro-pakistan-priceoye-0cy4g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-f21-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-oppo-f21-pro-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/oppo-f21-pro-pakistan-priceoye-4ctum-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/oppo/oppo-f21-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-note-30-vip": [
    seedColor("seed-infinix-note-30-vip-glacier-white", "Glacier White", "https://images.priceoye.pk/infinix-note-30-vip-pakistan-priceoye-pvsgs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30-vip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-note-30-vip-magic-black", "Magic Black", "https://images.priceoye.pk/infinix-note-30-vip-pakistan-priceoye-0vy3d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30-vip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-note-30-vip-racing-black", "Racing Black", "https://images.priceoye.pk/infinix-note-30-vip-pakistan-priceoye-8w2w8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30-vip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-note-30-pro": [
    seedColor("seed-infinix-note-30-pro-magic-black", "Magic Black", "https://images.priceoye.pk/infinix-note-30-pro-pakistan-priceoye-k8gda-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-note-30-pro-variable-gold", "Variable Gold", "https://images.priceoye.pk/infinix-note-30-pro-pakistan-priceoye-lnuxr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-zero-30-5g": [
    seedColor("seed-infinix-zero-30-5g-fantasy-purple", "Fantasy Purple", "https://images.priceoye.pk/infinix-zero-30-5g-pakistan-priceoye-4nz46-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-zero-30-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-zero-30-5g-golden-hour", "Golden Hour", "https://images.priceoye.pk/infinix-zero-30-5g-pakistan-priceoye-3m774-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-zero-30-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-zero-30-5g-rome-green", "Rome Green", "https://images.priceoye.pk/infinix-zero-30-5g-pakistan-priceoye-j094i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-zero-30-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-hot-40i": [
    seedColor("seed-infinix-hot-40i-palm-blue", "Palm Blue", "https://images.priceoye.pk/infinix-hot-40i-pakistan-priceoye-wkcn2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-hot-40i-starfall-green", "Starfall Green", "https://images.priceoye.pk/infinix-hot-40i-pakistan-priceoye-md1wf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-40i-horizon-gold", "Horizon Gold", "https://images.priceoye.pk/infinix-hot-40i-pakistan-priceoye-b8h48-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-40i-starlit-black", "Starlit Black", "https://images.priceoye.pk/infinix-hot-40i-pakistan-priceoye-s6asu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-40i", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-smart-8": [
    seedColor("seed-infinix-smart-8-timber-black", "Timber Black", "https://images.priceoye.pk/infinix-smart-8-pakistan-priceoye-driav-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-smart-8-shiny-gold", "Shiny Gold", "https://images.priceoye.pk/infinix-smart-8-pakistan-priceoye-frogf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-smart-8-crystal-green", "Crystal Green", "https://images.priceoye.pk/infinix-smart-8-pakistan-priceoye-iaex2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-smart-8-galaxy-white", "Galaxy White", "https://images.priceoye.pk/infinix-smart-8-pakistan-priceoye-7pm1h-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-smart-8-glacier-white", "Glacier White", "https://images.priceoye.pk/infinix-smart-8-pakistan-priceoye-7j9aq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-smart-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-spark-20-pro": [
    seedColor("seed-tecno-spark-20-pro-moonlit-black", "Moonlit Black", "https://images.priceoye.pk/tecno-spark-20-pro-pakistan-priceoye-tfxnx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-spark-20-pro-frosty-ivry", "Frosty Ivory", "https://images.priceoye.pk/tecno-spark-20-pro-pakistan-priceoye-vi4xn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20-pro-sunset-blush", "Sunset Blush", "https://images.priceoye.pk/tecno-spark-20-pro-pakistan-priceoye-5fsdp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20-pro-magic-skin-2-0-green", "Magic Skin 2.0 Green", "https://images.priceoye.pk/tecno-spark-20-pro-pakistan-priceoye-oq60y-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-spark-40c": [
    seedColor("seed-tecno-spark-40c-veil-white", "Veil White", "https://images.priceoye.pk/tecno-spark-40c-pakistan-priceoye-16kgy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-spark-40c-ripple-blue", "Ripple Blue", "https://images.priceoye.pk/tecno-spark-40c-pakistan-priceoye-dh7l7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-40c-titanium-grey", "Titanium Grey", "https://images.priceoye.pk/tecno-spark-40c-pakistan-priceoye-svvrc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-40c-ink-black", "Ink Black", "https://images.priceoye.pk/tecno-spark-40c-pakistan-priceoye-u3r75-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-40c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-spark-20": [
    seedColor("seed-tecno-spark-20-magic-skin", "Magic Skin", "https://images.priceoye.pk/tecno-spark-20-pakistan-priceoye-a6nph-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-spark-20-gravity-black", "Gravity Black", "https://images.priceoye.pk/tecno-spark-20-pakistan-priceoye-13sf1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20-neon-gold", "Neon Gold", "https://images.priceoye.pk/tecno-spark-20-pakistan-priceoye-qcf2h-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20-cyber-white", "Cyber White", "https://images.priceoye.pk/tecno-spark-20-pakistan-priceoye-w1vfz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20-magic-skin-2-0-blue", "Magic Skin 2.0 Blue", "https://images.priceoye.pk/tecno-spark-20-pakistan-priceoye-gdezy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-hot-30": [
    seedColor("seed-infinix-hot-30-racing-black", "Racing Black", "https://images.priceoye.pk/infinix-hot-30-pakistan-priceoye-qer8j-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-30", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-hot-30-green", "Green", "https://images.priceoye.pk/infinix-hot-30-pakistan-priceoye-kk8y3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-30", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-hot-30-white", "White", "https://images.priceoye.pk/infinix-hot-30-pakistan-priceoye-9obyn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-hot-30", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "infinix-note-30": [
    seedColor("seed-infinix-note-30-obsidian-black", "Obsidian Black", "https://images.priceoye.pk/infinix-note-30-pakistan-priceoye-26lhw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-infinix-note-30-interstellar-blue", "Interstellar Blue", "https://images.priceoye.pk/infinix-note-30-pakistan-priceoye-lyme1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-infinix-note-30-sunset-gold", "Sunset Gold", "https://images.priceoye.pk/infinix-note-30-pakistan-priceoye-uh7xs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/infinix/infinix-note-30", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-pova-5-pro": [
    seedColor("seed-tecno-pova-5-pro-dark-illusion", "Dark Illusion", "https://images.priceoye.pk/tecno-pova-5-pro-pakistan-priceoye-1v31v-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-pova-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-pova-5-pro-fantasy-silver", "Fantasy Silver", "https://images.priceoye.pk/tecno-pova-5-pro-pakistan-priceoye-xtcci-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-pova-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-camon-20-premier": [
    seedColor("seed-tecno-camon-20-premier-dark-welkin", "Dark Welkin", "https://images.priceoye.pk/tecno-camon-20-premier-5g-pakistan-priceoye-mjz88-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20-premier", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-camon-20-premier-serenity-blue", "Serenity Blue", "https://images.priceoye.pk/tecno-camon-20-premier-5g-pakistan-priceoye-v5tar-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20-premier", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-camon-20": [
    seedColor("seed-tecno-camon-20-glacier-glow", "Glacier Glow", "https://images.priceoye.pk/tecno-camon-20-pakistan-priceoye-4nwqa-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-camon-20-predawn-black", "Predawn Black", "https://images.priceoye.pk/tecno-camon-20-pakistan-priceoye-x80d2-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-camon-20-serenity-blue", "Serenity Blue", "https://images.priceoye.pk/tecno-camon-20-pakistan-priceoye-umi9v-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-camon-20-avocado-art-edition", "Avocado Art Edition", "https://images.priceoye.pk/tecno-camon-20-pakistan-priceoye-knm81-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-spark-20c": [
    seedColor("seed-tecno-spark-20c-gravity-black", "Gravity Black", "https://images.priceoye.pk/tecno-spark-20c-pakistan-priceoye-0qn92-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-spark-20c-mystery-white", "Mystery White", "https://images.priceoye.pk/tecno-spark-20c-pakistan-priceoye-j75rs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20c-alpenglow-gold", "Alpenglow Gold", "https://images.priceoye.pk/tecno-spark-20c-pakistan-priceoye-0svlx-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20c-magic-skin", "Magic Skin", "https://images.priceoye.pk/tecno-spark-20c-pakistan-priceoye-j3alz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-tecno-spark-20c-magic-skin-green", "Magic Skin Green", "https://images.priceoye.pk/tecno-spark-20c-pakistan-priceoye-1zqew-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-spark-20c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-camon-20-pro": [
    seedColor("seed-tecno-camon-20-pro-serenity-blue", "Serenity Blue", "https://images.priceoye.pk/tecno-camon-20-pro-pakistan-priceoye-i672r-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-camon-20-pro-predawn-black", "Predawn Black", "https://images.priceoye.pk/tecno-camon-20-pro-pakistan-priceoye-o2bfc-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-camon-20-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-gt-7t": [
    seedColor("seed-realme-gt-7t-icesense-blue", "Icesense Blue", "https://images.priceoye.pk/realme-gt-7t-pakistan-priceoye-avttz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-gt-7t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-gt-7t-icesense-black", "Icesense Black", "https://images.priceoye.pk/realme-gt-7t-pakistan-priceoye-kp0nb-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-gt-7t", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-16-pro-plus": [
    seedColor("seed-realme-16-pro-plus-master-gold", "Master Gold", "https://images.priceoye.pk/realme-16-pro-plus-pakistan-priceoye-3zjml-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-16-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-16-pro-plus-master-grey", "Master Grey", "https://images.priceoye.pk/realme-16-pro-plus-pakistan-priceoye-269o4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-16-pro-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-16-pro": [
    seedColor("seed-realme-16-pro-orchid-purple", "Orchid Purple", "https://images.priceoye.pk/realme-16-pro-pakistan-priceoye-2zw7x-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-16-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-16-pro-pebble-grey", "Pebble Grey", "https://images.priceoye.pk/realme-16-pro-pakistan-priceoye-9cdvk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-16-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-c85": [
    seedColor("seed-realme-c85-kingfisher-blue", "Kingfisher Blue", "https://images.priceoye.pk/realme-c85-pakistan-priceoye-mr3bo-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c85", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-c85-swan-black", "Swan Black", "https://images.priceoye.pk/realme-c85-pakistan-priceoye-4r9ac-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c85", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "tecno-phantom-v-flip": [
    seedColor("seed-tecno-phantom-v-flip-mystic-dawn", "Mystic Dawn", "https://images.priceoye.pk/tecno-phantom-v-flip-pakistan-priceoye-4aj2d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-phantom-v-flip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-tecno-phantom-v-flip-iconic-black", "Iconic Black", "https://images.priceoye.pk/tecno-phantom-v-flip-pakistan-priceoye-djkct-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/tecno/tecno-phantom-v-flip", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-c53": [
    seedColor("seed-realme-c53-champion-gold", "Champion Gold", "https://images.priceoye.pk/realme-c53-pakistan-priceoye-nzjle-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c53", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-c53-mighty-black", "Mighty Black", "https://images.priceoye.pk/realme-c53-pakistan-priceoye-e8k79-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c53", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "honor-90-lite": [
    seedColor("seed-honor-90-lite-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/honor-90-lite-pakistan-priceoye-3hsde-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-90-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-honor-90-lite-cyan-lake", "Cyan Lake", "https://images.priceoye.pk/honor-90-lite-pakistan-priceoye-xyhiu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-90-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-honor-90-lite-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-90-lite-pakistan-priceoye-xos0k-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-90-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "honor-x5b-plus": [
    seedColor("seed-honor-x5b-plus-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x5b-plus-pakistan-priceoye-vl8ru-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5b-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-honor-x5b-plus-purple", "Purple", "https://images.priceoye.pk/honor-x5b-plus-pakistan-priceoye-axgr4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5b-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-c61": [
    seedColor("seed-realme-c61-dark-green", "Dark Green", "https://images.priceoye.pk/realme-c61-pakistan-priceoye-yh8p3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c61", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-c61-sparkle-gold", "Sparkle Gold", "https://images.priceoye.pk/realme-c61-pakistan-priceoye-oq15h-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c61", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "realme-c33": [
    seedColor("seed-realme-c33-aqua-blue", "Aqua Blue", "https://images.priceoye.pk/realme-c33-pakistan-priceoye-psgyn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-realme-c33-night-sea", "Night Sea", "https://images.priceoye.pk/realme-c33-pakistan-priceoye-mb66r-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-realme-c33-sandy-gold", "Sandy Gold", "https://images.priceoye.pk/realme-c33-pakistan-priceoye-kdgiy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/realme/realme-c33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "honor-x9a-5g": [
    seedColor("seed-honor-x9a-5g-titanium-silver", "Titanium Silver", "https://images.priceoye.pk/honor-x9a-pakistan-priceoye-s5arz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9a-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-honor-x9a-5g-emerald-green", "Emerald Green", "https://images.priceoye.pk/honor-x9a-pakistan-priceoye-hi2th-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9a-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-honor-x9a-5g-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x9a-pakistan-priceoye-yft7t-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x9a-5g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "honor-x5-plus": [
    seedColor("seed-honor-x5-plus-cyan-lake", "Cyan Lake", "https://images.priceoye.pk/honor-x5-plus-pakistan-priceoye-eas7d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-honor-x5-plus-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x5-plus-pakistan-priceoye-rch5e-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x5-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "itel-a50c": [
    seedColor("seed-itel-a50c-sapphire-black", "Sapphire Black", "https://images.priceoye.pk/a50c-pakistan-priceoye-u63tl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/a50c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-itel-a50c-misty-aqua", "Misty Aqua", "https://images.priceoye.pk/a50c-pakistan-priceoye-dckrv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/a50c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-itel-a50c-blue", "Blue", "https://images.priceoye.pk/a50c-pakistan-priceoye-zdg4m-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/a50c", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "honor-x6a": [
    seedColor("seed-honor-x6a-midnight-black", "Midnight Black", "https://images.priceoye.pk/honor-x6a-pakistan-priceoye-bfh0u-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x6a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-honor-x6a-sky-silver", "Sky Silver", "https://images.priceoye.pk/honor-x6a-pakistan-priceoye-y6h35-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x6a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-honor-x6a-cyan-lake", "Cyan Lake", "https://images.priceoye.pk/honor-x6a-pakistan-priceoye-5gv1q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/honor/honor-x6a", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "itel-a50": [
    seedColor("seed-itel-a50-lime-green", "Lime Green", "https://images.priceoye.pk/itel-a50-pakistan-priceoye-g13pe-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-a50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-itel-a50-misty-black", "Misty Black", "https://images.priceoye.pk/itel-a50-pakistan-priceoye-tj72l-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-a50", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "itel-s23": [
    seedColor("seed-itel-s23-mystery-white", "Mystery White", "https://images.priceoye.pk/itel-s23-4g-pakistan-priceoye-q7n4q-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-s23-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-itel-s23-starry-black", "Starry Black", "https://images.priceoye.pk/itel-s23-4g-pakistan-priceoye-4pcyh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-s23-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-itel-s23-sky-blue", "Sky Blue", "https://images.priceoye.pk/itel-s23-4g-pakistan-priceoye-dw3om-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-s23-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "itel-p55": [
    seedColor("seed-itel-p55-aurora-blue", "Aurora Blue", "https://images.priceoye.pk/itel-p55-pakistan-priceoye-69oed-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-p55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-itel-p55-brilliant-gold", "Brilliant Gold", "https://images.priceoye.pk/itel-p55-pakistan-priceoye-0h8t7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-p55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-itel-p55-astral-purple", "Astral Purple", "https://images.priceoye.pk/itel-p55-pakistan-priceoye-iw5co-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-p55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-itel-p55-moonlit-black", "Moonlit Black", "https://images.priceoye.pk/itel-p55-pakistan-priceoye-a4ccr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-p55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "sparx-ultra-8-pro": [
    seedColor("seed-sparx-ultra-8-pro-elegant-blue", "Elegant Blue", "https://images.priceoye.pk/sparx-ultra-8-pro-pakistan-priceoye-njcmz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-ultra-8-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-sparx-ultra-8-pro-white", "White", "https://images.priceoye.pk/sparx-ultra-8-pro-pakistan-priceoye-1vi9d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-ultra-8-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "itel-s23-plus": [
    seedColor("seed-itel-s23-plus-cyan-lake", "Cyan Lake", "https://images.priceoye.pk/itel-s23-plus-pakistan-priceoye-klg91-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-s23-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-itel-s23-plus-elemental-blue", "Elemental Blue", "https://images.priceoye.pk/itel-s23-plus-pakistan-priceoye-vbkr1-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-s23-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-itel-s23-plus-energetic-orange", "Energetic Orange", "https://images.priceoye.pk/itel-s23-plus-pakistan-priceoye-lrqtv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/itel/itel-s23-plus", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "sparx-neo-5-pro": [
    seedColor("seed-sparx-neo-5-pro-ocean-blue", "Ocean Blue", "https://images.priceoye.pk/sparx-neo-5-pro-pakistan-priceoye-w9ulf-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-sparx-neo-5-pro-grey", "Grey", "https://images.priceoye.pk/sparx-neo-5-pro-pakistan-priceoye-oe4t6-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-sparx-neo-5-pro-glimmer-gold", "Glimmer Gold", "https://images.priceoye.pk/sparx-neo-5-pro-pakistan-priceoye-mk1qn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-sparx-neo-5-pro-elegant-purple", "Elegant Purple", "https://images.priceoye.pk/sparx-neo-5-pro-pakistan-priceoye-geth0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-5-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "sparx-neo-8": [
    seedColor("seed-sparx-neo-8-blue-breeze", "Blue Breeze", "https://images.priceoye.pk/sparx-neo-8-pakistan-priceoye-5enyv-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-sparx-neo-8-zen-green", "Zen Green", "https://images.priceoye.pk/sparx-neo-8-pakistan-priceoye-ogo11-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-neo-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "sparx-ultra-8": [
    seedColor("seed-sparx-ultra-8-white", "White", "https://images.priceoye.pk/sparx-ultra-8-pakistan-priceoye-cythq-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-ultra-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-sparx-ultra-8-elegant-blue", "Elegant Blue", "https://images.priceoye.pk/sparx-ultra-8-pakistan-priceoye-76yv4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/sparx/sparx-ultra-8", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "dcode-bold-2": [
    seedColor("seed-dcode-bold-2-midnight-blue", "Midnight Blue", "https://images.priceoye.pk/dcode-bold-2-pakistan-priceoye-72i4r-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-bold-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-dcode-bold-2-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-bold-2-pakistan-priceoye-uipwr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-bold-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-bold-2-morning-blue", "Morning Blue", "https://images.priceoye.pk/dcode-bold-2-pakistan-priceoye-p1ha7-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-bold-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "dcode-cygnal-2-lite": [
    seedColor("seed-dcode-cygnal-2-lite-morning-blue", "Morning Blue", "https://images.priceoye.pk/dcode-cygnal-2-lite-pakistan-priceoye-2kxwd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-lite-gray", "Gray", "https://images.priceoye.pk/dcode-cygnal-2-lite-pakistan-priceoye-h1hzd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-lite-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-2-lite-pakistan-priceoye-6fnh8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-lite-denim-blue", "Denim Blue", "https://images.priceoye.pk/dcode-cygnal-2-lite-pakistan-priceoye-k28hz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-lite", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "nokia-c31": [
    seedColor("seed-nokia-c31-charcoal", "Charcoal", "https://images.priceoye.pk/nokia-c31-pakistan-priceoye-sz861-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-c31", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-nokia-c31-cyan", "Cyan", "https://images.priceoye.pk/nokia-c31-pakistan-priceoye-vtkld-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-c31", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-nokia-c31-mint", "Mint", "https://images.priceoye.pk/nokia-c31-pakistan-priceoye-jn2md-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-c31", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "dcode-cygnal-2": [
    seedColor("seed-dcode-cygnal-2-denim-blue", "Denim Blue", "https://images.priceoye.pk/dcode-cygnal-2-pakistan-priceoye-awf71-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-morning-blue", "Morning Blue", "https://images.priceoye.pk/dcode-cygnal-2-pakistan-priceoye-wvbd6-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-2-pakistan-priceoye-6zldt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-gunmetal-gray", "Gunmetal Gray", "https://images.priceoye.pk/dcode-cygnal-2-pakistan-priceoye-1sccd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "nokia-xr21": [
    seedColor("seed-nokia-xr21-midnight-black", "Midnight Black", "https://images.priceoye.pk/nokia-xr21-pakistan-priceoye-vhind-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-xr21", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
  ],
  "dcode-cygnal-2-pro": [
    seedColor("seed-dcode-cygnal-2-pro-midnight-blue", "Midnight Blue", "https://images.priceoye.pk/dcode-cygnal-2-pro-pakistan-priceoye-y86pe-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-pro-mint-green", "Mint Green", "https://images.priceoye.pk/dcode-cygnal-2-pro-pakistan-priceoye-otpyr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-pro-vanilla-gold", "Vanilla Gold", "https://images.priceoye.pk/dcode-cygnal-2-pro-pakistan-priceoye-tmhtr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-dcode-cygnal-2-pro-red", "Red", "https://images.priceoye.pk/dcode-cygnal-2-pro-pakistan-priceoye-c4j5o-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/dcode/dcode-cygnal-2-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "zte-nubia-redmagic-11-pro": [
    seedColor("seed-zte-nubia-redmagic-11-pro-transparent-silver-subzero", "Subzero Silver", "https://images.priceoye.pk/zte-nubia-redmagic-11-pro-pakistan-priceoye-pn3vd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-nubia-redmagic-11-pro", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
  ],
  "nokia-g20": [
    seedColor("seed-nokia-g20-glacier", "Glacier", "https://images.priceoye.pk/nokia-g20-pakistan-priceoye-j8ihh-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-g20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-nokia-g20-night", "Night", "https://images.priceoye.pk/nokia-g20-pakistan-priceoye-pb8fu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-g20", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "zte-blade-v60-smart": [
    seedColor("seed-zte-blade-v60-smart-black", "Black", "https://images.priceoye.pk/zte-blade-v60-smart-pakistan-priceoye-e4z6g-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-v60-smart", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-zte-blade-v60-smart-green", "Green", "https://images.priceoye.pk/zte-blade-v60-smart-pakistan-priceoye-2a985-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-v60-smart", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "nokia-g21": [
    seedColor("seed-nokia-g21-nordic-blue", "Nordic Blue", "https://images.priceoye.pk/nokia-g21-pakistan-priceoye-tfgtj-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-g21", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-nokia-g21-dusk", "Dusk", "https://images.priceoye.pk/nokia-g21-pakistan-priceoye-d6q3l-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/nokia/nokia-g21", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "zte-blade-a55": [
    seedColor("seed-zte-blade-a55-starry-black", "Starry Black", "https://images.priceoye.pk/zte-blade-a55-pakistan-priceoye-edqvd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-zte-blade-a55-sunset-orange", "Sunset Orange", "https://images.priceoye.pk/zte-blade-a55-pakistan-priceoye-jkjth-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-zte-blade-a55-water-blue", "Water Blue", "https://images.priceoye.pk/zte-blade-a55-pakistan-priceoye-szobt-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a55", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "zte-blade-a54": [
    seedColor("seed-zte-blade-a54-gray", "Gray", "https://images.priceoye.pk/zte-blade-a54-pakistan-priceoye-fqtfd-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a54", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-zte-blade-a54-blue", "Blue", "https://images.priceoye.pk/zte-blade-a54-pakistan-priceoye-trrd0-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a54", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-zte-blade-a54-lilac-purple", "Lilac Purple", "https://images.priceoye.pk/zte-blade-a54-pakistan-priceoye-9d2lk-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a54", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a34-5g": [
    seedColor("seed-samsung-galaxy-a34-5g-lime", "Lime", "https://images.priceoye.pk/samsung-galaxy-a34-pakistan-priceoye-0nbwm-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a34", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a34-5g-graphite", "Graphite", "https://images.priceoye.pk/samsung-galaxy-a34-pakistan-priceoye-l2mla-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a34", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a34-5g-violet", "Violet", "https://images.priceoye.pk/samsung-galaxy-a34-pakistan-priceoye-wr71j-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a34", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a34-5g-silver", "Silver", "https://images.priceoye.pk/samsung-galaxy-a34-pakistan-priceoye-jxqaw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a34", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "huawei-nova-9": [
    seedColor("seed-huawei-nova-9-starry-blue", "Starry Blue", "https://images.priceoye.pk/huawei-nova-9-pakistan-priceoye-se51z-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/huawei/huawei-nova-9", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-huawei-nova-9-crush-green", "Crush Green", "https://images.priceoye.pk/huawei-nova-9-pakistan-priceoye-bo353-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/huawei/huawei-nova-9", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-huawei-nova-9-black", "Black", "https://images.priceoye.pk/huawei-nova-9-pakistan-priceoye-ra05h-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/huawei/huawei-nova-9", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "zte-blade-a35": [
    seedColor("seed-zte-blade-a35-starry-black", "Starry Black", "https://images.priceoye.pk/zte-blade-a35-pakistan-priceoye-ccp8d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a35", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-zte-blade-a35-clover-green", "Clover Green", "https://images.priceoye.pk/zte-blade-a35-pakistan-priceoye-ze09d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/zte/zte-blade-a35", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "huawei-nova-10": [
    seedColor("seed-huawei-nova-10-black", "Black", "https://images.priceoye.pk/huawei-nova-10-pakistan-priceoye-de1yn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/huawei/huawei-nova-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-huawei-nova-10-green", "Green", "https://images.priceoye.pk/huawei-nova-10-pakistan-priceoye-2vbdw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/huawei/huawei-nova-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-huawei-nova-10-violet", "Violet", "https://images.priceoye.pk/huawei-nova-10-pakistan-priceoye-gn0zz-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/huawei/huawei-nova-10", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a73-5g": [
    seedColor("seed-samsung-galaxy-a73-5g-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a73-pakistan-priceoye-1obzl-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a73", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a73-5g-awesome-mint", "Awesome Mint", "https://images.priceoye.pk/samsung-galaxy-a73-pakistan-priceoye-ggmz9-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a73", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a73-5g-awesome-grey", "Awesome Grey", "https://images.priceoye.pk/samsung-galaxy-a73-pakistan-priceoye-zig0l-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a73", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a14": [
    seedColor("seed-samsung-galaxy-a14-light-green", "Light Green", "https://images.priceoye.pk/samsung-galaxy-a14-pakistan-priceoye-4akrs-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a14-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a14-pakistan-priceoye-zrr1d-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a14-silver", "Silver", "https://images.priceoye.pk/samsung-galaxy-a14-pakistan-priceoye-0pseu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a14", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a05": [
    seedColor("seed-samsung-galaxy-a05-light-green", "Light Green", "https://images.priceoye.pk/samsung-galaxy-a05-pakistan-priceoye-42za3-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a05-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a05-pakistan-priceoye-nu2yp-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a05-silver", "Silver", "https://images.priceoye.pk/samsung-galaxy-a05-pakistan-priceoye-tmli4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a05", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a24": [
    seedColor("seed-samsung-galaxy-a24-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a24-4g-pakistan-priceoye-ho2hu-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a24-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a24-light-green", "Light Green", "https://images.priceoye.pk/samsung-galaxy-a24-4g-pakistan-priceoye-f5uyw-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a24-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a24-silver", "Silver", "https://images.priceoye.pk/samsung-galaxy-a24-4g-pakistan-priceoye-1qpzg-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a24-4g", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a53-5g": [
    seedColor("seed-samsung-galaxy-a53-5g-awesome-peach", "Awesome Peach", "https://images.priceoye.pk/samsung-galaxy-a53-pakistan-priceoye-shd56-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a53", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a53-5g-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a53-pakistan-priceoye-sgd7m-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a53", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a53-5g-awesome-black", "Awesome Black", "https://images.priceoye.pk/samsung-galaxy-a53-pakistan-priceoye-ugb58-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a53", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a53-5g-awesome-blue", "Awesome Blue", "https://images.priceoye.pk/samsung-galaxy-a53-pakistan-priceoye-fq782-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a53", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a04s": [
    seedColor("seed-samsung-galaxy-a04s-copper", "Copper", "https://images.priceoye.pk/samsung-galaxy-a04s-pakistan-priceoye-wym3i-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a04s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a04s-black", "Black", "https://images.priceoye.pk/samsung-galaxy-a04s-pakistan-priceoye-51sdy-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a04s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a04s-white", "White", "https://images.priceoye.pk/samsung-galaxy-a04s-pakistan-priceoye-76okn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a04s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a04s-green", "Green", "https://images.priceoye.pk/samsung-galaxy-a04s-pakistan-priceoye-ni71u-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a04s", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a33-5g": [
    seedColor("seed-samsung-galaxy-a33-5g-awesome-black", "Awesome Black", "https://images.priceoye.pk/samsung-galaxy-a33-pakistan-priceoye-gwlkn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a33-5g-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a33-pakistan-priceoye-v2wa8-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a33-5g-awesome-blue", "Awesome Blue", "https://images.priceoye.pk/samsung-galaxy-a33-pakistan-priceoye-jivm4-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a33-5g-awesome-peach", "Awesome Peach", "https://images.priceoye.pk/samsung-galaxy-a33-pakistan-priceoye-5sgfn-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a33", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
  ],
  "samsung-galaxy-a23": [
    seedColor("seed-samsung-galaxy-a23-awesome-black", "Awesome Black", "https://images.priceoye.pk/samsung-galaxy-a23-pakistan-priceoye-rijqr-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a23", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "hero", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a23-awesome-blue", "Awesome Blue", "https://images.priceoye.pk/samsung-galaxy-a23-pakistan-priceoye-5n61w-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a23", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a23-awesome-white", "Awesome White", "https://images.priceoye.pk/samsung-galaxy-a23-pakistan-priceoye-owoel-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a23", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
    seedColor("seed-samsung-galaxy-a23-awesome-peach", "Awesome Peach", "https://images.priceoye.pk/samsung-galaxy-a23-pakistan-priceoye-rmtif-500x500.webp", "authorized-distributor", "https://priceoye.pk/mobiles/samsung/samsung-galaxy-a23", "PriceOye Pakistan Authorized Retail", "Verified direct HTTPS product studio cutout", "color-variant", "2026-12-14"),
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
