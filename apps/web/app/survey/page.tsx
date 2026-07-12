'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export default function SurveyWorkbenchPage() {
  const [projectId, setProjectId] = useState('');
  const [purpose, setPurpose] = useState('');
  const [ownerId, setOwnerId] = useState('');
  const [activityId, setActivityId] = useState('');
  const [message, setMessage] = useState('');

  async function createActivity(event: FormEvent) {
    event.preventDefault();
    setMessage('正在创建现场勘查活动…');
    const response = await fetch(apiBase + '/projects/' + projectId + '/survey-activities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify({ purpose, ownerId }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setMessage(payload?.message ?? payload?.error?.message ?? '创建失败');
      return;
    }
    setActivityId(payload.id);
    setMessage('现场勘查活动已创建：' + payload.id);
  }

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Survey Workbench（现场勘查工作台）</h1>
      <p>创建现场勘查活动，并将后续 Visit 记录接入同一项目范围。</p>
      <form onSubmit={createActivity} style={{ display: 'grid', gap: 12 }}>
        <label>Project ID<input required value={projectId} onChange={(event) => setProjectId(event.target.value)} /></label>
        <label>Purpose（勘查目的）<textarea required value={purpose} onChange={(event) => setPurpose(event.target.value)} /></label>
        <label>Owner ID（负责人）<input required value={ownerId} onChange={(event) => setOwnerId(event.target.value)} /></label>
        <button type="submit">创建现场勘查活动</button>
      </form>
      {activityId && (
        <p>
          Activity ID：{activityId} ｜ <Link href={'/survey/' + activityId}>记录 Visit</Link>
        </p>
      )}
      <p role="status">{message}</p>
    </main>
  );
}
