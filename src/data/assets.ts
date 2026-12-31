import type { GalleryItem, LightboxItem } from '../types';

/**
 * Exact original image URLs from the Stitch design export.
 * NOTE: These lh3.googleusercontent.com/aida/ URLs require a Google session
 * cookie and are blocked on unauthenticated phones/visitors (and by mobile
 * browsers blocking third-party cookies).
 *
 * To make your EXACT original photos, logos, award, and LIC posters visible
 * to EVERY phone and visitor on Vercel, place those image files into
 * public/images/ using the matching filenames below and switch USE_LOCAL_IMAGES
 * to true.
 */
const USE_LOCAL_IMAGES = false;

const pick = (fileName: string, remoteUrl: string) =>
  USE_LOCAL_IMAGES ? `/images/${fileName}` : remoteUrl;

export const ASSETS = {
  logo: pick('abhi-fintech-solutions-logo-d6e95a.png', 'https://lh3.googleusercontent.com/aida/ALJJyrAzORXs1WD-_4EYwzOXPBKqonDNfe-zNZXJBHxJlAMeuWCO0_ZqKdVsn78MIoEVcWjoVWjaHGzUeT1Sj9Dz2yi-a9nEx5Z-mRlKojA4W0Gdnj2HiTXaV6sHunBjq4Al0Uu3C7c4-oFXWHCjfMh79bfHU38FmBEQVeyl1flCwsEaldJmwqoAgjfUWVoXLi33YbvNnRvVIwSBi40AWMut-zZCWfT0PVtj50rYNshcviDwJ0_aULZ6hxPZDZ0'),
  heroBg: pick('stay-updated-on-your-lic-policy-status-w-ba32c0.png', 'https://lh3.googleusercontent.com/aida/ALJJyrAgW3xm5KSQTBFNmoLYCiArJjFd5PFhQ4LYePJxwbED5e0P709pErfxHk-MKFmNV4cOAd9tiEYRBtIjlUMwlAM4qT-ELqkb9QbSdTPpKbZsYaAACwpDnZUdBwET19DoKAefoqOs5je_N20uwxlSiakH7iQi9_y1EKlC_XGzKszI4RPJorQSZlz9c4WvFDASRW3kdicDtktqutqqbxioRa3tEci_GyHuBw80IbhnNrPz8uRzx4Ii47qmCQ0'),
  growthBadge: pick('abhi-fintech-solutions-growth-badge-18f3f3.png', 'https://lh3.googleusercontent.com/aida/ALJJyrBZMp4Eybj7pBQC5QTU5z-WBpbAUqUQ36y1Ktz7zmfVVVPPBj93leg4X5NjNLoQQdDG7lpfzFONHekDKn66x6VNGsa0qVYMJSuWPbtJgrh1_qo7DoeljUpvIkh15fEZnY56veVi2CwYPgBvsNzf6lEjZ5ssbc9tcmq0E9dgApUSZpQtXCTgtnNpVih2-rgj7kOx2pxQ-ySx5wBEWJ15PN0gTqNp_xpbRf6TRyq2ADBVeUtM_wu4kbAM0pAP'),
  advisorAvatar: pick('about-d80b58.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrAFijbTDVdNHNPJBapMdVu2SFxPjztiM9iUTHhYUhLXV5OeJODge2-ZXFILcZEX7zzy3NCDj0WRBPF99CWtYmpPu5-3IaJAgeHeyLh_gxiUIFY3ATX8hQekC5En2HtaFkXff_5VGoIkSITRWPos39KvwvsBoK9-nKh2_T9Tp56mwbU_GWAHM3mPEm272JgLL1dUdPKq11jlf6L1YQYPO61UFVx2EQhXPTNxJ9cyD-pe3zMG_EEjVCpJWEA'),
  arunLaptechLogo: pick('arun_laptech_logo_round.png', 'https://lh3.googleusercontent.com/aida/ALJJyrCotKHmVqVUa2zEu6PmL2atk64uwjhJrqm09L2Nn_mQKTji_hdGu35pRM4Yxosvo9yFjSwSefktjRbnjk8GVnDsRnX4iBS_bF4GT5uIGv3hJghmRImaHtSAfzZV6Hm_uT5U8qdDhYsEtujp8ecX2eHT1hM0FrEU2GKqgheOgdDOSKNGVeI6ihUabjKoBaxya1L9v8s4Qq2O_HQWxCJSeFA7ToZ0vKNzC045waQZwrmfM3dWj4y2ibh-DEcbkxOWuzZMDA'),
  arunLaptechService: pick('arun_laptech_service.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrAu893tte3ZdxrVmwwB99oVjCzQDMZmTr1ucaEwBTg3f8dFnevSomTfdnLbZMu34rE0z5JSniuT2MUgQx87wnA6PQPwlt5j_yXeshIW6-6L3pKYqAQ0H79WmV_l535AxV5fW2wGIPSPzCW69n4O130LfxNmObwvItn8js18nxDw9vpBUcKVPq_9kbBylnLFjjCuNmVIQ2BtrkHcC2SbTxL9yOOq6TijtosK_JQfdyl3mo9XtfEYkX_pYZ6mpscAPw'),
  serviceAdvisorGuidance: pick('service_advisor_guidance.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrDP95pp2FjEAEbHpj870FGM8UWkp98j4PXbMruj-88r1kcTFmKeU57VhTmXs0bv8zEmUhGbiUtmVorsemoxMci6tdDOoGHnvQvLna-ysswRxY3o58y9Sd1MPekT3qZ3Hm8LLCYq_1PNfhVUv0AOQwjh_05aWVJ6eehEoOycv705uoPtszjh3KWfUbo9TxMF_CPC-JRb0fgQQ2Oj1wUfv2IVqzTcrLfto6-vLpr3Ydzy7R5D5jmiEJzmFWjtq6uedgM-z74'),
  serviceLifeProtection: pick('service_life_protection.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrC3k4bhvxzM6Knge_O1vc89jOrJsDeiqoYd0kwdf0mxgadrRqN4Le0Dp50k4Rl1MKiehHsLzN5vb7QxscGKaxPryMx0KAnmzQutrW-FimUZJQ_MXQ_xoTr10UCmzqRddT5bh-Y4oEjFiKFcMaWsF5x5oC6D8bxDgiRM6E7s2l-dBjSA6xFHR2Wx-g4CJslV6qiT1RIQrYhEzUGDhOhTQF2j5j2v7z7S2AAWjcY2I0-t3IesUe7ZWRBC_RdAiYdSD8uyfQ'),
  starHealthFamily: pick('star_health_family.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrA-MrXndyi0NwG-v8DA1eI1e_7oNr20ePD1qANZHV6Absxm3i5y5m51UY6M1L2XyA-3I5IzSRElfO2epIaUjei0xpHRAHWj_fpJ8chsyIcrK_mxnx-7Glk4SaA7Mwdei6yryLg4csyYlzOLYwZVvv4uKKwEQMFE6FK0Bqe-lom8Wvw7j30SQqHMgbz8Y2iz8nYuyOUXgOZmkuwK-_bSw1FFtpDfMRTPwYw38SQ_vpPjEQ55i_pQ2_lTHO3aMZo'),
  award: pick('award-22de9b.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrCMW8gddMFOO5IegE5DbsUFtJtawtlzgbJkKd5yB04BBxmV6SxbwMN5TXhU2hXiWuWqNWMO_S-9iCd1hdC5PEP7_149WGOtAtvGjvUlyQVoYIbBBs-gE6dvWP4mz5QttqzxvKF-kRptrSmJVjbkpjvjSl1NiOjhmJ9Mns7G2vK7cKgC4vToApCrGs2Jp5HBPvrkGaMg9u5-6Sd5sPM6rAgtIRBTEonUhNu89YcYApiG0scpK7R5IuiricA'),
} as const;

