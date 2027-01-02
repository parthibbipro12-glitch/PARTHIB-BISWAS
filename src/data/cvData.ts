import passportImg from '../assets/images/cv-passport.jpg';

/**
 * Strictly CV-only details that are intentionally kept off the main landing page.
 * All shared facts (achievements, medals, crests, skills, certificates, travel,
 * education institutions, contact, and social links) are imported dynamically
 * from src/data/portfolioData.ts so any update there automatically reflects in the CV.
 */
export const CV_META = {
  fullName: 'Parthib Biswas',
  eyebrow: 'Curriculum Vitae',
  tagline: ['Student Innovator', 'Robotics', 'Vocal Music', 'Writing', 'Debate'],
  location: 'Rajbari, Bangladesh',
  phoneDisplay: '+880 1870-432778',
  websiteUrl: 'https://parthib-biswas.onrender.com',
  websiteDisplay: 'parthib-biswas.onrender.com',
  passportPhoto: passportImg,
  passportAlt: 'Passport-size portrait of Parthib Biswas',
  featuredBannerLabel: 'Bronze Medalist',
  featuredBannerTitle: 'World Robot Games Japan 2026',
  featuredBannerDetail: 'Innovation Senior · Team CARE · Chibagin Arena, Chiba',
  profileSummary:
    'Multidisciplinary student innovator, vocalist, writer, and debater from Rajbari, Bangladesh. Represented Bangladesh and Notre Dame College on the international stage at World Robot Games Japan 2026, earning the Bronze Medal (Second Runner-Up) in Innovation Senior with Team CARE. Combines hands-on robotics and Olympiad problem-solving with campus cultural leadership across science, literature, debate, and classical music.',
} as const;

export interface CvEducationOverride {
  matchDegreeIncludes: string;
  yearDisplay?: string;
  gpa?: string;
  extraNote?: string;
}

export const CV_EDUCATION_OVERRIDES: CvEducationOverride[] = [
  {
    matchDegreeIncludes: 'HSC',
    yearDisplay: '2024 – 2026',
    gpa: 'GPA 4.50 / 5.00',
    extraNote:
      'Served as General Secretary of Notre Dame Cultural Club and worked with Notre Dame Science Club.',
  },
  {
    matchDegreeIncludes: 'SSC',
    yearDisplay: '2024',
    gpa: 'GPA 5.00 / 5.00 (A+)',
    extraNote: 'Honored at Shikho & Prothom Alo GPA-5 Reception (Krito Songbordhona).',
  },
  {
    matchDegreeIncludes: 'PSC',
    yearDisplay: '2018',
    gpa: 'GPA 5.00 / 5.00',
    extraNote:
      '1st Place in SEF Foundation Scholarship (2017) & Talentpool Grade 1st Place (Class 3, 2016).',
  },
];

export interface CvLeadershipRole {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export const CV_LEADERSHIP_ROLES: CvLeadershipRole[] = [
  {
    period: 'College Life',
    role: 'General Secretary',
    organization: 'Notre Dame Cultural Club',
    description:
      'Held executive leadership as General Secretary during college life at Notre Dame College, supporting cultural programs, performances, and student participation.',
  },
  {
    period: 'College Life',
    role: 'Member & Contributor',
    organization: 'Notre Dame Science Club',
    description:
      'Worked actively with Notre Dame Science Club alongside academic and robotics pursuits, contributing to scientific collaboration and student initiatives.',
  },
  {
    period: 'Mar 2026',
    role: 'Camp Associate (Associate Member)',
    organization: 'Aryabhata Ganit Pathshala, Rajbari',
    description:
      'Awarded a Credential of Recognition for playing a vital role in executing ROBOVERSE: Robotics Workshop & Robo-Ideathon 2026 (25 March 2026).',
  },
];

export const CV_LANGUAGES = [
  { name: 'Bangla', level: 'Native', percent: 100 },
  { name: 'English', level: 'Proficient', percent: 85 },
] as const;
