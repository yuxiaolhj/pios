'use client';

import { use, useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export default function PackageVersionPage({ params }: { params: Promise<{ packageId: string }> }) {
  const { packageId } = use(params);
  const [manifestHash, setManifestHash] = useState('');
  const [manifestItems, setManifestItems] = useState('[]');
  const [exceptions, setExceptions] = useState('[]');
  const [versionId, setVersionId] = useState('');
  const [actorId, setActorId] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');

  async function command(path: string, body?: unknown) {
    const response = await fetch(apiBase + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
      body: body ? JSON.stringify(body) : undefined,
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload?.message ?? payload?.error?.message ?? '命令失败');
    return payload;
  }

  async function create() {
    try {
      const payload = await command('/packages/' + packageId + '/versions', { manifestHash, sourceSnapshot: { manifestItems: JSON.parse(manifestItems), exceptions: JSON.parse(exceptions) } });
      setVersionId(payload.id);
      setMessage('Package Version 已创建：' + payload.id);
    } catch (error) { setMessage(error instanceof Error ? error.message : '创建失败'); }
  }

  async function transition(action: string, body?: unknown) {
    try {
      const payload = await command('/package-versions/' + versionId + '/' + action, body);
      setMessage(action + ' 完成：' + (payload.id ?? versionId));
    } catch (error) { setMessage(error instanceof Error ? error.message : '命令失败'); }
  }

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Package Version（资料包版本）</h1>
      <p>Package：{packageId}</p>
      <label>Manifest Hash<input value={manifestHash} onChange={(event) => setManifestHash(event.target.value)} /></label>
      <label>Manifest Items JSON<textarea value={manifestItems} onChange={(event) => setManifestItems(event.target.value)} /></label>
      <label>Exceptions JSON<textarea value={exceptions} onChange={(event) => setExceptions(event.target.value)} /></label>
      <button onClick={() => void create()}>创建版本</button>
      <p>Version ID：{versionId || '尚未创建'}</p>
      <button disabled={!versionId} onClick={() => void transition('submit')}>提交审核</button>
      <button disabled={!versionId} onClick={() => void transition('approve')}>批准</button>
      <hr />
      <label>Actor ID（负责人）<input value={actorId} onChange={(event) => setActorId(event.target.value)} /></label>
      <label>Freeze Reason（冻结理由）<input value={reason} onChange={(event) => setReason(event.target.value)} /></label>
      <button disabled={!versionId} onClick={() => void transition('freeze', { actorId, reason })}>冻结版本</button>
      <p role="status">{message}</p>
    </main>
  );
}