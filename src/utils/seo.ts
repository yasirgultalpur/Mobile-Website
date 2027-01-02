import { getBrandMeta } from '../data/brands';
import { imageMediaRepository } from '../services/imageMediaRepository';
import { MarketDeviceCondition, MarketPriceRangeEntry } from '../types/marketPrice';
import {
  BrandLandingSlug,
  BrandSlug,
  DeviceCondition,
  Smartphone,
  UpcomingPhone,
} from '../types/smartphone';
import {
  formatPkr,
  formatPriceRangePkr,
  getPositivePrice,
  getPrimaryVariant,
  sanitizeImageUrl,
} from './formatters';
import {
  PhoneFaqItem,
  buildPhoneFaqs,
  getPhoneDisplayName,
  getPhoneSeoDisplayName,
  getPublicPhoneSummary,
  getPublicPhoneWarranty,
  groupMarketRangesByCategory,
  isImportedSeoModel,
  isPtaEligibleBrand,
  matchesBrandLandingFilter,
} from './ptaPolicy';

interface SeoPayload {
  title: string;
  description: string;
  path: string;
  robots?: string;
  ogType?: 'website' | 'product';
  image?: string;
  omitImage?: boolean;
  structuredData?: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE_PATH = '/og-dialspecs.jpg';
const FALLBACK_ORIGIN = 'https://dialspecs.com';

export const IMAGE_REMOVAL_TEST_SLUGS = new Set<string>(['oneplus-13', 'oneplus-12r']);

export function isImageRemovalTestSlug(slug: string): boolean {
  return IMAGE_REMOVAL_TEST_SLUGS.has(slug.trim().toLowerCase());
}

function getOrigin(): string {
  return FALLBACK_ORIGIN;
}

export function normalizeCompareSlugs(slugs: string[]): string[] {
  const unique = Array.from(
    new Set(
      slugs
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    )
  ).slice(0, 3);
  return unique.sort((a, b) => a.localeCompare(b));
}

export function buildCanonicalComparePath(slugs: string[]): string {
  const sorted = normalizeCompareSlugs(slugs);
  if (sorted.length >= 2) {
    return `/compare/${sorted.join('-vs-')}`;
  }
  return '/compare';
}

export function resolveComparePhonesForSeo(
  rawSlugs: string[] | undefined,
  allPhones: Smartphone[]
): {
  phones: Smartphone[];
  isValidRoute: boolean;
  canonicalPath: string;
} {
  if (!rawSlugs || rawSlugs.length === 0) {
    return { phones: [], isValidRoute: true, canonicalPath: '/compare' };
  }

  const trimmed = rawSlugs.map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (trimmed.length < 2 || trimmed.length > 3) {
    return { phones: [], isValidRoute: false, canonicalPath: '/compare' };
  }

  const uniqueSlugs = Array.from(new Set(trimmed));
  if (uniqueSlugs.length < 2) {
    return { phones: [], isValidRoute: false, canonicalPath: '/compare' };
  }

  const resolved: Smartphone[] = [];
  for (const slug of uniqueSlugs) {
    const match = allPhones.find((p) => p.slug === slug);
    if (!match) {
      return { phones: [], isValidRoute: false, canonicalPath: '/compare' };
    }
    resolved.push(match);
  }

  const sortedPhones = [...resolved].sort((a, b) => a.slug.localeCompare(b.slug));
  return {
    phones: sortedPhones,
    isValidRoute: true,
    canonicalPath: `/compare/${sortedPhones.map((p) => p.slug).join('-vs-')}`,
  };
}

function getPhoneItemConditionSchema(condition?: DeviceCondition): string | undefined {
  if (condition === 'official-new') return 'https://schema.org/NewCondition';
  if (condition === 'imported-like-new' || condition === 'used') {
    return 'https://schema.org/UsedCondition';
  }
  return undefined;
}

function getMarketRangeItemConditionSchema(condition: MarketDeviceCondition): string | undefined {
  if (condition === 'Sealed / Box-Pack') return 'https://schema.org/NewCondition';
  if (condition === 'Fresh / Like-New' || condition === 'Used' || condition === 'Kit Only') {
    return 'https://schema.org/UsedCondition';
  }
  return undefined;
}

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

function removeMeta(selector: string) {
  document.querySelectorAll(selector).forEach((el) => el.remove());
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
  const origin = getOrigin();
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
  omitImage = false,
  structuredData,
}: SeoPayload) {
  const origin = getOrigin();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonical = `${origin}${normalizedPath}`;

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', robots);

  upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'DialSpecs');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);

  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  if (omitImage) {
    removeMeta('meta[property="og:image"]');
    removeMeta('meta[property="og:image:width"]');
    removeMeta('meta[property="og:image:height"]');
    removeMeta('meta[property="og:image:alt"]');
    removeMeta('meta[name="twitter:image"]');
  } else {
    const resolvedImage = resolveAbsoluteUrl(image ?? DEFAULT_OG_IMAGE_PATH);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
    upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', 'DialSpecs – Explore Technology.');
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);
  }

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

