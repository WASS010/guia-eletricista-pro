import { HERO_DATA, HERO_IMAGES } from './heroData';

export { HERO_DATA, HERO_IMAGES };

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
  coverThumb?: string;
  coverSrcSet?: string;
}

export const IMAGES = {
  heroMockup: HERO_IMAGES.heroMockup,
  heroMockupMobile: HERO_IMAGES.heroMockupMobile,
  heroMockupSrcSet: HERO_IMAGES.heroMockupSrcSet,
  bannerMockup: '/src/assets/images/mockup_guia_eletricista_pro_banner.webp',
  bannerMockupMobile: '/src/assets/images/mockup_guia_eletricista_pro_banner-460.webp',
  bannerMockupSrcSet:
    '/src/assets/images/mockup_guia_eletricista_pro_banner-460.webp 460w, /src/assets/images/mockup_guia_eletricista_pro_banner.webp 740w',
  comparisonClean: '/src/assets/images/comparacao_depois_pro.webp',
  comparisonCleanMobile: '/src/assets/images/comparacao_depois_pro-360.webp',
  comparisonCleanSrcSet:
    '/src/assets/images/comparacao_depois_pro-360.webp 360w, /src/assets/images/comparacao_depois_pro.webp 523w',
  comparisonMessy: '/src/assets/images/comparacao_antes_convencional.webp',
  comparisonMessyMobile: '/src/assets/images/comparacao_antes_convencional-360.webp',
  comparisonMessySrcSet:
    '/src/assets/images/comparacao_antes_convencional-360.webp 360w, /src/assets/images/comparacao_antes_convencional.webp 523w',
  guaranteeSeal: '/src/assets/images/selo_garantia_7_dias.webp',
  certificatePreview: '/src/assets/images/certificado_eletricista_pro.webp',
  certificatePreviewMobile: '/src/assets/images/certificado_eletricista_pro-420.webp',
  certificatePreviewSrcSet:
    '/src/assets/images/certificado_eletricista_pro-420.webp 420w, /src/assets/images/certificado_eletricista_pro.webp 760w',
} as const;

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
    jesusStep:
      'Conectar o neutro comum aos refletores, alimentar o sensor com fase e ligar a saída de retorno.',
    commonMistake:
      'Inverter os fios de fase e retorno do sensor ou deixar emendas frouxas sem conferência.',
    dailyAction:
      'Confira os 3 passos ilustrados da ficha e teste todas as conexões antes de energizar.',
    prayer: 'Passo a passo ilustrado para consulta imediata na bancada ou no celular.',
    image: '/src/assets/images/ficha_previa_01.webp',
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
    jesusStep:
      'Identificar os fios do sensor (vermelho, azul e preto) e conferir a lista completa de materiais.',
    commonMistake:
      'Iniciar a instalação sem confirmar ausência de tensão ou sem verificar o esquema do fabricante.',
    dailyAction:
      'Revise o checklist de preparação da ficha antes de abrir qualquer ponto de iluminação.',
    prayer: 'Preparação organizada reduz o tempo de execução e elimina falhas de montagem.',
    image: '/src/assets/images/ficha_previa_02.webp',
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
    jesusStep:
      'Remover o conjunto antigo com circuito desligado e transferir cada condutor ao borne exato.',
    commonMistake:
      'Deixar o condutor antigo sem isolamento ou inverter fase com o retorno da lâmpada.',
    dailyAction:
      'Siga a legenda de cores da ficha para conferir cada borne antes de religar o disjuntor.',
    prayer: 'Automação residencial descomplicada com diagramas fotográficos reais.',
    image: '/src/assets/images/ficha_previa_03.webp',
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
    jesusStep:
      'Posicionar o disjuntor no trilho DIN, identificar a fase existente e transferir para a nova proteção.',
    commonMistake:
      'Reaproveitar fios sem identificação prévia e gerar inversão na remontagem do quadro.',
    dailyAction:
      'Acompanhe os 4 passos visuais da ficha para manter cada condutor devidamente identificado.',
    prayer: 'Clareza visual em cada etapa dentro do quadro de distribuição.',
    image: '/src/assets/images/ficha_previa_04.webp',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-05',
    number: 'Ficha 05',
    title: 'Verificação da Tomada 127 V',
    reference: 'Instalação 12 · Pág. 67',
    situation:
      'Para confirmar tensão presente e identificar fase, neutro e aterramento com multímetro.',
    principle:
      'Nunca utilize apenas a cor do fio como referência sem antes medir e confirmar o circuito.',
    jesusStep:
      'Configurar o multímetro em tensão alternada (V~), medir os orifícios e checar os condutores.',
    commonMistake:
      'Confiar cegamente nas cores antigas dos cabos sem testar com instrumento de medição.',
    dailyAction:
      'Execute o roteiro de medição em 4 etapas mostrado nos quadros ilustrados da ficha.',
    prayer: 'Medição prévia é a base de qualquer manutenção elétrica confiável.',
    image: '/src/assets/images/ficha_previa_05.webp',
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
    jesusStep:
      'Localizar cada componente no diagrama rotulado e associar às funções de fase, neutro e terra.',
    commonMistake:
      'Confundir barramento de neutro com barramento de terra ou omitir o dispositivo DR.',
    dailyAction: 'Use o mapa visual da ficha para revisar a arquitetura completa de um QDC moderno.',
    prayer: 'Visão clara de todos os componentes essenciais do quadro elétrico.',
    image: '/src/assets/images/ficha_previa_06.webp',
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
    jesusStep:
      'Levar a fase ao interruptor, conectar a saída ao retorno do sensor e testar os dois acionamentos.',
    commonMistake:
      'Interromper a alimentação do próprio sensor ao tentar instalar o interruptor manual.',
    dailyAction:
      'Compare os 4 diagramas sequenciais da ficha para visualizar exatamente onde fazer a derivação.',
    prayer: 'Esquemas passo a passo que tornam ligações combinadas fáceis de entender.',
    image: '/src/assets/images/ficha_previa_07.webp',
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
    jesusStep:
      'Retirar o selo, aplicar vedação, identificar fase/neutro/terra e usar conectores WAGO adequados.',
    commonMistake:
      'Fazer emendas precárias com fita isolante em circuito de alta potência sujeito a aquecimento.',
    dailyAction:
      'Confira as orientações de preparação e conferência de condutores na ficha antes da ligação.',
    prayer: 'Conexões seguras evitam mau contato e superaquecimento em circuitos de alta carga.',
    image: '/src/assets/images/ficha_previa_08.webp',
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
    jesusStep:
      'Testar o acionamento, observar o giro das pás e inverter os cabos específicos se necessário.',
    commonMistake:
      'Deixar emendas soltas sem conectores de torção dentro da canopla ou caixa de passagem.',
    dailyAction:
      'Siga o diagrama da ficha para conferir ventilação, exaustão e acabamento final organizado.',
    prayer: 'Detalhes visuais que facilitam futuras manutenções e garantem acabamento profissional.',
    image: '/src/assets/images/ficha_previa_09.webp',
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
    jesusStep:
      'Medir o comprimento útil, usar alicate decapador adequado e inspecionar os filamentos.',
    commonMistake: 'Morder ou cortar fios de cobre durante o desencapamento com ferramenta inadequada.',
    dailyAction:
      'Consulte a referência visual da ficha para padronizar a decapagem dos seus condutores.',
    prayer: 'Capricho e técnica na preparação fazem toda a diferença na durabilidade da conexão.',
    image: '/src/assets/images/ficha_previa_10.webp',
    themeColor: '#1E40AF',
  },
  {
    id: 'ficha-11',
    number: 'Ficha 11',
    title: 'Preparação da Instalação de Tomada',
    reference: 'Módulo Base · Pág. 07',
    situation:
      'Ao organizar módulos da tomada dupla, identificar condutores e conferir comprimentos na caixa.',
    principle:
      'Organizar a posição de fase, neutro e terra antes do aperto facilita a montagem e evita esforço nos cabos.',
    jesusStep:
      'Separar módulos na bancada, identificar cada cabo e conferir folga adequada dentro da caixa.',
    commonMistake:
      'Cortar os cabos curtos demais ou acomodá-los torcidos antes da fixação dos bornes.',
    dailyAction:
      'Visualize os 4 quadros fotográficos da ficha para montar tomadas duplas com agilidade.',
    prayer: 'Organização prévia garante encaixe limpo, seguro e livre de folgas.',
    image: '/src/assets/images/ficha_previa_11.webp',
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
    jesusStep:
      'Acomodar cabos sem forçar, fixar espelho alinhado, religar o circuito e validar fase/neutro/terra.',
    commonMistake:
      'Entregar o ponto energizado sem testar polaridade e aterramento no testador de tomadas.',
    dailyAction:
      'Siga os 6 passos numerados da ficha e confira o alerta de segurança antes de finalizar.',
    prayer: 'Testes finais garantem segurança para o usuário e tranquilidade para o profissional.',
    image: '/src/assets/images/ficha_previa_12.webp',
    themeColor: '#1E40AF',
  },
];

