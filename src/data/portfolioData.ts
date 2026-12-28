import profileImg from '../assets/images/hero-profile-final.jpg';
import bronzeMedalDiscImg from '../assets/images/bronze-medal-main.png';
import certAchievementImg from '../assets/images/cert-achievement.jpg';
import certParticipationImg from '../assets/images/cert-participation.jpg';
import certNewspaperOlympiadImg from '../assets/images/cert-newspaper-olympiad.jpg';

// Rotated upright certificates from latest upload
import certWisdomValley2013Img from '../assets/images/certs/cert-wisdom-valley-2013.jpg';
import certMourningDay2017Img from '../assets/images/certs/cert-mourning-day-2017.jpg';
import certShaheen2016Img from '../assets/images/certs/cert-shaheen-2016.jpg';
import certCareerClub2022Img from '../assets/images/certs/cert-career-club-2022.jpg';

// New glare-corrected & color-balanced Medal & Crest showcase photos
import medalShowcaseNewImg from '../assets/images/awards/medal-showcase-balanced.jpg';
import crestShowcaseNewImg from '../assets/images/awards/crest-showcase-new.jpg';

// Studio background-removed family portraits
import fatherStudioImg from '../assets/images/family_father_navy_studio_1798485167517.jpg';
import motherStudioImg from '../assets/images/family_mother_studio_1798483340705.jpg';

import type { LightboxItem } from '../components/LightboxModal';

export const ASSETS = {
  profile: profileImg,
  bronzeMedal: bronzeMedalDiscImg,
  certAchievement: certAchievementImg,
  certParticipation: certParticipationImg,
};

export const ROLES = ['an innovator', 'a singer', 'a writer', 'a debater'] as const;

export const HIGHLIGHTS = [
  {
    value: 'Bronze',
    label: 'World Robot Games 2026',
    detail: 'Chiba, Japan · Innovation Senior',
  },
  {
    value: '1st',
    label: 'Divisional Tech Fest 2025',
    detail: 'Tech Nova & Robo Logic Expo',
  },
  {
    value: '1st',
    label: 'Physics & Math Olympiad',
    detail: 'Aryabhata Ganit Pathshala 2025',
  },
  {
    value: '1st',
    label: 'Divisional Cultural Fest',
    detail: 'Rabindra Sangeet & Modern Song',
  },
] as const;

export const EDUCATION = [
  {
    year: '2026',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Notre Dame College',
    note: 'Represented the college at World Robot Games Japan 2026.',
  },
  {
    year: '2024',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Rajbari Government High School',
    note: 'Achieved GPA 5 (A+). Built foundations in science fairs, wall magazines, debate, and music.',
  },
  {
    year: '2018',
    degree: 'Class 4–5 · Primary School Certificate (PSC)',
    institution: 'Shaheen School',
    note: 'Shaheen Education Family. Achieved GPA 5.00 in the PSC 2018 examination.',
  },
  {
    year: 'Class 2–3',
    degree: 'Primary Schooling',
    institution: 'Sikdar Ideal School, Ghatail',
    note: 'Completed Class 2 and Class 3 building early academic and creative habits.',
  },
  {
    year: 'Nursery–1',
    degree: 'Early Childhood & Primary',
    institution: 'Wisdom Valley',
    note: 'Ghatail, Tangail. Completed Nursery through Class 1 and earned early cultural honors.',
  },
] as const;

export type SkillCategory = 'all' | 'tech' | 'music' | 'communication';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  focusLabel: string;
  level: number;
  summary: string;
}

export const SKILLS: SkillItem[] = [
  {
    name: 'Robotics',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'International Medalist',
    level: 95,
    summary: 'Innovation Senior Bronze Medalist at World Robot Games 2026, Japan.',
  },
  {
    name: 'Singing',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'Divisional 1st Place',
    level: 92,
    summary: '1st in Rabindra Sangeet & Modern Song, 2nd in Folk Song at Divisional Cultural Fest.',
  },
  {
    name: 'Debate',
    category: 'communication',
    categoryLabel: 'Communication',
    focusLabel: 'Board 1st Place',
    level: 90,
    summary: '1st place in Debate under Mymensingh Education Board competitions.',
  },
  {
    name: "Rubik's Cube",
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'Board 1st Place',
    level: 90,
    summary: '1st place in Indoor Games at Mymensingh Education Board.',
  },
  {
    name: 'Essay writing',
    category: 'communication',
    categoryLabel: 'Communication',
    focusLabel: 'Prize Winner',
    level: 88,
    summary: 'Science fiction, non-fiction, and district essay writing honors since 2017.',
  },
  {
    name: 'Harmonium',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'Childhood Craft',
    level: 84,
    summary: 'Practiced alongside vocal music since childhood.',
  },
  {
    name: 'Tabla',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'Childhood Craft',
    level: 82,
    summary: 'Rhythmic accompaniment practiced from early school years.',
  },
  {
    name: 'Chess',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'Board 2nd Place',
    level: 80,
    summary: '2nd place at Mymensingh Secondary and Higher Secondary Education Board.',
  },
  {
    name: 'Art',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'District Prize Winner',
    level: 78,
    summary: 'Recognized in Rajbari District Competitions.',
  },
];