export function buildHomeSchema(): Record<string, unknown> {
  const origin = getOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: 'DialSpecs',
        url: `${origin}/`,
        logo: resolveAbsoluteUrl('/pwa-512x512.png'),
        description:
          'DialSpecs – Explore Technology. Pakistan-focused smartphone specification index, PKR market price references, and device comparisons.',
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'DialSpecs',
        url: `${origin}/`,
        publisher: {
          '@id': `${origin}/#organization`,
        },
        description:
          'Explore Technology. Smartphone specifications, Pakistani market prices (PKR), and side-by-side comparisons.',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/phones?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildPhoneProductSchema(
  phone: Smartphone,
  marketRanges: MarketPriceRangeEntry[] = [],
  overrideFaqs?: PhoneFaqItem[]
): Record<string, unknown> {
  const origin = getOrigin();
  const productUrl = `${origin}/phones/${phone.slug}`;
  const displayName = getPhoneDisplayName(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const omitImage = isImageRemovalTestSlug(phone.slug);
  const safeImage = omitImage
    ? undefined
    : sanitizeImageUrl(phone.imageUrl) ?? imageMediaRepository.getPrimaryProductImageUrl(phone);
  const imageUrl = omitImage ? undefined : resolveAbsoluteUrl(safeImage ?? DEFAULT_OG_IMAGE_PATH);

  const phoneItemCondition = getPhoneItemConditionSchema(phone.condition);

  const offerEntries: Record<string, unknown>[] = [];
  const numericPrices: number[] = [];

  if (ptaEligible && marketRanges.length > 0) {
    for (const entry of marketRanges) {
      numericPrices.push(entry.minPricePkr, entry.maxPricePkr);
      const entryCondition = getMarketRangeItemConditionSchema(entry.condition);
      const pricePayload =
        entry.minPricePkr === entry.maxPricePkr
          ? { price: entry.minPricePkr }
          : {
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: entry.minPricePkr,
                maxPrice: entry.maxPricePkr,
                priceCurrency: 'PKR',
              },
            };

      offerEntries.push({
        '@type': 'Offer',
        name: `${displayName} (${entry.variantLabel} · ${entry.approvalCategory} · ${entry.condition})`,
        ...pricePayload,
        priceCurrency: 'PKR',
        url: productUrl,
        ...(entryCondition ? { itemCondition: entryCondition } : {}),
      });
    }
  } else {
    if (phone.variants.length > 0) {
      for (const variant of phone.variants) {
        const price = getPositivePrice(variant.pricePkr);
        if (price !== undefined) {
          numericPrices.push(price);
          offerEntries.push({
            '@type': 'Offer',
            name: ptaEligible
              ? `${displayName} (${variant.label} · ${phone.ptaStatus})`
              : `${displayName} (${variant.label})`,
            price,
            priceCurrency: 'PKR',
            url: productUrl,
            ...(phoneItemCondition ? { itemCondition: phoneItemCondition } : {}),
          });
        }

        if (ptaEligible) {
          const nonPta = getPositivePrice(variant.nonPtaPricePkr);
          if (nonPta !== undefined) {
            numericPrices.push(nonPta);
            offerEntries.push({
              '@type': 'Offer',
              name: `${displayName} (${variant.label} · Non-PTA Factory Unlocked)`,
              price: nonPta,
              priceCurrency: 'PKR',
              url: productUrl,
              ...(phoneItemCondition ? { itemCondition: phoneItemCondition } : {}),
            });
          }
        }
      }
    } else {
      const basePrice = getPositivePrice(phone.pricePkr);
      if (basePrice !== undefined) {
        numericPrices.push(basePrice);
        offerEntries.push({
          '@type': 'Offer',
          name: ptaEligible ? `${displayName} (${phone.ptaStatus})` : displayName,
          price: basePrice,
          priceCurrency: 'PKR',
          url: productUrl,
          ...(phoneItemCondition ? { itemCondition: phoneItemCondition } : {}),
        });
      }

      if (ptaEligible) {
        const nonPta = getPositivePrice(phone.nonPtaPricePkr);
        if (nonPta !== undefined) {
          numericPrices.push(nonPta);
          offerEntries.push({
            '@type': 'Offer',
            name: `${displayName} (Non-PTA Factory Unlocked)`,
            price: nonPta,
            priceCurrency: 'PKR',
            url: productUrl,
            ...(phoneItemCondition ? { itemCondition: phoneItemCondition } : {}),
          });
        }
      }
    }

    const likeNewPrice = getPositivePrice(phone.likeNewPricePkr);
    if (likeNewPrice !== undefined) {
      numericPrices.push(likeNewPrice);
      offerEntries.push({
        '@type': 'Offer',
        name: `${displayName} (Imported / Like-New Market)`,
        price: likeNewPrice,
        priceCurrency: 'PKR',
        url: productUrl,
        itemCondition: 'https://schema.org/UsedCondition',
      });
    }

    const usedPrice = getPositivePrice(phone.usedPricePkr);
    if (usedPrice !== undefined) {
      numericPrices.push(usedPrice);
      offerEntries.push({
        '@type': 'Offer',
        name: `${displayName} (Used Market Estimate)`,
        price: usedPrice,
        priceCurrency: 'PKR',
        url: productUrl,
        itemCondition: 'https://schema.org/UsedCondition',
      });
    }
  }

  const hasSingleRangeEntry =
    offerEntries.length === 1 &&
    ptaEligible &&
    marketRanges.length === 1 &&
    marketRanges[0].minPricePkr < marketRanges[0].maxPricePkr;

  const offersField =
    offerEntries.length > 1 || hasSingleRangeEntry
      ? {
          '@type': 'AggregateOffer',
          lowPrice: Math.min(...numericPrices),
          highPrice: Math.max(...numericPrices),
          priceCurrency: 'PKR',
          offerCount: offerEntries.length,
          url: productUrl,
          offers: offerEntries,
        }
      : offerEntries[0];

  const additionalProperty: Record<string, unknown>[] = [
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
  ];

  if (ptaEligible) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'PTA Status',
      value: phone.ptaStatus,
    });
  }

  additionalProperty.push({
    '@type': 'PropertyValue',
    name: 'Warranty',
    value: getPublicPhoneWarranty(phone),
  });

  const productNode: Record<string, unknown> = {
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: displayName,
    model: phone.model,
    sku: phone.id,
    category: 'Smartphones',
    url: productUrl,
    ...(imageUrl ? { image: imageUrl } : {}),
    brand: {
      '@type': 'Brand',
      name: phone.brand,
    },
    releaseDate: phone.releaseDate,
    color: phone.colors.map((c) => c.name),
    description: getPublicPhoneSummary(phone),
    ...(offersField ? { offers: offersField } : {}),
    additionalProperty,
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
        name: displayName,
        item: productUrl,
      },
    ],
  };

  const faqs = overrideFaqs ?? buildPhoneFaqs(phone, marketRanges);
  const faqNode: Record<string, unknown> | null =
    faqs.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return {
    '@context': 'https://schema.org',
    '@graph': faqNode
      ? [productNode, breadcrumbNode, faqNode]
      : [productNode, breadcrumbNode],
  };
}

