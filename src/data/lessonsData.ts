export interface LessonPreview {
  id: string;
  number: string;
  title: string;
  reference: string;
  situation: string;
  principle: string;
  jesusStep: string;
  commonMistake: string;
  dailyAction: string;
  prayer: string;
  image: string;
  themeColor: string;
}

export interface BonusItem {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  benefit: string;
  originalValue: string;
  accentHex: string;
  pagesLabel: string;
  coverImage: string;
}

export const IMAGES = {
  heroMockup: '/src/assets/images/guia_eletricista_pro.png',
  sheetResidential: '/src/assets/images/ficha_visual_residencial_1795566059739.jpg',
  sheetIndustrial: '/src/assets/images/ficha_visual_industrial_1795566060220.jpg',
  conventionalBefore: '/src/assets/images/eletricista_texto_convencional_1795566058739.jpg',
  studyLifestyle: '/src/assets/images/estudo_eletricista_bancada_1795566060243.jpg',
  comparisonClean: '/src/assets/images/comparacao_quadro_detalhado.png',
  comparisonMessy: '/src/assets/images/comparacao_quadro_desorganizado.png',
} as const;

export const HERO_DATA = {
  offerBarText: 'CONDIÇÃO ESPECIAL DE ACESSO · DISPONÍVEL HOJE',
  kicker: '180 fichas técnicas ilustradas.',
  titleBrandStart: 'Guia Avançado do ',
  titleBrandHighlight: 'Eletricista PRO',
  headline:
    'Domine os conceitos das instalações elétricas residenciais e industriais com 180 fichas visuais que tornam o conhecimento técnico muito mais fácil de entender.',
  lead: 'Conheça as 18 instalações elétricas que fazem parte da rotina profissional, através de ilustrações detalhadas, diagramas e explicações objetivas, reunidas em um único material.',
  bullets: [
    '18 instalações elétricas residenciais e industriais.',
    '180 fichas técnicas ilustradas.',
    'Conhecimento organizado de forma visual e didática.',
    'Consulte pelo celular, computador ou tablet.',
  ],
  cta: 'QUERO MEU GUIA ELETRICISTA PRO',
  socialProof: 'Conhecimento técnico na palma da sua mão.',
  avatars: [
    {
      initials: 'CS',
      name: 'Carlos Silva',
      bg: '#0B0F14',
      color: '#FACC15',
      image: '/src/assets/images/avatar_01.jpg',
    },
    {
      initials: 'RM',
      name: 'Ricardo Mendes',
      bg: '#1E40AF',
      color: '#FFFFFF',
      image: '/src/assets/images/avatar_02.jpg',
    },
    {
      initials: 'FA',
      name: 'Felipe Almeida',
      bg: '#FACC15',
      color: '#0B0F14',
      image: '/src/assets/images/avatar_03.jpg',
    },
    {
      initials: 'LS',
      name: 'Lucas Santos',
      bg: '#162D59',
      color: '#FFFFFF',
      image: '/src/assets/images/avatar_04.jpg',
    },
  ],
};

export const PAIN_DATA = {
  title: 'Existe uma grande diferença entre conhecer elétrica e compreender uma instalação de verdade.',
  subtitle: 'Você já passou por alguma dessas situações?',
  chips: [
    { id: 'esquema', text: 'Fica em dúvida ao interpretar um esquema elétrico.' },
    { id: 'videos', text: 'Precisa procurar diversos vídeos para entender um único assunto.' },
    { id: 'revisao', text: 'Esquece conceitos importantes por falta de revisão.' },
    { id: 'diagramas', text: 'Encontra diagramas difíceis de interpretar.' },
    { id: 'complexas', text: 'Tem dificuldade para compreender instalações mais complexas.' },
    { id: 'evolucao', text: 'Sente que precisa ampliar seu conhecimento para evoluir na profissão.' },
  ],
  closingBold:
    'O problema nem sempre é a falta de experiência. Muitas vezes, é a forma complicada como o conhecimento elétrico é apresentado.',
  closingSub: 'Foi para mudar isso que desenvolvemos o Guia Avançado do Eletricista PRO.',
};

