import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GalleryItem } from '../data/samples';
import { TiltedCard } from './TiltedCard';

interface MasonryGalleryProps {
  items: GalleryItem[];
  keepPairs?: boolean;
  favorites: Set<string>;
  onToggleFav: (id: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
  onLoadToSlots: (item: GalleryItem) => void;
}

// React Bits Masonry：响应式多列弹簧瀑布流，支持筛选后平滑重排
export const MasonryGallery: React.FC<MasonryGalleryProps> = ({
  items,
  keepPairs = false,
  favorites,
  onToggleFav,
  onOpenLightbox,
  onLoadToSlots,
}) => {
  const [viewportCols, setCols] = useState(4);
  const cols = keepPairs && viewportCols === 3 ? 2 : viewportCols;

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 1220) setCols(4);
      else if (w >= 900) setCols(3);
      else if (w >= 580) setCols(2);
      else setCols(1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const columns = useMemo(() => {
    const buckets: GalleryItem[][] = Array.from({ length: cols }, () => []);
    items.forEach((item, idx) => {
      buckets[idx % cols].push(item);
    });
    return buckets;
  }, [items, cols]);

  if (!items.length) {
    return (
      <div className="empty-box">
        <p>当前筛选条件下还没有作品，换个筛选条件或去上方摇一组新词生成吧。</p>
      </div>
    );
  }

  return (
    <div className="masonry-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {columns.map((colItems, colIdx) => (
        <div key={colIdx} className="masonry-col">
          <AnimatePresence mode="popLayout">
            {colItems.map((item) => (
              <TiltedCard
                key={item.id}
                item={item}
                isFavorite={favorites.has(item.id)}
                onToggleFav={onToggleFav}
                onOpenLightbox={onOpenLightbox}
                onLoadToSlots={onLoadToSlots}
              />
            ))}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};
