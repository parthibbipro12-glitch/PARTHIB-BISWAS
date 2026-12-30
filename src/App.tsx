import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutEducationSkills } from './components/AboutEducationSkills';
import { AchievementTimeline } from './components/AchievementTimeline';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CertificateGallery } from './components/CertificateGallery';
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

function detailIdToHash(id: DetailPageId): string {
  if (id.startsWith('skill:')) {
    return `#/skill/${id.slice(6)}`;
  }
  return `#/${id}`;
}

function parseDetailFromHash(): DetailPageId | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return null;
  const raw = hash.slice(2).split('?')[0];
  if (raw.startsWith('skill/')) {
    const skillId = raw.slice(6);
    return VALID_SKILL_IDS.has(skillId) ? (`skill:${skillId}` as DetailPageId) : null;
  }
  return VALID_STATIC_IDS.has(raw) ? (raw as DetailPageId) : null;
}

function getReturnSectionForDetail(id: DetailPageId): string {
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

export default function App() {
  const [activeDetailPage, setActiveDetailPage] = useState<DetailPageId | null>(() =>
    typeof window !== 'undefined' ? parseDetailFromHash() : null
  );
  const returnSectionRef = useRef<string | null>(
    typeof window !== 'undefined' && parseDetailFromHash()
      ? getReturnSectionForDetail(parseDetailFromHash()!)
      : null
  );
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

  const openDetail = useCallback((id: DetailPageId) => {
    returnSectionRef.current = getReturnSectionForDetail(id);
    setActiveDetailPage(id);
    const nextHash = detailIdToHash(id);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const backToHome = useCallback((scrollTarget?: string) => {
    setActiveDetailPage(null);
    const target = scrollTarget ?? 'home';
    const nextHash = target !== 'home' ? `#${target}` : '';
    window.history.pushState(
      null,
      '',
      `${window.location.pathname}${window.location.search}${nextHash}`
    );

    if (target !== 'home') {
      // Wait for Home DOM to mount before jumping straight to the originating section
      const scrollToTarget = (attempt = 0) => {
        const el = document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else if (attempt < 8) {
          window.requestAnimationFrame(() => scrollToTarget(attempt + 1));
        }
      };
      window.requestAnimationFrame(() => scrollToTarget(0));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      const next = parseDetailFromHash();
      setActiveDetailPage(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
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
      <AmbientBackdrop />
      <Navbar
        activeDetailPage={activeDetailPage}
        onBackHome={backToHome}
        onOpenDetail={openDetail}
      />

      <main>
        {activeDetailPage ? (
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
            <Hero />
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
            <TravelMap onOpenDetail={openDetail} />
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