export const LESSON_PREVIEWS: LessonPreview[] = [
  {
    id: 'ficha-01',
    number: 'Ficha 01',
    title: 'Ligação do Sensor de Presença',
    reference: 'Instalação 16 · Pág. 93',
    situation: 'Quando você precisa ligar sensor de presença com dois refletores em paralelo.',
    principle:
      'A identificação exata de fase, neutro e retorno do sensor garante acionamento automático seguro.',
    jesusStep: 'Conectar o neutro comum aos refletores, alimentar o sensor com fase e ligar a saída de retorno.',
    commonMistake: 'Inverter os fios de fase e retorno do sensor ou deixar emendas frouxas sem conferência.',
    dailyAction: 'Confira os 3 passos ilustrados da ficha e teste todas as conexões antes de energizar.',
    prayer: 'Passo a passo ilustrado para consulta imediata na bancada ou no celular.',
    image: '/src/assets/images/ficha_previa_01.jpg',
    themeColor: '#0B0F14',
  },
  {
    id: 'ficha-02',
    number: 'Ficha 02',
    title: 'Ferramentas, Materiais e Preparação',
    reference: 'Instalação 16 · Pág. 92',
    situation: 'Antes de iniciar a montagem elétrica para garantir organização e segurança.',
    principle:
      'Separar ferramentas isoladas, conectores compatíveis e confirmar ausência de tensão evita erros.',
    jesusStep: 'Identificar os fios do sensor (vermelho, azul e preto) e conferir a lista completa de materiais.',
    commonMistake: 'Iniciar a instalação sem confirmar ausência de tensão ou sem verificar o esquema do fabricante.',
    dailyAction: 'Revise o checklist de preparação da ficha antes de abrir qualquer ponto de iluminação.',
    prayer: 'Preparação organizada reduz o tempo de execução e elimina falhas de montagem.',
    image: '/src/assets/images/ficha_previa_02.jpg',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-03',
    number: 'Ficha 03',
    title: 'Substituição e Ligação dos Condutores',
    reference: 'Instalação 15 · Pág. 89',
    situation: 'Ao substituir um interruptor simples por um interruptor inteligente em caixa 4×2.',
    principle:
      'Interruptores inteligentes exigem conexão correta de fase (L), neutro (N), retorno (L2) e terra.',
    jesusStep: 'Remover o conjunto antigo com circuito desligado e transferir cada condutor ao borne exato.',
    commonMistake: 'Deixar o condutor antigo sem isolamento ou inverter fase com o retorno da lâmpada.',
    dailyAction: 'Siga a legenda de cores da ficha para conferir cada borne antes de religar o disjuntor.',
    prayer: 'Automação residencial descomplicada com diagramas fotográficos reais.',
    image: '/src/assets/images/ficha_previa_03.jpg',
    themeColor: '#0B0F14',
  },
  {
    id: 'ficha-04',
    number: 'Ficha 04',
    title: 'Instalando o Disjuntor Bifásico',
    reference: 'Instalação 12 · Pág. 69',
    situation: 'Ao adaptar um circuito de tomada específica com proteção bifásica no trilho DIN.',
    principle:
      'O disjuntor bifásico secciona simultaneamente as duas fases do circuito com proteção coordenada.',
    jesusStep: 'Posicionar o disjuntor no trilho DIN, identificar a fase existente e transferir para a nova proteção.',
    commonMistake: 'Reaproveitar fios sem identificação prévia e gerar inversão na remontagem do quadro.',
    dailyAction: 'Acompanhe os 4 passos visuais da ficha para manter cada condutor devidamente identificado.',
    prayer: 'Clareza visual em cada etapa dentro do quadro de distribuição.',
    image: '/src/assets/images/ficha_previa_04.jpg',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-05',
    number: 'Ficha 05',
    title: 'Verificação da Tomada 127 V',
    reference: 'Instalação 12 · Pág. 67',
    situation: 'Para confirmar tensão presente e identificar fase, neutro e aterramento com multímetro.',
    principle:
      'Nunca utilize apenas a cor do fio como referência sem antes medir e confirmar o circuito.',
    jesusStep: 'Configurar o multímetro em tensão alternada (V~), medir os orifícios e checar os condutores.',
    commonMistake: 'Confiar cegamente nas cores antigas dos cabos sem testar com instrumento de medição.',
    dailyAction: 'Execute o roteiro de medição em 4 etapas mostrado nos quadros ilustrados da ficha.',
    prayer: 'Medição prévia é a base de qualquer manutenção elétrica confiável.',
    image: '/src/assets/images/ficha_previa_05.jpg',
    themeColor: '#0B0F14',
  },
  {
    id: 'ficha-06',
    number: 'Ficha 06',
    title: 'Conhecendo o Quadro de Distribuição',
    reference: 'Instalação 11 · Pág. 50',
    situation: 'Para dominar a função de disjuntor geral, DR, DPS e barramentos de neutro e terra.',
    principle:
      'O quadro de distribuição concentra os dispositivos de seccionamento, proteção contra surtos e fugas.',
    jesusStep: 'Localizar cada componente no diagrama rotulado e associar às funções de fase, neutro e terra.',
    commonMistake: 'Confundir barramento de neutro com barramento de terra ou omitir o dispositivo DR.',
    dailyAction: 'Use o mapa visual da ficha para revisar a arquitetura completa de um QDC moderno.',
    prayer: 'Visão clara de todos os componentes essenciais do quadro elétrico.',
    image: '/src/assets/images/ficha_previa_06.jpg',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-07',
    number: 'Ficha 07',
    title: 'Instalação com Interruptor — Método 1',
    reference: 'Instalação 07 · Pág. 46',
    situation: 'Quando o interruptor permite acender a lâmpada manualmente sem desativar o sensor.',
    principle:
      'A ligação em paralelo do retorno mantém o sensor ativo enquanto garante controle manual opcional.',
    jesusStep: 'Levar a fase ao interruptor, conectar a saída ao retorno do sensor e testar os dois acionamentos.',
    commonMistake: 'Interromper a alimentação do próprio sensor ao tentar instalar o interruptor manual.',
    dailyAction: 'Compare os 4 diagramas sequenciais da ficha para visualizar exatamente onde fazer a derivação.',
    prayer: 'Esquemas passo a passo que tornam ligações combinadas fáceis de entender.',
    image: '/src/assets/images/ficha_previa_07.jpg',
    themeColor: '#0B0F14',
  },
  {
    id: 'ficha-08',
    number: 'Ficha 08',
    title: 'Preparando a Instalação do Chuveiro',
    reference: 'Instalação 06 · Pág. 35',
    situation: 'Ao preparar o ponto hidráulico, fita veda-rosca, condutores e conectores compatíveis.',
    principle:
      'Cargas elevadas como chuveiros exigem conectores dimensionados para a corrente e conferência da seção.',
    jesusStep: 'Retirar o selo, aplicar vedação, identificar fase/neutro/terra e usar conectores WAGO adequados.',
    commonMistake: 'Fazer emendas precárias com fita isolante em circuito de alta potência sujeito a aquecimento.',
    dailyAction: 'Confira as orientações de preparação e conferência de condutores na ficha antes da ligação.',
    prayer: 'Conexões seguras evitam mau contato e superaquecimento em circuitos de alta carga.',
    image: '/src/assets/images/ficha_previa_08.jpg',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-09',
    number: 'Ficha 09',
    title: 'Teste Final e Sentido de Rotação',
    reference: 'Instalação 05 · Pág. 31',
    situation: 'Após instalar um ventilador de teto, para confirmar ventilação, exaustão e acabamento.',
    principle:
      'A inversão controlada dos fios do motor ajusta o sentido correto entre ventilação e exaustão.',
    jesusStep: 'Testar o acionamento, observar o giro das pás e inverter os cabos específicos se necessário.',
    commonMistake: 'Deixar emendas soltas sem conectores de torção dentro da canopla ou caixa de passagem.',
    dailyAction: 'Siga o diagrama da ficha para conferir ventilação, exaustão e acabamento final organizado.',
    prayer: 'Detalhes visuais que facilitam futuras manutenções e garantem acabamento profissional.',
    image: '/src/assets/images/ficha_previa_09.jpg',
    themeColor: '#0B0F14',
  },
  {
    id: 'ficha-10',
    number: 'Ficha 10',
    title: 'Preparação dos Condutores',
    reference: 'Módulo Base · Pág. 08',
    situation: 'Na hora de medir, decapar e preparar pontas de cabos para inserção nos bornes.',
    principle:
      'Decapar na medida correta sem danificar filamentos de cobre evita pontos quentes e mau contato.',
    jesusStep: 'Medir o comprimento útil, usar alicate decapador adequado e inspecionar os filamentos.',
    commonMistake: 'Morder ou cortar fios de cobre durante o desencapamento com ferramenta inadequada.',
    dailyAction: 'Consulte a referência visual da ficha para padronizar a decapagem dos seus condutores.',
    prayer: 'Capricho e técnica na preparação fazem toda a diferença na durabilidade da conexão.',
    image: '/src/assets/images/ficha_previa_10.jpg',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-11',
    number: 'Ficha 11',
    title: 'Preparação da Instalação de Tomada',
    reference: 'Módulo Base · Pág. 07',
    situation: 'Ao organizar módulos da tomada dupla, identificar condutores e conferir comprimentos na caixa.',
    principle:
      'Organizar a posição de fase, neutro e terra antes do aperto facilita a montagem e evita esforço nos cabos.',
    jesusStep: 'Separar módulos na bancada, identificar cada cabo e conferir folga adequada dentro da caixa.',
    commonMistake: 'Cortar os cabos curtos demais ou acomodá-los torcidos antes da fixação dos bornes.',
    dailyAction: 'Visualize os 4 quadros fotográficos da ficha para montar tomadas duplas com agilidade.',
    prayer: 'Organização prévia garante encaixe limpo, seguro e livre de folgas.',
    image: '/src/assets/images/ficha_previa_11.jpg',
    themeColor: '#0B0F14',
  },
  {
    id: 'ficha-12',
    number: 'Ficha 12',
    title: 'Fixação, Montagem e Testes Finais',
    reference: 'Módulo Base · Pág. 04',
    situation: 'Na etapa final de acomodar cabos, fixar suporte, religar disjuntor e testar a tomada.',
    principle:
      'Toda instalação concluída deve passar por inspeção visual e teste prático com testador ou multímetro.',
    jesusStep: 'Acomodar cabos sem forçar, fixar espelho alinhado, religar o circuito e validar fase/neutro/terra.',
    commonMistake: 'Entregar o ponto energizado sem testar polaridade e aterramento no testador de tomadas.',
    dailyAction: 'Siga os 6 passos numerados da ficha e confira o alerta de segurança antes de finalizar.',
    prayer: 'Testes finais garantem segurança para o usuário e tranquilidade para o profissional.',
    image: '/src/assets/images/ficha_previa_12.jpg',
    themeColor: '#1E40AF',
  },
];

