import { onRequest } from 'firebase-functions/v2/https';
import type { Request, Response } from 'express';
import { getAdminDb, handleCorsAndMethod, verifyAdminRequest } from './auth';
import {
  type FirestoreSmartphoneRecord,
  computeRecordCompleteness,
  isValidId,
  validateSmartphonePayload,
} from './smartphoneSchema';

const PHONES_COLLECTION = 'phones';

function extractPhoneBody(body: unknown): unknown {
  if (typeof body === 'object' && body !== null && !Array.isArray(body) && 'phone' in body) {
    return (body as { phone?: unknown }).phone;
  }
  return body;
}

export const createSmartphone = onRequest(
  {
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 30,
    maxInstances: 5,
  },
  async (req: Request, res: Response) => {
    if (!handleCorsAndMethod(req, res, ['POST'])) return;

    const auth = await verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({ error: auth.error, code: auth.code });
      return;
    }

    const validation = validateSmartphonePayload(extractPhoneBody(req.body));
    if (!validation.ok) {
      res.status(400).json({
        error: `Smartphone payload failed server validation: ${validation.errors.join(' ')}`,
        code: 'INVALID_PAYLOAD',
        details: validation.errors,
      });
      return;
    }

    const phone = validation.data;
    const db = getAdminDb();
    const docRef = db.collection(PHONES_COLLECTION).doc(phone.id);

    try {
      await docRef.create(phone);
      res.status(201).json({ phone });
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === '6' || code.toLowerCase().includes('already-exists')) {
        res.status(409).json({
          error: `Smartphone "${phone.id}" already exists. Use update instead.`,
          code: 'ALREADY_EXISTS',
        });
        return;
      }
      console.error('createSmartphone failed:', error);
      res.status(500).json({
        error: 'Server failed to create smartphone in Firestore.',
        code: 'FIRESTORE_WRITE_ERROR',
      });
    }
  }
);

export const updateSmartphone = onRequest(
  {
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 30,
    maxInstances: 5,
  },
  async (req: Request, res: Response) => {
    if (!handleCorsAndMethod(req, res, ['POST', 'PUT'])) return;

    const auth = await verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({ error: auth.error, code: auth.code });
      return;
    }

    const validation = validateSmartphonePayload(extractPhoneBody(req.body));
    if (!validation.ok) {
      res.status(400).json({
        error: `Smartphone payload failed server validation: ${validation.errors.join(' ')}`,
        code: 'INVALID_PAYLOAD',
        details: validation.errors,
      });
      return;
    }

    const phone = validation.data;
    const db = getAdminDb();
    const docRef = db.collection(PHONES_COLLECTION).doc(phone.id);

    try {
      const outcome = await db.runTransaction(async (tx) => {
        const snap = await tx.get(docRef);
        if (!snap.exists) {
          return { status: 404 as const, code: 'NOT_FOUND', error: `Smartphone "${phone.id}" does not exist.` };
        }
        const existing = snap.data() as Record<string, unknown> | undefined;
        if (
          existing &&
          ((typeof existing.id === 'string' && existing.id !== phone.id) ||
            (typeof existing.slug === 'string' && existing.slug !== phone.slug))
        ) {
          return {
            status: 409 as const,
            code: 'IMMUTABLE_ID_SLUG',
            error: 'Document ID and slug cannot be changed on existing smartphone records.',
          };
        }
        tx.set(docRef, phone);
        return { status: 200 as const };
      });

      if (outcome.status !== 200) {
        res.status(outcome.status).json({ error: outcome.error, code: outcome.code });
        return;
      }

      res.status(200).json({ phone });
    } catch (error) {
      console.error('updateSmartphone failed:', error);
      res.status(500).json({
        error: 'Server failed to update smartphone in Firestore.',
        code: 'FIRESTORE_WRITE_ERROR',
      });
    }
  }
);

export const deleteSmartphone = onRequest(
  {
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 30,
    maxInstances: 5,
  },
  async (req: Request, res: Response) => {
    if (!handleCorsAndMethod(req, res, ['POST', 'DELETE'])) return;

    const auth = await verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({ error: auth.error, code: auth.code });
      return;
    }

    const rawId =
      typeof req.body === 'object' && req.body !== null && 'id' in req.body
        ? (req.body as { id?: unknown }).id
        : typeof req.query.id === 'string'
        ? req.query.id
        : undefined;

    if (!isValidId(rawId)) {
      res.status(400).json({
        error: 'Valid smartphone id is required.',
        code: 'INVALID_ID',
      });
      return;
    }

    const db = getAdminDb();
    const docRef = db.collection(PHONES_COLLECTION).doc(rawId);

    try {
      const snap = await docRef.get();
      if (snap.exists) {
        await docRef.delete();
      }
      res.status(200).json({ deletedId: rawId, existed: snap.exists });
    } catch (error) {
      console.error('deleteSmartphone failed:', error);
      res.status(500).json({
        error: 'Server failed to delete smartphone from Firestore.',
        code: 'FIRESTORE_DELETE_ERROR',
      });
    }
  }
);

