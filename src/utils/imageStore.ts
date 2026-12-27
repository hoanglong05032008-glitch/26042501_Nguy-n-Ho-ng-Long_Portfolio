import type { UploadedImageRecord } from '../types/portfolio';
import { getImageStorageKey } from './portfolioLogic';

const DB_NAME = 'nguyen-hoang-long-portfolio-images';
const STORE_NAME = 'slots';
const DB_VERSION = 1;

function openImageDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB open failed'));
  });
}

export async function loadAllImages(): Promise<Record<string, UploadedImageRecord>> {
  try {
    const db = await openImageDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const keysReq = store.getAllKeys();
      const valsReq = store.getAll();
      tx.oncomplete = () => {
        const result: Record<string, UploadedImageRecord> = {};
        keysReq.result.forEach((rawKey, idx) => {
          const val = valsReq.result[idx] as UploadedImageRecord | undefined;
          if (typeof rawKey === 'string' && val?.dataUrl) {
            const cleanId = rawKey.replace(/^portfolio-img:/, '');
            result[cleanId] = val;
          }
        });
        db.close();
        resolve(result);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('IndexedDB read failed'));
      };
    });
  } catch {
    return {};
  }
}

export async function saveImage(slotId: string, record: UploadedImageRecord): Promise<void> {
  try {
    const db = await openImageDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record, getImageStorageKey(slotId));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('IndexedDB save failed'));
      };
    });
  } catch {
    // Gracefully keep in-memory state if browser blocks IndexedDB
  }
}

export async function deleteImage(slotId: string): Promise<void> {
  try {
    const db = await openImageDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(getImageStorageKey(slotId));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('IndexedDB delete failed'));
      };
    });
  } catch {
    // Gracefully ignore storage errors
  }
}
