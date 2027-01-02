import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, FileText, MapPin } from 'lucide-react';
import { ACHIEVEMENT_TALLY, ASSETS, HIGHLIGHTS, MARQUEE_ITEMS, ROLES } from '../data/portfolioData';

interface HeroProps {
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCv }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-0 sm:pt-28 lg:pt-32">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#f97316]/12 blur-[120px] sm:h-[520px] sm:w-[520px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[340px] w-[340px] rounded-full bg-[#d9823c]/8 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Mobile: Photo -> Name -> Role/Bio/CTAs. Desktop: Left (Name + Role/Bio/CTAs) | Right (Photo) */}
        <div className="grid gap-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-center lg:gap-x-12 lg:gap-y-0">
          {/* Block A: Eyebrow + Name (2nd on mobile right below photo, top-left on desktop) */}
          <div className="animate-fade-up order-2 flex flex-col items-center text-center lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:items-start lg:self-end lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-wider text-[#fb923c] uppercase sm:text-xs lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                Rajbari, Bangladesh
              </span>
              <span className="text-[#4a5064]">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#c8cdd9]">
                <Award className="h-3.5 w-3.5 text-[#fb923c]" />
                WRG 2026 Bronze Medalist
              </span>
            </div>

            <h1 className="mt-3 font-display text-[clamp(2.4rem,8vw,5.4rem)] leading-[0.98] font-extrabold tracking-tight text-[#f4f1ec] lg:mt-5">
              Parthib{' '}
              <span className="bg-gradient-to-r from-[#fb923c] via-[#f97316] to-[#d9823c] bg-clip-text text-transparent">
                Biswas
              </span>
            </h1>
          </div>

          {/* Block B: Studio portrait (1st on mobile so photo & name appear together above the fold, right column on desktop) */}
          <div className="animate-fade-up order-1 flex items-center justify-center [animation-delay:80ms] lg:order-none lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <div className="group relative w-full max-w-[235px] sm:max-w-[275px] lg:max-w-[395px]">
              {/* Subtle rotating orbital rings behind portrait */}
              <div
                aria-hidden="true"
                className="animate-slow-spin pointer-events-none absolute -inset-7 hidden rounded-full border border-dashed border-[#d9823c]/30 sm:block lg:-inset-9"
              >
                <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#fb923c] shadow-[0_0_12px_rgba(249,115,22,0.95)]" />
                <span className="absolute bottom-6 left-4 h-1.5 w-1.5 rounded-full bg-[#d9823c]" />
              </div>

              {/* Soft breathing warm bronze aura behind the frame */}
              <div
                aria-hidden="true"
                className="animate-aura-breath pointer-events-none absolute -inset-4 rounded-[38px] bg-radial from-[#f97316]/32 via-[#d9823c]/14 to-transparent blur-2xl"
              />

              {/* Crisp double-matted obsidian frame with running rectangular bronze strip */}
              <div className="relative rounded-[26px] p-[2px] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.92),0_0_44px_-18px_rgba(249,115,22,0.5)] lg:rounded-[30px]">
                {/* Running glowing rectangular bronze light strip */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-[1px] z-20 h-[calc(100%+2px)] w-[calc(100%+2px)] overflow-visible"
                >
                  <defs>
                    <linearGradient id="heroStripGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fdba74" />
                      <stop offset="50%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#d9823c" />
                    </linearGradient>
                  </defs>
                  {/* Faint base frame track */}
                  <rect
                    x="0.5"
                    y="0.5"
                    width="99"
                    height="99"
                    rx="7"
                    ry="5.5"
                    fill="none"
                    stroke="rgba(217,130,60,0.28)"
                    strokeWidth="0.65"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Traveling bright glowing strip */}
                  <rect
                    x="0.5"
                    y="0.5"
                    width="99"
                    height="99"
                    rx="7"
                    ry="5.5"
                    fill="none"
                    stroke="url(#heroStripGrad)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="24 76"
                    vectorEffect="non-scaling-stroke"
                    className="animate-rect-strip drop-shadow-[0_0_8px_rgba(249,115,22,0.95)]"
                  />
                  {/* Secondary trailing warm pulse */}
                  <rect
                    x="0.5"
                    y="0.5"
                    width="99"
                    height="99"
                    rx="7"
                    ry="5.5"
                    fill="none"
                    stroke="rgba(251,146,60,0.55)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="10 90"
                    strokeDashoffset="-50"
                    vectorEffect="non-scaling-stroke"
                    className="animate-rect-strip"
                  />
                </svg>

                {/* Inner dark obsidian double-matted frame */}
                <div className="relative z-10 overflow-hidden rounded-[24px] border border-[#2c221b] bg-gradient-to-b from-[#17120e] via-[#101218] to-[#0c0e13] p-2 lg:rounded-[28px] lg:p-2.5">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[16px] border border-[#d9823c]/30 bg-[#0c0e13] lg:rounded-[20px]">
                    {!imgError ? (
                      <img
                        src={ASSETS.profile}
                        alt="Parthib Biswas wearing his World Robot Games 2026 bronze medal in Japan"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <span className="font-display text-3xl font-extrabold text-[#fb923c]">
                          PB
                        </span>
                        <span className="mt-2 text-sm text-[#a6abb9]">
                          Parthib Biswas · Chiba, Japan
                        </span>
                      </div>
                    )}

                    {/* Delicate gold corner brackets */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 rounded-tl-[6px] border-t-2 border-l-2 border-[#fb923c]/75 lg:top-3 lg:left-3 lg:h-5 lg:w-5"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 rounded-tr-[6px] border-t-2 border-r-2 border-[#fb923c]/75 lg:top-3 lg:right-3 lg:h-5 lg:w-5"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 rounded-bl-[6px] border-b-2 border-l-2 border-[#fb923c]/65 lg:bottom-3 lg:left-3 lg:h-5 lg:w-5"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 h-4 w-4 rounded-br-[6px] border-r-2 border-b-2 border-[#fb923c]/65 lg:right-3 lg:bottom-3 lg:h-5 lg:w-5"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block C: Animated role, intro, and CTA buttons */}
          <div className="animate-fade-up order-3 flex flex-col items-center text-center [animation-delay:140ms] lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:text-left">
            <p className="flex flex-wrap items-baseline justify-center gap-2 text-lg font-medium text-[#d4d8e3] sm:text-2xl lg:mt-5 lg:justify-start">
              <span>I’m</span>
              <span
                key={roleIndex}
                className="animate-role-swap font-display font-bold text-[#fb923c]"
              >
                {ROLES[roleIndex]}
              </span>
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a6abb9] sm:text-base lg:mt-5 lg:text-lg">
              I am a student from Rajbari, Bangladesh. Music, writing, and building things
              are what I love. I won a bronze medal at the World Robot Games 2026 in Japan.
            </p>

            <div className="mt-7 flex flex-wrap items-start justify-center gap-3.5 sm:gap-4 lg:mt-8 lg:justify-start">
              <a
                href="#wrg"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 text-sm font-bold whitespace-nowrap text-[#140b05] shadow-[0_10px_30px_-10px_rgba(249,115,22,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fb923c]"
              >
                See my WRG medal
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <div className="flex flex-col items-stretch gap-2.5">
                <a
                  href="#skills"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#323748] bg-[#13151d] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#f4f1ec] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:text-[#fb923c]"
                >
                  See my skills
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-2xl border border-[#3a2a1e] bg-gradient-to-r from-[#17120e] via-[#101218] to-[#101218] px-4 py-2.5 text-left shadow-[0_10px_28px_-16px_rgba(249,115,22,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#f97316]/75 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#3a2a1e] bg-[#1e1510] text-[#fb923c] transition-colors group-hover:border-[#f97316]/70">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-bold text-[#f4f1ec] transition-colors group-hover:text-[#fb923c]">
                      See my CV
                    </span>
                    <span className="text-[10px] font-medium tracking-wider text-[#d9a87e]/85 uppercase">
                      Portfolio Archive
                    </span>
                  </span>
                  <ArrowUpRight className="ml-1 h-4 w-4 shrink-0 text-[#787f91] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#fb923c]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement tally box right above the Bronze highlights strip */}
        <div className="animate-fade-up relative mt-12 overflow-hidden rounded-2xl border border-[#32261d] bg-gradient-to-r from-[#17120e]/95 via-[#101218]/95 to-[#15110e]/95 px-5 pt-5 pb-3.5 shadow-[0_14px_34px_-22px_rgba(249,115,22,0.28)] [animation-delay:190ms] sm:px-7 sm:pt-5 sm:pb-4 lg:mt-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#f97316]/70 to-transparent"
          />

          <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-4 sm:gap-y-0">
            {[
              { value: String(ACHIEVEMENT_TALLY.certificates), label: 'Certificates', href: '#certificates' },
              { value: String(ACHIEVEMENT_TALLY.medals), label: 'Medals', href: '#medals' },
              { value: String(ACHIEVEMENT_TALLY.crests), label: 'Crests', href: '#crests' },
              { value: String(ACHIEVEMENT_TALLY.trophies), label: 'Trophies', href: '#crests' },
            ].map((stat) => (
              <a
                key={stat.label}
                href={stat.href}
                className="group flex items-baseline gap-2 transition-colors duration-150 sm:gap-2.5"
              >
                <span className="font-display tabular-nums text-2xl font-extrabold text-[#fb923c] transition-colors group-hover:text-[#fdba74] lg:text-3xl">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold tracking-wide text-[#d4d8e3] transition-colors group-hover:text-[#f4f1ec] lg:text-sm">
                  {stat.label}
                </span>
              </a>
            ))}
          </div>

          <p className="mt-2.5 text-right text-[11px] font-medium italic text-[#d9a87e]/85 sm:mt-2 sm:text-xs">
            Still counting...
          </p>
        </div>

        {/* Full-width highlights strip below the split */}
        <div className="animate-fade-up mt-3.5 grid grid-cols-1 gap-3 [animation-delay:220ms] sm:grid-cols-2 lg:mt-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className="group card-sheen relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#32261d] bg-gradient-to-b from-[#17120e]/95 via-[#101218]/95 to-[#0c0e13]/95 px-6 py-6 shadow-[0_14px_34px_-22px_rgba(249,115,22,0.3)] transition-all duration-250 hover:-translate-y-1 hover:border-[#f97316]/80"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f97316]/75 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
              />
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-3xl font-extrabold tracking-tight text-[#fb923c]">
                  {item.value}
                </span>
                <span className="tabular-nums text-[11px] font-semibold tracking-[0.14em] text-[#7c614c]">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-semibold text-[#f4f1ec]">{item.label}</p>
                <p className="mt-1 text-xs text-[#9ca2b2]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="mt-16 overflow-hidden border-y border-[#1e222e] bg-[#0d0f14] py-4 select-none"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-8 text-xs font-semibold tracking-[0.18em] text-[#8d94a6] uppercase"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#f97316]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
