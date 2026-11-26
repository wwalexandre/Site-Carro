import { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  MoveHorizontal,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  EXTERIOR_COLORS,
  SHOWROOM_ANGLES,
  type ExteriorColorOption,
  type ShowroomAngle,
  type ShowroomHotspot,
} from '../data/vehicleData';
import { SafeImage } from './SafeImage';

export function InteractiveShowroom() {
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const [angleIndex, setAngleIndex] = useState(0);
  const [selectedColorId, setSelectedColorId] = useState<ExteriorColorOption['id']>('carmine');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [autoCycle, setAutoCycle] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<ShowroomHotspot | null>(null);

  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    panX: number;
    panY: number;
    moved: boolean;
  } | null>(null);

  const currentAngle: ShowroomAngle = SHOWROOM_ANGLES[angleIndex];
  const currentColor =
    EXTERIOR_COLORS.find((c) => c.id === selectedColorId) ?? EXTERIOR_COLORS[0];

  const displayedImage =
    currentAngle.supportsColorSwitch ? currentColor.image : currentAngle.image;

  // Auto cycle angles when enabled
  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setAngleIndex((prev) => (prev + 1) % SHOWROOM_ANGLES.length);
      setActiveHotspot(null);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  // Listen to native fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleSelectAngle = (idx: number) => {
    setAutoCycle(false);
    setAngleIndex(idx);
    setActiveHotspot(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleSelectColor = (colorId: ExteriorColorOption['id']) => {
    setAutoCycle(false);
    setSelectedColorId(colorId);
    if (!currentAngle.supportsColorSwitch) {
      setAngleIndex(0);
      setActiveHotspot(null);
    }
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleReset = () => {
    setAutoCycle(false);
    setAngleIndex(0);
    setSelectedColorId('carmine');
    setActiveHotspot(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleZoomStep = (nextZoom: number) => {
    const clamped = Math.max(1, Math.min(2.4, Number(nextZoom.toFixed(2))));
    setZoom(clamped);
    if (clamped === 1) {
      setPan({ x: 0, y: 0 });
    }
  };

  const handleHotspotClick = (hotspot: ShowroomHotspot) => {
    setAutoCycle(false);
    setActiveHotspot(hotspot);
    const targetZoom = hotspot.focusZoom;
    const offsetX = (50 - hotspot.xPercent) * (targetZoom - 1) * 0.75;
    const offsetY = (50 - hotspot.yPercent) * (targetZoom - 1) * 0.75;
    setZoom(targetZoom);
    setPan({ x: offsetX, y: offsetY });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    setAutoCycle(false);
    setIsDragging(true);
    dragStartRef.current = {
      clientX: event.clientX,
      clientY: event.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = event.clientX - dragStartRef.current.clientX;
    const dy = event.clientY - dragStartRef.current.clientY;

    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }

    if (zoom > 1.05) {
      // Pan smoothly when zoomed in
      const maxShift = (zoom - 1) * 26;
      const nextX = Math.max(
        -maxShift,
        Math.min(maxShift, dragStartRef.current.panX + dx * 0.12),
      );
      const nextY = Math.max(
        -maxShift,
        Math.min(maxShift, dragStartRef.current.panY + dy * 0.12),
      );
      setPan({ x: nextX, y: nextY });
    } else if (Math.abs(dx) >= 75) {
      // Horizontal drag switches studio angles
      const step = dx > 0 ? -1 : 1;
      const nextIdx = (angleIndex + step + SHOWROOM_ANGLES.length) % SHOWROOM_ANGLES.length;
      setAngleIndex(nextIdx);
      setActiveHotspot(null);
      dragStartRef.current.clientX = event.clientX;
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (stageWrapperRef.current?.requestFullscreen) {
          await stageWrapperRef.current.requestFullscreen();
        }
      } catch {
        // Fallback overlay handles fullscreen gracefully inside restricted iframes
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore if not in native fullscreen
      }
    }
  };

  const visibleHotspots =
    selectedColorId === 'carmine' || !currentAngle.supportsColorSwitch
      ? currentAngle.hotspots
      : currentAngle.hotspots.slice(0, 3);

  return (
    <section
      id="showroom"
      className="py-20 lg:py-28 bg-[#08090C] border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
              <span>03. Showroom Interativo</span>
              <span aria-hidden="true">·</span>
              <span>Visualização Multiângulo de Estúdio</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
              Inspecione cada ângulo e componente do 911 Carrera GTS.
            </h2>
          </div>

          <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
            Arraste horizontalmente sobre o estúdio para alternar os ângulos reais do veículo, aplique zoom ou clique nos marcadores para analisar peças em detalhe.
          </p>
        </div>

        {/* Interactive Stage */}
        <div
          ref={stageWrapperRef}
          className={`${
            isFullscreen
              ? 'fixed inset-0 z-50 bg-[#08090C] p-4 sm:p-8 flex flex-col justify-between'
              : 'relative rounded-sm border border-white/12 bg-[#0E1015]'
          }`}
        >
          {/* Top Control Bar inside Showroom */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#11131A]">
            {/* Angle Tabs */}
            <div
              role="tablist"
              aria-label="Ângulos do veículo"
              className="flex flex-wrap items-center gap-1.5"
            >
              {SHOWROOM_ANGLES.map((angle, idx) => {
                const isSelected = idx === angleIndex;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectAngle(idx)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] ${
                      isSelected
                        ? 'bg-[#B91C1C] text-white'
                        : 'bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {angle.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Utility Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleZoomStep(zoom - 0.35)}
                disabled={zoom <= 1}
                aria-label="Diminuir zoom"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/12 bg-white/5 text-neutral-200 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-xs text-neutral-300 tabular-nums w-12 text-center">
                {zoom.toFixed(1)}×
              </span>

              <button
                type="button"
                onClick={() => handleZoomStep(zoom + 0.35)}
                disabled={zoom >= 2.4}
                aria-label="Aumentar zoom"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/12 bg-white/5 text-neutral-200 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setAutoCycle((prev) => !prev)}
                aria-pressed={autoCycle}
                className={`inline-flex items-center gap-1.5 px-3 h-9 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] ${
                  autoCycle
                    ? 'border-[#DC2626] bg-[#B91C1C]/20 text-white'
                    : 'border-white/12 bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {autoCycle ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Alternância automática</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Restaurar posição"
                className="inline-flex items-center gap-1.5 px-3 h-9 text-xs font-medium rounded-sm border border-white/12 bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Restaurar</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Sair da tela cheia' : 'Visualizar em tela cheia'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/12 bg-white/5 text-neutral-200 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Main Viewport Canvas + Hotspot Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-0">
            {/* Viewport Stage */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`lg:col-span-8 relative overflow-hidden bg-[#090B0F] select-none touch-pan-y ${
                zoom > 1.05 ? 'cursor-grab active:cursor-grabbing' : 'cursor-ew-resize'
              }`}
            >
              <div className="aspect-[16/9] w-full relative overflow-hidden">
                {/* Transformed Layer containing BOTH image and hotspots so coordinates remain locked */}
                <div
                  className="relative w-full h-full will-change-transform transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(${pan.x}%, ${pan.y}%, 0) scale(${zoom})`,
                  }}
                >
                  <SafeImage
                    src={displayedImage}
                    alt={`Porsche 911 Carrera GTS — ${currentAngle.label} (${
                      currentAngle.supportsColorSwitch ? currentColor.name : 'Vermelho Carmim'
                    })`}
                    loading="eager"
                    className="w-full h-full object-cover pointer-events-none"
                  />

                  {/* Interactive Hotspots locked in percentage coordinates */}
                  {visibleHotspots.map((spot) => {
                    const isActive = activeHotspot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleHotspotClick(spot)}
                        aria-label={`Inspecionar ${spot.title}`}
                        aria-pressed={isActive}
                        style={{
                          left: `${spot.xPercent}%`,
                          top: `${spot.yPercent}%`,
                          transform: `translate(-50%, -50%) scale(${1 / Math.sqrt(zoom)})`,
                        }}
                        className={`absolute z-20 group flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                          isActive
                            ? 'bg-[#DC2626] border-white text-white shadow-lg'
                            : 'bg-[#08090C]/85 border-white/75 text-white hover:bg-[#B91C1C] hover:border-white'
                        }`}
                      >
                        <span className="text-[11px] font-mono font-semibold tabular-nums">
                          +
                        </span>
                        <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2.5 py-1 rounded-sm bg-[#08090C]/95 border border-white/15 text-[11px] font-medium text-white whitespace-nowrap">
                          {spot.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom subtle interaction hint */}
              <div className="px-4 sm:px-6 py-2.5 border-t border-white/8 bg-[#0C0E13] flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <MoveHorizontal className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                  <span>
                    {zoom > 1.05
                      ? 'Arraste para mover a área ampliada'
                      : 'Arraste horizontalmente para alternar entre ângulos reais'}
                  </span>
                </div>
                <span className="font-mono text-neutral-300 tabular-nums">
                  {angleIndex + 1} / {SHOWROOM_ANGLES.length} · {currentAngle.label}
                </span>
              </div>
            </div>

            {/* Right Inspection & Color Panel */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#111318] p-5 sm:p-6 flex flex-col justify-between gap-6">
              {/* Color Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-neutral-400">
                    Acabamento Exterior
                  </span>
                  <span className="text-xs font-medium text-white">
                    {currentAngle.supportsColorSwitch ? currentColor.name : 'Vermelho Carmim'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {EXTERIOR_COLORS.map((color) => {
                    const isSelected =
                      selectedColorId === color.id && currentAngle.supportsColorSwitch;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => handleSelectColor(color.id)}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-sm border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] ${
                          isSelected
                            ? 'border-white bg-white/10 text-white'
                            : 'border-white/10 bg-white/3 text-neutral-300 hover:bg-white/8'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                          style={{ backgroundColor: color.swatchHex }}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-medium truncate">{color.name}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-neutral-400">
                  {currentAngle.supportsColorSwitch
                    ? currentColor.note
                    : 'Série multiângulo completa disponível em Vermelho Carmim.'}
                </p>
              </div>

              {/* Active Hotspot Inspection Card or Prompt */}
              <div className="border-t border-white/10 pt-5 flex-1 flex flex-col justify-between">
                {activeHotspot ? (
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-[#DC2626]">
                          {activeHotspot.category}
                        </p>
                        <h3 className="text-lg font-semibold text-white mt-0.5">
                          {activeHotspot.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        aria-label="Fechar inspeção do componente"
                        onClick={() => {
                          setActiveHotspot(null);
                          handleZoomStep(1);
                        }}
                        className="p-1.5 text-neutral-400 hover:text-white border border-white/10 rounded-sm cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-[#08090C]">
                      <SafeImage
                        src={activeHotspot.detailImage}
                        alt={activeHotspot.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {activeHotspot.description}
                    </p>

                    <div className="pt-2 border-t border-white/8 flex items-center justify-between text-xs">
                      <span className="text-neutral-400">Especificação</span>
                      <span className="font-mono text-white tabular-nums">
                        {activeHotspot.metric}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        Componentes deste ângulo
                      </h3>
                      <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                        Selecione um ponto diretamente sobre o veículo ou na lista abaixo para ampliar o detalhe técnico.
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {visibleHotspots.map((spot) => (
                        <li key={spot.id}>
                          <button
                            type="button"
                            onClick={() => handleHotspotClick(spot)}
                            className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-sm border border-white/10 bg-white/3 hover:bg-white/8 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">{spot.title}</p>
                              <p className="text-[11px] text-neutral-400">{spot.category}</p>
                            </div>
                            <span className="font-mono text-[11px] text-neutral-300 tabular-nums shrink-0">
                              {spot.metric}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
