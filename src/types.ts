export type Language = 'ta' | 'en';

export type LicCategory =
  | 'all'
  | 'endowment'
  | 'moneyback'
  | 'term'
  | 'pension'
  | 'ulip'
  | 'wholelife'
  | 'health'
  | 'micro';

export interface RichTextSegment {
  text: string;
  kind?: 'bold' | 'highlight';
}

export interface LicPlan {
  id: number;
  category: Exclude<LicCategory, 'all'>;
  badgeTa: string;
  badgeEn: string;
  ta: RichTextSegment[];
  en: RichTextSegment[];
}

export interface LicCategoryTab {
  id: LicCategory;
  labelTa: string;
  labelEn: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  title: string;
  accentBorderClass: string;
  iconColorClass: string;
  featured?: boolean;
  badgeTa?: string;
  badgeEn?: string;
  titleTa?: string;
  titleEn?: string;
}

export interface LightboxItem {
  src: string;
  caption: string;
}

export interface GoalOption {
  id: string;
  labelEn: string;
  labelTa: string;
  summaryTa: string;
  summaryEn: string;
}

export interface ChoiceOption {
  id: string;
  valueEn: string;
  valueTa: string;
  labelEn: string;
  labelTa: string;
  icon?: string;
}

export interface SavedConsultation {
  id: string;
  createdAt: string;
  name: string;
  mobile: string;
  slot: string;
  city: string;
  notes: string;
  goals: string[];
  horizon: string;
  budget: string;
  mode: string;
}