export const MECHANISM_DATA = {
  title: 'Por que o aprendizado visual torna a elétrica muito mais simples?',
  cards: [
    {
      id: 'conceito',
      title: '1. Conceito direto ao ponto',
      text: 'Explicações claras e objetivas sobre os componentes e a lógica de cada ligação.',
    },
    {
      id: 'visual',
      title: '2. Visualização imediata',
      text: 'Você enxerga como fase, neutro, retorno e proteção se conectam em cada etapa.',
    },
    {
      id: 'funcionamento',
      title: '3. Compreensão da prática',
      text: 'Entenda como os sistemas residenciais e industriais operam de forma organizada.',
    },
    {
      id: 'revisao',
      title: '4. Consulta e revisão rápidas',
      text: 'Localize a ficha pelo celular em segundos sempre que precisar relembrar algum detalhe.',
    },
  ],
  closing: 'Quando você consegue visualizar o circuito, tudo faz sentido.',
  cta: 'QUERO GARANTIR MEU GUIA VISUAL',
};

export const COMPARISON_DATA = {
  title: 'Qual dessas duas formas de estudar elétrica você prefere?',
  lead: 'Você pode continuar tentando juntar explicações soltas em textos difíceis ou estudar com diagramas visuais organizados.',
  subtitle: 'O mesmo assunto apresentado de duas maneiras completamente diferentes.',
  beforeLabel: 'Material convencional',
  afterLabel: 'Guia Eletricista PRO',
  beforeSummaryTitle: 'Sem organização visual',
  beforeSummaryText: 'Textos longos, poucos recursos visuais e informações espalhadas difíceis de revisar.',
  afterSummaryTitle: 'Com o Guia Eletricista PRO',
  afterSummaryText: 'Ilustrações detalhadas, passo a passo organizado e consulta rápida pelo celular.',
  note: 'Quando você consegue visualizar os componentes e entender a relação entre eles, fica muito mais fácil organizar o conhecimento.',
  cta: 'QUERO APRENDER DE FORMA VISUAL',
};

