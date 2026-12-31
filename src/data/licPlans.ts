import type { LicCategory, LicCategoryTab, LicPlan } from '../types';

export const LIC_CATEGORY_TABS_ROW_1: LicCategoryTab[] = [
  { id: 'all', labelTa: 'அணைத்து திட்டங்கள் (39)', labelEn: 'All Plans (39)' },
  { id: 'endowment', labelTa: 'சேமிப்பு & பாதுகாப்பு(10)', labelEn: 'Savings & Cover (10)' },
  { id: 'moneyback', labelTa: 'பணம் திரும்ப & குழந்தைகள்(07)', labelEn: 'Money Back & Child (07)' },
  { id: 'term', labelTa: 'முழு வாழ்க்கைக்கு(05)', labelEn: 'Term Life (05)' },
];

export const LIC_CATEGORY_TABS_ROW_2: LicCategoryTab[] = [
  { id: 'pension', labelTa: 'ஓய்வூதியம்(05)', labelEn: 'Pension (05)' },
  { id: 'ulip', labelTa: 'யூலிப்(05)', labelEn: 'ULIP (05)' },
  { id: 'wholelife', labelTa: 'முழு ஆயுள்(03)', labelEn: 'Whole Life (03)' },
  { id: 'health', labelTa: 'மருத்துவம்(02)', labelEn: 'Health (02)' },
  { id: 'micro', labelTa: 'சிறு சேமிப்பு(02)', labelEn: 'Micro (02)' },
];

export interface LicCategoryTheme {
  topBorder: string;
  badge: string;
  highlight: string;
}

export const LIC_CATEGORY_THEME: Record<Exclude<LicCategory, 'all'>, LicCategoryTheme> = {
  endowment: {
    topBorder: 'border-t-secondary',
    badge: 'bg-gold-tint text-on-gold-tint',
    highlight: 'bg-gold-tint/75',
  },
  micro: {
    topBorder: 'border-t-secondary',
    badge: 'bg-gold-tint text-on-gold-tint',
    highlight: 'bg-gold-tint/75',
  },
  moneyback: {
    topBorder: 'border-t-indigo',
    badge: 'bg-indigo-tint text-on-indigo-tint',
    highlight: 'bg-indigo-tint/80',
  },
  term: {
    topBorder: 'border-t-coral',
    badge: 'bg-coral-tint text-on-coral-tint',
    highlight: 'bg-coral-tint/80',
  },
  pension: {
    topBorder: 'border-t-emerald',
    badge: 'bg-emerald-tint text-on-emerald-tint',
    highlight: 'bg-emerald-tint/80',
  },
  ulip: {
    topBorder: 'border-t-primary',
    badge: 'bg-navy-tint text-on-navy-tint',
    highlight: 'bg-navy-tint/80',
  },
  wholelife: {
    topBorder: 'border-t-azure',
    badge: 'bg-azure-tint text-on-azure-tint',
    highlight: 'bg-azure-tint/80',
  },
  health: {
    topBorder: 'border-t-primary',
    badge: 'bg-navy-tint text-on-navy-tint',
    highlight: 'bg-navy-tint/80',
  },
};

