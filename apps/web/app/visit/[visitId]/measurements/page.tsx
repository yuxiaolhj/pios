'use client';

import { FormEvent, use, useEffect, useState } from 'react';
import { enqueue } from '../../../../lib/offline-queue';
import { installOfflineSyncListener } from '../../../../lib/offline-sync';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';
type OfflineSyncResult = { id: string; status: 'synced' | 'failed' };

export default function MeasurementPage({ params }: { params: Promise<{ visitId: string }> }) {
  const { visitId } = use(params);
  const [targetRef, setTargetRef] = useState('');
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState('mm');
  const [method, setMethod] = useState('tape_measure');
  const [confidence, setConfidence] = useState('observed');
  const [message, setMessage] = useState('');

  useEffect(() => installOfflineSyncListener((results: OfflineSyncResult[]) => {
    const failed = results.filter((result: OfflineSyncResult) => result.status === 'failed').length;
    setMessage(failed ? '联网同步部分失败，请稍后重试。' : '离线记录已同步。');
  }), []);

  async function save(event: FormEvent) {
    event.preventDefault();
    const body = JSON.stringify({ targetRef, value: Number(value), unit, method, confidence });
    const headers = { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() };
    try {
      const response = await fetch(apiBase + '/visits/' + visitId + '/measurements', { method: 'POST', headers, body });
      const payload = await response.json();
      setMessage(response.ok ? '尺寸记录已保存：' + payload.id : (payload?.message ?? '保存失败'));
    } catch {
      enqueue({ url: apiBase + '/visits/' + visitId + '/measurements', method: 'POST', headers, body });
      setMessage('当前无网络，尺寸记录已暂存，联网后可同步。');
    }
  }

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Measurement（尺寸记录）</h1>
      <p>Visit：{visitId}</p>
      <form onSubmit={save} style={{ display: 'grid', gap: 12 }}>
        <label>Target Ref（测量目标）<input required value={targetRef} onChange={(event) => setTargetRef(event.target.value)} /></label>
        <label>Value（数值）<input required type="number" step="0.01" value={value} onChange={(event) => setValue(event.target.value)} /></label>
        <label>Unit（单位）<input required value={unit} onChange={(event) => setUnit(event.target.value)} /></label>
        <label>Method（方法）<input required value={method} onChange={(event) => setMethod(event.target.value)} /></label>
        <label>Confidence（置信度）
          <select value={confidence} onChange={(event) => setConfidence(event.target.value)}>
            <option value="observed">Observed（现场测得）</option>
            <option value="estimated">Estimated（估算）</option>
            <option value="customer_provided">Customer Provided（客户提供）</option>
          </select>
        </label>
        <button type="submit">保存尺寸</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}
