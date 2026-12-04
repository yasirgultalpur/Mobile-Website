import { getBrandMeta } from '../data/brands';
import { sanitizeSmartphone } from '../services/phoneRepository';
import {
  DiscoveryCandidate,
  DiscoverySourceRef,
  PhoneVerificationSource,
  Smartphone,
} from '../types/smartphone';
import { getPositivePrice, slugify } from './formatters';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asOptionalNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value.replace(/,/g, '').trim());
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function asNonEmptyString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function normalizeModelTokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

export function findDuplicateMatches(
  candidate: Pick<Smartphone, 'id' | 'slug' | 'brandSlug' | 'model'>,
  existingPhones: Smartphone[]
): DiscoveryCandidate['duplicateMatches'] {
  const matches: DiscoveryCandidate['duplicateMatches'] = [];
  const candidateCompact = candidate.model.toLowerCase().replace(/[^a-z0-9]/g, '');
  const candidateTokens = new Set(normalizeModelTokens(candidate.model));

  for (const existing of existingPhones) {
    if (existing.id === candidate.id) {
      matches.push({
        id: existing.id,
        slug: existing.slug,
        brand: existing.brand,
        model: existing.model,
        matchReason: 'exact-id',
      });
      continue;
    }

    if (existing.slug === candidate.slug) {
      matches.push({
        id: existing.id,
        slug: existing.slug,
        brand: existing.brand,
        model: existing.model,
        matchReason: 'exact-slug',
      });
      continue;
    }

    if (existing.brandSlug === candidate.brandSlug) {
      const existingCompact = existing.model.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (existingCompact && existingCompact === candidateCompact) {
        matches.push({
          id: existing.id,
          slug: existing.slug,
          brand: existing.brand,
          model: existing.model,
          matchReason: 'similar-model',
        });
        continue;
      }

      const existingTokens = normalizeModelTokens(existing.model);
      if (candidateTokens.size >= 2 && existingTokens.length >= 2) {
        const shared = existingTokens.filter((t) => candidateTokens.has(t)).length;
        const maxLen = Math.max(candidateTokens.size, existingTokens.length);
        if (shared / maxLen >= 0.8) {
          matches.push({
            id: existing.id,
            slug: existing.slug,
            brand: existing.brand,
            model: existing.model,
            matchReason: 'similar-model',
          });
        }
      }
    }
  }

  return matches;
}

