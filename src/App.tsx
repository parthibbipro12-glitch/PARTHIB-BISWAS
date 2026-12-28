import { useEffect, useState } from 'react';
import { AboutEducationSkills } from './components/AboutEducationSkills';
import { AchievementTimeline } from './components/AchievementTimeline';
import { CertificateGallery } from './components/CertificateGallery';
import { FamilyContactFooter } from './components/FamilyContactFooter';
import { Hero } from './components/Hero';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { MedalsCrestsSection } from './components/MedalsCrestsSection';
import { Navbar } from './components/Navbar';
import { RoboticsShowcase } from './components/RoboticsShowcase';
import { TravelMap } from './components/TravelMap';
import { MEDAL_LIGHTBOX_ITEM } from './data/portfolioData';

export default function App() {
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
    <div className="min-h-screen bg-[#0a0b0e] text-[#f4f1ec]">
      <Navbar />

      <main>
        <Hero />
        <AboutEducationSkills />
        <RoboticsShowcase
          onOpenMedal={openMedal}
          onSelectCertificates={openLightboxCollection}
        />
        <MedalsCrestsSection onSelectItems={openLightboxCollection} />
        <TravelMap />
        <AchievementTimeline />
        <CertificateGallery onSelectCertificates={openLightboxCollection} />
        <FamilyContactFooter onSelectPhotos={openLightboxCollection} />
      </main>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
