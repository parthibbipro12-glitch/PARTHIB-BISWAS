import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  meta: string;
  isMedal?: boolean;
  note?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;
  const canNavigate = items.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && canNavigate && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && canNavigate && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, canNavigate, items.length, onClose, onSelectIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-dialog-in relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#4a3220]/80 bg-[#101218] shadow-[0_32px_90px_-20px_rgba(249,115,22,0.28)]"
      >
        {/* Header bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#26211e] bg-gradient-to-r from-[#16120e] via-[#101218] to-[#101218] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wider text-[#fb923c] uppercase">
              {current.meta}
            </p>
            <h3 className="mt-0.5 truncate font-display text-lg font-bold text-[#f4f1ec] sm:text-xl">
              {current.title}
            </h3>
            <p className="mt-0.5 text-sm text-[#a6abb9]">{current.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged view"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3a2d24] bg-[#171412] text-[#f4f1ec] transition-colors duration-150 hover:border-[#f97316] hover:bg-[#f97316] hover:text-[#140b05]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#090a0d] p-5 sm:p-8">
          {canNavigate && (
            <button
              type="button"
              onClick={() =>
                onSelectIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous certificate"
              className="absolute left-3 z-10 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3a2d24] bg-[#141210]/90 text-[#f4f1ec] backdrop-blur-sm transition-colors duration-150 hover:border-[#f97316] hover:text-[#fb923c] sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {current.isMedal ? (
            <div className="relative flex items-center justify-center p-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#f97316]/20 blur-3xl"
              />
              <div className="relative rounded-full bg-gradient-to-br from-[#fb923c] via-[#d9823c] to-[#5e3418] p-[3px] shadow-[0_24px_70px_-16px_rgba(249,115,22,0.45)]">
                <div className="rounded-full border border-[#d9823c]/35 bg-[#0c0d11] p-3 sm:p-4">
                  <div className="aspect-square w-[min(62vw,420px)] overflow-hidden rounded-full bg-[#0c0d11]">
                    <img
                      src={current.src}
                      alt={current.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-[1.03] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#d9823c]/35 bg-[#12100e] p-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)]">
              <img
                src={current.src}
                alt={current.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          )}

          {canNavigate && (
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              aria-label="Next certificate"
              className="absolute right-3 z-10 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3a2d24] bg-[#141210]/90 text-[#f4f1ec] backdrop-blur-sm transition-colors duration-150 hover:border-[#f97316] hover:text-[#fb923c] sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {current.note && (
          <div className="border-t border-[#3a2a1e] bg-[#16110d] px-5 py-2.5 text-center text-xs leading-relaxed text-[#d7cbbd] sm:px-6">
            <span className="mr-1.5 font-bold tracking-wide text-[#fb923c] uppercase">
              N.B.
            </span>
            {current.note}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[#26211e] px-5 py-3 text-xs text-[#a6abb9] sm:px-6">
          <span className="tabular-nums">
            {canNavigate ? `${activeIndex + 1} / ${items.length}` : 'Medal Showcase'}
          </span>
          <span>
            {canNavigate
              ? 'Use arrow keys to browse · Press Esc to close'
              : 'Press Esc to close'}
          </span>
        </div>
      </div>
    </div>
  );
};
