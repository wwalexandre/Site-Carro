export const VEHICLE_IDENTITY = {
  brand: 'Porsche',
  model: '911 Carrera GTS',
  generation: '992.2',
  year: 2025,
  primaryColorName: 'Vermelho Carmim',
  primaryColorHex: '#8E111B',
  subtitle: 'Primeiro 911 de produção em série com sistema T-Hybrid de alta performance.',
} as const;

export const VEHICLE_IMAGES = {
  hero: '/src/assets/images/hero_porsche_911_gts_1795718569305.jpg',
  angleFront: '/src/assets/images/angle_front_gts_1795718569883.jpg',
  angleSide: '/src/assets/images/angle_side_gts_1795718570327.jpg',
  angleRear: '/src/assets/images/angle_rear_gts_1795718571048.jpg',
  colorSlate: '/src/assets/images/color_slate_grey_gts_1795718572100.jpg',
  colorLugano: '/src/assets/images/color_lugano_blue_gts_1795718573441.jpg',
  interiorCockpit: '/src/assets/images/interior_cockpit_gts_1795718574781.jpg',
  interiorSeats: '/src/assets/images/interior_seats_console_gts_1795718573868.jpg',
  detailWheel: '/src/assets/images/detail_wheel_brake_gts_1795718574838.jpg',
  detailHeadlight: '/src/assets/images/detail_headlight_louvers_gts_1795718587833.jpg',
  detailRear: '/src/assets/images/detail_rear_exhaust_gts_1795718575829.jpg',
} as const;

export interface ExteriorColorOption {
  id: 'carmine' | 'slate' | 'lugano';
  name: string;
  swatchHex: string;
  image: string;
  note: string;
}

export const EXTERIOR_COLORS: ExteriorColorOption[] = [
  {
    id: 'carmine',
    name: 'Vermelho Carmim',
    swatchHex: '#8E111B',
    image: VEHICLE_IMAGES.hero,
    note: 'Cor principal de apresentação · Série completa de ângulos disponível',
  },
  {
    id: 'slate',
    name: 'Cinza Ardósia Neo',
    swatchHex: '#4B5056',
    image: VEHICLE_IMAGES.colorSlate,
    note: 'Acabamento metálico de estúdio · Perspectiva frontal 3/4',
  },
  {
    id: 'lugano',
    name: 'Azul Lugano',
    swatchHex: '#123A6E',
    image: VEHICLE_IMAGES.colorLugano,
    note: 'Acabamento metálico de estúdio · Perspectiva frontal 3/4',
  },
];

export interface ShowroomHotspot {
  id: string;
  title: string;
  category: string;
  xPercent: number;
  yPercent: number;
  focusZoom: number;
  description: string;
  metric: string;
  detailImage: string;
}

export interface ShowroomAngle {
  id: 'perspective-front' | 'front' | 'side' | 'rear';
  label: string;
  shortLabel: string;
  image: string;
  supportsColorSwitch: boolean;
  hotspots: ShowroomHotspot[];
}

