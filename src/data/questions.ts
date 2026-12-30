import type { Question, SubjectId } from "../types";
import { buildEspecificosQuestions } from "./questions/especificos";
import { buildPortuguesQuestions } from "./questions/portugues";
import { buildInformaticaQuestions } from "./questions/informatica";
import { buildImperatrizQuestions } from "./questions/imperatriz";
import { buildRlmQuestions } from "./questions/rlm";
import { makeQuestion } from "./questions/utils";

export const EXTRA_FSADU_QUESTIONS: Question[] = [
  makeQuestion(
    "fsadu-extra-001",
    "especificos",
    "esp-lei-13022",
    "Difícil",
    "Com base na Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), analise as afirmativas abaixo:\nI. Em municípios com mais de 50.000 e menos de 500.000 habitantes, as guardas municipais não poderão ter efetivo superior a 0,3% (três décimos por cento) da população.\nII. A corregedoria exerce o controle externo das atividades da guarda municipal, sendo órgão independente em relação à direção da respectiva guarda.\nIII. É vedada a utilização de denominação idêntica à das forças militares quanto a postos e graduações, títulos, uniformes, distintivos e condecorações.\nEstá correto o que se afirma em:",
    [
      "I e III, apenas.",
      "I, apenas.",
      "II, apenas.",
      "I e II, apenas.",
      "I, II e III.",
    ],
    0,
    "A afirmativa I está correta (Art. 7º, II: 0,3% para municípios entre 50 mil e 500 mil hab.). A afirmativa II está incorreta porque o controle externo independente cabe à Ouvidoria, enquanto a Corregedoria exerce o controle interno (Art. 13, I e II). A afirmativa III está correta (Art. 19)."
  ),
  makeQuestion(
    "fsadu-extra-002",
    "especificos",
    "esp-abuso-autoridade",
    "Médio",
    "Durante patrulhamento preventivo em praça pública de Imperatriz, um agente público decide, por mero capricho pessoal e sem qualquer hipótese legal, manter um cidadão algemado e detido além do tempo necessário, visando constrangê-lo perante terceiros. À luz da Lei nº 13.869/2019 (Lei de Abuso de Autoridade), assinale a alternativa CORRETA:",
    [
      "A conduta pode configurar abuso de autoridade, pois há finalidade específica de agir por mero capricho pessoal, sendo a ação penal pública incondicionada.",
      "A conduta é atípica, visto que a Lei nº 13.869/2019 alcança apenas membros do Poder Judiciário e do Ministério Público.",
      "Caso haja condenação, a perda do cargo público será sempre efeito automático na primeira infração.",
      "Os crimes previstos na Lei nº 13.869/2019 admitem modalidade culposa quando praticados em via pública.",
      "A ação penal nesses delitos é pública condicionada à representação formal da vítima perante o delegado.",
    ],
    0,
    "O Art. 1º, § 1º da Lei nº 13.869/2019 exige finalidade específica (prejudicar outrem, beneficiar a si/terceiro ou agir por mero capricho ou satisfação pessoal), não havendo modalidade culposa. A ação penal é pública incondicionada (Art. 3º) e a perda do cargo não é automática, exigindo reincidência em crime de abuso e declaração motivada na sentença (Art. 4º, parágrafo único)."
  ),
  makeQuestion(
    "fsadu-extra-003",
    "portugues",
    "pt-concordancia",
    "Médio",
    "Assinale a alternativa em que a concordância verbal e o emprego do acento indicativo de crase atendem integralmente à norma-padrão da língua portuguesa:",
    [
      "Fazem-se patrulhamentos diários às margens do Rio Tocantins, mas ainda faltam recursos para ampliar a frota.",
      "Houveram várias ocorrências junto à praça central, porém a equipe chegou à tempo de evitar danos.",
      "Fazem cinco anos desde a criação da Guarda Municipal, conforme comunicado enviado à todas as secretarias.",
      "Existe muitas reclamações referentes àquela via, mas não cabe à Prefeitura responder à elas diretamente.",
      "Tratam-se de diretrizes essenciais destinadas à orientar os novos servidores durante o curso de formação.",
    ],
    0,
    "Na correta, 'Fazem-se patrulhamentos' está na voz passiva sintética (patrulhamentos são feitos), 'às margens' leva crase (locução adverbial feminina) e 'faltam recursos' concorda com o sujeito plural. Nos distratores há erros clássicos de FSADU: 'Houveram' (correto: Houve) e 'à tempo'; 'Fazem cinco anos' (correto: Faz) e 'à todas'; 'Existe muitas' (correto: Existem) e 'à elas'; 'Tratam-se de' (correto: Trata-se de) e 'à orientar' (antes de verbo não há crase)."
  ),
  makeQuestion(
    "fsadu-extra-004",
    "informatica",
    "inf-seguranca",
    "Médio",
    "Um servidor municipal recebe um e-mail aparentemente enviado pelo setor de Recursos Humanos solicitando que clique imediatamente em um link encurtado e informe seu usuário e senha corporativos sob pena de bloqueio do salário. No contexto da segurança da informação, essa técnica de ataque denomina-se:",
    [
      "Phishing.",
      "Ransomware.",
      "Keylogger de hardware.",
      "DDoS (negação de serviço distribuída).",
      "Firewall reverso.",
    ],
    0,
    "Phishing é a técnica fraudulenta de engenharia social que se passa por instituição ou remetente confiável (e-mail, SMS ou mensagem) para induzir a vítima a clicar em links falsos e revelar credenciais, senhas ou dados pessoais. Ransomware sequestra arquivos por criptografia exigindo resgate; DDoS sobrecarrega servidores para tirá-los do ar."
  ),
  makeQuestion(
    "fsadu-extra-005",
    "imperatriz",
    "imp-historia",
    "Médio",
    "Analise as afirmativas sobre os aspectos históricos e geográficos do Município de Imperatriz – MA:\nI. A fundação histórica do município em 16 de julho de 1852 relaciona-se à expedição missionária e colonizadora liderada por Frei Manoel Procópio do Coração de Maria, à margem direita do Rio Tocantins.\nII. A abertura da rodovia federal BR-010 (Belém–Brasília) na segunda metade do século XX reduziu o ritmo de crescimento urbano da cidade ao desviar fluxos comerciais para o litoral maranhense.\nIII. O município localiza-se na porção sudoeste do Maranhão e exerce papel de polo regional de comércio, saúde e ensino superior, atendendo também municípios vizinhos do Tocantins e do Pará.\nEstá correto o que se afirma em:",
    [
      "I e III, apenas.",
      "I, apenas.",
      "II, apenas.",
      "I e II, apenas.",
      "I, II e III.",
    ],
    0,
    "I está correta: a fundação remonta a 16/07/1852, com Frei Manoel Procópio do Coração de Maria à margem direita do Rio Tocantins. II está incorreta porque a BR-010 (Belém–Brasília) acelerou e impulsionou decisivamente o crescimento urbano, populacional e comercial de Imperatriz. III está correta: situada no sudoeste maranhense, Imperatriz é polo regional atendendo MA, TO e PA."
  ),
];

