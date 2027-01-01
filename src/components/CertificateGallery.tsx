import React, { useState } from 'react';
import { Award, Info, ZoomIn } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATE_NICKNAME_NOTE,
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface CertificateGalleryProps {
  onSelectCertificates: (items: CertificateItem[], index: number) => void;
  onOpenDetail?: (id: DetailPageId) => void;
}

export const CertificateGallery: React.FC<CertificateGalleryProps> = ({
  onSelectCertificates,
  onOpenDetail,
}) => {
  const [category, setCategory] = useState<CertificateCategory>('all');
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const filtered =
    category === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((item) => item.category === category);

  const openItem = (item: CertificateItem) => {
    const idx = filtered.findIndex((c) => c.id === item.id);
    if (idx !== -1) {
      onSelectCertificates(
        filtered.map((cert) => ({ ...cert, note: CERTIFICATE_NICKNAME_NOTE })),
        idx
      );
    }
  };

  return (
    <section id="certificates" className="border-b border-[#1c202c] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                Verified Credentials
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                Certificate{' '}
                <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                  Corner
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#a6abb9]">
                <span className="tabular-nums font-semibold text-[#f4f1ec]">
                  {filtered.length}
                </span>{' '}
                {category === 'all' ? 'verified certificates (2013–2026)' : 'matching certificates'} ·
                WRG 2026 certificates are shown right under the medal above
              </p>
              {onOpenDetail && (
                <SeeDetailsButton
                  label="Open Full Certificate Vault"
                  onClick={() => onOpenDetail('certificates')}
                  className="mt-4"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter certificates"
              className="flex flex-wrap gap-2"
            >
              {CERTIFICATE_CATEGORIES.map((tab) => {
                const active = category === tab.id;
                const count =
                  tab.id === 'all'
                    ? CERTIFICATES.length
                    : CERTIFICATES.filter((c) => c.category === tab.id).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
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
        </Reveal>

        {/* Clear N.B. Nickname Notice */}
        <Reveal delayMs={40}>
          <div className="mt-7 flex items-start gap-2.5 rounded-2xl border border-[#d9823c]/35 bg-[#15100c]/90 px-4 py-3 text-xs leading-relaxed text-[#d7cbbd] sm:px-5 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#fb923c]" />
            <p>
              <span className="mr-1.5 font-bold tracking-wide text-[#fb923c] uppercase">
                N.B.
              </span>
              {CERTIFICATE_NICKNAME_NOTE}
            </p>
          </div>
        </Reveal>

        {/* Chronological Grid of Unique Certificates */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, i) => (
            <Reveal key={cert.id} delayMs={Math.min((i % 3) * 60, 140)}>
              <button
                type="button"
                onClick={() => openItem(cert)}
                aria-label={`Enlarge ${cert.title} certificate`}
                className="group card-sheen relative flex h-full w-full cursor-zoom-in flex-col overflow-hidden rounded-2xl border border-[#3f2c1f]/80 bg-gradient-to-b from-[#17120e] via-[#11131a] to-[#0d0f15] p-2.5 text-left shadow-[0_12px_34px_-22px_rgba(249,115,22,0.22)] transition-all duration-250 hover:-translate-y-1 hover:border-[#f97316]/85 focus:ring-2 focus:ring-[#f97316] focus:outline-none"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#d9823c]/25 bg-[#0b0c10] p-1.5 transition-colors duration-250 group-hover:border-[#fb923c]/60">
                  {!broken[cert.id] ? (
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBroken((prev) => ({ ...prev, [cert.id]: true }))
                      }
                      className={`h-full w-full rounded-[6px] transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        cert.orientation === 'portrait' || cert.fit === 'contain'
                          ? 'bg-[#0f1014] object-contain'
                          : 'object-cover'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Award className="h-9 w-9 text-[#fb923c]" />
                      <span className="mt-2 text-xs font-semibold text-[#f4f1ec]">
                        {cert.title}
                      </span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-[#090a0d]/45 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />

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
                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#f4f1ec]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9ca2b2]">
                      {cert.organizer}
                    </p>
                  </div>

                  <p className="mt-2.5 border-t border-[#261f1a] pt-2.5 text-xs leading-relaxed text-[#a6abb9]">
                    {cert.shortNote}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