export const SHOWROOM_ANGLES: ShowroomAngle[] = [
  {
    id: 'perspective-front',
    label: 'Perspectiva Frontal',
    shortLabel: '3/4 Frontal',
    image: VEHICLE_IMAGES.hero,
    supportsColorSwitch: true,
    hotspots: [
      {
        id: 'headlight-matrix',
        title: 'Faróis HD-Matrix LED',
        category: 'Iluminação',
        xPercent: 60.5,
        yPercent: 46.5,
        focusZoom: 1.85,
        description:
          'Assinatura diurna de 4 pontos integrada ao conjunto óptico principal, eliminando luzes auxiliares no para-choque e ampliando o fluxo de ar.',
        metric: 'Assinatura 4 pontos',
        detailImage: VEHICLE_IMAGES.detailHeadlight,
      },
      {
        id: 'active-louvers',
        title: 'Aletas Aerodinâmicas Ativas',
        category: 'Aerodinâmica',
        xPercent: 67.5,
        yPercent: 64.5,
        focusZoom: 2.0,
        description:
          'Cinco aletas verticais por entrada de ar que ajustam o direcionamento térmico aos radiadores conforme a demanda do conjunto T-Hybrid.',
        metric: '5 aletas ativas por lado',
        detailImage: VEHICLE_IMAGES.detailHeadlight,
      },
      {
        id: 'center-lock-wheels',
        title: 'Rodas Center-Lock & Freios GTS',
        category: 'Chassi e Rodagem',
        xPercent: 48.5,
        yPercent: 62.0,
        focusZoom: 1.95,
        description:
          'Rodas forjadas de cubo rápido em preto acetinado (20" dianteiras / 21" traseiras) com discos perfurados de 408 mm e pinças fixas de 6 pistões.',
        metric: '245/35 ZR20 · 408 mm',
        detailImage: VEHICLE_IMAGES.detailWheel,
      },
      {
        id: 'sportdesign-mirrors',
        title: 'Retrovisores SportDesign',
        category: 'Aerodinâmica',
        xPercent: 34.5,
        yPercent: 38.0,
        focusZoom: 1.8,
        description:
          'Carcaças esculpidas para reduzir turbulência lateral junto à coluna A, integradas ao acabamento preto acetinado do pacote GTS.',
        metric: 'Largura total 2.033 mm',
        detailImage: VEHICLE_IMAGES.angleSide,
      },
      {
        id: 'frunk-compartment',
        title: 'Compartimento Dianteiro (Frunk)',
        category: 'Funcionalidade',
        xPercent: 74.0,
        yPercent: 42.5,
        focusZoom: 1.7,
        description:
          'Com o motor boxer posicionado no eixo traseiro, o capô dianteiro abriga o compartimento de bagagens principal de 135 litros.',
        metric: '135 L dianteiro · até 373 L internos',
        detailImage: VEHICLE_IMAGES.angleFront,
      },
    ],
  },
  {
    id: 'front',
    label: 'Dianteira',
    shortLabel: 'Dianteira',
    image: VEHICLE_IMAGES.angleFront,
    supportsColorSwitch: false,
    hotspots: [
      {
        id: 'front-intake-louvers',
        title: 'Grade Frontal e Fluxo de Ar',
        category: 'Refrigeração',
        xPercent: 36.5,
        yPercent: 60.0,
        focusZoom: 1.95,
        description:
          'Difusor e entradas inferiores redesenhados para o 992.2, combinando aberturas adaptativas com sensores integrados de assistência.',
        metric: 'Bitola dianteira 1.602 mm',
        detailImage: VEHICLE_IMAGES.detailHeadlight,
      },
      {
        id: 'front-matrix-left',
        title: 'Conjunto Óptico Matrix LED',
        category: 'Iluminação',
        xPercent: 65.5,
        yPercent: 46.5,
        focusZoom: 1.9,
        description:
          'Projeção adaptativa de alta definição com controle individual de segmentos para evitar ofuscamento em rodovias.',
        metric: 'LED Matrix Integrado',
        detailImage: VEHICLE_IMAGES.detailHeadlight,
      },
    ],
  },
  {
    id: 'side',
    label: 'Lateral Esquerda',
    shortLabel: 'Lateral',
    image: VEHICLE_IMAGES.angleSide,
    supportsColorSwitch: false,
    hotspots: [
      {
        id: 'side-front-brake',
        title: 'Sistema de Freios Dianteiro',
        category: 'Frenagem',
        xPercent: 25.5,
        yPercent: 60.5,
        focusZoom: 2.0,
        description:
          'Pinças monobloco em alumínio de 6 pistões em vermelho sobre discos ventilados e perfurados de 408 x 36 mm.',
        metric: '408 mm · 6 pistões',
        detailImage: VEHICLE_IMAGES.detailWheel,
      },
      {
        id: 'side-rear-axle',
        title: 'Eixo Traseiro Esterçante & 21"',
        category: 'Dinâmica',
        xPercent: 76.5,
        yPercent: 60.5,
        focusZoom: 1.95,
        description:
          'De série no 911 Carrera GTS (992.2), o eixo traseiro esterçante reduz o raio de giro em baixa velocidade e eleva a estabilidade em alta.',
        metric: '315/30 ZR21 · Eixo ativo',
        detailImage: VEHICLE_IMAGES.detailWheel,
      },
      {
        id: 'side-flyline',
        title: 'Silhueta Flyline & PASM Sport',
        category: 'Proporções',
        xPercent: 52.0,
        yPercent: 34.5,
        focusZoom: 1.75,
        description:
          'Suspensão esportiva PASM rebaixada em 10 mm de série, preservando a linha clássica de teto inclinada do 911 desde 1963.',
        metric: 'Altura 1.296 mm · -10 mm PASM',
        detailImage: VEHICLE_IMAGES.angleSide,
      },
    ],
  },
  {
    id: 'rear',
    label: 'Traseira 3/4',
    shortLabel: 'Traseira',
    image: VEHICLE_IMAGES.angleRear,
    supportsColorSwitch: false,
    hotspots: [
      {
        id: 'rear-lightbar',
        title: 'Lanterna Contínua LED',
        category: 'Identidade Visual',
        xPercent: 74.5,
        yPercent: 46.0,
        focusZoom: 1.9,
        description:
          'Faixa luminosa tridimensional contínua com inscrição PORSCHE integrada e emblema Carrera GTS em acabamento escuro.',
        metric: 'Largura traseira 1.852 mm',
        detailImage: VEHICLE_IMAGES.detailRear,
      },
      {
        id: 'rear-exhaust-engine',
        title: 'Escapamento Esportivo & Motor T-Hybrid',
        category: 'Propulsão',
        xPercent: 72.5,
        yPercent: 68.5,
        focusZoom: 2.0,
        description:
          'Sob a tampa traseira trabalha o novo Boxer 3.6L T-Hybrid com turbocompressor elétrico, alimentando o escapamento esportivo GTS em posição elevada.',
        metric: '541 cv · 610 Nm',
        detailImage: VEHICLE_IMAGES.detailRear,
      },
      {
        id: 'rear-wheel-track',
        title: 'Bitola Traseira Alargada',
        category: 'Tração',
        xPercent: 40.5,
        yPercent: 62.0,
        focusZoom: 1.9,
        description:
          'Pneus traseiros 315/30 ZR21 acoplados à transmissão PDK de 8 velocidades com motor elétrico síncrono integrado.',
        metric: '315/30 ZR21 · 380 mm',
        detailImage: VEHICLE_IMAGES.detailWheel,
      },
    ],
  },
];