export const MECHANISM_DATA = {
  title: 'Como nossas fichas visuais facilitam a compreensão das instalações elétricas?',
  cards: [
    {
      id: 'conceito',
      title: '01 — O conceito técnico',
      text: 'Cada ficha apresenta um assunto específico da elétrica, organizado de maneira objetiva para facilitar seu aprendizado.',
    },
    {
      id: 'visual',
      title: '02 — A representação visual',
      text: 'Ilustrações, símbolos e diagramas ajudam você a compreender informações que seriam mais difíceis de visualizar apenas lendo um texto.',
    },
    {
      id: 'funcionamento',
      title: '03 — A compreensão do funcionamento',
      text: 'Entenda a relação entre os componentes, suas funções e os princípios envolvidos em diferentes instalações.',
    },
    {
      id: 'revisao',
      title: '04 — A revisão simplificada',
      text: 'Consulte novamente os assuntos sempre que precisar revisar seu conhecimento, sem ter que procurar tudo do zero.',
    },
  ],
  closing: 'Aprenda de forma visual. Revise com facilidade. Evolua profissionalmente.',
  cta: 'QUERO AS 180 FICHAS VISUAIS',
};

export const COMPARISON_DATA = {
  title: 'O mesmo conhecimento técnico. Uma maneira completamente diferente de aprender.',
  lead: 'De um lado, páginas extensas, explicações complicadas e informações difíceis de localizar. Do outro, fichas visuais que organizam os conceitos em ilustrações, diagramas e explicações objetivas.',
  subtitle: 'Arraste e compare as duas formas de estudar.',
  beforeLabel: 'Material convencional',
  afterLabel: 'Guia Eletricista PRO',
  beforeSummaryTitle: 'Material convencional:',
  beforeSummaryText: 'Textos extensos e informações distribuídas em diversas páginas.',
  afterSummaryTitle: 'Guia Eletricista PRO:',
  afterSummaryText: 'Conhecimento ilustrado, organizado e fácil de consultar.',
  note: 'As fichas complementam os estudos técnicos, as normas aplicáveis e a formação profissional, tornando a revisão do conteúdo mais acessível.',
  cta: 'QUERO APRENDER DE FORMA VISUAL',
};

