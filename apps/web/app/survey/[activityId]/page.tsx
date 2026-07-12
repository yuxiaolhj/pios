'use client';

import { FormEvent, useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export default function VisitPage({ params }: { params: { activityId: string } }) {
  const [recorderId, setRecorderId] = useState('');
  const [occurredAt, setOccurredAt] = useState(new Date().toISOString().slice(0, 16));
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');

  async function recordVisit(event: FormEvent) {
    event.preventDefault();
    setMessage('正在保存到访记录…');
    const response = await fetch(apiBase + '/survey-activities/' + params.activityId + '/visits', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: JSON.stringify({
        recorderId,
        occurredAt: new Date(occurredAt).toISOString(),
        notes,
      }),
    });
    const payload = await response.json();
    setMessage(response.ok ? '到访记录已保存：' + payload.id : (payload?.message ?? '保存失败'));
  }

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Visit（到访记录）</h1>
      <p>Survey Activity：{params.activityId}</p>
      <form onSubmit={recordVisit} style={{ display: 'grid', gap: 12 }}>
        <label>
          Recorder ID（记录人）
          <input required value={recorderId} onChange={(event) => setRecorderId(event.target.value)} />
        </label>
        <label>
          Occurred At（到访时间）
          <input required type="datetime-local" value={occurredAt} onChange={(event) => setOccurredAt(event.target.value)} />
        </label>
        <label>
          Notes（现场备注）
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} />
        </label>
        <button type="submit">保存到访记录</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}
