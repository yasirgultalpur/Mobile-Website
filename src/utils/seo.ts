import { imageMediaRepository } from '../services/imageMediaRepository';
import { Smartphone } from '../types/smartphone';
import { formatPkr, getPositivePrice, getPrimaryVariant, sanitizeImageUrl } from './formatters';

interface SeoPayload {
  title: string;
  description: string;
  path: string;
  robots?: string;
  ogType?: 'website' | 'product';
  image?: string;
  structuredData?: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/hero_smartphones_pakistan_1796114072853.webp';

function upsertMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrVal: string,
  content: string
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function resolveAbsoluteUrl(pathOrUrl?: string): string {
  const origin = window.location.origin;
  if (!pathOrUrl) return `${origin}${DEFAULT_OG_IMAGE_PATH}`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${normalized}`;
}

export function applySeo({
  title,
  description,
  path,
  robots = 'index, follow',
  ogType = 'website',
  image,
  structuredData,
}: SeoPayload) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonical = `${window.location.origin}${normalizedPath}`;
  const resolvedImage = resolveAbsoluteUrl(image ?? DEFAULT_OG_IMAGE_PATH);

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', robots);

  upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);

  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

  upsertCanonical(canonical);

  const existingScript = document.getElementById('structured-data') as HTMLScriptElement | null;
  if (structuredData) {
    let script = existingScript;
    if (!script) {
      script = document.createElement('script');
      script.id = 'structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  } else if (existingScript) {
    existingScript.remove();
  }
}

export function buildPhoneProductSchema(phone: Smartphone): Record<string, unknown> {
  const origin = window.location.origin;
  const productUrl = `${origin}/phones/${phone.slug}`;
  const safeImage =
    sanitizeImageUrl(phone.imageUrl) ?? imageMediaRepository.getPrimaryProductImageUrl(phone);
  const imageUrl = resolveAbsoluteUrl(safeImage ?? DEFAULT_OG_IMAGE_PATH);

  const offerEntries: Record<string, unknown>[] = [];
  const numericPrices: number[] = [];

  if (phone.variants.length > 0) {
    for (const variant of phone.variants) {
      numericPrices.push(variant.pricePkr);
      offerEntries.push({
        '@type': 'Offer',
        name: `${phone.brand} ${phone.model} (${variant.label} · ${phone.ptaStatus})`,
        price: variant.pricePkr,
        priceCurrency: 'PKR',
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        url: productUrl,
      });

      const nonPta = getPositivePrice(variant.nonPtaPricePkr);
      if (nonPta !== undefined) {
        numericPrices.push(nonPta);
        offerEntries.push({
          '@type': 'Offer',
          name: `${phone.brand} ${phone.model} (${variant.label} · Non-PTA Factory Unlocked)`,
          price: nonPta,
          priceCurrency: 'PKR',
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          url: productUrl,
        });
      }
    }
  } else {
    numericPrices.push(phone.pricePkr);
    offerEntries.push({
      '@type': 'Offer',
      name: `${phone.brand} ${phone.model} (${phone.ptaStatus})`,
      price: phone.pricePkr,
      priceCurrency: 'PKR',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: productUrl,
    });

    const nonPta = getPositivePrice(phone.nonPtaPricePkr);
    if (nonPta !== undefined) {
      numericPrices.push(nonPta);
      offerEntries.push({
        '@type': 'Offer',
        name: `${phone.brand} ${phone.model} (Non-PTA Factory Unlocked)`,
        price: nonPta,
        priceCurrency: 'PKR',
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        url: productUrl,
      });
    }
  }

  const offersField =
    offerEntries.length > 1
      ? {
          '@type': 'AggregateOffer',
          lowPrice: Math.min(...numericPrices),
          highPrice: Math.max(...numericPrices),
          priceCurrency: 'PKR',
          offerCount: offerEntries.length,
          offers: offerEntries,
        }
      : offerEntries[0];

  const productNode: Record<string, unknown> = {
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: `${phone.brand} ${phone.model}`,
    model: phone.model,
    sku: phone.id,
    category: 'Smartphones',
    url: productUrl,
    image: imageUrl,
    brand: {
      '@type': 'Brand',
      name: phone.brand,
    },
    releaseDate: phone.releaseDate,
    color: phone.colors.map((c) => c.name),
    description: phone.summary,
    offers: offersField,
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Display',
        value: `${phone.specs.display.sizeInches}" ${phone.specs.display.type}, ${phone.specs.display.resolution}, ${phone.specs.display.refreshRateHz}Hz`,
      },
      {
        '@type': 'PropertyValue',
        name: 'Processor',
        value: phone.specs.performance.chipset,
      },
      {
        '@type': 'PropertyValue',
        name: 'Operating System',
        value: phone.specs.performance.os,
      },
      {
        '@type': 'PropertyValue',
        name: 'RAM & Storage',
        value: `${phone.specs.memory.ramOptionsGb.join('/')} GB RAM · ${phone.specs.memory.storageOptionsGb.join('/')} GB (${phone.specs.memory.storageType})`,
      },
      {
        '@type': 'PropertyValue',
        name: 'Rear Camera',
        value: phone.specs.camera.rearSetup,
      },
      {
        '@type': 'PropertyValue',
        name: 'Front Camera',
        value: phone.specs.camera.frontDetails,
      },
      {
        '@type': 'PropertyValue',
        name: 'Battery & Charging',
        value: `${phone.specs.battery.capacityMah} mAh · ${phone.specs.battery.wiredChargingW}W Wired`,
      },
      {
        '@type': 'PropertyValue',
        name: 'Network Support',
        value: phone.specs.connectivity.network,
      },
      {
        '@type': 'PropertyValue',
        name: 'PTA Status',
        value: phone.ptaStatus,
      },
      {
        '@type': 'PropertyValue',
        name: 'Warranty',
        value: phone.warranty,
      },
    ],
  };

  const breadcrumbNode: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${origin}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: phone.brand,
        item: `${origin}/brand/${phone.brandSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${phone.brand} ${phone.model}`,
        item: productUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [productNode, breadcrumbNode],
  };
}