export const USAGE_SECTION = {
  title: 'Seu conhecimento técnico, sempre ao seu alcance.',
  subtitle:
    'Estude em casa, durante seus cursos, nos intervalos do trabalho ou sempre que precisar revisar um assunto.',
  closingLine1:
    'Não importa se você prefere estudar pelo celular ou imprimir suas fichas para organizar seu próprio material de consulta.',
  closingLine2:
    'O Guia Avançado do Eletricista PRO foi desenvolvido para facilitar o acesso ao conhecimento.',
};

export const USAGE_PHOTOS = [
  {
    src: '/src/assets/images/uso_eletricista_01.png',
    caption: 'Eletricista consultando o guia de instalação',
    tag: 'Na prática',
  },
  {
    src: '/src/assets/images/uso_eletricista_02.png',
    caption: 'Eletricistas consultando diagramas técnicos em conjunto',
    tag: 'Obra e campo',
  },
  {
    src: '/src/assets/images/uso_eletricista_03.png',
    caption: 'Estudo de instalações elétricas em casa',
    tag: 'Estudo em casa',
  },
  {
    src: '/src/assets/images/uso_eletricista_04.png',
    caption: 'Profissional com o Guia Eletricista PRO',
    tag: 'Guia PRO',
  },
  {
    src: '/src/assets/images/uso_eletricista_05.png',
    caption: 'Técnico eletricista consultando o guia pelo celular',
    tag: 'No celular',
  },
  {
    src: '/src/assets/images/uso_eletricista_06.png',
    caption: 'Workshop e treinamento prático de instalações elétricas',
    tag: 'Treinamento técnico',
  },
];

