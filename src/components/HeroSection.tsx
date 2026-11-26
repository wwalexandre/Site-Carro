import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { HERO_KEY_METRICS, VEHICLE_IDENTITY, VEHICLE_IMAGES } from '../data/vehicleData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExplore: () => void;
  onRequestProposal: () => void;
}

export function HeroSection({ onExplore, onRequestProposal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carLayerRef = useRef<HTMLDivElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const lightLayerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const target = { x: 0, y: 0, active: false };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = sectionEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
      target.active = true;
    };

    const handlePointerLeave = () => {
      target.x = 0;
      target.y = 0;
      target.active = false;
    };

    const tick = () => {
      const damping = target.active ? 0.08 : 0.055;
      current.x += (target.x - current.x) * damping;
      current.y += (target.y - current.y) * damping;

      const rotY = current.x * 10; // up to 10 deg
      const rotX = -current.y * 5; // up to 5 deg
      const carTranslateX = current.x * 30; // up to 30px
      const carTranslateY = current.y * 15; // up to 15px

      if (carLayerRef.current) {
        carLayerRef.current.style.transform = `perspective(1400px) translate3d(${carTranslateX.toFixed(2)}px, ${carTranslateY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.06)`;
      }

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${(-current.x * 16).toFixed(2)}px, ${(-current.y * 8).toFixed(2)}px, 0) scale(1.04)`;
      }

      if (textLayerRef.current) {
        textLayerRef.current.style.transform = `translate3d(${(-current.x * 10).toFixed(2)}px, ${(-current.y * 5).toFixed(2)}px, 0)`;
      }

      if (lightLayerRef.current) {
        const spotX = 50 + current.x * 26;
        const spotY = 44 + current.y * 20;
        lightLayerRef.current.style.background = `radial-gradient(640px circle at ${spotX.toFixed(1)}% ${spotY.toFixed(1)}%, rgba(220, 38, 38, 0.16), rgba(255, 255, 255, 0.05) 38%, transparent 72%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    sectionEl.addEventListener('pointermove', handlePointerMove);
    sectionEl.addEventListener('pointerleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      sectionEl.removeEventListener('pointermove', handlePointerMove);
      sectionEl.removeEventListener('pointerleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="apresentacao"
      ref={sectionRef}
      className="relative min-h-[100svh] pt-16 flex flex-col justify-between overflow-hidden bg-[#08090C]"
    >
      {/* Background architectural grid + depth layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="absolute inset-0 bg-showroom-grid opacity-55 will-change-transform pointer-events-none"
      />

      {/* Vehicle focal 3D parallax layer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div
          ref={carLayerRef}
          className="w-full h-full will-change-transform origin-center"
          style={{ transform: 'perspective(1400px) scale(1.06)' }}
        >
          <SafeImage
            src={VEHICLE_IMAGES.hero}
            alt="Porsche 911 Carrera GTS 2025 em Vermelho Carmim em estúdio arquitetônico escuro"
            loading="eager"
            className="w-full h-full object-cover object-[center_58%]"
          />
        </div>
      </div>

      {/* Dynamic cursor lighting reflection */}
      <div
        ref={lightLayerRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(640px circle at 50% 44%, rgba(220, 38, 38, 0.14), rgba(255, 255, 255, 0.04) 38%, transparent 72%)',
        }}
      />

      {/* Measured contrast scrims for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#08090C]/92 via-[#08090C]/45 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/70 pointer-events-none"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pt-10 lg:pt-16 pb-6 flex-1 flex flex-col justify-between">
        <div ref={textLayerRef} className="max-w-2xl will-change-transform">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wider text-neutral-300 mb-4">
            <span>{VEHICLE_IDENTITY.brand}</span>
            <span aria-hidden="true" className="text-neutral-600">
              ·
            </span>
            <span>Geração {VEHICLE_IDENTITY.generation}</span>
            <span aria-hidden="true" className="text-neutral-600">
              ·
            </span>
            <span>{VEHICLE_IDENTITY.year}</span>
            <span aria-hidden="true" className="text-neutral-600">
              ·
            </span>
            <span>{VEHICLE_IDENTITY.primaryColorName}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.94] text-white text-balance">
            {VEHICLE_IDENTITY.model}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-medium text-neutral-100 leading-snug max-w-xl text-balance">
            Engenharia T-Hybrid aplicada ao ícone de Stuttgart.
          </p>

          <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-lg">
            {VEHICLE_IDENTITY.subtitle} Motor Boxer 3.6 litros com turbocompressor elétrico, 541 cv combinados e tração responsiva desde a marcha lenta.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              Explorar o veículo
            </button>

            <button
              type="button"
              onClick={onRequestProposal}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-neutral-100 bg-white/8 hover:bg-white/14 border border-white/16 rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              Solicitar proposta
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Lower Performance Strip + Scroll Indicator */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-10 flex-1">
            {HERO_KEY_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-xs font-medium text-neutral-400">{metric.label}</p>
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  {metric.decimals ? metric.value.toFixed(metric.decimals).replace('.', ',') : metric.value}{' '}
                  <span className="text-sm font-normal text-neutral-300">{metric.unit}</span>
                </p>
                <p className="text-xs text-neutral-400">{metric.context}</p>
              </div>
            ))}
          </div>

          <a
            href="#design"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300 hover:text-white transition-colors self-start lg:self-end py-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#DC2626]"
          >
            <span>Rolar para explorar</span>
            <ArrowDown className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