export function buildCollectionSchema(
  name: string,
  description: string,
  path: string,
  brandName?: string
): Record<string, unknown> {
  const origin = window.location.origin;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `${origin}${normalizedPath}`;

  const itemListElement: Record<string, unknown>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: brandName ? `${brandName} Smartphones` : 'All Smartphones',
      item: pageUrl,
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name,
        description,
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement,
      },
    ],
  };
}

export function buildCompareSeo(comparedPhones: Smartphone[]) {
  if (comparedPhones.length >= 2) {
    const names = comparedPhones.map((p) => `${p.brand} ${p.model}`).join(' vs ');
    const priceSummary = comparedPhones
      .map((p) => `${p.model} (${formatPkr(getPrimaryVariant(p)?.pricePkr ?? p.pricePkr)})`)
      .join(' vs ');
    return {
      title: `${names} – Specs & PKR Price Comparison | Specora`,
      description: `Compare ${priceSummary} side by side across display, chipset, camera sensors, battery, charging speed, and PTA approval status in Pakistan.`,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${names} Comparison`,
        description: `Side-by-side smartphone specifications and PKR price comparison for ${names}.`,
      } as Record<string, unknown>,
    };
  }

  return {
    title: 'Compare Smartphone Specs & Prices – Specora',
    description:
      'Compare up to 3 smartphones side by side across display, chipset, camera, battery endurance, PTA approval, and verified PKR pricing on Specora.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Compare Smartphones',
      description:
        'Side-by-side smartphone specifications and verified PKR pricing comparison matrix.',
    } as Record<string, unknown>,
  };
}

export function buildPhoneSeoTitle(phone: Smartphone): string {
  const price = getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr;
  return `${phone.brand} ${phone.model} Price in Pakistan (${formatPkr(price)}) & Specs | Specora`;
}

export function buildPhoneSeoDescription(phone: Smartphone): string {
  const price = getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr;
  const nonPta = getPositivePrice(
    getPrimaryVariant(phone)?.nonPtaPricePkr ?? phone.nonPtaPricePkr
  );
  const nonPtaFragment = nonPta !== undefined ? ` (Non-PTA ${formatPkr(nonPta)})` : '';
  return `${phone.brand} ${phone.model} ${phone.ptaStatus} price in Pakistan is ${formatPkr(price)}${nonPtaFragment}. Full specs: ${phone.specs.display.sizeInches}" ${phone.specs.display.refreshRateHz}Hz display, ${phone.specs.performance.chipset}, ${phone.specs.camera.mainMp}MP camera & ${phone.specs.battery.capacityMah}mAh battery.`;
}
