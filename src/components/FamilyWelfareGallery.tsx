import { useState } from 'react';
import {
  ASSETS,
  FEATURED_GALLERY_ITEM,
  GALLERY_ITEMS,
  LIGHTBOX_INDEX,
} from '../data/assets';
import type { Language } from '../types';
import { PosterFallbackCard } from './FallbackVisuals';

interface FamilyWelfareGalleryProps {
  lang: Language;
  headerHeight: number;
  onOpenLightbox: (index: number) => void;
}

const POSTER_ICONS: Record<string, string> = {
  'featured-banner': 'family_restroom',
  'lic-1': 'savings',
  'lic-2': 'school',
  'lic-3': 'trending_up',
  'lic-4': 'verified_user',
  'lic-5': 'account_balance_wallet',
  'lic-6': 'assured_workload',
  'lic-7': 'shield',
  'lic-8': 'payments',
  'lic-9': 'auto_stories',
  'lic-10': 'home',
  'lic-11': 'workspace_premium',
  'lic-12': 'diversity_3',
};

function GalleryImageWithWatermark({
  src,
  alt,
  caption,
  title,
  icon,
  variant = 'card',
}: {
  src: string;
  alt: string;
  caption: string;
  title: string;
  icon: string;
  variant?: 'featured' | 'card';
}) {
  const [posterFailed, setPosterFailed] = useState(false);
  const [watermarkFailed, setWatermarkFailed] = useState(false);

  if (posterFailed) {
    return (
      <PosterFallbackCard
        title={title}
        caption={caption}
        icon={icon}
        variant={variant}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-surface-container-low ${
        variant === 'card'
          ? 'flex-1 flex items-center justify-center'
          : ''
      }`}
    >
      <img
        src={src}
        alt={alt}
        loading={variant === 'featured' ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setPosterFailed(true)}
        className={
          variant === 'card'
            ? 'w-full h-auto max-h-[520px] object-contain block'
            : 'w-full h-auto block'
        }
      />
      {!watermarkFailed && (
        <div
          aria-hidden="true"
          className={`pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center opacity-20 ${
            variant === 'featured' ? 'gap-1.5' : 'gap-1'
          }`}
        >
          <img
            src={ASSETS.advisorAvatar}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setWatermarkFailed(true)}
            className={`${
              variant === 'featured' ? 'w-14 h-14 sm:w-20 sm:h-20' : 'w-12 h-12 sm:w-16 sm:h-16'
            } rounded-full object-cover object-top border border-on-primary/50`}
          />
          <span
            className={`${
              variant === 'featured'
                ? 'px-2.5 sm:px-3 text-label-sm sm:text-label-md'
                : 'px-2 sm:px-2.5 text-[11px] sm:text-label-sm'
            } py-0.5 rounded bg-primary-container/80 text-on-primary font-label tracking-widest tabular-nums`}
          >
            9894461855
          </span>
        </div>
      )}
    </div>
  );
}

export function FamilyWelfareGallery({
  lang,
  headerHeight,
  onOpenLightbox,
}: FamilyWelfareGalleryProps) {
  return (
    <section
      id="family-welfare-gallery"
      className="py-12 lg:py-16 bg-gradient-to-b from-[#064E3B]/90 via-[#047857]/85 to-[#065F46]/90 text-on-primary border-t border-secondary/40"
      style={{ scrollMarginTop: `${headerHeight}px` }}
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center gap-4 mb-10">
          <span className="inline-block px-6 py-2 rounded-full bg-secondary border-2 border-white/80 font-tamil text-title-md sm:text-title-lg font-black text-[#062259] tracking-wide shadow-md">
            {lang === 'ta'
              ? 'LIC & குடும்பப் பாதுகாப்பு வழிகாட்டிகள்'
              : 'LIC & Family Protection Guides'}
          </span>

          <h2 className="font-tamil text-headline-md sm:text-headline-lg lg:text-[2.65rem] font-black text-white leading-[1.3] tracking-normal text-balance drop-shadow-sm">
            <strong>
              {lang === 'ta' ? (
                <>
                  உங்கள் குடும்ப நலனுக்கான{' '}
                  <span className="text-secondary">நிதித் திட்டமிடல்</span>
                </>
              ) : (
                <>
                  Financial Planning for{' '}
                  <span className="text-secondary">Your Family Welfare</span>
                </>
              )}
            </strong>
          </h2>

          <p className="font-tamil text-label-lg sm:text-title-md lg:text-[1.2rem] font-bold text-white/95 leading-[1.65] max-w-4xl text-pretty">
            <strong>
              {lang === 'ta' ? (
                <>
                  குழந்தைகள் கல்வி, குடும்பப் பாதுகாப்பு, சேமிப்பு மற்றும் ஓய்வூதியம் ஆகியவற்றிற்கான எளிய காட்சி வழிகாட்டிகள்.{' '}
                  <span className="inline-block bg-primary/90 border border-secondary/50 text-secondary px-3 py-0.5 rounded-md font-extrabold shadow-sm">
                    முழு அளவில் பார்க்க எந்தப் படத்தையும் தட்டவும்.
                  </span>
                </>
              ) : (
                <>
                  Clear visual guides for child education, family protection, savings, and retirement.{' '}
                  <span className="inline-block bg-primary/90 border border-secondary/50 text-secondary px-3 py-0.5 rounded-md font-extrabold shadow-sm">
                    Tap any image to view full size.
                  </span>
                </>
              )}
            </strong>
          </p>
        </div>

        {/* Featured Wide Banner */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onOpenLightbox(LIGHTBOX_INDEX.featured)}
            className="card-interactive group w-full text-left rounded-xl overflow-hidden border border-outline-variant border-t-4 border-t-secondary bg-surface-container shadow-sm cursor-pointer"
          >
            <GalleryImageWithWatermark
              src={FEATURED_GALLERY_ITEM.src}
              alt={FEATURED_GALLERY_ITEM.alt}
              caption={FEATURED_GALLERY_ITEM.caption}
              title={
                lang === 'ta'
                  ? FEATURED_GALLERY_ITEM.titleTa ?? FEATURED_GALLERY_ITEM.title
                  : FEATURED_GALLERY_ITEM.titleEn ?? FEATURED_GALLERY_ITEM.title
              }
              icon={POSTER_ICONS[FEATURED_GALLERY_ITEM.id] ?? 'family_restroom'}
              variant="featured"
            />

            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="self-start px-3 py-0.5 rounded-full bg-gold-tint text-on-gold-tint font-label text-label-sm uppercase tracking-wider">
                  {lang === 'ta'
                    ? FEATURED_GALLERY_ITEM.badgeTa
                    : FEATURED_GALLERY_ITEM.badgeEn}
                </span>
                <span className="font-title text-title-md text-primary">
                  {lang === 'ta'
                    ? FEATURED_GALLERY_ITEM.titleTa
                    : FEATURED_GALLERY_ITEM.titleEn}
                </span>
              </div>
              <span
                className={`material-symbols-outlined shrink-0 ${FEATURED_GALLERY_ITEM.iconColorClass}`}
                aria-hidden="true"
              >
                zoom_in
              </span>
            </div>
          </button>
        </div>

        {/* 12 Visual Plan Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(LIGHTBOX_INDEX.galleryOffset + idx)}
              className={`card-interactive group w-full h-full text-left rounded-lg overflow-hidden border border-outline-variant border-t-4 ${item.accentBorderClass} bg-surface-container shadow-sm flex flex-col justify-between cursor-pointer`}
            >
              <GalleryImageWithWatermark
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                title={item.title}
                icon={POSTER_ICONS[item.id] ?? 'savings'}
                variant="card"
              />

              <div className="p-4 flex items-center justify-between gap-2 border-t border-outline-variant">
                <span className="font-label text-label-md font-bold text-primary">
                  {item.title}
                </span>
                <span
                  className={`material-symbols-outlined shrink-0 ${item.iconColorClass}`}
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