export interface RoboticsHighlight {
  id: string;
  year: string;
  event: string;
  title: string;
  result: string;
  description: string;
}

export const ROBOTICS_HIGHLIGHTS: RoboticsHighlight[] = [
  {
    id: 'wrg-2026',
    year: '2026',
    event: 'World Robot Games Japan',
    title: 'Innovation Senior · Team CARE',
    result: 'Bronze Medal',
    description:
      'Second Runner-Up on the international stage at Chibagin Arena, Chiba, Japan (16–19 November 2026).',
  },
  {
    id: 'tech-nova-2025',
    year: '2025',
    event: 'Divisional Tech Fest',
    title: 'Tech Nova Summit',
    result: '1st Place',
    description:
      'Secured top honors at the Divisional Tech Fest 2025 among regional student innovators.',
  },
  {
    id: 'robo-logic-2025',
    year: '2025',
    event: 'Divisional Tech Fest',
    title: 'Robo Logic Expo',
    result: '1st Place',
    description:
      'Awarded 1st place in robotics engineering and logical problem-solving exhibition.',
  },
  {
    id: 'codecraft-2025',
    year: '2025',
    event: 'Divisional Tech Fest',
    title: 'CodeCraft Arena',
    result: '2nd Place',
    description:
      'Earned runner-up finish in competitive coding and algorithmic challenges.',
  },
  {
    id: 'aryabhata-2025',
    year: '2025',
    event: 'Aryabhata Ganit Pathshala',
    title: '4th Math & Science Fest',
    result: 'Six 1st Places',
    description:
      'Swept 1st in Physics Olympiad, Math Olympiad, Project Display, Wall Magazine, Fiction, and Non-Fiction Writing.',
  },
  {
    id: 'rghs-2019-2023',
    year: '2019–2023',
    event: 'Rajbari Govt. High School & Math Club',
    title: 'Early Science Fair Projects',
    result: '1st & 2nd Places',
    description:
      '1st in Project (2019), followed by 2nd places in school and Aryabhata Ganit Pathshala fairs (2023).',
  },
];

// Dedicated WRG 2026 official certificates shown inside the WRG box directly below the Bronze Medal
export interface WrgCertificateItem extends LightboxItem {
  result: string;
  organizer: string;
  dateLabel: string;
  shortNote: string;
}

export const WRG_CERTIFICATES: WrgCertificateItem[] = [
  {
    id: 'wrg-achievement-2026',
    src: certAchievementImg,
    alt: 'Certificate of Achievement presented to Parthib Biswas for Bronze Second Runner-Up in Innovation Senior at World Robot Games Japan 2026',
    title: 'Certificate of Achievement — Innovation Senior',
    subtitle: 'Bronze (Second Runner-Up) · Notre Dame College',
    meta: 'World Robot Games Japan 2026 · 16–19 Nov 2026',
    result: 'Bronze Medal',
    organizer: 'World Robot Games Japan',
    dateLabel: '16–19 Nov 2026',
    shortNote: 'Second Runner-Up in Innovation Senior representing Bangladesh in Chiba, Japan.',
  },
  {
    id: 'wrg-participation-2026',
    src: certParticipationImg,
    alt: 'Certificate of Participation presented to Parthib Biswas representing Bangladesh at World Robot Games Japan 2026',
    title: 'Certificate of Participation — Official Delegate',
    subtitle: 'Representing Bangladesh · Chibagin Arena, Chiba, Japan',
    meta: 'World Robot Games Japan 2026 · 16–19 Nov 2026',
    result: 'Bangladesh Delegate',
    organizer: 'World Robot Games Japan',
    dateLabel: '16–19 Nov 2026',
    shortNote: 'Official participation certificate for competing at World Robot Games Japan 2026.',
  },
];

export const MEDAL_LIGHTBOX_ITEM: LightboxItem = {
  id: 'bronze-medal',
  src: bronzeMedalDiscImg,
  alt: 'Cropped World Robot Games 2026 Japan Bronze Medal disc won by Parthib Biswas',
  title: 'World Robot Games 2026 — Bronze Medal',
  subtitle: 'Innovation Senior · Chibagin Arena, Chiba, Japan',
  meta: 'International Award · 16–19 Nov 2026',
  isMedal: true,
};

// Dedicated Medal Corner & Crest Corner
export interface CornerShowcaseItem extends LightboxItem {
  eyebrow: string;
  heading: string;
  highlight: string;
  badge: string;
  dateLabel: string;
  organizer: string;
  shortNote: string;
}

export const MEDAL_CORNER_ITEM: CornerShowcaseItem = {
  id: 'medal-corner-showcase',
  src: medalShowcaseNewImg,
  alt: 'Parthib Biswas Medal Corner showcase rack featuring robotics, science fair, math olympiad, quiz, and cultural medals',
  eyebrow: 'Honors & Recognition',
  heading: 'Medal',
  highlight: 'Corner',
  title: 'Medal Showcase Rack',
  subtitle: 'Science Fairs, Olympiads, Quiz & Cultural Medals',
  meta: 'Medal Corner · 2019–2026',
  badge: 'Full Collection',
  organizer: 'Personal Archive · Rajbari',
  dateLabel: '2019–2026',
  shortNote:
    'Complete rack displaying medals earned across NDC Campus Carnival, Aryabhata Ganit Pathshala, Mind Marathon, Mind Master Quiz, Science Fiction Writing, and International Mother Language Day celebrations.',
};