export function normalizeDiscoveryCandidates(
  rawInput: unknown,
  existingPhones: Smartphone[],
  groundingSources: DiscoverySourceRef[] = [],
  options: { mode: 'ai' | 'manual-json' } = { mode: 'ai' }
): DiscoveryCandidate[] {
  const rawList: unknown[] = Array.isArray(rawInput)
    ? rawInput
    : isRecord(rawInput) && Array.isArray(rawInput.candidates)
    ? rawInput.candidates
    : isRecord(rawInput)
    ? [rawInput]
    : [];

  const safeSources: DiscoverySourceRef[] = groundingSources.filter(
    (s) => typeof s?.uri === 'string' && /^https?:\/\//i.test(s.uri)
  );

  const verificationSources: PhoneVerificationSource[] = safeSources.slice(0, 8).map((s) => ({
    label: s.title,
    url: s.uri,
  }));

  const normalizedResults: DiscoveryCandidate[] = [];

  rawList.forEach((item, index) => {
    if (!isRecord(item)) return;

    const rawBrand = asNonEmptyString(item.brand) ?? '';
    const brandMeta = rawBrand ? getBrandMeta(rawBrand) : undefined;
    const brandName = brandMeta?.name ?? 'Samsung';
    const brandSlug = brandMeta?.slug ?? 'samsung';

    const rawModel = asNonEmptyString(item.model) ?? `Discovered Model ${index + 1}`;
    const cleanedModel = rawModel.toLowerCase().startsWith(brandName.toLowerCase() + ' ')
      ? rawModel.slice(brandName.length + 1).trim()
      : rawModel;

    const generatedSlug = slugify(`${brandSlug}-${cleanedModel}`) || `discovered-phone-${index + 1}`;
    const rawId = asNonEmptyString(item.id) ?? generatedSlug;
    const rawSlug = asNonEmptyString(item.slug) ?? generatedSlug;

    const missingFields = new Set<string>();
    if (Array.isArray(item.missingFields)) {
      for (const entry of item.missingFields) {
        if (typeof entry === 'string' && entry.trim()) {
          missingFields.add(entry.trim());
        }
      }
    }

    if (!brandMeta) {
      missingFields.add(
        rawBrand
          ? `Brand "${rawBrand}" mapped to fallback (${brandName}); verify brand selection`
          : 'Brand name missing'
      );
    }
    if (!asNonEmptyString(item.model)) {
      missingFields.add('Model name');
    }

    const rawVariants = Array.isArray(item.variants) ? item.variants.filter(isRecord) : [];
    const normalizedVariants = rawVariants
      .map((v) => {
        const ramGb = asOptionalNumber(v.ramGb) ?? 8;
        const storageGb = asOptionalNumber(v.storageGb) ?? 256;
        const variantPrice = getPositivePrice(asOptionalNumber(v.pricePkr));
        const variantNonPta = getPositivePrice(asOptionalNumber(v.nonPtaPricePkr));
        if (!variantPrice) return null;
        return {
          ramGb,
          storageGb,
          label: asNonEmptyString(v.label) ?? `${ramGb}GB / ${storageGb}GB`,
          pricePkr: variantPrice,
          ...(variantNonPta ? { nonPtaPricePkr: variantNonPta } : {}),
        };
      })
      .filter((v): v is NonNullable<typeof v> => v !== null);

    const directPrice = getPositivePrice(asOptionalNumber(item.pricePkr));
    const directNonPta = getPositivePrice(asOptionalNumber(item.nonPtaPricePkr));
    const resolvedPrimaryPrice = directPrice ?? normalizedVariants[0]?.pricePkr;
    const hasVerifiedPrice = resolvedPrimaryPrice !== undefined;

    if (!hasVerifiedPrice) {
      missingFields.add('Verified Pakistan PKR Price (enter official or market rate before saving)');
    }

    const rawSpecs = isRecord(item.specs) ? item.specs : {};
    const display = isRecord(rawSpecs.display) ? rawSpecs.display : {};
    const performance = isRecord(rawSpecs.performance) ? rawSpecs.performance : {};
    const memory = isRecord(rawSpecs.memory) ? rawSpecs.memory : {};
    const camera = isRecord(rawSpecs.camera) ? rawSpecs.camera : {};
    const battery = isRecord(rawSpecs.battery) ? rawSpecs.battery : {};
    const connectivity = isRecord(rawSpecs.connectivity) ? rawSpecs.connectivity : {};
    const build = isRecord(rawSpecs.build) ? rawSpecs.build : {};

    if (!asNonEmptyString(performance.chipset)) missingFields.add('Chipset');
    if (asOptionalNumber(display.sizeInches) === undefined) missingFields.add('Display size');
    if (asOptionalNumber(camera.mainMp) === undefined) missingFields.add('Main camera MP');
    if (asOptionalNumber(battery.capacityMah) === undefined) missingFields.add('Battery mAh');

    const candidateInput = {
      id: rawId,
      slug: rawSlug,
      brand: brandName,
      brandSlug,
      model: cleanedModel,
      releaseDate: asNonEmptyString(item.releaseDate) ?? '2026',
      ...(asNonEmptyString(item.releaseDateIso)
        ? { releaseDateIso: asNonEmptyString(item.releaseDateIso) }
        : {}),
      pricePkr: resolvedPrimaryPrice ?? 50000,
      ...(directNonPta !== undefined ? { nonPtaPricePkr: directNonPta } : {}),
      ptaStatus:
        item.ptaStatus === 'Official PTA' ||
        item.ptaStatus === 'PTA Approved' ||
        item.ptaStatus === 'Non-PTA (Factory Unlocked)'
          ? item.ptaStatus
          : brandMeta?.availabilityTier === 'unofficial-import'
          ? 'Non-PTA (Factory Unlocked)'
          : 'PTA Approved',
      ...(item.condition === 'official-new' ||
      item.condition === 'imported-like-new' ||
      item.condition === 'used'
        ? { condition: item.condition }
        : {}),
      ...(getPositivePrice(asOptionalNumber(item.likeNewPricePkr)) !== undefined
        ? { likeNewPricePkr: getPositivePrice(asOptionalNumber(item.likeNewPricePkr)) }
        : {}),
      ...(getPositivePrice(asOptionalNumber(item.usedPricePkr)) !== undefined
        ? { usedPricePkr: getPositivePrice(asOptionalNumber(item.usedPricePkr)) }
        : {}),
      warranty:
        asNonEmptyString(item.warranty) ??
        (brandMeta
          ? `1 Year ${brandMeta.distributor}`
          : `1 Year Official ${brandName} Warranty`),
      featured: Boolean(item.featured),
      popularityRank: asOptionalNumber(item.popularityRank) ?? existingPhones.length + index + 1,
      ...(asNonEmptyString(item.imageUrl) ? { imageUrl: asNonEmptyString(item.imageUrl) } : {}),
      cameraStyle: asNonEmptyString(item.cameraStyle) ?? 'triple-vertical',
      curvedDisplay: Boolean(item.curvedDisplay),
      colors: Array.isArray(item.colors) ? item.colors : [{ name: 'Obsidian Black', hex: '#23252A' }],
      variants:
        normalizedVariants.length > 0
          ? normalizedVariants
          : [
              {
                ramGb:
                  Array.isArray(memory.ramOptionsGb) && asOptionalNumber(memory.ramOptionsGb[0])
                    ? Number(memory.ramOptionsGb[0])
                    : 8,
                storageGb:
                  Array.isArray(memory.storageOptionsGb) &&
                  asOptionalNumber(memory.storageOptionsGb[0])
                    ? Number(memory.storageOptionsGb[0])
                    : 256,
                label: '8GB / 256GB',
                pricePkr: resolvedPrimaryPrice ?? 50000,
                ...(directNonPta !== undefined ? { nonPtaPricePkr: directNonPta } : {}),
              },
            ],
      specs: {
        display: {
          sizeInches: asOptionalNumber(display.sizeInches) ?? 6.7,
          type: asNonEmptyString(display.type) ?? 'AMOLED',
          resolution: asNonEmptyString(display.resolution) ?? '1080 x 2400 px (FHD+)',
          refreshRateHz: asOptionalNumber(display.refreshRateHz) ?? 120,
          peakBrightnessNits: asOptionalNumber(display.peakBrightnessNits) ?? 1200,
          protection: asNonEmptyString(display.protection) ?? 'Standard Glass',
        },
        performance: {
          chipset: asNonEmptyString(performance.chipset) ?? 'Unverified Chipset',
          cpu: asNonEmptyString(performance.cpu) ?? 'Octa-core',
          gpu: asNonEmptyString(performance.gpu) ?? 'Integrated GPU',
          os: asNonEmptyString(performance.os) ?? 'Android 15',
          ...(getPositivePrice(asOptionalNumber(performance.antutuScore)) !== undefined
            ? { antutuScore: getPositivePrice(asOptionalNumber(performance.antutuScore)) }
            : {}),
        },
        memory: {
          ramOptionsGb: Array.isArray(memory.ramOptionsGb)
            ? memory.ramOptionsGb.map(asOptionalNumber).filter((n): n is number => n !== undefined)
            : [8],
          storageOptionsGb: Array.isArray(memory.storageOptionsGb)
            ? memory.storageOptionsGb
                .map(asOptionalNumber)
                .filter((n): n is number => n !== undefined)
            : [256],
          storageType: asNonEmptyString(memory.storageType) ?? 'UFS 2.2',
          cardSlot: asNonEmptyString(memory.cardSlot) ?? 'Verify slot support',
        },
        camera: {
          mainMp: asOptionalNumber(camera.mainMp) ?? 50,
          rearSetup: asNonEmptyString(camera.rearSetup) ?? '50 MP Primary Camera',
          rearFeatures: asNonEmptyString(camera.rearFeatures) ?? 'PDAF, LED Flash, HDR',
          video: asNonEmptyString(camera.video) ?? '1080p@30fps',
          frontMp: asOptionalNumber(camera.frontMp) ?? 16,
          frontDetails: asNonEmptyString(camera.frontDetails) ?? '16 MP Selfie Camera',
        },
        battery: {
          capacityMah: asOptionalNumber(battery.capacityMah) ?? 5000,
          wiredChargingW: asOptionalNumber(battery.wiredChargingW) ?? 33,
          ...(getPositivePrice(asOptionalNumber(battery.wirelessChargingW)) !== undefined
            ? { wirelessChargingW: getPositivePrice(asOptionalNumber(battery.wirelessChargingW)) }
            : {}),
          chargingNote: asNonEmptyString(battery.chargingNote) ?? 'Standard Wired Charging',
        },
        connectivity: {
          network: connectivity.network === '4G LTE' ? '4G LTE' : '5G',
          sim: asNonEmptyString(connectivity.sim) ?? 'Dual Nano-SIM',
          wifi: asNonEmptyString(connectivity.wifi) ?? 'Wi-Fi 6',
          bluetooth: asNonEmptyString(connectivity.bluetooth) ?? '5.3',
          usb: asNonEmptyString(connectivity.usb) ?? 'USB Type-C 2.0',
          nfc: Boolean(connectivity.nfc),
        },
        build: {
          dimensionsMm: asNonEmptyString(build.dimensionsMm) ?? '162.0 x 75.5 x 7.9',
          weightG: asOptionalNumber(build.weightG) ?? 190,
          materials: asNonEmptyString(build.materials) ?? 'Glass Front, Composite Frame',
          ipRating: asNonEmptyString(build.ipRating) ?? 'Unrated',
          biometrics: asNonEmptyString(build.biometrics) ?? 'Fingerprint Sensor',
        },
      },
      summary:
        asNonEmptyString(item.summary) ??
        `${brandName} ${cleanedModel} candidate prepared via ${
          options.mode === 'ai' ? 'live Search-grounded AI discovery' : 'manual JSON audit'
        }.`,
      updatedAt: new Date().toISOString().slice(0, 10),
      verification: {
        status: options.mode === 'ai' ? 'ai-draft' : 'verified-market',
        priceStatus: !hasVerifiedPrice
          ? 'unverified'
          : item.ptaStatus === 'Non-PTA (Factory Unlocked)'
          ? 'non-pta-import'
          : 'verified-pkr',
        availabilitySummary:
          asNonEmptyString(item.verificationNotes) ??
          brandMeta?.availabilityLabel ??
          'Pending admin verification',
        unverifiedFields: Array.from(missingFields),
        ...(verificationSources.length > 0 ? { sources: verificationSources } : {}),
      },
    };

    const sanitized = sanitizeSmartphone(candidateInput);
    if (!sanitized) return;

    const missingList = Array.from(missingFields);
    const rawConfidence =
      item.confidence === 'high' || item.confidence === 'medium' || item.confidence === 'low'
        ? item.confidence
        : 'medium';

    let confidence: DiscoveryCandidate['confidence'] = rawConfidence;
    if (!hasVerifiedPrice || missingList.length >= 4) {
      confidence = 'low';
    } else if (missingList.length > 0 && confidence === 'high') {
      confidence = 'medium';
    }

    const duplicateMatches = findDuplicateMatches(sanitized, existingPhones);
    const verificationNotes =
      asNonEmptyString(item.verificationNotes) ??
      (options.mode === 'ai'
        ? 'Generated via Google Search grounding. Admin verification required before publishing.'
        : 'Normalized from manual JSON input. Admin verification required before publishing.');

    normalizedResults.push({
      draftId: `${sanitized.id}-${Date.now()}-${index}`,
      phone: sanitized,
      confidence,
      missingFields: missingList,
      verificationNotes,
      sources: safeSources,
      duplicateMatches,
      decision: 'pending',
    });
  });

  return normalizedResults;
}
