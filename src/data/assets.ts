import type { GalleryItem, LightboxItem } from '../types';

/**
 * Local public assets for the 18 uploaded original images (served same-origin
 * from /assets/aistudio/ on both phones and laptops with zero auth cookies).
 *
 * The 5 remaining slots (arunLaptechLogo, arunLaptechService,
 * serviceAdvisorGuidance, serviceLifeProtection, starHealthFamily) were not
 * included in the upload batch, so they retain their original Stitch URLs with
 * resilient inline fallbacks until uploaded.
 */
export const ASSETS = {
  logo: '/assets/aistudio/Abhi_Fintech_Solutions_Logo_d6e95ad6.png',
  heroBg: '/assets/aistudio/Stay_Updated_on_Your_LIC_Policy_Status_with_These_Simple_Steps_ba32c006.png',
  growthBadge: '/assets/aistudio/ABHI_Fintech_Solutions_Growth_Badge_18f3f3e4.png',
  advisorAvatar: '/assets/aistudio/about__d80b5876.jpeg',
  arunLaptechLogo: 'https://lh3.googleusercontent.com/aida/ALJJyrCotKHmVqVUa2zEu6PmL2atk64uwjhJrqm09L2Nn_mQKTji_hdGu35pRM4Yxosvo9yFjSwSefktjRbnjk8GVnDsRnX4iBS_bF4GT5uIGv3hJghmRImaHtSAfzZV6Hm_uT5U8qdDhYsEtujp8ecX2eHT1hM0FrEU2GKqgheOgdDOSKNGVeI6ihUabjKoBaxya1L9v8s4Qq2O_HQWxCJSeFA7ToZ0vKNzC045waQZwrmfM3dWj4y2ibh-DEcbkxOWuzZMDA',
  arunLaptechService: 'https://lh3.googleusercontent.com/aida/ALJJyrAu893tte3ZdxrVmwwB99oVjCzQDMZmTr1ucaEwBTg3f8dFnevSomTfdnLbZMu34rE0z5JSniuT2MUgQx87wnA6PQPwlt5j_yXeshIW6-6L3pKYqAQ0H79WmV_l535AxV5fW2wGIPSPzCW69n4O130LfxNmObwvItn8js18nxDw9vpBUcKVPq_9kbBylnLFjjCuNmVIQ2BtrkHcC2SbTxL9yOOq6TijtosK_JQfdyl3mo9XtfEYkX_pYZ6mpscAPw',
  serviceAdvisorGuidance: 'https://lh3.googleusercontent.com/aida/ALJJyrDP95pp2FjEAEbHpj870FGM8UWkp98j4PXbMruj-88r1kcTFmKeU57VhTmXs0bv8zEmUhGbiUtmVorsemoxMci6tdDOoGHnvQvLna-ysswRxY3o58y9Sd1MPekT3qZ3Hm8LLCYq_1PNfhVUv0AOQwjh_05aWVJ6eehEoOycv705uoPtszjh3KWfUbo9TxMF_CPC-JRb0fgQQ2Oj1wUfv2IVqzTcrLfto6-vLpr3Ydzy7R5D5jmiEJzmFWjtq6uedgM-z74',
  serviceLifeProtection: 'https://lh3.googleusercontent.com/aida/ALJJyrC3k4bhvxzM6Knge_O1vc89jOrJsDeiqoYd0kwdf0mxgadrRqN4Le0Dp50k4Rl1MKiehHsLzN5vb7QxscGKaxPryMx0KAnmzQutrW-FimUZJQ_MXQ_xoTr10UCmzqRddT5bh-Y4oEjFiKFcMaWsF5x5oC6D8bxDgiRM6E7s2l-dBjSA6xFHR2Wx-g4CJslV6qiT1RIQrYhEzUGDhOhTQF2j5j2v7z7S2AAWjcY2I0-t3IesUe7ZWRBC_RdAiYdSD8uyfQ',
  starHealthFamily: 'https://lh3.googleusercontent.com/aida/ALJJyrA-MrXndyi0NwG-v8DA1eI1e_7oNr20ePD1qANZHV6Absxm3i5y5m51UY6M1L2XyA-3I5IzSRElfO2epIaUjei0xpHRAHWj_fpJ8chsyIcrK_mxnx-7Glk4SaA7Mwdei6yryLg4csyYlzOLYwZVvv4uKKwEQMFE6FK0Bqe-lom8Wvw7j30SQqHMgbz8Y2iz8nYuyOUXgOZmkuwK-_bSw1FFtpDfMRTPwYw38SQ_vpPjEQ55i_pQ2_lTHO3aMZo',
  award: '/assets/aistudio/Award__22de9b6e.jpeg',
} as const;

