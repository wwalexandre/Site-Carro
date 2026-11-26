import {
  HERO_KEY_METRICS,
  TECHNICAL_SPEC_GROUPS,
  VEHICLE_IMAGES,
} from '../data/vehicleData';
import { SafeImage } from './SafeImage';

const ENGINEERING_CHAPTERS = [
  {
    id: 'tecnologia',
    step: '05. Tecnologia',
    title: 'Propulsão T-Hybrid com turbocompressor elétrico',
    description:
      'Um motor elétrico integrado ao eixo do turbocompressor elimina o atraso de resposta e recupera energia dos gases de escape, alimentando a bateria leve de 1,9 kWh (400 V).',
    highlight: 'e-Turbo + Bateria 400 V',
  },
  {
    id: 'desempenho',
    step: '06. Motor e Desempenho',
    title: 'Boxer 3.6 litros e motor síncrono no PDK',
    description:
      'O novo seis cilindros boxer entrega 485 cv em conjunto com o motor elétrico acoplado à transmissão PDK de 8 marchas, atingindo 541 cv e 610 Nm com entrega imediata.',
    highlight: '541 cv · 610 Nm · 312 km/h',
  },
  {
    id: 'seguranca',
    step: '07. Segurança e Dinâmica',
    title: 'Eixo traseiro esterçante, PASM Sport e freios 408 mm',
    description:
      'De série no GTS 992.2, o esterçamento traseiro e a suspensão rebaixada em 10 mm trabalham com discos perfurados de 408 mm, Warn and Brake Assist e Lane Keep Assist.',
    highlight: 'PASM -10 mm · Discos 408 mm',
  },
];

export function PerformanceTechSafetySection() {
  return (
    <section
      id="ficha-tecnica"
      className="py-20 lg:py-28 bg-[#08090C] border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-20">
        {/* Scrollytelling Chapters 05, 06, 07 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-3 gs-reveal">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                <span>Engenharia 992.2</span>
                <span aria-hidden="true">·</span>
                <span>Tecnologia, Motor e Segurança</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.02] text-balance">
                Resposta instantânea sem abrir mão da pureza mecânica.
              </h2>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {ENGINEERING_CHAPTERS.map((chapter) => (
                <div key={chapter.id} className="py-6 space-y-2 gs-reveal">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#DC2626]">{chapter.step}</span>
                    <span className="font-mono text-xs text-neutral-300 tabular-nums">
                      {chapter.highlight}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{chapter.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {chapter.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-sm border border-white/12 bg-[#111318] overflow-hidden flex-1 flex flex-col gs-reveal">
              <div className="aspect-[4/3] lg:flex-1 overflow-hidden">
                <SafeImage
                  src={VEHICLE_IMAGES.detailWheel}
                  alt="Conjunto de roda Center-Lock de 21 polegadas, freio perfurado de 408 mm e pinça vermelha de 6 pistões"
                  className="w-full h-full object-cover gs-zoom-image"
                />
              </div>
              <div className="p-5 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Chassi, Cubo Rápido e Frenagem
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Rodas forjadas 20"/21" com pinças monobloco vermelhas de 6 pistões na dianteira.
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-200 tabular-nums">
                  408 mm / 380 mm
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Technical Specification Sheet */}
        <div className="space-y-10 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-neutral-400">
                Especificações Oficiais Verificadas · Porsche 911 Carrera GTS (992.2) 2025
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Ficha Técnica Completa
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2 md:pt-0">
              {HERO_KEY_METRICS.map((metric) => (
                <div key={`spec-${metric.label}`} className="border-t border-white/15 pt-2.5">
                  <p className="text-[11px] text-neutral-400">{metric.label}</p>
                  <p className="font-mono text-xl font-semibold text-white tabular-nums mt-0.5">
                    <span
                      className="gs-counter"
                      data-target={metric.value}
                      data-decimals={metric.decimals ?? 0}
                    >
                      {metric.decimals
                        ? metric.value.toFixed(metric.decimals).replace('.', ',')
                        : metric.value}
                    </span>{' '}
                    <span className="text-xs font-normal text-neutral-400">{metric.unit}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECHNICAL_SPEC_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-sm border border-white/10 bg-[#111318] p-6 space-y-4 gs-reveal"
              >
                <h3 className="text-base font-semibold text-white pb-3 border-b border-white/10">
                  {group.title}
                </h3>
                <dl className="divide-y divide-white/8">
                  {group.items.map((item) => (
                    <div
                      key={item.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                    >
                      <dt className="text-xs text-neutral-400">{item.label}</dt>
                      <dd className="text-xs sm:text-sm font-medium text-neutral-100 font-mono tabular-nums sm:text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
