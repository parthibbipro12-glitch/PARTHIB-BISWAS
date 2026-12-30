import React, { useState } from 'react';
import { Award, Trophy, ZoomIn } from 'lucide-react';
import {
  BOARD_CHAMPIONS_DUAL_ITEM,
  BOARD_CREST_DETAILS,
  CREST_CORNER_ITEM,
  MAJOR_CREST_HIGHLIGHTS,
  MEDAL_CORNER_ITEM,
  NOTABLE_MEDALS_EXPLAINED,
} from '../data/portfolioData';
import { AnimatedFrame } from './AnimatedFrame';
import type { DetailPageId } from './DetailPageView';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface MedalsCrestsSectionProps {
  onSelectItems: (items: LightboxItem[], index: number) => void;
  onOpenDetail?: (id: DetailPageId) => void;
}

const ALL_SHOWCASE_ITEMS: LightboxItem[] = [
  MEDAL_CORNER_ITEM,
  BOARD_CHAMPIONS_DUAL_ITEM,
  CREST_CORNER_ITEM,
];

export const MedalsCrestsSection: React.FC<MedalsCrestsSectionProps> = ({
  onSelectItems,
  onOpenDetail,
}) => {
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* Medal Corner — Crisp HD, glare cropped, animated running bronze strip frame */}
      <section
        id="medals"
        className="scroll-mt-20 border-b border-[#1c202c] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  {MEDAL_CORNER_ITEM.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                  {MEDAL_CORNER_ITEM.heading}{' '}
                  <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                    {MEDAL_CORNER_ITEM.highlight}
                  </span>
                </h2>
                <p className="mt-1.5 text-sm text-[#a6abb9]">{MEDAL_CORNER_ITEM.subtitle}</p>
              </div>
              {onOpenDetail && (
                <SeeDetailsButton
                  label="See in Details"
                  onClick={() => onOpenDetail('medals')}
                />
              )}
            </div>
          </Reveal>

          <Reveal delayMs={80} className="mt-10">
            <AnimatedFrame
              rx={2.8}
              ry={4.0}
              durationSec={6.2}
              className="rounded-[26px] shadow-[0_28px_72px_-26px_rgba(249,115,22,0.38)]"
              innerClassName="rounded-[24px] bg-gradient-to-b from-[#18130e] via-[#11131a] to-[#0d0f15]"
            >
              <button
                type="button"
                onClick={() => onSelectItems(ALL_SHOWCASE_ITEMS, 0)}
                aria-label={`Enlarge ${MEDAL_CORNER_ITEM.title}`}
                className="group flex w-full cursor-zoom-in flex-col rounded-[24px] p-3 text-left transition-colors focus:ring-2 focus:ring-[#f97316] focus:outline-none sm:p-4"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#fb923c]/35 bg-[#0b0c10] p-1.5 transition-colors duration-250 group-hover:border-[#fb923c]/75 sm:p-2">
                  {!broken[MEDAL_CORNER_ITEM.id] ? (
                    <img
                      src={MEDAL_CORNER_ITEM.src}
                      alt={MEDAL_CORNER_ITEM.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBroken((prev) => ({ ...prev, [MEDAL_CORNER_ITEM.id]: true }))
                      }
                      className="h-full w-full rounded-[10px] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Award className="h-10 w-10 text-[#fb923c]" />
                      <span className="mt-3 text-sm font-semibold text-[#f4f1ec]">
                        {MEDAL_CORNER_ITEM.title}
                      </span>
                    </div>
                  )}

                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#d9823c]/50 bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#f4f1ec] backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c]">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Click to zoom HD
                  </span>
                </div>

                <div className="flex flex-col gap-3 px-2 pt-5 pb-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-3">
                  <div className="max-w-3xl">
                    <p className="text-xs font-semibold tracking-wide text-[#fb923c]">
                      <span>{MEDAL_CORNER_ITEM.badge}</span>
                      <span className="mx-1.5 text-[#5c4a3c]">·</span>
                      <span className="tabular-nums text-[#d9a87e]">
                        {MEDAL_CORNER_ITEM.dateLabel}
                      </span>
                      <span className="mx-1.5 text-[#5c4a3c]">·</span>
                      <span className="text-[#9ca2b2]">{MEDAL_CORNER_ITEM.organizer}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#f4f1ec] sm:text-2xl">
                      {MEDAL_CORNER_ITEM.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a6abb9]">
                      {MEDAL_CORNER_ITEM.shortNote}
                    </p>
                  </div>
                </div>
              </button>
            </AnimatedFrame>

            {/* Concise highlights of notable individual medals directly under the HD frame */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {NOTABLE_MEDALS_EXPLAINED.slice(0, 6).map((m) => (
                <article
                  key={m.id}
                  className="rounded-2xl border border-[#2d231c] bg-gradient-to-b from-[#15110e] to-[#0e1016] p-4 transition-colors hover:border-[#d9823c]/65"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-[#fb923c]">
                      <span aria-hidden="true">{m.emoji}</span>
                      {m.award}
                    </span>
                    <span className="tabular-nums text-[#8d94a6]">{m.year}</span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-[#f4f1ec]">
                    {m.medalTitle}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#a6abb9]">{m.story}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Crest Corner — Unified Reflection-Free HD Dual Frame + Full HD Cabinet with Animated Strip Frames */}
      <section
        id="crests"
        className="scroll-mt-20 border-b border-[#1c202c] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  {CREST_CORNER_ITEM.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                  {CREST_CORNER_ITEM.heading}{' '}
                  <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                    {CREST_CORNER_ITEM.highlight}
                  </span>
                </h2>
                <p className="mt-1.5 text-sm text-[#a6abb9]">{CREST_CORNER_ITEM.subtitle}</p>
              </div>
              {onOpenDetail && (
                <SeeDetailsButton
                  label="See in Details"
                  onClick={() => onOpenDetail('crests')}
                />
              )}
            </div>
          </Reveal>

          {/* Special Highlight Block: BOTH Education Board Champion 2025 crests inside ONE reflection-free HD frame */}
          <Reveal delayMs={70} className="mt-10">
            <AnimatedFrame
              rx={2.8}
              ry={3.2}
              intensity="highlight"
              durationSec={5.4}
              dashLength={26}
              className="rounded-[26px] shadow-[0_30px_86px_-26px_rgba(249,115,22,0.5)]"
              innerClassName="overflow-hidden rounded-[24px] bg-gradient-to-b from-[#1a130c] via-[#101218] to-[#0b0d12] p-5 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[80%] -translate-x-1/2 rounded-full bg-[#f97316]/14 blur-[90px]"
              />

              <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="font-display text-2xl font-extrabold text-[#f4f1ec] sm:text-3xl">
                  Education Board Champion Crests{' '}
                  <span className="tabular-nums text-[#fb923c]">2025</span>
                </h3>
                <p className="text-xs font-medium text-[#d9a87e]">
                  Mymensingh Secondary &amp; Higher Secondary Education Board
                </p>
              </div>

              {/* Single Unified Straightened Front-Frame HD Showcase */}
              <button
                type="button"
                onClick={() => onSelectItems(ALL_SHOWCASE_ITEMS, 1)}
                aria-label="Enlarge both Education Board Champion 2025 crests"
                className="group card-sheen relative mt-6 block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#d9823c]/60 bg-[#08090c] p-2 text-left shadow-[0_24px_64px_-22px_rgba(249,115,22,0.4)] transition-all duration-300 hover:border-[#fb923c] focus:ring-2 focus:ring-[#f97316] focus:outline-none sm:p-2.5"
              >
                <div className="relative aspect-[1920/1120] w-full overflow-hidden rounded-xl border border-[#fb923c]/30 bg-[#08090c]">
                  {!broken[BOARD_CHAMPIONS_DUAL_ITEM.id] ? (
                    <img
                      src={BOARD_CHAMPIONS_DUAL_ITEM.src}
                      alt={BOARD_CHAMPIONS_DUAL_ITEM.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBroken((prev) => ({
                          ...prev,
                          [BOARD_CHAMPIONS_DUAL_ITEM.id]: true,
                        }))
                      }
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Trophy className="h-10 w-10 text-[#fb923c]" />
                      <span className="mt-2 text-sm font-semibold text-[#f4f1ec]">
                        {BOARD_CHAMPIONS_DUAL_ITEM.title}
                      </span>
                    </div>
                  )}

                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#d9823c]/50 bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#f4f1ec] backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c]">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Click to zoom HD
                  </span>
                </div>
              </button>

              {/* Structured Dual Explanations paired cleanly below the unified frame */}
              <div className="relative mt-6 grid gap-5 md:grid-cols-2">
                {BOARD_CREST_DETAILS.map((crest) => (
                  <div
                    key={crest.number}
                    className="rounded-2xl border border-[#32261d] bg-[#0e1016]/90 p-5 transition-colors hover:border-[#d9823c]/60"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#fb923c]">
                        {crest.badge} ·{' '}
                        <span className="text-[#d9a87e]">{crest.groupLabel}</span>
                      </span>
                      <span className="tabular-nums text-[#7c614c]">{crest.number}</span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#f4f1ec] sm:text-xl">
                      {crest.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#9ca2b2]">
                      {crest.organizer} ·{' '}
                      <span className="tabular-nums">{crest.dateLabel}</span>
                    </p>
                    <p className="mt-3 border-t border-[#261f1a] pt-3 text-xs leading-relaxed text-[#a6abb9]">
                      {crest.shortNote}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedFrame>
          </Reveal>

          {/* Full HD Crest & Trophy Showcase Cabinet with animated bronze strip */}
          <Reveal delayMs={120} className="mt-10">
            <AnimatedFrame
              rx={2.8}
              ry={3.8}
              durationSec={6.8}
              className="rounded-[26px] shadow-[0_24px_64px_-24px_rgba(249,115,22,0.34)]"
              innerClassName="rounded-[24px] bg-gradient-to-b from-[#16120e] via-[#11131a] to-[#0d0f15]"
            >
              <button
                type="button"
                onClick={() => onSelectItems(ALL_SHOWCASE_ITEMS, 2)}
                aria-label={`Enlarge ${CREST_CORNER_ITEM.title}`}
                className="group flex w-full cursor-zoom-in flex-col rounded-[24px] p-3 text-left focus:ring-2 focus:ring-[#f97316] focus:outline-none sm:p-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#fb923c]/30 bg-[#0b0c10] p-1.5 transition-colors duration-250 group-hover:border-[#fb923c]/70 sm:aspect-[16/11] sm:p-2">
                  {!broken[CREST_CORNER_ITEM.id] ? (
                    <img
                      src={CREST_CORNER_ITEM.src}
                      alt={CREST_CORNER_ITEM.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBroken((prev) => ({ ...prev, [CREST_CORNER_ITEM.id]: true }))
                      }
                      className="h-full w-full rounded-[10px] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Trophy className="h-10 w-10 text-[#fb923c]" />
                      <span className="mt-3 text-sm font-semibold text-[#f4f1ec]">
                        {CREST_CORNER_ITEM.title}
                      </span>
                    </div>
                  )}

                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#d9823c]/50 bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#f4f1ec] backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c]">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Click to zoom HD
                  </span>
                </div>

                <div className="flex flex-col gap-3 px-2 pt-5 pb-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-3">
                  <div className="max-w-3xl">
                    <p className="text-xs font-semibold tracking-wide text-[#fb923c]">
                      <span>{CREST_CORNER_ITEM.badge}</span>
                      <span className="mx-1.5 text-[#5c4a3c]">·</span>
                      <span className="tabular-nums text-[#d9a87e]">
                        {CREST_CORNER_ITEM.dateLabel}
                      </span>
                      <span className="mx-1.5 text-[#5c4a3c]">·</span>
                      <span className="text-[#9ca2b2]">{CREST_CORNER_ITEM.organizer}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#f4f1ec] sm:text-2xl">
                      {CREST_CORNER_ITEM.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a6abb9]">
                      {CREST_CORNER_ITEM.shortNote}
                    </p>
                  </div>
                </div>
              </button>
            </AnimatedFrame>

            {/* Quick snapshot of key crests housed in the HD cabinet */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MAJOR_CREST_HIGHLIGHTS.slice(0, 4).map((crest) => (
                <article
                  key={crest.title}
                  className="rounded-2xl border border-[#2c2520] bg-gradient-to-b from-[#15110e] to-[#0e1016] p-4 transition-colors hover:border-[#d9823c]/60"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="tabular-nums text-[#fb923c]">{crest.year}</span>
                    <Trophy className="h-3.5 w-3.5 text-[#d9823c]" />
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-[#f4f1ec]">
                    {crest.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#d9a87e]">{crest.result}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a6abb9]">{crest.note}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