export const ALL_QUESTIONS: Question[] = [
  ...buildEspecificosQuestions(), // 420
  ...buildPortuguesQuestions(),   // 200
  ...buildInformaticaQuestions(), // 150
  ...buildImperatrizQuestions(),  // 120
  ...buildRlmQuestions(),         // 130
  ...EXTRA_FSADU_QUESTIONS,       // 5 questões inéditas extras FSADU
]; // Total = 1.025 questões!

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const QUESTIONS_BY_SUBJECT: Record<SubjectId, Question[]> = {
  especificos: ALL_QUESTIONS.filter((q) => q.subjectId === "especificos"),
  portugues: ALL_QUESTIONS.filter((q) => q.subjectId === "portugues"),
  informatica: ALL_QUESTIONS.filter((q) => q.subjectId === "informatica"),
  imperatriz: ALL_QUESTIONS.filter((q) => q.subjectId === "imperatriz"),
  rlm: ALL_QUESTIONS.filter((q) => q.subjectId === "rlm"),
};

export interface SimuladoBlueprint {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  focus?: string;
  totalQuestions: number;
  durationMinutes: number;
  officialDistribution: boolean;
  seedOffset: number;
  counts: Record<SubjectId, number>;
}

export const SIMULADO_BLUEPRINTS: SimuladoBlueprint[] = [
  {
    id: "sim-oficial-1",
    title: "Teste FSADU 01 — Diagnóstico do Edital",
    subtitle: "80 questões · Distribuição exata do edital para medir sua base em todas as matérias · 4h",
    badge: "Diagnóstico · Equilibrado",
    focus: "Equilíbrio entre todos os capítulos e níveis",
    totalQuestions: 80,
    durationMinutes: 240,
    officialDistribution: true,
    seedOffset: 0,
    counts: { especificos: 40, portugues: 15, informatica: 10, imperatriz: 8, rlm: 7 },
  },
  {
    id: "sim-oficial-2",
    title: "Teste FSADU 02 — Leis Federais e Municipais",
    subtitle: "80 questões · Ênfase na literalidade das leis cobradas para a Guarda Municipal · 4h",
    badge: "Foco em Legislação",
    focus: "Prioriza Estatuto Geral, SUSP, leis penais especiais e legislação de Imperatriz",
    totalQuestions: 80,
    durationMinutes: 240,
    officialDistribution: true,
    seedOffset: 1,
    counts: { especificos: 40, portugues: 15, informatica: 10, imperatriz: 8, rlm: 7 },
  },
  {
    id: "sim-oficial-3",
    title: "Teste FSADU 03 — Texto, Gramática e TI",
    subtitle: "80 questões · Caderno inédito com reforço de interpretação, sintaxe e informática · 4h",
    badge: "Caderno Inédito",
    focus: "Prioriza interpretação, compreensão, pontuação, sintaxe e regência",
    totalQuestions: 80,
    durationMinutes: 240,
    officialDistribution: true,
    seedOffset: 2,
    counts: { especificos: 40, portugues: 15, informatica: 10, imperatriz: 8, rlm: 7 },
  },
  {
    id: "sim-oficial-4",
    title: "Teste FSADU 04 — Intensivo Médio e Difícil",
    subtitle: "80 questões · Treino mais exigente com foco em raciocínio, Imperatriz e específicas · 4h",
    badge: "Nível Médio / Difícil",
    focus: "Prioriza itens de dificuldade média e difícil em todas as disciplinas",
    totalQuestions: 80,
    durationMinutes: 240,
    officialDistribution: true,
    seedOffset: 3,
    counts: { especificos: 40, portugues: 15, informatica: 10, imperatriz: 8, rlm: 7 },
  },
  {
    id: "sim-oficial-5",
    title: "Teste FSADU 05 — Prova Reta Final",
    subtitle: "80 questões · Simulação completa sem repetição para treinar ritmo e resistência · 4h",
    badge: "Simulação Real",
    focus: "Caderno final completo com questões inéditas de todo o edital",
    totalQuestions: 80,
    durationMinutes: 240,
    officialDistribution: true,
    seedOffset: 4,
    counts: { especificos: 40, portugues: 15, informatica: 10, imperatriz: 8, rlm: 7 },
  },
  {
    id: "sim-100-1",
    title: "Simulado Completo I (100 questões)",
    subtitle: "100 questões · Treino intensivo de resistência · 4h30",
    totalQuestions: 100,
    durationMinutes: 270,
    officialDistribution: false,
    seedOffset: 0,
    counts: { especificos: 42, portugues: 20, informatica: 15, imperatriz: 12, rlm: 11 },
  },
  {
    id: "sim-100-2",
    title: "Simulado Completo II (100 questões)",
    subtitle: "100 questões · Caderno variado nível médio/difícil · 4h30",
    totalQuestions: 100,
    durationMinutes: 270,
    officialDistribution: false,
    seedOffset: 1,
    counts: { especificos: 42, portugues: 20, informatica: 15, imperatriz: 12, rlm: 11 },
  },
  {
    id: "sim-100-3",
    title: "Simulado Completo III (100 questões)",
    subtitle: "100 questões · Foco total em gabaritar leis · 4h30",
    totalQuestions: 100,
    durationMinutes: 270,
    officialDistribution: false,
    seedOffset: 2,
    counts: { especificos: 42, portugues: 20, informatica: 15, imperatriz: 12, rlm: 11 },
  },
  {
    id: "sim-100-4",
    title: "Simulado Completo IV (100 questões)",
    subtitle: "100 questões · Desafio final de aprovação · 4h30",
    totalQuestions: 100,
    durationMinutes: 270,
    officialDistribution: false,
    seedOffset: 3,
    counts: { especificos: 42, portugues: 20, informatica: 15, imperatriz: 12, rlm: 11 },
  },
];