export const migrateSmartphones = onRequest(
  {
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 120,
    maxInstances: 3,
  },
  async (req: Request, res: Response) => {
    if (!handleCorsAndMethod(req, res, ['POST'])) return;

    const auth = await verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({ error: auth.error, code: auth.code });
      return;
    }

    const body =
      typeof req.body === 'object' && req.body !== null && !Array.isArray(req.body)
        ? (req.body as { phones?: unknown; overwriteExisting?: unknown })
        : {};

    if (!Array.isArray(body.phones) || body.phones.length === 0) {
      res.status(400).json({
        error: 'Request body must include a non-empty "phones" array.',
        code: 'INVALID_BATCH',
      });
      return;
    }

    if (body.phones.length > 100) {
      res.status(400).json({
        error: 'Migration batch size must be 100 smartphones or fewer per request.',
        code: 'BATCH_TOO_LARGE',
      });
      return;
    }

    const overwriteExisting = Boolean(body.overwriteExisting);
    const db = getAdminDb();

    const details: {
      id: string;
      brand: string;
      status: 'created' | 'updated' | 'skipped' | 'failed';
      reason?: string;
    }[] = [];
    const errors: string[] = [];
    let created = 0;
    let updated = 0;
    let skipped = 0;
    let failed = 0;

    const validRecords: FirestoreSmartphoneRecord[] = [];

    for (let i = 0; i < body.phones.length; i += 1) {
      const rawItem = body.phones[i];
      const check = validateSmartphonePayload(rawItem);
      if (!check.ok) {
        const rawId =
          typeof rawItem === 'object' && rawItem !== null && 'id' in rawItem
            ? String((rawItem as { id?: unknown }).id ?? `item-${i}`)
            : `item-${i}`;
        const rawBrand =
          typeof rawItem === 'object' && rawItem !== null && 'brand' in rawItem
            ? String((rawItem as { brand?: unknown }).brand ?? 'Unknown')
            : 'Unknown';
        const reason = check.errors.join(' ');
        failed += 1;
        errors.push(`${rawId}: ${reason}`);
        details.push({ id: rawId, brand: rawBrand, status: 'failed', reason });
      } else {
        validRecords.push(check.data);
      }
    }

    try {
      if (validRecords.length > 0) {
        const refs = validRecords.map((item) => db.collection(PHONES_COLLECTION).doc(item.id));
        const existingSnaps = await db.getAll(...refs);
        const batch = db.batch();
        let pendingWrites = 0;

        for (let i = 0; i < validRecords.length; i += 1) {
          const phone = validRecords[i];
          const ref = refs[i];
          const snap = existingSnaps[i];

          if (!snap.exists) {
            batch.create(ref, phone);
            pendingWrites += 1;
            created += 1;
            details.push({ id: phone.id, brand: phone.brand, status: 'created' });
            continue;
          }

          if (!overwriteExisting) {
            skipped += 1;
            details.push({
              id: phone.id,
              brand: phone.brand,
              status: 'skipped',
              reason: 'Already present in Firestore',
            });
            continue;
          }

          const remoteData = (snap.data() ?? {}) as Record<string, unknown>;
          if (
            (typeof remoteData.id === 'string' && remoteData.id !== phone.id) ||
            (typeof remoteData.slug === 'string' && remoteData.slug !== phone.slug)
          ) {
            failed += 1;
            const reason = 'Immutable remote ID/slug mismatch.';
            errors.push(`${phone.id}: ${reason}`);
            details.push({ id: phone.id, brand: phone.brand, status: 'failed', reason });
            continue;
          }

          const remoteUpdatedAt =
            typeof remoteData.updatedAt === 'string' ? remoteData.updatedAt : '';
          const remoteIsNewer = remoteUpdatedAt > phone.updatedAt;
          const remoteIsMoreComplete =
            remoteUpdatedAt === phone.updatedAt &&
            computeRecordCompleteness(remoteData) >
              computeRecordCompleteness(phone as unknown as Record<string, unknown>);

          if (remoteIsNewer || remoteIsMoreComplete) {
            skipped += 1;
            details.push({
              id: phone.id,
              brand: phone.brand,
              status: 'skipped',
              reason: remoteIsNewer
                ? `Remote updatedAt (${remoteUpdatedAt}) is newer than seed (${phone.updatedAt})`
                : 'Remote record has more complete metadata',
            });
            continue;
          }

          batch.set(ref, phone);
          pendingWrites += 1;
          updated += 1;
          details.push({ id: phone.id, brand: phone.brand, status: 'updated' });
        }

        if (pendingWrites > 0) {
          await batch.commit();
        }
      }

      res.status(200).json({
        totalSeed: body.phones.length,
        created,
        updated,
        skipped,
        failed,
        errors,
        details,
      });
    } catch (error) {
      console.error('migrateSmartphones failed:', error);
      res.status(500).json({
        error: 'Server migration batch failed while writing to Firestore.',
        code: 'MIGRATION_BATCH_ERROR',
      });
    }
  }
);
