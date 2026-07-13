'use client';

import { FormEvent, use, useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export default function DesignPackagesPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = use(params);
  const [sourceVersionIds, setSourceVersionIds] = useState('');
  const [designerId, setDesignerId] = useState('');
  const [scope, setScope] = useState('wall-signage');
  const [protectedContent, setProtectedContent] = useState('');
  const [packageId, setPackageId] = useState('');
  const [briefSummary, setBriefSummary] = useState('');
  const [openQuestions, setOpenQuestions] = useState('');
  const [status, setStatus] = useState('');

  async function createPackage(event: FormEvent) {
    event.preventDefault();
    setStatus('正在创建 Design Package…');
    const response = await fetch(`${API_BASE}/projects/${projectId}/design-packages`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        sourceVersionIds: sourceVersionIds.split(',').map((value) => value.trim()).filter(Boolean),
        intendedDesignerId: designerId.trim(),
        scope: scope.trim(),
        protectedContent: protectedContent.trim() ? JSON.parse(protectedContent) : undefined,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      setStatus(data.message ?? '创建失败');
      return;
    }
    setPackageId(data.id);
    setStatus(`已创建 ${data.id}，现在可以生成 AI Design Brief。`);
  }

  async function createBrief(event: FormEvent) {
    event.preventDefault();
    if (!packageId) {
      setStatus('请先创建 Design Package');
      return;
    }
    setStatus('正在生成 Design Brief…');
    const response = await fetch(`${API_BASE}/design-packages/${packageId}/briefs`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        sourceVersionIds: sourceVersionIds.split(',').map((value) => value.trim()).filter(Boolean),
        originalContent: { protectedContent: protectedContent.trim() || null },
        derivedSummary: briefSummary.trim(),
        openQuestions: openQuestions.split('\\n').map((value) => value.trim()).filter(Boolean),
      }),
    });
    const data = await response.json();
    setStatus(response.ok ? `Design Brief 已创建：${data.id}` : (data.message ?? '生成失败'));
  }

  return (
    <main style={{ maxWidth: 760, margin: '40px auto', padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Design Handoff（设计交接）</h1>
      <p>基于已冻结的 Survey Package 生成设计师可执行的 Design Package 与 AI Design Brief。受保护内容只读，不允许 AI 改写。</p>
      <form onSubmit={createPackage} style={{ display: 'grid', gap: 12, marginTop: 24 }}>
        <label>Source Version IDs（来源版本 ID）
          <input value={sourceVersionIds} onChange={(e) => setSourceVersionIds(e.target.value)} placeholder="version-001, version-002" required style={{ width: '100%' }} />
        </label>
        <label>Intended Designer ID（指定设计师 ID）
          <input value={designerId} onChange={(e) => setDesignerId(e.target.value)} required style={{ width: '100%' }} />
        </label>
        <label>Scope（设计范围）
          <input value={scope} onChange={(e) => setScope(e.target.value)} required style={{ width: '100%' }} />
        </label>
        <label>Protected Content JSON（受保护内容 JSON，可选）
          <textarea value={protectedContent} onChange={(e) => setProtectedContent(e.target.value)} rows={4} placeholder='{"customerText":"保持原文"}' style={{ width: '100%' }} />
        </label>
        <button type="submit">创建 Design Package（设计包）</button>
      </form>

      <form onSubmit={createBrief} style={{ display: 'grid', gap: 12, marginTop: 32 }}>
        <label>Derived Summary（AI 派生摘要）
          <textarea value={briefSummary} onChange={(e) => setBriefSummary(e.target.value)} rows={4} required style={{ width: '100%' }} />
        </label>
        <label>Open Questions（待确认问题，每行一项）
          <textarea value={openQuestions} onChange={(e) => setOpenQuestions(e.target.value)} rows={4} style={{ width: '100%' }} />
        </label>
        <button type="submit" disabled={!packageId}>生成 Design Brief（设计简报）</button>
      </form>

      {packageId && <p>当前 Design Package：<code>{packageId}</code></p>}
      {status && <p role="status">{status}</p>}
    </main>
  );
}