const EXAM_SUBJECT_ORDER: SubjectId[] = [
  "portugues",
  "informatica",
  "rlm",
  "imperatriz",
  "especificos",
];

const LEGISLACAO_TOPICS = new Set([
  "esp-lei-13022",
  "esp-lei-13675",
  "esp-maria-da-penha",
  "esp-desarmamento",
  "esp-eca",
  "esp-abuso-autoridade",
  "esp-crimes-transito",
  "esp-lei-organica",
  "esp-lei-1694",
  "esp-codigo-conduta",
]);

const GRAMATICA_TEXTO_TOPICS = new Set([
  "pt-interpretacao",
  "pt-compreensao",
  "pt-pontuacao",
  "pt-regencia",
  "pt-crase",
  "pt-sintaxe",
  "pt-oracoes",
  "pt-concordancia",
]);

/**
 * Intercala questões de um conjunto em round-robin por tópico para evitar
 * blocos repetitivos de um mesmo assunto dentro do caderno de prova.
 */
function interleaveByTopic(questions: Question[]): Question[] {
  const buckets = new Map<string, Question[]>();
  for (const q of questions) {
    const list = buckets.get(q.topicId);
    if (list) list.push(q);
    else buckets.set(q.topicId, [q]);
  }
  const keys = Array.from(buckets.keys());
  const out: Question[] = [];
  let round = 0;
  let remaining = true;
  while (remaining) {
    remaining = false;
    for (const key of keys) {
      const bucket = buckets.get(key)!;
      if (round < bucket.length) {
        out.push(bucket[round]);
        remaining = true;
      }
    }
    round++;
  }
  return out;
}