export function buildCollectionSchema(
  name: string,
  description: string,
  path: string,
  brandName?: string,
  items: Smartphone[] = [],
  startPosition = 1
): Record<string, unknown> {
  const origin = getOrigin();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `${origin}${normalizedPath}`;
  const hasItemList = items.length > 0;
  const itemListId = `${pageUrl}#itemlist`;

  const breadcrumbItems: Record<string, unknown>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
  ];

  if (brandName) {
    breadcrumbItems.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'All Smartphones',
        item: `${origin}/phones`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${brandName} Smartphones`,
        item: pageUrl,
      }
    );
  } else {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'All Smartphones',
      item: pageUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'CollectionPage',
      name,
      description,
      url: pageUrl,
      ...(hasItemList ? { mainEntity: { '@id': itemListId } } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (hasItemList) {
    graph.push({
      '@type': 'ItemList',
      '@id': itemListId,
      name: brandName ? `${brandName} Smartphones in Pakistan` : 'All Smartphones in Pakistan',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      itemListElement: items.map((phone, index) => ({
        '@type': 'ListItem',
        position: startPosition + index,
        name: getPhoneDisplayName(phone),
        url: `${origin}/phones/${phone.slug}`,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildGuideSchema(params: {
  title: string;
  description: string;
  path: string;
  breadcrumbName: string;
  phones: Smartphone[];
  faqs: PhoneFaqItem[];
}): Record<string, unknown> {
  const origin = getOrigin();
  const normalizedPath = params.path.startsWith('/') ? params.path : `/${params.path}`;
  const pageUrl = `${origin}${normalizedPath}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'CollectionPage',
      name: params.title,
      description: params.description,
      url: pageUrl,
    },
    {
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
          name: 'Guides & Best Phones',
          item: `${origin}/phones`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: params.breadcrumbName,
          item: pageUrl,
        },
      ],
    },
  ];

  if (params.phones.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: params.breadcrumbName,
      itemListElement: params.phones.slice(0, 12).map((phone, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: getPhoneDisplayName(phone),
        url: `${origin}/phones/${phone.slug}`,
      })),
    });
  }

  if (params.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: params.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function shortenCompareModelName(phone: Smartphone): string {
  const raw = phone.model.trim();
  const brand = phone.brand.trim();
  // Strip duplicated brand prefix (e.g. "Samsung Samsung Galaxy S25 Ultra" or "Apple iPhone 16 Pro Max")
  const brandRegex = new RegExp(`^${brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+`, 'i');
  let short = raw.replace(brandRegex, '').trim();
  if (brand.toLowerCase() === 'samsung' && /^galaxy\s/i.test(short)) {
    return short;
  }
  if (brand.toLowerCase() === 'apple' && /^iphone\s/i.test(short)) {
    return short;
  }
  if (brand.toLowerCase() === 'google pixel' && /^pixel\s/i.test(short)) {
    return short;
  }
  if (brand.toLowerCase() === 'redmi' && /^redmi\s/i.test(short)) {
    return short;
  }
  if (brand.toLowerCase() === 'poco' && /^poco\s/i.test(short)) {
    return short;
  }
  if (brand.toLowerCase() === 'tecno' && /^camon\s/i.test(short)) {
    return short;
  }
  if (brand.toLowerCase() === 'nothing' && /^nothing\s/i.test(short)) {
    return short.replace(/^nothing\s+/i, '');
  }
  if (short.toLowerCase().startsWith(brand.toLowerCase())) {
    return short;
  }
  return getPhoneDisplayName(phone);
}

export function buildCompactCompareTitle(comparedPhones: Smartphone[]): string {
  const shortNames = comparedPhones.map(shortenCompareModelName).join(' vs ');
  const candidates = [
    `${shortNames} – Specs & Price | DialSpecs`,
    `${shortNames} | DialSpecs`,
    `${shortNames} Comparison`,
    shortNames,
  ];
  for (const candidate of candidates) {
    if (candidate.length < 60) return candidate;
  }
  return shortNames.slice(0, 59).trimEnd();
}

export function buildCompareSeo(comparedPhones: Smartphone[], canonicalPath = '/compare') {
  const origin = getOrigin();
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const pageUrl = `${origin}${normalizedPath}`;

  if (comparedPhones.length >= 2) {
    const ordered = [...comparedPhones].sort((a, b) => a.slug.localeCompare(b.slug));
    const names = ordered.map((p) => getPhoneDisplayName(p)).join(' vs ');
    const priceSummary = ordered
      .map((p) => `${p.model} (${formatPkr(getPrimaryVariant(p)?.pricePkr ?? p.pricePkr)})`)
      .join(' vs ');
    const allPtaEligible = ordered.every((p) => isPtaEligibleBrand(p.brandSlug));
    return {
      title: buildCompactCompareTitle(ordered),
      description: allPtaEligible
        ? `Compare ${priceSummary} side by side across display, chipset, camera sensors, battery, charging speed, and PTA approval status in Pakistan.`
        : `Compare ${priceSummary} side by side across display, chipset, camera sensors, battery, charging speed, and PKR pricing in Pakistan.`,
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: `${names} Comparison`,
            url: pageUrl,
            description: `Side-by-side smartphone specifications and PKR price comparison for ${names}.`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Compare Phones', item: `${origin}/compare` },
              { '@type': 'ListItem', position: 3, name: names, item: pageUrl },
            ],
          },
        ],
      } as Record<string, unknown>,
    };
  }

  return {
    title: 'Compare Mobile Specs & Prices in Pakistan | DialSpecs',
    description:
      'Compare up to 3 smartphones side by side across display, chipset, camera, battery endurance, and PKR pricing in Pakistan on DialSpecs.',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: 'Compare Smartphones',
          url: `${origin}/compare`,
          description:
            'Side-by-side smartphone specifications and Pakistani market price comparison.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Compare Phones', item: `${origin}/compare` },
          ],
        },
      ],
    } as Record<string, unknown>,
  };
}

