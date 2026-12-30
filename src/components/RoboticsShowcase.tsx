import React, { useState } from 'react';
import { Award, Calendar, MapPin, Users, ZoomIn } from 'lucide-react';
import {
  ASSETS,
  ROBOTICS_HIGHLIGHTS,
  WRG_CERTIFICATES,
} from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface RoboticsShowcaseProps {
  onOpenMedal: () => void;
  onSelectCertificates: (items: LightboxItem[], index: number) => void;
  onOpenDetail?: (id: DetailPageId) => void;
}

export const RoboticsShowcase: React.FC<RoboticsShowcaseProps> = ({
  onOpenMedal,
  onSelectCertificates,
  onOpenDetail,
}) => {
  const [imgError, setImgError] = useState(false);
  const [brokenCerts, setBrokenCerts] = useState<Record<string, boolean>>({});

  return (
    <section id="wrg" className="border-b border-[#1c202c] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                Robotics Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                World Robot Games{' '}
                <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                  2026
                </span>
              </h2>
            </div>
            {onOpenDetail && (
              <SeeDetailsButton
                label="See WRG Case Study"
                onClick={() => onOpenDetail('robotics')}
              />
            )}
          </div>
        </Reveal>

        {/* Featured Cropped Bronze Medal Showcase */}
        <Reveal delayMs={80}>
          <div className="mt-10 grid items-center gap-10 overflow-hidden rounded-3xl border border-[#3d2b1e] bg-gradient-to-br from-[#17120e] via-[#101218] to-[#0d0f15] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Circular Cropped Medal with Unclipped Responsive Orbital Rings */}
            <div className="flex flex-col items-center justify-center py-6 px-4 sm:py-8 lg:col-span-5 lg:py-4">
              <div className="relative flex items-center justify-center p-7 sm:p-9 lg:p-10">
                {/* Inner rotating dashed orbital ring with glowing node */}
                <span
                  aria-hidden="true"
                  className="animate-slow-spin pointer-events-none absolute inset-2.5 rounded-full border border-dashed border-[#fb923c]/45 sm:inset-3"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#fb923c] shadow-[0_0_12px_rgba(249,115,22,0.95)]" />
                </span>

                {/* Outer counter-rotating precision arc ring */}
                <span
                  aria-hidden="true"
                  className="animate-slow-spin-reverse pointer-events-none absolute inset-0 rounded-full border border-[#d9823c]/20 border-t-[#fb923c]/80 border-r-[#f97316]/35"
                >
                  <span className="absolute right-3 bottom-3 h-1.5 w-1.5 rounded-full bg-[#fdba74] shadow-[0_0_8px_rgba(253,186,116,0.9)] sm:right-5 sm:bottom-5" />
                </span>

                <div
                  aria-hidden="true"
                  className="animate-aura-breath pointer-events-none absolute inset-4 rounded-full bg-[#f97316]/24 blur-2xl"
                />

                <button
                  type="button"
                  onClick={onOpenMedal}
                  aria-label="Inspect World Robot Games 2026 Bronze Medal"
                  className="group relative cursor-zoom-in rounded-full focus:ring-2 focus:ring-[#f97316] focus:ring-offset-4 focus:ring-offset-[#101218] focus:outline-none"
                >
                  <div className="relative rounded-full bg-gradient-to-br from-[#fdba74] via-[#d9823c] to-[#5a3216] p-[3px] shadow-[0_24px_65px_-16px_rgba(249,115,22,0.48)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.02]">
                    <div className="rounded-full border border-[#d9823c]/35 bg-[#0b0c10] p-2 sm:p-2.5 lg:p-3">
                      <div className="relative aspect-square w-[184px] overflow-hidden rounded-full border border-[#fb923c]/35 bg-[#0b0c10] sm:w-[238px] lg:w-[272px]">
                        {!imgError ? (
                          <img
                            src={ASSETS.bronzeMedal}
                            alt="Cropped World Robot Games 2026 Japan Bronze Medal disc won by Parthib Biswas"
                            referrerPolicy="no-referrer"
                            onError={() => setImgError(true)}
                            className="h-full w-full scale-[1.035] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                            <Award className="h-12 w-12 text-[#d9823c]" />
                            <p className="mt-3 font-display text-lg font-bold text-[#f4f1ec]">
                              Bronze Medal
                            </p>
                            <p className="text-xs text-[#a6abb9]">WRG Japan 2026</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenMedal}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#fb923c] transition-colors hover:text-[#fdba74]"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                Inspect medal closer
              </button>
            </div>

            {/* Medal Details */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#fb923c] uppercase">
                International Achievement · Second Runner-Up
              </p>

              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#f4f1ec] sm:text-3xl lg:text-4xl">
                Bronze Medal — Innovation Senior
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#c9cedb]">
                Competed for Bangladesh at the World Robot Games Japan 2026 with{' '}
                <strong className="font-semibold text-[#f4f1ec]">Team CARE</strong>,
                representing{' '}
                <strong className="font-semibold text-[#f4f1ec]">
                  Notre Dame College
                </strong>
                . Awarded the Bronze Medal (Second Runner-Up) in the Innovation Senior
                category.
              </p>

              <dl className="mt-8 grid gap-5 border-t border-[#2d241e] pt-6 sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-[#9ca2b2]">
                    <Users className="h-3.5 w-3.5 text-[#fb923c]" />
                    Team
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#f4f1ec]">Team CARE</dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-[#9ca2b2]">
                    <Calendar className="h-3.5 w-3.5 text-[#fb923c]" />
                    Dates
                  </dt>
                  <dd className="tabular-nums mt-1 text-sm font-bold text-[#f4f1ec]">
                    16–19 Nov 2026
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-[#9ca2b2]">
                    <MapPin className="h-3.5 w-3.5 text-[#fb923c]" />
                    Venue
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#f4f1ec]">
                    Chibagin Arena, Chiba, Japan
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Separate Box for World Robot Games 2026 Official Certificates */}
        <Reveal delayMs={110} className="mt-8">
          <div className="rounded-3xl border border-[#3d2b1e]/90 bg-gradient-to-b from-[#131110] to-[#0d0f15] p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#fb923c] uppercase">
                  Official Recognition
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#f4f1ec] sm:text-2xl">
                  World Robot Games 2026 Certificates
                </h3>
              </div>
              <p className="text-xs text-[#9ca2b2]">Click either certificate to enlarge</p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {WRG_CERTIFICATES.map((cert, index) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectCertificates(WRG_CERTIFICATES, index)}
                  aria-label={`Enlarge ${cert.title}`}
                  className="group flex h-full w-full cursor-zoom-in flex-col rounded-2xl border border-[#d9823c]/50 bg-gradient-to-b from-[#17120e] via-[#11131a] to-[#0d0f15] p-2.5 text-left shadow-[0_16px_42px_-22px_rgba(249,115,22,0.34)] transition-all duration-250 hover:-translate-y-1 hover:border-[#f97316] focus:ring-2 focus:ring-[#f97316] focus:outline-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#fb923c]/35 bg-[#0b0c10] p-1.5 transition-colors duration-250 group-hover:border-[#fb923c]/70">
                    {!brokenCerts[cert.id] ? (
                      <img
                        src={cert.src}
                        alt={cert.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenCerts((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full rounded-[6px] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <Award className="h-9 w-9 text-[#fb923c]" />
                        <span className="mt-2 text-xs font-semibold text-[#f4f1ec]">
                          {cert.title}
                        </span>
                      </div>
                    )}

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-[#d9823c]/40 bg-[#0a0b0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f4f1ec] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c] group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      Zoom
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-2 pt-3.5 pb-2">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#fb923c]">
                        <span>{cert.result}</span>
                        <span className="mx-1.5 text-[#5c4a3c]">·</span>
                        <span className="tabular-nums text-[#d9a87e]">{cert.dateLabel}</span>
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#f4f1ec]">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#9ca2b2]">
                        {cert.organizer}
                      </p>
                    </div>
                    <p className="mt-2.5 border-t border-[#261f1a] pt-2.5 text-xs leading-relaxed text-[#a6abb9]">
                      {cert.shortNote}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Robotics & Tech Competitions Grid */}
        <Reveal delayMs={140} className="mt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-xl font-bold text-[#f4f1ec] sm:text-2xl">
              Robotics, Tech &amp; Science Highlights
            </h3>
            <p className="text-xs text-[#9ca2b2]">
              From school science fairs to the international stage
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ROBOTICS_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#232734] bg-[#101218] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="tabular-nums font-semibold text-[#fb923c]">
                      {item.year}
                    </span>
                    <span className="font-semibold text-[#d4d8e3]">{item.result}</span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-[#f4f1ec]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#8d94a6]">
                    {item.event}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#a6abb9]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