const INTERLEAVED_BY_SUBJECT: Record<SubjectId, Question[]> = {
  especificos: interleaveByTopic(QUESTIONS_BY_SUBJECT.especificos),
  portugues: interleaveByTopic(QUESTIONS_BY_SUBJECT.portugues),
  informatica: interleaveByTopic(QUESTIONS_BY_SUBJECT.informatica),
  imperatriz: interleaveByTopic(QUESTIONS_BY_SUBJECT.imperatriz),
  rlm: interleaveByTopic(QUESTIONS_BY_SUBJECT.rlm),
};

function takeFromPool(
  pool: Question[],
  used: Set<string>,
  count: number,
  priority?: (q: Question) => number
): Question[] {
  const available = pool.filter((q) => !used.has(q.id));
  const ordered = priority
    ? available
        .map((q, idx) => ({ q, idx, score: priority(q) }))
        .sort((a, b) => b.score - a.score || a.idx - b.idx)
        .map((entry) => entry.q)
    : available;
  const picked = ordered.slice(0, count);
  for (const q of picked) used.add(q.id);
  return picked;
}

function buildOfficialFsaduSets(): Record<string, Question[]> {
  const officialBps = SIMULADO_BLUEPRINTS.filter((b) => b.officialDistribution);
  const byBlueprint: Record<string, Question[]> = {};
  const allocationOrder = [
    "sim-oficial-2", // prioridade em legislação
    "sim-oficial-3", // prioridade em interpretação/gramática
    "sim-oficial-4", // prioridade em médio/difícil
    "sim-oficial-1", // diagnóstico equilibrado
    "sim-oficial-5", // reta final sem repetição
  ];

  const perBpSubject: Record<string, Partial<Record<SubjectId, Question[]>>> = {};
  for (const bp of officialBps) perBpSubject[bp.id] = {};

  for (const subjectId of EXAM_SUBJECT_ORDER) {
    const pool = INTERLEAVED_BY_SUBJECT[subjectId];
    const used = new Set<string>();
    for (const bpId of allocationOrder) {
      const bp = officialBps.find((b) => b.id === bpId)!;
      const needed = bp.counts[subjectId];
      let priority: ((q: Question) => number) | undefined;
      if (bpId === "sim-oficial-2" && subjectId === "especificos") {
        priority = (q) => (LEGISLACAO_TOPICS.has(q.topicId) ? 2 : 0);
      } else if (bpId === "sim-oficial-3" && subjectId === "portugues") {
        priority = (q) => (GRAMATICA_TEXTO_TOPICS.has(q.topicId) ? 2 : 0);
      } else if (bpId === "sim-oficial-4") {
        priority = (q) => (q.difficulty === "Difícil" ? 3 : q.difficulty === "Médio" ? 2 : 0);
      }
      const selected = takeFromPool(pool, used, needed, priority);
      perBpSubject[bpId][subjectId] = selected;
    }
  }

  for (const bp of officialBps) {
    const combined: Question[] = [];
    for (const subjectId of EXAM_SUBJECT_ORDER) {
      combined.push(...(perBpSubject[bp.id][subjectId] || []));
    }
    byBlueprint[bp.id] = combined;
  }

  return byBlueprint;
}

const OFFICIAL_FSADU_SETS = buildOfficialFsaduSets();

export function generateSimuladoQuestions(blueprint: SimuladoBlueprint): Question[] {
  if (blueprint.officialDistribution && OFFICIAL_FSADU_SETS[blueprint.id]) {
    return OFFICIAL_FSADU_SETS[blueprint.id];
  }
  const result: Question[] = [];
  for (const subjectId of EXAM_SUBJECT_ORDER) {
    const pool = INTERLEAVED_BY_SUBJECT[subjectId];
    const needed = blueprint.counts[subjectId];
    const stride = blueprint.seedOffset * needed;
    for (let i = 0; i < needed; i++) {
      const idx = (stride + i) % pool.length;
      result.push(pool[idx]);
    }
  }
  return result;
}