export interface InteriorHotspot {
  id: string;
  title: string;
  category: string;
  xPercent: number;
  yPercent: number;
  description: string;
  detail: string;
  previewImage: string;
}

export const INTERIOR_HOTSPOTS: InteriorHotspot[] = [
  {
    id: 'digital-cluster',
    title: 'Painel Digital Curvo 12,6"',
    category: 'Instrumentação',
    xPercent: 30.5,
    yPercent: 38.0,
    description:
      'Pela primeira vez no 911, o quadro de instrumentos adota tela curva de 12,6 polegadas de alta resolução com até sete layouts configuráveis, incluindo o clássico mostrador de 5 relógios com conta-giros central.',
    detail: 'Tela curva OLED/TFT 12,6" · Modo Clássico 5 relógios',
    previewImage: VEHICLE_IMAGES.interiorCockpit,
  },
  {
    id: 'gt-steering',
    title: 'Volante GT Sport em Race-Tex',
    category: 'Ergonomia',
    xPercent: 32.0,
    yPercent: 52.0,
    description:
      'Aro revestido em microfibra Race-Tex para aderência constante, equipado de série com seletor giratório de modos de condução (Normal, Sport, Sport Plus, Wet) e aletas de troca do câmbio PDK.',
    detail: 'Race-Tex · Seletor de modos integrado',
    previewImage: VEHICLE_IMAGES.interiorCockpit,
  },
  {
    id: 'sport-chrono',
    title: 'Cronômetro Sport Chrono',
    category: 'Telemetria',
    xPercent: 55.2,
    yPercent: 30.2,
    description:
      'Relógio analógico-digital montado no topo do painel central, integrado ao pacote Sport Chrono de série no Carrera GTS para cronometragem de voltas e modo Sport Response.',
    detail: 'Pacote Sport Chrono de série',
    previewImage: VEHICLE_IMAGES.interiorCockpit,
  },
  {
    id: 'pcm-display',
    title: 'Central Multimídia PCM 10,9"',
    category: 'Conectividade',
    xPercent: 64.5,
    yPercent: 45.0,
    description:
      'Porsche Communication Management com tela sensível ao toque de 10,9 polegadas, Apple CarPlay e Android Auto sem fio, aplicativos nativos integrados e assistente de voz otimizado.',
    detail: 'PCM 10,9" · CarPlay & Android Auto',
    previewImage: VEHICLE_IMAGES.interiorCockpit,
  },
  {
    id: 'pdk-console',
    title: 'Console Central & Câmbio PDK 8',
    category: 'Transmissão',
    xPercent: 59.5,
    yPercent: 68.5,
    description:
      'Console elevado com acabamento em alumínio anodizado preto escovado, comando compacto do câmbio de dupla embreagem PDK de 8 marchas e compartimento refrigerado por indução para smartphone.',
    detail: 'PDK 8 marchas · Alumínio escovado',
    previewImage: VEHICLE_IMAGES.interiorSeats,
  },
];