export const CREST_CORNER_ITEM: CornerShowcaseItem = {
  id: 'crest-corner-showcase',
  src: crestShowcaseNewImg,
  alt: 'Parthib Biswas Crest Corner showcase cabinet featuring trophies, shields, and plaques from district and national events',
  eyebrow: 'Trophies & Plaques',
  heading: 'Crest',
  highlight: 'Corner',
  title: 'Crest & Trophy Cabinet',
  subtitle: 'District, College, Science Fair, Quiz & Cultural Honors',
  meta: 'Crest Corner · 2019–2026',
  badge: 'Full Cabinet',
  organizer: 'Personal Archive · Rajbari',
  dateLabel: '2019–2026',
  shortNote:
    'Showcase cabinet housing champion trophies, shields, and plaques including NDC Science & Education Fair Champion, Bangabandhu Grand Master, Pi Day Quiz, Mind Marathon 2025 & 2026, and Mother Language Day awards.',
};

export type TimelineCategory = 'all' | 'tech' | 'cultural' | 'academic';

export interface TimelineEntry {
  event: string;
  result: string;
  category: Exclude<TimelineCategory, 'all'>;
}

export interface TimelineGroup {
  organization: string;
  entries: TimelineEntry[];
}

export interface TimelineYear {
  year: string;
  groups: TimelineGroup[];
}

