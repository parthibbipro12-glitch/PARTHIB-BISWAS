import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll back to top"
      className={`fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#4a3220] bg-[#12100f]/90 text-[#fb923c] shadow-[0_14px_34px_-12px_rgba(249,115,22,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#f97316] hover:text-[#140b05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] sm:right-7 sm:bottom-7 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};