export interface SpecMetric {
  label: string;
  value: number;
  decimals?: number;
  unit: string;
  context: string;
}

export const HERO_KEY_METRICS: SpecMetric[] = [
  {
    label: 'Potência Combinada',
    value: 541,
    unit: 'cv',
    context: 'Sistema T-Hybrid @ 6.500 rpm',
  },
  {
    label: 'Torque Combinado',
    value: 610,
    unit: 'Nm',
    context: 'Boxer 3.6L + Motor Elétrico',
  },
  {
    label: '0 a 100 km/h',
    value: 3.4,
    decimals: 1,
    unit: 's',
    context: 'Com Pacote Sport Chrono de série',
  },
  {
    label: 'Velocidade Máxima',
    value: 312,
    unit: 'km/h',
    context: 'Dados oficiais Porsche 992.2',
  },
];

export interface SpecGroup {
  id: string;
  title: string;
  items: { label: string; value: string }[];
}

export const TECHNICAL_SPEC_GROUPS: SpecGroup[] = [
  {
    id: 'powertrain',
    title: 'Motorização T-Hybrid',
    items: [
      { label: 'Arquitetura', value: 'Boxer 6 cilindros 3.6L + e-turbo elétrico' },
      { label: 'Potência do motor a combustão', value: '485 cv (357 kW)' },
      { label: 'Motor elétrico no PDK', value: '54 cv (41 kW) / 150 Nm' },
      { label: 'Potência combinada do sistema', value: '541 cv (398 kW) @ 6.500 rpm' },
      { label: 'Torque máximo combinado', value: '610 Nm' },
      { label: 'Bateria de alta tensão', value: '1,9 kWh (íons de lítio, 400 V)' },
    ],
  },
  {
    id: 'transmission-chassis',
    title: 'Transmissão, Freios e Chassi',
    items: [
      { label: 'Transmissão', value: 'PDK de dupla embreagem, 8 marchas' },
      { label: 'Suspensão de série', value: 'PASM Sport (-10 mm) com amortecimento ativo' },
      { label: 'Direção', value: 'Eixo traseiro esterçante de série' },
      { label: 'Freios dianteiros', value: 'Discos perfurados 408 x 36 mm · 6 pistões' },
      { label: 'Freios traseiros', value: 'Discos perfurados 380 x 30 mm · 4 pistões' },
      { label: 'Rodas e pneus', value: '245/35 ZR20 (diant.) · 315/30 ZR21 (tras.)' },
    ],
  },
  {
    id: 'dimensions-capacity',
    title: 'Dimensões, Peso e Capacidades',
    items: [
      { label: 'Comprimento / Entre-eixos', value: '4.553 mm / 2.450 mm' },
      { label: 'Largura (sem / com espelhos)', value: '1.852 mm / 2.033 mm' },
      { label: 'Altura total', value: '1.296 mm' },
      { label: 'Peso em ordem de marcha (DIN)', value: '1.595 kg (faixa 1.570–1.670 kg)' },
      { label: 'Porta-malas dianteiro (Frunk)', value: '135 litros (até 373 L atrás dos bancos)' },
      { label: 'Tanque de combustível', value: '63 litros (opcional 84 litros)' },
    ],
  },
  {
    id: 'consumption-safety',
    title: 'Consumo WLTP, Tecnologia e Segurança',
    items: [
      { label: 'Combustível', value: 'Gasolina (sistema híbrido auto-recarregável)' },
      { label: 'Consumo combinado (WLTP)', value: '10,5 – 10,7 L/100 km' },
      { label: 'Emissões de CO₂ (WLTP)', value: '~238 g/km' },
      { label: 'Assistência de condução', value: 'Warn and Brake Assist · Lane Keep · ParkAssist' },
      { label: 'Sistemas opcionais de segurança', value: 'ACC · Porsche InnoDrive · Visão Noturna' },
      { label: 'Iluminação', value: 'Faróis HD-Matrix LED com assinatura 4 pontos' },
    ],
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'exterior' | 'interior' | 'details';
  categoryLabel: string;
  image: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-hero',
    title: 'Presença Arquitetônica',
    caption: 'Porsche 911 Carrera GTS (992.2) em Vermelho Carmim sob iluminação cenográfica de estúdio.',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: VEHICLE_IMAGES.hero,
  },
  {
    id: 'gal-side',
    title: 'Proporção Flyline 992.2',
    caption: 'Perfil lateral completo destacando suspensão PASM Sport (-10 mm) e rodas Center-Lock.',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: VEHICLE_IMAGES.angleSide,
  },
  {
    id: 'gal-rear',
    title: 'Traseira Esculpida e Difusor GTS',
    caption: 'Faixa luminosa contínua em LED, para-lamas alargados e escapamento esportivo central.',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: VEHICLE_IMAGES.angleRear,
  },
  {
    id: 'gal-front',
    title: 'Dianteira Simétrica',
    caption: 'Entradas de ar ativas com controle térmico dedicado ao conjunto T-Hybrid.',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: VEHICLE_IMAGES.angleFront,
  },
  {
    id: 'gal-lugano',
    title: 'Variação Azul Lugano',
    caption: 'Acabamento metálico Azul Lugano combinado às pinças vermelhas de 6 pistões.',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: VEHICLE_IMAGES.colorLugano,
  },
  {
    id: 'gal-slate',
    title: 'Variação Cinza Ardósia Neo',
    caption: 'Pintura sóbria de estúdio realçando os vincos do capô e a largura da carroceria.',
    category: 'exterior',
    categoryLabel: 'Exterior',
    image: VEHICLE_IMAGES.colorSlate,
  },
  {
    id: 'gal-cockpit',
    title: 'Cockpit Digital do Motorista',
    caption: 'Painel curvo de 12,6 polegadas, volante GT Sport em Race-Tex e cronômetro Sport Chrono.',
    category: 'interior',
    categoryLabel: 'Interior',
    image: VEHICLE_IMAGES.interiorCockpit,
  },
  {
    id: 'gal-seats',
    title: 'Bancos Sport Plus & Console',
    caption: 'Revestimento em couro preto e Race-Tex com costura contrastante Vermelho Carmim.',
    category: 'interior',
    categoryLabel: 'Interior',
    image: VEHICLE_IMAGES.interiorSeats,
  },
  {
    id: 'gal-louvers',
    title: 'HD-Matrix LED & Aletas Ativas',
    caption: 'Detalhe frontal das cinco aletas verticais móveis e bloco óptico de quatro pontos.',
    category: 'details',
    categoryLabel: 'Detalhes',
    image: VEHICLE_IMAGES.detailHeadlight,
  },
  {
    id: 'gal-wheel',
    title: 'Cubo Rápido 21" & Disco 408 mm',
    caption: 'Conjunto forjado em preto acetinado com pneus Michelin Pilot Sport e pinça monobloco.',
    category: 'details',
    categoryLabel: 'Detalhes',
    image: VEHICLE_IMAGES.detailWheel,
  },
  {
    id: 'gal-exhaust',
    title: 'Assinatura Traseira & Escape',
    caption: 'Saídas duplas em preto anodizado integradas ao difusor aerodinâmico traseiro.',
    category: 'details',
    categoryLabel: 'Detalhes',
    image: VEHICLE_IMAGES.detailRear,
  },
];