const IMPORTED_BRAND_SEO_TITLES: Partial<Record<BrandLandingSlug, string>> = {
  'google-pixel': 'Google Pixel Prices in Pakistan – PTA & Non-PTA',
  apple: 'Apple iPhone Prices in Pakistan – PTA & Non-PTA',
  'samsung-flagships': 'Samsung Flagships Price in Pakistan 2026',
  oneplus: 'OnePlus Prices in Pakistan 2026 – PTA & Non-PTA',
  motorola: 'Motorola Prices in Pakistan 2026 – PTA & Non-PTA',
  iqoo: 'iQOO Prices in Pakistan 2026 – PTA & Non-PTA',
};

function pickConciseTitle(candidates: string[], fallback: string): string {
  for (const candidate of candidates) {
    if (candidate.length <= 60) return candidate;
  }
  return fallback;
}

export function buildPhoneSeoTitle(
  phone: Smartphone,
  _marketRanges: MarketPriceRangeEntry[] = []
): string {
  const seoName = getPhoneSeoDisplayName(phone);

  // Local Pakistani brands, other brands, and non-flagship Samsung models
  // never receive PTA Approved, Non-PTA, or CPID labels in SEO titles.
  if (!isImportedSeoModel(phone)) {
    return pickConciseTitle(
      [
        `${seoName} Price in Pakistan 2026 & Specs | DialSpecs`,
        `${seoName} Price in Pakistan 2026 | DialSpecs`,
        `${seoName} Price in Pakistan 2026`,
        `${seoName} Price in Pakistan`,
      ],
      `${seoName} Price in Pakistan`
    );
  }

  return pickConciseTitle(
    [
      `${seoName} Price in Pakistan 2026 – PTA & Non-PTA`,
      `${seoName} Price in Pakistan – PTA & Non-PTA`,
      `${seoName} Price in Pakistan 2026 | DialSpecs`,
      `${seoName} Price in Pakistan & PTA`,
      `${seoName} Price in Pakistan`,
    ],
    `${seoName} Price in Pakistan`
  );
}

export function buildPhoneSeoDescription(
  phone: Smartphone,
  marketRanges: MarketPriceRangeEntry[] = []
): string {
  const displayName = getPhoneSeoDisplayName(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const primaryVariant = getPrimaryVariant(phone);
  const price = getPositivePrice(primaryVariant?.pricePkr ?? phone.pricePkr);

  if (!ptaEligible) {
    const ramText = phone.specs.memory.ramOptionsGb.join('/');
    const storageText = phone.specs.memory.storageOptionsGb.join('/');
    const priceFragment = price !== undefined ? ` (${formatPkr(price)})` : '';
    return `Check ${displayName} price in Pakistan${priceFragment}, ${ramText}GB RAM, ${storageText}GB storage, ${phone.specs.display.sizeInches}" ${phone.specs.display.refreshRateHz}Hz display, ${phone.specs.camera.mainMp}MP camera, and ${phone.specs.battery.capacityMah}mAh battery on DialSpecs.`;
  }

  const groups = groupMarketRangesByCategory(marketRanges);
  if (groups.length > 0) {
    const catNames = groups.map((g) => g.category).join(', ');
    const minPkr = Math.min(...groups.map((g) => g.minPricePkr));
    const maxPkr = Math.max(...groups.map((g) => g.maxPricePkr));
    return `Check ${displayName} price in Pakistan (${formatPriceRangePkr(minPkr, maxPkr)}), specifications, RAM and storage variants, ${phone.specs.camera.mainMp}MP camera, ${phone.specs.battery.capacityMah}mAh battery, and ${catNames} listed price options on DialSpecs.`;
  }

  const nonPta = getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr);
  const nonPtaFragment = nonPta !== undefined ? ` and Non-PTA (${formatPkr(nonPta)})` : '';
  const priceText = price !== undefined ? formatPkr(price) : 'PKR market pricing';
  return `Check ${displayName} ${phone.ptaStatus} price in Pakistan (${priceText})${nonPtaFragment}. Full specs: ${phone.specs.display.sizeInches}" ${phone.specs.display.refreshRateHz}Hz display, ${phone.specs.performance.chipset}, ${phone.specs.camera.mainMp}MP camera & ${phone.specs.battery.capacityMah}mAh battery on DialSpecs.`;
}

