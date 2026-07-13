'use client';

import { use, useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export default function AmendmentPage({ params }: { params: Promise<{ packageId: string }> }) {
  const { packageId } = use(params);
  const [snapshot, setSnapshot] = useState('{"manifestItems":[],"exceptions":[]}');
  const [exceptionIndex, setExceptionIndex] = useState('0');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');

  async function hash(value: string) {
    const bytes = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  async function amend() {
    try {
      const preview = await fetch(apiBase + '/package-versions/amend-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
        body: JSON.stringify({ sourceSnapshot: JSON.parse(snapshot), exceptionIndex: Number(exceptionIndex), reason }),
      });
      const previewPayload = await preview.json();
      if (!preview.ok) throw new Error(previewPayload?.message ?? '修订预览失败');

      const amended = await fetch(apiBase + '/packages/' + packageId + '/versions/amend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
        body: JSON.stringify({ manifestHash: await hash(JSON.stringify(previewPayload)), sourceSnapshot: previewPayload }),
      });
      const amendedPayload = await amended.json();
      setMessage(amended.ok ? '新修订版本已创建：' + amendedPayload.id : (amendedPayload?.message ?? '新版本创建失败'));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : '修订失败');
    }
  }

  return (
    <main style={{ maxWidth: 800, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Amendment（修订）</h1>
      <p>Package：{packageId}</p>
      <p>修订人由认证身份自动确定，不允许手工填写。</p>
      <label>Source Snapshot JSON<textarea value={snapshot} onChange={(event) => setSnapshot(event.target.value)} /></label>
      <label>Exception Index<input type="number" value={exceptionIndex} onChange={(event) => setExceptionIndex(event.target.value)} /></label>
      <label>Resolution Reason<input value={reason} onChange={(event) => setReason(event.target.value)} /></label>
      <button onClick={() => void amend()}>生成修订版本</button>
      <p role="status">{message}</p>
    </main>
  );
}
