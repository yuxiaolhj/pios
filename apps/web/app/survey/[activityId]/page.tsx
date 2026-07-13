'use client';

import { FormEvent, use, useEffect, useState } from 'react';
import { installOfflinePhotoSyncListener } from '../../../lib/offline-photo-sync';
import { enqueuePhoto } from '../../../lib/offline-photo-queue';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export default function VisitPage({ params }: { params: Promise<{ activityId: string }> }) {
  const { activityId } = use(params);
  const [recorderId, setRecorderId] = useState('');
  const [occurredAt, setOccurredAt] = useState(new Date().toISOString().slice(0, 16));
  const [notes, setNotes] = useState('');
  const [workspaceId, setWorkspaceId] = useState('');
  const [assetId, setAssetId] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [visitId, setVisitId] = useState('');

  useEffect(() => installOfflinePhotoSyncListener(() => undefined), []);

  async function recordVisit(event: FormEvent) {
    event.preventDefault();
    setMessage('正在保存到访记录…');
    const response = await fetch(apiBase + '/survey-activities/' + activityId + '/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify({ recorderId, occurredAt: new Date(occurredAt).toISOString(), notes }),
    });
    const payload = await response.json();
    if (response.ok) setVisitId(payload.id);
    setMessage(response.ok ? '到访记录已保存：' + payload.id : (payload?.message ?? '保存失败'));
  }

  async function uploadPhoto(event: FormEvent) {
    event.preventDefault();
    if (!photo || !assetId || !workspaceId || !visitId) {
      setMessage('请先保存 Visit，并填写 Workspace ID、Asset ID 后选择照片');
      return;
    }
    setMessage('正在获取上传地址…');
    try {
      const intent = await fetch(apiBase + '/storage/upload-intents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Workspace-Id': workspaceId, 'Idempotency-Key': crypto.randomUUID() },
        body: JSON.stringify({ mimeType: photo.type, byteSize: photo.size }),
      });
      const intentPayload = await intent.json();
      if (!intent.ok) {
        setMessage(intentPayload?.message ?? '获取上传地址失败');
        return;
      }
      const uploaded = await fetch(intentPayload.uploadUrl, { method: 'PUT', headers: { 'Content-Type': photo.type }, body: photo });
      if (!uploaded.ok) {
        setMessage('照片直传失败');
        return;
      }
      const registered = await fetch(apiBase + '/storage/assets/' + assetId + '/versions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Workspace-Id': workspaceId, 'Idempotency-Key': crypto.randomUUID() },
        body: JSON.stringify({ visitId, storageKey: intentPayload.key, mimeType: photo.type, byteSize: photo.size, assetClass: 'site_photo' }),
      });
      const registeredPayload = await registered.json();
      setMessage(registered.ok ? '照片已登记为 Asset Version：' + registeredPayload.assetVersionId : (registeredPayload?.message ?? '照片登记失败'));
    } catch {
      await enqueuePhoto({ visitId, workspaceId, assetId, file: photo });
      setMessage('当前无网络，照片已暂存，联网后可上传。');
    }
  }

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Visit（到访记录）</h1>
      <p>Survey Activity：{activityId}</p>
      <form onSubmit={recordVisit} style={{ display: 'grid', gap: 12 }}>
        <label>Recorder ID（记录人）<input required value={recorderId} onChange={(event) => setRecorderId(event.target.value)} /></label>
        <label>Occurred At（到访时间）<input required type="datetime-local" value={occurredAt} onChange={(event) => setOccurredAt(event.target.value)} /></label>
        <label>Notes（现场备注）<textarea value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
        <button type="submit">保存到访记录</button>
      </form>
      <hr />
      <h2>Site Photo（现场照片）</h2>
      <form onSubmit={uploadPhoto} style={{ display: 'grid', gap: 12 }}>
        <label>Workspace ID<input required value={workspaceId} onChange={(event) => setWorkspaceId(event.target.value)} /></label>
        <label>Asset ID<input required value={assetId} onChange={(event) => setAssetId(event.target.value)} /></label>
        <input required type="file" accept="image/*" onChange={(event) => setPhoto(event.target.files?.[0] ?? null)} />
        <button type="submit">上传并登记照片</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}