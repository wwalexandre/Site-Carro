import { useState } from 'react';
import { Calendar, CheckCircle2, FileText, MessageSquare } from 'lucide-react';
import { VEHICLE_IDENTITY, VEHICLE_IMAGES } from '../data/vehicleData';
import { SafeImage } from './SafeImage';

export type InquiryType = 'proposta' | 'test-drive' | 'consultor';

interface ConversionSectionProps {
  selectedInquiryType: InquiryType;
  onChangeInquiryType: (type: InquiryType) => void;
}

const INQUIRY_MODES: {
  id: InquiryType;
  label: string;
  title: string;
  description: string;
  icon: typeof FileText;
}[] = [
  {
    id: 'proposta',
    label: 'Solicitar proposta',
    title: 'Solicitação de Proposta Demonstrativa',
    description:
      'Simule o envio de interesse comercial para configuração e disponibilidade do 911 Carrera GTS 2025.',
    icon: FileText,
  },
  {
    id: 'test-drive',
    label: 'Agendar test drive',
    title: 'Agendamento de Test Drive Demonstrativo',
    description:
      'Escolha uma data fictícia e a unidade de preferência para experimentar o sistema T-Hybrid.',
    icon: Calendar,
  },
  {
    id: 'consultor',
    label: 'Falar com consultor',
    title: 'Atendimento com Consultor Demonstrativo',
    description:
      'Registre uma dúvida técnica sobre acabamentos, cores ou equipamentos de série.',
    icon: MessageSquare,
  },
];

