export interface LabSlide {
  id: number;
  src: string;
  title: string;
  description: string;
}

const srcLab = (n: number) => `/images/laboratorios/lab-${n}.jpg`;

export const LAB_IMAGES: LabSlide[] = [
  {
    id: 1,
    src: srcLab(1),
    title: "Bancada de Microscopia Óptica",
    description: "Microscópios binoculares Labline alinhados numa bancada branca, com banquetas de aço para cada estação de trabalho.",
  },
  {
    id: 2,
    src: srcLab(2),
    title: "Equipamento de Ultrassonografia",
    description: "Aparelho de ultrassom com monitor, painel de comandos e quatro transdutores, instalado entre duas macas de exame.",
  },
  {
    id: 3,
    src: srcLab(3),
    title: "Microscópios Olympus e Leica",
    description: "Microscópios Olympus CX23 e Leica DM750 em primeiro plano, com mais estações de microscopia ao fundo da sala.",
  },
  {
    id: 4,
    src: srcLab(4),
    title: "Modelos Anatómicos e Simuladores",
    description: "Torso anatómico, modelos de cérebro e de coração seccionado e simuladores de procedimentos sobre a bancada, com macas ao fundo.",
  },
  {
    id: 5,
    src: srcLab(5),
    title: "Equipamentos de Centrifugação",
    description: "Centrífuga de micro-hematócrito de alta velocidade SH120 e outras centrífugas de bancada com visor digital.",
  },
  {
    id: 6,
    src: srcLab(6),
    title: "Acesso e Instalações do Bloco",
    description: "Escadas e corredores de acesso aos pisos superiores do edifício.",
  },
  {
    id: 7,
    src: srcLab(7),
    title: "Microscopia e Ergonomia",
    description: "Bancadas com microscópios e banquetas giratórias com rodízios, numa sala equipada com extintor de incêndio.",
  },
  {
    id: 8,
    src: srcLab(8),
    title: "Modelo Anatómico de Órgãos",
    description: "Modelo do fígado, pâncreas e baço em destaque, com um modelo muscular de corpo inteiro ao fundo.",
  },
  {
    id: 9,
    src: srcLab(9),
    title: "Visão Geral da Sala de Microscopia",
    description: "Fileiras de microscópios binoculares nas bancadas, com centrífuga e material de laboratório nas prateleiras ao fundo.",
  },
];
