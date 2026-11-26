import { useState } from 'react';
import { RotateCcw, ZoomIn } from 'lucide-react';
import {
  INTERIOR_HOTSPOTS,
  VEHICLE_IMAGES,
  type InteriorHotspot,
} from '../data/vehicleData';
import { SafeImage } from './SafeImage';

export function InteriorSection() {
  const [activeSpot, setActiveSpot] = useState<InteriorHotspot>(INTERIOR_HOTSPOTS[0]);
  const [zoomed, setZoomed] = useState(false);

  const focusTransform = zoomed
    ? `translate3d(${((50 - activeSpot.xPercent) * 0.65).toFixed(2)}%, ${((50 - activeSpot.yPercent) * 0.65).toFixed(2)}%, 0) scale(1.65)`
    : 'translate3d(0, 0, 0) scale(1)';

  const handleSelectSpot = (spot: InteriorHotspot, autoZoom = true) => {
    setActiveSpot(spot);
    if (autoZoom) {
      setZoomed(true);
    }
  };

  return (
    <section
      id="interior"
      className="py-20 lg:py-28 bg-[#0A0B0F] border-t border-white/8 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 gs-reveal">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
              <span>04. Interior e Conforto</span>
              <span aria-hidden="true">·</span>
              <span>Ergonomia Orientada ao Condutor</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.02] text-balance">
              Microfibra Race-Tex, painel digital curvo e comandos diretos.
            </h2>
          </div>

          <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
            Clique nos pontos do painel ou selecione um elemento abaixo para aproximar os instrumentos, o volante GT Sport, o console PDK e os acabamentos da cabine.
          </p>
        </div>

        {/* Interactive Cockpit Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 relative rounded-sm border border-white/12 bg-[#08090C] overflow-hidden flex flex-col justify-between">
            <div className="aspect-[16/9] relative overflow-hidden">
              <div
                className="relative w-full h-full will-change-transform transition-transform duration-500 ease-out"
                style={{ transform: focusTransform }}
              >
                <SafeImage
                  src={VEHICLE_IMAGES.interiorCockpit}
                  alt="Cockpit do motorista do Porsche 911 Carrera GTS 2025 com painel curvo de 12,6 polegadas e volante em Race-Tex"
                  className="w-full h-full object-cover"
                />

                {INTERIOR_HOTSPOTS.map((spot) => {
                  const isSelected = activeSpot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSelectSpot(spot, true)}
                      aria-label={`Aproximar ${spot.title}`}
                      aria-pressed={isSelected}
                      style={{
                        left: `${spot.xPercent}%`,
                        top: `${spot.yPercent}%`,
                        transform: `translate(-50%, -50%) scale(${zoomed ? 0.78 : 1})`,
                      }}
                      className={`absolute z-10 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                        isSelected
                          ? 'bg-[#DC2626] border-white text-white shadow-lg'
                          : 'bg-[#08090C]/85 border-white/75 text-white hover:bg-[#B91C1C]'
                      }`}
                    >
                      +
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-white/8 bg-[#111318] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-neutral-300">
                <span className="font-semibold text-white">{activeSpot.title}</span>
                <span aria-hidden="true" className="mx-2 text-neutral-600">
                  ·
                </span>
                <span className="text-neutral-400">{activeSpot.detail}</span>
              </div>

              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-200 bg-white/6 hover:bg-white/12 border border-white/12 rounded-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#DC2626]"
              >
                {zoomed ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Visão geral</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Aproximar detalhe</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Selector + Seats/Console Card */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="rounded-sm border border-white/12 bg-[#111318] p-5 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#DC2626]">{activeSpot.category}</p>
                <h3 className="text-lg font-semibold text-white">{activeSpot.title}</h3>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">{activeSpot.description}</p>

              <div className="pt-3 border-t border-white/8 grid grid-cols-1 gap-1.5">
                {INTERIOR_HOTSPOTS.map((spot) => {
                  const isSelected = activeSpot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSelectSpot(spot, true)}
                      className={`px-3 py-2 rounded-sm text-left text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] ${
                        isSelected
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-white/4 text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {spot.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-sm border border-white/12 bg-[#111318] overflow-hidden flex-1 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={VEHICLE_IMAGES.interiorSeats}
                  alt="Bancos esportivos Plus em couro preto e Race-Tex com costura Vermelho Carmim no Porsche 911 Carrera GTS"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-5 border-t border-white/8 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Bancos Sport Plus & Bagagem
                  </h3>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    Apoio lateral elevado com revestimento em Race-Tex e couro. Atrás dos bancos dianteiros há até 373 L de espaço útil, somados aos 135 L do compartimento dianteiro.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs text-neutral-300 font-mono tabular-nums">
                  <span>Frunk: 135 L</span>
                  <span>Cabine traseira: até 373 L</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