export const TIMELINE: TimelineYear[] = [
  {
    year: '2025–2026',
    groups: [
      {
        organization: 'World Robot Games Japan 2026',
        entries: [
          {
            event: 'Innovation Senior (Chiba, Japan)',
            result: 'Bronze',
            category: 'tech',
          },
        ],
      },
      {
        organization: 'Divisional Cultural Fest',
        entries: [
          { event: 'Rabindra Sangeet', result: '1st', category: 'cultural' },
          { event: 'Modern Song', result: '1st', category: 'cultural' },
          { event: 'Folk Song', result: '2nd', category: 'cultural' },
        ],
      },
      {
        organization: 'Mymensingh Secondary and Higher Secondary Education Board',
        entries: [
          { event: "Rubik's Cube", result: '1st', category: 'academic' },
          { event: 'Debate', result: '1st', category: 'academic' },
          { event: 'Chess', result: '2nd', category: 'academic' },
        ],
      },
    ],
  },
  {
    year: '2025',
    groups: [
      {
        organization: 'Divisional Tech Fest',
        entries: [
          { event: 'Tech Nova Summit', result: '1st', category: 'tech' },
          { event: 'Robo Logic Expo', result: '1st', category: 'tech' },
          { event: 'CodeCraft Arena', result: '2nd', category: 'tech' },
        ],
      },
      {
        organization: 'Aryabhata Ganit Pathshala · 4th Math & Science Fest',
        entries: [
          { event: 'Physics Olympiad', result: '1st', category: 'academic' },
          { event: 'Math Olympiad', result: '1st', category: 'academic' },
          { event: 'Project Display', result: '1st', category: 'tech' },
          { event: 'Wall Magazine (Higher Secondary)', result: 'Champion (1st)', category: 'academic' },
          { event: 'Fiction Writing', result: '1st', category: 'academic' },
          { event: 'Non-Fiction Writing', result: '1st', category: 'academic' },
        ],
      },
      {
        organization: 'Shikho',
        entries: [
          { event: 'Krito Shikkharthi 2025', result: 'Merit Crest', category: 'academic' },
        ],
      },
      {
        organization: 'The Daily Star | bKash Newspaper Olympiad · Season 4',
        entries: [
          {
            event: 'Selection Round',
            result: 'Certificate of Appreciation',
            category: 'academic',
          },
        ],
      },
      {
        organization: 'NextGen Learners (Notre Dame College)',
        entries: [
          { event: 'Mind Marathon 2025 · Senior', result: 'Medal & Certificate', category: 'academic' },
          { event: 'Mind Master Quiz · College Category', result: 'Medal & Certificate', category: 'academic' },
        ],
      },
    ],
  },
  {
    year: '2024',
    groups: [
      {
        organization: 'SSC Examination · Udvash Recognition',
        entries: [
          { event: 'Secondary School Certificate (SSC 2024)', result: 'GPA 5 (A+)', category: 'academic' },
        ],
      },
      {
        organization: 'Science Writing Competition 2024',
        entries: [
          { event: 'Science Fiction Writing', result: 'Winner', category: 'academic' },
        ],
      },
      {
        organization: 'Aryabhata Ganit Pathshala · 3rd Math & Science Fest',
        entries: [{ event: 'Wall Magazine', result: '1st', category: 'academic' }],
      },
      {
        organization: 'Career Club of Rajbari · 3rd Career Fest',
        entries: [{ event: 'Wall Magazine (দেয়াল পত্রিকা)', result: '1st', category: 'academic' }],
      },
    ],
  },
  {
    year: '2023',
    groups: [
      {
        organization: 'Rajbari Government High School · 7th Math & Science Fest',
        entries: [
          { event: 'Wall Magazine', result: '2nd', category: 'academic' },
          { event: 'Project', result: '2nd', category: 'tech' },
        ],
      },
      {
        organization: 'Rajbari Government High School · Saraswati Puja 2023',
        entries: [
          { event: 'Srimad Bhagavad Gita', result: '1st', category: 'cultural' },
          { event: 'Essay Writing', result: '2nd', category: 'academic' },
        ],
      },
      {
        organization: 'Aryabhata Ganit Pathshala · 2nd Math & Science Fest',
        entries: [
          { event: 'Project Presentation', result: '1st Runner-Up (2nd)', category: 'tech' },
          { event: 'Wall Magazine', result: '2nd Runner-Up (3rd)', category: 'academic' },
        ],
      },
    ],
  },
  {
    year: '2022',
    groups: [
      {
        organization: 'Career Club of Rajbari',
        entries: [
          { event: 'D-X Mart Career Fest 2022', result: '2nd', category: 'academic' },
        ],
      },
      {
        organization: 'Rajbari Government High School · Saraswati Puja 2022',
        entries: [
          { event: 'Gita Recitation', result: '2nd', category: 'cultural' },
          { event: 'Devotional Song', result: '3rd', category: 'cultural' },
        ],
      },
      {
        organization: 'Rajbari District Competitions (2021–2022)',
        entries: [
          { event: 'Song, Essay Writing & Art', result: 'Prize winner', category: 'cultural' },
        ],
      },
    ],
  },
  {
    year: '2021',
    groups: [
      {
        organization: 'International Mother Language Day (Amar Ekushey)',
        entries: [
          { event: 'Patriotic Song (দেশাত্মবোধক সংগীত)', result: '1st', category: 'cultural' },
        ],
      },
    ],
  },
  {
    year: '2020',
    groups: [
      {
        organization: 'Rajbari Government High School · Saraswati Puja 2020',
        entries: [{ event: 'Devotional Song (ভক্তিমূলক গান)', result: '1st', category: 'cultural' }],
      },
      {
        organization: 'Rajbari Government High School · Annual Cultural Competition',
        entries: [
          { event: 'Extempore Speech (উপস্থিত বক্তৃতা)', result: '2nd', category: 'academic' },
          { event: 'Palligeeti (Folk Song)', result: '3rd', category: 'cultural' },
        ],
      },
    ],
  },
  {
    year: '2019',
    groups: [
      {
        organization: 'Rajbari Government High School · Science & Cultural',
        entries: [
          { event: 'Wall Magazine', result: '1st', category: 'academic' },
          { event: 'Project', result: '1st', category: 'tech' },
          { event: 'Rabindra Sangeet', result: '2nd', category: 'cultural' },
          { event: 'Palligeeti (Folk Song)', result: '2nd', category: 'cultural' },
          { event: 'Patriotic Song', result: '3rd', category: 'cultural' },
        ],
      },
    ],
  },
  {
    year: '2017',
    groups: [
      {
        organization: 'Dept. of Public Libraries · Ministry of Cultural Affairs',
        entries: [
          { event: 'National Mourning Day Essay (Rajbari District, Group A)', result: '2nd', category: 'academic' },
        ],
      },
      {
        organization: 'Shaheen Education Family Foundation',
        entries: [
          { event: 'Scholarship Examination (Class 4)', result: '1st', category: 'academic' },
        ],
      },
    ],
  },
  {
    year: '2016',
    groups: [
      {
        organization: 'Shaheen Education Family Foundation',
        entries: [
          { event: 'Talentpool Scholarship Examination (Class 3)', result: '1st', category: 'academic' },
        ],
      },
    ],
  },
  {
    year: '2013',
    groups: [
      {
        organization: 'Wisdom Valley, Ghatail, Tangail',
        entries: [
          { event: 'Annual Sports & Cultural Competition — Song', result: '3rd', category: 'cultural' },
        ],
      },
    ],
  },
];

// Certificate Corner (31 unique non-WRG certificates, strictly chronological — WRG 2026 certs live under the WRG medal above)
export type CertificateCategory =
  | 'all'
  | 'science'
  | 'olympiad'
  | 'cultural'
  | 'early';

export interface CertificateItem extends LightboxItem {
  category: Exclude<CertificateCategory, 'all'>;
  categoryLabel: string;
  result: string;
  organizer: string;
  dateLabel: string;
  year: string;
  shortNote: string;
  orientation?: 'landscape' | 'portrait';
}

export const CERTIFICATE_CATEGORIES: { id: CertificateCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'science', label: 'Science & Tech' },
  { id: 'olympiad', label: 'Olympiads & Quiz' },
  { id: 'cultural', label: 'Cultural & Writing' },
  { id: 'early', label: 'Scholarships & Early' },
];

