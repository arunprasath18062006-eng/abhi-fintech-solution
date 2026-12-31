import { LOCAL_ASSETS } from '../data/assets';
import type { Language } from '../types';

export function GrowthBadgeFallback({ lang }: { lang: Language }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary-container via-primary to-azure flex flex-col items-center justify-center text-center p-6 sm:p-10 text-on-primary relative overflow-hidden">
      <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-white p-1.5 border-2 border-secondary shadow-lg mb-3 sm:mb-4">
        <img
          src={LOCAL_ASSETS.abhiFintechEmblem}
          alt="ABHI FINTECH emblem"
          className="w-full h-full object-contain rounded-full"
        />
      </div>
      <span className="font-outfit text-sm sm:text-xl lg:text-2xl font-black tracking-wide text-secondary">
        {lang === 'ta' ? 'அபி ஃபின்டெக்' : 'ABHI FINTECH'}
      </span>
      <span className="font-outfit text-xs sm:text-base lg:text-lg font-extrabold tracking-widest text-white uppercase mt-0.5">
        {lang === 'ta' ? 'சொல்யூஷன்ஸ்' : 'SOLUTIONS'}
      </span>
      <div className="w-20 h-0.5 bg-secondary/80 my-3 rounded-full" />
      <span className="font-tamil text-xs sm:text-base lg:text-lg font-extrabold text-white leading-snug">
        {lang === 'ta' ? 'M. சந்திரன், B.C.A., D.C.T.,' : 'M. Chandran, B.C.A., D.C.T.,'}
      </span>
      <span className="font-label text-[11px] sm:text-sm font-bold text-gold-tint mt-1">
        {lang === 'ta' ? 'LIC & Star Health ஆலோசகர்' : 'LIC & Star Health Advisor'}
      </span>
      <span className="mt-3 sm:mt-4 px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-outfit text-sm sm:text-lg font-black tabular-nums shadow">
        98944 61855
      </span>
    </div>
  );
}

export function ArunLaptechLogoFallback() {
  return (
    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-azure to-primary-container border-2 border-secondary shadow-sm flex flex-col items-center justify-center text-on-primary shrink-0">
      <span className="material-symbols-outlined text-headline-sm text-secondary" aria-hidden="true">
        laptop_mac
      </span>
      <span className="font-outfit text-[11px] font-black tracking-wider leading-none mt-0.5">
        AL
      </span>
    </div>
  );
}

export function AdvisorAvatarFallback({ lang }: { lang: Language }) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-primary via-primary-container to-azure flex flex-col items-center justify-center text-center p-4 text-on-primary gap-2">
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-display text-2xl sm:text-3xl font-black shadow-md">
        MC
      </div>
      <span className="font-tamil text-label-md sm:text-body-md font-extrabold leading-tight">
        {lang === 'ta' ? 'M. சந்திரன்' : 'M. Chandran'}
      </span>
      <span className="text-label-sm font-semibold text-gold-tint">
        LIC • Star Health
      </span>
    </div>
  );
}

export function AwardCertificateFallback({ lang }: { lang: Language }) {
  return (
    <div className="w-full min-h-[260px] sm:min-h-[340px] rounded-xl bg-gradient-to-br from-primary-container via-primary to-primary-container border-4 border-secondary/80 p-8 sm:p-12 flex flex-col items-center justify-center text-center text-on-primary gap-4 shadow-inner">
      <div className="w-20 h-20 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-lg">
        <span
          className="material-symbols-outlined text-[42px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          emoji_events
        </span>
      </div>
      <span className="font-label text-label-lg uppercase tracking-[0.2em] text-secondary font-extrabold">
        {lang === 'ta' ? 'LIC OF INDIA — அங்கீகாரம்' : 'LIC OF INDIA — Recognition'}
      </span>
      <h4 className="font-display text-headline-md sm:text-display-md font-black text-white leading-tight">
        {lang === 'ta' ? 'ஒரு நாள் பிரீமியம் மில்லியனர்' : 'One Day Premium Millionaire'}
      </h4>
      <div className="w-28 h-0.5 bg-secondary/70 rounded-full" />
      <p className="font-tamil text-title-lg sm:text-headline-sm font-extrabold text-gold-tint">
        {lang === 'ta' ? 'திரு. M. சந்திரன், B.C.A., D.C.T.,' : 'Mr. M. Chandran, B.C.A., D.C.T.,'}
      </p>
      <p className="font-body text-body-md text-on-primary/90">
        {lang === 'ta' ? 'CBO2, மஹால் கிளை, மதுரை - 625 001' : 'CBO2, Mahal Branch, Madurai - 625 001'}
      </p>
    </div>
  );
}

interface PosterFallbackCardProps {
  title: string;
  caption: string;
  icon: string;
  variant?: 'featured' | 'card' | 'lightbox';
}

const POSTER_STYLES = [
  'from-[#0B2358] via-[#14265D] to-[#0369A1]',
  'from-[#1E1B4B] via-[#3B38A0] to-[#14265D]',
  'from-[#064E3B] via-[#0D7A5F] to-[#047857]',
  'from-[#7C2D12] via-[#C2410C] to-[#9A3412]',
  'from-[#101C46] via-[#1E3A8A] to-[#B45309]',
];

export function PosterFallbackCard({
  title,
  caption,
  icon,
  variant = 'card',
}: PosterFallbackCardProps) {
  let hash = 0;
  for (let i = 0; i < title.length; i += 1) {
    hash = (hash + title.charCodeAt(i)) % POSTER_STYLES.length;
  }
  const gradient = POSTER_STYLES[hash];
  const minHeightClass =
    variant === 'featured'
      ? 'min-h-[220px] sm:min-h-[300px]'
      : variant === 'lightbox'
        ? 'min-h-[340px] sm:min-h-[440px] w-full max-w-2xl rounded-xl'
        : 'min-h-[260px] sm:min-h-[320px] w-full';

  return (
    <div
      className={`bg-gradient-to-br ${gradient} text-on-primary p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 ${minHeightClass}`}
    >
      <div className="w-16 h-16 rounded-2xl bg-white/15 border border-secondary/60 flex items-center justify-center shadow-md">
        <span className="material-symbols-outlined text-[36px] text-secondary" aria-hidden="true">
          {icon}
        </span>
      </div>
      <span className="font-outfit text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
        ABHI FINTECH SOLUTIONS • LIC
      </span>
      <h4 className="font-title text-title-lg sm:text-headline-sm font-black leading-snug max-w-md text-balance">
        {caption}
      </h4>
      <p className="font-body text-body-md text-white/90 max-w-sm leading-relaxed">
        {title}
      </p>
      <div className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-outfit text-label-md font-black tabular-nums shadow">
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          call
        </span>
        <span>98944 61855</span>
      </div>
    </div>
  );
}
