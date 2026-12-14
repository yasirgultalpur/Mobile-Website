import { getBrandMeta } from '../data/brands';
import { imageMediaRepository } from '../services/imageMediaRepository';
import { MarketDeviceCondition, MarketPriceRangeEntry } from '../types/marketPrice';
import { BrandSlug, DeviceCondition, Smartphone } from '../types/smartphone';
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
  getPublicPhoneSummary,
  getPublicPhoneWarranty,
  groupMarketRangesByCategory,
  isPtaEligibleBrand,
} from './ptaPolicy';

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
const FALLBACK_ORIGIN = 'https://dialspecs.com';

function getOrigin(): string {
  return typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin
    : FALLBACK_ORIGIN;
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

function getPhoneAvailabilitySchema(phone: Smartphone): string | undefined {
  if (phone.verification) {
    if (
      phone.verification.priceStatus === 'unverified' ||
      phone.verification.status === 'ai-draft'
    ) {
      return undefined;
    }
    if (phone.verification.status === 'limited-availability') {
      return 'https://schema.org/LimitedAvailability';
    }
    if (
      phone.verification.status === 'verified-official' ||
      phone.verification.status === 'verified-market' ||
      phone.verification.status === 'import-unapproved'
    ) {
      return 'https://schema.org/InStock';
    }
    return undefined;
  }

  const brandMeta = getBrandMeta(phone.brandSlug);
  if (!brandMeta || getPositivePrice(phone.pricePkr) === undefined) return undefined;
  if (brandMeta.availabilityTier === 'limited-legacy') {
    return 'https://schema.org/LimitedAvailability';
  }
  if (
    brandMeta.availabilityTier === 'official-local-assembly' ||
    brandMeta.availabilityTier === 'official-distributor'
  ) {
    return 'https://schema.org/InStock';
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
  structuredData,
}: SeoPayload) {
  const origin = getOrigin();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonical = `${origin}${normalizedPath}`;
  const resolvedImage = resolveAbsoluteUrl(image ?? DEFAULT_OG_IMAGE_PATH);

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', robots);

  upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'DialSpecs');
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
  marketRanges: MarketPriceRangeEntry[] = []
): Record<string, unknown> {
  const origin = getOrigin();
  const productUrl = `${origin}/phones/${phone.slug}`;
  const displayName = getPhoneDisplayName(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);
  const safeImage =
    sanitizeImageUrl(phone.imageUrl) ?? imageMediaRepository.getPrimaryProductImageUrl(phone);
  const imageUrl = resolveAbsoluteUrl(safeImage ?? DEFAULT_OG_IMAGE_PATH);

  const availability = getPhoneAvailabilitySchema(phone);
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
        ...(availability ? { availability } : {}),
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
            ...(availability ? { availability } : {}),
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
              ...(availability ? { availability } : {}),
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
          ...(availability ? { availability } : {}),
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
            ...(availability ? { availability } : {}),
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
        ...(availability ? { availability } : {}),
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
        ...(availability ? { availability } : {}),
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
    image: imageUrl,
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

  const faqs = buildPhoneFaqs(phone, marketRanges);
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
          item: `${origin}/#guides`,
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
      title: `${names} – Specs & PKR Price Comparison | DialSpecs`,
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
    title: 'Compare Smartphone Specs & Prices in Pakistan – DialSpecs',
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

export function buildPhoneSeoTitle(
  phone: Smartphone,
  marketRanges: MarketPriceRangeEntry[] = []
): string {
  const displayName = getPhoneDisplayName(phone);
  const ptaEligible = isPtaEligibleBrand(phone.brandSlug);

  // Strict Exclusion: Local Pakistani brands and non-5 brands never receive PTA SEO keywords
  if (!ptaEligible) {
    return `${displayName} Price in Pakistan 2026 – Specifications & Features | DialSpecs`;
  }

  const groups = groupMarketRangesByCategory(marketRanges);
  const nonPtaProp = getPositivePrice(
    getPrimaryVariant(phone)?.nonPtaPricePkr ?? phone.nonPtaPricePkr
  );

  // Multiple approval categories or dual PTA + Non-PTA -> neutral main title
  if (groups.length > 1 || (groups.length === 0 && nonPtaProp !== undefined)) {
    return `${displayName} Price in Pakistan 2026 – Specs & PTA Status | DialSpecs`;
  }

  if (groups.length === 1) {
    const onlyCategory = groups[0].category;
    switch (onlyCategory) {
      case 'Official PTA / Tax Paid':
        return `${displayName} Official PTA Price in Pakistan 2026 – Specs | DialSpecs`;
      case 'PTA Approved':
        return `${displayName} PTA Approved Price in Pakistan 2026 – Specs | DialSpecs`;
      case 'Server Approved / CPID':
        return `${displayName} CPID Price in Pakistan 2026 – Specs & PTA Status | DialSpecs`;
      case 'Non-PTA':
      case 'Factory Unlocked Non-PTA':
        return `${displayName} Non-PTA Price in Pakistan 2026 – Specs | DialSpecs`;
      case 'JV / Factory Locked / SIM Locked':
        return `${displayName} JV Price in Pakistan 2026 – Specs & PTA Status | DialSpecs`;
      default:
        return `${displayName} Price in Pakistan 2026 – Specs & PTA Status | DialSpecs`;
    }
  }

  // Fallback for 5-brand models without marketRanges rows (e.g., Galaxy A-series)
  if (phone.ptaStatus === 'Official PTA') {
    return `${displayName} Official PTA Price in Pakistan 2026 – Specs | DialSpecs`;
  }
  if (phone.ptaStatus === 'Non-PTA (Factory Unlocked)') {
    return `${displayName} Non-PTA Price in Pakistan 2026 – Specs | DialSpecs`;
  }
  return `${displayName} Price in Pakistan 2026 – Specs & PTA Status | DialSpecs`;
}

export function buildPhoneSeoDescription(
  phone: Smartphone,
  marketRanges: MarketPriceRangeEntry[] = []
): string {
  const displayName = getPhoneDisplayName(phone);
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
    return `Check ${displayName} price in Pakistan (${formatPriceRangePkr(minPkr, maxPkr)}), specifications, RAM and storage variants, ${phone.specs.camera.mainMp}MP camera, ${phone.specs.battery.capacityMah}mAh battery, and verified ${catNames} options on DialSpecs.`;
  }

  const nonPta = getPositivePrice(primaryVariant?.nonPtaPricePkr ?? phone.nonPtaPricePkr);
  const nonPtaFragment = nonPta !== undefined ? ` and Non-PTA (${formatPkr(nonPta)})` : '';
  const priceText = price !== undefined ? formatPkr(price) : 'PKR market pricing';
  return `Check ${displayName} ${phone.ptaStatus} price in Pakistan (${priceText})${nonPtaFragment}. Full specs: ${phone.specs.display.sizeInches}" ${phone.specs.display.refreshRateHz}Hz display, ${phone.specs.performance.chipset}, ${phone.specs.camera.mainMp}MP camera & ${phone.specs.battery.capacityMah}mAh battery on DialSpecs.`;
}

export function resolveCatalogListingSeo(params: {
  brandSlug?: BrandSlug | 'all';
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
    ? params.phones.filter((p) => p.brandSlug === effectiveBrand)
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
    const title = `${name} Mobile Prices in Pakistan 2026 & Specs${pageSuffix} – DialSpecs`;
    const description = isPaginatedValid
      ? `Explore Technology with DialSpecs. Browse page ${requestedPage} of ${name} smartphone specifications, 2026 PKR prices, cameras, displays, and processors in Pakistan.`
      : `Explore Technology with DialSpecs. Browse ${name} smartphone specifications, 2026 PKR prices, cameras, displays, and processors in Pakistan.`;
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

  const title = `All Smartphone Specifications & PKR Prices 2026${pageSuffix} – DialSpecs`;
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

