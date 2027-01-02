import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutEducationSkills } from './components/AboutEducationSkills';
import { AchievementTimeline } from './components/AchievementTimeline';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CertificateGallery } from './components/CertificateGallery';
import { CvPageView } from './components/CvPageView';
import {
  DETAIL_CHAPTERS,
  DetailPageView,
  type DetailPageId,
} from './components/DetailPageView';
import { FamilyContactFooter } from './components/FamilyContactFooter';
import { Hero } from './components/Hero';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { MedalsCrestsSection } from './components/MedalsCrestsSection';
import { Navbar } from './components/Navbar';
import { RoboticsShowcase } from './components/RoboticsShowcase';
import { ScrollToTop } from './components/ScrollToTop';
import { TravelMap } from './components/TravelMap';
import { MEDAL_LIGHTBOX_ITEM, SKILLS } from './data/portfolioData';

const VALID_STATIC_IDS = new Set<string>(DETAIL_CHAPTERS.map((c) => c.id));
const VALID_SKILL_IDS = new Set<string>(SKILLS.map((s) => s.id));

type AppPageId = DetailPageId | 'cv';

function detailIdToHash(id: AppPageId): string {
  if (id === 'cv') return '#/cv';
  if (id.startsWith('skill:')) {
    return `#/skill/${id.slice(6)}`;
  }
  return `#/${id}`;
}

function parseDetailFromHash(): AppPageId | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return null;
  const raw = hash.slice(2).split('?')[0];
  if (raw === 'cv') return 'cv';
  if (raw.startsWith('skill/')) {
    const skillId = raw.slice(6);
    return VALID_SKILL_IDS.has(skillId) ? (`skill:${skillId}` as DetailPageId) : null;
  }
  return VALID_STATIC_IDS.has(raw) ? (raw as DetailPageId) : null;
}

function getReturnSectionForDetail(id: AppPageId): string {
  if (id === 'cv') return 'home';
  if (id.startsWith('skill:')) return 'skills';
  switch (id) {
    case 'about':
      return 'about';
    case 'education':
      return 'education';
    case 'skills':
      return 'skills';
    case 'robotics':
      return 'wrg';
    case 'medals':
      return 'medals';
    case 'crests':
      return 'crests';
    case 'journey':
      return 'achievements';
    case 'travel':
      return 'travel';
    case 'certificates':
      return 'certificates';
    case 'family':
      return 'family';
    default:
      return 'home';
  }
}

function scrollToSectionInstant(target: string) {
  if (typeof window === 'undefined') return;
  const performScroll = (attempt = 0) => {
    const el = document.getElementById(target);
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84);
      window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
      // Re-apply shortly after in case images or fonts shift layout heights on return
      if (attempt < 2) {
        window.requestAnimationFrame(() => performScroll(attempt + 1));
      }
    } else if (attempt < 12) {
      window.requestAnimationFrame(() => performScroll(attempt + 1));
    }
  };
  window.requestAnimationFrame(() => performScroll(0));
}

export default function App() {
  const [activeDetailPage, setActiveDetailPage] = useState<AppPageId | null>(() =>
    typeof window !== 'undefined' ? parseDetailFromHash() : null
  );
  const initialDetail = typeof window !== 'undefined' ? parseDetailFromHash() : null;
  const prevDetailRef = useRef<AppPageId | null>(initialDetail);
  const returnSectionRef = useRef<string | null>(
    initialDetail ? getReturnSectionForDetail(initialDetail) : null
  );
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      return window.localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#faf6f0' : '#0a0b0e');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openMedal = () => {
    setLightboxItems([MEDAL_LIGHTBOX_ITEM]);
    setLightboxIndex(0);
  };

  const openLightboxCollection = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const openDetail = useCallback((id: AppPageId) => {
    const returnSection = getReturnSectionForDetail(id);
    returnSectionRef.current = returnSection;
    prevDetailRef.current = id;
    setActiveDetailPage(id);
    const nextHash = detailIdToHash(id);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const backToHome = useCallback((scrollTarget?: string) => {
    const prev = prevDetailRef.current;
    prevDetailRef.current = null;
    setActiveDetailPage(null);

    const target =
      scrollTarget ?? (prev ? returnSectionRef.current ?? getReturnSectionForDetail(prev) : 'home');
    returnSectionRef.current = null;

    const nextHash = target !== 'home' ? `#${target}` : '';
    window.history.pushState(
      null,
      '',
      `${window.location.pathname}${window.location.search}${nextHash}`
    );

    if (target !== 'home') {
      scrollToSectionInstant(target);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const prevRestoration =
      'scrollRestoration' in window.history ? window.history.scrollRestoration : undefined;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const onHashOrPop = () => {
      const prev = prevDetailRef.current;
      const next = parseDetailFromHash();
      prevDetailRef.current = next;
      setActiveDetailPage(next);

      if (next) {
        returnSectionRef.current = getReturnSectionForDetail(next);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      } else if (prev) {
        const rawAnchor =
          window.location.hash.startsWith('#') && !window.location.hash.startsWith('#/')
            ? window.location.hash.slice(1)
            : '';
        const target =
          rawAnchor && rawAnchor !== 'home'
            ? rawAnchor
            : returnSectionRef.current ?? getReturnSectionForDetail(prev);
        returnSectionRef.current = null;
        if (target && target !== 'home') {
          scrollToSectionInstant(target);
        }
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      if (prevRestoration && 'scrollRestoration' in window.history) {
        window.history.scrollRestoration = prevRestoration;
      }
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#f4f1ec]">
      <AmbientBackdrop theme={theme} />
      <Navbar
        activeDetailPage={activeDetailPage === 'cv' ? null : activeDetailPage}
        isCvOpen={activeDetailPage === 'cv'}
        onOpenCv={() => openDetail('cv')}
        onBackHome={backToHome}
        onOpenDetail={openDetail}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        {activeDetailPage === 'cv' ? (
          <CvPageView
            theme={theme}
            onToggleTheme={toggleTheme}
            onBackHome={() => backToHome('home')}
            onOpenSection={(id) => openDetail(id)}
          />
        ) : activeDetailPage ? (
          <DetailPageView
            pageId={activeDetailPage}
            onBackHome={() =>
              backToHome(
                returnSectionRef.current ?? getReturnSectionForDetail(activeDetailPage)
              )
            }
            onNavigate={openDetail}
            onSelectLightbox={openLightboxCollection}
          />
        ) : (
          <>
            <Hero onOpenCv={() => openDetail('cv')} />
            <AboutEducationSkills onOpenDetail={openDetail} />
            <RoboticsShowcase
              onOpenMedal={openMedal}
              onSelectCertificates={openLightboxCollection}
              onOpenDetail={openDetail}
            />
            <MedalsCrestsSection
              onSelectItems={openLightboxCollection}
              onOpenDetail={openDetail}
            />
            <AchievementTimeline onOpenDetail={openDetail} />
            <TravelMap onOpenDetail={openDetail} theme={theme} />
            <CertificateGallery
              onSelectCertificates={openLightboxCollection}
              onOpenDetail={openDetail}
            />
            <FamilyContactFooter
              onSelectPhotos={openLightboxCollection}
              onOpenDetail={openDetail}
            />
          </>
        )}
      </main>

      <ScrollToTop />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
