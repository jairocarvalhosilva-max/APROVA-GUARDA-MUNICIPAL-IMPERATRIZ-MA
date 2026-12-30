import type { Subject } from "../types";

export const EXAM_INFO = {
  title: "Guarda Municipal de Imperatriz – MA",
  board: "Fundação Sousândrade (FSADU)",
  totalQuestions: 80,
  durationHours: 4,
  requirement: "Ensino médio completo",
  vacancies: "30 imediatas + 50 cadastro reserva",
  salary: "R$ 5.666,42 (R$ 2.833,21 base + 100% risco de morte)",
  registrationWindow: "18 jan a 8 mar 2027",
  examDateIso: "2027-04-04T08:00:00-03:00",
  examDateLabel: "4 de abril de 2027",
  note: "Estrutura baseada no edital público FSADU / Imperatriz-MA. Confira sempre eventuais retificações no Diário Oficial do Município e no site da banca.",
};

export const SUBJECTS: Subject[] = [
  {
    id: "especificos",
    name: "Conhecimentos Específicos",
    shortName: "Específicos",
    examQuestions: 40,
    weightLabel: "50% da prova",
    description:
      "Direito Constitucional, Administrativo, Penal, Processual Penal, leis federais de segurança pública, Lei Orgânica, Lei Municipal 1.694/2017, Código de Conduta e Primeiros Socorros.",
    color: "#0B1F3A",
  },
  {
    id: "portugues",
    name: "Língua Portuguesa",
    shortName: "Português",
    examQuestions: 15,
    weightLabel: "18,75% da prova",
    description:
      "Interpretação e compreensão textual, ortografia, acentuação, pontuação, morfologia, concordância, regência, crase e sintaxe do período.",
    color: "#1B3D6B",
  },
  {
    id: "informatica",
    name: "Noções de Informática",
    shortName: "Informática",
    examQuestions: 10,
    weightLabel: "12,5% da prova",
    description:
      "Sistemas operacionais Windows e Linux, suítes Word, Excel e LibreOffice, internet, navegadores, e-mail, redes, segurança da informação, malwares e backup.",
    color: "#295287",
  },
  {
    id: "imperatriz",
    name: "História, Geografia e Aspectos Socioculturais de Imperatriz",
    shortName: "Imperatriz-MA",
    examQuestions: 8,
    weightLabel: "10% da prova",
    description:
      "Fundação e formação histórica, localização geográfica, economia regional, cultura, população, desenvolvimento regional e aspectos sociais e políticos de Imperatriz.",
    color: "#A37618",
  },
  {
    id: "rlm",
    name: "Raciocínio Lógico",
    shortName: "Raciocínio Lógico",
    examQuestions: 7,
    weightLabel: "8,75% da prova",
    description:
      "Operações básicas, porcentagem, regra de três, razão e proporção, média, probabilidade, conjuntos, análise combinatória, proposições lógicas e problemas matemáticos.",
    color: "#3F5E85",
  },
];

export const SUBJECT_MAP = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
) as Record<Subject["id"], Subject>;