export const URGENCY_SECTION = {
  title: 'Quantas vezes você deixou de aproveitar uma oportunidade por não se sentir preparado o suficiente?',
  paragraphs: [
    'O mercado valoriza profissionais que buscam conhecimento, entendem os sistemas elétricos e se preocupam com a qualidade e a segurança do seu trabalho.',
    'Quanto mais você compreende os conceitos da elétrica, melhores são as condições para desenvolver suas habilidades profissionais.',
    'Com 18 instalações e 180 fichas visuais, você terá uma biblioteca de conhecimento organizada para acompanhar sua evolução.',
  ],
  highlight: 'Não dependa apenas da memória. Tenha uma fonte de estudo sempre à disposição.',
  cta: 'QUERO EVOLUIR NA ELÉTRICA',
};

export const FOR_WHOM_DATA = {
  title: 'Este material é ideal para você que deseja:',
  cards: [
    {
      title: 'Aumentar seu conhecimento em elétrica',
      text: 'Amplie sua compreensão sobre instalações residenciais e industriais.',
    },
    {
      title: 'Se sentir mais preparado profissionalmente',
      text: 'Revise conceitos importantes e identifique assuntos que ainda precisa aprofundar.',
    },
    {
      title: 'Sair dos conteúdos básicos',
      text: 'Conheça temas que vão além dos fundamentos iniciais da elétrica.',
    },
    {
      title: 'Entender diagramas com mais facilidade',
      text: 'Utilize representações visuais para desenvolver sua interpretação técnica.',
    },
    {
      title: 'Começar a estudar elétrica',
      text: 'Tenha um material complementar para acompanhar sua formação e seus estudos supervisionados.',
    },
    {
      title: 'Continuar evoluindo na profissão',
      text: 'Organize seu conhecimento e mantenha uma biblioteca técnica sempre disponível.',
    },
  ],
};