export const USAGE_SECTION = {
  title: 'Tenha uma biblioteca de elétrica sempre com você.',
  subtitle: 'Consulte no celular, tablet, computador ou imprima as fichas para estudar quando quiser.',
  closingLine1: 'Estude no seu ritmo, sem depender de longos vídeos para relembrar uma ligação.',
  closingLine2: 'Organização técnica para consultar sempre que precisar.',
};

export const USAGE_PHOTOS = [
  {
    src: '/src/assets/images/uso_eletricista_01.webp',
    thumbSrc: '/src/assets/images/uso_eletricista_01-300.webp',
    srcSet:
      '/src/assets/images/uso_eletricista_01-300.webp 300w, /src/assets/images/uso_eletricista_01.webp 480w',
    caption: 'Eletricista consultando o guia de instalação',
  },
  {
    src: '/src/assets/images/uso_eletricista_02.webp',
    thumbSrc: '/src/assets/images/uso_eletricista_02-300.webp',
    srcSet:
      '/src/assets/images/uso_eletricista_02-300.webp 300w, /src/assets/images/uso_eletricista_02.webp 480w',
    caption: 'Eletricistas consultando diagramas técnicos em conjunto',
  },
  {
    src: '/src/assets/images/uso_eletricista_03.webp',
    thumbSrc: '/src/assets/images/uso_eletricista_03-300.webp',
    srcSet:
      '/src/assets/images/uso_eletricista_03-300.webp 300w, /src/assets/images/uso_eletricista_03.webp 480w',
    caption: 'Estudo de instalações elétricas em casa',
  },
  {
    src: '/src/assets/images/uso_eletricista_04.webp',
    thumbSrc: '/src/assets/images/uso_eletricista_04-300.webp',
    srcSet:
      '/src/assets/images/uso_eletricista_04-300.webp 300w, /src/assets/images/uso_eletricista_04.webp 560w',
    caption: 'Profissional com o Guia Eletricista PRO',
  },
  {
    src: '/src/assets/images/uso_eletricista_05.webp',
    thumbSrc: '/src/assets/images/uso_eletricista_05-300.webp',
    srcSet:
      '/src/assets/images/uso_eletricista_05-300.webp 300w, /src/assets/images/uso_eletricista_05.webp 560w',
    caption: 'Técnico eletricista consultando o guia pelo celular',
  },
  {
    src: '/src/assets/images/uso_eletricista_06.webp',
    thumbSrc: '/src/assets/images/uso_eletricista_06-300.webp',
    srcSet:
      '/src/assets/images/uso_eletricista_06-300.webp 300w, /src/assets/images/uso_eletricista_06.webp 560w',
    caption: 'Workshop e treinamento prático de instalações elétricas',
  },
];

