import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import type { DetailPageId } from './DetailPageView';

interface NavbarProps {
  activeDetailPage: DetailPageId | null;
  isCvOpen?: boolean;
  onOpenCv?: () => void;
  onBackHome: (scrollTarget?: string) => void;
  onOpenDetail: (id: DetailPageId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS: { label: string; href: string; id: string; detailId?: DetailPageId }[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about', detailId: 'about' },
  { label: 'Robotics', href: '#wrg', id: 'wrg', detailId: 'robotics' },
  { label: 'Medals', href: '#medals', id: 'medals', detailId: 'medals' },
  { label: 'Crests', href: '#crests', id: 'crests', detailId: 'crests' },
  { label: 'Journey', href: '#achievements', id: 'achievements', detailId: 'journey' },
  { label: 'World Tour', href: '#travel', id: 'travel', detailId: 'travel' },
  { label: 'Certificates', href: '#certificates', id: 'certificates', detailId: 'certificates' },
  { label: 'Family', href: '#family', id: 'family', detailId: 'family' },
];

const MOBILE_MENU_LINKS: {
  label: string;
  sublabel: string;
  href: string;
  detailId?: DetailPageId;
  cvLink?: boolean;
  contactAnchor?: boolean;
}[] = [
  { label: 'Home Overview', sublabel: 'Main scrolling showcase', href: '#home' },
  { label: 'About Me', sublabel: 'Story, philosophy & vision', href: '#/about', detailId: 'about' },
  { label: 'Education Timeline', sublabel: '2013 Nursery to 2026 HSC', href: '#/education', detailId: 'education' },
  { label: 'Skills & Expertise', sublabel: '13 disciplines with details', href: '#/skills', detailId: 'skills' },
  { label: 'See my CV', sublabel: 'Portfolio Archive · Download PDF', href: '#/cv', cvLink: true },
  { label: 'World Robot Games', sublabel: 'Japan 2026 case study', href: '#/robotics', detailId: 'robotics' },
  { label: 'Medal Corner', sublabel: 'HD rack & medal stories', href: '#/medals', detailId: 'medals' },
  { label: 'Crest Corner', sublabel: 'Board Champions & HD cabinet', href: '#/crests', detailId: 'crests' },
  { label: 'Achievement Journey', sublabel: 'Searchable 2013–2026 log', href: '#/journey', detailId: 'journey' },
  { label: 'World Tour', sublabel: 'Map & travel journal', href: '#/travel', detailId: 'travel' },
  { label: 'Certificate Vault', sublabel: '48 verified documents', href: '#/certificates', detailId: 'certificates' },
  { label: 'Family', sublabel: 'Roots & gratitude', href: '#/family', detailId: 'family' },
  { label: 'Contact', sublabel: 'Email, phone & social', href: '#contact', contactAnchor: true },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeDetailPage,
  isCvOpen = false,
  onOpenCv,
  onBackHome,
  onOpenDetail,
  theme,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'education',
      'skills',
      'wrg',
      'medals',
      'crests',
      'achievements',
      'travel',
      'certificates',
      'family',
      'contact',
    ];

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(scrollTop > 24);
      setScrollProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);

      if (activeDetailPage) return;

      // Highlight Contact when reaching the bottom of the page
      if (docHeight > 0 && scrollTop >= docHeight - 80) {
        setActiveSection('contact');
        return;
      }

