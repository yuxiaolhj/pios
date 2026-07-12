'use client';

import { useEffect, useState } from 'react';
import { OfflinePhoto, readPhotoQueue, removePhoto } from '../../../lib/offline-photo-queue';
import { syncOfflinePhotos } from '../../../lib/offline-photo-sync';

export default function OfflinePhotosPage() {
  const [photos, setPhotos] = useState<OfflinePhoto[]>([]);
  const refresh = () => { void readPhotoQueue().then(setPhotos); };

  useEffect(refresh, []);

  async function sync() {
    await syncOfflinePhotos();
    refresh();
  }

  return (
    <main style={{ maxWidth: 800, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Offline Photos（离线照片）</h1>
      <p>待上传照片仍未登记为 Asset Version。</p>
      <button onClick={() => void sync()}>立即上传</button>
      <button onClick={refresh} style={{ marginLeft: 8 }}>刷新</button>
      {photos.length === 0 ? <p>当前没有待上传照片。</p> : (
        <ul>
          {photos.map((photo) => (
            <li key={photo.id} style={{ marginTop: 12 }}>
              <strong>{photo.file.name}</strong>
              <span> {photo.file.type} / {photo.file.size} bytes</span>
              <button onClick={() => { void removePhoto(photo.id).then(refresh); }} style={{ marginLeft: 8 }}>
                删除
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
