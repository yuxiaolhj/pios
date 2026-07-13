import { readQueue, removeCommand, OfflineCommand } from './offline-queue';

const maxAttempts = 3;

export async function syncOfflineQueue() {
  const queue = readQueue();
  const results: Array<{ id: string; status: 'synced' | 'failed' }> = [];

  for (const command of queue) {
    let synced = false;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        const response = await fetch(command.url, {
          method: command.method,
          headers: command.headers,
          body: command.body,
        });
        if (response.ok || response.status === 409) {
          removeCommand(command.id);
          results.push({ id: command.id, status: 'synced' });
          synced = true;
          break;
        }
      } catch {
        // Retry transient network failures.
      }
    }
    if (!synced) results.push({ id: command.id, status: 'failed' });
  }

  return results;
}

type OfflineSyncResult = Awaited<ReturnType<typeof syncOfflineQueue>>;

export function installOfflineSyncListener(
  onComplete?: (results: OfflineSyncResult) => void,
) {
  if (typeof window === 'undefined') return () => undefined;
  const handler = async () => {
    const results = await syncOfflineQueue();
    onComplete?.(results);
  };
  window.addEventListener('online', handler);
  return () => window.removeEventListener('online', handler);
}
