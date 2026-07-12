'use client';

import { useState } from 'react';

type Item = { itemType: string; sourceId: string; sourceVersionId: string };
type ExceptionItem = { description: string; severity: string; owner: string };

export default function ManifestEditorPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [exceptions, setExceptions] = useState<ExceptionItem[]>([]);
  const [item, setItem] = useState<Item>({ itemType: 'asset', sourceId: '', sourceVersionId: '' });
  const [exception, setException] = useState<ExceptionItem>({ description: '', severity: 'blocking', owner: '' });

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

      <h2>JSON Preview（JSON预览）</h2>
      <pre>{JSON.stringify({ manifestItems: items, exceptions }, null, 2)}</pre>
    </main>
  );
}