export const CERTIFICATES: CertificateItem[] = [
  // 2025
  {
    id: 'agp-2025-physics-olympiad',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_26_09f60614.jpg',
    alt: '1st Place certificate in Physics Olympiad at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: 'Physics Olympiad',
    subtitle: '4th Math and Science Fest 2025 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Olympiad · 16 Dec 2025',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'Top finish in the Physics Olympiad at the 4th Math & Science Fest.',
  },
  {
    id: 'agp-2025-math-olympiad',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_27_8c73cc32.jpg',
    alt: '1st Place certificate in Math Olympiad at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: 'Math Olympiad',
    subtitle: '4th Math and Science Fest 2025 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Olympiad · 16 Dec 2025',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'First place winner in the Math Olympiad at the 4th Math & Science Fest.',
  },
  {
    id: 'agp-2025-project-display',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_24_ceb696ae.jpg',
    alt: '1st Place certificate in Project Display at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: 'Project Display — 4th Science Fest',
    subtitle: '4th Math and Science Fest 2025 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 16 Dec 2025',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'Awarded 1st place for innovative science project exhibition.',
  },
  {
    id: 'agp-2025-wall-magazine',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_28_40b3852d.jpg',
    alt: '1st Place certificate in Wall Magazine at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: 'Wall Magazine — 4th Science Fest',
    subtitle: '4th Math and Science Fest 2025 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 16 Dec 2025',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'Consecutive 1st place in Wall Magazine editorial & science design.',
  },
  {
    id: 'agp-2025-fiction',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_25_5e78c131.jpg',
    alt: '1st Place certificate in Fiction Writing at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: 'Fiction Writing',
    subtitle: '4th Math and Science Fest 2025 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Writing · 16 Dec 2025',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'First place in creative fiction storytelling at the 2025 fest.',
  },
  {
    id: 'agp-2025-nonfiction',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_29_b22a2b64.jpg',
    alt: '1st Place certificate in Non-Fiction Writing at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: 'Non-Fiction Writing',
    subtitle: '4th Math and Science Fest 2025 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Writing · 16 Dec 2025',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'First place for analytical non-fiction writing at the 2025 fest.',
  },
  {
    id: 'agp-2025-participation',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_19_fb53a681.jpg',
    alt: 'Certificate of Participation at 4th Math and Science Fest 2025 by Aryabhata Ganit Pathshala',
    title: '4th Math & Science Fest — Participation',
    subtitle: 'Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 16 Dec 2025',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: 'Participation',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '16 Dec 2025',
    year: '2025',
    shortNote: 'Recognized for active participation across 2025 fest segments.',
  },
  {
    id: 'newspaper-olympiad-s4',
    src: certNewspaperOlympiadImg,
    alt: 'Certificate of Appreciation for The Daily Star bKash Newspaper Olympiad Season 4 Selection Round',
    title: 'Newspaper Olympiad — Season 4',
    subtitle: 'The Daily Star | bKash · Selection Round · Certificate of Appreciation',
    meta: 'Olympiad · Season 4',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Appreciation',
    organizer: 'The Daily Star | bKash',
    dateLabel: 'Season 4',
    year: '2025',
    shortNote: 'Selection round appreciation signed by the Newspaper Olympiad president.',
    orientation: 'portrait',
  },
  {
    id: 'mind-marathon-2025',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_31_f699aff7.jpg',
    alt: 'Certificate of Participation in Mind Marathon 2025 organized by NextGen Learners',
    title: 'Mind Marathon 2025',
    subtitle: 'Senior (Class 12) · Notre Dame College · NextGen Learners',
    meta: 'Quiz & Logic · 2025',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Participation',
    organizer: 'NextGen Learners',
    dateLabel: '2025',
    year: '2025',
    shortNote: 'Senior category participant representing Notre Dame College.',
  },
  {
    id: 'mind-master-quiz',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_32_b1962739.jpg',
    alt: 'Certificate of Participation in Mind Master Quiz Competition organized by NextGen Learners',
    title: 'Mind Master Quiz Competition',
    subtitle: 'College Category (Class 12) · Notre Dame College · NextGen Learners',
    meta: 'Quiz & Logic · 2025',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Participation',
    organizer: 'NextGen Learners',
    dateLabel: 'Class 12',
    year: '2025',
    shortNote: 'College category quiz competitor with NextGen Learners.',
  },

  // 2024
  {
    id: 'agp-2024-wall-magazine',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_23_81d3d88d.jpg',
    alt: '1st Place certificate in Wall Magazine at 3rd Math and Science Fest 2024 by Aryabhata Ganit Pathshala',
    title: 'Wall Magazine — 3rd Science Fest',
    subtitle: '3rd Math and Science Fest 2024 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 28 Dec 2024',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '1st Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '28 Dec 2024',
    year: '2024',
    shortNote: 'First place finish in the 2024 Wall Magazine competition.',
  },
  {
    id: 'career-club-2024-wall',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_6_625e11d5.jpg',
    alt: '1st Place certificate in Wall Magazine at 3rd Career Fest 2024 by Career Club of Rajbari',
    title: 'Wall Magazine — 3rd Career Fest',
    subtitle: '3rd Career Fest 2024 · Career Club of Rajbari',
    meta: 'Science & Tech · 2024',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '1st Place',
    organizer: 'Career Club of Rajbari',
    dateLabel: '2024',
    year: '2024',
    shortNote: 'First place in Wall Magazine (দেয়াল পত্রিকা) at 3rd Career Fest 2024.',
    orientation: 'portrait',
  },

  // 2023
  {
    id: 'agp-2023-project',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_22_6b49dec7.jpg',
    alt: '2nd Place certificate in Project Presentation at 2nd Math and Science Fest 2023 by Aryabhata Ganit Pathshala',
    title: 'Project Presentation — 2nd Science Fest',
    subtitle: '2nd Math and Science Fest 2023 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 28 Oct 2023',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '2nd Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '28 Oct 2023',
    year: '2023',
    shortNote: 'Second place in project demonstration at Aryabhata Ganit Pathshala.',
  },
  {
    id: 'agp-2023-wall-magazine',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_21_5613a3fe.jpg',
    alt: '3rd Place certificate in Wall Magazine at 2nd Math and Science Fest 2023 by Aryabhata Ganit Pathshala',
    title: 'Wall Magazine — 2nd Science Fest',
    subtitle: '2nd Math and Science Fest 2023 · Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 28 Oct 2023',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '3rd Place',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '28 Oct 2023',
    year: '2023',
    shortNote: 'Third place finish for creative wall magazine curation.',
  },
  {
    id: 'agp-2023-participation',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_20_63d85337.jpg',
    alt: 'Certificate of Participation at 2nd Math and Science Fest 2023 by Aryabhata Ganit Pathshala',
    title: '2nd Math & Science Fest — Participation',
    subtitle: 'Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 27 Oct 2023',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: 'Participation',
    organizer: 'Aryabhata Ganit Pathshala',
    dateLabel: '27 Oct 2023',
    year: '2023',
    shortNote: 'Participation recognition from the 2nd annual fest.',
  },
  {
    id: 'rghs-2023-project',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_18_e445edb4.jpg',
    alt: '2nd Place certificate in Project at 7th Math and Science Fest 2023, Rajbari Government High School',
    title: 'Project — 7th Math & Science Fest',
    subtitle: 'Junior/Secondary (Class 10) · Rajbari Government High School',
    meta: 'Science & Tech · 2023',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '2023',
    year: '2023',
    shortNote: 'Awarded 2nd place for school science fair project presentation.',
  },
  {
    id: 'rghs-2023-wall-magazine',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_17_9ae1ece2.jpg',
    alt: '2nd Place certificate in Wall Magazine at 7th Math and Science Fest 2023, Rajbari Government High School',
    title: 'Wall Magazine — 7th Math & Science Fest',
    subtitle: 'Junior/Secondary (Class 10) · Rajbari Government High School',
    meta: 'Science & Tech · 2023',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '2023',
    year: '2023',
    shortNote: 'Runner-up award for the Class 10 wall magazine edition.',
  },
  {
    id: 'rghs-2023-gita',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_16_fbea3c97.jpg',
    alt: '1st Place certificate in Srimad Bhagavad Gita at Saraswati Puja 2023, Rajbari Government High School',
    title: 'Srimad Bhagavad Gita — Saraswati Puja',
    subtitle: 'Group A (Class 10) · Rajbari Government High School',
    meta: 'Cultural · 26 Jan 2023',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '1st Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '26 Jan 2023',
    year: '2023',
    shortNote: 'Secured 1st place in Group A Srimad Bhagavad Gita recitation.',
  },
  {
    id: 'rghs-2023-essay',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_15_26988315.jpg',
    alt: '2nd Place certificate in Essay Writing at Saraswati Puja 2023, Rajbari Government High School',
    title: 'Essay Writing — Saraswati Puja',
    subtitle: 'Group A (Class 10) · Rajbari Government High School',
    meta: 'Writing · 26 Jan 2023',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '26 Jan 2023',
    year: '2023',
    shortNote: 'Runner-up honor in the annual Saraswati Puja essay writing event.',
  },

  // 2022
  {
    id: 'career-club-2022',
    src: certCareerClub2022Img,
    alt: '2nd Place certificate at D-X Mart Career Fest 2022 organized by Career Club of Rajbari',
    title: 'D-X Mart Career Fest 2022',
    subtitle: 'Career Club of Rajbari',
    meta: 'Academic & Logic · 2022',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: '2nd Place',
    organizer: 'Career Club of Rajbari',
    dateLabel: '2022',
    year: '2022',
    shortNote: 'Second place winner at the D-X Mart Career Fest 2022.',
    orientation: 'portrait',
  },
  {
    id: 'rghs-2022-gita',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_13_97745964.jpg',
    alt: '2nd Place certificate in Gita Recitation at Saraswati Puja 2022, Rajbari Government High School',
    title: 'Gita Recitation — Saraswati Puja',
    subtitle: 'Group A (Class 9) · Rajbari Government High School',
    meta: 'Cultural · Feb 2022',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: 'Feb 2022',
    year: '2022',
    shortNote: 'Second place in Class 9 Gita recitation at school festival.',
  },
  {
    id: 'rghs-2022-devotional-song',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_14_7b640cee.jpg',
    alt: '3rd Place certificate in Devotional Song at Saraswati Puja 2022, Rajbari Government High School',
    title: 'Devotional Song — Saraswati Puja',
    subtitle: 'Group A (Class 9) · Rajbari Government High School',
    meta: 'Music · Feb 2022',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '3rd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: 'Feb 2022',
    year: '2022',
    shortNote: 'Third place vocal performance in devotional music (ভক্তিমূলক গান).',
  },

  // 2020
  {
    id: 'rghs-2020-devotional-song',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_10_7e965b0e.jpg',
    alt: '1st Place certificate in Devotional Song at Saraswati Puja 2020, Rajbari Government High School',
    title: 'Devotional Song — Saraswati Puja 2020',
    subtitle: 'Group B (Class 7) · Rajbari Government High School',
    meta: 'Music · 29 Jan 2020',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '1st Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '29 Jan 2020',
    year: '2020',
    shortNote: 'First place in devotional song (ভক্তিমূলক গান) at Saraswati Puja 2020.',
  },
  {
    id: 'rghs-2020-extempore',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_11_0ae1f79f.jpg',
    alt: '2nd Place certificate in Extempore Speech at Annual Cultural Competition 2020, Rajbari Government High School',
    title: 'Extempore Speech — Cultural Fest 2020',
    subtitle: 'Group B (Class 7) · Rajbari Government High School',
    meta: 'Speaking · 13 Jan 2020',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '13 Jan 2020',
    year: '2020',
    shortNote: 'Second place in extempore speech (উপস্থিত বক্তৃতা) at school fest.',
  },
  {
    id: 'rghs-2020-palligeeti',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_12_bf99664d.jpg',
    alt: '3rd Place certificate in Palligeeti folk song at Annual Cultural Competition 2020, Rajbari Government High School',
    title: 'Palligeeti — Annual Cultural Fest 2020',
    subtitle: 'Group B (Class 7) · Rajbari Government High School',
    meta: 'Music · 2020',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '3rd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '2020',
    year: '2020',
    shortNote: 'Vocal award in Bengali folk song (পল্লীগীতি).',
  },

  // 2019
  {
    id: 'rghs-2019-rabindra',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_8_bed538d9.jpg',
    alt: '2nd Place certificate in Rabindra Sangeet at Annual Cultural Competition 2019, Rajbari Government High School',
    title: 'Rabindra Sangeet — Cultural Fest 2019',
    subtitle: 'Group A (Class 6) · Rajbari Government High School',
    meta: 'Music · 2019',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '2019',
    year: '2019',
    shortNote: 'Second place in Rabindra Sangeet (রবীন্দ্র সংগীত) at Class 6.',
  },
  {
    id: 'rghs-2019-palligeeti',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_9_e202ab7a.jpg',
    alt: '2nd Place certificate in Palligeeti at Annual Cultural Competition 2019, Rajbari Government High School',
    title: 'Palligeeti — Cultural Fest 2019',
    subtitle: 'Group A (Class 6) · Rajbari Government High School',
    meta: 'Music · 2019',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '2nd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '2019',
    year: '2019',
    shortNote: 'Second place in folk song (পল্লিগীতি) at Class 6.',
  },
  {
    id: 'rghs-2019-patriotic',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_7_1a1e7b03.jpg',
    alt: '3rd Place certificate in Patriotic Song at Annual Cultural Competition 2019, Rajbari Government High School',
    title: 'Patriotic Song — Cultural Fest 2019',
    subtitle: 'Group A (Class 6) · Rajbari Government High School',
    meta: 'Music · 2019',
    category: 'cultural',
    categoryLabel: 'Cultural & Writing',
    result: '3rd Place',
    organizer: 'Rajbari Govt. High School',
    dateLabel: '2019',
    year: '2019',
    shortNote: 'Third place in patriotic song (দেশাত্মবোধক সংগীত) at Class 6.',
  },

  // Early Achievements & Scholarships (2017 → 2013)
  {
    id: 'mourning-day-2017-essay',
    src: certMourningDay2017Img,
    alt: '2nd Place district certificate for National Mourning Day 2017 Essay Competition by Dept of Public Libraries',
    title: 'National Mourning Day — Essay',
    subtitle: 'Rajbari District · Group A · Dept. of Public Libraries',
    meta: 'District Award · 2017',
    category: 'early',
    categoryLabel: 'Scholarships & Early',
    result: '2nd Place (District)',
    organizer: 'Dept. of Public Libraries',
    dateLabel: 'Aug 2017',
    year: '2017',
    shortNote: '2nd place in Rajbari district essay competition (Ministry of Cultural Affairs).',
  },
  {
    id: 'shaheen-2017-scholarship',
    src: '/assets/aistudio/CamScanner_28-12-2026_20.13_4_c23119ae.jpg',
    alt: '1st Place scholarship certificate at Shaheen Education Family Foundation 2017 Class 4',
    title: 'SEF Foundation Scholarship 2017',
    subtitle: 'Class 4 Merit Examination · Shaheen Education Family Foundation',
    meta: 'Scholarship · 2017',
    category: 'early',
    categoryLabel: 'Scholarships & Early',
    result: '1st Place',
    organizer: 'SEF Foundation',
    dateLabel: '2017',
    year: '2017',
    shortNote: 'First place scholarship merit award in Class 4.',
  },
  {
    id: 'shaheen-2016-scholarship',
    src: certShaheen2016Img,
    alt: '1st Place Talentpool scholarship certificate at Shaheen Education Family Foundation 2016 Class 3',
    title: 'SEF Talentpool Scholarship 2016',
    subtitle: 'Class 3 · Talentpool Grade · Shaheen Education Family Foundation',
    meta: 'Scholarship · 2016',
    category: 'early',
    categoryLabel: 'Scholarships & Early',
    result: '1st Place (Talentpool)',
    organizer: 'SEF Foundation',
    dateLabel: '2016',
    year: '2016',
    shortNote: 'First place Talentpool grade scholarship in Class 3.',
  },
  {
    id: 'wisdom-valley-2013-song',
    src: certWisdomValley2013Img,
    alt: '3rd Place certificate in Song at Wisdom Valley Annual Sports and Cultural Competition 2013',
    title: 'Annual Cultural Fest — Song (2013)',
    subtitle: 'Shishu (Section Palash) · Wisdom Valley, Ghatail, Tangail',
    meta: 'First Award · 2013',
    category: 'early',
    categoryLabel: 'Scholarships & Early',
    result: '3rd Place',
    organizer: 'Wisdom Valley, Ghatail',
    dateLabel: '2013',
    year: '2013',
    shortNote: 'One of the earliest singing awards from childhood in Tangail.',
  },
];

