export type FsaduDomainId = "administrativo" | "legislacao_municipal";

export type RecurrenceLevel = "Muito alta" | "Alta" | "Recorrente";

export interface FsaduTopicAnalysis {
  id: string;
  domain: FsaduDomainId;
  topicId: string;
  title: string;
  legalBasis: string;
  recurrence: RecurrenceLevel;
  keyPoints: string[];
  howFsaduAsks: string;
  classicTrap: string;
  quickTip: string;
}

export interface FsaduBoardPattern {
  title: string;
  description: string;
}

export const FSADU_BOARD_PATTERNS: FsaduBoardPattern[] = [
  {
    title: "Literalidade de lei seca",
    description:
      "A banca costuma reproduzir artigos e parágrafos alterando apenas uma palavra-chave (ex.: 'poderá' por 'deverá', 'interno' por 'externo', percentuais ou prazos).",
  },
  {
    title: "Assertivas I, II e III",
    description:
      "Enunciados pedindo para julgar três itens e assinalar a combinação correta ('I e III, apenas'), misturando regra verdadeira com detalhe sutil invertido.",
  },
  {
    title: "Comandos de exceção",
    description:
      "Uso frequente de termos em caixa alta como EXCETO, INCORRETA e NÃO CONFIGURA, testando atenção de leitura sob tempo limitado.",
  },
  {
    title: "Casos hipotéticos curtos",
    description:
      "Situações objetivas do dia a dia de um servidor ou guarda municipal para cobrar a aplicação prática de princípios, atos, poderes e deveres disciplinares.",
  },
];