export const RECEIVE_DATA = {
  title: 'Uma verdadeira biblioteca visual da elétrica em um único pacote.',
  badge: 'ACESSO DIGITAL',
  sub: 'Todo o conteúdo organizado para facilitar seu aprendizado e sua consulta técnica.',
  list: [
    'Guia Avançado do Eletricista PRO.',
    '18 instalações elétricas residenciais e industriais.',
    '180 fichas visuais ilustradas.',
    'Diagramas e representações técnicas.',
    'Conceitos de elétrica residencial.',
    'Conceitos de elétrica industrial.',
    'Explicações sobre componentes elétricos.',
    'Material de apoio para revisão profissional.',
    'Conteúdo digital para consultar onde estiver.',
    'Possibilidade de imprimir e organizar suas fichas.',
  ],
  closing:
    'Tudo reunido em um único material, sem precisar passar horas procurando conteúdos espalhados pela internet.',
};

export const BONUSES: BonusItem[] = [
  {
    num: 'BÔNUS #01',
    title: 'Guia de Simbologia Elétrica',
    subtitle: 'Projetos & Esquemas',
    description:
      'Um material visual para conhecer os principais símbolos utilizados em projetos, diagramas e esquemas elétricos.',
    benefit: 'Amplie sua capacidade de interpretação técnica.',
    originalValue: 'INCLUSO',
    accentHex: '#0B0F14',
    pagesLabel: 'Simbologia visual',
    coverImage: '/src/assets/images/bonus_01_simbologia.png',
  },
  {
    num: 'BÔNUS #02',
    title: 'Manual Visual de Componentes Elétricos',
    subtitle: 'Residencial & Industrial',
    description:
      'Conheça os principais componentes encontrados em sistemas elétricos residenciais e industriais, suas funções e características.',
    benefit: 'Identifique funções e aplicações de cada dispositivo.',
    originalValue: 'INCLUSO',
    accentHex: '#162D59',
    pagesLabel: 'Guia de componentes',
    coverImage: '/src/assets/images/bonus_02_componentes.png',
  },
  {
    num: 'BÔNUS #03',
    title: 'Guia de Segurança e Erros Comuns na Elétrica',
    subtitle: 'Prevenção & Boas Práticas',
    description:
      'Conheça os principais riscos associados às instalações elétricas, os fundamentos de segurança e a importância das boas práticas profissionais.',
    benefit: 'Aumente seu critério de prevenção e segurança técnica.',
    originalValue: 'INCLUSO',
    accentHex: '#141A23',
    pagesLabel: 'Boas práticas',
    coverImage: '/src/assets/images/bonus_03_seguranca.png',
  },
  {
    num: 'BÔNUS #04',
    title: 'Caderno de Revisão do Eletricista PRO',
    subtitle: 'Estudo & Evolução',
    description:
      'Um material complementar para organizar seus estudos, registrar dúvidas, revisar conceitos e acompanhar sua evolução profissional.',
    benefit: 'Consolide seu aprendizado e organize suas anotações.',
    originalValue: 'INCLUSO',
    accentHex: '#1E40AF',
    pagesLabel: 'Caderno prático',
    coverImage: '/src/assets/images/bonus_04_caderno.png',
  },
];

