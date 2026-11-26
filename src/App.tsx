/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ConversionSection, type InquiryType } from './components/ConversionSection';
import { ExteriorDesignSection } from './components/ExteriorDesignSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveShowroom } from './components/InteractiveShowroom';
import { InteriorSection } from './components/InteriorSection';
import { PerformanceTechSafetySection } from './components/PerformanceTechSafetySection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType>('proposta');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      // Progressive reveal for scrollytelling blocks without hiding content permanently
      gsap.utils.toArray<HTMLElement>('.gs-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0.15,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Subtle photographic scrub zoom during scroll
      gsap.utils.toArray<HTMLElement>('.gs-zoom-image').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.07 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      // Animated numeric counters in Technical Specs
      gsap.utils.toArray<HTMLElement>('.gs-counter').forEach((counterEl) => {
        const targetVal = Number(counterEl.dataset.target ?? '0');
        const decimals = Number(counterEl.dataset.decimals ?? '0');
        const state = { val: 0 };

        gsap.to(state, {
          val: targetVal,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counterEl,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            counterEl.textContent =
              decimals > 0
                ? state.val.toFixed(decimals).replace('.', ',')
                : Math.round(state.val).toString();
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestProposal = () => {
    setInquiryType('proposta');
    scrollToSection('conversao');
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-[#08090C] text-[#F4F4F6]">
      <Header onRequestProposal={handleRequestProposal} />

      <main>
        <HeroSection
          onExplore={() => scrollToSection('showroom')}
          onRequestProposal={handleRequestProposal}
        />
        <ExteriorDesignSection />
        <InteractiveShowroom />
        <InteriorSection />
        <PerformanceTechSafetySection />
        <GallerySection />
        <ConversionSection
          selectedInquiryType={inquiryType}
          onChangeInquiryType={setInquiryType}
        />
      </main>

      <Footer />
    </div>
  );
}