export function resolveCatalogListingSeo(params: {
  brandSlug?: BrandLandingSlug | 'all';
  brandName?: string;
  query?: string;
  budget?: string;
  network?: string;
  pta?: string;
  ram?: string;
  feature?: string;
  sort?: string;
  pageNumber?: number;
  phones: Smartphone[];
  isViaCatalogBrandQuery?: boolean;
  pageSize?: number;
}): {
  title: string;
  description: string;
  path: string;
  robots: string;
  structuredData: Record<string, unknown>;
} {
  const pageSize = params.pageSize ?? 24;
  const effectiveBrand =
    params.brandSlug && params.brandSlug !== 'all' ? params.brandSlug : undefined;
  const basePath = effectiveBrand ? `/brand/${effectiveBrand}` : '/phones';

  const hasSearchQuery = Boolean(params.query?.trim());
  const hasFacetFilters = Boolean(
    (params.budget && params.budget !== 'all') ||
      (params.network && params.network !== 'all') ||
      (params.pta && params.pta !== 'all') ||
      (params.ram && params.ram !== 'all') ||
      (params.feature && params.feature !== 'all') ||
      (params.sort && params.sort !== 'popular')
  );

  const matchingPhones = effectiveBrand
    ? params.phones.filter((p) => matchesBrandLandingFilter(p, effectiveBrand))
    : params.phones;

  const totalPages = Math.max(1, Math.ceil(matchingPhones.length / pageSize));
  const requestedPage = Math.max(1, params.pageNumber ?? 1);
  const isCleanView = !hasSearchQuery && !hasFacetFilters && !params.isViaCatalogBrandQuery;
  const isOutOfRangePage = requestedPage > totalPages;
  const isPaginatedValid = isCleanView && requestedPage >= 2 && !isOutOfRangePage;

  const path = isPaginatedValid ? `${basePath}?page=${requestedPage}` : basePath;
  const robots = isCleanView && !isOutOfRangePage ? 'index, follow' : 'noindex, follow';
  const startIndex = isPaginatedValid ? (requestedPage - 1) * pageSize : 0;
  const pageSlice = matchingPhones.slice(startIndex, startIndex + pageSize);
  const startPosition = startIndex + 1;
  const pageSuffix = isPaginatedValid ? ` (Page ${requestedPage})` : '';

  if (effectiveBrand) {
    const name = params.brandName ?? 'Smartphones';
    const importedBaseTitle = IMPORTED_BRAND_SEO_TITLES[effectiveBrand];

    let title: string;
    let description: string;

    if (effectiveBrand === 'samsung') {
      title = pickConciseTitle(
        [
          `Samsung Mobile Prices in Pakistan 2026${pageSuffix} | DialSpecs`,
          `Samsung Prices in Pakistan 2026${pageSuffix} | DialSpecs`,
        ],
        `Samsung Prices in Pakistan 2026${pageSuffix}`
      );
      description = isPaginatedValid
        ? `Explore Technology with DialSpecs. Browse page ${requestedPage} of all Samsung smartphone prices in Pakistan 2026 across Galaxy S, Galaxy Z Fold/Flip, Galaxy A, and Galaxy M series.`
        : 'Explore Technology with DialSpecs. Browse all 2026 Samsung mobile prices in Pakistan across Galaxy S, Galaxy Z Fold/Flip, Galaxy A, and Galaxy M series with complete specifications.';
    } else if (effectiveBrand === 'samsung-flagships') {
      title = pickConciseTitle(
        [
          `${importedBaseTitle}${pageSuffix} – PTA | DialSpecs`,
          `${importedBaseTitle}${pageSuffix} | DialSpecs`,
        ],
        `${importedBaseTitle}${pageSuffix}`
      );
      description = isPaginatedValid
        ? `Explore page ${requestedPage} of Samsung flagship mobile prices in Pakistan 2026 across Galaxy S and Galaxy Z Fold/Flip series, with PTA Approved, Non-PTA, and CPID listed price tiers on DialSpecs.`
        : 'Explore Samsung flagship mobile prices in Pakistan 2026 across Galaxy S and Galaxy Z Fold/Flip series, with PTA Approved, Non-PTA, and CPID listed price tiers and full specifications on DialSpecs.';
    } else if (importedBaseTitle) {
      title = pickConciseTitle(
        [
          `${importedBaseTitle}${pageSuffix} | DialSpecs`,
          `${importedBaseTitle}${pageSuffix}`,
        ],
        `${importedBaseTitle}${pageSuffix}`
      );
      description = isPaginatedValid
        ? `Explore Technology with DialSpecs. Browse page ${requestedPage} of ${name} smartphone specifications, 2026 PKR prices, cameras, displays, and processors in Pakistan.`
        : `Explore Technology with DialSpecs. Browse ${name} smartphone specifications, 2026 PKR prices, cameras, displays, and processors in Pakistan.`;
    } else {
      title = pickConciseTitle(
        [
          `${name} Mobile Prices in Pakistan 2026${pageSuffix} | DialSpecs`,
          `${name} Prices in Pakistan 2026${pageSuffix} | DialSpecs`,
          `${name} Mobile Prices in Pakistan 2026${pageSuffix}`,
        ],
        `${name} Prices in Pakistan 2026${pageSuffix}`
      );
      description = isPaginatedValid
        ? `Explore Technology with DialSpecs. Browse page ${requestedPage} of ${name} smartphone specifications, 2026 PKR prices, cameras, displays, and processors in Pakistan.`
        : `Explore Technology with DialSpecs. Browse ${name} smartphone specifications, 2026 PKR prices, cameras, displays, and processors in Pakistan.`;
    }

    return {
      title,
      description,
      path,
      robots,
      structuredData: buildCollectionSchema(
        title,
        description,
        path,
        name,
        pageSlice,
        startPosition
      ),
    };
  }

  const title = pickConciseTitle(
    [
      `Mobile Prices in Pakistan 2026 & Specs${pageSuffix} | DialSpecs`,
      `Mobile Prices in Pakistan 2026${pageSuffix} | DialSpecs`,
    ],
    `Mobile Prices in Pakistan 2026${pageSuffix}`
  );
  const description = isPaginatedValid
    ? `DialSpecs – Explore Technology. Page ${requestedPage} of smartphone specifications, 2026 PKR market prices, cameras, and battery life across leading mobile brands.`
    : 'DialSpecs – Explore Technology. Filter and compare smartphone specifications, 2026 PKR market prices, cameras, and battery life across leading mobile brands.';

  return {
    title,
    description,
    path,
    robots,
    structuredData: buildCollectionSchema(
      title,
      description,
      path,
      undefined,
      pageSlice,
      startPosition
    ),
  };
}