export const FEATURED_GALLERY_ITEM: GalleryItem = {
  id: 'featured-banner',
  src: '/assets/aistudio/LIC_________________1ffc1859.png',
  alt: 'LIC Har Pal Aapke Saath — Term, Endowment, Money Back, ULIP, Pension, Child, Health, and Retirement Plans',
  caption: 'LIC — Har Pal Aapke Saath: Financial Planning for Your Family Welfare',
  title: 'LIC — Plan Today, Live Better Tomorrow - Different types of LIC plans',
  accentBorderClass: 'border-t-secondary',
  iconColorClass: 'text-on-surface-variant group-hover:text-primary',
  featured: true,
  badgeTa: 'முழு குடும்பப் பார்வை',
  badgeEn: 'Complete Family Overview',
  titleTa: 'LIC — இன்றே திட்டமிடுங்கள், நாளையை சிறப்பாக்குங்கள் - LIC திட்ட வகைகள்',
  titleEn: 'LIC — Plan Today, Live Better Tomorrow - Different types of LIC plans',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'lic-1',
    src: '/assets/aistudio/lic_1_55d384b7.jpeg',
    alt: 'LIC Jeevan Utsav plan poster',
    caption: 'Jeevan Utsav — Lifelong Guaranteed Income & Family Cover',
    title: 'Lifelong Income Plan with retirement corpus',
    accentBorderClass: 'border-t-azure',
    iconColorClass: 'text-azure',
  },
  {
    id: 'lic-2',
    src: '/assets/aistudio/lic_2_b150cd9c.jpeg',
    alt: 'LIC child education milestone poster',
    caption: 'Child Education & Future Milestone Plan',
    title: 'Deposit plan for pension, Lifetime beneift-Plan1',
    accentBorderClass: 'border-t-indigo',
    iconColorClass: 'text-indigo',
  },
  {
    id: 'lic-3',
    src: '/assets/aistudio/lic_3_86d94ec2.jpeg',
    alt: 'LIC savings and bonus plan poster',
    caption: 'Smart Savings & Guaranteed Bonus Growth',
    title: 'Deposit plan for pension, Lifetime beneift-Plan2',
    accentBorderClass: 'border-t-emerald',
    iconColorClass: 'text-emerald',
  },
  {
    id: 'lic-4',
    src: '/assets/aistudio/lic_4_328d3382.jpeg',
    alt: 'LIC family protection plan poster',
    caption: 'Family Protection & Risk Cover',
    title: 'Term plan as Family Risk Cover and Protection',
    accentBorderClass: 'border-t-coral',
    iconColorClass: 'text-coral',
  },
  {
    id: 'lic-5',
    src: '/assets/aistudio/lic_5_489cf169.jpeg',
    alt: 'LIC Jeevan Labh poster',
    caption: 'Jeevan Labh — Limited Premium, High Return',
    title: 'Limited Pay Savings, Create retire corpus',
    accentBorderClass: 'border-t-secondary',
    iconColorClass: 'text-on-gold-tint',
  },
  {
    id: 'lic-6',
    src: '/assets/aistudio/lic_6_fdffc70e.jpeg',
    alt: 'LIC retirement pension poster',
    caption: 'Retirement & Regular Pension Income',
    title: 'LIC Sovereign Guarantee by Central Government',
    accentBorderClass: 'border-t-azure',
    iconColorClass: 'text-azure',
  },
  {
    id: 'lic-7',
    src: '/assets/aistudio/lic_7_052e5191.jpeg',
    alt: 'LIC term protection poster',
    caption: 'Family Financial Security & Term Cover',
    title: 'Life time pension with family protection',
    accentBorderClass: 'border-t-indigo',
    iconColorClass: 'text-indigo',
  },
  {
    id: 'lic-8',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.15.17_PM_b1bccc7e.jpeg',
    alt: 'Wealth creation visual guide',
    caption: 'Goal-Based Wealth Creation Plan',
    title: 'Wealth Creation with Life long pension',
    accentBorderClass: 'border-t-emerald',
    iconColorClass: 'text-emerald',
  },
  {
    id: 'lic-9',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.16.00_PM__1__6b4d3a84.jpeg',
    alt: 'Child future visual guide',
    caption: 'Child Future & Higher Education',
    title: 'Child Higher education and bright Future',
    accentBorderClass: 'border-t-coral',
    iconColorClass: 'text-coral',
  },
  {
    id: 'lic-10',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.16.00_PM_99049781.jpeg',
    alt: 'Family welfare visual guide',
    caption: 'Long-Term Family Welfare Cover',
    title: 'Pension plan and E-property for Family Welfare',
    accentBorderClass: 'border-t-secondary',
    iconColorClass: 'text-on-gold-tint',
  },
  {
    id: 'lic-11',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.16.01_PM__1__d17fd07e.jpeg',
    alt: 'Guaranteed returns visual guide',
    caption: 'Guaranteed Returns & Protection',
    title: 'Child Higher education to ensure the AIM',
    accentBorderClass: 'border-t-azure',
    iconColorClass: 'text-azure',
  },
  {
    id: 'lic-12',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.16.01_PM_cafb443c.jpeg',
    alt: 'Family protection roadmap visual guide',
    caption: 'Complete Family Protection Roadmap',
    title: 'Different savings to different benefits',
    accentBorderClass: 'border-t-emerald',
    iconColorClass: 'text-emerald',
  },
];

