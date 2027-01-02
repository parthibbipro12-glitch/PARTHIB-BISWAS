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

// HD glare-free & theme-harmonized Medal & Crest showcase photos
import medalShowcaseNewImg from '../assets/images/awards/medal-showcase-hd.jpg';
import crestShowcaseNewImg from '../assets/images/awards/crest-showcase-hd.jpg';

// Both Mymensingh Education Board Champion 2025 crests — 100% unclipped golden front frames, precision-straightened HD
import eduBoardChampionsDualImg from '../assets/images/awards/edu-board-champions-perfect.jpg';

// Newly added 2025–2026 certificates & recognition letters
import byaponBigganLekha2026Img from '../assets/images/certs/byapon-biggan-lekha-2026.jpg';
import byaponPiDayQuiz2026Img from '../assets/images/certs/byapon-pi-day-quiz-2026.jpg';
import shikhoKrito2025Img from '../assets/images/certs/shikho-krito-2025.jpg';
import roboverseCampAssociate2026Img from '../assets/images/certs/roboverse-camp-associate-2026.jpg';

// Studio background-removed family portraits (cropped chest-up)
import fatherStudioImg from '../assets/images/family-father-chest.jpg';
import motherStudioImg from '../assets/images/family-mother-chest.jpg';

import type { LightboxItem } from '../components/LightboxModal';

export const ASSETS = {
  profile: profileImg,
  bronzeMedal: bronzeMedalDiscImg,
  certAchievement: certAchievementImg,
  certParticipation: certParticipationImg,
};

export const ROLES = ['an innovator', 'a singer', 'a writer', 'a debater'] as const;

export const ACHIEVEMENT_TALLY = {
  certificates: 55,
  medals: 32,
  crests: 35,
  trophies: 8,
} as const;

