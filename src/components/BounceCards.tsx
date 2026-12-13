import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GalleryItem, UnboxBatch } from '../data/samples';
import { IconSpark, IconStar } from './Icons';

interface BounceCardsProps {
  batches: UnboxBatch[];
  activeBatchId: string;
  onSelectBatch: (id: string) => void;
  favorites: Set<string>;
  onToggleFav: (id: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
  onRemixBatch: (batch: UnboxBatch) => void;
}

function getFanTransforms(count: number): { rotate: number; x: number; y: number }[] {
  if (count <= 1) return [{ rotate: 0, x: 0, y: 0 }];
  if (count === 2) {
    return [
      { rotate: -6, x: -96, y: 6 },
      { rotate: 6, x: 96, y: 6 },
    ];
  }
  if (count === 3) {
    return [
      { rotate: -9, x: -165, y: 14 },
      { rotate: 0, x: 0, y: -4 },
      { rotate: 9, x: 165, y: 14 },
    ];
  }
  if (count === 4) {
    return [
      { rotate: -11, x: -195, y: 18 },
      { rotate: -3.5, x: -66, y: -4 },
      { rotate: 3.5, x: 66, y: -4 },
      { rotate: 11, x: 195, y: 18 },
    ];
  }
  if (count === 5) {
    return [
      { rotate: -13, x: -248, y: 22 },
      { rotate: -6.5, x: -124, y: 4 },
      { rotate: 0, x: 0, y: -6 },
      { rotate: 6.5, x: 124, y: 4 },
      { rotate: 13, x: 248, y: 22 },
    ];
  }
  return [
    { rotate: -15, x: -278, y: 26 },
    { rotate: -9, x: -167, y: 8 },
    { rotate: -3, x: -56, y: -4 },
    { rotate: 3, x: 56, y: -4 },
    { rotate: 9, x: 167, y: 8 },
    { rotate: 15, x: 278, y: 26 },
  ];
}

export const BounceCards: React.FC<BounceCardsProps> = ({
  batches,
  activeBatchId,
  onSelectBatch,
  favorites,
  onToggleFav,
  onOpenLightbox,
  onRemixBatch,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeBatch = batches.find((b) => b.id === activeBatchId) || batches[0];

  if (!activeBatch) return null;

  const isMulti = activeBatch.kind === 'multi-style';
  const cards = activeBatch.images.slice(0, isMulti ? 6 : 4);
  const transforms = getFanTransforms(cards.length);
  const heading = isMulti
    ? `多风格同屏开盒台（${cards.length} 种风格封面）`
    : `${cards.length} 连开盒台`;

  return (
    <section className="panel bounce-section" aria-label={heading}>
      <div className="section-head">
        <div className="section-title-group">
          <span className="eyebrow">
            {isMulti ? 'REACT BITS · MULTI-STYLE BOUNCE CARDS' : 'REACT BITS · BOUNCE CARDS'}
          </span>
          <h2>{heading}</h2>
          <span className="section-sub">
            {isMulti
              ? '每组展示一张封面，点击图片放大，点左上角查看整组'
              : '悬停或聚焦任意牌面可扶正弹开，点击直进高清灯箱'}
          </span>
        </div>
        <div className="batch-actions">
          <div className="pill-row" role="tablist" aria-label="选择开盒批次">
            {batches.map((b) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={b.id === activeBatch.id}
                className={`pill-btn ${b.id === activeBatch.id ? 'active' : ''} ${b.kind === 'multi-style' ? 'is-multi-pill' : ''}`}
                onClick={() => {
                  setHoveredIdx(null);
                  onSelectBatch(b.id);
                }}
              >
                {b.source === 'generated' ? '新 · ' : ''}
                {b.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => onRemixBatch(activeBatch)}
          >
            <IconSpark size={14} />
            用这组词继续摇
          </button>
        </div>
      </div>

      <div className={`bounce-stage ${cards.length >= 5 ? 'is-wide-fan' : ''}`} onMouseLeave={() => setHoveredIdx(null)}>
        {cards.map((item, idx) => {
          const base = transforms[idx] || transforms[0];
          const isHovered = hoveredIdx === idx;
          let targetX = base.x;
          let targetY = base.y;
          let targetRotate = base.rotate;
          let targetScale = 1;
          let zIndex = idx + 1;

          if (hoveredIdx !== null) {
            if (isHovered) {
              targetRotate = 0;
              targetY = -16;
              targetScale = 1.1;
              zIndex = 20;
            } else {
              const pushDist = cards.length >= 5 ? 64 : 72;
              const push = idx < hoveredIdx ? -pushDist : pushDist;
              targetX = base.x + push;
              targetY = base.y + 10;
              targetScale = 0.95;
            }
          }

          const isFav = favorites.has(item.id);
          const singleBatch = isMulti && batches.find((b) => b.id === item.batchId);

          return (
            <motion.div
              key={item.id}
              className={`bounce-card ${cards.length >= 5 ? 'is-multi' : ''} ${isHovered ? 'is-focused' : ''}`}
              initial={{ opacity: 0, scale: 0.78, y: 40 }}
              animate={{
                opacity: 1,
                x: targetX,
                y: targetY,
                rotate: targetRotate,
                scale: targetScale,
              }}
              transition={{
                type: 'spring',
                stiffness: 340,
                damping: 22,
                mass: 0.85,
              }}
              style={{ zIndex }}
              onMouseEnter={() => setHoveredIdx(idx)}
            >
              <button
                type="button"
                className="bounce-card-trigger"
                onFocus={() => setHoveredIdx(idx)}
                onClick={() => onOpenLightbox(item)}
                aria-label={`放大查看 ${item.titleZh}`}
              >
                <img src={item.imageUrl} alt={item.titleZh} loading="eager" draggable={false} />
                <span className="bounce-index">
                  {isMulti ? item.engineLabel || item.tags[0] || `#${idx + 1}` : `#${idx + 1}`}
                </span>
              </button>
              {singleBatch && (
                <button
                  type="button"
                  className="bounce-style-jump"
                  onClick={(e) => {
                    e.stopPropagation();
                    setHoveredIdx(null);
                    onSelectBatch(item.batchId);
                  }}
                >
                  看 {singleBatch.images.length} 张
                </button>
              )}
              <button
                type="button"
                className={`card-fav-dot ${isFav ? 'active' : ''}`}
                aria-label={isFav ? `取消收藏 ${item.titleZh}` : `收藏 ${item.titleZh}`}
                aria-pressed={isFav}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFav(item.id);
                }}
              >
                <IconStar size={14} filled={isFav} />
              </button>
            </motion.div>
          );
        })}
      </div>

      <div className="bounce-foot">
        <div className="bounce-foot-title">{activeBatch.titleZh}</div>
        <div className="tag-strip">
          {(isMulti
            ? cards.map((c) => c.engineLabel || c.tags[0]).filter(Boolean)
            : activeBatch.images[0]?.tags || []
          ).map((t, i) => (
            <span key={`${t}-${i}`} className="mini-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