export const ALL_LIGHTBOX_ITEMS: LightboxItem[] = [
  { src: FEATURED_GALLERY_ITEM.src, caption: FEATURED_GALLERY_ITEM.caption },
  ...GALLERY_ITEMS.map((item) => ({ src: item.src, caption: item.caption })),
  {
    src: ASSETS.growthBadge,
    caption: 'ABHI FINTECH SOLUTIONS — M. Chandran Financial Planner LIC & Star Health Growth Badge',
  },
  {
    src: ASSETS.arunLaptechService,
    caption: 'அருண் லேப்டெக் சொல்யூஷன்ஸ் — கணினி, மடிக்கணினி பழுதுபார்ப்பு மற்றும் நெட்வொர்க்கிங் சேவை',
  },
  {
    src: ASSETS.advisorAvatar,
    caption: 'M. சந்திரன் — LIC காப்பீட்டு முகவர் & Star Health ஆலோசகர்',
  },
  {
    src: ASSETS.serviceAdvisorGuidance,
    caption: 'குடும்ப நிதி ஆலோசனை',
  },
  {
    src: ASSETS.serviceLifeProtection,
    caption: 'வாழ்நாள் பாதுகாப்பு',
  },
  {
    src: ASSETS.starHealthFamily,
    caption: 'மருத்துவக் காப்பீடு',
  },
  {
    src: ASSETS.award,
    caption: 'Achievement — Mr. M. Chandran One Day Premium Millionaire LIC Recognition Award',
  },
];

export const LIGHTBOX_INDEX = {
  featured: 0,
  galleryOffset: 1,
  growthBadge: 13,
  arunLaptechService: 14,
  advisorAvatar: 15,
  serviceAdvisorGuidance: 16,
  serviceLifeProtection: 17,
  starHealthFamily: 18,
  award: 19,
} as const;