export interface TravelStop {
  id: string;
  country: string;
  city: string;
  yearLabel: string;
  role: 'home' | 'visited';
  coordinates: [number, number]; // [lon, lat]
  summary: string;
}

export const TRAVEL_STOPS: TravelStop[] = [
  {
    id: 'bangladesh-home',
    country: 'Bangladesh',
    city: 'Rajbari & Mymensingh',
    yearLabel: 'Home',
    role: 'home',
    coordinates: [89.64, 23.75],
    summary:
      'Born and raised in Rajbari. Studied at Wisdom Valley, Sikdar Ideal School, Shaheen School, Rajbari Govt. High School, and Notre Dame College.',
  },
  {
    id: 'india-2018',
    country: 'India',
    city: 'International Visit',
    yearLabel: '2018',
    role: 'visited',
    coordinates: [79.0, 21.5],
    summary:
      'Visited India in 2018 — an unforgettable first international journey.',
  },
  {
    id: 'japan-2026',
    country: 'Japan',
    city: 'Chibagin Arena, Chiba',
    yearLabel: '2026',
    role: 'visited',
    coordinates: [140.12, 35.6],
    summary:
      'Represented Bangladesh at World Robot Games Japan 2026 and won the Bronze Medal in Innovation Senior.',
  },
];

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  message: string;
  photo?: string;
  photoAlt?: string;
  photoCaption?: string;
  aspect?: 'landscape' | 'portrait';
}

