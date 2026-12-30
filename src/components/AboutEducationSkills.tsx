import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import {
  EDUCATION,
  SKILLS,
  type SkillCategory,
} from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface AboutEducationSkillsProps {
  onOpenDetail?: (id: DetailPageId) => void;
}

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'tech', label: 'Tech & Logic' },
  { id: 'communication', label: 'Communication' },
  { id: 'music', label: 'Music & Arts' },
  { id: 'safety', label: 'Safety & Civic' },
];

export const AboutEducationSkills: React.FC<AboutEducationSkillsProps> = ({
  onOpenDetail,
}) => {
  const [filter, setFilter] = useState<SkillCategory>('all');

  const filteredSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <>
      {/* About Me */}
      <section id="about" className="border-b border-[#1c202c] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  About Me
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                  Where curiosity meets craft.
                </h2>
                {onOpenDetail && (
                  <SeeDetailsButton
                    label="See in Details"
                    onClick={() => onOpenDetail('about')}
                    className="mt-5"
                  />
                )}
              </div>

              <div className="space-y-6 lg:col-span-7">
                <p className="text-base leading-relaxed text-[#c9cedb] sm:text-lg">
                  Since childhood I have been singing, writing essays and playing the
                  harmonium and tabla. Along the way, science fairs, math club and
                  robotics became a big part of my life.
                </p>

                <div className="grid gap-6 border-t border-[#232734] pt-6 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-[#f4f1ec]">
                      <Compass className="h-4 w-4 text-[#fb923c]" />
                      Future Direction
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#a6abb9]">
                      Continuing to build practical robotics innovations, represent
                      Bangladesh in international competitions, and pursue deeper study
                      in engineering and technology.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-[#f4f1ec]">
                      <Sparkles className="h-4 w-4 text-[#fb923c]" />
                      Creative Balance
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#a6abb9]">
                      Balancing technical problem-solving with Rabindra Sangeet, modern
                      song, essay writing, debate, chess, and speedcubing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="border-b border-[#1c202c] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  Academic Foundation
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl">
                  Education
                </h2>
                <p className="mt-1.5 text-sm text-[#9ca2b2]">
                  Ghatail, Rajbari &amp; Mymensingh, Bangladesh (2013–2026)
                </p>
              </div>
              {onOpenDetail && (
                <SeeDetailsButton
                  label="See in Details (Class by Class)"
                  onClick={() => onOpenDetail('education')}
                />
              )}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {EDUCATION.slice(0, 2).map((item) => (
                <article
                  key={item.institution}
                  className="group card-sheen relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0d0f15] p-7 transition-all duration-250 hover:-translate-y-1 hover:border-[#f97316]/75"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f97316]/70 to-transparent opacity-65 transition-opacity group-hover:opacity-100"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="tabular-nums font-display text-2xl font-extrabold text-[#fb923c]">
                        {item.year}
                      </span>
                      <GraduationCap className="h-5 w-5 text-[#787f91] transition-colors group-hover:text-[#fb923c]" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#f4f1ec]">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#d4d8e3]">
                      {item.degree}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#1e222e] pt-4 text-sm leading-relaxed text-[#a6abb9]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EDUCATION.slice(2).map((item) => (
                <article
                  key={item.institution}
                  className="group card-sheen relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#2a221d] bg-gradient-to-b from-[#14110f] via-[#0e1016] to-[#0c0e13] p-6 transition-all duration-250 hover:-translate-y-1 hover:border-[#f97316]/65"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#d9823c]/60 to-transparent opacity-55 transition-opacity group-hover:opacity-100"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="tabular-nums font-display text-lg font-extrabold text-[#fb923c]">
                        {item.year}
                      </span>
                      <GraduationCap className="h-4 w-4 text-[#787f91] transition-colors group-hover:text-[#fb923c]" />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#f4f1ec]">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#d4d8e3]">
                      {item.degree}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#1e222e] pt-3 text-xs leading-relaxed text-[#a6abb9]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Skills with topic emojis riding progress bars & per-skill See Details button */}
          <div id="skills" className="scroll-mt-24 pt-20">
            <Reveal delayMs={100}>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                    Disciplines &amp; Strengths
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl">
                    Skills{' '}
                    <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                      &amp; Expertise
                    </span>
                  </h2>
                  <p className="mt-2 text-sm text-[#a6abb9]">
                    Synthesized from verified awards, competitions &amp; certificates (2013–2026)
                  </p>
                  {onOpenDetail && (
                    <SeeDetailsButton
                      label="See Full Skills Overview"
                      onClick={() => onOpenDetail('skills')}
                      className="mt-4"
                    />
                  )}
                </div>

                {/* Filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter skills"
                  className="flex flex-wrap gap-2"
                >
                  {SKILL_FILTERS.map((tab) => {
                    const active = filter === tab.id;
                    const count =
                      tab.id === 'all'
                        ? SKILLS.length
                        : SKILLS.filter((s) => s.category === tab.id).length;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(tab.id)}
                        className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                          active
                            ? 'bg-[#f97316] text-[#140b05] shadow-[0_6px_18px_-8px_rgba(249,115,22,0.6)]'
                            : 'border border-[#2f2620] bg-[#121114] text-[#b4b9c7] hover:border-[#f97316]/60 hover:text-[#f4f1ec]'
                        }`}
                      >
                        {tab.label} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSkills.map((skill) => (
                  <article
                    key={skill.id}
                    className="group card-sheen relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#16120e] via-[#101218] to-[#0c0e13] p-6 transition-all duration-250 hover:-translate-y-1 hover:border-[#f97316]/75"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f97316]/70 to-transparent opacity-55 transition-opacity group-hover:opacity-100"
                    />
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#f4f1ec]">
                            {skill.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#9ca2b2]">
                            {skill.categoryLabel} ·{' '}
                            <span className="font-semibold text-[#fb923c]">
                              {skill.focusLabel}
                            </span>
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3a2a1e] bg-[#171310] text-lg transition-transform duration-200 group-hover:scale-110 group-hover:border-[#f97316]/70"
                        >
                          {skill.emoji}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                        {skill.summary}
                      </p>
                    </div>

                    {/* Progress bar with topic emoji riding cleanly at progress tip */}
                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-[#8d94a6]">
                        <span>Verified strength</span>
                        <span className="tabular-nums text-[#d4d8e3]">{skill.level}%</span>
                      </div>
                      <div className="relative flex h-6 items-center">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#1d212c]">
                          <div
                            className="h-full origin-left rounded-full bg-gradient-to-r from-[#d9823c] via-[#f97316] to-[#fb923c] transition-transform duration-500 ease-out"
                            style={{ transform: `scaleX(${skill.level / 100})` }}
                          />
                        </div>
                        <span
                          aria-hidden="true"
                          title={skill.name}
                          className="pointer-events-none absolute top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fb923c]/75 bg-[#121014] text-sm shadow-[0_0_12px_rgba(249,115,22,0.55)] transition-transform duration-300 group-hover:scale-115"
                          style={{ left: `clamp(14px, ${skill.level}%, calc(100% - 14px))` }}
                        >
                          {skill.emoji}
                        </span>
                      </div>

                      {onOpenDetail && (
                        <button
                          type="button"
                          onClick={() => onOpenDetail(`skill:${skill.id}`)}
                          className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#3a2a1e] bg-[#14110f] px-3.5 py-2 text-xs font-semibold text-[#f4f1ec] transition-all duration-150 hover:border-[#f97316] hover:bg-[#1e1510] hover:text-[#fb923c]"
                        >
                          See Details
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