export function isImportedUpcomingPhone(
  phone: Pick<UpcomingPhone, 'brandSlug' | 'model' | 'isSamsungFlagship'>
): boolean {
  return (
    isImportedSeoModel({ brandSlug: phone.brandSlug, model: phone.model }) ||
    (phone.brandSlug === 'samsung' && phone.isSamsungFlagship === true)
  );
}

export function resolveUpcomingSeoYear(
  phone: Pick<UpcomingPhone, 'expectedLaunch' | 'internalResearch'>
): string {
  const launchMatch = phone.expectedLaunch.match(/\b(20\d{2})\b/);
  if (launchMatch?.[1]) {
    return launchMatch[1];
  }
  const baseText = `${phone.internalResearch.basedOnModel ?? ''} ${phone.internalResearch.verificationNote ?? ''}`;
  const baseMatch = baseText.match(/\b(20\d{2})\b/);
  if (baseMatch?.[1]) {
    const parsedYear = Number.parseInt(baseMatch[1], 10);
    return String(parsedYear + 1);
  }
  return '2027';
}

const FORBIDDEN_UPCOMING_TITLE_WORDS =
  /\b(upcoming|expected|rumored|rumoured|leaked|predicted|announced|estimated|coming soon|launch)\b/gi;

function hasUpcomingPkrPrice(phone: UpcomingPhone): boolean {
  if (phone.trialDossier) {
    return Boolean(phone.trialDossier.priceOutlook.amountPkr?.trim());
  }
  if (phone.priceCalculation?.amountPkr?.trim()) {
    return true;
  }
  if (phone.pakistanPriceStatus === 'Not Announced') return false;
  const raw = phone.expectedPriceRangePkr?.trim() ?? '';
  return Boolean(raw) && !/^not available yet/i.test(raw);
}

