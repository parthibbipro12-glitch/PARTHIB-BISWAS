import React, { useState } from 'react';
import { TIMELINE, type TimelineCategory } from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface AchievementTimelineProps {
  onOpenDetail?: (id: DetailPageId) => void;
}

const TIMELINE_FILTERS: { id: TimelineCategory; label: string }[] = [
  { id: 'all', label: 'All Years' },
  { id: 'tech', label: 'Robotics & Tech' },
  { id: 'cultural', label: 'Music & Arts' },
  { id: 'academic', label: 'Academic & Games' },
];

export const AchievementTimeline: React.FC<AchievementTimelineProps> = ({
  onOpenDetail,
}) => {
  const [category, setCategory] = useState<TimelineCategory>('all');

  const filteredTimeline = TIMELINE.map((yearBlock) => ({
    ...yearBlock,
    groups: yearBlock.groups
      .map((group) => ({
        ...group,
        entries:
          category === 'all'
            ? group.entries
            : group.entries.filter((entry) => entry.category === category),
      }))
      .filter((group) => group.entries.length > 0),
  })).filter((yearBlock) => yearBlock.groups.length > 0);

  return (
    <section id="achievements" className="border-b border-[#1c202c] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                Achievement Timeline
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                My{' '}
                <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                  Journey
                </span>
              </h2>
              {onOpenDetail && (
                <SeeDetailsButton
                  label="See Searchable Journey Details"
                  onClick={() => onOpenDetail('journey')}
                  className="mt-4"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter achievements"
              className="flex flex-wrap gap-2"
            >
              {TIMELINE_FILTERS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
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
        </Reveal>

        {/* Chronological timeline rows with subtle horizontal hairline dividers */}
        <div className="mt-12 divide-y divide-[#1f2430] border-t border-b border-[#1f2430]">
          {filteredTimeline.map((block) => (
            <Reveal key={block.year}>
              <div className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
                {/* Year marker */}
                <div className="flex items-start gap-3 md:col-span-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#f97316]"
                  />
                  <h3 className="tabular-nums font-display text-2xl font-extrabold text-[#f4f1ec] sm:text-3xl">
                    {block.year}
                  </h3>
                </div>

                {/* Competition groups */}
                <div className="space-y-7 md:col-span-9">
                  {block.groups.map((group) => (
                    <div key={group.organization}>
                      <h4 className="text-sm font-bold tracking-wide text-[#d4d8e3] uppercase">
                        {group.organization}
                      </h4>

                      <ul className="mt-3 divide-y divide-[#1b1f2a]">
                        {group.entries.map((entry) => (
                          <li
                            key={`${group.organization}-${entry.event}`}
                            className="flex items-baseline justify-between gap-4 py-3"
                          >
                            <span className="text-sm text-[#c4cad8] sm:text-base">
                              {entry.event}
                            </span>
                            <span className="tabular-nums shrink-0 text-sm font-bold text-[#fb923c]">
                              {entry.result}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-sm text-[#9ca2b2]">
          District competitions: 1st and 2nd places across cultural, literary, and
          academic categories.
        </p>
      </div>
    </section>
  );
};