export const FAMILY: FamilyMember[] = [
  {
    id: 'father',
    name: 'Sanjoy Kumer Biswas',
    role: 'Father',
    message:
      'My father has been my strength since childhood. He has supported my education, encouraged my passions, and made my journey to Japan possible by sponsoring it.',
    photo: fatherStudioImg,
    photoAlt: 'Parthib Biswas with his father Sanjoy Kumer Biswas in matching navy panjabis',
    photoCaption: 'Parthib & Baba — Studio portrait',
    aspect: 'portrait',
  },
  {
    id: 'mother',
    name: 'Rina Rani Modok',
    role: 'Mother',
    message:
      'My mother has lovingly fulfilled my wishes since childhood. She has always been by my side and helped me with my studies.',
    photo: motherStudioImg,
    photoAlt: 'Parthib Biswas with his mother Rina Rani Modok',
    photoCaption: 'Parthib & Ma — Festive portrait',
    aspect: 'portrait',
  },
  {
    id: 'sister',
    name: 'Swarnaly Biswas',
    role: 'Younger Sister',
    message:
      'A cherished part of our family and home in Rajbari, Bangladesh.',
  },
];

export const CONTACT_INFO = {
  email: 'parthibbipro12@gmail.com',
  phone: '01870432778',
} as const;

export const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    handle: 'Parthib Biswas',
    href: 'https://www.facebook.com/share/1G1wFQfwt8/',
  },
  {
    name: 'Instagram',
    handle: '@the_maestro_pk',
    href: 'https://www.instagram.com/the_maestro_pk',
  },
] as const;

export const MARQUEE_ITEMS = [
  'World Robot Games 2026',
  'Bronze Medalist',
  'Innovation Senior',
  'Chiba, Japan',
  'Physics & Math Olympiad 1st',
  'Divisional Tech Fest 1st',
  'Rabindra Sangeet 1st',
  'Rajbari, Bangladesh',
];
