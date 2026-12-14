import type { IconType } from "react-icons";
import {
  FaBuilding,
  FaFlask,
  FaHandHoldingHeart,
  FaMicroscope,
  FaPills,
  FaTooth,
  FaUserNurse,
  FaXRay,
} from "react-icons/fa";

export interface CursoItem {
  id: string;
  nome: string;
  area: string;
  descricao: string;
  icon: IconType;
}

export interface DiferencialItem {
  id: string;
  titulo: string;
  descricao: string;
  icon: IconType;
}

export const INSTITUTO_INFO = {
  sigla: "ITPSESM",
  nomeCurto: "Estrela do Saber Muzwezwe",
  nomeCompleto: "Instituto Técnico Privado de Saúde Estrela do Saber Muzwezwe",
  lema: "Formar com excelência, cuidar com humanismo.",
  endereco: "Bairro Social, depois da Escola Adventista",
  telefone: "+244 924 793 685",
  telefoneHref: "tel:+244924793685",
  wifiBeneficio: {
    titulo: "Wi-Fi Grátis no Pátio",
    subtitulo: "Disponível para apoio aos estudantes",
  },
  inscricoesAbertas: false,
} as const;

export const CURSOS: CursoItem[] = [
  {
    id: "enfermagem-geral",
    nome: "Enfermagem Geral",
    area: "Cuidados Clínicos",
    descricao:
      "Cuidados integrais de saúde, assistência clínica, promoção e prevenção junto da comunidade.",
    icon: FaUserNurse,
  },
  {
    id: "analises-clinicas",
    nome: "Análises Clínicas",
    area: "Diagnóstico Laboratorial",
    descricao:
      "Execução de exames laboratoriais, apoio ao diagnóstico clínico e rigor no controlo de qualidade.",
    icon: FaFlask,
  },
  {
    id: "estomatologia",
    nome: "Estomatologia",
    area: "Saúde Oral",
    descricao:
      "Prevenção, diagnóstico básico e assistência técnica especializada na saúde oral.",
    icon: FaTooth,
  },
  {
    id: "radiologia",
    nome: "Radiologia",
    area: "Imagiologia",
    descricao:
      "Técnicas de diagnóstico por imagem aplicadas com precisão, ética e normas de biossegurança.",
    icon: FaXRay,
  },
  {
    id: "farmacia",
    nome: "Farmácia",
    area: "Ciências Farmacêuticas",
    descricao:
      "Preparação, dispensação segura de medicamentos e orientação responsável ao utente.",
    icon: FaPills,
  },
];

export const DIFERENCIAIS: DiferencialItem[] = [
  {
    id: "formacao-pratica",
    titulo: "Formação Prática e Laboratórios",
    descricao:
      "Acompanhamento técnico orientado e ambiente de aprendizagem focado na prática clínica e laboratorial.",
    icon: FaMicroscope,
  },
  {
    id: "ensino-humanismo",
    titulo: "Ensino com Humanismo",
    descricao:
      "Compromisso ético, empatia e responsabilidade social na formação de técnicos de saúde.",
    icon: FaHandHoldingHeart,
  },
  {
    id: "infraestrutura",
    titulo: "Infraestrutura Institucional",
    descricao:
      "Salas de aula, auditório, pátio desportivo e Wi-Fi grátis no pátio para apoio académico.",
    icon: FaBuilding,
  },
];

export const IDENTIDADE_INSTITUCIONAL = {
  missao:
    "Formar profissionais competentes, responsáveis e humanistas, através de um ensino de qualidade, promovendo o conhecimento, o desenvolvimento de competências e a preparação dos estudantes para servir a sociedade.",
  visao:
    "Ser uma instituição de referência na formação técnico-profissional de saúde, reconhecida pela qualidade de ensino, excelência, inovação, responsabilidade e compromisso com a sociedade.",
  valores: [
    "Agir com integridade, honestidade e responsabilidade.",
    "Procurar continuamente a excelência no ensino, na organização e no atendimento.",
    "Promover a participação, o diálogo e a colaboração entre os membros da comunidade educativa.",
    "Garantir a universalidade e respeitar a liberdade de consciência e de religião.",
    "Valorizar a dignidade da pessoa humana.",
    "Incentivar a inovação, métodos e práticas que contribuam para a melhoria contínua da instituição.",
  ],
} as const;