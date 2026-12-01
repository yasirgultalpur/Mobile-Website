import { Smartphone } from '../types/smartphone';
import { formatPkr } from './formatters';

interface SeoPayload {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown>;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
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

export function applySeo({ title, description, path, structuredData }: SeoPayload) {
  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const canonical = `${window.location.origin}${path}`;
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
  upsertCanonical(canonical);

  if (structuredData) {
    let script = document.getElementById('structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }
}

export function buildPhoneProductSchema(phone: Smartphone) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${phone.brand} ${phone.model}`,
    brand: {
      '@type': 'Brand',
      name: phone.brand,
    },
    description: phone.summary,
    offers: {
      '@type': 'Offer',
      price: phone.pricePkr,
      priceCurrency: 'PKR',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Display', value: `${phone.specs.display.sizeInches}" ${phone.specs.display.type}` },
      { '@type': 'PropertyValue', name: 'Processor', value: phone.specs.performance.chipset },
      { '@type': 'PropertyValue', name: 'Battery', value: `${phone.specs.battery.capacityMah} mAh` },
      { '@type': 'PropertyValue', name: 'PTA Status', value: phone.ptaStatus },
    ],
  };
}

export function buildPhoneSeoTitle(phone: Smartphone): string {
  return `${phone.brand} ${phone.model} Price in Pakistan (${formatPkr(phone.pricePkr)}) & Specs`;
}

export function buildPhoneSeoDescription(phone: Smartphone): string {
  return `${phone.brand} ${phone.model} full specs & ${phone.ptaStatus} price in Pakistan (${formatPkr(phone.pricePkr)}): ${phone.specs.display.sizeInches}" ${phone.specs.display.refreshRateHz}Hz display, ${phone.specs.performance.chipset}, ${phone.specs.camera.mainMp}MP camera, ${phone.specs.battery.capacityMah}mAh.`;
}
