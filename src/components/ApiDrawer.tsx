import React, { useEffect, useRef, useState } from 'react';
import { ApiSettings } from '../utils/storage';
import { IconCheck, IconClose, IconSpark } from './Icons';

export interface QueueJob {
  id: string;
  titleZh: string;
  prompt: string;
  status: 'queued' | 'running' | 'done' | 'error';
  startedAt?: number;
  elapsedSec?: number;
  imageCount?: number;
  error?: string;
  retried?: boolean;
  cardId?: string;
  multiGroupId?: string;
  engineLabel?: string;
  coverUrl?: string;
  resultBatchId?: string;
}

interface ApiDrawerProps {
  open: boolean;
  settings: ApiSettings;
  jobs: QueueJob[];
  onClose: () => void;
  onSaveSettings: (next: ApiSettings) => void;
  onRetryJob: (jobId: string) => void;
}

export const ApiDrawer: React.FC<ApiDrawerProps> = ({
  open,
  settings,
  jobs,
  onClose,
  onSaveSettings,
  onRetryJob,
}) => {
  const [draft, setDraft] = useState<ApiSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);
  const [nowTick, setNowTick] = useState(Date.now());
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDraft(settings);
  }, [settings, open]);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    const hasRunning = jobs.some((j) => j.status === 'running');
    if (!hasRunning) return;
    const timer = window.setInterval(() => setNowTick(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [jobs]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...draft,
      baseUrl: draft.baseUrl.trim() || 'https://api.bblabu.chat/v1/images/generations',
      apiKey: draft.apiKey.trim(),
      model: draft.model.trim() || 'mj2-midjourney',
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="API 设置与生图队列"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <span className="eyebrow">BYOK · 直连生图</span>
            <h3>API 设置与生图队列</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-circle"
            aria-label="关闭 API 设置抽屉"
            onClick={onClose}
          >
            <IconClose size={16} />
          </button>
        </div>

        <form className="drawer-form" onSubmit={handleSubmit}>
          <div className="notice-banner">
            密钥仅保存在当前浏览器 <code>localStorage</code>，请求由浏览器直连目标接口（不经过 Cloudflare Workers 转发），彻底避开 100 秒超时。
          </div>

          <label className="field-group">
            <span>接口地址（默认直连域已验证 CORS）</span>
            <input
              type="url"
              value={draft.baseUrl}
              onChange={(e) => setDraft({ ...draft, baseUrl: e.target.value })}
              placeholder="https://api.bblabu.chat/v1/images/generations"
            />
          </label>

          <label className="field-group">
            <span>API Key（如 BBLABU 图像专用 Key）</span>
            <input
              type="password"
              value={draft.apiKey}
              onChange={(e) => setDraft({ ...draft, apiKey: e.target.value })}
              placeholder="sk-..."
              autoComplete="off"
            />
          </label>

          <label className="field-group">
            <span>模型标识</span>
            <input
              type="text"
              value={draft.model}
              onChange={(e) => setDraft({ ...draft, model: e.target.value })}
              placeholder="mj2-midjourney"
            />
          </label>

          <div className="field-group">
            <span>返回格式（如外链图加载慢可切 b64_json）</span>
            <div className="seg-group" role="radiogroup" aria-label="返回格式">
              {(['url', 'b64_json'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  role="radio"
                  aria-checked={draft.responseFormat === fmt}
                  className={`seg-btn ${draft.responseFormat === fmt ? 'active' : ''}`}
                  onClick={() => setDraft({ ...draft, responseFormat: fmt })}
                >
                  {fmt === 'url' ? 'URL 链接（推荐）' : 'Base64 内嵌'}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <span>最大并发数（规则上限 ≤ 3）</span>
            <div className="seg-group" role="radiogroup" aria-label="最大并发数">
              {([1, 2, 3] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={draft.maxConcurrency === n}
                  className={`seg-btn ${draft.maxConcurrency === n ? 'active' : ''}`}
                  onClick={() => setDraft({ ...draft, maxConcurrency: n })}
                >
                  {n} 并发
                </button>
              ))}
            </div>
          </div>

          <div className="drawer-form-actions">
            <button type="submit" className="btn-primary">
              {savedNotice ? <IconCheck size={15} /> : <IconSpark size={15} />}
              {savedNotice ? '已保存到本机浏览器' : '保存配置'}
            </button>
            {draft.apiKey && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  const cleared = { ...draft, apiKey: '' };
                  setDraft(cleared);
                  onSaveSettings(cleared);
                }}
              >
                清空 Key
              </button>
            )}
          </div>
        </form>

        <div className="drawer-queue">
          <div className="queue-head">
            <span>生成队列（单次约 95–150 秒）</span>
            <span className="queue-count">{jobs.length} 条记录</span>
          </div>
          {jobs.length === 0 ? (
            <p className="queue-empty">暂无生成任务。在主台摇出喜欢的词槽后，点「生成 4 连图」即可加入队列。</p>
          ) : (
            <div className="queue-list">
              {jobs.map((job) => {
                const liveSec =
                  job.status === 'running' && job.startedAt
                    ? Math.max(0, Math.round((nowTick - job.startedAt) / 1000))
                    : job.elapsedSec || 0;
                return (
                  <div key={job.id} className={`queue-item is-${job.status}`}>
                    <div className="queue-item-top">
                      <span className="queue-title">{job.titleZh}</span>
                      <span className={`status-badge is-${job.status}`}>
                        {job.status === 'queued' && '排队中'}
                        {job.status === 'running' && `生成中 ${liveSec}s`}
                        {job.status === 'done' && `完成 · ${job.imageCount || 0} 张 (${liveSec}s)`}
                        {job.status === 'error' && '请求中断'}
                      </span>
                    </div>
                    {job.error && <div className="queue-err">{job.error}</div>}
                    {job.status === 'error' && !job.retried && (
                      <button type="button" className="btn-ghost btn-sm" onClick={() => onRetryJob(job.id)}>
                        定向重试一次
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
