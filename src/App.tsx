import { useCallback, useEffect, useState } from 'react';
import { ArunLaptechSection } from './components/ArunLaptechSection';
import { ContactFooter } from './components/ContactFooter';
import { FamilyWelfareGallery } from './components/FamilyWelfareGallery';
import { GoalPlannerSection } from './components/GoalPlannerSection';
import { HeroSection } from './components/HeroSection';
import { LicPlansSection } from './components/LicPlansSection';
import { LightboxModal } from './components/LightboxModal';
import { SiteHeader } from './components/SiteHeader';
import { SupportSection } from './components/SupportSection';
import { ALL_LIGHTBOX_ITEMS } from './data/assets';
import type { Language } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('ta');
  const [activeNav, setActiveNav] = useState<string>('#home-hero');
  const [headerHeight, setHeaderHeight] = useState<number>(186);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleHeightChange = useCallback((height: number) => {
    setHeaderHeight(height);
  }, []);

  const handleNavigate = useCallback(
    (targetId: string) => {
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      if (targetId !== '#contact-footer') {
        setActiveNav(targetId);
      }
      const targetTop =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    },
    [headerHeight],
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased overflow-x-clip">
      <SiteHeader
        lang={lang}
        onChangeLang={setLang}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        headerHeight={headerHeight}
        onHeightChange={handleHeightChange}
      />

      <main>
        <HeroSection
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={setLightboxIndex}
        />
        <FamilyWelfareGallery
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={setLightboxIndex}
        />
        <LicPlansSection lang={lang} headerHeight={headerHeight} />
        <GoalPlannerSection lang={lang} headerHeight={headerHeight} />
        <ArunLaptechSection
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={setLightboxIndex}
        />
        <SupportSection
          lang={lang}
          headerHeight={headerHeight}
          onOpenLightbox={setLightboxIndex}
        />
      </main>

      <ContactFooter lang={lang} headerHeight={headerHeight} />

      <LightboxModal
        items={ALL_LIGHTBOX_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
