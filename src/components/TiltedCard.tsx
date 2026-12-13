import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GalleryItem } from '../data/samples';
import { copyToClipboard } from '../utils/clipboard';
import { IconCheck, IconCopy, IconFlip, IconSpark, IconStar } from './Icons';

interface TiltedCardProps {
  item: GalleryItem;
  isFavorite: boolean;
  onToggleFav: (id: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
  onLoadToSlots: (item: GalleryItem) => void;
}

// React Bits Tilted Card：随鼠标 3D 倾斜 + 镜面光泽层 + 180° Y 轴翻面查看完整英文 Prompt 与词槽
export const TiltedCard: React.FC<TiltedCardProps> = ({
  item,
  isFavorite,
  onToggleFav,
  onOpenLightbox,
  onLoadToSlots,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (flipped) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14; // max ~7deg
    const rx = (0.5 - py) * 14;
    setTilt({ rx, ry, gx: Math.round(px * 100), gy: Math.round(py * 100), active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const ok = await copyToClipboard(item.prompt);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const a = document.createElement('a');
    a.href = item.originalUrl ?? item.imageUrl;
    a.download = `${item.id}.${item.originalUrl ? 'png' : 'jpg'}`;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="tilted-wrap"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`tilted-inner ${flipped ? 'is-flipped' : ''}`}
        style={{
          transform: flipped
            ? 'rotateY(180deg)'
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.015 : 1})`,
        }}
      >
        {/* 正面：无遮挡高清作品图 + 悬浮镜面高光 */}
        <div className="tilted-face tilted-front">
          <button
            type="button"
            className="tilted-media-btn"
            onClick={() => onOpenLightbox(item)}
            aria-label={`放大查看 ${item.titleZh}`}
          >
            <img src={item.imageUrl} alt={item.titleZh} loading="lazy" draggable={false} />
            <div
              className="tilted-glare"
              style={{
                opacity: tilt.active ? 0.5 : 0,
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.48), transparent 60%)`,
              }}
            />
          </button>

          <div className="tilted-top-bar">
            <span className={`origin-chip ${item.source === 'generated' ? 'is-new' : ''}`}>
              {item.source === 'generated' ? '新生成' : '实测样片'}
            </span>
            <div className="tilted-top-actions">
              <button
                type="button"
                className="icon-pill"
                aria-label={`翻面查看 ${item.titleZh} 的提示词`}
                onClick={(e) => {
                  e.stopPropagation();
                  setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
                  setFlipped(true);
                }}
              >
                <IconFlip size={14} />
                <span>翻面</span>
              </button>
              <button
                type="button"
                className={`icon-circle ${isFavorite ? 'is-fav' : ''}`}
                aria-label={isFavorite ? `取消收藏 ${item.titleZh}` : `收藏 ${item.titleZh}`}
                aria-pressed={isFavorite}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFav(item.id);
                }}
              >
                <IconStar size={14} filled={isFavorite} />
              </button>
            </div>
          </div>

          <div className="tilted-caption">
            <div className="tilted-title">{item.titleZh}</div>
            <div className="tilted-sub">{item.tags.slice(0, 2).join(' · ')}</div>
          </div>
        </div>

        {/* 背面：完整英文 Prompt + 词槽标签 + 复用与下载 */}
        <div className="tilted-face tilted-back">
          <div className="back-head">
            <span className="back-title">{item.titleZh}</span>
            <button
              type="button"
              className="icon-pill"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(false);
              }}
              aria-label="翻回正面看图"
            >
              <IconFlip size={14} />
              <span>看图</span>
            </button>
          </div>

          <div className="tag-strip">
            {item.tags.map((t) => (
              <span key={t} className="mini-tag">
                {t}
              </span>
            ))}
          </div>

          <div className="back-prompt" tabIndex={0}>
            {item.prompt}
          </div>

          <div className="back-actions">
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                onLoadToSlots(item);
              }}
            >
              <IconSpark size={13} />
              装回摇词器
            </button>
            <button type="button" className="btn-ghost btn-sm" onClick={handleCopy}>
              {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
              {copied ? '已复制' : '复制词'}
            </button>
            <button type="button" className="btn-ghost btn-sm" onClick={handleDownload}>
              原图
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
