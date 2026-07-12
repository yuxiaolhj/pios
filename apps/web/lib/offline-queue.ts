export type OfflineCommand = {
  id: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string;
  createdAt: string;
};

const key = 'pios-offline-command-queue';

export function enqueue(command: Omit<OfflineCommand, 'id' | 'createdAt'>) {
  if (typeof window === 'undefined') return;
  const queue: OfflineCommand[] = JSON.parse(localStorage.getItem(key) ?? '[]');
  queue.push({ ...command, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(queue));
}

export function readQueue(): OfflineCommand[] {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem(key) ?? '[]');
}

export function removeCommand(id: string) {
  const queue = readQueue().filter((command) => command.id !== id);
  localStorage.setItem(key, JSON.stringify(queue));
}