function clampMetaDescription(text: string, maxLen = 160): string {
  const cleaned = text.replace(/\s{2,}/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastBreak = Math.max(sliced.lastIndexOf('. '), sliced.lastIndexOf(', '), sliced.lastIndexOf(' '));
  const cut = lastBreak > maxLen * 0.65 ? sliced.slice(0, lastBreak) : sliced;
  return `${cut.replace(/[,;:\s\-–]+$/, '')}.`;
}

function hasUpcomingNonPtaFigure(phone: UpcomingPhone): boolean {
  if (phone.trialDossier || phone.priceCalculation) {
    return false;
  }
  if (
    phone.expectedNonPtaPriceRangePkr &&
    /\bRs\.?\s*[\d,]+/i.test(phone.expectedNonPtaPriceRangePkr)
  ) {
    return true;
  }
  const raw = phone.expectedPriceRangePkr ?? '';
  return (
    /\bRs\.?\s*[\d,]+\s*(?:[–-]\s*[\d,]+\+?)?\s*Non-PTA\b/i.test(raw) ||
    /\bNon-PTA[^/]*\bRs\.?\s*[\d,]+/i.test(raw)
  );
}

export function buildUpcomingPhoneSeoTitle(phone: UpcomingPhone): string {
  const rawName = getPhoneSeoDisplayName({
    brand: phone.brand,
    brandSlug: phone.brandSlug,
    model: phone.model,
  });
  const seoName = rawName
    .replace(FORBIDDEN_UPCOMING_TITLE_WORDS, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  const year = resolveUpcomingSeoYear(phone);
  const hasPrice = hasUpcomingPkrPrice(phone);

  if (!hasPrice) {
    return pickConciseTitle(
      [
        `${seoName} Launch Date & Specs (${year}) | DialSpecs`,
        `${seoName} Launch Date & Specs ${year} | DialSpecs`,
        `${seoName} Launch Date & Specs (${year})`,
        `${seoName} Launch Date & Specs`,
      ],
      `${seoName} Launch Date & Specs`.slice(0, 60).trim()
    );
  }

  if (isImportedUpcomingPhone(phone) && hasUpcomingNonPtaFigure(phone)) {
    return pickConciseTitle(
      [
        `${seoName} Price in Pakistan ${year} – PTA & Non-PTA`,
        `${seoName} Price in Pakistan – PTA & Non-PTA`,
        `${seoName} Price in Pakistan ${year} | DialSpecs`,
        `${seoName} Price in Pakistan ${year}`,
      ],
      `${seoName} Price in Pakistan ${year}`.slice(0, 60).trim()
    );
  }

  return pickConciseTitle(
    [
      `${seoName} Price in Pakistan ${year} & Specs | DialSpecs`,
      `${seoName} Price in Pakistan ${year} | DialSpecs`,
      `${seoName} Price in Pakistan ${year}`,
    ],
    `${seoName} Price in Pakistan ${year}`.slice(0, 60).trim()
  );
}

export function buildUpcomingPhoneSeoDescription(phone: UpcomingPhone): string {
  const seoName = getPhoneSeoDisplayName({
    brand: phone.brand,
    brandSlug: phone.brandSlug,
    model: phone.model,
  });
  const year = resolveUpcomingSeoYear(phone);
  const ds = phone.detailedSpecs;

  const specSnippets: string[] = [];
  if (ds?.display.value && ds.display.level !== 'Not available yet') {
    specSnippets.push(ds.display.value.split(',')[0].split(';')[0].trim());
  } else if (phone.highlightSpecs[0]?.value) {
    specSnippets.push(phone.highlightSpecs[0].value);
  }
  if (ds?.chipset.value && ds.chipset.level !== 'Not available yet') {
    specSnippets.push(ds.chipset.value.replace(/\s*\([^)]*\)/g, '').split(';')[0].trim());
  }
  if (ds?.mainCamera.value && ds.mainCamera.level !== 'Not available yet') {
    specSnippets.push(ds.mainCamera.value.split(',')[0].trim());
  }
  if (ds?.battery.value && ds.battery.level !== 'Not available yet') {
    specSnippets.push(`${ds.battery.value.split('(')[0].trim()} battery`);
  }

  const hardwareSummary =
    specSnippets.length > 0
      ? specSnippets.slice(0, 3).join(', ')
      : phone.highlightSpecs
          .map((h) => h.value)
          .filter(Boolean)
          .slice(0, 2)
          .join(', ');

  const hasPrice = hasUpcomingPkrPrice(phone);
  const displayPrice =
    phone.trialDossier?.priceOutlook.amountPkr ??
    phone.priceCalculation?.amountPkr ??
    phone.expectedPriceRangePkr;
  const pricePart = hasPrice
    ? `Expected (Not Official): ${displayPrice}.`
    : `Unofficial outlook; not enough data yet for Pakistan price.`;

  const prefix = hasPrice
    ? `${seoName} (${year}): `
    : `${seoName} (${year}) launch date & specs: `;
  const maxHardwareLen = 160 - prefix.length - pricePart.length - 2;

  let trimmedHardware = hardwareSummary;
  if (trimmedHardware.length > maxHardwareLen && maxHardwareLen > 12) {
    const sliced = trimmedHardware.slice(0, maxHardwareLen);
    const lastBreak = Math.max(sliced.lastIndexOf(', '), sliced.lastIndexOf(' '));
    trimmedHardware = (lastBreak > maxHardwareLen * 0.6 ? sliced.slice(0, lastBreak) : sliced)
      .replace(/[,;:\s\-–]+$/, '');
  } else if (maxHardwareLen <= 12) {
    trimmedHardware = '';
  }

  const base = trimmedHardware
    ? `${prefix}${trimmedHardware}. ${pricePart}`
    : `${prefix.replace(/:\s*$/, '.')} ${pricePart}`;

  return clampMetaDescription(base, 160);
}

const UPCOMING_SPEC_FIELD_KEYS = [
  'display',
  'chipset',
  'ram',
  'storage',
  'mainCamera',
  'ultrawideCamera',
  'telephotoCamera',
  'frontCamera',
  'battery',
  'charging',
  'os',
] as const;

export function isConceptSvgUrl(url?: string): boolean {
  if (!url) return false;
  return /\/upcoming-renders\/.*\.svg(\?|$)/i.test(url) || /\.svg(\?|$)/i.test(url);
}

export function isConceptImageUrl(url?: string): boolean {
  if (!url) return false;
  return (
    isConceptSvgUrl(url) ||
    /\/src\/assets\/images\/.*concept.*\.(webp|jpg|jpeg|png)(\?|$)/i.test(url)
  );
}

export function isUpcomingPhoneIndexable(phone: UpcomingPhone): boolean {
  if (phone.trialDossier) {
    const hasStatus = phone.trialDossier.statusParagraph.trim().length >= 40;
    const hasFiveExpectations = phone.trialDossier.expectations.length >= 5;
    const hasModelSpecificEvidence = phone.trialDossier.expectations.some(
      (item) =>
        item.label === 'Official' || item.label === 'Reported' || item.label === 'Leaked'
    );
    const comparableRows = phone.trialDossier.predecessorComparison.rows.filter(
      (row) => row.predecessor.trim().length > 0 && row.upcoming.trim().length > 0
    ).length;
    const hasPredecessor = comparableRows >= 3;
    const hasMeta =
      Boolean(phone.trialDossier.lastUpdated.trim()) &&
      phone.trialDossier.changeLog.length >= 1;
    return (
      hasStatus &&
      hasFiveExpectations &&
      hasModelSpecificEvidence &&
      hasPredecessor &&
      hasMeta
    );
  }

  if (
    phone.internalResearch.forceNoIndex === true ||
    phone.internalResearch.confidence === 'low'
  ) {
    return false;
  }

  if (!phone.hasDetailedSpecs || !phone.detailedSpecs) {
    return false;
  }

  if (!phone.summaryNote || phone.summaryNote.trim().length < 50) {
    return false;
  }

  const populatedCount = UPCOMING_SPEC_FIELD_KEYS.reduce((count, key) => {
    const field = phone.detailedSpecs?.[key];
    if (!field) return count;
    const value = field.value.trim();
    if (!value || field.level === 'Not available yet' || /^not available yet/i.test(value)) {
      return count;
    }
    return count + 1;
  }, 0);

  const isConfirmedLaunch =
    phone.status === 'Officially Announced' ||
    phone.status === 'Launched Internationally' ||
    phone.status === 'Available in Pakistan';

  const hasYear =
    /\b20\d{2}\b/.test(phone.expectedLaunch) ||
    Boolean(phone.launchDate && /\b20\d{2}\b/.test(phone.launchDate));

  // Officially announced / internationally launched devices qualify without needing an invented PKR price or 8+ fields.
  if (isConfirmedLaunch) {
    return populatedCount >= 4 && (hasYear || Boolean(phone.internationalPrice));
  }

  // Unannounced devices require strong spec depth and a known timeline or price reference.
  const rawPrice = phone.expectedPriceRangePkr?.trim() ?? '';
  const hasRealPrice =
    (Boolean(rawPrice) && !/^not available yet/i.test(rawPrice)) ||
    Boolean(phone.internationalPrice);

  return populatedCount >= 6 && hasRealPrice && hasYear;
}

export function buildUpcomingPhoneSchema(
  phone: UpcomingPhone,
  path: string
): Record<string, unknown> {
  const origin = getOrigin();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `${origin}${normalizedPath}`;
  const title = buildUpcomingPhoneSeoTitle(phone);
  const description = buildUpcomingPhoneSeoDescription(phone);
  const brandMeta = getBrandMeta(phone.brandSlug);
  const brandLabel = brandMeta?.name ?? phone.brand;
  const displayName = getPhoneSeoDisplayName({
    brand: phone.brand,
    brandSlug: phone.brandSlug,
    model: phone.model,
  });
  const verifiedDate =
    phone.trialDossier?.lastUpdated?.trim() || phone.internalResearch.lastVerifiedAt?.trim();

  // All upcoming phone pages emit WebPage + BreadcrumbList only (no Product, no Offer, no concept SVG image).
  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    name: title,
    description,
    url: pageUrl,
    inLanguage: 'en-PK',
    isPartOf: { '@id': `${origin}/#website` },
    publisher: { '@id': `${origin}/#organization` },
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    ...(verifiedDate ? { dateModified: verifiedDate } : {}),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      webPageNode,
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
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
            name: 'Upcoming Phones',
            item: `${origin}/upcoming`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: brandLabel,
            item: `${origin}/brand/${phone.brandSlug}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: displayName,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildUpcomingHubSchema(
  upcomingPhones: { slug: string; name: string }[]
): Record<string, unknown> {
  const origin = getOrigin();
  const pageUrl = `${origin}/upcoming`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        name: 'Upcoming Phones in Pakistan 2026–2027 | DialSpecs',
        description:
          'Browse pre-launch smartphones with estimated Pakistan release timelines, preliminary specifications, and tentative PKR price outlook on DialSpecs.',
        url: pageUrl,
        isPartOf: { '@id': `${origin}/#website` },
        publisher: { '@id': `${origin}/#organization` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        ...(upcomingPhones.length > 0 ? { mainEntity: { '@id': `${pageUrl}#itemlist` } } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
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
            name: 'Upcoming Phones',
            item: pageUrl,
          },
        ],
      },
      ...(upcomingPhones.length > 0
        ? [
            {
              '@type': 'ItemList',
              '@id': `${pageUrl}#itemlist`,
              name: 'Upcoming Smartphones in Pakistan',
              itemListOrder: 'https://schema.org/ItemListOrderAscending',
              itemListElement: upcomingPhones.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                url: `${origin}/upcoming/${item.slug}`,
              })),
            },
          ]
        : []),
    ],
  };
}


