import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, MapPin } from 'lucide-react';
import { ASSETS, HIGHLIGHTS, MARQUEE_ITEMS, ROLES } from '../data/portfolioData';

export const Hero: React.FC = () => {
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
        {/* Balanced 2-column desktop split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typography + animated role + CTAs */}
          <div className="animate-fade-up flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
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

            <h1 className="mt-5 font-display text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.98] font-extrabold tracking-tight text-[#f4f1ec]">
              Parthib{' '}
              <span className="bg-gradient-to-r from-[#fb923c] via-[#f97316] to-[#d9823c] bg-clip-text text-transparent">
                Biswas
              </span>
            </h1>

            <p className="mt-5 flex flex-wrap items-baseline gap-2 text-xl font-medium text-[#d4d8e3] sm:text-2xl">
              <span>I’m</span>
              <span
                key={roleIndex}
                className="animate-role-swap font-display font-bold text-[#fb923c]"
              >
                {ROLES[roleIndex]}
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a6abb9] sm:text-lg">
              I am a student from Rajbari, Bangladesh. Music, writing, and building things
              are what I love. I won a bronze medal at the World Robot Games 2026 in Japan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#wrg"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 text-sm font-bold whitespace-nowrap text-[#140b05] shadow-[0_10px_30px_-10px_rgba(249,115,22,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fb923c]"
              >
                See my medal
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#skills"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#323748] bg-[#13151d] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#f4f1ec] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:text-[#fb923c]"
              >
                See my skills
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right column: Studio portrait with stylish animated obsidian-bronze frame */}
          <div className="animate-fade-up flex items-center justify-center [animation-delay:120ms] lg:col-span-5">
            <div className="group relative w-full max-w-[395px]">
              {/* Soft breathing warm bronze aura behind the frame */}
              <div
                aria-hidden="true"
                className="animate-aura-breath pointer-events-none absolute -inset-4 rounded-[38px] bg-radial from-[#f97316]/24 via-[#d9823c]/10 to-transparent blur-2xl"
              />

              {/* Subtle animated rotating bronze glint outer frame */}
              <div className="relative overflow-hidden rounded-[30px] p-[2px] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.92),0_0_40px_-20px_rgba(249,115,22,0.45)]">
                <div
                  aria-hidden="true"
                  className="animate-border-orbit pointer-events-none absolute -inset-[55%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_60deg,#fb923c_110deg,#f97316_135deg,transparent_195deg,transparent_240deg,#d9823c_295deg,transparent_350deg)] opacity-80"
                />

                {/* Inner dark obsidian double-matted frame */}
                <div className="relative rounded-[28px] border border-[#2c221b] bg-gradient-to-b from-[#17120e] via-[#101218] to-[#0c0e13] p-2.5">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border border-[#d9823c]/30 bg-[#0c0e13]">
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
                      className="pointer-events-none absolute top-3 left-3 h-5 w-5 rounded-tl-[6px] border-t-2 border-l-2 border-[#fb923c]/75"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-3 h-5 w-5 rounded-tr-[6px] border-t-2 border-r-2 border-[#fb923c]/75"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-11 left-3 h-5 w-5 rounded-bl-[6px] border-b-2 border-l-2 border-[#fb923c]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-11 h-5 w-5 rounded-br-[6px] border-r-2 border-b-2 border-[#fb923c]/45"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0b0e]/90 via-[#0a0b0e]/35 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-xs font-medium text-[#f4f1ec]">
                      <span>Chiba, Japan · Nov 2026</span>
                      <span className="font-semibold text-[#fb923c]">WRG 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width highlights strip below the split */}
        <div className="animate-fade-up mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#232734] bg-[#232734] [animation-delay:220ms] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between bg-[#0f1117] px-6 py-6 transition-colors duration-200 hover:bg-[#141720]"
            >
              <span className="font-display text-3xl font-extrabold tracking-tight text-[#fb923c]">
                {item.value}
              </span>
              <div className="mt-3">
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
