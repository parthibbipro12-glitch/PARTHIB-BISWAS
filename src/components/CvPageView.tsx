import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Facebook,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Music2,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENT_TALLY,
  BOARD_CREST_DETAILS,
  CERTIFICATE_NICKNAME_NOTE,
  CERTIFICATES,
  CONTACT_INFO,
  EDUCATION,
  MEDAL_BREAKDOWN,
  SKILLS,
  SOCIAL_LINKS,
  TIMELINE,
  TRAVEL_STOPS,
  WRG_CERTIFICATES,
} from '../data/portfolioData';
import {
  CV_EDUCATION_OVERRIDES,
  CV_LANGUAGES,
  CV_LEADERSHIP_ROLES,
  CV_META,
} from '../data/cvData';
import { downloadLiveCvPdf } from '../utils/generateCvPdf';
import type { DetailPageId } from './DetailPageView';

interface CvPageViewProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onBackHome: () => void;
  onOpenSection: (id: DetailPageId) => void;
}

interface DynamicRow {
  year: string;
  event: string;
  organization: string;
  result: string;
  highlight: boolean;
}

function isTopResult(result: string): boolean {
  return /bronze|gold|1st|champion|winner|grand|master|six|4×|3×/i.test(result);
}

export const CvPageView: React.FC<CvPageViewProps> = ({
  theme,
  onToggleTheme,
  onBackHome,
  onOpenSection,
}) => {
  const isLight = theme === 'light';
  const [downloadState, setDownloadState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

  // Live counts & synced sections computed dynamically from portfolioData.ts
  const uploadedCertCount = CERTIFICATES.length + WRG_CERTIFICATES.length;

  const onlineCerts = useMemo(
    () => CERTIFICATES.filter((c) => c.category === 'online'),
    []
  );

  const scholarshipCerts = useMemo(
    () =>
      CERTIFICATES.filter(
        (c) =>
          c.category === 'early' &&
          /scholarship|gpa-5|krito|merit/i.test(`${c.title} ${c.subtitle} ${c.result}`)
      ),
    []
  );

  const editorialSkill = useMemo(
    () => SKILLS.find((s) => s.id === 'editorial'),
    []
  );

  // Merge live EDUCATION with CV-only GPA & club notes
  const mergedEducation = useMemo(() => {
    const primary = EDUCATION.slice(0, 3).map((edu) => {
      const override = CV_EDUCATION_OVERRIDES.find((o) =>
        edu.degree.toUpperCase().includes(o.matchDegreeIncludes.toUpperCase())
      );
      return {
        year: override?.yearDisplay ?? edu.year,
        degree: edu.degree,
        institution: edu.institution,
        gpa: override?.gpa,
        note: override?.extraNote ? `${override.extraNote} ${edu.note}` : edu.note,
      };
    });
    const earlier = EDUCATION.slice(3);
    return { primary, earlier };
  }, []);

  // Automatically group all live TIMELINE entries by category
  const groupedAchievements = useMemo(() => {
    const buckets: Record<'tech' | 'academic' | 'cultural', DynamicRow[]> = {
      tech: [],
      academic: [],
      cultural: [],
    };
    for (const yearBlock of TIMELINE) {
      for (const group of yearBlock.groups) {
        for (const entry of group.entries) {
          buckets[entry.category].push({
            year: yearBlock.year,
            event: entry.event,
            organization: group.organization,
            result: entry.result,
            highlight: isTopResult(entry.result),
          });
        }
      }
    }
    return [
      {
        key: 'tech' as const,
        title: 'Robotics, Computing & Science Projects',
        icon: Cpu,
        rows: buckets.tech,
      },
      {
        key: 'academic' as const,
        title: 'Olympiads, Debate, Writing & Wall Magazine',
        icon: BookOpen,
        rows: buckets.academic,
      },
      {
        key: 'cultural' as const,
        title: 'Vocal Music, Recitation & Cultural Arts',
        icon: Music2,
        rows: buckets.cultural,
      },
    ];
  }, []);

  // Global exposure pulled dynamically from TRAVEL_STOPS (non-home stops first, newest first)
  const globalExposure = useMemo(
    () =>
      [...TRAVEL_STOPS]
        .filter((s) => s.role === 'visited')
        .reverse(),
    []
  );

  // Key benchmark rows built dynamically from live Board, WRG, and tally data
  const topBenchmarks = useMemo(
    () => [
      {
        year: '2026',
        label: 'WRG Japan Bronze Medal',
      },
      {
        year: '2025',
        label: `${BOARD_CREST_DETAILS.length}× Ed. Board Champion`,
      },
      {
        year: '2025',
        label: '6× 1st · 4th Math & Sci Fest',
      },
      {
        year: '2024',
        label: 'SSC GPA 5.00 (A+)',
      },
      {
        year: '2018',
        label: 'PSC GPA 5.00 · India Trip',
      },
    ],
    []
  );

  const handleDownloadPdf = async () => {
    if (downloadState === 'busy') return;
    setDownloadState('busy');
    try {
      await downloadLiveCvPdf(theme);
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2600);
    } catch {
      setDownloadState('error');
      window.setTimeout(() => setDownloadState('idle'), 3000);
    }
  };

  const renderSocialIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('linkedin')) return <Linkedin className="h-3.5 w-3.5" />;
    if (lower.includes('instagram')) return <Instagram className="h-3.5 w-3.5" />;
    if (lower.includes('facebook')) return <Facebook className="h-3.5 w-3.5" />;
    return <Globe className="h-3.5 w-3.5" />;
  };

  // Explicit theme-specific tokens so BOTH Dark CV & Light CV look publication-grade
  const t = isLight
    ? {
        shell: 'bg-[#faf6f0] text-[#1c1713]',
        toolbar: 'border-[#dfd2c2] bg-[#fffcf8]/95 text-[#1c1713]',
        toolbarSub: 'text-[#6b5d51]',
        ghostBtn:
          'border-[#d8c7b2] bg-[#ffffff] text-[#2a221c] hover:border-[#c2410c] hover:text-[#c2410c]',
        sheet:
          'border-[#dfd2c2] bg-[#ffffff] shadow-[0_28px_80px_-30px_rgba(68,42,20,0.22)]',
        sidebar: 'bg-[#f3ece2] border-[#c2410c] text-[#1c1713]',
        sidebarCard: 'bg-[#ffffff] border-[#dfd2c2]',
        sidebarRule: 'border-[#ddd0bf]',
        sidebarHeading: 'text-[#c2410c]',
        sidebarText: 'text-[#2b231d]',
        sidebarMuted: 'text-[#63564b]',
        sidebarDim: 'text-[#7c6d60]',
        track: 'bg-[#e3d7c8]',
        barFill: 'bg-gradient-to-r from-[#ea580c] to-[#c2410c]',
        accent: 'text-[#c2410c]',
        accentBar: 'bg-[#c2410c]',
        accentSoft: 'bg-[#faf0e6] border-[#e6c6aa]',
        mainBg: 'bg-[#ffffff]',
        heading: 'text-[#1c1713]',
        body: 'text-[#3a312a]',
        muted: 'text-[#6b5d51]',
        rule: 'border-[#e5d9c9]',
        softCard: 'bg-[#faf7f2] border-[#e5d9c9]',
        pillBg: 'bg-[#faf0e6] text-[#c2410c] border-[#e6c6aa]',
        rowHover: 'hover:bg-[#faf7f2]',
        badgeStrong: 'text-[#c2410c]',
        badgeNeutral: 'text-[#3a312a]',
        photoRing: 'border-[#c2410c]/75 bg-[#ffffff]',
      }
    : {
        shell: 'bg-[#0a0b0e] text-[#f4f1ec]',
        toolbar: 'border-[#2f251d] bg-[#12100e]/95 text-[#f4f1ec]',
        toolbarSub: 'text-[#a89b8f]',
        ghostBtn:
          'border-[#3c2d22] bg-[#171310] text-[#f4f1ec] hover:border-[#f97316] hover:text-[#fb923c]',
        sheet:
          'border-[#32261d] bg-[#141210] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.85)]',
        sidebar: 'bg-[#0e0c0a] border-[#ea580c] text-[#f4f1ec]',
        sidebarCard: 'bg-[#1a1512] border-[#33271f]',
        sidebarRule: 'border-[#2d231c]',
        sidebarHeading: 'text-[#fb923c]',
        sidebarText: 'text-[#f4f1ec]',
        sidebarMuted: 'text-[#b9ada2]',
        sidebarDim: 'text-[#8e8176]',
        track: 'bg-[#2e241d]',
        barFill: 'bg-gradient-to-r from-[#f97316] to-[#fb923c]',
        accent: 'text-[#fb923c]',
        accentBar: 'bg-[#f97316]',
        accentSoft: 'bg-[#211710] border-[#4f3420]',
        mainBg: 'bg-[#141210]',
        heading: 'text-[#f7f3ed]',
        body: 'text-[#cfc6bc]',
        muted: 'text-[#9e9389]',
        rule: 'border-[#2b231d]',
        softCard: 'bg-[#1a1613] border-[#2e251e]',
        pillBg: 'bg-[#261a12] text-[#fb923c] border-[#4d331f]',
        rowHover: 'hover:bg-[#1a1613]/70',
        badgeStrong: 'text-[#fb923c]',
        badgeNeutral: 'text-[#e7dfd6]',
        photoRing: 'border-[#fb923c]/80 bg-[#f4f1ec]',
      };

  return (
    <div
      data-cv-theme={theme}
      className={`cv-page-root min-h-screen pt-20 pb-16 transition-colors duration-200 sm:pt-24 sm:pb-24 print:min-h-0 print:bg-transparent print:p-0 ${t.shell}`}
    >
      {/* Prominent Sticky Top Action Bar (hidden when printing/saving PDF) */}
      <div className="cv-no-print mx-auto mb-6 max-w-[980px] px-4 sm:px-6">
        <div
          className={`flex flex-col gap-3 rounded-2xl border p-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5 ${t.toolbar}`}
        >
          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <button
              type="button"
              onClick={onBackHome}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${t.ghostBtn}`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch CV to dark theme' : 'Switch CV to light theme'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${t.ghostBtn}`}
            >
              {isLight ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark CV</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light CV</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadState === 'busy'}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#ea580c] px-6 py-3 text-sm font-extrabold tracking-wide text-white shadow-[0_12px_30px_-8px_rgba(234,88,12,0.7)] ring-2 ring-[#fb923c]/45 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c2410c] hover:shadow-[0_16px_34px_-8px_rgba(234,88,12,0.85)] disabled:cursor-wait disabled:opacity-80 sm:px-7"
            >
              {downloadState === 'done' ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Downloaded!</span>
                </>
              ) : downloadState === 'busy' ? (
                <>
                  <Download className="h-4 w-4 animate-bounce" />
                  <span>Preparing PDF...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  <span>Download it</span>
                  <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">
                    PDF
                  </span>
                </>
              )}
            </button>
            <p className={`text-center text-[10.5px] font-medium sm:text-right ${t.toolbarSub}`}>
              {downloadState === 'error'
                ? 'Could not generate PDF — please try again.'
                : `Instant A4 PDF · ${isLight ? 'Light' : 'Dark'} theme · Live-synced with ${uploadedCertCount} certificates`}
            </p>
          </div>
        </div>
      </div>

      {/* Main Architectural 2-Column A4 CV Sheet */}
      <div className="mx-auto max-w-[980px] px-4 sm:px-6 print:m-0 print:max-w-none print:p-0">
        <article
          className={`cv-print-sheet overflow-hidden rounded-2xl border transition-colors duration-200 print:rounded-none print:border-0 print:shadow-none ${t.sheet}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[276px_1fr] print:grid-cols-[192px_1fr]">
            {/* ===================== LEFT ARCHITECTURAL SIDEBAR ===================== */}
            <aside
              className={`relative border-b-2 px-6 py-7 lg:border-r-[3px] lg:border-b-0 lg:px-6 lg:py-8 print:border-r-[2.5px] print:border-b-0 print:px-5 print:py-6 ${t.sidebar}`}
            >
              {/* Top Bronze Accent Strip */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${t.accentBar}`}
              />

              {/* Passport Portrait */}
              <div className="flex flex-col items-center">
                <div
                  className={`rounded-2xl border-2 p-1.5 shadow-lg ${t.photoRing}`}
                >
                  <div className="h-32 w-32 overflow-hidden rounded-xl bg-white sm:h-36 sm:w-36 lg:h-[132px] lg:w-[132px] print:h-[108px] print:w-[108px]">
                    <img
                      src={CV_META.passportPhoto}
                      alt={CV_META.passportAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* At a Glance — Live Synced from ACHIEVEMENT_TALLY */}
              <div className="mt-7 cv-avoid-break">
                <SidebarHeading text="At a Glance" className={t.sidebarHeading} ruleClass={t.sidebarRule} barClass={t.accentBar} />
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {[
                    { value: ACHIEVEMENT_TALLY.certificates, label: 'Certificates' },
                    { value: ACHIEVEMENT_TALLY.medals, label: 'Medals' },
                    { value: ACHIEVEMENT_TALLY.crests, label: 'Crests' },
                    { value: ACHIEVEMENT_TALLY.trophies, label: 'Trophies' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className={`relative overflow-hidden rounded-xl border px-3 py-2.5 text-center ${t.sidebarCard}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-5 top-0 h-[2px] rounded-b ${t.accentBar}`}
                      />
                      <p className={`font-display tabular-nums text-2xl font-extrabold leading-none ${t.sidebarText}`}>
                        {stat.value}
                      </p>
                      <p className={`mt-1.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase ${t.sidebarMuted}`}>
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className={`mt-2.5 text-center text-[10.5px] italic ${t.accent}`}>
                  {uploadedCertCount} uploaded online · Still counting...
                </p>
              </div>

              {/* Contact — Live Synced from CONTACT_INFO & SOCIAL_LINKS */}
              <div className="mt-7 cv-avoid-break">
                <SidebarHeading text="Contact" className={t.sidebarHeading} ruleClass={t.sidebarRule} barClass={t.accentBar} />
                <ul className="mt-3.5 space-y-2.5 text-[12px]">
                  <li className="flex items-start gap-2.5">
                    <MapPin className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${t.accent}`} />
                    <span className={t.sidebarText}>{CV_META.location}</span>
                  </li>
                  <li>
                    <a
                      href={`tel:${CONTACT_INFO.phone}`}
                      className={`flex items-start gap-2.5 transition-colors hover:text-[#f97316] ${t.sidebarText}`}
                    >
                      <Phone className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${t.accent}`} />
                      <span>{CV_META.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className={`flex items-start gap-2.5 break-all transition-colors hover:text-[#f97316] ${t.sidebarText}`}
                    >
                      <Mail className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${t.accent}`} />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={CV_META.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-start gap-2.5 break-all transition-colors hover:text-[#f97316] ${t.sidebarText}`}
                    >
                      <Globe className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${t.accent}`} />
                      <span>{CV_META.websiteDisplay}</span>
                    </a>
                  </li>
                </ul>

                <div className={`mt-3.5 flex flex-wrap gap-2 border-t pt-3.5 ${t.sidebarRule}`}>
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition-colors hover:border-[#f97316] hover:text-[#fb923c] ${t.sidebarCard} ${t.sidebarText}`}
                    >
                      <span className={t.accent}>{renderSocialIcon(s.name)}</span>
                      <span>{s.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="mt-7 cv-avoid-break">
                <SidebarHeading text="Languages" className={t.sidebarHeading} ruleClass={t.sidebarRule} barClass={t.accentBar} />
                <div className="mt-3.5 space-y-3">
                  {CV_LANGUAGES.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-baseline justify-between text-[11.5px]">
                        <span className={`font-bold ${t.sidebarText}`}>{lang.name}</span>
                        <span className={`text-[10px] font-medium uppercase tracking-wider ${t.sidebarMuted}`}>
                          {lang.level}
                        </span>
                      </div>
                      <div className={`mt-1.5 h-1.5 overflow-hidden rounded-full ${t.track}`}>
                        <div
                          className={`h-full rounded-full ${t.barFill}`}
                          style={{ width: `${lang.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Global Exposure — Live Synced from TRAVEL_STOPS */}
              <div className="mt-7 cv-avoid-break">
                <SidebarHeading text="Global Exposure" className={t.sidebarHeading} ruleClass={t.sidebarRule} barClass={t.accentBar} />
                <div className="mt-3.5 space-y-3.5">
                  {globalExposure.map((stop) => (
                    <div key={stop.id} className="flex items-start gap-2.5">
                      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${t.accentBar}`} />
                      <div>
                        <p className={`text-[12px] font-bold ${t.sidebarText}`}>
                          {stop.country}{' '}
                          <span className={`font-medium ${t.accent}`}>· {stop.yearLabel}</span>
                        </p>
                        <p className={`mt-0.5 text-[10.5px] leading-snug ${t.sidebarMuted}`}>
                          {stop.city}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Benchmarks */}
              <div className={`mt-7 overflow-hidden rounded-xl border p-3.5 cv-avoid-break ${t.sidebarCard}`}>
                <p className={`text-[9.5px] font-bold tracking-[0.14em] uppercase ${t.accent}`}>
                  Key Benchmarks
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {topBenchmarks.map((item) => (
                    <li key={`${item.year}-${item.label}`} className="flex items-baseline gap-2.5 text-[11px]">
                      <span className={`tabular-nums text-[10px] font-bold ${t.accent}`}>
                        {item.year}
                      </span>
                      <span className={t.sidebarText}>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Competencies — Live Synced from SKILLS */}
              <div className="mt-7 cv-avoid-break">
                <SidebarHeading text="Core Competencies" className={t.sidebarHeading} ruleClass={t.sidebarRule} barClass={t.accentBar} />
                <div className="mt-3.5 space-y-2.5">
                  {SKILLS.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex items-baseline justify-between gap-2 text-[11px]">
                        <span className={`truncate font-medium ${t.sidebarText}`}>
                          {skill.name}
                        </span>
                        <span className={`tabular-nums shrink-0 text-[9.5px] font-semibold ${t.accent}`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className={`mt-1 h-1.5 overflow-hidden rounded-full ${t.track}`}>
                        <div
                          className={`h-full rounded-full ${t.barFill}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wall Magazine Highlight Card — Live Synced from SKILLS['editorial'] */}
              {editorialSkill && (
                <div className={`mt-7 overflow-hidden rounded-xl border p-3.5 cv-avoid-break ${t.sidebarCard}`}>
                  <p className={`text-[9.5px] font-bold tracking-[0.14em] uppercase ${t.accent}`}>
                    Wall Magazine Record
                  </p>
                  <div className="mt-2.5 space-y-1.5 text-[11.5px]">
                    <div className="flex items-baseline gap-2">
                      <span className={`font-display font-extrabold ${t.accent}`}>3×</span>
                      <span className={t.sidebarText}>District Champion (1st)</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className={`font-display font-extrabold ${t.accent}`}>2×</span>
                      <span className={t.sidebarText}>1st Runner-Up (2nd)</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className={`font-display font-extrabold ${t.accent}`}>2×</span>
                      <span className={t.sidebarText}>2nd Runner-Up (3rd)</span>
                    </div>
                  </div>
                  <p className={`mt-2 text-[9.5px] ${t.sidebarDim}`}>
                    7× District Podiums · {editorialSkill.focusLabel}
                  </p>
                </div>
              )}

              {/* Discipline Medal Totals — Live Synced from MEDAL_BREAKDOWN */}
              <div className="mt-7 cv-avoid-break">
                <SidebarHeading text="Medal Totals" className={t.sidebarHeading} ruleClass={t.sidebarRule} barClass={t.accentBar} />
                <ul className={`mt-3 divide-y text-[11px] ${t.sidebarRule}`}>
                  {MEDAL_BREAKDOWN.map((group) => (
                    <li key={group.category} className="flex items-center justify-between gap-2 py-2">
                      <span className={t.sidebarText}>{group.category}</span>
                      <span className={`tabular-nums shrink-0 text-[10px] font-bold ${t.accent}`}>
                        {group.count}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* ===================== RIGHT MAIN EDITORIAL COLUMN ===================== */}
            <div className={`px-6 py-7 sm:px-9 sm:py-9 print:px-7 print:py-6 ${t.mainBg}`}>
              {/* Editorial Masthead — ZERO "Portfolio Archive" wording inside CV */}
              <header className="cv-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={`text-[10.5px] font-bold tracking-[0.2em] uppercase ${t.accent}`}>
                    {CV_META.eyebrow} · {CV_META.location}
                  </p>
                  <p className={`tabular-nums text-[10px] font-semibold tracking-[0.14em] uppercase ${t.muted}`}>
                    Verified Profile · {TIMELINE[0]?.year ?? '2026'}
                  </p>
                </div>

                <h1 className={`mt-2.5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl print:text-[34px] ${t.heading}`}>
                  {CV_META.fullName.toUpperCase()}
                </h1>

                <div className="mt-3 flex items-center gap-2">
                  <span className={`h-[3px] w-12 rounded-full ${t.accentBar}`} />
                  <span className={`h-[2px] w-4 rounded-full opacity-55 ${t.accentBar}`} />
                </div>

                <p className={`mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium sm:text-sm ${t.muted}`}>
                  {CV_META.tagline.map((item, idx) => (
                    <React.Fragment key={item}>
                      {idx > 0 && <span className={t.accent}>·</span>}
                      <span className={idx === 0 ? `font-bold ${t.heading}` : undefined}>
                        {item}
                      </span>
                    </React.Fragment>
                  ))}
                </p>

                {/* Highlight Banner */}
                <div className={`mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border-l-[3px] border px-4 py-2.5 ${t.accentSoft}`}>
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] uppercase ${t.accent}`}>
                    <Trophy className="h-3.5 w-3.5" />
                    {CV_META.featuredBannerLabel}
                  </span>
                  <span className={`text-xs font-bold sm:text-[13px] ${t.heading}`}>
                    {CV_META.featuredBannerTitle}
                  </span>
                  <span className={`text-[11px] sm:text-xs ${t.body}`}>
                    {CV_META.featuredBannerDetail}
                  </span>
                </div>
              </header>

              {/* Profile Summary */}
              <section className="mt-8 cv-avoid-break">
                <MainHeading icon={Sparkles} title="Profile" t={t} />
                <p className={`mt-3 text-[13px] leading-relaxed sm:text-[13.5px] ${t.body}`}>
                  {CV_META.profileSummary}{' '}
                  Currently holds a verified record of{' '}
                  <strong className={t.heading}>{ACHIEVEMENT_TALLY.certificates} certificates</strong>,{' '}
                  <strong className={t.heading}>{ACHIEVEMENT_TALLY.medals} medals</strong>,{' '}
                  <strong className={t.heading}>{ACHIEVEMENT_TALLY.crests} crests</strong>, and{' '}
                  <strong className={t.heading}>{ACHIEVEMENT_TALLY.trophies} trophies</strong>{' '}
                  (2013–2026).
                </p>
              </section>

              {/* Education — Live Merged with CV-Only HSC GPA 4.50 */}
              <section className="mt-8 cv-avoid-break">
                <MainHeading icon={GraduationCap} title="Education" rightTag="2013 – 2026" t={t} />
                <div className={`mt-4 space-y-4 border-l pl-5 ${t.rule}`}>
                  {mergedEducation.primary.map((edu) => (
                    <div key={edu.degree} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute top-1.5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-current ${t.accent} ${isLight ? 'bg-white' : 'bg-[#141210]'}`}
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className={`text-sm font-bold sm:text-[15px] ${t.heading}`}>
                          {edu.degree}
                        </h3>
                        <span className={`tabular-nums text-xs font-bold ${t.accent}`}>
                          {edu.gpa ?? edu.year}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs">
                        <span className={`italic ${t.muted}`}>{edu.institution}</span>
                        <span className={t.muted}>·</span>
                        <span className={`tabular-nums font-medium ${t.muted}`}>{edu.year}</span>
                      </div>
                      <p className={`mt-1.5 text-[12px] leading-relaxed ${t.body}`}>
                        {edu.note}
                      </p>
                    </div>
                  ))}
                </div>

                {mergedEducation.earlier.length > 0 && (
                  <div className={`mt-4 rounded-xl border-l-2 border px-4 py-2.5 ${t.softCard}`}>
                    <p className={`text-[9.5px] font-bold tracking-[0.14em] uppercase ${t.accent}`}>
                      Earlier Schooling
                    </p>
                    <p className={`mt-1 text-[11.5px] leading-relaxed ${t.body}`}>
                      {mergedEducation.earlier.map((e, i) => (
                        <React.Fragment key={e.institution}>
                          {i > 0 && <span className={`mx-2 ${t.muted}`}>·</span>}
                          <strong className={t.heading}>{e.institution}</strong>{' '}
                          <span className={t.muted}>({e.year})</span>
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                )}
              </section>

              {/* Leadership & Campus Roles (CV-only NDC clubs + ROBOVERSE) */}
              <section className="mt-8 cv-avoid-break">
                <MainHeading icon={Briefcase} title="Leadership & Campus Roles" t={t} />
                <div className="mt-4 space-y-3.5">
                  {CV_LEADERSHIP_ROLES.map((item) => (
                    <div
                      key={`${item.role}-${item.organization}`}
                      className={`flex flex-col gap-2 rounded-xl border p-3.5 sm:flex-row sm:items-start sm:gap-4 ${t.softCard}`}
                    >
                      <span
                        className={`inline-flex w-fit shrink-0 items-center rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${t.pillBg}`}
                      >
                        {item.period}
                      </span>
                      <div className="min-w-0">
                        <h3 className={`text-[13.5px] font-bold ${t.heading}`}>
                          {item.role}{' '}
                          <span className={`font-medium ${t.muted}`}>—</span>{' '}
                          <span className={`font-semibold italic ${t.accent}`}>
                            {item.organization}
                          </span>
                        </h3>
                        <p className={`mt-1 text-[12px] leading-relaxed ${t.body}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Full Live-Synced Achievement Log by Discipline */}
              <section className="mt-8">
                <MainHeading
                  icon={Award}
                  title="Achievements by Discipline"
                  rightTag="Auto-synced"
                  t={t}
                />
                <div className="mt-4 space-y-5">
                  {groupedAchievements.map((group) => {
                    const GroupIcon = group.icon;
                    return (
                      <div key={group.key} className="cv-avoid-break">
                        <div className={`mb-2 flex items-center gap-2 rounded-lg border-l-2 border px-3 py-1.5 ${t.softCard}`}>
                          <GroupIcon className={`h-3.5 w-3.5 ${t.accent}`} />
                          <h3 className={`text-[11px] font-bold tracking-[0.12em] uppercase ${t.accent}`}>
                            {group.title}
                          </h3>
                          <span className={`ml-auto tabular-nums text-[10px] font-semibold ${t.muted}`}>
                            {group.rows.length} entries
                          </span>
                        </div>
                        <ul className={`divide-y ${t.rule}`}>
                          {group.rows.map((row, idx) => (
                            <li
                              key={`${row.year}-${row.event}-${idx}`}
                              className={`flex items-start justify-between gap-3 px-2 py-2 transition-colors ${t.rowHover}`}
                            >
                              <div className="flex min-w-0 items-baseline gap-3">
                                <span className={`tabular-nums w-14 shrink-0 text-[10.5px] font-semibold ${t.muted}`}>
                                  {row.year}
                                </span>
                                <div className="min-w-0">
                                  <p className={`text-[12.5px] font-medium leading-snug ${t.heading}`}>
                                    {row.event}
                                  </p>
                                  <p className={`text-[10.5px] leading-snug ${t.muted}`}>
                                    {row.organization}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={`shrink-0 text-right text-[10.5px] font-bold whitespace-nowrap ${
                                  row.highlight ? t.badgeStrong : t.badgeNeutral
                                }`}
                              >
                                {row.result}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Academic Recognition & Scholarships — Live Synced from CERTIFICATES */}
              {scholarshipCerts.length > 0 && (
                <section className="mt-8 cv-avoid-break">
                  <MainHeading icon={Trophy} title="Academic Honors & Scholarships" t={t} />
                  <ul className={`mt-3 divide-y ${t.rule}`}>
                    {scholarshipCerts.map((cert) => (
                      <li key={cert.id} className="flex items-start justify-between gap-3 py-2.5">
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span className={`tabular-nums w-14 shrink-0 text-[10.5px] font-bold ${t.accent}`}>
                            {cert.year}
                          </span>
                          <div className="min-w-0">
                            <p className={`text-[12.5px] font-bold ${t.heading}`}>
                              {cert.title}{' '}
                              <span className={`font-normal italic ${t.muted}`}>
                                · {cert.organizer}
                              </span>
                            </p>
                            <p className={`mt-0.5 text-[11px] ${t.body}`}>{cert.shortNote}</p>
                          </div>
                        </div>
                        <span className={`shrink-0 text-[10.5px] font-bold whitespace-nowrap ${t.accent}`}>
                          {cert.result}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Verified Online Courses & Training — Live Synced from CERTIFICATES */}
              <section className="mt-8 cv-avoid-break">
                <MainHeading
                  icon={ShieldCheck}
                  title="Online Courses & Training Certifications"
                  rightTag="Verified"
                  t={t}
                />
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {onlineCerts.map((cert) => (
                    <div
                      key={cert.id}
                      className={`rounded-xl border px-3.5 py-3 ${t.softCard}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-[12px] font-bold leading-snug ${t.heading}`}>
                          {cert.title}
                        </p>
                        <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${t.accent}`} />
                      </div>
                      <p className={`mt-1 text-[10.5px] leading-snug ${t.muted}`}>
                        {cert.organizer} · {cert.dateLabel}
                      </p>
                      <p className={`mt-0.5 text-[10px] leading-snug ${t.body}`}>
                        {cert.shortNote}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Online Certificate Verification Strip — ZERO "Archive" word */}
              <section className={`mt-8 rounded-xl border-l-[3px] border p-4 cv-avoid-break ${t.accentSoft}`}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className={`text-[10px] font-extrabold tracking-[0.16em] uppercase ${t.accent}`}>
                      Verified Online Credentials · {uploadedCertCount} Certificates
                    </p>
                    <p className={`mt-1 text-[12px] leading-relaxed ${t.body}`}>
                      Open any section below to view original certificates, WRG 2026 medal, Education Board Champion crests, and showcases on{' '}
                      <a
                        href={CV_META.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`font-bold underline decoration-current/40 underline-offset-2 ${t.accent}`}
                      >
                        {CV_META.websiteDisplay}
                      </a>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSection('certificates')}
                    className={`cv-no-print inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${t.ghostBtn}`}
                  >
                    <span>Certificate Vault</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Compact Clickable Showcase Links (no embedded bulky photos!) */}
                <div className={`mt-3.5 flex flex-wrap gap-2 border-t pt-3 ${t.rule}`}>
                  {(
                    [
                      { id: 'robotics', label: 'WRG 2026 Medal' },
                      { id: 'crests', label: 'Education Board Crests' },
                      { id: 'medals', label: 'Medal Showcase' },
                      { id: 'crests', label: 'Crest & Trophy Cabinet', key: 'cabinet' },
                      { id: 'certificates', label: `All ${uploadedCertCount} Certificates` },
                      { id: 'journey', label: 'Achievement Journey' },
                      { id: 'skills', label: 'Skills & Expertise' },
                      { id: 'travel', label: 'World Tour' },
                    ] as Array<{ id: DetailPageId; label: string; key?: string }>
                  ).map((item) => (
                    <button
                      key={item.key ?? `${item.id}-${item.label}`}
                      type="button"
                      onClick={() => onOpenSection(item.id)}
                      className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-150 hover:-translate-y-0.5 hover:border-[#f97316] hover:text-[#fb923c] ${t.softCard} ${t.heading}`}
                    >
                      <span>{item.label}</span>
                      <ExternalLink className={`h-3 w-3 opacity-70 transition-opacity group-hover:opacity-100 ${t.accent}`} />
                    </button>
                  ))}
                </div>
              </section>

              {/* Name Verification Note placed cleanly right under Certificate Vault box */}
              <section className={`mt-3 rounded-xl border px-4 py-3 cv-avoid-break ${t.softCard}`}>
                <p className={`text-[9.5px] font-bold tracking-[0.14em] uppercase ${t.accent}`}>
                  Name Verification Note (N.B.)
                </p>
                <p className={`mt-1 text-[11px] italic leading-relaxed ${t.muted}`}>
                  {CERTIFICATE_NICKNAME_NOTE}
                </p>
              </section>

              {/* CV Footer Line */}
              <footer className={`mt-8 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[11px] ${t.rule} ${t.muted}`}>
                <span>
                  {CV_META.location} · {CV_META.websiteDisplay}
                </span>
                <span className="tabular-nums">
                  {CV_META.fullName} · Curriculum Vitae
                </span>
              </footer>
            </div>
          </div>
        </article>

        {/* Bottom Download Callout (hidden on print) */}
        <div className={`cv-no-print mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:px-6 ${t.toolbar}`}>
          <div className={`text-center sm:text-left ${t.toolbarSub}`}>
            <p className={`text-sm font-bold ${t.heading}`}>
              Need a {isLight ? 'Light' : 'Dark'} theme PDF copy?
            </p>
            <p className="mt-0.5 text-xs">
              Matches your active theme automatically and includes every latest certificate & medal update.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloadState === 'busy'}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#ea580c] px-6 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_26px_-8px_rgba(234,88,12,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c2410c] disabled:cursor-wait disabled:opacity-80"
          >
            {downloadState === 'done' ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Download it</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

interface SidebarHeadingProps {
  text: string;
  className: string;
  ruleClass: string;
  barClass: string;
}

const SidebarHeading: React.FC<SidebarHeadingProps> = ({
  text,
  className,
  ruleClass,
  barClass,
}) => (
  <div className={`border-b pb-1.5 ${ruleClass}`}>
    <div className="flex items-center gap-2">
      <span className={`h-1 w-2.5 rounded-full ${barClass}`} />
      <h2 className={`text-[10.5px] font-bold tracking-[0.16em] uppercase ${className}`}>
        {text}
      </h2>
    </div>
  </div>
);

interface MainHeadingProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  rightTag?: string;
  t: {
    heading: string;
    accent: string;
    accentBar: string;
    rule: string;
  };
}

const MainHeading: React.FC<MainHeadingProps> = ({ icon: Icon, title, rightTag, t }) => (
  <div className={`flex items-center justify-between gap-3 border-b pb-2 ${t.rule}`}>
    <div className="flex items-center gap-2.5">
      <span className={`h-4 w-[3px] rounded-full ${t.accentBar}`} />
      <Icon className={`h-4 w-4 ${t.accent}`} />
      <h2 className={`font-display text-sm font-extrabold tracking-[0.08em] uppercase sm:text-[15px] ${t.heading}`}>
        {title}
      </h2>
    </div>
    {rightTag && (
      <span className={`text-[9.5px] font-bold tracking-[0.14em] uppercase ${t.accent}`}>
        {rightTag}
      </span>
    )}
  </div>
);