export const HIGHLIGHTS = [
  {
    value: 'Bronze',
    label: 'World Robot Games 2026',
    detail: 'Chiba, Japan · Innovation Senior',
  },
  {
    value: '1st',
    label: 'Divisional Tech Fest 2025',
    detail: 'Tech Nova & Robo Logic · 2nd CodeCraft',
  },
  {
    value: '1st',
    label: 'Education Board Champion',
    detail: "Rubik's Cube & Debate · 2nd in Chess",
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

export interface EducationClassYear {
  year: string;
  className: string;
  institution: string;
  stage: 'Early' | 'Primary' | 'High School' | 'College';
  milestone?: string;
}

export const EDUCATION_CLASS_TIMELINE: EducationClassYear[] = [
  {
    year: '2013',
    className: 'Nursery (Shishu · Palash)',
    institution: 'Wisdom Valley, Ghatail, Tangail',
    stage: 'Early',
    milestone: 'First cultural prize — 3rd Place in Song at Annual Cultural Fest.',
  },
  {
    year: '2014',
    className: 'Class 1',
    institution: 'Wisdom Valley, Ghatail, Tangail',
    stage: 'Early',
    milestone: 'Built early reading, singing, and classroom curiosity.',
  },
  {
    year: '2015',
    className: 'Class 2',
    institution: 'Sikdar Ideal School, Ghatail',
    stage: 'Primary',
    milestone: 'Transitioned into structured primary academics and creative activities.',
  },
  {
    year: '2016',
    className: 'Class 3',
    institution: 'Sikdar Ideal School, Ghatail',
    stage: 'Primary',
    milestone: '1st Place (Talentpool) in SEF Foundation Scholarship Exam 2016.',
  },
  {
    year: '2017',
    className: 'Class 4',
    institution: 'Shaheen School (Shaheen Education Family)',
    stage: 'Primary',
    milestone: '1st Place SEF Scholarship & 2nd Place Rajbari District Essay (Mourning Day).',
  },
  {
    year: '2018',
    className: 'Class 5 · PSC',
    institution: 'Shaheen School (Shaheen Education Family)',
    stage: 'Primary',
    milestone: 'Passed Primary School Certificate (PSC 2018) with GPA 5.00 & first trip to India.',
  },
  {
    year: '2019',
    className: 'Class 6',
    institution: 'Rajbari Government High School',
    stage: 'High School',
    milestone: '1st in Project & Wall Magazine; 2nd in Rabindra Sangeet & Palligeeti.',
  },
  {
    year: '2020',
    className: 'Class 7',
    institution: 'Rajbari Government High School',
    stage: 'High School',
    milestone: '1st in Devotional Song, 2nd in Extempore Speech, GUVI PyGame & UNICEF Safety.',
  },
  {
    year: '2021',
    className: 'Class 8',
    institution: 'Rajbari Government High School',
    stage: 'High School',
    milestone: '4× Bangabandhu Grand Master sweep & 1st in Mother Language Day Patriotic Song.',
  },
  {
    year: '2022',
    className: 'Class 9',
    institution: 'Rajbari Government High School',
    stage: 'High School',
    milestone: '2nd at D-X Mart Career Fest, Digital Security Essentials & district art/essay wins.',
  },
  {
    year: '2023',
    className: 'Class 10',
    institution: 'Rajbari Government High School',
    stage: 'High School',
    milestone: '1st in Gita Recitation, 2nd in School & Aryabhata Science Fair Projects.',
  },
  {
    year: '2024',
    className: 'SSC Examination',
    institution: 'Rajbari Government High School',
    stage: 'High School',
    milestone: 'Achieved GPA 5.00 (A+) · Honored by Shikho & Prothom Alo GPA-5 Reception.',
  },
  {
    year: '2024–2025',
    className: 'College 1st Year (Class XI)',
    institution: 'Notre Dame College',
    stage: 'College',
    milestone: 'Agri Robo Champion, Chess Champion & 2× Education Board Champion crests.',
  },
  {
    year: '2025–2026',
    className: 'College 2nd Year (Class XII)',
    institution: 'Notre Dame College',
    stage: 'College',
    milestone: '6× 1st Place at 4th Math & Science Fest, Divisional Tech Fest wins & Shikho Merit.',
  },
  {
    year: '2026',
    className: 'HSC Candidate',
    institution: 'Notre Dame College',
    stage: 'College',
    milestone: 'World Robot Games Japan 2026 Bronze Medalist & Byapon 2026 Double Winner.',
  },
];

export type SkillCategory = 'all' | 'tech' | 'communication' | 'music' | 'safety';

export interface SkillAchievement {
  title: string;
  year: string;
  result: string;
  organizer: string;
  detail: string;
}

export interface SkillItem {
  id: string;
  name: string;
  emoji: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  focusLabel: string;
  level: number;
  summary: string;
  deepDescription: string;
  achievements: SkillAchievement[];
  certIds?: string[];
  includeWrgCerts?: boolean;
}

export const SKILLS: SkillItem[] = [
  {
    id: 'robotics',
    name: 'Robotics & Hardware Innovation',
    emoji: '🤖',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'WRG 2026 Bronze Medalist',
    level: 96,
    summary:
      'Built competition prototypes including Agri Robo and Team CARE systems; won Bronze in Innovation Senior at World Robot Games 2026, Japan.',
    deepDescription:
      'Hands-on prototyping from sensor wiring and mechanical layout to pitch defense under international judging. Starting from school science fair exhibits in Class 6, this discipline progressed into national college championships and an international podium finish in Chiba, Japan.',
    achievements: [
      {
        title: 'World Robot Games Japan 2026 — Innovation Senior',
        year: '2026',
        result: 'Bronze Medal',
        organizer: 'World Robot Games Japan (Team CARE)',
        detail: 'Second Runner-Up representing Bangladesh and Notre Dame College at Chibagin Arena, Chiba.',
      },
      {
        title: 'Robo Logic Expo — Divisional Tech Fest',
        year: '2025',
        result: '1st Place',
        organizer: 'Divisional Tech Fest',
        detail: 'Won top honors in robotics architecture, embedded logic, and live hardware demonstration.',
      },
      {
        title: 'Science & Education Fair (Agri Robo)',
        year: '2025',
        result: 'Champion (1st)',
        organizer: 'Notre Dame College',
        detail: 'Awarded the ornate gold champion plaque for practical smart-agriculture robotics.',
      },
      {
        title: '4th Math & Science Fest — Project Display',
        year: '2025',
        result: '1st Place',
        organizer: 'Aryabhata Ganit Pathshala',
        detail: 'First place in live science project exhibition after runner-up finishes in 2023.',
      },
      {
        title: 'ROBOVERSE: Robotics Workshop & Robo-Ideathon 2026',
        year: '2026',
        result: 'Camp Associate',
        organizer: 'Aryabhata Ganit Pathshala, Rajbari',
        detail: 'Served as Camp Associate (Associate Member) supporting the execution of the Robotics Workshop & Robo-Ideathon on 25 March 2026.',
      },
      {
        title: 'Early Science Fair Projects',
        year: '2019–2023',
        result: '1st & 2nd Places',
        organizer: 'Rajbari Govt. High School & AGP',
        detail: '1st place in Class 6 (2019), followed by 2nd places in both school and regional fairs (2023).',
      },
    ],
    certIds: [
      'roboverse-camp-associate-2026',
      'agp-2025-project-display',
      'agp-2023-project',
      'rghs-2023-project',
    ],
    includeWrgCerts: true,
  },
  {
    id: 'programming',
    name: 'Programming & ICT',
    emoji: '💻',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'CodeCraft 2nd · ICT Champion',
    level: 88,
    summary:
      'Python & PyGame development (GUVI), Notre Dame ICT Olympiad Champion, Tech Nova Summit 1st, Robo Logic Expo 1st & CodeCraft Arena 2nd.',
    deepDescription:
      'Early self-directed software learning began during Class 7 with Python game development on GUVI and expanded into algorithmic competitions, ICT Olympiads, and hardware-software integration.',
    achievements: [
      {
        title: 'Tech Nova Summit',
        year: '2025',
        result: '1st Place',
        organizer: 'Divisional Tech Fest',
        detail: 'Top finish among regional student innovators presenting technology concepts.',
      },
      {
        title: 'CodeCraft Arena',
        year: '2025',
        result: '2nd Place',
        organizer: 'Divisional Tech Fest',
        detail: 'Runner-up finish in timed algorithmic coding and problem-solving rounds.',
      },
      {
        title: 'Notre Dame ICT Olympiad',
        year: '2025',
        result: 'Champion (1st)',
        organizer: 'Notre Dame College',
        detail: 'Champion standing across computing fundamentals, logic, and ICT reasoning.',
      },
      {
        title: 'Game Development using PyGame',
        year: '2020',
        result: 'Certified',
        organizer: 'GUVI',
        detail: 'Completed hands-on Python & PyGame course with verified credential ID 6ax5Z16L406Ah54b8k.',
      },
    ],
    certIds: ['guvi-pygame-2020', 'muktopaath-digital-security-2022'],
  },
  {
    id: 'olympiads',
    name: 'Physics & Math Olympiads',
    emoji: '🧮',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'Dual 1st Place (2025)',
    level: 93,
    summary:
      'Swept 1st place in both Physics Olympiad and Math Olympiad at the 4th Math & Science Fest 2025 alongside top SSC (GPA 5) & PSC (GPA 5.00) results.',
    deepDescription:
      'Analytical problem-solving backed by years of math club involvement, scholarship examinations, and top board exam performance from Class 3 through HSC.',
    achievements: [
      {
        title: 'Physics Olympiad — 4th Math & Science Fest',
        year: '2025',
        result: '1st Place',
        organizer: 'Aryabhata Ganit Pathshala',
        detail: 'First place in mechanics, optics, and quantitative reasoning problems.',
      },
      {
        title: 'Math Olympiad — 4th Math & Science Fest',
        year: '2025',
        result: '1st Place',
        organizer: 'Aryabhata Ganit Pathshala',
        detail: 'Swept top honors alongside Physics Olympiad on the very same fest day.',
      },
      {
        title: 'SSC Examination & Shikho/Prothom Alo Reception',
        year: '2024',
        result: 'GPA 5.00 (A+)',
        organizer: 'Dhaka Board · Shikho & Prothom Alo',
        detail: 'Perfect GPA 5 in SSC 2024, followed by Krito Shikkharthi 2025 merit recognition.',
      },
      {
        title: 'SEF Talentpool & PSC Scholarship Track',
        year: '2016–2018',
        result: '1st Place · GPA 5.00',
        organizer: 'Shaheen Education Family',
        detail: '1st in Class 3 Talentpool (2016), 1st in Class 4 (2017), and PSC GPA 5.00 (2018).',
      },
    ],
    certIds: [
      'agp-2025-physics-olympiad',
      'agp-2025-math-olympiad',
      'shikho-prothom-alo-gpa5-2024',
      'shikho-krito-shikkharthi-2025',
      'shaheen-2017-scholarship',
      'shaheen-2016-scholarship',
    ],
  },
  {
    id: 'cubing',
    name: "Rubik's Cube & Speedcubing",
    emoji: '🧊',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'Education Board Champion',
    level: 92,
    summary:
      'District & Mymensingh Education Board Champion (2025, Higher Secondary Group A) in speedcubing under high-pressure timed rounds.',
    deepDescription:
      'Speedcubing trains finger dexterity, spatial visualization, algorithm recall, and calm composure in elimination rounds. Winning the Education Board Champion crest is one of my proudest non-international honors.',
    achievements: [
      {
        title: "Rubik's Cube Competition (District Level)",
        year: '2025',
        result: 'Champion (1st)',
        organizer: 'Mymensingh Education Board',
        detail: 'Awarded the ornate wooden Champion crest in Group A (Higher Secondary), powered by District Administration, Mymensingh.',
      },
    ],
  },
  {
    id: 'chess',
    name: 'Chess & Strategic Thinking',
    emoji: '♟️',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'NDC Champion · Board 2nd',
    level: 86,
    summary:
      'Notre Dame College Father Badol Memorial Chess Tournament Champion and 1st Runner-Up (2nd) at Mymensingh Education Board.',
    deepDescription:
      'Long-horizon tactical planning, endgame calculation, and psychological patience honed through inter-college knockouts and district board championships.',
    achievements: [
      {
        title: 'Father Badol Memorial Chess Tournament',
        year: '2025',
        result: 'Champion (1st)',
        organizer: 'Notre Dame College',
        detail: 'Won twin champion trophies representing Intermediate 1st Year.',
      },
      {
        title: 'Education Board Chess Competition',
        year: '2025',
        result: '1st Runner-Up (2nd)',
        organizer: 'Mymensingh Education Board',
        detail: 'Secured 2nd place finish across the Higher Secondary division.',
      },
    ],
  },
  {
    id: 'quiz',
    name: 'Competitive Quiz & Reasoning',
    emoji: '🧠',
    category: 'tech',
    categoryLabel: 'Tech & Logic',
    focusLabel: 'Pi Day Quiz Winner 2026',
    level: 89,
    summary:
      'Winner in Byapon Pi Day Quiz 2026, Mind Master Quiz, Mind Marathon 2025 & 2026, and Daily Star | bKash Newspaper Olympiad Season 4.',
    deepDescription:
      'Rapid recall across mathematics, current affairs, science history, and Bangladeshi heritage — highlighted by the rare 4× Bangabandhu Grand Master sweep.',
    achievements: [
      {
        title: 'Byapon Pi Day Quiz Competition 2026',
        year: '2026',
        result: 'Winner',
        organizer: 'Byapon Youth Science Magazine',
        detail: 'National online Pi Day mathematical quiz winner.',
      },
      {
        title: 'Mind Marathon & Mind Master Quiz',
        year: '2025–2026',
        result: 'Medal & Certificate',
        organizer: 'NextGen Learners (NDC)',
        detail: 'Consistent recognition across Senior and College quiz categories.',
      },
      {
        title: 'Daily Star | bKash Newspaper Olympiad S4',
        year: '2025',
        result: 'Appreciation',
        organizer: 'The Daily Star | bKash',
        detail: 'Selected in the nationwide Season 4 Olympiad challenge.',
      },
      {
        title: 'Bangabandhu Grand Master Quiz (4 Tiers)',
        year: '2020–2021',
        result: 'Grand Master',
        organizer: 'IPDC Finance',
        detail: 'Completed Primary, Junior, Senior, and Grand Master honors sequentially.',
      },
    ],
    certIds: [
      'byapon-pi-day-quiz-2026',
      'mind-marathon-2025',
      'mind-master-quiz',
      'newspaper-olympiad-s4',
      'bangabandhu-grand-master',
      'bangabandhu-senior-master',
      'bangabandhu-junior-master',
      'bangabandhu-primary-master',
    ],
  },
  {
    id: 'debate',
    name: 'Parliamentary Debate & Oratory',
    emoji: '🎙️',
    category: 'communication',
    categoryLabel: 'Communication',
    focusLabel: 'Education Board Champion',
    level: 92,
    summary:
      'Champion in Debate under Mymensingh Education Board (2025, Higher Secondary Group A) and experienced public speaker across district events.',
    deepDescription:
      'Structured argumentation, sharp rebuttal, and confident stage presence built from school extempore speaking in 2020 all the way to winning the Education Board Debate Champion crest in 2025.',
    achievements: [
      {
        title: 'Debate Competition (District Level)',
        year: '2025',
        result: 'Champion (1st)',
        organizer: 'Mymensingh Education Board',
        detail: 'Awarded the ornate wooden Champion crest in Group A (Higher Secondary), powered by District Administration, Mymensingh.',
      },
      {
        title: 'Extempore Speech — Annual Cultural Fest',
        year: '2020',
        result: '2nd Place',
        organizer: 'Rajbari Government High School',
        detail: 'Early podium finish in spontaneous Bengali public speaking.',
      },
      {
        title: 'Srimad Bhagavad Gita Recitation',
        year: '2022–2023',
        result: '1st & 2nd Place',
        organizer: 'Rajbari Government High School',
        detail: 'Won 1st Place in Class 10 (2023) after 2nd Place in Class 9 (2022) at Saraswati Puja.',
      },
    ],
    certIds: ['rghs-2020-extempore', 'rghs-2023-gita', 'rghs-2022-gita'],
  },
  {
    id: 'writing',
    name: 'Essay & Creative Writing',
    emoji: '✍️',
    category: 'communication',
    categoryLabel: 'Communication',
    focusLabel: 'Byapon Winner 2026',
    level: 91,
    summary:
      'Winner in Byapon Biggan Lekha Protiyogita 2026, 1st in Fiction & Non-Fiction Writing (2025), and district essay awards since 2017.',
    deepDescription:
      'Translating complex scientific ideas and human stories into vivid Bengali prose. Nearly a decade of continuous writing awards spanning science journalism, sci-fi fiction, and reflective essays.',
    achievements: [
      {
        title: 'Biggan Lekha Protiyogita 2026',
        year: '2026',
        result: 'Winner',
        organizer: 'Byapon Youth Science Magazine',
        detail: 'Recognized nationally for clear, engaging science storytelling.',
      },
      {
        title: 'Fiction & Non-Fiction Writing (Dual Win)',
        year: '2025',
        result: '2× 1st Place',
        organizer: 'Aryabhata Ganit Pathshala (4th Fest)',
        detail: 'Won 1st place in both creative Fiction and analytical Non-Fiction writing categories.',
      },
      {
        title: 'Science Fiction Writing Competition',
        year: '2024',
        result: 'Winner',
        organizer: 'Science Writing Competition 2024',
        detail: 'Winner honor for imaginative science-driven fiction.',
      },
      {
        title: 'Saraswati Puja Essay Writing',
        year: '2023',
        result: '2nd Place',
        organizer: 'Rajbari Government High School',
        detail: 'Runner-up finish in Group A (Class 10) reflective essay competition.',
      },
      {
        title: 'National Mourning Day District Essay',
        year: '2017',
        result: '2nd Place (District)',
        organizer: 'Dept. of Public Libraries (Rajbari)',
        detail: 'Early district-wide recognition in Class 4 under Ministry of Cultural Affairs.',
      },
    ],
    certIds: [
      'byapon-biggan-lekha-2026',
      'agp-2025-fiction',
      'agp-2025-nonfiction',
      'rghs-2023-essay',
      'mourning-day-2017-essay',
    ],
  },
  {
    id: 'editorial',
    name: 'Editorial & Wall Magazine',
    emoji: '📰',
    category: 'communication',
    categoryLabel: 'Communication',
    focusLabel: '3× District Champion',
    level: 90,
    summary:
      '3× District Champion, 2× 1st Runner-Up, and 2× 2nd Runner-Up in Wall Magazine (দেয়াল পত্রিকা) curation, visual layout, and science journalism.',
    deepDescription:
      'Leading content editing, visual typography, illustration direction, and scientific curation across hand-crafted wall magazines (দেয়াল পত্রিকা) — earning 7 district-level podium finishes across consecutive competitions.',
    achievements: [
      {
        title: 'Wall Magazine — District Champion (3×)',
        year: '2024–2025',
        result: 'Champion (3×)',
        organizer: 'District Science & Career Fests',
        detail:
          '3× District Champion titles including 4th Math & Science Fest (2025), 3rd Math & Science Fest (2024), and 3rd Career Fest (2024).',
      },
      {
        title: 'Wall Magazine — 1st Runner-Up (2×)',
        year: 'District Level',
        result: '2nd Place (2×)',
        organizer: 'District & Regional Fests',
        detail:
          'Twice awarded 1st Runner-Up (2nd Place) including RGHS 7th Math & Science Fest (2023) and district wall magazine editions.',
      },
      {
        title: 'Wall Magazine — 2nd Runner-Up (2×)',
        year: 'District Level',
        result: '3rd Place (2×)',
        organizer: 'District & Regional Fests',
        detail:
          'Twice earned 2nd Runner-Up (3rd Place) including Aryabhata Ganit Pathshala 2nd Math & Science Fest (2023) and district wall magazine competitions.',
      },
      {
        title: 'School Wall Magazine Foundations',
        year: '2019–2025',
        result: '7× District Podiums',
        organizer: 'RGHS, AGP & Career Club of Rajbari',
        detail:
          'Consistent leadership in hand-crafted science editorial design, illustration layout, and storytelling since Class 6 (2019).',
      },
    ],
    certIds: [
      'agp-2025-wall-magazine',
      'agp-2024-wall-magazine',
      'career-club-2024-wall',
      'rghs-2023-wall-magazine',
      'agp-2023-wall-magazine',
    ],
  },
  {
    id: 'vocal',
    name: 'Vocal Music (Rabindra, Modern & Folk)',
    emoji: '🎤',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'Divisional 1st Place',
    level: 93,
    summary:
      '1st in Rabindra Sangeet and Modern Song, 2nd in Folk Song at Divisional Cultural Fest, plus multiple district Mother Language Day honors.',
    deepDescription:
      'Music was my very first award stage — starting in Nursery (2013) at Wisdom Valley and maturing into divisional championships across Rabindra Sangeet, modern Bengali song, folk (Palligeeti), patriotic, and devotional music.',
    achievements: [
      {
        title: 'Divisional Cultural Fest — Rabindra Sangeet',
        year: '2025–2026',
        result: '1st Place',
        organizer: 'Divisional Cultural Fest',
        detail: 'Secured top place performing classical Rabindra Sangeet.',
      },
      {
        title: 'Divisional Cultural Fest — Modern & Folk Song',
        year: '2025–2026',
        result: '1st & 2nd Place',
        organizer: 'Divisional Cultural Fest',
        detail: 'Won 1st Place in Modern Song and 2nd Place in Folk Song.',
      },
      {
        title: 'International Mother Language Day — Patriotic Song',
        year: '2021',
        result: '1st Place',
        organizer: 'Amar Ekushey District Event',
        detail: 'Awarded 1st place in দেশাত্মবোধক সংগীত.',
      },
      {
        title: 'School Vocal Competitions (2013–2022)',
        year: '2013–2022',
        result: 'Multiple Podiums',
        organizer: 'Wisdom Valley & RGHS',
        detail: '1st in Devotional Song (2020), 2nd in Rabindra & Palligeeti (2019), and first-ever prize in 2013.',
      },
    ],
    certIds: [
      'rghs-2020-devotional-song',
      'rghs-2020-palligeeti',
      'rghs-2019-rabindra',
      'rghs-2019-palligeeti',
      'rghs-2019-patriotic',
      'rghs-2022-devotional-song',
      'wisdom-valley-2013-song',
    ],
  },
  {
    id: 'harmonium',
    name: 'Harmonium & Live Accompaniment',
    emoji: '🎹',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'Childhood Classical Training',
    level: 85,
    summary:
      'Trained on harmonium and tabla since childhood, supporting daily vocal riyaz, Rabindra Sangeet rehearsals, and live stage performances.',
    deepDescription:
      'Consistent classical instrument practice since early childhood anchors my ear for pitch (sur), rhythm (taal), and melody across live Bengali vocal performances and cultural programs.',
    achievements: [
      {
        title: 'Classical Riyaz & Self-Accompaniment',
        year: '2013–2026',
        result: '13+ Years Practice',
        organizer: 'Personal Musical Foundation',
        detail: 'Accompanies Rabindra Sangeet, devotional songs, patriotic pieces, and folk repertoire alongside tabla rhythm sense.',
      },
      {
        title: 'Divisional Cultural Fest Vocal Foundation',
        year: '2025–2026',
        result: 'Dual 1st Place Backing',
        organizer: 'Divisional Cultural Fest',
        detail: 'Ear-training and scale mastery powering 1st place wins in Rabindra Sangeet and Modern Song.',
      },
    ],
  },
  {
    id: 'art',
    name: 'Drawing & Fine Art',
    emoji: '🎨',
    category: 'music',
    categoryLabel: 'Music & Arts',
    focusLabel: 'District 1st Place',
    level: 82,
    summary:
      'Won 1st place in Drawing & Art at International Mother Language Day celebrations and designed visual elements for award-winning wall magazines.',
    deepDescription:
      'Visual expression connects directly with both my cultural awards and technical prototyping — from hand-drawn posters and editorial layouts to schematic sketching for robotics projects.',
    achievements: [
      {
        title: 'International Mother Language Day — Drawing',
        year: '2021–2024',
        result: '1st Place Awards',
        organizer: 'District Admin & Shilpakala Academy',
        detail: 'Multiple shields honoring expressive illustration and thematic artwork.',
      },
      {
        title: 'Visual Layout for Wall Magazines',
        year: '2019–2025',
        result: '4× Regional Podiums',
        organizer: 'RGHS, Career Club & AGP',
        detail: 'Directed layout aesthetics and hand-illustrated covers on champion-winning editions.',
      },
    ],
  },
  {
    id: 'safety',
    name: 'Digital Safety, Health & Leadership',
    emoji: '🛡️',
    category: 'safety',
    categoryLabel: 'Safety & Civic',
    focusLabel: 'UNICEF · DSA · BRAC',
    level: 88,
    summary:
      'Certified in Digital Security Essentials (Muktopaath), Online Child Safety (UNICEF), Safe Hygiene (BRAC/Jeeon), and COVID-19 & Diabetes (DGHS/JICA).',
    deepDescription:
      'Well-rounded civic awareness combining cybersecurity fundamentals, youth digital safety, and public health literacy verified by national and international institutions.',
    achievements: [
      {
        title: 'Digital Security Essentials',
        year: '2022',
        result: 'Certified',
        organizer: 'Digital Security Agency & a2i',
        detail: 'Cybersecurity hygiene and responsible digital citizenship credential.',
      },
      {
        title: 'Safer Internet for Children',
        year: '2020',
        result: 'Certified',
        organizer: 'ICT Division & UNICEF Bangladesh',
        detail: 'Online safety endorsement for youth internet protection.',
      },
      {
        title: 'Safe Hygiene Behaviour Quiz',
        year: '2022',
        result: 'Completed',
        organizer: 'BRAC & Jeeon Bangladesh',
        detail: 'Completed public health and safe hygiene awareness assessment.',
      },
      {
        title: 'COVID-19 and Diabetes Awareness',
        year: '2020',
        result: 'Completed',
        organizer: 'DAB, NCDC, DGHS, JICA & Muktopaath',
        detail: 'Community health short course jointly endorsed by health authorities.',
      },
    ],
    certIds: [
      'muktopaath-digital-security-2022',
      'unicef-safer-internet-2020',
      'brac-jeeon-hygiene',
      'muktopaath-covid-diabetes-2020',
    ],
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

export interface BoardCrestDetail {
  number: string;
  title: string;
  badge: string;
  groupLabel: string;
  organizer: string;
  dateLabel: string;
  shortNote: string;
}

export const BOARD_CHAMPIONS_DUAL_ITEM: LightboxItem = {
  id: 'edu-board-champions-dual-2025',
  src: eduBoardChampionsDualImg,
  alt: "Mymensingh Education Board 2025 Champion dual wooden crests for Rubik's Cube and Debate won by Parthib Biswas",
  title: 'Education Board Champion Crests — 2025',
  subtitle: "Rubik's Cube Champion & Debate Champion · District Level (Group A, Higher Secondary)",
  meta: 'Highest National Honors after WRG 2026',
};

export const BOARD_CREST_DETAILS: BoardCrestDetail[] = [
  {
    number: '01',
    title: "Rubik's Cube Competition — Champion",
    badge: 'Champion (1st Place)',
    groupLabel: 'Group A · Higher Secondary',
    organizer: 'Mymensingh Education Board',
    dateLabel: '2025',
    shortNote:
      "Awarded Champion crest in Rubik's Cube Competition 2025 (District Level), organized by Secondary & Higher Secondary Education Board, Mymensingh and powered by District Administration, Mymensingh.",
  },
  {
    number: '02',
    title: 'Debate Competition — Champion',
    badge: 'Champion (1st Place)',
    groupLabel: 'Group A · Higher Secondary',
    organizer: 'Mymensingh Education Board',
    dateLabel: '2025',
    shortNote:
      'Awarded Champion crest in Debate Competition 2025 (District Level), organized by Secondary & Higher Secondary Education Board, Mymensingh and powered by District Administration, Mymensingh.',
  },
];

export interface MedalBreakdownGroup {
  category: string;
  count: string;
  highlights: string[];
  description: string;
}

export const MEDAL_BREAKDOWN: MedalBreakdownGroup[] = [
  {
    category: 'Robotics & Technology',
    count: '5+ Medals',
    highlights: [
      'World Robot Games 2026 Bronze — Chiba, Japan (Innovation Senior)',
      'Tech Nova Summit — 1st Place (Divisional Tech Fest 2025)',
      'Robo Logic Expo — 1st Place (Divisional Tech Fest 2025)',
      'CodeCraft Arena — 2nd Place (Divisional Tech Fest 2025)',
      'Notre Dame ICT Olympiad 2025 — Champion',
    ],
    description:
      'Earned for autonomous prototypes, robotics engineering, algorithmic problem-solving, and computer science excellence.',
  },
  {
    category: 'Science & Math Olympiads',
    count: '6+ Medals',
    highlights: [
      'Physics Olympiad — 1st Place (4th Math & Science Fest 2025)',
      'Math Olympiad — 1st Place (4th Math & Science Fest 2025)',
      'Project Display — 1st Place (4th Math & Science Fest 2025)',
      'Wall Magazine — Champion / 1st Place (2025)',
      'School & Regional Science Fairs (2019–2023)',
    ],
    description:
      'Consistent top-tier recognition across physics, mathematics, applied science experiments, and editorial design.',
  },
  {
    category: 'Quiz, Logic & Strategy',
    count: '5+ Medals',
    highlights: [
      'Byapon Pi Day Quiz Competition 2026 — Winner',
      'Mind Marathon 2025 & 2026 (NextGen Learners)',
      'Mind Master Quiz Competition — College Category',
      'Notre Dame College Chess Tournament — Champion',
      'Mymensingh Education Board Chess — 1st Runner-Up (2nd)',
    ],
    description:
      'Demonstrates fast analytical reasoning, endurance quizzing, strategic foresight, and composure under pressure.',
  },
  {
    category: 'Music, Writing & Culture',
    count: '8+ Medals',
    highlights: [
      'Rabindra Sangeet — 1st Place (Divisional Cultural Fest)',
      'Modern Song — 1st Place (Divisional Cultural Fest)',
      'Folk Song — 2nd Place (Divisional Cultural Fest)',
      'Fiction & Non-Fiction Writing — Dual 1st Place (2025)',
      'Intl. Mother Language Day — Art, Recitation & Music Awards',
    ],
    description:
      'A rich creative foundation spanning classical & modern vocal music, science journalism, poetry, and visual arts.',
  },
];

export interface NotableMedalStory {
  id: string;
  medalTitle: string;
  award: string;
  year: string;
  event: string;
  story: string;
  emoji: string;
}

export const NOTABLE_MEDALS_EXPLAINED: NotableMedalStory[] = [
  {
    id: 'medal-wrg-bronze',
    medalTitle: 'World Robot Games 2026 — Bronze Medal',
    award: 'Bronze (2nd Runner-Up)',
    year: '2026',
    event: 'Chibagin Arena, Chiba, Japan',
    story:
      'The centerpiece of the collection — earned with Team CARE representing Bangladesh and Notre Dame College in the Innovation Senior division against global teams.',
    emoji: '🥉',
  },
  {
    id: 'medal-tech-nova',
    medalTitle: 'Tech Nova Summit Medal',
    award: '1st Place (Gold)',
    year: '2025',
    event: 'Divisional Tech Fest',
    story:
      'Awarded for standing first among regional student technologists by presenting an innovative, practically viable tech solution.',
    emoji: '🥇',
  },
  {
    id: 'medal-robo-logic',
    medalTitle: 'Robo Logic Expo Medal',
    award: '1st Place (Gold)',
    year: '2025',
    event: 'Divisional Tech Fest',
    story:
      'Recognizes excellence in robotic control logic, sensor decision-making, and live technical demonstration under judge questioning.',
    emoji: '🤖',
  },
  {
    id: 'medal-codecraft',
    medalTitle: 'CodeCraft Arena Medal',
    award: '2nd Place (Silver)',
    year: '2025',
    event: 'Divisional Tech Fest',
    story:
      'Secured runner-up honors in a high-speed competitive coding showdown requiring sharp algorithmic optimization.',
    emoji: '💻',
  },
  {
    id: 'medal-ndc-ict',
    medalTitle: 'Notre Dame ICT Olympiad Medal',
    award: 'Champion (1st)',
    year: '2025',
    event: 'Notre Dame College',
    story:
      'Earned top standing in computer science fundamentals, logical circuits, and analytical ICT problem solving on campus.',
    emoji: '🏆',
  },
  {
    id: 'medal-physics-math',
    medalTitle: 'Physics & Math Olympiad Dual Medals',
    award: 'Dual 1st Place',
    year: '2025',
    event: '4th Math & Science Fest (AGP)',
    story:
      'A landmark single-day sweep winning first place in both Physics Olympiad and Math Olympiad alongside Project Display & Wall Magazine.',
    emoji: '🧮',
  },
  {
    id: 'medal-mind-quiz',
    medalTitle: 'Mind Marathon & Mind Master Medals',
    award: 'Winner / Honoree',
    year: '2025–2026',
    event: 'NextGen Learners (NDC)',
    story:
      'Awarded for endurance quizzing, rapid critical recall, and sharp general knowledge in Senior and College divisions.',
    emoji: '🧠',
  },
  {
    id: 'medal-cultural-songs',
    medalTitle: 'Rabindra Sangeet & Modern Song Medals',
    award: 'Dual 1st Place',
    year: '2025–2026',
    event: 'Divisional Cultural Fest',
    story:
      'Honors years of vocal discipline and harmonium practice — accompanied by a 2nd place medal in Bengali Folk Song.',
    emoji: '🎤',
  },
  {
    id: 'medal-writing',
    medalTitle: 'Fiction & Non-Fiction Writing Medals',
    award: 'Dual 1st Place',
    year: '2025',
    event: '4th Math & Science Fest (AGP)',
    story:
      'Celebrates versatility in both imaginative scientific storytelling and structured analytical essays.',
    emoji: '✍️',
  },
];

export interface TravelStory {
  id: string;
  country: string;
  city: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
}

export const TRAVEL_STORIES: TravelStory[] = [
  {
    id: 'story-japan-2026',
    country: 'Japan',
    city: 'Chiba · Tokyo · Tokyo Disneyland · Tokyo DisneySea · Mount Fuji',
    year: '2026',
    role: 'International Competitor · Team CARE',
    summary:
      'Represented Bangladesh and Notre Dame College at the World Robot Games Japan 2026 (16–19 November 2026) at Chibagin Arena, Chiba — earning the Bronze Medal (Second Runner-Up) in Innovation Senior — while exploring Tokyo, Tokyo Disneyland, Tokyo DisneySea, and Mount Fuji.',
    highlights: [
      'Competed against international robotics teams inside Chibagin Arena, Chiba and earned the Bronze Medal.',
      'Explored Tokyo, Tokyo Disneyland, Tokyo DisneySea, and the iconic views of Mount Fuji across Japan.',
      'Awarded official WRG 2026 Certificate of Achievement & Participation.',
    ],
  },
  {
    id: 'story-india-2018',
    country: 'India',
    city: 'Kolkata · Mayapur · Ranaghat · Kalyani',
    year: '2018',
    role: 'Early Explorer',
    summary:
      'First international trip outside Bangladesh in 2018 — traveling across Kolkata, Mayapur, Ranaghat, and Kalyani, sparking lifelong curiosity about new places, cultures, architecture, and perspectives.',
    highlights: [
      'Visited Kolkata, Mayapur, Ranaghat, and Kalyani during a memorable family and cultural journey.',
      'Experienced cross-border travel and cultural heritage at a young age.',
      'Marked the start of a growing dream to explore the world through science and learning.',
    ],
  },
  {
    id: 'story-bangladesh-home',
    country: 'Bangladesh',
    city: 'Rajbari · Ghatail · Mymensingh · Dhaka',
    year: 'Home',
    role: 'Roots & Academic Base',
    summary:
      'Raised in Rajbari with formative school years across Ghatail (Tangail), Rajbari Govt. High School, and Notre Dame College — building a multi-disciplinary journey from 2013 to 2026.',
    highlights: [
      '5 educational milestones from Wisdom Valley (Nursery) to Notre Dame College (HSC 2026).',
      '48 verified certificates, dual Education Board Champion crests & regional honors.',
    ],
  },
];

export interface CrestArchiveHighlight {
  title: string;
  year: string;
  result: string;
  issuer: string;
  note: string;
}

export const MAJOR_CREST_HIGHLIGHTS: CrestArchiveHighlight[] = [
  {
    title: "Rubik's Cube Competition",
    year: '2025',
    result: 'Champion (1st)',
    issuer: 'Mymensingh Education Board',
    note: "District level Group A (Higher Secondary) champion wooden crest.",
  },
  {
    title: 'Debate Competition',
    year: '2025',
    result: 'Champion (1st)',
    issuer: 'Mymensingh Education Board',
    note: 'District level Group A (Higher Secondary) champion wooden crest.',
  },
  {
    title: 'Science & Education Fair (Agri Robo)',
    year: '2025',
    result: 'Champion (1st)',
    issuer: 'Notre Dame College',
    note: 'Gold-ornate champion plaque for innovative Agri Robo science project.',
  },
  {
    title: 'Education Board Chess Competition',
    year: '2025',
    result: '1st Runner-Up (2nd)',
    issuer: 'Mymensingh Education Board',
    note: 'District level Group A (Higher Secondary) 1st Runner-Up chess honor.',
  },
  {
    title: 'Bangabandhu Grand Master (4× Master)',
    year: '2020–21',
    result: 'Grand Master',
    issuer: 'District Administration, Rajbari',
    note: 'Rare sweep earning Primary, Junior, Senior & Grand Master crests.',
  },
  {
    title: 'International Mother Language Day',
    year: '2023–25',
    result: '1st Place Awards',
    issuer: 'District Admin & Shilpakala Academy',
    note: 'Multiple shields for Drawing, Essay, Recitation & Music.',
  },
  {
    title: 'Byapon Science & Pi Day Contests',
    year: '2026',
    result: 'Winner',
    issuer: 'Byapon Youth Science Magazine',
    note: 'Dedicated winner plaques for Biggan Lekha & Pi Day Quiz 2026.',
  },
  {
    title: 'Mind Marathon & Shikho Merit',
    year: '2025–26',
    result: 'Merit & Finisher',
    issuer: 'NextGen Learners · Shikho',
    note: 'Glass & wood plaques honoring sustained academic excellence.',
  },
];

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
        organization: 'Byapon Youth Science Magazine',
        entries: [
          { event: 'Biggan Lekha Protiyogita 2026', result: 'Winner', category: 'academic' },
          { event: 'Pi Day Quiz Competition 2026', result: 'Winner', category: 'academic' },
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
        organization: 'SSC Examination · Shikho, Prothom Alo & Udvash',
        entries: [
          { event: 'Secondary School Certificate (SSC 2024)', result: 'GPA 5 (A+)', category: 'academic' },
          { event: 'Shikho & Prothom Alo · GPA-5 Krito Songbordhona', result: 'Honoree', category: 'academic' },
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
        organization: 'Digital Security Agency & a2i (Muktopaath)',
        entries: [
          { event: 'Digital Security Essentials', result: 'Certified', category: 'tech' },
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
      {
        organization: 'IPDC Finance · Bangabandhu Grand Master',
        entries: [
          { event: 'Grand, Senior, Junior & Primary Master Titles', result: '4× Master', category: 'academic' },
        ],
      },
    ],
  },
  {
    year: '2020',
    groups: [
      {
        organization: 'GUVI & UNICEF / ICT Division',
        entries: [
          { event: 'Game Development using PyGame (GUVI)', result: 'Certified', category: 'tech' },
          { event: 'Safer Internet for Children (ICT Division & UNICEF)', result: 'Certified', category: 'tech' },
        ],
      },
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

// Certificate Corner (all unique non-WRG physical & online certificates — WRG 2026 certs live under the WRG medal above)
export type CertificateCategory =
  | 'all'
  | 'science'
  | 'olympiad'
  | 'cultural'
  | 'online'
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
  fit?: 'cover' | 'contain';
}

export const CERTIFICATE_CATEGORIES: { id: CertificateCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'science', label: 'Science & Tech' },
  { id: 'olympiad', label: 'Olympiads & Quiz' },
  { id: 'cultural', label: 'Cultural & Writing' },
  { id: 'online', label: 'Online & Courses' },
  { id: 'early', label: 'Scholarships & Early' },
];

export const CERTIFICATE_NICKNAME_NOTE =
  '“Bipro” is my nickname and is not my official name. It appears on a few handwritten certificates—not online or official records—so please don’t be confused; all documents belong to Parthib Biswas.';

export const CERTIFICATES: CertificateItem[] = [
  // 2026
  {
    id: 'roboverse-camp-associate-2026',
    src: roboverseCampAssociate2026Img,
    alt: 'Credential of Recognition for ROBOVERSE Robotics Workshop and Robo-Ideathon 2026 awarded to Parthib Biswas as Camp Associate by Aryabhata Ganit Pathshala, Rajbari',
    title: 'ROBOVERSE: Robotics Workshop & Robo-Ideathon 2026',
    subtitle: 'Camp Associate · Associate Member, Aryabhata Ganit Pathshala, Rajbari',
    meta: 'Science & Tech · 25 Mar 2026',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: 'Camp Associate',
    organizer: 'Aryabhata Ganit Pathshala, Rajbari',
    dateLabel: '25 Mar 2026',
    year: '2026',
    orientation: 'portrait',
    fit: 'contain',
    shortNote:
      'Awarded a Credential of Recognition for playing a vital role as Camp Associate in executing ROBOVERSE: Robotics Workshop & Robo-Ideathon 2026.',
  },
  {
    id: 'byapon-biggan-lekha-2026',
    src: byaponBigganLekha2026Img,
    alt: 'Winner recognition letter for Byapon Biggan Lekha Protiyogita 2026 by Byapon Youth Science Magazine',
    title: 'Biggan Lekha Protiyogita 2026',
    subtitle: 'Science Writing Competition · Byapon Youth Science Magazine',
    meta: 'Science & Tech · 2026',
    category: 'science',
    categoryLabel: 'Science & Tech',
    result: 'Winner',
    organizer: 'Byapon Youth Science Magazine',
    dateLabel: '2026',
    year: '2026',
    orientation: 'portrait',
    fit: 'contain',
    shortNote: 'Recognized as a winner in the nationwide science writing contest hosted by Byapon.',
  },
  {
    id: 'byapon-pi-day-quiz-2026',
    src: byaponPiDayQuiz2026Img,
    alt: 'Winner recognition letter for Byapon Pi Day Quiz Competition 2026 by Byapon Youth Science Magazine',
    title: 'Pi Day Quiz Competition 2026',
    subtitle: 'Pi Day Special Quiz · Byapon Youth Science Magazine',
    meta: 'Olympiads & Quiz · 2026',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Winner',
    organizer: 'Byapon Youth Science Magazine',
    dateLabel: '2026',
    year: '2026',
    orientation: 'portrait',
    fit: 'contain',
    shortNote: 'Honored as a winner in the 2026 Pi Day quiz organized by Byapon Youth Science Magazine.',
  },
  // 2025
  {
    id: 'shikho-krito-shikkharthi-2025',
    src: shikhoKrito2025Img,
    alt: 'Shikho Krito Shikkharthi 2025 merit appreciation letter for annual exam excellence',
    title: 'Krito Shikkharthi 2025',
    subtitle: 'Annual Exam Excellence Recognition · Shikho',
    meta: 'Scholarships & Early · 2025',
    category: 'early',
    categoryLabel: 'Scholarships & Early',
    result: 'Merit Award',
    organizer: 'Shikho',
    dateLabel: '2025',
    year: '2025',
    orientation: 'portrait',
    fit: 'contain',
    shortNote: 'Awarded for outstanding achievement in the 2025 annual examinations, signed by Shikho Founder & Director of Academics.',
  },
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
    id: 'shikho-prothom-alo-gpa5-2024',
    src: '/assets/aistudio/8_1049829c.png',
    alt: 'Letter of Congratulations from Shikho and Prothom Alo for obtaining GPA-5 in SSC Examination 2024',
    title: 'SSC 2024 GPA-5 Reception',
    subtitle: 'Krito Songbordhona · Shikho & Prothom Alo (assoc. Concord)',
    meta: 'Recognition · SSC 2024',
    category: 'early',
    categoryLabel: 'Scholarships & Early',
    result: 'GPA 5 (A+)',
    organizer: 'Shikho & Prothom Alo',
    dateLabel: '2024',
    year: '2024',
    shortNote: 'Official Letter of Congratulations celebrating GPA-5 in SSC 2024.',
    fit: 'contain',
  },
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
    id: 'muktopaath-digital-security-2022',
    src: '/assets/aistudio/1_539195de.png',
    alt: 'Digital Security Essentials online course certificate by Digital Security Agency, a2i, and Muktopaath',
    title: 'Digital Security Essentials',
    subtitle: 'Digital Security Agency & a2i · ICT Division · ID: MC-W2998773G3289016Q106J',
    meta: 'Online Course · 31 Mar 2022',
    category: 'online',
    categoryLabel: 'Online & Courses',
    result: 'Completed',
    organizer: 'DSA & a2i (Muktopaath)',
    dateLabel: '31 Mar 2022',
    year: '2022',
    shortNote: 'Verified online course on cybersecurity and digital safety fundamentals.',
    fit: 'contain',
  },
  {
    id: 'brac-jeeon-hygiene',
    src: '/assets/aistudio/7_b54f723c.png',
    alt: 'Certificate of Completion for Safe Hygiene Behaviour quiz by BRAC and Jeeon Bangladesh Limited',
    title: 'Safe Hygiene Behaviour',
    subtitle: 'Developed by Jeeon Bangladesh Limited · Sponsored by BRAC',
    meta: 'Online Quiz · Verified',
    category: 'online',
    categoryLabel: 'Online & Courses',
    result: 'Completed',
    organizer: 'BRAC & Jeeon',
    dateLabel: 'Online',
    year: '2022',
    shortNote: 'Certificate of Completion for the BRAC-sponsored Safe Hygiene quiz.',
    fit: 'contain',
  },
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

  // 2020–2021 Online & National Quizzes
  {
    id: 'bangabandhu-grand-master',
    src: '/assets/aistudio/6_1ba43621.png',
    alt: 'Bangabandhu Grand Master certificate awarded to Parthib Biswas by IPDC Finance',
    title: 'Bangabandhu Grand Master',
    subtitle: 'Grand Master Title (গ্র্যান্ড মাস্টার) · IPDC Finance',
    meta: 'National Quiz · 2020–2021',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Grand Master',
    organizer: 'IPDC Finance',
    dateLabel: '2020–2021',
    year: '2021',
    shortNote: 'Highest Grand Master honor in the national Bangabandhu quiz challenge.',
    fit: 'contain',
  },
  {
    id: 'bangabandhu-senior-master',
    src: '/assets/aistudio/5_3d694e3e.png',
    alt: 'Bangabandhu Senior Master certificate awarded to Parthib Biswas by IPDC Finance',
    title: 'Bangabandhu Senior Master',
    subtitle: 'Senior Master Title (সিনিয়র মাস্টার) · IPDC Finance',
    meta: 'National Quiz · 2020–2021',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Senior Master',
    organizer: 'IPDC Finance',
    dateLabel: '2020–2021',
    year: '2021',
    shortNote: 'Senior Master tier achievement in Bangabandhu Grand Master quiz.',
    fit: 'contain',
  },
  {
    id: 'bangabandhu-junior-master',
    src: '/assets/aistudio/4_9ba4ae8c.png',
    alt: 'Bangabandhu Junior Master certificate awarded to Parthib Biswas by IPDC Finance',
    title: 'Bangabandhu Junior Master',
    subtitle: 'Junior Master Title (জুনিয়র মাস্টার) · IPDC Finance',
    meta: 'National Quiz · 2020–2021',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Junior Master',
    organizer: 'IPDC Finance',
    dateLabel: '2020–2021',
    year: '2021',
    shortNote: 'Junior Master tier achievement in Bangabandhu Grand Master quiz.',
    fit: 'contain',
  },
  {
    id: 'bangabandhu-primary-master',
    src: '/assets/aistudio/3_b292fb79.png',
    alt: 'Bangabandhu Primary Master certificate awarded to Parthib Biswas by IPDC Finance',
    title: 'Bangabandhu Primary Master',
    subtitle: 'Primary Master Title (প্রাথমিক মাস্টার) · IPDC Finance',
    meta: 'National Quiz · 2020–2021',
    category: 'olympiad',
    categoryLabel: 'Olympiads & Quiz',
    result: 'Primary Master',
    organizer: 'IPDC Finance',
    dateLabel: '2020–2021',
    year: '2021',
    shortNote: 'Primary Master tier achievement in Bangabandhu Grand Master quiz.',
    fit: 'contain',
  },

  // 2020
  {
    id: 'guvi-pygame-2020',
    src: '/assets/aistudio/10_28e622f5.JPG',
    alt: 'GUVI Certificate of Achievement for Game Development using PyGame awarded to Parthib Biswas',
    title: 'Game Development using PyGame',
    subtitle: 'GUVI · Verified ID: 6ax5Z16L406Ah54b8k',
    meta: 'Online Course · 20 Dec 2020',
    category: 'online',
    categoryLabel: 'Online & Courses',
    result: 'Certified',
    organizer: 'GUVI',
    dateLabel: '20 Dec 2020',
    year: '2020',
    shortNote: 'Completed Python game development course with verified GUVI credential.',
    fit: 'contain',
  },
  {
    id: 'unicef-safer-internet-2020',
    src: '/assets/aistudio/2_a2adfeed.png',
    alt: 'Certificate of Achievement for Safer Internet for Children by ICT Division and UNICEF Bangladesh',
    title: 'Safer Internet for Children',
    subtitle: 'ICT Division & UNICEF Bangladesh',
    meta: 'Online Course · 19 Dec 2020',
    category: 'online',
    categoryLabel: 'Online & Courses',
    result: 'Certified',
    organizer: 'ICT Division & UNICEF',
    dateLabel: '19 Dec 2020',
    year: '2020',
    shortNote: 'Online safety achievement jointly endorsed by ICT Division & UNICEF.',
    fit: 'contain',
  },
  {
    id: 'muktopaath-covid-diabetes-2020',
    src: '/assets/aistudio/9_8d5ac55d.JPG',
    alt: 'Certificate of Participation for COVID-19 and Diabetes online short course by DGHS, Novo Nordisk, JICA, and Muktopaath',
    title: 'COVID-19 and Diabetes',
    subtitle: 'DAB, NCDC, DGHS, Novo Nordisk, JICA & Muktopaath',
    meta: 'Online Course · 9 Nov 2020',
    category: 'online',
    categoryLabel: 'Online & Courses',
    result: 'Completed',
    organizer: 'DGHS, JICA & Muktopaath',
    dateLabel: '9 Nov 2020',
    year: '2020',
    shortNote: 'Public health awareness course completed on Muktopaath platform.',
    fit: 'contain',
  },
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
    city: 'Kolkata, Mayapur, Ranaghat & Kalyani',
    yearLabel: '2018',
    role: 'visited',
    coordinates: [88.36, 22.57],
    summary:
      'Visited Kolkata, Mayapur, Ranaghat, and Kalyani in 2018 — an unforgettable first international journey.',
  },
  {
    id: 'japan-2026',
    country: 'Japan',
    city: 'Chiba, Tokyo, Tokyo Disneyland, Tokyo DisneySea & Mount Fuji',
    yearLabel: '2026',
    role: 'visited',
    coordinates: [140.12, 35.6],
    summary:
      'Won the Bronze Medal in Innovation Senior at World Robot Games Japan 2026 in Chiba, and explored Tokyo, Tokyo Disneyland, Tokyo DisneySea, and Mount Fuji.',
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
    aspect: 'landscape',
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
    aspect: 'landscape',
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
    name: 'LinkedIn',
    handle: 'Parthib Biswas',
    href: 'https://www.linkedin.com/in/parthib-biswas-b12733452?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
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