export const URGENCY_SECTION = {
  title: 'Conhecimento bem organizado economiza tempo e traz mais segurança nos estudos.',
  paragraphs: [
    'Chega de assistir a dezenas de vídeos diferentes apenas para entender uma ligação ou relembrar a função de um componente no quadro.',
    'O Guia Avançado do Eletricista PRO reúne 18 instalações elétricas residenciais e industriais em 180 fichas ilustradas para estudo e consulta direta.',
  ],
  highlight: 'Material 100% digital em PDF para consultar pelo celular ou imprimir.',
  cta: 'QUERO ACESSAR AS 180 FICHAS AGORA',
};

export const FOR_WHOM_DATA = {
  title: 'Para quem é o Guia Avançado do Eletricista PRO?',
  cards: [
    {
      title: 'Iniciantes na elétrica',
      text: 'Para quem está começando e precisa de explicações mais visuais, didáticas e fáceis de acompanhar.',
    },
    {
      title: 'Estudantes de cursos técnicos',
      text: 'Para quem já estuda elétrica e quer complementar o aprendizado com diagramas organizados.',
    },
    {
      title: 'Profissionais da área',
      text: 'Para eletricistas que desejam ter um material visual de apoio para revisar conceitos e ligações.',
    },
    {
      title: 'Quem quer aprender por conta própria',
      text: 'Para quem busca entender instalações elétricas residenciais sem complicação excessiva.',
    },
    {
      title: 'Quem precisa consultar rápido',
      text: 'Para abrir no celular ou imprimir as fichas e encontrar cada explicação em segundos.',
    },
    {
      title: 'Quem busca evoluir na profissão',
      text: 'Para ampliar a compreensão técnica em circuitos residenciais e conceitos industriais.',
    },
  ],
};

export const RECEIVE_DATA = {
  title: 'Tudo o que você vai encontrar dentro do Guia Eletricista PRO',
  badge: 'PACOTE DIGITAL COMPLETO EM PDF',
  sub: '18 instalações elétricas residenciais e industriais apresentadas em 180 fichas ilustradas.',
  list: [
    'Certificado exclusivo personalizado com o seu nome',
    'Tomadas e interruptores simples, duplos e paralelos',
    'Sensores de presença e acionamento de iluminação',
    'Quadros de distribuição, barramentos e organização',
    'Disjuntores, DR, DPS e dispositivos de proteção',
    'Instalação e preparação de chuveiros elétricos',
    'Condutores elétricos, cores e boas práticas',
    'Ferramentas essenciais e checklist de materiais',
    'Diagramas e interpretação de componentes elétricos',
    'Fundamentos e conceitos de elétrica industrial',
    'Material pronto para celular, PC ou impressão A4',
  ],
  closing: 'Um guia de consulta técnica organizado para acompanhar você do básico aos conceitos avançados.',
};

