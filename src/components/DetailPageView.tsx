import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Compass,
  Globe,
  GraduationCap,
  Heart,
  MapPin,
  Search,
  Sparkles,
  Trophy,
  Users,
  ZoomIn,
} from 'lucide-react';
import {
  ASSETS,
  BOARD_CHAMPIONS_DUAL_ITEM,
  BOARD_CREST_DETAILS,
  CERTIFICATE_CATEGORIES,
  CERTIFICATE_NICKNAME_NOTE,
  CERTIFICATES,
  CREST_CORNER_ITEM,
  EDUCATION,
  EDUCATION_CLASS_TIMELINE,
  FAMILY,
  MAJOR_CREST_HIGHLIGHTS,
  MEDAL_BREAKDOWN,
  MEDAL_CORNER_ITEM,
  MEDAL_LIGHTBOX_ITEM,
  NOTABLE_MEDALS_EXPLAINED,
  ROBOTICS_HIGHLIGHTS,
  SKILLS,
  TIMELINE,
  TRAVEL_STORIES,
  WRG_CERTIFICATES,
  type CertificateCategory,
  type SkillCategory,
  type TimelineCategory,
} from '../data/portfolioData';
import { AnimatedFrame } from './AnimatedFrame';
import type { LightboxItem } from './LightboxModal';
import { TravelMap } from './TravelMap';

export type StaticDetailPageId =
  | 'about'
  | 'education'
  | 'skills'
  | 'robotics'
  | 'medals'
  | 'crests'
  | 'travel'
  | 'journey'
  | 'certificates'
  | 'family';

export type DetailPageId = StaticDetailPageId | `skill:${string}`;

interface ChapterMeta {
  id: StaticDetailPageId;
  label: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
}

export const DETAIL_CHAPTERS: ChapterMeta[] = [
  {
    id: 'about',
    label: 'About Me',
    eyebrow: 'Biography & Philosophy',
    title: 'About',
    highlight: 'Parthib',
    subtitle:
      'The story behind the curiosity, creative balance, and values guiding every technical build and stage performance.',
  },
  {
    id: 'education',
    label: 'Education Timeline',
    eyebrow: 'Class-by-Class Record · 2013–2026',
    title: 'Academic',
    highlight: 'Education',
    subtitle:
      'Complete year-by-year progression from Nursery (2013) through SSC 2024, College, and HSC 2026 across all five institutions.',
  },
  {
    id: 'skills',
    label: 'Skills & Expertise',
    eyebrow: 'Certificate-Backed Capabilities',
    title: 'Skills',
    highlight: '& Expertise',
    subtitle:
      'Open any individual skill card below to inspect verified achievements, results, organizers, and linked certificates.',
  },
  {
    id: 'robotics',
    label: 'World Robot Games 2026',
    eyebrow: 'International Case Study',
    title: 'Robotics',
    highlight: '& WRG 2026',
    subtitle:
      'Inside the Team CARE journey to Chiba, Japan — how preparation, prototyping, and global judging led to the Bronze Medal.',
  },
  {
    id: 'medals',
    label: 'Medal Corner',
    eyebrow: 'Full HD Medal Archive',
    title: 'Medal',
    highlight: 'Corner',
    subtitle:
      'High-definition view of the medal rack with stories behind key individual medals across robotics, science, quiz, and music.',
  },
  {
    id: 'crests',
    label: 'Crest Corner',
    eyebrow: 'Major Trophies & Shields',
    title: 'Crest',
    highlight: 'Corner',
    subtitle:
      'Reflection-free HD showcase of the Dual Mymensingh Education Board Champion 2025 crests and the complete trophy cabinet.',
  },
  {
    id: 'journey',
    label: 'Achievement Journey',
    eyebrow: 'Chronological Record',
    title: 'Achievement',
    highlight: 'Journey',
    subtitle:
      'Search and filter every milestone from early school honors in 2013 through international recognition in 2026.',
  },
  {
    id: 'travel',
    label: 'World Tour',
    eyebrow: 'Countries & Reflections',
    title: 'World',
    highlight: 'Tour',
    subtitle:
      'Interactive global footprint tracing journeys across Bangladesh, India (2018), and Japan (2026).',
  },
  {
    id: 'certificates',
    label: 'Certificate Corner',
    eyebrow: 'Verified Document Vault',
    title: 'Certificate',
    highlight: 'Vault',
    subtitle:
      'Browse and search all 48 verified certificates and recognition letters with full-screen lightbox zoom.',
  },
  {
    id: 'family',
    label: 'Family',
    eyebrow: 'Roots & Gratitude',
    title: 'My',
    highlight: 'Family',
    subtitle:
      'Personal reflections honoring the love, sacrifices, and encouragement behind every milestone.',
  },
];

interface DetailPageViewProps {
  pageId: DetailPageId;
  onBackHome: () => void;
  onNavigate: (pageId: DetailPageId) => void;
  onSelectLightbox: (items: LightboxItem[], index: number) => void;
}

