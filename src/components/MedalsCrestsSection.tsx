import React, { useState } from 'react';
import { Award, Trophy, ZoomIn } from 'lucide-react';
import {
  CREST_CORNER_ITEM,
  MEDAL_CORNER_ITEM,
  type CornerShowcaseItem,
} from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './Reveal';

interface MedalsCrestsSectionProps {
  onSelectItems: (items: LightboxItem[], index: number) => void;
}

const SHOWCASE_CORNERS: CornerShowcaseItem[] = [
  MEDAL_CORNER_ITEM,
  CREST_CORNER_ITEM,
];

interface CornerBlockProps {
  item: CornerShowcaseItem;
  sectionId: string;
  icon: React.ReactNode;
  onOpen: () => void;
  broken: boolean;
  onBroken: () => void;
}

const CornerBlock: React.FC<CornerBlockProps> = ({
  item,
  sectionId,
  icon,
  onOpen,
  broken,
  onBroken,
}) => (
  <section
    id={sectionId}
    className="scroll-mt-20 border-b border-[#1c202c] py-20 sm:py-24"
  >
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
              {item.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
              {item.heading}{' '}
              <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                {item.highlight}
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#a6abb9]">{item.subtitle}</p>
        </div>
      </Reveal>

      <Reveal delayMs={80} className="mt-10">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Enlarge ${item.title}`}
          className="group flex w-full cursor-zoom-in flex-col rounded-3xl border border-[#d9823c]/55 bg-gradient-to-b from-[#18130e] via-[#11131a] to-[#0d0f15] p-3 text-left shadow-[0_24px_64px_-26px_rgba(249,115,22,0.34)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#f97316] focus:ring-2 focus:ring-[#f97316] focus:outline-none sm:p-4"
        >
          {/* Double-matted themed showcase frame */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#fb923c]/35 bg-[#0b0c10] p-1.5 transition-colors duration-250 group-hover:border-[#fb923c]/75 sm:aspect-[16/11] sm:p-2">
            {!broken ? (
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                onError={onBroken}
                className="h-full w-full rounded-[10px] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                {icon}
                <span className="mt-3 text-sm font-semibold text-[#f4f1ec]">
                  {item.title}
                </span>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 bottom-2 h-24 rounded-b-[10px] bg-gradient-to-t from-[#0a0b0e]/60 via-transparent to-transparent"
            />

            <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#d9823c]/50 bg-[#0a0b0e]/88 px-3 py-1.5 text-xs font-semibold text-[#f4f1ec] backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c]">
              <ZoomIn className="h-3.5 w-3.5" />
              Click to zoom
            </span>
          </div>

          <div className="flex flex-col gap-3 px-2 pt-5 pb-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-3">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#fb923c]">
                <span>{item.badge}</span>
                <span className="mx-1.5 text-[#5c4a3c]">·</span>
                <span className="tabular-nums text-[#d9a87e]">
                  {item.dateLabel}
                </span>
                <span className="mx-1.5 text-[#5c4a3c]">·</span>
                <span className="text-[#9ca2b2]">{item.organizer}</span>
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#f4f1ec] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a6abb9]">
                {item.shortNote}
              </p>
            </div>
          </div>
        </button>
      </Reveal>
    </div>
  </section>
);

export const MedalsCrestsSection: React.FC<MedalsCrestsSectionProps> = ({
  onSelectItems,
}) => {
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  return (
    <>
      <CornerBlock
        sectionId="medals"
        item={MEDAL_CORNER_ITEM}
        icon={<Award className="h-10 w-10 text-[#fb923c]" />}
        onOpen={() => onSelectItems(SHOWCASE_CORNERS, 0)}
        broken={!!broken[MEDAL_CORNER_ITEM.id]}
        onBroken={() =>
          setBroken((prev) => ({ ...prev, [MEDAL_CORNER_ITEM.id]: true }))
        }
      />
      <CornerBlock
        sectionId="crests"
        item={CREST_CORNER_ITEM}
        icon={<Trophy className="h-10 w-10 text-[#fb923c]" />}
        onOpen={() => onSelectItems(SHOWCASE_CORNERS, 1)}
        broken={!!broken[CREST_CORNER_ITEM.id]}
        onBroken={() =>
          setBroken((prev) => ({ ...prev, [CREST_CORNER_ITEM.id]: true }))
        }
      />
    </>
  );
};