export function ConversionSection({
  selectedInquiryType,
  onChangeInquiryType,
}: ConversionSectionProps) {
  const [displayName, setDisplayName] = useState('');
  const [city, setCity] = useState('');
  const [preferredChannel, setPreferredChannel] = useState<'mensagem' | 'visita'>('mensagem');
  const [preferredColor, setPreferredColor] = useState('Vermelho Carmim');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    protocol: string;
    modeLabel: string;
    name: string;
    color: string;
  } | null>(null);

  const currentMode =
    INQUIRY_MODES.find((m) => m.id === selectedInquiryType) ?? INQUIRY_MODES[0];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = displayName.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Informe um nome ou apelido fictício com pelo menos 2 caracteres.');
      return;
    }

    if (trimmedCity.length < 2) {
      setErrorMessage('Informe uma cidade de referência para a simulação.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRecord({
      protocol: `DEMO-9922-${randomCode}`,
      modeLabel: currentMode.label,
      name: trimmedName,
      color: preferredColor,
    });
  };

  return (
    <section
      id="conversao"
      className="py-20 lg:py-28 bg-[#08090C] border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Final Vehicle Presentation */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                <span>08. Próximo Passo</span>
                <span aria-hidden="true">·</span>
                <span>Experiência Comercial Demonstrativa</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.02] text-balance">
                {VEHICLE_IDENTITY.brand} {VEHICLE_IDENTITY.model} {VEHICLE_IDENTITY.year}.
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                Selecione uma das opções comerciais para testar o fluxo de solicitação demonstrativa. Valores comerciais, financiamentos e prazos de entrega devem ser consultados diretamente na rede oficial autorizada.
              </p>

              {/* Commercial Action Mode Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                {INQUIRY_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const active = mode.id === selectedInquiryType;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        onChangeInquiryType(mode.id);
                        setSubmittedRecord(null);
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-sm border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] ${
                        active
                          ? 'bg-[#B91C1C] border-[#DC2626] text-white'
                          : 'bg-white/5 border-white/12 text-neutral-200 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-sm border border-white/12 bg-[#111318] overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={VEHICLE_IMAGES.angleRear}
                  alt="Porsche 911 Carrera GTS 2025 em Vermelho Carmim visto de traseira 3/4"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span>911 Carrera GTS Coupé · Geração 992.2</span>
                <span className="font-mono text-neutral-200 tabular-nums">
                  541 cv · PDK 8 marchas
                </span>
              </div>
            </div>
          </div>

          {/* Demonstrative Lead Form */}
          <div className="lg:col-span-6 rounded-sm border border-white/12 bg-[#111318] p-6 sm:p-8 flex flex-col justify-between">
            {submittedRecord ? (
              <div className="flex-1 flex flex-col justify-center space-y-5 py-8">
                <div className="inline-flex items-center gap-2.5 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  <span className="text-sm font-semibold">
                    Simulação registrada com sucesso
                  </span>
                </div>

                <h3 className="font-display text-3xl font-semibold text-white">
                  Registro demonstrativo concluído
                </h3>

                <p className="text-sm text-neutral-300 leading-relaxed max-w-md">
                  Os dados informados por <strong className="text-white">{submittedRecord.name}</strong> foram processados apenas localmente nesta sessão de demonstração para a opção <strong className="text-white">{submittedRecord.modeLabel}</strong> na cor <strong className="text-white">{submittedRecord.color}</strong>. Nenhum dado pessoal real foi transmitido ou armazenado.
                </p>

                <div className="p-4 rounded-sm border border-white/10 bg-[#0A0C10] flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Código da simulação</span>
                  <span className="font-mono text-white tabular-nums">
                    {submittedRecord.protocol}
                  </span>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setDisplayName('');
                      setCity('');
                      setNotes('');
                    }}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-white/8 hover:bg-white/14 border border-white/15 rounded-sm transition-colors cursor-pointer"
                  >
                    Realizar nova simulação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1.5 pb-4 border-b border-white/10">
                  <h3 className="text-xl font-semibold text-white">{currentMode.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {currentMode.description}
                  </p>
                  <p className="text-[11px] text-neutral-400 pt-1">
                    Formulário exclusivamente demonstrativo: não insira CPF, telefone ou e-mail pessoal real durante testes.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="demo-name" className="block text-xs font-medium text-neutral-200">
                      Nome ou apelido fictício
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Ex.: Visitante Teste"
                      className="w-full h-11 px-3.5 text-sm text-white bg-[#090B0F] border border-white/15 rounded-sm focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="demo-city" className="block text-xs font-medium text-neutral-200">
                      Cidade de referência
                    </label>
                    <input
                      id="demo-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ex.: São Paulo"
                      className="w-full h-11 px-3.5 text-sm text-white bg-[#090B0F] border border-white/15 rounded-sm focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="demo-color" className="block text-xs font-medium text-neutral-200">
                      Cor de interesse
                    </label>
                    <select
                      id="demo-color"
                      value={preferredColor}
                      onChange={(e) => setPreferredColor(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm text-white bg-[#090B0F] border border-white/15 rounded-sm focus:outline-none focus:border-[#DC2626]"
                    >
                      <option value="Vermelho Carmim">Vermelho Carmim (Principal)</option>
                      <option value="Cinza Ardósia Neo">Cinza Ardósia Neo</option>
                      <option value="Azul Lugano">Azul Lugano</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-medium text-neutral-200">
                      Formato simulado
                    </span>
                    <div className="grid grid-cols-2 gap-2 h-11">
                      <button
                        type="button"
                        onClick={() => setPreferredChannel('mensagem')}
                        className={`text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                          preferredChannel === 'mensagem'
                            ? 'bg-white/12 border-white/40 text-white'
                            : 'bg-[#090B0F] border-white/15 text-neutral-400 hover:text-white'
                        }`}
                      >
                        Retorno digital
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreferredChannel('visita')}
                        className={`text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                          preferredChannel === 'visita'
                            ? 'bg-white/12 border-white/40 text-white'
                            : 'bg-[#090B0F] border-white/15 text-neutral-400 hover:text-white'
                        }`}
                      >
                        Visita ao showroom
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-notes" className="block text-xs font-medium text-neutral-200">
                    Observações de configuração (opcional)
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Interesse em detalhes sobre o eixo traseiro esterçante e interior Race-Tex."
                    className="w-full p-3.5 text-sm text-white bg-[#090B0F] border border-white/15 rounded-sm focus:outline-none focus:border-[#DC2626] resize-none"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {errorMessage}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Enviar solicitação demonstrativa
                  </button>
                  <span className="text-[11px] text-neutral-400">
                    Sem coleta de dados pessoais reais
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