export const BONUSES: BonusItem[] = [
  {
    num: 'BÔNUS 01',
    title: 'Guia de Simbologia Elétrica',
    subtitle: 'Interpretação de projetos',
    description:
      'Entenda os principais símbolos utilizados em projetos, diagramas e esquemas elétricos.',
    benefit: 'Facilita a leitura de plantas e diagramas elétricos.',
    originalValue: 'R$ 47,00',
    accentHex: '#1E40AF',
    pagesLabel: 'PDF Ilustrado',
    coverImage: '/src/assets/images/bonus_01_simbologia.webp',
    coverThumb: '/src/assets/images/bonus_01_simbologia-300.webp',
    coverSrcSet:
      '/src/assets/images/bonus_01_simbologia-300.webp 300w, /src/assets/images/bonus_01_simbologia.webp 480w',
  },
  {
    num: 'BÔNUS 02',
    title: 'Manual Visual de Componentes Elétricos',
    subtitle: 'Dispositivos e funções',
    description:
      'Conheça os principais componentes elétricos, suas funções e aplicações.',
    benefit: 'Reconheça cada componente dentro de quadros e painéis.',
    originalValue: 'R$ 47,00',
    accentHex: '#162D59',
    pagesLabel: 'PDF Ilustrado',
    coverImage: '/src/assets/images/bonus_02_componentes.webp',
    coverThumb: '/src/assets/images/bonus_02_componentes-300.webp',
    coverSrcSet:
      '/src/assets/images/bonus_02_componentes-300.webp 300w, /src/assets/images/bonus_02_componentes.webp 480w',
  },
  {
    num: 'BÔNUS 03',
    title: 'Guia de Segurança e Erros Comuns na Elétrica',
    subtitle: 'Boas práticas e prevenção',
    description:
      'Conheça os principais riscos e erros que merecem atenção nas instalações elétricas.',
    benefit: 'Ajuda a identificar falhas comuns antes da energização.',
    originalValue: 'R$ 47,00',
    accentHex: '#0B0F14',
    pagesLabel: 'PDF Ilustrado',
    coverImage: '/src/assets/images/bonus_03_seguranca.webp',
    coverThumb: '/src/assets/images/bonus_03_seguranca-300.webp',
    coverSrcSet:
      '/src/assets/images/bonus_03_seguranca-300.webp 300w, /src/assets/images/bonus_03_seguranca.webp 480w',
  },
  {
    num: 'BÔNUS 04',
    title: 'Caderno de Revisão do Eletricista PRO',
    subtitle: 'Anotações e acompanhamento',
    description:
      'Organize seus estudos, registre dúvidas e acompanhe sua evolução.',
    benefit: 'Para revisar os conteúdos estudados e fixar o aprendizado.',
    originalValue: 'R$ 47,00',
    accentHex: '#1E40AF',
    pagesLabel: 'PDF Imprimível',
    coverImage: '/src/assets/images/bonus_04_caderno.webp',
    coverThumb: '/src/assets/images/bonus_04_caderno-300.webp',
    coverSrcSet:
      '/src/assets/images/bonus_04_caderno-300.webp 300w, /src/assets/images/bonus_04_caderno.webp 461w',
  },
];

export const OFFER_DATA = {
  urgLabel: 'CONDIÇÃO ESPECIAL • ESSA OFERTA TERMINA EM',
  urgLabelShort: 'ESSA OFERTA TERMINA EM',
  title: 'Garanta seu acesso completo ao Guia Eletricista PRO com condição especial.',
  miniUrg: 'ACESSO IMEDIATO + 4 BÔNUS INCLUSOS',
  planName: 'PACOTE COMPLETO ELETRICISTA PRO',
  items: [
    'Guia Avançado do Eletricista PRO',
    '180 fichas técnicas ilustradas em PDF',
    '18 instalações residenciais e industriais',
    'Formato para celular, PC e impressão A4',
    'Garantia incondicional de 7 dias',
  ],
  bonusLines: [
    ['Bônus 01', 'Guia de Simbologia Elétrica'],
    ['Bônus 02', 'Manual Visual de Componentes Elétricos'],
    ['Bônus 03', 'Guia de Segurança e Erros Comuns'],
    ['Bônus 04', 'Caderno de Revisão do Eletricista PRO'],
  ] as [string, string][],
  priceLead: 'De',
  priceFrom: 'R$ 97,00',
  priceNow: 27.9,
  priceDisplay: 'R$ 27,90',
  installmentsText: 'Pagamento único • Sem mensalidades',
  cta: 'QUERO GARANTIR MEU GUIA AGORA',
  trustLine: 'Compra segura • Acesso imediato • Garantia de 7 dias',
  closingNote:
    'Tudo reunido em um pacote digital acessível para estudar quando e onde quiser.',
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
  title: 'Você tem 7 dias para conhecer todo o material.',
  paragraphs: [
    'Acesse as 180 fichas, explore os diagramas e confira todos os materiais bônus com tranquilidade.',
    'Se o Guia Eletricista PRO não corresponder às suas expectativas, basta solicitar o reembolso dentro do prazo de 7 dias.',
  ],
  closingBold: 'Risco zero para você conhecer o conteúdo.',
  security: [
    {
      id: 'escudo',
      title: 'Compra 100% Segura',
      text: 'Seus dados são processados em ambiente criptografado com total proteção.',
    },
    {
      id: 'award',
      title: 'Acesso Digital Imediato',
      text: 'Material em PDF para baixar no celular, computador ou imprimir em folhas A4.',
    },
  ],
};

