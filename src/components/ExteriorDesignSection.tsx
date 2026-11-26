import { VEHICLE_IMAGES } from '../data/vehicleData';
import { SafeImage } from './SafeImage';

const DESIGN_PILLARS = [
  {
    index: '01',
    title: 'Aletas Aerodinâmicas Verticais',
    description:
      'Exclusivas da linha GTS 992.2, cinco aletas ativas em cada tomada frontal regulam o fluxo de ar para os radiadores de alta tensão e freios em tempo real.',
  },
  {
    index: '02',
    title: 'Iluminação HD-Matrix LED Integrada',
    description:
      'Todas as funções de iluminação diurna e direcional foram unificadas nos faróis principais de quatro pontos, limpando o desenho do para-choque dianteiro.',
  },
  {
    index: '03',
    title: 'Proporções Traseiras & Escapamento GTS',
    description:
      'Para-lamas alargados abrigam pneus traseiros 315/30 ZR21 e envolvem a faixa luminosa contínua acima do difusor funcional com saídas esportivas dedicadas.',
  },
];

export function ExteriorDesignSection() {
  return (
    <section
      id="design"
      className="py-20 lg:py-28 bg-[#0A0B0F] border-t border-white/8 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-5 space-y-6 gs-reveal">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
              <span>02. Design Externo</span>
              <span aria-hidden="true">·</span>
              <span>Forma Orientada pelo Fluxo</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.02] text-balance">
              Cada superfície responde à pressão aerodinâmica e térmica.
            </h2>

            <p className="text-base text-neutral-300 leading-relaxed max-w-prose">
              Na geração 992.2, o 911 Carrera GTS substitui ornamentos estáticos por elementos funcionais. A carroceria em Vermelho Carmim destaca o contraste técnico entre o aço esculpido e os dutos em preto acetinado.
            </p>

            <div className="pt-4 space-y-6 border-t border-white/10">
              {DESIGN_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-1.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">
                      {pillar.index}.
                    </span>
                    <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                  </div>
                  <p className="text-sm text-neutral-400 leading-relaxed pl-7">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Asymmetric Photographic Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            <div className="sm:col-span-2 relative overflow-hidden rounded-sm border border-white/10 bg-[#111318] gs-parallax-media">
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={VEHICLE_IMAGES.angleSide}
                  alt="Perfil lateral completo do Porsche 911 Carrera GTS 2025 em Vermelho Carmim"
                  className="w-full h-full object-cover gs-zoom-image"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span>Silhueta Flyline · Suspensão PASM Sport (-10 mm)</span>
                <span className="font-mono text-neutral-300 tabular-nums">4.553 mm × 1.296 mm</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#111318] gs-reveal">
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={VEHICLE_IMAGES.detailHeadlight}
                  alt="Detalhe do farol HD-Matrix LED e aletas aerodinâmicas verticais do Porsche 911 Carrera GTS 992.2"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-4 border-t border-white/8">
                <h3 className="text-sm font-semibold text-white">Aletas Ativas & Matrix LED</h3>
                <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                  Direcionamento variável do ar frio para os trocadores térmicos.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#111318] gs-reveal">
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={VEHICLE_IMAGES.detailRear}
                  alt="Detalhe da lanterna contínua LED e escapamento esportivo traseiro do Porsche 911 Carrera GTS"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-4 border-t border-white/8">
                <h3 className="text-sm font-semibold text-white">Faixa Luminosa & Difusor GTS</h3>
                <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                  Escapamento esportivo em preto anodizado integrado ao extrator traseiro.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