export const LIC_PLANS: LicPlan[] = [
  {
    "id": 1,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "ஆயுள் காப்பீட்டுடன் போனஸ்",
        "kind": "highlight"
      },
      {
        "text": " தரும் "
      },
      {
        "text": "பாரம்பரிய சேமிப்பு திட்டம்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Traditional savings plan",
        "kind": "bold"
      },
      {
        "text": " with "
      },
      {
        "text": "life cover & annual bonus",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 2,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "முதிர்வுத் தொகையுடன் போனஸ்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "வாழ்நாள் ஆயுள் காப்பீடு",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Maturity payout with bonus",
        "kind": "highlight"
      },
      {
        "text": " plus "
      },
      {
        "text": "lifelong life insurance cover",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 3,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "ஒருமுறை முதலீட்டில்",
        "kind": "highlight"
      },
      {
        "text": " ஆயுள் காப்பீடு, "
      },
      {
        "text": "போனஸ் & கடன் வசதி",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Single-premium",
        "kind": "highlight"
      },
      {
        "text": " investment with "
      },
      {
        "text": "life cover, bonus & loan facility",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 4,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "குழந்தைகள் எதிர்காலத்திற்கு",
        "kind": "bold"
      },
      {
        "text": " — "
      },
      {
        "text": "ஆண்டு குடும்ப வருமானம்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் முதிர்வுத் தொகை."
      }
    ],
    "en": [
      {
        "text": "For children's future",
        "kind": "bold"
      },
      {
        "text": " — "
      },
      {
        "text": "annual family income",
        "kind": "highlight"
      },
      {
        "text": " and maturity corpus."
      }
    ]
  },
  {
    "id": 5,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "குறைந்த காலம் (10, 15, 16 வருடம்)",
        "kind": "highlight"
      },
      {
        "text": " செலுத்தி "
      },
      {
        "text": "அதிக முதிர்வுப் பலன்",
        "kind": "bold"
      },
      {
        "text": " பெறலாம்."
      }
    ],
    "en": [
      {
        "text": "Limited-pay (10, 15, 16 yrs)",
        "kind": "highlight"
      },
      {
        "text": " plan offering "
      },
      {
        "text": "high maturity returns",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 6,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "உத்தரவாத வருமானம்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "ஆயுள் காப்பீடு",
        "kind": "bold"
      },
      {
        "text": " தரும் சிறப்பு சேமிப்பு திட்டம்."
      }
    ],
    "en": [
      {
        "text": "Special savings plan providing "
      },
      {
        "text": "guaranteed income",
        "kind": "highlight"
      },
      {
        "text": " and "
      },
      {
        "text": "life cover",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 7,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "ஒவ்வொரு ஆண்டும் "
      },
      {
        "text": "உத்தரவாத கூடுதல் தொகை",
        "kind": "highlight"
      },
      {
        "text": " சேரும் "
      },
      {
        "text": "உறுதியான சேமிப்பு திட்டம்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Guaranteed savings plan",
        "kind": "bold"
      },
      {
        "text": " with "
      },
      {
        "text": "yearly guaranteed additions",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 8,
    "category": "endowment",
    "badgeTa": "சேமிப்பு",
    "badgeEn": "Savings",
    "ta": [
      {
        "text": "6–12 ஆண்டுகள் மட்டும்",
        "kind": "highlight"
      },
      {
        "text": " செலுத்தி "
      },
      {
        "text": "உத்தரவாத சேமிப்பு",
        "kind": "bold"
      },
      {
        "text": " உருவாக்கும் திட்டம்."
      }
    ],
    "en": [
      {
        "text": "Pay only 6–12 years",
        "kind": "highlight"
      },
      {
        "text": " to build a "
      },
      {
        "text": "guaranteed maturity corpus",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 9,
    "category": "endowment",
    "badgeTa": "இருவர் காப்பீடு",
    "badgeEn": "Joint Cover",
    "ta": [
      {
        "text": "ஒருமுறை செலுத்தி",
        "kind": "highlight"
      },
      {
        "text": " "
      },
      {
        "text": "கணவன்-மனைவி இருவருக்கும்",
        "kind": "bold"
      },
      {
        "text": " காப்பீடு தரும் கூட்டுத் திட்டம்."
      }
    ],
    "en": [
      {
        "text": "Single-premium joint life cover",
        "kind": "highlight"
      },
      {
        "text": " protecting "
      },
      {
        "text": "both husband & wife",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 10,
    "category": "endowment",
    "badgeTa": "இருவர் காப்பீடு",
    "badgeEn": "Joint Cover",
    "ta": [
      {
        "text": "குறைந்த காலம் செலுத்தி "
      },
      {
        "text": "தம்பதியர் இருவருக்கும் பாதுகாப்பு",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "முதிர்வுத் தொகை",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Limited-pay joint cover",
        "kind": "bold"
      },
      {
        "text": " for couples with "
      },
      {
        "text": "maturity benefit",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 11,
    "category": "micro",
    "badgeTa": "சிறு சேமிப்பு",
    "badgeEn": "Micro Savings",
    "ta": [
      {
        "text": "குறைந்த தவணையில் எளிய சேமிப்பு",
        "kind": "highlight"
      },
      {
        "text": ", ஆட்டோ-கவர் மற்றும் "
      },
      {
        "text": "கூடுதல் போனஸ்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Affordable small savings",
        "kind": "highlight"
      },
      {
        "text": " with auto-cover and "
      },
      {
        "text": "loyalty bonus",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 12,
    "category": "micro",
    "badgeTa": "சிறு சேமிப்பு",
    "badgeEn": "Micro Savings",
    "ta": [
      {
        "text": "அனைவருக்கும் ஏற்ற சிறு காப்பீடு",
        "kind": "bold"
      },
      {
        "text": " — "
      },
      {
        "text": "உத்தரவாத சேமிப்புடன் குடும்பப் பாதுகாப்பு",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Accessible micro-insurance",
        "kind": "bold"
      },
      {
        "text": " offering "
      },
      {
        "text": "guaranteed savings & family cover",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 13,
    "category": "moneyback",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "ta": [
      {
        "text": "5, 10, 15-வது ஆண்டுகளில் 20% பணம்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "20-வது ஆண்டில் 40% + போனஸ்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "20% payout at yrs 5, 10, 15",
        "kind": "highlight"
      },
      {
        "text": " and "
      },
      {
        "text": "40% + bonus at year 20",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 14,
    "category": "moneyback",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "ta": [
      {
        "text": "5, 10, 15, 20-வது ஆண்டுகளில் 15% பணம்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "25-வது ஆண்டில் 40% + போனஸ்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "15% payout at yrs 5, 10, 15, 20",
        "kind": "highlight"
      },
      {
        "text": " and "
      },
      {
        "text": "40% + bonus at year 25",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 15,
    "category": "moneyback",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "ta": [
      {
        "text": "உயர் மதிப்புள்ள பணம் திரும்ப திட்டம்",
        "kind": "bold"
      },
      {
        "text": " — "
      },
      {
        "text": "உத்தரவாத கூடுதல் போனஸ்",
        "kind": "highlight"
      },
      {
        "text": " உண்டு."
      }
    ],
    "en": [
      {
        "text": "High-value money-back plan",
        "kind": "bold"
      },
      {
        "text": " with "
      },
      {
        "text": "guaranteed additions & bonus",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 16,
    "category": "moneyback",
    "badgeTa": "பணம் திரும்ப",
    "badgeEn": "Money Back",
    "ta": [
      {
        "text": "பெண்களுக்கான சிறப்பு சேமிப்பு",
        "kind": "highlight"
      },
      {
        "text": " & பணம் திரும்ப திட்டம், "
      },
      {
        "text": "ஆட்டோ-கவர் வசதியுடன்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Exclusive women's savings",
        "kind": "highlight"
      },
      {
        "text": " & money-back plan with "
      },
      {
        "text": "auto-cover",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 17,
    "category": "moneyback",
    "badgeTa": "குழந்தைகள் திட்டம்",
    "badgeEn": "Child Plan",
    "ta": [
      {
        "text": "18, 20, 22 வயதில் பணம் திரும்பப் பெறலாம்",
        "kind": "highlight"
      },
      {
        "text": "; "
      },
      {
        "text": "25 வயதில் 40% + போனஸ்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Survival payouts at ages 18, 20, 22",
        "kind": "highlight"
      },
      {
        "text": " and "
      },
      {
        "text": "40% + bonus at age 25",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 18,
    "category": "moneyback",
    "badgeTa": "குழந்தைகள் திட்டம்",
    "badgeEn": "Child Plan",
    "ta": [
      {
        "text": "20–24 வயதில் கல்லூரி கட்டணத்திற்கான பணம்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "25 வயதில் முதிர்வுப் போனஸ்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "College fee payouts (ages 20–24)",
        "kind": "highlight"
      },
      {
        "text": " plus "
      },
      {
        "text": "maturity bonus at 25",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 19,
    "category": "moneyback",
    "badgeTa": "குழந்தைகள் திட்டம்",
    "badgeEn": "Child Plan",
    "ta": [
      {
        "text": "குழந்தைகள் உயர்கல்விக்காக",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "₹1,000-க்கு ₹80 உத்தரவாத கூடுதல் போனஸ்",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "For child higher education",
        "kind": "bold"
      },
      {
        "text": " — "
      },
      {
        "text": "guaranteed ₹80 addition per ₹1,000",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 20,
    "category": "term",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "ta": [
      {
        "text": "இளைஞர்களுக்கு (18–45 வயது)",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "குறைந்த கட்டணத்தில் அதிக ஆயுள் பாதுகாப்பு",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "High life cover at low premiums",
        "kind": "highlight"
      },
      {
        "text": " for young adults ("
      },
      {
        "text": "ages 18–45",
        "kind": "bold"
      },
      {
        "text": ")."
      }
    ]
  },
  {
    "id": 21,
    "category": "term",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "ta": [
      {
        "text": "வீடு, கல்வி & தொழில் கடன்களிலிருந்து",
        "kind": "highlight"
      },
      {
        "text": " "
      },
      {
        "text": "குடும்பத்தைப் பாதுகாக்கும் திட்டம்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Protects your family from "
      },
      {
        "text": "home, education & business loans",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 22,
    "category": "term",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "ta": [
      {
        "text": "₹2 கோடி+ வரை உயர்மதிப்பு ஆயுள் பாதுகாப்பு",
        "kind": "highlight"
      },
      {
        "text": " — "
      },
      {
        "text": "நிலைத்த அல்லது உயரும் கவர்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "High sum assured ₹2 Cr+ life cover",
        "kind": "highlight"
      },
      {
        "text": " with "
      },
      {
        "text": "level or increasing options",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 23,
    "category": "term",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "ta": [
      {
        "text": "எளிய விதிமுறைகளுடன்",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "குடும்பப் பாதுகாப்பிற்கான அடிப்படை டேர்ம் காப்பீடு",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Simple, straightforward "
      },
      {
        "text": "term insurance for essential family security",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 24,
    "category": "term",
    "badgeTa": "ஆயுள் பாதுகாப்பு",
    "badgeEn": "Term Cover",
    "ta": [
      {
        "text": "₹5L–₹24L வரை எளிய ஆயுள் காப்பீடு",
        "kind": "highlight"
      },
      {
        "text": " — "
      },
      {
        "text": "ஒருமுறை, குறுகிய அல்லது தொடர் தவணை",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Simple ₹5L–₹24L term cover",
        "kind": "highlight"
      },
      {
        "text": " with "
      },
      {
        "text": "single, limited, or regular pay",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 25,
    "category": "pension",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "ta": [
      {
        "text": "உடனடி வாழ்நாள் ஓய்வூதியம்",
        "kind": "highlight"
      },
      {
        "text": " — "
      },
      {
        "text": "10 வகையான பென்ஷன் தேர்வுகளுடன்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Immediate lifelong pension",
        "kind": "highlight"
      },
      {
        "text": " with "
      },
      {
        "text": "10 flexible annuity options",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 26,
    "category": "pension",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "ta": [
      {
        "text": "ஒருமுறை முதலீட்டில்",
        "kind": "bold"
      },
      {
        "text": " எதிர்காலத்திற்கான "
      },
      {
        "text": "உத்தரவாத வாழ்நாள் ஓய்வூதியம்",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Single-premium deferred plan",
        "kind": "bold"
      },
      {
        "text": " for "
      },
      {
        "text": "guaranteed lifelong pension",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 27,
    "category": "pension",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "ta": [
      {
        "text": "தனிநபர் & தம்பதியருக்கான",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "உடனடி ஓய்வூதியம்",
        "kind": "highlight"
      },
      {
        "text": ", பண எடுப்பு வசதியுடன்."
      }
    ],
    "en": [
      {
        "text": "Immediate pension",
        "kind": "highlight"
      },
      {
        "text": " for "
      },
      {
        "text": "individuals or couples",
        "kind": "bold"
      },
      {
        "text": " with liquidity option."
      }
    ]
  },
  {
    "id": 28,
    "category": "pension",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "ta": [
      {
        "text": "உடனடி ஓய்வூதியம்",
        "kind": "bold"
      },
      {
        "text": " — ஆயுளுக்குப் பின் "
      },
      {
        "text": "100% முதலீட்டுத் தொகை திரும்பப் பெறலாம்",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Immediate annuity",
        "kind": "bold"
      },
      {
        "text": " with "
      },
      {
        "text": "100% purchase price return",
        "kind": "highlight"
      },
      {
        "text": " to nominee."
      }
    ]
  },
  {
    "id": 29,
    "category": "pension",
    "badgeTa": "ஓய்வூதியம்",
    "badgeEn": "Pension",
    "ta": [
      {
        "text": "தொடர் அல்லது ஒருமுறை முதலீட்டில்",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "உத்தரவாத வாழ்நாள் ஓய்வூதியம்",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Guaranteed lifelong annuity",
        "kind": "highlight"
      },
      {
        "text": " with "
      },
      {
        "text": "regular or single-pay options",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 30,
    "category": "ulip",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "ta": [
      {
        "text": "ஒருமுறை முதலீட்டில்",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "சந்தை சார்ந்த வளர்ச்சி & ஆயுள் காப்பீடு",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Single-premium ULIP",
        "kind": "bold"
      },
      {
        "text": " combining "
      },
      {
        "text": "market-linked growth & life cover",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 31,
    "category": "ulip",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "ta": [
      {
        "text": "நிஃப்டி குறியீடு சார்ந்த வளர்ச்சியுடன்",
        "kind": "highlight"
      },
      {
        "text": " "
      },
      {
        "text": "உத்தரவாத போனஸ் & காப்பீடு",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Nifty index-linked growth",
        "kind": "highlight"
      },
      {
        "text": " with "
      },
      {
        "text": "guaranteed additions & cover",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 32,
    "category": "ulip",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "ta": [
      {
        "text": "4 நிதித் தேர்வுகள்",
        "kind": "highlight"
      },
      {
        "text": ", இலவச மாற்றம் மற்றும் "
      },
      {
        "text": "உத்தரவாத கூடுதல் பலன்கள்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "4 fund choices",
        "kind": "highlight"
      },
      {
        "text": ", free switches, and "
      },
      {
        "text": "guaranteed loyalty additions",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 33,
    "category": "ulip",
    "badgeTa": "யூலிப் ஓய்வூதியம்",
    "badgeEn": "ULIP Pension",
    "ta": [
      {
        "text": "சந்தை வளர்ச்சியுடன்",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "ஓய்வூதிய நிதி உருவாக்கும் யூலிப் திட்டம்",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Market-linked ULIP",
        "kind": "bold"
      },
      {
        "text": " designed to build a "
      },
      {
        "text": "strong retirement corpus",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 34,
    "category": "ulip",
    "badgeTa": "யூலிப்",
    "badgeEn": "ULIP",
    "ta": [
      {
        "text": "ஆண்டு தவணையின் 40 மடங்கு ஆயுள் காப்பீடு",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "நிதி வளர்ச்சி",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "40x annual premium life cover",
        "kind": "highlight"
      },
      {
        "text": " combined with "
      },
      {
        "text": "market fund growth",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 35,
    "category": "wholelife",
    "badgeTa": "முழு ஆயுள்",
    "badgeEn": "Whole Life",
    "ta": [
      {
        "text": "100 வயது வரை ஆண்டுக்கு 8% உத்தரவாத வருமானம்",
        "kind": "highlight"
      },
      {
        "text": " மற்றும் "
      },
      {
        "text": "முதிர்வு போனஸ்",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "8% guaranteed annual income up to age 100",
        "kind": "highlight"
      },
      {
        "text": " plus "
      },
      {
        "text": "maturity bonus",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 36,
    "category": "wholelife",
    "badgeTa": "முழு ஆயுள்",
    "badgeEn": "Whole Life",
    "ta": [
      {
        "text": "தவணை முடிந்த பின் "
      },
      {
        "text": "வாழ்நாள் முழுவதும் ஆண்டுக்கு 10% உத்தரவாத வருமானம்",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "10% guaranteed lifelong annual income",
        "kind": "highlight"
      },
      {
        "text": " after "
      },
      {
        "text": "premium term ends",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 37,
    "category": "wholelife",
    "badgeTa": "முழு ஆயுள்",
    "badgeEn": "Whole Life",
    "ta": [
      {
        "text": "ஒருமுறை செலுத்தி",
        "kind": "bold"
      },
      {
        "text": " "
      },
      {
        "text": "வாழ்நாள் முழுவதும் ஆண்டுக்கு 10% வருமானம்",
        "kind": "highlight"
      },
      {
        "text": " பெறும் திட்டம்."
      }
    ],
    "en": [
      {
        "text": "Single-pay whole life plan",
        "kind": "bold"
      },
      {
        "text": " delivering "
      },
      {
        "text": "10% annual income for life",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 38,
    "category": "health",
    "badgeTa": "மருத்துவம்",
    "badgeEn": "Health",
    "ta": [
      {
        "text": "புற்றுநோய் கண்டறியப்பட்டால் நிதி உதவி",
        "kind": "highlight"
      },
      {
        "text": ", வருமானம் மற்றும் "
      },
      {
        "text": "தவணைத் தள்ளுபடி",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Cancer diagnosis lump-sum cover",
        "kind": "highlight"
      },
      {
        "text": ", income benefit & "
      },
      {
        "text": "premium waiver",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": 39,
    "category": "health",
    "badgeTa": "மருத்துவம்",
    "badgeEn": "Health",
    "ta": [
      {
        "text": "மருத்துவமனை சிகிச்சை & பெரிய அறுவை சிகிச்சைகளுக்கு",
        "kind": "highlight"
      },
      {
        "text": " "
      },
      {
        "text": "நிலையான நிதி உதவி",
        "kind": "bold"
      },
      {
        "text": "."
      }
    ],
    "en": [
      {
        "text": "Fixed cash benefit",
        "kind": "bold"
      },
      {
        "text": " for "
      },
      {
        "text": "hospitalization & major surgeries",
        "kind": "highlight"
      },
      {
        "text": "."
      }
    ]
  }
];
