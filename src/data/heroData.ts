import heroMockupUrl from '../assets/images/guia_eletricista_pro.webp';
import heroMockupMobileUrl from '../assets/images/guia_eletricista_pro-480.webp';

export interface CarouselPreviewItem {
  id: string;
  number: string;
  title: string;
  image: string;
  thumbSrc: string;
  thumbSrcSet: string;
}

export const HERO_IMAGES = {
  heroMockup: heroMockupUrl,
  heroMockupMobile: heroMockupMobileUrl,
  heroMockupSrcSet: `${heroMockupMobileUrl} 480w, ${heroMockupUrl} 763w`,
} as const;

export const HERO_DATA = {
  offerBarText: 'CONDIÇÃO ESPECIAL DE ACESSO · DISPONÍVEL HOJE',
  kicker: '180 fichas técnicas ilustradas.',
  titleBrandStart: 'Guia Avançado do ',
  titleBrandHighlight: 'Eletricista PRO',
  headline:
    'Domine os conceitos das instalações elétricas residenciais e industriais com GUIA ELETRICISTA PRO, literalmente do iniciante ao avançado.',
  lead: 'O Guia Avançado do Eletricista PRO é ideal para iniciantes, estudantes de cursos técnicos, ajudantes de eletricista, profissionais da construção civil, eletricistas residenciais e industriais e todos que desejam aprender ou aprofundar seus conhecimentos em elétrica.',
  bullets: [
    '18 instalações elétricas residenciais e industriais.',
    '180 fichas técnicas ilustradas.',
    'Conhecimento organizado de forma visual e didática.',
    'Consulte pelo celular, computador ou tablet.',
  ],
  cta: 'QUERO MEU GUIA ELETRICISTA PRO',
  socialProof: '+1.270 alunos do Guia Eletricista PRO',
  avatars: [
    {
      initials: 'CS',
      name: 'Carlos Silva',
      bg: '#0B0F14',
      color: '#FACC15',
      image: '/src/assets/images/avatar_01.webp',
    },
    {
      initials: 'RM',
      name: 'Ricardo Mendes',
      bg: '#1E40AF',
      color: '#FFFFFF',
      image: '/src/assets/images/avatar_02.webp',
    },
    {
      initials: 'FA',
      name: 'Felipe Almeida',
      bg: '#FACC15',
      color: '#0B0F14',
      image: '/src/assets/images/avatar_03.webp',
    },
    {
      initials: 'LS',
      name: 'Lucas Santos',
      bg: '#162D59',
      color: '#FFFFFF',
      image: '/src/assets/images/avatar_04.webp',
    },
  ],
};

export const LESSON_CAROUSEL_ITEMS: CarouselPreviewItem[] = [
  {
    id: 'ficha-01',
    number: 'Ficha 01',
    title: 'Ligação do Sensor de Presença',
    image: '/src/assets/images/ficha_previa_01.webp',
    thumbSrc: '/src/assets/images/ficha_previa_01-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_01-290.webp 290w, /src/assets/images/ficha_previa_01.webp 469w',
  },
  {
    id: 'ficha-02',
    number: 'Ficha 02',
    title: 'Ferramentas, Materiais e Preparação',
    image: '/src/assets/images/ficha_previa_02.webp',
    thumbSrc: '/src/assets/images/ficha_previa_02-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_02-290.webp 290w, /src/assets/images/ficha_previa_02.webp 468w',
  },
  {
    id: 'ficha-03',
    number: 'Ficha 03',
    title: 'Substituição e Ligação dos Condutores',
    image: '/src/assets/images/ficha_previa_03.webp',
    thumbSrc: '/src/assets/images/ficha_previa_03-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_03-290.webp 290w, /src/assets/images/ficha_previa_03.webp 470w',
  },
  {
    id: 'ficha-04',
    number: 'Ficha 04',
    title: 'Diagrama Elétrico do Quadro com DR',
    image: '/src/assets/images/ficha_previa_04.webp',
    thumbSrc: '/src/assets/images/ficha_previa_04-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_04-290.webp 290w, /src/assets/images/ficha_previa_04.webp 470w',
  },
  {
    id: 'ficha-05',
    number: 'Ficha 05',
    title: 'Função e Proteção do DR no Quadro',
    image: '/src/assets/images/ficha_previa_05.webp',
    thumbSrc: '/src/assets/images/ficha_previa_05-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_05-290.webp 290w, /src/assets/images/ficha_previa_05.webp 470w',
  },
  {
    id: 'ficha-06',
    number: 'Ficha 06',
    title: 'Identificação de Terminais e Condutores',
    image: '/src/assets/images/ficha_previa_06.webp',
    thumbSrc: '/src/assets/images/ficha_previa_06-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_06-290.webp 290w, /src/assets/images/ficha_previa_06.webp 471w',
  },
  {
    id: 'ficha-07',
    number: 'Ficha 07',
    title: 'Montagem da Tomada Industrial 2P+T',
    image: '/src/assets/images/ficha_previa_07.webp',
    thumbSrc: '/src/assets/images/ficha_previa_07-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_07-290.webp 290w, /src/assets/images/ficha_previa_07.webp 471w',
  },
  {
    id: 'ficha-08',
    number: 'Ficha 08',
    title: 'Preparando a Instalação do Chuveiro',
    image: '/src/assets/images/ficha_previa_08.webp',
    thumbSrc: '/src/assets/images/ficha_previa_08-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_08-290.webp 290w, /src/assets/images/ficha_previa_08.webp 468w',
  },
  {
    id: 'ficha-09',
    number: 'Ficha 09',
    title: 'Teste Final e Sentido de Rotação',
    image: '/src/assets/images/ficha_previa_09.webp',
    thumbSrc: '/src/assets/images/ficha_previa_09-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_09-290.webp 290w, /src/assets/images/ficha_previa_09.webp 470w',
  },
  {
    id: 'ficha-10',
    number: 'Ficha 10',
    title: 'Preparação dos Condutores',
    image: '/src/assets/images/ficha_previa_10.webp',
    thumbSrc: '/src/assets/images/ficha_previa_10-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_10-290.webp 290w, /src/assets/images/ficha_previa_10.webp 470w',
  },
  {
    id: 'ficha-11',
    number: 'Ficha 11',
    title: 'Preparação da Instalação de Tomada',
    image: '/src/assets/images/ficha_previa_11.webp',
    thumbSrc: '/src/assets/images/ficha_previa_11-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_11-290.webp 290w, /src/assets/images/ficha_previa_11.webp 473w',
  },
  {
    id: 'ficha-12',
    number: 'Ficha 12',
    title: 'Fixação, Montagem e Testes Finais',
    image: '/src/assets/images/ficha_previa_12.webp',
    thumbSrc: '/src/assets/images/ficha_previa_12-290.webp',
    thumbSrcSet:
      '/src/assets/images/ficha_previa_12-290.webp 290w, /src/assets/images/ficha_previa_12.webp 471w',
  },
];
