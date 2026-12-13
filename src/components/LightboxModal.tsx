import React, { useEffect, useRef, useState } from 'react';
import { GalleryItem } from '../data/samples';
import { copyToClipboard } from '../utils/clipboard';
import { IconCheck, IconClose, IconCopy, IconSpark, IconStar } from './Icons';

interface LightboxModalProps {
  item: GalleryItem | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFav: (id: string) => void;
  onLoadToSlots: (item: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  isFavorite,
  onClose,
  onToggleFav,
  onLoadToSlots,
}) => {
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    setCopied(false);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const handleCopy = async () => {
    const ok = await copyToClipboard(item.prompt);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="lightbox-box"
        role="dialog"
        aria-modal="true"
        aria-label={item.titleZh}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="lightbox-close icon-circle"
          aria-label="关闭图片预览"
          onClick={onClose}
        >
          <IconClose size={16} />
        </button>

        <div className="lightbox-media">
          <img src={item.originalUrl ?? item.imageUrl} alt={item.titleZh} />
        </div>

        <div className="lightbox-meta">
          <span className="eyebrow">{item.source === 'generated' ? '本机实测生成' : '预装灵感样片'}</span>
          <h3>{item.titleZh}</h3>

          <div className="tag-strip">
            {item.tags.map((t) => (
              <span key={t} className="mini-tag">
                {t}
              </span>
            ))}
          </div>

          <div className="lightbox-prompt-label">完整 Niji 8 Prompt</div>
          <pre className="lightbox-prompt">{item.prompt}</pre>

          <div className="lightbox-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onLoadToSlots(item);
                onClose();
              }}
            >
              <IconSpark size={15} />
              装回摇词器继续变体
            </button>
            <button type="button" className="btn-ghost" onClick={handleCopy}>
              {copied ? <IconCheck size={15} /> : <IconCopy size={15} />}
              {copied ? '已复制' : '复制 Prompt'}
            </button>
            <button
              type="button"
              className={`btn-ghost ${isFavorite ? 'is-fav-btn' : ''}`}
              onClick={() => onToggleFav(item.id)}
            >
              <IconStar size={15} filled={isFavorite} />
              {isFavorite ? '已收藏' : '收藏'}
            </button>
            <a className="btn-ghost" href={item.originalUrl ?? item.imageUrl} download={`${item.id}.${item.originalUrl ? 'png' : 'jpg'}`} target="_blank" rel="noreferrer">
              下载原图
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
