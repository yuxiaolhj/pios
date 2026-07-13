import { readPhotoQueue, removePhoto } from './offline-photo-queue';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';
type OfflinePhotoSyncResult = Awaited<ReturnType<typeof syncOfflinePhotos>>;

export async function syncOfflinePhotos() {
  const queue = await readPhotoQueue();
  const results: Array<{ id: string; status: 'synced' | 'failed' }> = [];

  for (const photo of queue) {
    let synced = false;
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        const intent = await fetch(apiBase + '/storage/upload-intents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Workspace-Id': photo.workspaceId, 'Idempotency-Key': crypto.randomUUID() },
          body: JSON.stringify({ mimeType: photo.file.type, byteSize: photo.file.size }),
        });
        if (!intent.ok) continue;
        const intentPayload = await intent.json();

        const uploaded = await fetch(intentPayload.uploadUrl, {
          method: 'PUT',
          headers: { 'Content-Type': photo.file.type },
          body: photo.file,
        });
        if (!uploaded.ok) continue;

        const registered = await fetch(apiBase + '/storage/assets/' + photo.assetId + '/versions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Workspace-Id': photo.workspaceId, 'Idempotency-Key': crypto.randomUUID() },
          body: JSON.stringify({
            visitId: photo.visitId,
            storageKey: intentPayload.key,
            mimeType: photo.file.type,
            byteSize: photo.file.size,
            assetClass: 'site_photo',
          }),
        });
        if (!registered.ok) continue;

        await removePhoto(photo.id);
        results.push({ id: photo.id, status: 'synced' });
        synced = true;
        break;
      } catch {
        // Retry transient network failures.
      }
    }
    if (!synced) results.push({ id: photo.id, status: 'failed' });
  }

  return results;
}

export function installOfflinePhotoSyncListener(
  onComplete?: (results: OfflinePhotoSyncResult) => void,
) {
  if (typeof window === 'undefined') return () => undefined;
  const handler = async () => {
    const results = await syncOfflinePhotos();
    onComplete?.(results);
  };
  window.addEventListener('online', handler);
  return () => window.removeEventListener('online', handler);
}