export const FSADU_ANALYSIS_TOPICS: FsaduTopicAnalysis[] = [
  // ================= DIREITO ADMINISTRATIVO =================
  {
    id: "adm-principios",
    domain: "administrativo",
    topicId: "esp-administrativo",
    title: "Princípios da Administração Pública (LIMPE e implícitos)",
    legalBasis: "Art. 37, caput e § 1º da CF/88",
    recurrence: "Muito alta",
    keyPoints: [
      "Princípios expressos: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (inserido pela EC 19/1998).",
      "Legalidade administrativa: o agente público só pode fazer o que a lei autoriza ou determina (diferente do particular).",
      "Impessoalidade: atuação voltada à finalidade pública, vedando promoção pessoal em atos, obras e campanhas (Art. 37, § 1º).",
      "Publicidade não é absoluta: admite sigilo quando imprescindível à segurança da sociedade/Estado ou à intimidade.",
      "Princípios implícitos mais lembrados: supremacia e indisponibilidade do interesse público, autotutela, razoabilidade e proporcionalidade.",
    ],
    howFsaduAsks:
      "Apresenta um exemplo de conduta do servidor (como divulgar nome próprio em obra pública) ou lista cinco termos para identificar qual NÃO integra o Art. 37.",
    classicTrap:
      "Incluir 'Economicidade', 'Eficácia' ou 'Equidade' como se fossem a letra 'E' do LIMPE, ou afirmar que a publicidade nunca admite exceção.",
    quickTip:
      "Memorize: LIMPE = Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.",
  },
  {
    id: "adm-atos",
    domain: "administrativo",
    topicId: "esp-administrativo",
    title: "Atos Administrativos (Elementos, Atributos e Extinção)",
    legalBasis: "Doutrina dominante e Lei nº 9.784/1999 (referência geral)",
    recurrence: "Muito alta",
    keyPoints: [
      "Elementos/requisitos (CO-FI-FO-M-OB): Competência, Finalidade, Forma, Motivo e Objeto.",
      "Competência, Finalidade e Forma são, em regra, vinculados; Motivo e Objeto compõem o mérito nos atos discricionários.",
      "Atributos (PATI): Presunção de legitimidade/veracidade, Autoexecutoriedade, Tipicidade e Imperatividade.",
      "Anulação: retira ato ILEGAL, com efeito retroativo (ex tunc); pode ser feita pela própria Administração ou pelo Judiciário.",
      "Revogação: retira ato VÁLIDO por conveniência/oportunidade (mérito), com efeito prospectivo (ex nunc); exclusiva da Administração.",
      "Convalidação: corrige defeitos sanáveis (vícios de competência não exclusiva e forma não essencial).",
    ],
    howFsaduAsks:
      "Pede para relacionar um atributo à sua definição (especialmente autoexecutoriedade) ou contrastar anulação versus revogação em uma assertiva.",
    classicTrap:
      "Afirmar que o Poder Judiciário pode revogar ato administrativo válido do Executivo por discordar da conveniência ou oportunidade.",
    quickTip:
      "Ilegal = Anula (ex tunc, Adm. ou Judiciário). Válido mas inconveniente = Revoga (ex nunc, só Administração).",
  },
  {
    id: "adm-poderes",
    domain: "administrativo",
    topicId: "esp-administrativo",
    title: "Poderes Administrativos e Abuso de Poder",
    legalBasis: "Doutrina administrativa e Art. 78 do CTN (conceito de poder de polícia)",
    recurrence: "Alta",
    keyPoints: [
      "Poder de Polícia: condiciona/restringe direitos e bens individuais em favor do interesse coletivo; atributos principais: discricionariedade, autoexecutoriedade e coercibilidade.",
      "Poder Hierárquico: organiza internamente o órgão (dar ordens, fiscalizar, avocar e delegar atribuições).",
      "Poder Disciplinar: apura infrações e aplica sanções a servidores e particulares com vínculo especial com a Administração.",
      "Abuso de poder divide-se em excesso de poder (vício de competência) e desvio de finalidade (vício de finalidade).",
      "Polícia administrativa atua preventivamente sobre bens, direitos e atividades; polícia judiciária atua sobre pessoas e ilícitos penais.",
    ],
    howFsaduAsks:
      "Descreve uma situação (ex.: interdição de estabelecimento irregular ou punição a servidor faltoso) e pergunta qual poder foi exercido.",
    classicTrap:
      "Confundir poder disciplinar com poder de polícia, ou trocar excesso de poder (competência) por desvio de finalidade (fim diverso do interesse público).",
    quickTip:
      "Sem vínculo funcional = Polícia. Com vínculo funcional/contratual = Disciplinar.",
  },
  {
    id: "adm-responsabilidade",
    domain: "administrativo",
    topicId: "esp-administrativo",
    title: "Responsabilidade Civil do Estado",
    legalBasis: "Art. 37, § 6º da CF/88",
    recurrence: "Alta",
    keyPoints: [
      "Adota a teoria do risco administrativo: pessoas jurídicas de direito público e prestadoras de serviços públicos respondem objetivamente pelos danos que seus agentes, nessa qualidade, causarem a terceiros.",
      "A vítima NÃO precisa provar dolo ou culpa do servidor; basta demonstrar conduta, dano e nexo causal.",
      "Direito de regresso: o Estado pode cobrar do agente causador, mas exige prova de DOLO ou CULPA (responsabilidade subjetiva).",
      "Excludentes/atenuantes do risco administrativo: culpa exclusiva da vítima, fato exclusivo de terceiro, caso fortuito ou força maior.",
    ],
    howFsaduAsks:
      "Cobra em caso prático envolvendo viatura municipal ou agente em serviço, perguntando se a vítima precisa comprovar culpa e como funciona a ação de regresso.",
    classicTrap:
      "Dizer que a responsabilidade é objetiva também para o servidor na ação regressiva, ou confundir risco administrativo com risco integral (que não admite excludentes).",
    quickTip:
      "Estado → Vítima = Objetiva. Estado → Agente (regresso) = Subjetiva (dolo ou culpa).",
  },
  {
    id: "adm-organizacao",
    domain: "administrativo",
    topicId: "esp-administrativo",
    title: "Organização Administrativa e Agentes Públicos",
    legalBasis: "Arts. 37 a 41 da CF/88 e Decreto-Lei nº 200/1967 (estrutura)",
    recurrence: "Recorrente",
    keyPoints: [
      "Desconcentração: distribuição interna de competências na mesma pessoa jurídica, criando órgãos (há hierarquia).",
      "Descentralização: transferência para outra pessoa jurídica, criando entidades da Administração Indireta (não há hierarquia, mas controle finalístico/tutela).",
      "Administração Indireta: autarquias (direito público), fundações públicas, empresas públicas e sociedades de economia mista (direito privado).",
      "Estabilidade (Art. 41, CF/88): adquirida após 3 anos de efetivo exercício em cargo efetivo + avaliação especial de desempenho.",
    ],
    howFsaduAsks:
      "Compara desconcentração e descentralização ou testa qual entidade possui personalidade jurídica de direito público vs. privado.",
    classicTrap:
      "Afirmar que órgãos públicos possuem personalidade jurídica própria ou que existe subordinação hierárquica entre Prefeitura e autarquia.",
    quickTip:
      "desCOnCentração = Cria Órgãos. desCEntralização = Cria Entidades.",
  },

  // ================= LEGISLAÇÃO MUNICIPAL =================
  {
    id: "mun-lei-1694",
    domain: "legislacao_municipal",
    topicId: "esp-lei-1694",
    title: "Lei Municipal nº 1.694/2017 — Criação e Natureza da GMI",
    legalBasis: "Lei Ordinária Municipal nº 1.694/2017 (Imperatriz – MA)",
    recurrence: "Muito alta",
    keyPoints: [
      "Fundamenta-se diretamente no Art. 144, § 8º da CF/88 e na Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais).",
      "Define a Guarda Municipal de Imperatriz como órgão de natureza permanente e caráter civil, vinculado ao Gabinete do Prefeito Municipal.",
      "Finalidades centrais: proteção de bens, serviços e instalações públicas municipais, segurança urbana preventiva e promoção da cidadania.",
      "Atuação integrada com os demais órgãos de segurança pública no âmbito municipal, sem usurpar funções típicas de polícia judiciária.",
    ],
    howFsaduAsks:
      "Questões diretas de literalidade sobre natureza jurídica (permanente e civil), órgão de vinculação (Gabinete do Prefeito) e diploma federal de fundamento.",
    classicTrap:
      "Trocar a subordinação para a Polícia Militar, Secretaria Estadual de Segurança Pública ou classificar a GMI como força militar auxiliar.",
    quickTip:
      "Lei 1.694/2017 = órgão permanente, civil, vinculado ao Chefe do Executivo (Gabinete do Prefeito).",
  },
  {
    id: "mun-lei-organica-bens",
    domain: "legislacao_municipal",
    topicId: "esp-lei-organica",
    title: "Lei Orgânica de Imperatriz — Bens Públicos e Competências",
    legalBasis: "Lei Orgânica do Município de Imperatriz e Art. 29 da CF/88",
    recurrence: "Alta",
    keyPoints: [
      "A Lei Orgânica deve obediência hierárquica às Constituições Federal e do Estado do Maranhão (princípio da simetria).",
      "Compete ao Município legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber (Art. 30, CF/88).",
      "Bens de uso comum do povo: praças, ruas, avenidas, logradouros e espaços abertos à circulação geral (ex.: Orla da Beira-Rio).",
      "Bens de uso especial: prédios afetados à prestação de serviços públicos (escolas municipais, unidades de saúde, sede da Prefeitura).",
      "Bens dominicais: integram o patrimônio disponível do Município sem afetação pública específica.",
    ],
    howFsaduAsks:
      "Apresenta espaços conhecidos do município (praça, escola, posto de saúde, prefeitura) para classificar a natureza do bem público, ou cobra subordinação normativa da Lei Orgânica.",
    classicTrap:
      "Classificar escolas e postos de saúde como bens de 'uso comum do povo' ou dizer que a Lei Orgânica prevalece sobre a Constituição Estadual.",
    quickTip:
      "Circulação livre = uso comum. Serviço público funcionando lá = uso especial.",
  },
  {
    id: "mun-lei-organica-poderes",
    domain: "legislacao_municipal",
    topicId: "esp-lei-organica",
    title: "Lei Orgânica — Executivo, Legislativo e Controle de Contas",
    legalBasis: "Lei Orgânica de Imperatriz e Arts. 29 a 31 da CF/88",
    recurrence: "Recorrente",
    keyPoints: [
      "Independência e harmonia entre os Poderes Executivo (Prefeito) e Legislativo (Câmara Municipal).",
      "Fiscalização externa do Município é exercida pela Câmara Municipal com o auxílio do Tribunal de Contas do Estado (TCE-MA).",
      "Leis que criam cargos, funções ou alteram a estrutura administrativa do Poder Executivo possuem iniciativa privativa do Prefeito.",
      "Emendas à Lei Orgânica seguem rito qualificado (dois turnos, interstício mínimo e quórum especial previsto na CF/88).",
    ],
    howFsaduAsks:
      "Cobra quem exerce o controle externo municipal e qual órgão auxilia tecnicamente a Câmara, além de hipóteses de iniciativa privativa do Prefeito.",
    classicTrap:
      "Afirmar que o Município possui Tribunal de Contas próprio ou que o Poder Judiciário julga as contas anuais do Prefeito.",
    quickTip:
      "Controle externo municipal = Câmara Municipal + auxílio do TCE-MA.",
  },
  {
    id: "mun-codigo-conduta",
    domain: "legislacao_municipal",
    topicId: "esp-codigo-conduta",
    title: "Código de Conduta e Regime Disciplinar da Guarda Municipal",
    legalBasis: "Código de Conduta da GMI, Art. 5º, LV da CF/88 e Art. 14 da Lei 13.022/2014",
    recurrence: "Muito alta",
    keyPoints: [
      "É vedado sujeitar as guardas municipais a regulamentos disciplinares de natureza militar (Art. 14 da Lei nº 13.022/2014).",
      "Escala do uso progressivo e proporcional da força: Presença → Verbalização → Controle de contato → Meios não letais → Força letal (último recurso).",
      "Toda penalidade disciplinar exige devido processo legal, assegurados o contraditório e a ampla defesa (sindicância ou PAD).",
      "Deveres essenciais: urbanidade, impessoalidade, preservação da vida, sigilo sobre dados sensíveis e proteção dos direitos humanos fundamentais.",
    ],
    howFsaduAsks:
      "Propõe um caso hipotético de abordagem ou infração funcional para testar se o guarda pode ser punido sem defesa prévia ou se deve escalar corretamente o uso da força.",
    classicTrap:
      "Indicar que o comandante pode aplicar suspensão/demissão sumária em flagrante administrativo, ou aceitar uso imediato de força letal em resistência passiva.",
    quickTip:
      "Regime civil + ampla defesa obrigatória + força sempre proporcional e progressiva.",
  },
  {
    id: "mun-integracao-13022",
    domain: "legislacao_municipal",
    topicId: "esp-lei-13022",
    title: "Regras Nacionais Aplicáveis à GMI (Lei nº 13.022/2014)",
    legalBasis: "Arts. 3º, 6º, 7º, 10, 13 e 19 da Lei Federal nº 13.022/2014",
    recurrence: "Alta",
    keyPoints: [
      "Limite máximo de efetivo para a faixa populacional de Imperatriz (>50 mil e <500 mil hab.): 0,3% da população (Art. 7º, II).",
      "Controle interno: Corregedoria (apura infrações disciplinares). Controle externo independente: Ouvidoria (Art. 13).",
      "Requisitos básicos do Art. 10: nacionalidade brasileira, direitos políticos, quitação militar/eleitoral, nível médio completo e idade mínima de 18 anos.",
      "Proibição expressa de denominação idêntica à das forças militares quanto a postos, graduações, títulos, uniformes e distintivos (Art. 19).",
    ],
    howFsaduAsks:
      "Conecta diretamente os dados de Imperatriz (município entre 50 mil e 500 mil habitantes) às faixas percentuais da lei e inverte os papéis de Corregedoria e Ouvidoria.",
    classicTrap:
      "Trocar 0,3% por 0,2% ou 0,4%, inverter controle interno/externo ou exigir nível superior nacional como regra do Art. 10.",
    quickTip:
      "≤50k: 0,4% | 50k–500k (Imperatriz): 0,3% | ≥500k: 0,2%. Corregedoria = Interna | Ouvidoria = Externa.",
  },
];

export const FSADU_RECURRENCE_STYLES: Record<RecurrenceLevel, { badge: string; dot: string }> = {
  "Muito alta": {
    badge: "bg-amber-50 text-amber-900 border border-amber-300",
    dot: "bg-[#C99A2E]",
  },
  Alta: {
    badge: "bg-[#0B1F3A]/8 text-[#0B1F3A] border border-[#0B1F3A]/20",
    dot: "bg-[#0B1F3A]",
  },
  Recorrente: {
    badge: "bg-slate-100 text-slate-700 border border-slate-200",
    dot: "bg-slate-500",
  },
};