export const OFFER_DATA = {
  urgLabel: 'CONDIÇÃO ESPECIAL · A OFERTA TERMINA EM',
  urgLabelShort: 'TERMINA EM',
  badgeTop: 'CONDIÇÃO ESPECIAL',
  title: 'Leve o Guia Avançado do Eletricista PRO completo.',
  miniUrg: 'PAGAMENTO ÚNICO • SEM MENSALIDADES',
  planName: 'PACOTE COMPLETO ELETRICISTA PRO',
  items: [
    'Guia Avançado do Eletricista PRO.',
    '18 instalações elétricas residenciais e industriais.',
    '180 fichas visuais ilustradas.',
    'Diagramas e explicações técnicas.',
    'Material digital para estudo e consulta.',
  ],
  bonusLines: [
    ['Bônus 01', 'Guia de Simbologia Elétrica.'],
    ['Bônus 02', 'Manual Visual de Componentes Elétricos.'],
    ['Bônus 03', 'Guia de Segurança e Erros Comuns.'],
    ['Bônus 04', 'Caderno de Revisão do Eletricista PRO.'],
  ],
  priceLead: 'Tudo isso por apenas:',
  priceFrom: 'R$97',
  priceNow: 27.9,
  priceDisplay: 'R$27,90',
  installmentsText: 'Pagamento único. Sem cobranças mensais.',
  cta: 'QUERO GARANTIR MEU GUIA PRO',
  trustLine: 'Compra segura | Material digital | Acesso ao conteúdo',
  closingNote:
    'O conhecimento que você adquire hoje pode acompanhar você durante toda a sua carreira profissional.',
};

export const ORDER_BUMP_DATA = {
  id: 'dimensionamento-eletrico-pro',
  headerText: 'Adicione com desconto exclusivo',
  checkboxLabel: 'Sim, eu quero adicionar',
  title: 'Guia Rápido de Dimensionamento e Tabelas Técnicas',
  originalPrice: 47.0,
  price: 19.9,
  priceFormatted: 'R$ 19,90',
  shortTag: 'Oferta única no checkout',
  description:
    'Um complemento visual com tabelas práticas de consulta rápida sobre seções nominais de condutores, capacidade de corrente, quedas de tensão, fatores de agrupamento e referências essenciais para agilizar seus estudos técnicos.',
  extraDetails:
    'Material digital organizado em quadros visuais de leitura imediata para consultar no celular ou imprimir junto às suas 180 fichas do Guia Avançado do Eletricista PRO.',
};

export const GUARANTEE_DATA = {
  title: 'Você tem 7 dias para conhecer nosso material.',
  paragraphs: [
    'Queremos que você tenha liberdade para conhecer o Guia Avançado do Eletricista PRO.',
    'Explore as fichas, conheça os diagramas e confira a organização dos conteúdos.',
    'Caso o material não corresponda às suas expectativas, solicite o reembolso dentro do prazo de garantia.',
  ],
  closingBold: 'Sua satisfação com o material é importante para nós.',
  security: [
    {
      id: 'escudo',
      title: 'Compra 100% segura',
      text: 'Pagamento processado em ambiente criptografado, com total proteção dos seus dados.',
    },
    {
      id: 'digital',
      title: 'Material digital imediato',
      text: 'Acesse as 180 fichas e os 4 bônus no celular, tablet, computador ou imprima em folha A4.',
    },
  ],
};