export const FEATURED_GALLERY_ITEM: GalleryItem = {
  id: 'featured-banner',
  src: pick('lic_-1ffc18.png', 'https://lh3.googleusercontent.com/aida/ALJJyrDLXUngU6WxhHk35yKbKLeWxa7l1tS2RCpTy9I4-f2npKdgh_QEoaxqj5Ux7a58lLakjJLHomsj6kMEsKRPOmwKPcE5LdbPMLGibcb8yXGEUNFc11ALIaKqxKtERgyzwFBk1gLX8Nckc3jXItp4shc1UIpQ491jEbfgOPHalQ4zGIeNrIgoabdlJoFaxbVoj_OUvVO-GiBZwaPvJV0CG7eUzhAtGwT7JHDZH9fuCNsyLzSRkFrvKTG3Iic'),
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
    src: pick('lic-1-55d384.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrC5oCj1mDTdehWmGI-gQFAvATTShhAP2AyGJ9aeJEDuVxolLpcPjAr3sTyKtxYo9hoDmP3BpsVur_o6Fg9pGvERucgKyQ7PlzDQLPN-I59lzIiI4ogtfBR4ixwRtHBuXDIqa8nz4gt4uO79thzY9s75Pj9kYzpChFTXyIZkEyoAoTTdctto3K3QObJfBDravNv3PvNLMtgD1UXFOx9fpbYH6W1qhsm9unyqMhWVoieT6_DJoXxP3c3Tz_4S'),
    alt: 'LIC Jeevan Utsav plan poster',
    caption: 'Jeevan Utsav — Lifelong Guaranteed Income & Family Cover',
    title: 'Lifelong Income Plan with retirement corpus',
    accentBorderClass: 'border-t-azure',
    iconColorClass: 'text-azure',
  },
  {
    id: 'lic-2',
    src: pick('lic-2-cropped.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrB4SWiVQyYl1oQ9z2UWO7MO6Q08S3VyDE8zYJ3ePvDcQZftwiRq8EA_9fCAnbP1rKWeJGqJPV92Pi1wihJl5ji7ZT2c10nbdVx4Wv3IykDHu1sgu9DcngL7LRP9fo4JCet8xG5d08khpjBqiJVH59c75SANC5gZvcUyaTxXM1KVxlrg8BvI5W-FynZGHZ_uE85pwDSQZXss41t3NxlbfclY_rgVmw_IQOdpIF24zx2HvoFE-GNSrIgL'),
    alt: 'LIC child education milestone poster',
    caption: 'Child Education & Future Milestone Plan',
    title: 'Deposit plan for pension, Lifetime beneift-Plan1',
    accentBorderClass: 'border-t-indigo',
    iconColorClass: 'text-indigo',
  },
  {
    id: 'lic-3',
    src: pick('lic-3-cropped.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrA-24DZ9rxAxdgqzmyMGB8IgDeRPWW3GR3BvDOBmirFvTRhy-rO1TR6c85ROicY3e3bLsQx-xC-begpMBpxWlTGYnfIrmEa88UWHifDanNlz4wH1jNRdQoeBZM75T3R6F_DM_8zNJGgf8knmMzMkoyREZXFUk3ROfAUGUOGiXcVKQy5gu2PpBqvxOZFKJcxXyMQ2oQbSucaSKOHAAyNEMz9o_oxmgWs6yFYQ2jEOaLlpTcVuPKcI5E4'),
    alt: 'LIC savings and bonus plan poster',
    caption: 'Smart Savings & Guaranteed Bonus Growth',
    title: 'Deposit plan for pension, Lifetime beneift-Plan2',
    accentBorderClass: 'border-t-emerald',
    iconColorClass: 'text-emerald',
  },
  {
    id: 'lic-4',
    src: pick('lic-4-328d33.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrCqNTSUYeLOcBrfy0NFVOJv5XYfpTLFcjmCYXqo6LgSlw4Y6JierPLLRMpRKpa3f0BvGNm7d_ppQd7TN90S-YR8bA-g_TwxjITSN6iitXn18RA8PiWeWRvwiElCphXcg4GHpolOaelOeFBLV2i6XM5AULezDLr8ig74ErMj60oYgWG1CZQT_yGeuyfys8RwmZLvLTOUCQNBRwgnQJLpfCxe1xZEXBCNPi0Vv026OBkxuUoUQcjZ8BkK9nyG'),
    alt: 'LIC family protection plan poster',
    caption: 'Family Protection & Risk Cover',
    title: 'Term plan as Family Risk Cover and Protection',
    accentBorderClass: 'border-t-coral',
    iconColorClass: 'text-coral',
  },
  {
    id: 'lic-5',
    src: pick('lic-5-489cf1.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrAautxuUM08QKfkuHBbF35K5hn30NOZuE6TvvqMZXuvUJIxsB930t0BplCOt46gTCAVCF8sz4RQQ7i5XWxnmOYHweeid6V8TT9v5rLWsfB4NHQVBlvGIlB6UgJ-_FpIA9GfnO8pbVHlzLD89A1hCjmp_edsafjEwPc2wYREe1QauekUxHxgvaRX6b5Yqd-BdOC7xZNQdcsqHtZQqxc-cl_SmkH2PXPmP2QSwomKuESZwdx17pbN3CIMN-qr'),
    alt: 'LIC Jeevan Labh poster',
    caption: 'Jeevan Labh — Limited Premium, High Return',
    title: 'Limited Pay Savings, Create retire corpus',
    accentBorderClass: 'border-t-secondary',
    iconColorClass: 'text-on-gold-tint',
  },
  {
    id: 'lic-6',
    src: pick('lic-6-cropped.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrDZslUzT9mZekCaWw8Pm9h9fbpy7Ii3M5lh62KjP1gr_yf0IqNDjNy1e_enMbrtIJO4jtu3EE2Z8wvRGmG6KnHiIlDU3DZGugZfFeepQxRKP_aDFF-Z00LwyOiqTb3XTy2Syqtm62MGJvNYRZKWZFmlMnULSERqKTrzIXN3CyRvfDv98Dh5Ffexbp2W5-ySK_nnbyrN2V4Jm2y9Xv6IV8sFMiteJw76TkjGVCjCxzXkjAM64CZto_cv'),
    alt: 'LIC retirement pension poster',
    caption: 'Retirement & Regular Pension Income',
    title: 'LIC Sovereign Guarantee by Central Government',
    accentBorderClass: 'border-t-azure',
    iconColorClass: 'text-azure',
  },
  {
    id: 'lic-7',
    src: pick('lic-7-052e51.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrBcl-2o92wa9V7MzMACMbpmfFtxP2DnyfQZ46luxEmGz8tH3yaxNtSta52PxB204dlz_TupyzUrDtM0OtkHcfowtBZr6Q5swfqI5TBYL1f-SG9REdOJ99eL1XsPLQLkc_QYtoPXFSlti1VcWXPek2tV3Gp8Z3eZ3VGdpnDk9aZCWYx8jRXSDoRO0DjGZ2vdmZc4mmewzbLfsh6pxXka_dNL5JJ5AgOUIOm7XXiIdl8xlEdfhtraEsjF1cQ'),
    alt: 'LIC term protection poster',
    caption: 'Family Financial Security & Term Cover',
    title: 'Life time pension with family protection',
    accentBorderClass: 'border-t-indigo',
    iconColorClass: 'text-indigo',
  },
  {
    id: 'lic-8',
    src: pick('whatsapp-image-2026-11-27-at-10-15-17-pm-b1bccc.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrAUPejRn2jbv1rbRm7UzkYYNpXYirMuerTE4Y7VNkeKmZ-WOiNZeOnSRjnq-t1Exs1iDoBKXJYrwgBs6dF_E-nA8lP186J9tgKM1xGYY4qaTyEgIIrwa03eRXIDbthpwT_qZ7B2JkKQNVam2XLxl6Pb_u6-Th6BA2EMN7Rbja3ZqgRneoqUWCuk_7ftwfUayMoyR861E_loE4j7LD-JHymZNvXz2aSTQFAZrnKUIbCA0WIrMWSpgj2Xnwej'),
    alt: 'Wealth creation visual guide',
    caption: 'Goal-Based Wealth Creation Plan',
    title: 'Wealth Creation with Life long pension',
    accentBorderClass: 'border-t-emerald',
    iconColorClass: 'text-emerald',
  },
  {
    id: 'lic-9',
    src: pick('whatsapp-image-2026-11-27-at-10-16-00-pm-6b4d3a.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrBCuqWkQRq8SOjKXmn9riEU2BYjLPRsvQ_6qJpnFQ0_6miDTt7ptRV2XLK3tqQs7HwMo1CYS8pyfQklvynszxt8uCsPPpkyQg4bUbo1W4U0AKPCw6Dj1TJU0O0eaiLiyzz37m2C4NyBKMdlwqEU0q5Sa5wMb7T5z7uXZrZwuKoom82eknkEWi6z139Jqj6osbt8JBESdLSQeZ3gbTv_qVM0vv3yTSsHyXLyJjldO3sYinI7j5R9nZzfhm4y'),
    alt: 'Child future visual guide',
    caption: 'Child Future & Higher Education',
    title: 'Child Higher education and bright Future',
    accentBorderClass: 'border-t-coral',
    iconColorClass: 'text-coral',
  },
  {
    id: 'lic-10',
    src: pick('whatsapp-image-2026-11-27-at-10-16-00-pm-990497.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrAuesVBgU7wh5qLBW8gHSg0VXFI_XMztZtMUqR6WhsWiIJpKIpVLBA4ZJnwqU_KHZGu9A_moS31XgzgZvcj_ZKQhJsLFp7yfD0u8vPqLZov7BV3tXuXZXu88KI2YA8PFolop0dnkCg6NbzMuRGXKdx-BoJt8Hty206Gired8bSHy4ADVPNeBQup7ocU8ortP0J3hTA4gLsmcejRx4lg3waAKWNKdZMFg52i0T0MsojLhFwnj5aa22iuc8I'),
    alt: 'Family welfare visual guide',
    caption: 'Long-Term Family Welfare Cover',
    title: 'Pension plan and E-property for Family Welfare',
    accentBorderClass: 'border-t-secondary',
    iconColorClass: 'text-on-gold-tint',
  },
  {
    id: 'lic-11',
    src: pick('whatsapp-image-2026-11-27-at-10-16-01-pm-d17fd0.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrBJZMihTW3waHhdcRgiBFT-FEULThWrJwRBFU2KtGmF7heyT7q1ksVLhJJff4eUd7fWV-Hi1_Gva9cAiCKhNVj58cgNxDFSVSAnJiMwMxu0jIxWUaJNfDaKLvX7rFrNfPrggWDZVKI64wTtjAMPdDESGbdYhv0bdV2QdbxZZ9zsMnqqaj1r-6s4VqIV_jf_ntEUY6xkIPi26-wGZib6pXe_8aqI-nMfKLnHqTXeg2ZI5-b4DnFtaaTxKMfK'),
    alt: 'Guaranteed returns visual guide',
    caption: 'Guaranteed Returns & Protection',
    title: 'Child Higher education to ensure the AIM',
    accentBorderClass: 'border-t-azure',
    iconColorClass: 'text-azure',
  },
  {
    id: 'lic-12',
    src: pick('whatsapp-image-2026-11-27-at-10-16-01-pm-cafb44.jpg', 'https://lh3.googleusercontent.com/aida/ALJJyrAX5bT5wqbZaXpgk-KO5V1j0lYYuET_FIFr6QIrAFGOftvU5JdvKuf2KVbxZ5vz28VVcHxJtVhrLBRtEp9eugqXEJyo4gDNwBElj_1556gasSA9STmpPXQAe2gNu2F47Ljtr2wf2vPDZpQjwYD-f3gyYA48JM2rzYwl_V70uC5klYv9T_D9FQeLqQsv4bST8hFseZUCSO5y2jjWSYNJW0Nr8rtKl95wxS46_N_rozl6nncSueJIJB7UNpkV'),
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
