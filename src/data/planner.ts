import type { ChoiceOption, GoalOption } from '../types';

export const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'Child Higher Education',
    labelTa: 'குழந்தைகளின் உயர்கல்வி சேமிப்பு',
    labelEn: 'Child Higher Education',
    summaryTa: 'குழந்தைகள் உயர்கல்வி',
    summaryEn: 'Child Higher Education',
  },
  {
    id: 'Family Life Protection',
    labelTa: 'குடும்ப ஆயுள் காப்பீடு & பாதுகாப்பு',
    labelEn: 'Family Life Protection',
    summaryTa: 'குடும்ப ஆயுள் பாதுகாப்பு',
    summaryEn: 'Family Life Protection',
  },
  {
    id: 'Child Marriage Milestone',
    labelTa: 'குழந்தைகள் திருமண நிதித் திட்டம்',
    labelEn: 'Child Marriage Milestone',
    summaryTa: 'குழந்தைகள் திருமண நிதி',
    summaryEn: 'Child Marriage Milestone',
  },
  {
    id: 'Retirement Income Corpus',
    labelTa: 'ஓய்வூதியம் & மாதாந்திர வருமானம்',
    labelEn: 'Retirement Income Corpus',
    summaryTa: 'ஓய்வூதியம் & வருமானம்',
    summaryEn: 'Retirement Income Corpus',
  },
  {
    id: 'Existing Policy Review',
    labelTa: 'தற்போதைய பாலிசி ஆய்வு & சேவை',
    labelEn: 'Existing Policy Review',
    summaryTa: 'பாலிசி ஆய்வு & சேவை',
    summaryEn: 'Existing Policy Review',
  },
  {
    id: 'Star Health Family Floater',
    labelTa: 'ஸ்டார் ஹெல்த் குடும்ப மருத்துவக் காப்பீடு',
    labelEn: 'Star Health Family Floater',
    summaryTa: 'ஸ்டார் ஹெல்த் குடும்ப காப்பீடு',
    summaryEn: 'Star Health Family Floater',
  },
];

export const HORIZON_OPTIONS: ChoiceOption[] = [
  {
    id: '15 – 20+ Years',
    valueEn: '15 – 20+ Years',
    valueTa: '15 – 20+ ஆண்டுகள்',
    labelEn: '15 – 20+ Years',
    labelTa: '15 – 20+ ஆண்டுகள்',
  },
  {
    id: '10 – 15 Years',
    valueEn: '10 – 15 Years',
    valueTa: '10 – 15 ஆண்டுகள்',
    labelEn: '10 – 15 Years',
    labelTa: '10 – 15 ஆண்டுகள்',
  },
  {
    id: '5 – 10 Years',
    valueEn: '5 – 10 Years',
    valueTa: '5 – 10 ஆண்டுகள்',
    labelEn: '5 – 10 Years',
    labelTa: '5 – 10 ஆண்டுகள்',
  },
];

export const BUDGET_OPTIONS: ChoiceOption[] = [
  {
    id: '₹25,000+ / mo',
    valueEn: '₹25,000+ / mo',
    valueTa: '₹25,000+ / மாதம்',
    labelEn: '₹25,000+ / mo',
    labelTa: '₹25,000+ / மாதம்',
  },
  {
    id: '₹10,000 – ₹25,000 / mo',
    valueEn: '₹10,000 – ₹25,000 / mo',
    valueTa: '₹10,000 – ₹25,000 / மாதம்',
    labelEn: '₹10,000 – ₹25,000 / mo',
    labelTa: '₹10,000 – ₹25,000 / மாதம்',
  },
  {
    id: '₹5,000 – ₹10,000 / mo',
    valueEn: '₹5,000 – ₹10,000 / mo',
    valueTa: '₹5,000 – ₹10,000 / மாதம்',
    labelEn: '₹5,000 – ₹10,000 / mo',
    labelTa: '₹5,000 – ₹10,000 / மாதம்',
  },
  {
    id: '₹3,000 – ₹5,000 / mo',
    valueEn: '₹3,000 – ₹5,000 / mo',
    valueTa: '₹3,000 – ₹5,000 / மாதம்',
    labelEn: '₹3,000 – ₹5,000 / mo',
    labelTa: '₹3,000 – ₹5,000 / மாதம்',
  },
];

export const MODE_OPTIONS: ChoiceOption[] = [
  {
    id: 'Direct Visit (Madurai)',
    valueEn: 'Direct Visit (Madurai)',
    valueTa: 'நேரடி சந்திப்பு (மதுரை)',
    labelEn: 'In-Person Visit',
    labelTa: 'நேரடி சந்திப்பு',
    icon: 'location_on',
  },
  {
    id: 'WhatsApp Consultation',
    valueEn: 'WhatsApp Consultation',
    valueTa: 'வாட்ஸ்அப் ஆலோசனை',
    labelEn: 'WhatsApp',
    labelTa: 'வாட்ஸ்அப்',
    icon: 'chat',
  },
  {
    id: 'Phone Call',
    valueEn: 'Phone Call',
    valueTa: 'தொலைபேசி ஆலோசனை',
    labelEn: 'Phone Call',
    labelTa: 'தொலைபேசி',
    icon: 'call',
  },
  {
    id: 'Video Call',
    valueEn: 'Video Call',
    valueTa: 'வீடியோ அழைப்பு',
    labelEn: 'Video Call',
    labelTa: 'வீடியோ அழைப்பு',
    icon: 'videocam',
  },
];

export const TIME_SLOT_OPTIONS: ChoiceOption[] = [
  {
    id: 'Morning (10:00 AM – 1:00 PM)',
    valueEn: 'Morning (10:00 AM – 1:00 PM)',
    valueTa: 'காலை (10:00 AM – 1:00 PM)',
    labelEn: 'Morning (10:00 AM – 1:00 PM)',
    labelTa: 'காலை (10:00 AM – 1:00 PM)',
  },
  {
    id: 'Afternoon (2:00 PM – 5:00 PM)',
    valueEn: 'Afternoon (2:00 PM – 5:00 PM)',
    valueTa: 'மதியம் (2:00 PM – 5:00 PM)',
    labelEn: 'Afternoon (2:00 PM – 5:00 PM)',
    labelTa: 'மதியம் (2:00 PM – 5:00 PM)',
  },
  {
    id: 'Evening (5:30 PM – 8:00 PM)',
    valueEn: 'Evening (5:30 PM – 8:00 PM)',
    valueTa: 'மாலை (5:30 PM – 8:00 PM)',
    labelEn: 'Evening (5:30 PM – 8:00 PM)',
    labelTa: 'மாலை (5:30 PM – 8:00 PM)',
  },
];