export const STEPS_DATA = {
  title: 'Como funciona após garantir o seu acesso?',
  cards: [
    {
      num: '01',
      title: 'Conclua o pedido',
      text: 'Clique no botão de oferta e preencha seus dados na página segura de pagamento.',
    },
    {
      num: '02',
      title: 'Receba o acesso',
      text: 'Assim que o pagamento for confirmado, você recebe os links do material e dos 4 bônus.',
    },
    {
      num: '03',
      title: 'Estude e consulte',
      text: 'Abra as 180 fichas no celular, computador ou imprima para ter sempre à mão.',
    },
  ],
  sub: 'Simples, rápido e sem mensalidades.',
  cta: 'QUERO GARANTIR MEU GUIA AGORA',
};

export const FAQ_DATA = {
  title: 'Perguntas Frequentes',
  items: [
    [
      '1. Preciso ter experiência como eletricista?',
      'Não. O material pode complementar os estudos de iniciantes, estudantes de cursos técnicos e profissionais que desejam revisar seus conhecimentos.',
    ],
    [
      '2. O material aborda elétrica residencial e industrial?',
      'Sim. O Guia Avançado do Eletricista PRO reúne 18 instalações elétricas residenciais e industriais e 180 fichas visuais ilustradas.',
    ],
    [
      '3. Vou receber um produto físico ou digital?',
      'Você vai receber um produto digital em PDF, para acessar pelo celular, tablet, computador ou imprimir.',
    ],
    [
      '4. Como recebo meu material após o pagamento?',
      'Após a confirmação do pagamento, você receberá as instruções de acesso imediatamente pelo e-mail informado durante a compra.',
    ],
    [
      '5. Posso acessar pelo celular?',
      'Sim. As fichas foram organizadas para visualização prática e direta pelo celular, tablet ou computador.',
    ],
    [
      '6. Posso imprimir as fichas?',
      'Sim, você poderá imprimir suas fichas em folhas A4 para organizar seu próprio material de estudo e consulta.',
    ],
    [
      '7. Os quatro bônus estão incluídos?',
      'Sim. Todos os quatro materiais bônus estão incluídos no seu pacote sem nenhum custo adicional.',
    ],
    [
      '8. Preciso pagar alguma mensalidade?',
      'Não. O pagamento é único pelo pacote completo, sem cobranças mensais.',
    ],
    [
      '9. O material substitui um curso profissionalizante?',
      'Não. O guia é um material educacional complementar e não substitui formação profissional, capacitação prática, normas técnicas de segurança ou qualificação técnica.',
    ],
    [
      '10. Como funciona a garantia de 7 dias?',
      'Você tem 7 dias após a compra para conhecer o conteúdo. Caso não atenda às suas expectativas, basta solicitar o reembolso pelo e-mail de suporte dentro desse prazo.',
    ],
  ] as [string, string][],
};

export const CLOSING_DATA = {
  eyebrow: 'PACOTE COMPLETO ELETRICISTA PRO',
  titleStart: 'Domine a lógica das instalações elétricas com ',
  titleAccent: '180 fichas visuais ilustradas.',
  highlight: 'De R$ 97,00 por apenas R$ 27,90 • Pagamento único + 4 bônus incluídos',
  cta: 'QUERO MEU GUIA ELETRICISTA PRO',
  micro: 'Acesso imediato em PDF • Compra segura • Garantia de 7 dias',
};

export const FOOTER_DATA = {
  description:
    'Guia Avançado do Eletricista PRO — Material educacional complementar destinado ao estudo de conceitos e sistemas elétricos.',
  email: 'suporte@eletricistapro.com.br',
  platforms: 'Este site não possui afiliação com Facebook™, Instagram™ ou Google™.',
  copyright: '© 2026 — Guia Avançado do Eletricista PRO. Todos os direitos reservados.',
  company: 'Guia Avançado do Eletricista PRO',
};
