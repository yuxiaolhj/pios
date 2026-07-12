export type OfflinePhoto = {
  id: string;
  visitId: string;
  workspaceId: string;
  assetId: string;
  file: File;
  createdAt: string;
};

const dbName = 'pios-offline';
const storeName = 'photos';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function enqueuePhoto(input: Omit<OfflinePhoto, 'id' | 'createdAt'>) {
  const db = await openDb();
  const photo = { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction(storeName, 'readwrite').objectStore(storeName).add(photo);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
  return photo.id;
}

export async function readPhotoQueue(): Promise<OfflinePhoto[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, 'readonly').objectStore(storeName).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function removePhoto(id: string) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction(storeName, 'readwrite').objectStore(storeName).delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
