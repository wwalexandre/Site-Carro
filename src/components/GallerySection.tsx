import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Maximize2, Minimize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/vehicleData';
import { SafeImage } from './SafeImage';

type GalleryFilter = 'all' | 'exterior' | 'interior' | 'details';

const FILTER_OPTIONS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'details', label: 'Detalhes' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const filteredPhotos: GalleryPhoto[] =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === filter);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleModalFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        await modalRef.current?.requestFullscreen();
      } catch {
        // Fallback overlay already occupies full viewport
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
      } catch {
        // Ignore
      }
    }
  };

  return (
    <section
      id="galeria"
      className="py-20 lg:py-28 bg-[#0A0B0F] border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
              <span>Galeria Fotográfica</span>
              <span aria-hidden="true">·</span>
              <span>Alta Resolução de Estúdio</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
              Estudo visual em cada ângulo.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar fotografias"
            className="inline-flex items-center gap-1 p-1 bg-[#12151C] border border-white/10 rounded-sm self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(option.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] ${
                    active
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-neutral-300 hover:text-white hover:bg-white/6'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left rounded-sm border border-white/10 bg-[#111318] overflow-hidden hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626]"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-[#08090C]">
                <SafeImage
                  src={photo.image}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-[#08090C]/75 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <div className="p-4 border-t border-white/8 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">{photo.title}</h3>
                  <span className="text-[11px] text-neutral-400">{photo.categoryLabel}</span>
                </div>
                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#050608]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-neutral-300">
              <span className="font-mono tabular-nums text-neutral-400">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <span aria-hidden="true" className="text-neutral-600">
                ·
              </span>
              <span className="font-semibold text-white">{activePhoto.title}</span>
              <span aria-hidden="true" className="hidden sm:inline text-neutral-600">
                ·
              </span>
              <span className="hidden sm:inline text-neutral-400">{activePhoto.categoryLabel}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleModalFullscreen}
                aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/6 hover:bg-white/12 text-white flex items-center justify-center cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar ampliação"
                className="w-10 h-10 rounded-sm border border-white/15 bg-white/6 hover:bg-[#B91C1C] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length,
                )
              }
              aria-label="Foto anterior"
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-sm border border-white/15 bg-[#08090C]/80 hover:bg-[#B91C1C] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="max-w-5xl max-h-full w-full flex items-center justify-center">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.caption}
                loading="eager"
                className="max-h-[75vh] w-auto object-contain rounded-sm border border-white/10"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
              }
              aria-label="Próxima foto"
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-sm border border-white/15 bg-[#08090C]/80 hover:bg-[#B91C1C] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-xs sm:text-sm text-neutral-300 max-w-2xl mx-auto">
            {activePhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
}
