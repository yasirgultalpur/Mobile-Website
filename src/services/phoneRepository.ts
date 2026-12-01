import { INITIAL_PHONES } from '../data/phones';
import { Smartphone } from '../types/smartphone';

const STORAGE_KEY = 'pakspecs_catalog_v1';

/**
 * Repository abstraction structured for seamless migration from local seed/storage
 * to Firebase Firestore (`phones` collection) + Firebase Auth protected Admin CRUD.
 */
export interface PhoneRepository {
  listPhones(): Promise<Smartphone[]>;
  getPhoneBySlug(slug: string): Promise<Smartphone | undefined>;
  savePhone(phone: Smartphone): Promise<Smartphone>;
  deletePhone(id: string): Promise<void>;
  resetCatalog(): Promise<Smartphone[]>;
}

/**
 * Current local repository backed by INITIAL_PHONES + localStorage persistence.
 * Replace with `FirestorePhoneRepository` once Firebase is provisioned.
 */
class LocalPhoneRepository implements PhoneRepository {
  private readStore(): Smartphone[] {
    if (typeof window === 'undefined') return INITIAL_PHONES;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return INITIAL_PHONES;
      const parsed = JSON.parse(raw) as Smartphone[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PHONES;
    } catch {
      return INITIAL_PHONES;
    }
  }

  private writeStore(phones: Smartphone[]): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(phones));
    } catch {
      // Ignore quota errors cleanly
    }
  }

  async listPhones(): Promise<Smartphone[]> {
    return this.readStore();
  }

  async getPhoneBySlug(slug: string): Promise<Smartphone | undefined> {
    const phones = this.readStore();
    return phones.find((p) => p.slug === slug);
  }

  async savePhone(phone: Smartphone): Promise<Smartphone> {
    const phones = this.readStore();
    const index = phones.findIndex((p) => p.id === phone.id);
    const updated: Smartphone = {
      ...phone,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const next =
      index >= 0
        ? phones.map((p, idx) => (idx === index ? updated : p))
        : [updated, ...phones];
    this.writeStore(next);
    return updated;
  }

  async deletePhone(id: string): Promise<void> {
    const phones = this.readStore();
    const next = phones.filter((p) => p.id !== id);
    this.writeStore(next);
  }

  async resetCatalog(): Promise<Smartphone[]> {
    this.writeStore(INITIAL_PHONES);
    return INITIAL_PHONES;
  }
}

/**
 * Blueprint for future Firebase Firestore integration:
 *
 * export class FirestorePhoneRepository implements PhoneRepository {
 *   // Collection: 'phones' (document ID = phone.id, indexed on 'brandSlug', 'pricePkr', 'slug')
 *   // Admin writes protected via Firestore Security Rules checking request.auth.token.admin == true
 * }
 */
export const phoneRepository: PhoneRepository = new LocalPhoneRepository();

export const FIRESTORE_SCHEMA_BLUEPRINT = {
  collections: {
    phones: {
      documentId: 'string (e.g. samsung-galaxy-s24-ultra)',
      fields: ['slug', 'brand', 'brandSlug', 'model', 'pricePkr', 'nonPtaPricePkr', 'ptaStatus', 'variants[]', 'specs{}', 'updatedAt'],
      indexes: ['brandSlug + pricePkr', 'popularityRank'],
    },
    brands: {
      documentId: 'BrandSlug (samsung | apple | xiaomi | vivo | oppo | infinix | tecno | realme)',
      fields: ['name', 'slug', 'tagline', 'distributor'],
    },
  },
  securityRulesSummary: 'Public read on /phones & /brands; write restricted to authenticated users with custom claim role == "admin".',
};
