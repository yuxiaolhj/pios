'use client';

import { useEffect, useState } from 'react';
import { OfflineCommand, readQueue, removeCommand } from '../../lib/offline-queue';
import { syncOfflineQueue } from '../../lib/offline-sync';

export default function OfflineQueuePage() {
  const [queue, setQueue] = useState<OfflineCommand[]>([]);

  function refresh() {
    setQueue(readQueue());
  }

  useEffect(refresh, []);

  async function sync() {
    await syncOfflineQueue();
    refresh();
  }

  return (
    <main style={{ maxWidth: 800, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Offline Queue（离线队列）</h1>
      <p>这些记录尚未被服务器确认，不应直接视为已完成业务事实。</p>
      <button onClick={() => void sync()}>立即同步</button>
      <button onClick={refresh} style={{ marginLeft: 8 }}>刷新</button>
      {queue.length === 0 ? <p>当前没有待处理记录。</p> : (
        <ul>
          {queue.map((command) => (
            <li key={command.id} style={{ marginTop: 12 }}>
              <code>{command.method} {command.url}</code>
              <small> 创建于 {command.createdAt}</small>
              <button onClick={() => { removeCommand(command.id); refresh(); }} style={{ marginLeft: 8 }}>
                删除
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