export const STEPS_DATA = {
  title: 'Seu próximo nível de conhecimento está a três passos.',
  cards: [
    {
      num: '01',
      title: '01 — Garanta seu guia',
      text: 'Escolha a forma de pagamento disponível e finalize seu pedido.',
    },
    {
      num: '02',
      title: '02 — Receba seu acesso',
      text: 'Após a confirmação do pagamento, receba as informações para acessar seu material digital.',
    },
    {
      num: '03',
      title: '03 — Comece a estudar',
      text: 'Explore as 180 fichas visuais e organize sua rotina de aprendizado conforme suas necessidades.',
    },
  ],
  sub: 'Simples, prático e totalmente digital.',
  cta: 'QUERO RECEBER MEU GUIA AGORA',
};

export const FAQ_DATA = {
  title: 'Perguntas Frequentes',
  items: [
    [
      'Preciso ter experiência como eletricista?',
      'Não. O material pode complementar os estudos de iniciantes, estudantes de cursos técnicos e profissionais que desejam revisar seus conhecimentos.',
    ],
    [
      'O material aborda elétrica residencial e industrial?',
      'Sim. O Guia Avançado do Eletricista PRO reúne 18 instalações elétricas residenciais e industriais, além de 180 fichas visuais.',
    ],
    [
      'O material é físico ou digital?',
      'O material é digital, permitindo que você acesse pelo celular, tablet ou computador.',
    ],
    [
      'Posso imprimir as fichas?',
      'Sim, você poderá imprimir suas fichas para organizar seu próprio material de estudo e consulta.',
    ],
    [
      'Preciso pagar alguma mensalidade?',
      'Não. A proposta é de pagamento único pelo pacote adquirido.',
    ],
    [
      'O material substitui um curso profissionalizante?',
      'Não. O guia é um recurso educacional complementar. Não substitui formação profissional, habilitação, supervisão adequada ou normas técnicas de segurança.',
    ],
    [
      'Como recebo meu material?',
      'Após a confirmação do pagamento, você receberá as informações de acesso pelo canal informado durante a compra.',
    ],
    [
      'Como funciona a garantia?',
      'Você terá 7 dias para conhecer o conteúdo e solicitar o reembolso, caso necessário.',
    ],
  ] as [string, string][],
};

export const CLOSING_DATA = {
  eyebrow: 'GUIA AVANÇADO DO ELETRICISTA PRO',
  titleStart: 'A ferramenta que diferencia um profissional não está apenas na sua maleta. ',
  titleAccent: 'Está também no conhecimento que ele carrega.',
  body: 'Não deixe que explicações complicadas limitem sua evolução. Tenha acesso a 18 instalações elétricas residenciais e industriais e 180 fichas visuais que tornam o conhecimento técnico mais fácil de compreender, revisar e consultar.',
  highlight: 'Mais conhecimento. Mais preparo. Mais confiança profissional.',
  cta: 'QUERO MEU GUIA ELETRICISTA PRO',
  micro: '180 fichas visuais • Pagamento único • Garantia de 7 dias',
};

export const FOOTER_DATA = {
  description:
    'Guia Avançado do Eletricista PRO — Material educacional complementar destinado ao estudo de conceitos e sistemas elétricos.',
  email: 'suporte@eletricistapro.com.br',
  platforms: 'Este site não possui afiliação com Facebook™, Instagram™ ou Google™.',
  copyright: '© 2026 — Guia Avançado do Eletricista PRO. Todos os direitos reservados.',
  company: 'Guia Avançado do Eletricista PRO',
};
