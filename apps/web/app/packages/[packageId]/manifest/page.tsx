'use client';

import { use, useState } from 'react';

type Item = { itemType: string; sourceId: string; sourceVersionId: string };
type ExceptionItem = { description: string; severity: string; owner: string };

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

async function digest(value: string) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export default function ManifestEditorPage({ params }: { params: Promise<{ packageId: string }> }) {
  const { packageId } = use(params);
  const [items, setItems] = useState<Item[]>([]);
  const [exceptions, setExceptions] = useState<ExceptionItem[]>([]);
  const [item, setItem] = useState<Item>({ itemType: 'asset', sourceId: '', sourceVersionId: '' });
  const [exception, setException] = useState<ExceptionItem>({ description: '', severity: 'blocking', owner: '' });
  const [message, setMessage] = useState('');

  async function createVersion() {
    const sourceSnapshot = { manifestItems: items, exceptions };
    const manifestHash = await digest(JSON.stringify(sourceSnapshot));
    const response = await fetch(apiBase + '/packages/' + packageId + '/versions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify({ manifestHash, sourceSnapshot }),
    });
    const payload = await response.json();
    setMessage(response.ok ? 'Package Version 已创建：' + payload.id : (payload?.message ?? '创建失败'));
  }

  return (
    <main style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Manifest Editor（资料包清单编辑器）</h1>
      <h2>Manifest Items（清单项）</h2>
      <div style={{ display: 'grid', gap: 8 }}>
        <input placeholder="Item Type" value={item.itemType} onChange={(e) => setItem({ ...item, itemType: e.target.value })} />
        <input placeholder="Source ID" value={item.sourceId} onChange={(e) => setItem({ ...item, sourceId: e.target.value })} />
        <input placeholder="Source Version ID" value={item.sourceVersionId} onChange={(e) => setItem({ ...item, sourceVersionId: e.target.value })} />
        <button onClick={() => { setItems([...items, item]); setItem({ itemType: 'asset', sourceId: '', sourceVersionId: '' }); }}>添加清单项</button>
      </div>
      <ul>{items.map((entry, index) => <li key={index}>{entry.itemType} / {entry.sourceId} / {entry.sourceVersionId} <button onClick={() => setItems(items.filter((_, i) => i !== index))}>删除</button></li>)}</ul>
      <h2>Exceptions（例外项）</h2>
      <div style={{ display: 'grid', gap: 8 }}>
        <input placeholder="Description" value={exception.description} onChange={(e) => setException({ ...exception, description: e.target.value })} />
        <select value={exception.severity} onChange={(e) => setException({ ...exception, severity: e.target.value })}>
          <option value="blocking">Blocking（阻断）</option>
          <option value="non_blocking">Non-blocking（非阻断）</option>
        </select>
        <input placeholder="Owner" value={exception.owner} onChange={(e) => setException({ ...exception, owner: e.target.value })} />
        <button onClick={() => { setExceptions([...exceptions, exception]); setException({ description: '', severity: 'blocking', owner: '' }); }}>添加例外</button>
      </div>
      <ul>{exceptions.map((entry, index) => <li key={index}>{entry.severity} / {entry.description} / {entry.owner} <button onClick={() => setExceptions(exceptions.filter((_, i) => i !== index))}>删除</button></li>)}</ul>
      <button onClick={() => void createVersion()}>生成 Package Version</button>
      <p role="status">{message}</p>
      <h2>JSON Preview（JSON预览）</h2>
      <pre>{JSON.stringify({ manifestItems: items, exceptions }, null, 2)}</pre>
    </main>
  );
}