export const DetailPageView: React.FC<DetailPageViewProps> = ({
  pageId,
  onBackHome,
  onNavigate,
  onSelectLightbox,
}) => {
  const isSkillDetail = pageId.startsWith('skill:');
  const activeSkill = isSkillDetail
    ? SKILLS.find((s) => `skill:${s.id}` === pageId)
    : undefined;

  const chapterIndex = isSkillDetail
    ? DETAIL_CHAPTERS.findIndex((c) => c.id === 'skills')
    : DETAIL_CHAPTERS.findIndex((c) => c.id === pageId);
  const baseChapter = DETAIL_CHAPTERS[chapterIndex] ?? DETAIL_CHAPTERS[0];

  const headerEyebrow = activeSkill
    ? `${activeSkill.categoryLabel} · Verified Discipline`
    : baseChapter.eyebrow;
  const headerTitle = activeSkill ? activeSkill.name : baseChapter.title;
  const headerHighlight = activeSkill ? '' : baseChapter.highlight;
  const headerSubtitle = activeSkill ? activeSkill.focusLabel : baseChapter.subtitle;

  // Interactive filter/search states used on dedicated detail views
  const [eduStage, setEduStage] = useState<'All' | 'Early' | 'Primary' | 'High School' | 'College'>('All');
  const [skillCat, setSkillCat] = useState<SkillCategory>('all');
  const [certCat, setCertCat] = useState<CertificateCategory>('all');
  const [certSearch, setCertSearch] = useState('');
  const [journeyCat, setJourneyCat] = useState<TimelineCategory>('all');
  const [journeyQuery, setJourneyQuery] = useState('');

  const filteredEduYears =
    eduStage === 'All'
      ? EDUCATION_CLASS_TIMELINE
      : EDUCATION_CLASS_TIMELINE.filter((row) => row.stage === eduStage);

  const filteredSkills =
    skillCat === 'all' ? SKILLS : SKILLS.filter((s) => s.category === skillCat);

  const filteredCerts = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return CERTIFICATES.filter((c) => {
      if (certCat !== 'all' && c.category !== certCat) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.organizer.toLowerCase().includes(q) ||
        c.result.toLowerCase().includes(q) ||
        c.year.toLowerCase().includes(q)
      );
    });
  }, [certCat, certSearch]);

  const filteredTimeline = useMemo(() => {
    const q = journeyQuery.trim().toLowerCase();
    return TIMELINE.map((yearBlock) => {
      const groups = yearBlock.groups
        .map((g) => ({
          ...g,
          entries: g.entries.filter((e) => {
            if (journeyCat !== 'all' && e.category !== journeyCat) return false;
            if (!q) return true;
            return (
              e.event.toLowerCase().includes(q) ||
              e.result.toLowerCase().includes(q) ||
              g.organization.toLowerCase().includes(q) ||
              yearBlock.year.toLowerCase().includes(q)
            );
          }),
        }))
        .filter((g) => g.entries.length > 0);
      return { ...yearBlock, groups };
    }).filter((yb) => yb.groups.length > 0);
  }, [journeyCat, journeyQuery]);

  const renderSingleSkill = () => {
    if (!activeSkill) return null;

    const linkedCertItems: LightboxItem[] = [
      ...(activeSkill.includeWrgCerts ? WRG_CERTIFICATES : []),
      ...(activeSkill.certIds ?? [])
        .map((id) => CERTIFICATES.find((c) => c.id === id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    ];

    return (
      <div className="space-y-10">
        {/* Skill Hero Overview */}
        <AnimatedFrame
          rx={2.8}
          ry={4.2}
          durationSec={6.0}
          intensity="highlight"
          className="rounded-[26px] shadow-[0_26px_70px_-24px_rgba(249,115,22,0.38)]"
          innerClassName="rounded-[24px] bg-gradient-to-br from-[#17120e] via-[#101218] to-[#0b0d12] p-6 sm:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#fb923c]/60 bg-[#1a130d] text-3xl shadow-[0_0_24px_rgba(249,115,22,0.28)]"
                >
                  {activeSkill.emoji}
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
                    {activeSkill.categoryLabel}
                  </p>
                  <p className="text-sm font-bold text-[#fdba74]">{activeSkill.focusLabel}</p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#d4d8e3] sm:text-lg">
                {activeSkill.deepDescription}
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[#3a2a1e] bg-[#0e1016] px-6 py-5 text-center">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#9ca2b2] uppercase">
                Verified Strength
              </p>
              <p className="mt-1 tabular-nums font-display text-4xl font-extrabold text-[#fb923c]">
                {activeSkill.level}%
              </p>
              <p className="mt-1 text-xs text-[#d9a87e]">
                {activeSkill.achievements.length} documented milestone
                {activeSkill.achievements.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {/* Emoji-tipped progress bar */}
          <div className="mt-8 border-t border-[#2a221c] pt-6">
            <div className="relative flex h-8 items-center">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1d212c]">
                <div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#d9823c] via-[#f97316] to-[#fdba74]"
                  style={{ transform: `scaleX(${activeSkill.level / 100})` }}
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fb923c] bg-[#14110f] text-lg shadow-[0_0_16px_rgba(249,115,22,0.7)]"
                style={{ left: `clamp(18px, ${activeSkill.level}%, calc(100% - 18px))` }}
              >
                {activeSkill.emoji}
              </span>
            </div>
          </div>
        </AnimatedFrame>

        {/* Verified Achievements for this Skill */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f4f1ec]">
                Achievements in {activeSkill.name}
              </h2>
              <p className="mt-1 text-sm text-[#9ca2b2]">
                Verified awards, podium finishes, and credentials earned in this specific area.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#3a2a1e] bg-[#121114] px-4 py-2 text-xs font-semibold text-[#fb923c] transition-colors hover:border-[#f97316]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Skills
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {activeSkill.achievements.map((ach) => (
              <article
                key={`${ach.title}-${ach.year}`}
                className="rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6 transition-colors hover:border-[#f97316]/65"
              >
                <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#fb923c]">
                    <Award className="h-3.5 w-3.5" />
                    {ach.result}
                  </span>
                  <span className="tabular-nums text-[#d9a87e]">{ach.year}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#f4f1ec]">
                  {ach.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#9ca2b2]">{ach.organizer}</p>
                <p className="mt-3 border-t border-[#23201c] pt-3 text-sm leading-relaxed text-[#a6abb9]">
                  {ach.detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Linked Certificates for this Skill */}
        {linkedCertItems.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-[#f4f1ec]">
              Supporting Certificates ({linkedCertItems.length})
            </h2>
            <p className="mt-1 text-sm text-[#9ca2b2]">
              Tap any certificate to inspect it in full-screen zoom.
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {linkedCertItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onSelectLightbox(
                      linkedCertItems.map((cert) => ({
                        ...cert,
                        note: CERTIFICATE_NICKNAME_NOTE,
                      })),
                      idx
                    )
                  }
                  className="group flex h-full cursor-zoom-in flex-col overflow-hidden rounded-2xl border border-[#3f2c1f]/80 bg-[#0d0f15] p-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#f97316]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0b0c10] p-1">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full rounded-[6px] bg-[#0f1014] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#0a0b0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#fb923c]">
                      <ZoomIn className="h-3 w-3" /> Zoom
                    </span>
                  </div>
                  <div className="px-2 pt-3 pb-1.5">
                    <h3 className="font-display text-base font-bold text-[#f4f1ec]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9ca2b2]">{item.meta}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    if (isSkillDetail) {
      return renderSingleSkill();
    }

    switch (pageId) {
      case 'about':
        return (
          <div className="space-y-12">
            <AnimatedFrame
              rx={2.8}
              ry={4.0}
              durationSec={6.2}
              className="rounded-[26px]"
              innerClassName="grid gap-8 rounded-[24px] bg-gradient-to-br from-[#17120e] via-[#101218] to-[#0b0d12] p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-4">
                <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-[#d9823c]/50 bg-[#0b0c10] p-2 shadow-[0_20px_50px_-22px_rgba(249,115,22,0.4)]">
                  <img
                    src={ASSETS.profile}
                    alt="Parthib Biswas portrait"
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-5 lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#fb923c] uppercase">
                  Student · Innovator · Musician · Writer · Debater
                </p>
                <h2 className="font-display text-2xl font-extrabold text-[#f4f1ec] sm:text-3xl">
                  Building things with logic, expressing life with art.
                </h2>
                <p className="text-base leading-relaxed text-[#c9cedb]">
                  I am <strong className="text-[#f4f1ec]">Parthib Biswas</strong> from
                  Rajbari, Bangladesh — a student at Notre Dame College driven by the blend
                  of engineering discipline and artistic expression. My very first award
                  came in Nursery (2013) for singing, long before robotics kits or Olympiads
                  entered my room. Over the years, harmonium riyaz, essay notebooks, and
                  science fair soldering irons grew side by side.
                </p>
                <p className="text-sm leading-relaxed text-[#a6abb9]">
                  That combination shaped how I solve problems today: engineering teaches
                  precision, iteration, and calm testing; music, debate, and writing teach
                  clarity, empathy, and storytelling under stage pressure. Whether standing
                  in front of international judges at Chibagin Arena in Japan or performing
                  Rabindra Sangeet back home, both worlds strengthen each other.
                </p>
                <div className="grid gap-4 border-t border-[#2d241e] pt-5 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-[#f4f1ec]">
                      <Compass className="h-4 w-4 text-[#fb923c]" />
                      Future Vision
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a6abb9]">
                      Build practical robotics and software solutions addressing real
                      community needs, continue higher studies in engineering, and keep
                      flying Bangladesh’s flag on global stages.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-[#f4f1ec]">
                      <Sparkles className="h-4 w-4 text-[#fb923c]" />
                      Core Balance
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a6abb9]">
                      Harmonizing STEM rigor with Rabindra Sangeet, modern song,
                      harmonium, creative science writing, parliamentary debate, chess, and
                      speedcubing.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedFrame>

            <div className="rounded-3xl border border-[#32261d] bg-[#0e1016] p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#f4f1ec]">
                    Education Journey (2013–2026)
                  </h3>
                  <p className="mt-1 text-sm text-[#a6abb9]">
                    Explore the complete class-by-class timeline from Nursery (2013) to HSC (2026).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('education')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-xs font-bold text-[#140b05] transition-colors hover:bg-[#fb923c]"
                >
                  Open Class-by-Class Timeline
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'education': {
        const stages: ('All' | 'Early' | 'Primary' | 'High School' | 'College')[] = [
          'All',
          'Early',
          'Primary',
          'High School',
          'College',
        ];
        return (
          <div className="space-y-12">
            {/* Summary of the 5 Institutions */}
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f4f1ec]">
                Five Institutions That Shaped Me
              </h2>
              <p className="mt-1 text-sm text-[#9ca2b2]">
                Across Tangail (Ghatail), Rajbari, and Mymensingh.
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {EDUCATION.map((edu, i) => (
                  <article
                    key={edu.institution}
                    className="group card-sheen relative overflow-hidden rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f97316]/75 to-transparent"
                    />
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums font-display text-xl font-extrabold text-[#fb923c]">
                        {edu.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9ca2b2]">
                        <GraduationCap className="h-4 w-4 text-[#fb923c]" />
                        Stage 0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#f4f1ec]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#d4d8e3]">{edu.degree}</p>
                    <p className="mt-3 border-t border-[#1e222e] pt-3 text-xs leading-relaxed text-[#a6abb9]">
                      {edu.note}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Complete Year-by-Year Class Breakdown */}
            <div>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#fb923c] uppercase">
                    Chronological Class Log
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#f4f1ec] sm:text-3xl">
                    Year-by-Year Classes (2013–2026)
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {stages.map((st) => {
                    const active = eduStage === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setEduStage(st)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#f97316] text-[#140b05]'
                            : 'border border-[#2f2620] bg-[#121114] text-[#b4b9c7] hover:border-[#f97316]/60'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {filteredEduYears.map((row) => (
                  <div
                    key={`${row.year}-${row.className}`}
                    className="grid gap-3 rounded-2xl border border-[#2d241e] bg-gradient-to-r from-[#15110e] via-[#101218] to-[#0c0e13] p-5 transition-colors hover:border-[#d9823c]/70 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-2">
                      <span className="tabular-nums font-display text-xl font-extrabold text-[#fb923c]">
                        {row.year}
                      </span>
                      <p className="mt-0.5 text-[11px] font-semibold tracking-wider text-[#d9a87e] uppercase">
                        {row.stage}
                      </p>
                    </div>
                    <div className="sm:col-span-4">
                      <h3 className="font-display text-lg font-bold text-[#f4f1ec]">
                        {row.className}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#9ca2b2]">{row.institution}</p>
                    </div>
                    <div className="border-t border-[#231f1b] pt-2.5 sm:col-span-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                      <p className="text-sm leading-relaxed text-[#c9cedb]">
                        {row.milestone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case 'skills': {
        const tabs: { id: SkillCategory; label: string }[] = [
          { id: 'all', label: 'All Skills' },
          { id: 'tech', label: 'Tech & Logic' },
          { id: 'communication', label: 'Communication' },
          { id: 'music', label: 'Music & Arts' },
          { id: 'safety', label: 'Safety & Civic' },
        ];
        return (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const active = skillCat === tab.id;
                const count =
                  tab.id === 'all'
                    ? SKILLS.length
                    : SKILLS.filter((s) => s.category === tab.id).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSkillCat(tab.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#f97316] text-[#140b05]'
                        : 'border border-[#2f2620] bg-[#121114] text-[#b4b9c7] hover:border-[#f97316]/60 hover:text-[#f4f1ec]'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => (
                <article
                  key={skill.id}
                  className="group card-sheen relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f97316]/75 to-transparent"
                  />
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#f4f1ec]">
                          {skill.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#fb923c]">
                          {skill.focusLabel}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3a2a1e] bg-[#171310] text-lg"
                      >
                        {skill.emoji}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-[#8d94a6]">
                      <span>Verified strength</span>
                      <span className="tabular-nums text-[#f4f1ec]">{skill.level}%</span>
                    </div>
                    <div className="relative flex h-6 items-center">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#1d212c]">
                        <div
                          className="h-full origin-left rounded-full bg-gradient-to-r from-[#d9823c] via-[#f97316] to-[#fb923c]"
                          style={{ transform: `scaleX(${skill.level / 100})` }}
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fb923c]/75 bg-[#121014] text-sm shadow-[0_0_12px_rgba(249,115,22,0.55)]"
                        style={{ left: `clamp(14px, ${skill.level}%, calc(100% - 14px))` }}
                      >
                        {skill.emoji}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate(`skill:${skill.id}`)}
                      className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#3a2a1e] bg-[#14110f] px-3.5 py-2 text-xs font-semibold text-[#f4f1ec] transition-all hover:border-[#f97316] hover:bg-[#1e1510] hover:text-[#fb923c]"
                    >
                      See Details ({skill.achievements.length} wins)
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      }

      case 'robotics':
        return (
          <div className="space-y-10">
            <AnimatedFrame
              rx={2.8}
              ry={4.0}
              intensity="highlight"
              durationSec={5.6}
              className="rounded-[26px]"
              innerClassName="grid items-center gap-8 rounded-[24px] bg-gradient-to-br from-[#17120e] via-[#101218] to-[#0b0d12] p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="flex flex-col items-center lg:col-span-5">
                <button
                  type="button"
                  onClick={() => onSelectLightbox([MEDAL_LIGHTBOX_ITEM, ...WRG_CERTIFICATES], 0)}
                  className="group relative flex cursor-zoom-in items-center justify-center p-7 sm:p-9"
                >
                  <span
                    aria-hidden="true"
                    className="animate-slow-spin pointer-events-none absolute inset-2.5 rounded-full border border-dashed border-[#fb923c]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="animate-slow-spin-reverse pointer-events-none absolute inset-0 rounded-full border border-[#d9823c]/20 border-t-[#fb923c]/85"
                  />
                  <div className="relative rounded-full bg-gradient-to-br from-[#fdba74] via-[#d9823c] to-[#5a3216] p-[3px] shadow-[0_24px_60px_-16px_rgba(249,115,22,0.5)]">
                    <div className="rounded-full bg-[#0b0c10] p-2.5">
                      <img
                        src={ASSETS.bronzeMedal}
                        alt="World Robot Games 2026 Bronze Medal"
                        className="aspect-square w-[190px] rounded-full object-cover sm:w-[240px]"
                      />
                    </div>
                  </div>
                </button>
              </div>
              <div className="space-y-4 lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#fb923c] uppercase">
                  International Podium · Second Runner-Up
                </p>
                <h2 className="font-display text-3xl font-extrabold text-[#f4f1ec]">
                  World Robot Games Japan 2026
                </h2>
                <p className="text-base leading-relaxed text-[#c9cedb]">
                  Representing Bangladesh and Notre Dame College as part of{' '}
                  <strong className="text-[#f4f1ec]">Team CARE</strong>, we engineered an
                  applied innovation prototype and earned the{' '}
                  <strong className="text-[#fb923c]">Bronze Medal</strong> in the
                  Innovation Senior category at Chibagin Arena, Chiba, Japan.
                </p>
                <p className="text-sm leading-relaxed text-[#a6abb9]">
                  What began as school-level science fair displays back in 2019 evolved
                  through regional tech fests, Agri Robo prototyping, and intense late-night
                  testing sessions. Standing beside international teams in Chiba taught me
                  the real value of resilience, clear technical communication, and building
                  systems meant to solve genuine human challenges.
                </p>
                <dl className="grid gap-4 border-t border-[#2d241e] pt-5 sm:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-[#9ca2b2]">
                      <Users className="h-3.5 w-3.5 text-[#fb923c]" /> Team
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#f4f1ec]">Team CARE</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-[#9ca2b2]">
                      <Calendar className="h-3.5 w-3.5 text-[#fb923c]" /> Dates
                    </dt>
                    <dd className="tabular-nums mt-1 text-sm font-bold text-[#f4f1ec]">
                      16–19 Nov 2026
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-[#9ca2b2]">
                      <MapPin className="h-3.5 w-3.5 text-[#fb923c]" /> Venue
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#f4f1ec]">
                      Chibagin Arena, Chiba
                    </dd>
                  </div>
                </dl>
              </div>
            </AnimatedFrame>

            <div className="grid gap-6 md:grid-cols-2">
              {WRG_CERTIFICATES.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectLightbox(WRG_CERTIFICATES, idx)}
                  className="group cursor-zoom-in overflow-hidden rounded-2xl border border-[#d9823c]/50 bg-[#0d0f15] p-3 text-left transition-all hover:border-[#f97316]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#090a0d]">
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#0a0b0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#fb923c]">
                      <ZoomIn className="h-3 w-3" /> Zoom
                    </span>
                  </div>
                  <h3 className="mt-3 px-1 font-display text-lg font-bold text-[#f4f1ec]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 px-1 pb-1 text-xs text-[#a6abb9]">{cert.shortNote}</p>
                </button>
              ))}
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-[#f4f1ec]">
                Full Robotics &amp; Tech Record
              </h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {ROBOTICS_HIGHLIGHTS.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#2c2520] bg-[#101218] p-6"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="tabular-nums font-semibold text-[#fb923c]">
                        {item.year}
                      </span>
                      <span className="font-semibold text-[#f4f1ec]">{item.result}</span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-bold text-[#f4f1ec]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#9ca2b2]">{item.event}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        );

      case 'medals':
        return (
          <div className="space-y-12">
            <AnimatedFrame
              rx={2.8}
              ry={4.0}
              durationSec={6.0}
              intensity="highlight"
              className="rounded-[26px] shadow-[0_28px_72px_-26px_rgba(249,115,22,0.4)]"
              innerClassName="rounded-[24px] bg-[#0d0f15] p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() => onSelectLightbox([MEDAL_CORNER_ITEM], 0)}
                className="group w-full cursor-zoom-in overflow-hidden rounded-2xl text-left"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0b0c10]">
                  <img
                    src={MEDAL_CORNER_ITEM.src}
                    alt={MEDAL_CORNER_ITEM.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#fb923c]">
                    <ZoomIn className="h-3.5 w-3.5" /> Zoom HD rack
                  </span>
                </div>
              </button>
            </AnimatedFrame>

            {/* Individual Medal Stories Directly Below the HD Photo */}
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f4f1ec] sm:text-3xl">
                Stories Behind Notable Medals
              </h2>
              <p className="mt-1.5 text-sm text-[#a6abb9]">
                Every medal represents a specific competition, late-night rehearsal, or breakthrough moment.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {NOTABLE_MEDALS_EXPLAINED.map((medal) => (
                  <article
                    key={medal.id}
                    className="rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6 transition-colors hover:border-[#f97316]/65"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="inline-flex items-center gap-1.5 text-[#fb923c]">
                        <span aria-hidden="true" className="text-base">
                          {medal.emoji}
                        </span>
                        {medal.award}
                      </span>
                      <span className="tabular-nums text-[#d9a87e]">{medal.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#f4f1ec]">
                      {medal.medalTitle}
                    </h3>
                    <p className="mt-1 text-xs text-[#9ca2b2]">{medal.event}</p>
                    <p className="mt-3 border-t border-[#261f1a] pt-3 text-sm leading-relaxed text-[#a6abb9]">
                      {medal.story}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Category Breakdown */}
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f4f1ec]">
                Collection Breakdown by Discipline
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {MEDAL_BREAKDOWN.map((group) => (
                  <article
                    key={group.category}
                    className="rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-[#f4f1ec]">
                        {group.category}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#fb923c]">
                        <Award className="h-3.5 w-3.5" /> {group.count}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#a6abb9]">{group.description}</p>
                    <ul className="mt-4 space-y-2 border-t border-[#261f1a] pt-4 text-sm text-[#d4d8e3]">
                      {group.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        );

      case 'crests':
        return (
          <div className="space-y-12">
            {/* Unified Reflection-Free HD Dual Education Board Champion 2025 Frame */}
            <AnimatedFrame
              rx={2.8}
              ry={3.2}
              intensity="highlight"
              durationSec={5.4}
              dashLength={26}
              className="rounded-[26px] shadow-[0_30px_86px_-26px_rgba(249,115,22,0.5)]"
              innerClassName="rounded-[24px] bg-gradient-to-b from-[#1a130c] via-[#101218] to-[#0b0d12] p-5 sm:p-8"
            >
              <h2 className="font-display text-2xl font-extrabold text-[#f4f1ec] sm:text-3xl">
                Education Board Champion Crests — 2025
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#a6abb9]">
                Winning two separate Education Board Championships in the same year — one
                demanding split-second spatial speed and the other demanding persuasive
                oratory — stands as my proudest national achievement after World Robot
                Games Japan 2026. Both authentic front plaques are presented straight-on in HD.
              </p>

              <button
                type="button"
                onClick={() =>
                  onSelectLightbox([BOARD_CHAMPIONS_DUAL_ITEM, CREST_CORNER_ITEM], 0)
                }
                className="group mt-6 w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#d9823c]/55 bg-[#08090c] p-2"
              >
                <div className="relative aspect-[1920/1120] w-full overflow-hidden rounded-xl bg-[#08090c]">
                  <img
                    src={BOARD_CHAMPIONS_DUAL_ITEM.src}
                    alt={BOARD_CHAMPIONS_DUAL_ITEM.alt}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#fb923c]">
                    <ZoomIn className="h-3.5 w-3.5" /> Zoom HD crests
                  </span>
                </div>
              </button>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {BOARD_CREST_DETAILS.map((d) => (
                  <div
                    key={d.number}
                    className="rounded-2xl border border-[#32261d] bg-[#0e1016] p-5"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#fb923c]">{d.badge}</span>
                      <span className="tabular-nums text-[#7c614c]">{d.number}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#f4f1ec]">
                      {d.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#d9a87e]">
                      {d.groupLabel} · {d.organizer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                      {d.shortNote}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedFrame>

            {/* Full HD Trophy Cabinet with animated bronze strip */}
            <div>
              <h2 className="font-display text-2xl font-bold text-[#f4f1ec] sm:text-3xl">
                Full Crest &amp; Trophy Cabinet
              </h2>
              <p className="mt-1.5 text-sm text-[#a6abb9]">
                Every major shield, glass plaque, and wooden trophy earned from 2019 to 2026.
              </p>

              <AnimatedFrame
                rx={2.8}
                ry={3.8}
                durationSec={6.6}
                className="mt-6 rounded-[26px]"
                innerClassName="rounded-[24px] bg-[#0d0f15] p-3 sm:p-4"
              >
                <button
                  type="button"
                  onClick={() =>
                    onSelectLightbox([BOARD_CHAMPIONS_DUAL_ITEM, CREST_CORNER_ITEM], 1)
                  }
                  className="group w-full cursor-zoom-in overflow-hidden rounded-2xl text-left"
                >
                  <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[#0b0c10]">
                    <img
                      src={CREST_CORNER_ITEM.src}
                      alt={CREST_CORNER_ITEM.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#fb923c]">
                      <ZoomIn className="h-3.5 w-3.5" /> Zoom HD cabinet
                    </span>
                  </div>
                </button>
              </AnimatedFrame>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MAJOR_CREST_HIGHLIGHTS.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[#2c2520] bg-[#101218] p-5"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="tabular-nums text-[#fb923c]">{item.year}</span>
                      <Trophy className="h-3.5 w-3.5 text-[#d9823c]" />
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-bold text-[#f4f1ec]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#d9a87e]">{item.result}</p>
                    <p className="mt-1 text-[11px] text-[#8d94a6]">{item.issuer}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#a6abb9]">{item.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        );

      case 'travel':
        return (
          <div className="space-y-10">
            <div className="overflow-hidden rounded-3xl border border-[#32261d] bg-[#0b0d12]">
              <TravelMap />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {TRAVEL_STORIES.map((story) => (
                <article
                  key={story.id}
                  className="rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-[#fb923c]">
                      <Globe className="h-3.5 w-3.5" /> {story.year}
                    </span>
                    <span className="text-[#9ca2b2]">{story.city}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#f4f1ec]">
                    {story.country}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#d9a87e]">{story.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                    {story.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#261f1a] pt-4 text-xs leading-relaxed text-[#d4d8e3]">
                    {story.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        );

      case 'journey': {
        const tabs: { id: TimelineCategory; label: string }[] = [
          { id: 'all', label: 'All Years' },
          { id: 'tech', label: 'Science & Tech' },
          { id: 'academic', label: 'Academic & Quiz' },
          { id: 'cultural', label: 'Cultural & Arts' },
        ];
        return (
          <div className="space-y-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setJourneyCat(tab.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      journeyCat === tab.id
                        ? 'bg-[#f97316] text-[#140b05]'
                        : 'border border-[#2f2620] bg-[#121114] text-[#b4b9c7] hover:border-[#f97316]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#787f91]" />
                <input
                  type="search"
                  value={journeyQuery}
                  onChange={(e) => setJourneyQuery(e.target.value)}
                  placeholder="Search events, orgs, years..."
                  className="w-full rounded-full border border-[#2f2620] bg-[#101218] py-2 pr-4 pl-10 text-sm text-[#f4f1ec] placeholder:text-[#787f91] focus:border-[#f97316] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-8">
              {filteredTimeline.map((yb) => (
                <div
                  key={yb.year}
                  className="rounded-2xl border border-[#2d241e] bg-[#101218] p-6"
                >
                  <h3 className="tabular-nums font-display text-2xl font-extrabold text-[#fb923c]">
                    {yb.year}
                  </h3>
                  <div className="mt-5 space-y-5 divide-y divide-[#1e222e]">
                    {yb.groups.map((g) => (
                      <div key={g.organization} className="pt-4 first:pt-0">
                        <p className="text-sm font-bold text-[#f4f1ec]">{g.organization}</p>
                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {g.entries.map((entry) => (
                            <div
                              key={`${g.organization}-${entry.event}`}
                              className="flex items-center justify-between gap-3 rounded-xl border border-[#232734] bg-[#0b0d12] px-4 py-2.5 text-sm"
                            >
                              <span className="text-[#d4d8e3]">{entry.event}</span>
                              <span className="shrink-0 font-semibold text-[#fb923c]">
                                {entry.result}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {filteredTimeline.length === 0 && (
                <p className="py-12 text-center text-sm text-[#9ca2b2]">
                  No achievements matched your search.
                </p>
              )}
            </div>
          </div>
        );
      }

      case 'certificates':
        return (
          <div className="space-y-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {CERTIFICATE_CATEGORIES.map((tab) => {
                  const count =
                    tab.id === 'all'
                      ? CERTIFICATES.length
                      : CERTIFICATES.filter((c) => c.category === tab.id).length;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCertCat(tab.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        certCat === tab.id
                          ? 'bg-[#f97316] text-[#140b05]'
                          : 'border border-[#2f2620] bg-[#121114] text-[#b4b9c7] hover:border-[#f97316]/60'
                      }`}
                    >
                      {tab.label} ({count})
                    </button>
                  );
                })}
              </div>
              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#787f91]" />
                <input
                  type="search"
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  placeholder="Search certificates..."
                  className="w-full rounded-full border border-[#2f2620] bg-[#101218] py-2 pr-4 pl-10 text-sm text-[#f4f1ec] placeholder:text-[#787f91] focus:border-[#f97316] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-[#d9823c]/35 bg-[#15100c]/90 px-4 py-3 text-xs leading-relaxed text-[#d7cbbd] sm:px-5 sm:text-sm">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#fb923c]" />
              <p>
                <span className="mr-1.5 font-bold tracking-wide text-[#fb923c] uppercase">
                  N.B.
                </span>
                {CERTIFICATE_NICKNAME_NOTE}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCerts.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    onSelectLightbox(
                      filteredCerts.map((c) => ({ ...c, note: CERTIFICATE_NICKNAME_NOTE })),
                      idx
                    )
                  }
                  className="group flex h-full cursor-zoom-in flex-col overflow-hidden rounded-2xl border border-[#3f2c1f]/80 bg-[#0d0f15] p-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#f97316]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0b0c10] p-1">
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      loading="lazy"
                      className={`h-full w-full rounded-[6px] transition-transform duration-500 group-hover:scale-[1.03] ${
                        cert.orientation === 'portrait' || cert.fit === 'contain'
                          ? 'bg-[#0f1014] object-contain'
                          : 'object-cover'
                      }`}
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#0a0b0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#fb923c]">
                      <ZoomIn className="h-3 w-3" /> Zoom
                    </span>
                  </div>
                  <div className="px-2 pt-3 pb-1.5">
                    <p className="text-xs font-semibold text-[#fb923c]">
                      {cert.result} ·{' '}
                      <span className="tabular-nums text-[#d9a87e]">{cert.dateLabel}</span>
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#f4f1ec]">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9ca2b2]">{cert.organizer}</p>
                    <p className="mt-2 border-t border-[#261f1a] pt-2 text-xs text-[#a6abb9]">
                      {cert.shortNote}
                    </p>
                  </div>
                </button>
              ))}
            </div>
            {filteredCerts.length === 0 && (
              <p className="py-12 text-center text-sm text-[#9ca2b2]">
                No certificates matched your search.
              </p>
            )}
          </div>
        );

      case 'family': {
        const photoMembers = FAMILY.filter((m) => Boolean(m.photo));
        return (
          <div className="space-y-10">
            <div className="grid gap-6 md:grid-cols-2">
              {photoMembers.map((member, idx) => (
                <article
                  key={member.id}
                  className="overflow-hidden rounded-3xl border border-[#3d2b1e] bg-gradient-to-b from-[#17120e] via-[#101218] to-[#0b0d12] p-4"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onSelectLightbox(
                        photoMembers.map((pm) => ({
                          id: `family-${pm.id}`,
                          src: pm.photo!,
                          alt: pm.photoAlt ?? pm.name,
                          title: `${pm.name} (${pm.role})`,
                          subtitle: pm.photoCaption ?? 'Family Portrait',
                          meta: 'Family Tribute',
                        })),
                        idx
                      )
                    }
                    className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#d9823c]/35 bg-[#0b0c10]"
                  >
                    <img
                      src={member.photo!}
                      alt={member.photoAlt ?? member.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="px-2 pt-5 pb-2">
                    <p className="text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
                      {member.role}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#f4f1ec]">
                      {member.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#c9cedb]">
                      {member.message}
                    </p>
                    {member.photoCaption && (
                      <p className="mt-2 text-xs text-[#8d94a6]">{member.photoCaption}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {FAMILY.filter((m) => !m.photo).map((member) => (
              <div
                key={member.id}
                className="flex flex-col gap-3 rounded-3xl border border-[#3d2b1e] bg-gradient-to-r from-[#17120e] to-[#101218] p-7 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
                    <Heart className="h-3.5 w-3.5" /> {member.role}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#f4f1ec]">
                    {member.name}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#c9cedb]">
                    {member.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        );
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232734] pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#3a2a1e] bg-[#131214] px-4 py-2 text-xs font-semibold text-[#f4f1ec] transition-colors hover:border-[#f97316] hover:text-[#fb923c]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Back to Home Page
          </button>

          {!isSkillDetail && (
            <span className="tabular-nums text-xs font-semibold tracking-[0.16em] text-[#d9a87e] uppercase">
              Section {String(chapterIndex + 1).padStart(2, '0')} /{' '}
              {String(DETAIL_CHAPTERS.length).padStart(2, '0')}
            </span>
          )}
        </div>

        {/* Chapter Hero Header */}
        <header className="py-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
            {headerEyebrow}
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-[#f4f1ec] sm:text-5xl">
            {headerTitle}
            {headerHighlight && (
              <>
                {' '}
                <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                  {headerHighlight}
                </span>
              </>
            )}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#a6abb9]">
            {headerSubtitle}
          </p>
        </header>

        {/* Chapter Body */}
        <div className="animate-fade-up">{renderContent()}</div>

        {/* Single Clean Bottom Navigation Button — ONLY Back to Home Page */}
        <div className="mt-16 flex justify-center border-t border-[#232734] pt-10">
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#f97316] px-8 py-3.5 text-sm font-bold text-[#140b05] shadow-[0_12px_32px_-12px_rgba(249,115,22,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fb923c]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Home Page
          </button>
        </div>
      </div>
    </div>
  );
};
