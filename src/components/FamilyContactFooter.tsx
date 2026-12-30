import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Heart, Mail, Phone, ZoomIn } from 'lucide-react';
import { CONTACT_INFO, FAMILY, SOCIAL_LINKS } from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface FamilyContactFooterProps {
  onSelectPhotos: (items: LightboxItem[], index: number) => void;
  onOpenDetail?: (id: DetailPageId) => void;
}

export const FamilyContactFooter: React.FC<FamilyContactFooterProps> = ({
  onSelectPhotos,
  onOpenDetail,
}) => {
  const [copied, setCopied] = useState(false);
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const featuredParents = FAMILY.filter((member) => member.photo);
  const otherMembers = FAMILY.filter((member) => !member.photo);

  const parentLightboxItems: LightboxItem[] = featuredParents.map((p) => ({
    id: `family-${p.id}`,
    src: p.photo!,
    alt: p.photoAlt ?? p.name,
    title: `${p.name} (${p.role})`,
    subtitle: p.photoCaption ?? 'Family Portrait',
    meta: 'My Family · Rajbari, Bangladesh',
  }));

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Family Section with Studio Portraits of Baba & Ma */}
      <section id="family" className="border-b border-[#1c202c] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  Gratitude &amp; Support
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                  My{' '}
                  <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                    Family
                  </span>
                </h2>
              </div>
              <div className="flex flex-col items-start gap-3 sm:items-end">
                <p className="inline-flex items-center gap-1.5 text-sm text-[#a6abb9]">
                  <Heart className="h-4 w-4 text-[#fb923c]" />
                  The foundation behind every milestone
                </p>
                {onOpenDetail && (
                  <SeeDetailsButton
                    label="See Family Details"
                    onClick={() => onOpenDetail('family')}
                  />
                )}
              </div>
            </div>
          </Reveal>

          {/* Featured Studio Portraits: Baba & Ma */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredParents.map((member, index) => (
              <Reveal key={member.id} delayMs={index * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#4a3220]/80 bg-gradient-to-b from-[#17120e] via-[#11131a] to-[#0d0f15] p-3 shadow-[0_22px_60px_-24px_rgba(249,115,22,0.3)] transition-all duration-250 hover:border-[#f97316]/80">
                  <button
                    type="button"
                    onClick={() => onSelectPhotos(parentLightboxItems, index)}
                    aria-label={`Enlarge photo with ${member.name}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#d9823c]/35 bg-[#0c0e13] p-1.5 text-left focus:ring-2 focus:ring-[#f97316] focus:outline-none"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0c0e13]">
                      {!broken[member.id] ? (
                        <img
                          src={member.photo}
                          alt={member.photoAlt ?? member.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBroken((prev) => ({ ...prev, [member.id]: true }))
                          }
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[#a6abb9]">
                          {member.name}
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0b0e]/70 via-transparent to-transparent"
                      />

                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-[#d9823c]/45 bg-[#0a0b0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f4f1ec] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c] group-hover:opacity-100">
                        <ZoomIn className="h-3 w-3" />
                        Zoom
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
                        {member.role}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#f4f1ec]">
                        {member.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#c2c7d4]">
                        {member.message}
                      </p>
                    </div>
                    {member.photoCaption && (
                      <p className="mt-4 border-t border-[#261f1a] pt-3 text-xs font-medium text-[#d9a87e]">
                        {member.photoCaption}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Other Family Member */}
          {otherMembers.length > 0 && (
            <div className="mt-6 grid gap-6">
              {otherMembers.map((member) => (
                <Reveal key={member.id} delayMs={140}>
                  <article className="flex flex-col gap-2 rounded-2xl border border-[#2f2620] bg-[#101218] px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#f4f1ec]">
                        {member.name}
                      </h3>
                    </div>
                    <p className="max-w-lg text-sm leading-relaxed text-[#a6abb9]">
                      {member.message}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#2b2622] bg-gradient-to-br from-[#161210] via-[#101218] to-[#0d0f15] px-6 py-12 sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#f97316]/12 blur-[100px]"
              />

              <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                    Contact
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-5xl">
                    Let’s{' '}
                    <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                      connect
                    </span>
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#a6abb9]">
                    Reach out via email, phone, or social media for robotics
                    collaborations, cultural events, competitions, or just to say
                    hello.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#f4f1ec] transition-colors duration-150 hover:text-[#fb923c]"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4a3220] bg-[#1a140f] text-[#fb923c]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="break-all">{CONTACT_INFO.email}</span>
                    </a>

                    <a
                      href={`tel:${CONTACT_INFO.phone}`}
                      className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#f4f1ec] transition-colors duration-150 hover:text-[#fb923c]"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4a3220] bg-[#1a140f] text-[#fb923c]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span className="tabular-nums">{CONTACT_INFO.phone}</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {SOCIAL_LINKS.map((link, idx) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 ${
                        idx === 0
                          ? 'bg-[#f97316] text-[#140b05] shadow-[0_10px_30px_-12px_rgba(249,115,22,0.6)] hover:bg-[#fb923c]'
                          : 'border border-[#323748] bg-[#13151d] text-[#f4f1ec] hover:border-[#f97316] hover:text-[#fb923c]'
                      }`}
                    >
                      {link.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#2a2f3d] bg-transparent px-5 py-3 text-sm font-semibold whitespace-nowrap text-[#b4b9c7] transition-colors duration-150 hover:border-[#f97316]/60 hover:text-[#f4f1ec]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#fb923c]" />
                        Link copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy link
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1c202c] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-[#8d94a6] sm:flex-row sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-extrabold text-[#f4f1ec]">
              Parthib<span className="text-[#f97316]">.</span>
            </span>
            <span className="text-[#3a4052]">·</span>
            <span>Rajbari, Bangladesh</span>
          </div>

          <p className="tabular-nums">© 2026 Parthib Biswas Bipro. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};