      const probeY = Math.min(window.innerHeight * 0.34, 240);
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }

      if (current === 'skills' || current === 'education') {
        setActiveSection('about');
      } else {
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeDetailPage]);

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

  const isNavActive = (link: (typeof NAV_LINKS)[number]) => {
    if (activeDetailPage) {
      if (
        link.id === 'about' &&
        (activeDetailPage === 'skills' ||
          activeDetailPage === 'education' ||
          activeDetailPage.startsWith('skill:'))
      ) {
        return true;
      }
      return link.detailId === activeDetailPage;
    }
    return activeSection === link.id;
  };

  const handleDesktopNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof NAV_LINKS)[number]
  ) => {
    e.preventDefault();
    if (link.id === 'home') {
      onBackHome('home');
      return;
    }
    if (activeDetailPage && link.detailId) {
      onOpenDetail(link.detailId);
      return;
    }
    onBackHome(link.id);
  };

  const handleMobileItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof MOBILE_MENU_LINKS)[number]
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    if (item.cvLink && onOpenCv) {
      onOpenCv();
      return;
    }
    if (item.detailId) {
      onOpenDetail(item.detailId);
      return;
    }
    if (item.contactAnchor) {
      onBackHome('contact');
      return;
    }
    onBackHome('home');
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 print:hidden ${
          scrolled || activeDetailPage || isCvOpen
            ? 'border-b border-[#232734] bg-[#0a0b0e]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Crisp reading progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#1a1c24]/50"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#d9823c] via-[#f97316] to-[#fdba74] shadow-[0_0_12px_rgba(249,115,22,0.9)] transition-transform duration-75 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onBackHome('home');
            }}
            className="font-display shrink-0 text-xl font-extrabold tracking-tight text-[#f4f1ec] whitespace-nowrap transition-opacity hover:opacity-90"
          >
            Parthib<span className="text-[#f97316]">.</span>
          </a>

          {/* Zone 2: Primary navigation links with active indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3 lg:flex xl:gap-4"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleDesktopNavClick(e, link)}
                  className={`relative shrink-0 py-1 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150 xl:text-[13.5px] ${
                    active
                      ? 'text-[#fb923c]'
                      : 'text-[#b4b9c7] hover:text-[#fb923c]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-center rounded-full bg-gradient-to-r from-[#d9823c] via-[#f97316] to-[#fdba74] shadow-[0_0_8px_rgba(249,115,22,0.85)] transition-transform duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Contact CTA + Mobile 3-bar hamburger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3a2a1e] bg-[#131214] text-[#f4f1ec] transition-all duration-150 hover:border-[#f97316] hover:text-[#fb923c]"
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('contact');
              }}
              className={`hidden shrink-0 items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 lg:inline-flex ${
                !activeDetailPage && activeSection === 'contact'
                  ? 'bg-[#fb923c] text-[#140b05] shadow-[0_0_24px_-4px_rgba(251,146,60,0.85)] ring-2 ring-[#fdba74]/60'
                  : 'bg-[#f97316] text-[#140b05] shadow-[0_6px_22px_-10px_rgba(249,115,22,0.65)] hover:bg-[#fb923c]'
              }`}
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

      {/* Mobile / Tablet 3-bar full-screen menu drawer opening dedicated Detail Pages */}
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
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onBackHome('home');
              }}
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
            {MOBILE_MENU_LINKS.map((item, idx) => {
              const isActive = item.cvLink
                ? isCvOpen
                : item.detailId
                ? activeDetailPage === item.detailId
                : !activeDetailPage && !isCvOpen && idx === 0;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleMobileItemClick(e, item)}
                  className="group flex items-center justify-between py-2.5 text-left transition-colors sm:py-3"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="tabular-nums font-sans text-xs font-semibold text-[#fb923c]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="flex flex-col">
                      <span
                        className={`font-display text-base font-bold transition-colors sm:text-lg ${
                          isActive
                            ? 'text-[#fb923c]'
                            : 'text-[#f4f1ec] group-hover:text-[#fb923c]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="text-[11px] text-[#8d94a6]">{item.sublabel}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#787f91] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#fb923c]" />
                </a>
              );
            })}
          </nav>

          <p className="border-t border-[#1e212b] pt-4 text-xs text-[#8d94a6]">
            Rajbari, Bangladesh · World Robot Games 2026 Bronze Medalist
          </p>
        </div>
      )}
    </>
  );
};
