import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo, useMotionValue, useTransform } from 'framer-motion';
import { GalleryItem } from '../data/samples';
import { IconClose, IconFlip, IconSpark, IconStar } from './Icons';

interface StackDeckProps {
  items: GalleryItem[];
  favorites: Set<string>;
  onMarkFavorite: (id: string, fav: boolean) => void;
  onLoadToSlots: (item: GalleryItem) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

interface TopCardProps {
  item: GalleryItem;
  showPrompt: boolean;
  onSwipe: (dir: 'left' | 'right') => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

const DraggableTopCard: React.FC<TopCardProps> = ({ item, showPrompt, onSwipe, onOpenLightbox }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-14, 14]);
  const favOpacity = useTransform(x, [30, 120], [0, 1]);
  const skipOpacity = useTransform(x, [-120, -30], [1, 0]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 110 || info.velocity.x > 500) {
      onSwipe('right');
    } else if (info.offset.x < -110 || info.velocity.x < -500) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      className="stack-card stack-top"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.92, y: 18, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      whileDrag={{ cursor: 'grabbing' }}
    >
      <motion.div className="swipe-stamp is-fav" style={{ opacity: favOpacity }}>
        收藏
      </motion.div>
      <motion.div className="swipe-stamp is-skip" style={{ opacity: skipOpacity }}>
        跳过
      </motion.div>

      {showPrompt ? (
        <div className="stack-prompt-view">
          <div className="stack-prompt-head">{item.titleZh}</div>
          <div className="tag-strip">
            {item.tags.map((t) => (
              <span key={t} className="mini-tag">
                {t}
              </span>
            ))}
          </div>
          <div className="back-prompt">{item.prompt}</div>
        </div>
      ) : (
        <div className="stack-media" onDoubleClick={() => onOpenLightbox(item)}>
          <img src={item.imageUrl} alt={item.titleZh} draggable={false} />
          <div className="stack-caption">
            <div className="tilted-title">{item.titleZh}</div>
            <div className="tilted-sub">{item.tags.join(' · ')}</div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// React Bits Stack：可拖拽甩飞的卡牌叠，左甩跳过、右甩收藏，配按钮与键盘快捷键
export const StackDeck: React.FC<StackDeckProps> = ({
  items,
  favorites,
  onMarkFavorite,
  onLoadToSlots,
  onOpenLightbox,
}) => {
  const [cursor, setCursor] = useState(0);
  const [history, setHistory] = useState<{ idx: number; item: GalleryItem; dir: 'left' | 'right'; prevFav: boolean }[]>(
    []
  );
  const [showPrompt, setShowPrompt] = useState(false);

  const remaining = items.slice(cursor);
  const topItem = remaining[0];

  const handleDecision = (dir: 'left' | 'right') => {
    if (!topItem) return;
    const prevFav = favorites.has(topItem.id);
    if (dir === 'right') {
      onMarkFavorite(topItem.id, true);
    }
    setHistory((h) => [...h, { idx: cursor, item: topItem, dir, prevFav }]);
    setCursor((c) => c + 1);
    setShowPrompt(false);
  };

  const handleUndo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    onMarkFavorite(last.item.id, last.prevFav);
    setHistory((h) => h.slice(0, -1));
    setCursor(last.idx);
    setShowPrompt(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowLeft') handleDecision('left');
      else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowRight') handleDecision('right');
      else if (e.key === 'f' || e.key === 'F') setShowPrompt((s) => !s);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!items.length) {
    return (
      <div className="empty-box">
        <p>当前筛选下没有可快筛的卡牌。</p>
      </div>
    );
  }

  return (
    <div className="stack-stage">
      <div className="stack-status-bar">
        <span>
          待快筛 <strong>{remaining.length}</strong> / {items.length} 张
        </span>
        <span className="stack-hint">左右拖拽甩卡，或按 J 跳过 / K 收藏 / F 看词</span>
      </div>

      {topItem ? (
        <>
          <div className="stack-pile">
            {remaining
              .slice(1, 3)
              .reverse()
              .map((bgItem, revIdx) => {
                const depth = remaining.slice(1, 3).length - revIdx;
                return (
                  <div
                    key={bgItem.id}
                    className="stack-card stack-under"
                    style={{
                      transform: `translateY(${depth * 12}px) scale(${1 - depth * 0.05}) rotate(${depth === 1 ? 2.5 : -3}deg)`,
                      opacity: 1 - depth * 0.18,
                      zIndex: 5 - depth,
                    }}
                  >
                    <img src={bgItem.imageUrl} alt="" aria-hidden="true" draggable={false} />
                  </div>
                );
              })}
            <AnimatePresence mode="popLayout">
              <DraggableTopCard
                key={topItem.id}
                item={topItem}
                showPrompt={showPrompt}
                onSwipe={handleDecision}
                onOpenLightbox={onOpenLightbox}
              />
            </AnimatePresence>
          </div>

          <div className="stack-controls">
            <button type="button" className="btn-ghost" onClick={() => handleDecision('left')}>
              <IconClose size={15} />
              跳过 (J)
            </button>
            <button type="button" className="btn-ghost" onClick={() => setShowPrompt((s) => !s)}>
              <IconFlip size={15} />
              {showPrompt ? '看图' : '看词 (F)'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => onLoadToSlots(topItem)}>
              <IconSpark size={15} />
              装回摇词器
            </button>
            <button type="button" className="btn-primary" onClick={() => handleDecision('right')}>
              <IconStar size={15} filled />
              收藏 (K)
            </button>
          </div>
          {history.length > 0 && (
            <button type="button" className="btn-link" onClick={handleUndo}>
              撤销上一张（已处理 {history.length} 张）
            </button>
          )}
        </>
      ) : (
        <div className="empty-box">
          <p>这一叠 {items.length} 张已经全部快筛完！</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '12px' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setCursor(0);
                setHistory([]);
              }}
            >
              重置重筛
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
