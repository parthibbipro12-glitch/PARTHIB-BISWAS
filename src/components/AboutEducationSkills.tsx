import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Cpu,
  GraduationCap,
  Music2,
  Sparkles,
} from 'lucide-react';
import {
  EDUCATION,
  SKILLS,
  type SkillCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'tech', label: 'Tech & Logic' },
  { id: 'music', label: 'Music & Arts' },
  { id: 'communication', label: 'Communication' },
];

export const AboutEducationSkills: React.FC = () => {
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

      {/* Education & Skills */}
      <section id="skills" className="border-b border-[#1c202c] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Education Cards */}
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  Academic Foundation
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl">
                  Education
                </h2>
              </div>
              <p className="text-sm text-[#9ca2b2]">Ghatail, Rajbari &amp; Mymensingh, Bangladesh</p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {EDUCATION.slice(0, 2).map((item) => (
                <article
                  key={item.institution}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#232734] bg-[#101218] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/50"
                >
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
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#232734] bg-[#0e1016] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/45"
                >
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

          {/* Skills with category filter & progress bars */}
          <Reveal delayMs={100} className="mt-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  Disciplines &amp; Strengths
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl">
                  Skills
                </h2>
              </div>

              {/* Filter tabs */}
              <div
                role="tablist"
                aria-label="Filter skills"
                className="flex flex-wrap gap-2"
              >
                {SKILL_FILTERS.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                        active
                          ? 'bg-[#f97316] text-[#140b05]'
                          : 'border border-[#262b39] bg-[#111319] text-[#b4b9c7] hover:border-[#f97316]/60 hover:text-[#f4f1ec]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => {
                const Icon =
                  skill.category === 'tech'
                    ? Cpu
                    : skill.category === 'music'
                    ? Music2
                    : BookOpen;

                return (
                  <article
                    key={skill.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#232734] bg-[#101218] p-6 transition-colors duration-200 hover:border-[#323748]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#f4f1ec]">
                            {skill.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#9ca2b2]">
                            {skill.categoryLabel} ·{' '}
                            <span className="text-[#fb923c]">{skill.focusLabel}</span>
                          </p>
                        </div>
                        <Icon className="h-4 w-4 shrink-0 text-[#787f91]" />
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                        {skill.summary}
                      </p>
                    </div>

                    {/* Progress bar using compositor scaleX */}
                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[#8d94a6]">
                        <span>Focus depth</span>
                        <span className="tabular-nums text-[#d4d8e3]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1d212c]">
                        <div
                          className="h-full origin-left rounded-full bg-gradient-to-r from-[#d9823c] via-[#f97316] to-[#fb923c] transition-transform duration-500 ease-out"
                          style={{ transform: `scaleX(${skill.level / 100})` }}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
