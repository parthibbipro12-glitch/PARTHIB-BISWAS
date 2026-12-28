import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Robotics', href: '#wrg' },
  { label: 'Medals', href: '#medals' },
  { label: 'Crests', href: '#crests' },
  { label: 'World Tour', href: '#travel' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Family', href: '#family' },
];

const MOBILE_MENU_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Education & Skills', href: '#skills' },
  { label: 'World Robot Games', href: '#wrg' },
  { label: 'Medal Corner', href: '#medals' },
  { label: 'Crest Corner', href: '#crests' },
  { label: 'Travel Map', href: '#travel' },
  { label: 'Achievement Journey', href: '#achievements' },
  { label: 'Certificate Corner', href: '#certificates' },
  { label: 'Family', href: '#family' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#232734] bg-[#0a0b0e]/88 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#home"
            className="font-display shrink-0 text-xl font-extrabold tracking-tight text-[#f4f1ec] whitespace-nowrap transition-opacity hover:opacity-90"
          >
            Parthib<span className="text-[#f97316]">.</span>
          </a>

          {/* Zone 2: Primary navigation links (visible directly on desktop, incl. Family) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3.5 lg:flex xl:gap-5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 text-[13px] font-medium whitespace-nowrap text-[#b4b9c7] transition-colors duration-150 hover:text-[#fb923c] xl:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Contact CTA + Mobile 3-bar hamburger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href="#contact"
              className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[#f97316] px-5 py-2 text-sm font-bold whitespace-nowrap text-[#140b05] transition-colors duration-150 hover:bg-[#fb923c] lg:inline-flex"
            >
              Contact
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3a2a1e] bg-[#131214] text-[#f4f1ec] transition-colors duration-150 hover:border-[#f97316] hover:text-[#fb923c] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet 3-bar full-screen menu drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0a0b0e]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#23201e] pb-4">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="font-display text-xl font-extrabold text-[#f4f1ec]"
            >
              Parthib<span className="text-[#f97316]">.</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#3a2a1e] bg-[#131214] text-[#f4f1ec] transition-colors hover:border-[#f97316] hover:text-[#fb923c]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="my-4 flex flex-1 flex-col justify-center divide-y divide-[#1e212b]"
          >
            {MOBILE_MENU_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between py-2.5 text-left font-display text-lg font-bold text-[#f4f1ec] transition-colors hover:text-[#fb923c] sm:py-3 sm:text-xl"
              >
                <span className="flex items-baseline gap-4">
                  <span className="tabular-nums font-sans text-xs font-semibold text-[#fb923c]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#787f91] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#fb923c]" />
              </a>
            ))}
          </nav>

          <p className="border-t border-[#1e212b] pt-4 text-xs text-[#8d94a6]">
            Rajbari, Bangladesh · World Robot Games 2026 Bronze Medalist
          </p>
        </div>
      )}
    </>
  );
};
