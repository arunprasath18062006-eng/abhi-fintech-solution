import { useEffect, useRef, useState } from 'react';
import type { LightboxItem } from '../types';
import { PosterFallbackCard } from './FallbackVisuals';
import { SmartImage } from './SmartImage';

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const isOpen = activeIndex !== null && items.length > 0;
  const safeIndex = isOpen ? (activeIndex + items.length) % items.length : 0;
  const currentItem = isOpen ? items[safeIndex] : null;

  useEffect(() => {
    setZoomed(false);
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
      stageRef.current.scrollLeft = 0;
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onNavigate((safeIndex - 1 + items.length) % items.length);
      else if (e.key === 'ArrowRight') onNavigate((safeIndex + 1) % items.length);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items.length, onClose, onNavigate, safeIndex]);

  if (!isOpen || !currentItem) return null;

  const handleToggleZoom = () => {
    setZoomed((prev) => {
      const next = !prev;
      if (!next && stageRef.current) {
        stageRef.current.scrollTop = 0;
        stageRef.current.scrollLeft = 0;
      }
      return next;
    });
  };

  return (
    <div
      id="lightbox-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/95 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-w-5xl w-full bg-surface-container rounded-xl overflow-hidden shadow-2xl border border-secondary/40 flex flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-primary text-on-primary border-b border-secondary/30">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm font-extrabold tabular-nums shrink-0">
              {safeIndex + 1} / {items.length}
            </span>
            <span className="font-title text-label-lg sm:text-title-md font-bold text-on-primary truncate">
              {currentItem.caption}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Toggle zoom"
              onClick={handleToggleZoom}
              className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:bg-on-primary/15 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {zoomed ? 'zoom_out' : 'zoom_in'}
              </span>
            </button>
            <button
              type="button"
              aria-label="Close preview"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="relative flex items-center justify-center bg-surface-container-low overflow-auto max-h-[82vh] min-h-[300px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((safeIndex - 1 + items.length) % items.length);
            }}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/85 text-on-primary border border-secondary/60 flex items-center justify-center shadow-lg hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <SmartImage
            src={currentItem.src}
            alt={currentItem.caption || 'Enlarged photo'}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleZoom();
            }}
            className={`transition-transform duration-200 select-none ${
              zoomed
                ? 'w-auto max-w-none scale-125 sm:scale-150 origin-center cursor-zoom-out my-8'
                : 'w-full max-h-[80vh] object-contain cursor-zoom-in'
            }`}
            fallbackNode={
              <PosterFallbackCard
                title="ABHI FINTECH SOLUTIONS — Madurai"
                caption={currentItem.caption || 'Financial Planning Guide'}
                icon="verified_user"
                variant="lightbox"
              />
            }
          />

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((safeIndex + 1) % items.length);
            }}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary/85 text-on-primary border border-secondary/60 flex items-center justify-center shadow-lg hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
