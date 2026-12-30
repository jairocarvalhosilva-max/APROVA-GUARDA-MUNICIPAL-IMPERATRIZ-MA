import type { Topic } from "../../types";

export const ESPECIFICOS_TOPICS: Topic[] = [
  {
    id: "esp-constitucional",
    subjectId: "especificos",
    chapter: 1,
    title: "Direito Constitucional",
    durationMinutes: 45,
    priority: "Essencial",
    editalSubtopics: ["Princípios fundamentais (Arts. 1º–4º)", "Organização do Estado", "Administração Pública (Art. 37)", "Supremacia da Constituição"],
    explanation: [
      "Passo 1 — O que é a Constituição Federal de 1988 (do zero): pense na Constituição como a 'lei mãe' ou o manual máximo do Brasil. Toda lei feita pelo Congresso, pela Assembleia do Maranhão ou pela Câmara de Imperatriz precisa obedecer a ela — se contrariar, é inconstitucional (inválida). Os quatro primeiros artigos trazem a identidade do Estado brasileiro.",
      "Passo 2 — Forma de Estado, de Governo e Sistema: o Brasil é uma República Federativa (forma de governo = República, com mandato temporário e eleito; forma de Estado = Federação, união indissolúvel dos Estados, Municípios e Distrito Federal!). Sistema de governo = Presidencialismo. Regra de prova: é proibido qualquer ente se separar da Federação (indissolubilidade).",
      "Passo 3 — Os 5 Fundamentos da República (Art. 1º — SO-CI-DI-VA-PLU): memorize como SUBSTANTIVOS (o que o Brasil já É): SOberania (independência perante outros países); CIdadania (direitos políticos e civis); DIgnidade da pessoa humana (respeito ao valor de cada ser humano); VAlores sociais do trabalho e da livre iniciativa; PLUralismo político (convivência de ideias diferentes). Parágrafo único: 'Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente'.",
      "Passo 4 — Separação dos Poderes (Art. 2º): são Poderes da União, independentes e harmônicos entre si, o Legislativo (faz leis), o Executivo (administra e executa leis) e o Judiciário (julga conflitos). Cuidado: no nível municipal (Imperatriz), existem apenas Executivo e Legislativo — nunca Judiciário municipal!",
      "Passo 5 — Os 4 Objetivos Fundamentais (Art. 3º — sempre VERBOS no infinitivo!): mostram o que o Brasil BUSCA alcançar: (I) CONSTRUIR uma sociedade livre, justa e solidária; (II) GARANTIR o desenvolvimento nacional; (III) ERRADICAR a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; (IV) PROMOVER o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade ou quaisquer outras formas de discriminação.",
      "Passo 6 — Princípios das Relações Internacionais (Art. 4º): valem para a postura do Brasil no mundo (ex.: independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, concessão de asilo político).",
      "Passo 7 — Princípios da Administração Pública (Art. 37 — o famoso LIMPE): toda atuação da Guarda Municipal e de qualquer servidor público obedece à Legalidade (só faz o que a lei permite), Impessoalidade (não favorece nem persegue ninguém), Moralidade (ética e honestidade), Publicidade (transparência, salvo sigilo legal) e Eficiência (bom resultado com economia)."
    ],
    examples: [
      { title: "Fundamentos × Objetivos", detail: "SO-CI-DI-VA-PLU são substantivos (o que o Brasil É). Objetivos (Art. 3º) são verbos no infinitivo (o que o Brasil BUSCA)." },
      { title: "Relações Internacionais (Art. 4º)", detail: "Ex.: autodeterminação dos povos, não intervenção, prevalência dos direitos humanos e repúdio ao terrorismo e ao racismo." }
    ],
    summary: [
      "Art. 1º (Fundamentos): SO-CI-DI-VA-PLU.",
      "Art. 2º (Poderes): Legislativo, Executivo e Judiciário — independentes e harmônicos.",
      "Art. 3º (Objetivos): verbos (Construir, Garantir, Erradicar, Promover).",
      "Art. 37 (Administração): LIMPE."
    ],
    examTips: ["As bancas adoram misturar 'erradicar a pobreza' (objetivo — Art. 3º) com 'dignidade da pessoa humana' (fundamento — Art. 1º) ou 'prevalência dos direitos humanos' (relações internacionais — Art. 4º)."],
    traps: ["Dizer que a República é formada pela união de Estados e Municípios sem citar o Distrito Federal (Art. 1º cita Estados, Municípios e Distrito Federal!)."],
    exercises: [
      {
        question: "De acordo com o Art. 3º da Constituição Federal, constitui um OBJETIVO fundamental da República Federativa do Brasil:",
        options: [
          "A soberania nacional.",
          "O pluralismo político.",
          "A cidadania.",
          "Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais.",
          "A não intervenção em outros Estados."
        ],
        correctIndex: 3,
        explanation: "Objetivos fundamentais (Art. 3º) começam com verbos no infinitivo. Soberania, pluralismo e cidadania são fundamentos (Art. 1º); não intervenção rege relações internacionais (Art. 4º)."
      }
    ],
    finalReview: ["Domino SO-CI-DI-VA-PLU?", "Sei separar Art. 1º, Art. 3º e Art. 4º?", "Memorizei LIMPE do Art. 37?"],
    mindMap: {
      center: "Direito Constitucional",
      subtitle: "Arts. 1º ao 4º e Art. 37 da CF/88",
      branches: [
        { label: "Art. 1º Fundamentos", items: ["SOberania", "CIdadania", "DIgnidade", "VAlores sociais / PLUralismo"], color: "#0B1F3A" },
        { label: "Art. 3º Objetivos", items: ["Construir sociedade livre", "Garantir desenvolvimento", "Erradicar pobreza", "Promover bem de todos"], color: "#C99A2E" },
        { label: "Art. 4º Internacionais", items: ["Prevalência dir. humanos", "Não intervenção", "Repúdio ao terrorismo"], color: "#1B3D6B" },
        { label: "Art. 37 LIMPE", items: ["Legalidade / Impessoalidade", "Moralidade / Publicidade", "Eficiência"], color: "#295287" }
      ],
      formulaOrArticle: "CF/88 Art. 1º (Substantivos) | Art. 3º (Verbos) | Art. 4º (Mundo)",
      visualSummary: "Fundamento = é substantivo; Objetivo = é verbo; Relação internacional = mundo."
    }
  },
  {
    id: "esp-direitos-fundamentais",
    subjectId: "especificos",
    chapter: 2,
    title: "Direitos e garantias fundamentais",
    durationMinutes: 50,
    priority: "Essencial",
    editalSubtopics: ["Art. 5º da CF/88", "Inviolabilidade do domicílio", "Remédios constitucionais", "Prisão e devido processo"],
    explanation: [
      "Passo 1 — Por que o Art. 5º cai em toda prova de Guarda Municipal: o Art. 5º protege os 5 direitos individuais centrais (vida, liberdade, igualdade, segurança e propriedade) para brasileiros e estrangeiros residentes — e o STF estende a proteção também aos estrangeiros em trânsito (turistas). Atenção: nenhum direito fundamental é absoluto (nem mesmo o direito à vida, pois a Constituição admite pena de morte em caso de guerra declarada!).",
      "Passo 2 — Inviolabilidade do domicílio (Art. 5º, XI — questão obrigatória!): a casa é asilo inviolável do indivíduo (o STF entende 'casa' de forma ampla: residência, quarto de hotel ocupado, escritório profissional fechado ao público). Ninguém pode entrar sem consentimento do morador, SALVO: (1) flagrante delito (dia ou noite); (2) desastre (dia ou noite); (3) prestar socorro (dia ou noite); (4) determinação judicial (SOMENTE durante o DIA!).",
      "Passo 3 — Liberdade de reunião e de associação (Art. 5º, XVI a XIX): reunião pacífica e sem armas em local aberto ao público independe de autorização — exige apenas PRÉVIO AVISO à autoridade competente e não pode frustrar outra reunião já convocada. Para associações (fins lícitos; vedada de caráter paramilitar): para SUSPENDER atividades basta decisão judicial; para DISSOLVER compulsoriamente exige decisão judicial TRANSITADA EM JULGADO.",
      "Passo 4 — Prisões, silêncio e identificação (Art. 5º, LVII a LXVI): ninguém será considerado culpado até o trânsito em julgado da sentença penal condenatória (presunção de inocência). Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de juiz competente. O preso tem direito ao silêncio, à identificação dos responsáveis por sua prisão e à comunicação imediata ao juiz e à família.",
      "Passo 5 — Crimes graves na Constituição (decore os dois grupos!): (a) INAFIANÇÁVEIS E IMPRESCRITÍVEIS (mnemônico RAÇÃO): RAcismo e AÇÃO de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático. (b) INAFIANÇÁVEIS E SEM GRAÇA/ANISTIA (3TH): Tortura, Tráfico ilícito de entorpecentes, Terrorismo e crimes Hediondos (cuidado: os 3TH PRESCREVEM — não são imprescritíveis!).",
      "Passo 6 — Os 5 Remédios Constitucionais (para que serve cada um): Habeas Corpus (HC) = protege a liberdade de locomoção/ir e vir (gratuito, qualquer pessoa pode impetrar!). Habeas Data (HD) = acessa ou corrige informações pessoais em banco de dados público (gratuito). Mandado de Segurança (MS) = protege direito líquido e certo não amparado por HC ou HD. Mandado de Injunção (MI) = quando falta lei que torne viável um direito constitucional. Ação Popular (AP) = só o CIDADÃO (título de eleitor) propõe para anular ato lesivo ao patrimônio público, moralidade ou meio ambiente.",
      "Dica de prova: lembre que o uso de algemas (Súmula Vinculante 11 do STF) é EXCEPCIONAL — só é permitido em caso de resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, devendo ser justificado por escrito!"
    ],
    examples: [
      { title: "Crimes inafiançáveis e imprescritíveis", detail: "RAÇÃO: RAcismo e AÇÃO de grupos armados contra a ordem constitucional e o Estado Democrático." },
      { title: "Inafiançáveis e insuscetíveis de graça/anistia (3TH)", detail: "Tortura, Tráfico ilícito de entorpecentes, Terrorismo e crimes Hediondos (mas PRESCREVEM!)." }
    ],
    summary: [
      "Casa: flagrante, desastre ou socorro (dia ou noite); mandado judicial (SÓ DE DIA).",
      "Reunião pacífica sem armas: independe de autorização, exige prévio aviso.",
      "Associação: plena liberdade p/ fins lícitos (vedada paramilitar); dissolução compulsória exige trânsito em julgado.",
      "Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente."
    ],
    examTips: ["Decore: para SUSPENDER associação basta decisão judicial; para DISSOLVER compulsoriamente exige decisão judicial TRANSITADA EM JULGADO!"],
    traps: ["Afirmar que mandado judicial pode ser cumprido durante a noite sem consentimento (PROIBIDO pelo Art. 5º, XI!).", "Dizer que crime hediondo é imprescritível (não é — é inafiançável e sem graça/anistia!)."],
    exercises: [
      {
        question: "Segundo o Art. 5º, XI da CF/88, um agente público pode ingressar em residência sem o consentimento do morador, mediante determinação judicial:",
        options: [
          "A qualquer hora do dia ou da noite.",
          "Somente durante a noite.",
          "Apenas durante o dia.",
          "Mediante autorização verbal do delegado.",
          "Apenas com presença de dois vereadores."
        ],
        correctIndex: 2,
        explanation: "Por determinação judicial, o ingresso sem consentimento só é permitido durante o DIA. Flagrante, desastre e socorro admitem ingresso a qualquer hora."
      }
    ],
    finalReview: ["Domino as 4 exceções do domicílio?", "Diferencio RAÇÃO (imprescritíveis) de 3TH?", "Memorizei os 5 remédios constitucionais?"],
    mindMap: {
      center: "Art. 5º da CF/88",
      subtitle: "Direitos e garantias fundamentais",
      branches: [
        { label: "Domicílio (XI)", items: ["Flagrante / Desastre / Socorro (24h)", "Ordem judicial: SÓ DE DIA"], color: "#8B2635" },
        { label: "Crimes graves", items: ["RAÇÃO = imprescritíveis", "3TH = s/ fiança/graça/anistia", "Todos os 5: inafiançáveis"], color: "#0B1F3A" },
        { label: "Remédios", items: ["HC: locomoção (grátis)", "HD: dados pessoais (grátis)", "MS: dir. líquido e certo", "AP: cidadão protege erário"], color: "#C99A2E" },
        { label: "Associação", items: ["Suspender: decisão judicial", "Dissolver: trânsito em julgado", "Paramilitar: vedada"], color: "#1B3D6B" }
      ],
      formulaOrArticle: "CF/88, Art. 5º, XI, XLII, XLIII, XLIV e LXVIII–LXXIII",
      visualSummary: "Ordem judicial em casa = SÓ DIA | Dissolução = trânsito em julgado | RAÇÃO = imprescritível."
    }
  },
  {
    id: "esp-seguranca-publica",
    subjectId: "especificos",
    chapter: 3,
    title: "Segurança Pública",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Art. 144 da CF/88", "Órgãos policiais", "Guarda Municipal (§ 8º)", "ADPF 995 do STF"],
    explanation: [
      "Passo 1 — O comando central do Art. 144 da CF/88: a Constituição declara que a segurança pública é DEVER DO ESTADO, DIREITO E RESPONSABILIDADE DE TODOS. Ela é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio.",
      "Passo 2 — Os 6 órgãos listados nos incisos do Art. 144 (decore quem pertence a quem): (I) Polícia Federal (PF — apura crimes federais, tráfico internacional, contrabando, exerce polícia marítima/aeroportuária e fronteiras); (II) Polícia Rodoviária Federal (PRF — patrulhamento ostensivo das rodovias federais); (III) Polícia Ferroviária Federal (PFF — ferrovias federais); (IV) Polícias Civis (PC — polícia judiciária estadual, investiga infrações comuns, exceto militares e federais); (V) Polícias Militares (PM — policiamento ostensivo e ordem pública) e Corpos de Bombeiros Militares (CBM — defesa civil e salvamento); (VI) Polícias Penais federal, estaduais e distrital (EC 104/2019 — segurança dos presídios).",
      "Passo 3 — Subordinação e papel auxiliar: as Polícias Militares e os Corpos de Bombeiros Militares são forças auxiliares e reserva do Exército, subordinados aos Governadores dos Estados (junto com PC e Polícias Penais estaduais).",
      "Passo 4 — Onde está a Guarda Municipal na Constituição (§ 8º): o texto diz exatamente: 'Os Municípios PODERÃO constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações, conforme dispuser a lei.' Preste muita atenção no verbo PODERÃO: criar Guarda Municipal é uma FACULDADE (opção) do município, não uma obrigação!",
      "Passo 5 — O mnemônico BIS para não esquecer nunca: Bens (praças, prédios, monumentos, viaturas), Instalações (escolas, UBS, mercados, sedes) e Serviços públicos municipais (atendimento, eventos, trânsito integrado, ronda escolar).",
      "Passo 6 — Atualização decisiva do STF (ADPF 995): em 2023, o STF julgou a ADPF 995 e reconheceu oficialmente que as Guardas Municipais INTEGRAM o Sistema de Segurança Pública (SUSP), afastando decisões que tentavam negar sua atuação preventiva e de policiamento comunitário urbano (sem usurpar a investigação exclusiva da PC/PF).",
      "Dica de prova: lembre também do § 10 do Art. 144 (EC 82/2014), que trata da segurança viária exercida pelos agentes de trânsito municipais, estaduais e distritais para educação, engenharia e fiscalização do trânsito."
    ],
    examples: [
      { title: "Mnemônico BIS", detail: "Bens, Instalações e Serviços públicos municipais — núcleo constitucional do Art. 144, § 8º." },
      { title: "Polícia Penal (EC 104/2019)", detail: "Responsável pela segurança dos estabelecimentos penais; entrou expressamente no rol do Art. 144." }
    ],
    summary: [
      "Caput: PF, PRF, PFF, PC, PM/CBM e Polícias Penais.",
      "§ 8º: Municípios PODEM (facultativo!) constituir Guardas Municipais.",
      "ADPF 995 (STF): Guardas Municipais integram o Sistema de Segurança Pública (SUSP).",
      "PM e CBM são forças auxiliares e reserva do Exército."
    ],
    examTips: ["Atenção ao verbo 'PODERÃO' no § 8º — criar Guarda Municipal é uma FACULDADE do município, não obrigação!"],
    traps: ["Dizer que a Polícia Civil apura crimes militares (não — apura infrações penais comuns, exceto as militares e federais).", "Esquecer que o § 8º permite, não obriga, a criação de guardas."],
    exercises: [
      {
        question: "Nos termos do Art. 144, § 8º da Constituição Federal, os municípios poderão constituir guardas municipais destinadas à proteção de:",
        options: [
          "Fronteiras nacionais e portos alfandegados.",
          "Rodovias e ferrovias federais.",
          "Seus bens, serviços e instalações, conforme dispuser a lei.",
          "Exclusivamente prédios do Poder Judiciário.",
          "Estabelecimentos penais federais."
        ],
        correctIndex: 2,
        explanation: "Literalidade do § 8º do Art. 144 da CF/88: proteção dos bens, serviços e instalações do Município (mnemônico BIS)."
      }
    ],
    finalReview: ["Memorizei os 6 incisos do Art. 144?", "Sei o texto do § 8º e o entendimento da ADPF 995?"],
    mindMap: {
      center: "Segurança Pública (Art. 144)",
      subtitle: "Dever do Estado, direito e responsabilidade de todos",
      branches: [
        { label: "União", items: ["PF (polícia judiciária União)", "PRF (rodovias federais)", "PFF (ferrovias federais)"], color: "#0B1F3A" },
        { label: "Estados / DF", items: ["Polícia Civil (investigação)", "PM (ostensiva) / CBM", "Polícia Penal (EC 104/19)"], color: "#1B3D6B" },
        { label: "Municípios (§ 8º)", items: ["Guardas Municipais (facultativo)", "BIS: Bens, Instalações, Serviços", "Conforme dispuser a lei"], color: "#C99A2E" },
        { label: "STF (ADPF 995)", items: ["GCM integra o SUSP", "Segurança urbana preventiva"], color: "#295287" }
      ],
      formulaOrArticle: "CF/88, Art. 144, § 8º + ADPF 995 STF",
      visualSummary: "Município PODE criar GCM → protege BIS → integra o SUSP (STF)."
    }
  },
  {
    id: "esp-administrativo",
    subjectId: "especificos",
    chapter: 4,
    title: "Direito Administrativo",
    durationMinutes: 45,
    priority: "Essencial",
    editalSubtopics: ["Atributos e requisitos do ato administrativo", "Poderes administrativos", "Agentes públicos", "Responsabilidade civil (Art. 37 §6º)"],
    explanation: [
      "Passo 1 — O que é Direito Administrativo: é o ramo do direito que organiza como o Estado trabalha por dentro e como se relaciona com o cidadão (servidores, atos, contratos, poderes e responsabilidade pelos danos causados). Para concursos de Guarda Municipal, três blocos concentram quase todas as questões: Atos Administrativos, Poderes da Administração e Responsabilidade Civil.",
      "Passo 2 — Os 5 Requisitos/Elementos do Ato Administrativo (CO-FI-FO-M-OB): todo ato válido precisa de: COmpetência (quem tem poder legal para praticar — regra geral irrenunciável); FInalidade (sempre o interesse público); FOrma (maneira exteriorização — em regra escrita); Motivo (fato + fundamento legal que autorizam o ato); OBjeto (o efeito jurídico concreto do ato). Os três primeiros (CO-FI-FO) são sempre vinculados!",
      "Passo 3 — Os 4 Atributos do Ato Administrativo (P-A-T-I): Presunção de legitimidade e veracidade (vale até prova em contrário); Autoexecutoriedade (a Administração executa sem precisar pedir licença prévia ao juiz — ex.: rebocar carro em local proibido); Tipicidade (o ato deve corresponder a figura prevista em lei); Imperatividade (impõe obrigação unilateralmente ao particular).",
      "Passo 4 — Anulação × Revogação × Convalidação: ANULAÇÃO extingue ato ILEGAL (pode ser feita pela própria Administração ou pelo Judiciário; efeito EX TUNC — retroage à origem!). REVOGAÇÃO extingue ato VÁLIDO/legal por conveniência e oportunidade/mérito (só a própria Administração pode revogar — o Judiciário nunca revoga mérito do Executivo!; efeito EX NUNC — vale para frente!). Convalidação corrige defeitos sanáveis (competência não exclusiva ou forma não essencial).",
      "Passo 5 — Os 6 Poderes Administrativos: Vinculado (a lei não deixa margem de escolha); Discricionário (há margem de escolha dentro da lei: conveniência e oportunidade); Hierárquico (organizar, dar ordens, delegar e avocar entre chefe e subordinado); Disciplinar (apurar e punir infrações de servidores e particulares com vínculo específico); Regulamentar (expedir decretos para fiel execução da lei — sem criar lei nova!); e Poder de Polícia (restringir direitos individuais em favor da coletividade).",
      "Passo 6 — Atributos do Poder de Polícia (DAC): Discricionariedade, Autoexecutoriedade e Coercibilidade (uso proporcional da força para fazer cumprir a medida, ex.: interdição de local em risco). Nunca confunda Poder Disciplinar (aplica pena a servidor/contratado) com Poder de Polícia (aplica multa/interdição a cidadão comum sem vínculo contratual!).",
      "Passo 7 — Responsabilidade Civil do Estado (Art. 37, § 6º da CF/88): o Estado responde pelos danos que seus agentes, nessa qualidade, causarem a terceiros de forma OBJETIVA (basta provar a conduta, o dano e o nexo causal — NÃO precisa provar culpa ou dolo!). Depois, para cobrar o valor de volta do servidor (ação regressiva), o Estado precisa provar dolo ou culpa (responsabilidade SUBJETIVA)."
    ],
    examples: [
      { title: "Responsabilidade civil do Estado", detail: "Art. 37, § 6º da CF/88: responsabilidade OBJETIVA do Estado (independe de dolo ou culpa). Para entrar com ação regressiva contra o servidor, o Estado precisa provar dolo ou culpa (SUBJETIVA)." }
    ],
    summary: [
      "Requisitos do ato: CO-FI-FO-M-OB (Competência, Finalidade, Forma, Motivo, Objeto).",
      "Atributos do ato: P-A-T-I.",
      "Anulação = ilegalidade (retroage / ex tunc) | Revogação = conveniência (não retroage / ex nunc).",
      "Poder de Polícia: DAC (Discricionariedade, Autoexecutoriedade, Coercibilidade)."
    ],
    examTips: ["NÃO confunda poder Disciplinar (aplica multa/suspensão a servidor com vínculo) com poder de Polícia (aplica multa/interdição a cidadão comum sem vínculo específico)!"],
    traps: ["Afirmar que o Judiciário pode revogar atos administrativos do Executivo por mérito (PROIBIDO! O Judiciário só anula atos ilegais; revogar cabe apenas à própria Administração)."],
    exercises: [
      {
        question: "A extinção de um ato administrativo válido e legal por razões de conveniência e oportunidade da Administração denomina-se:",
        options: ["Anulação.", "Convalidação.", "Cassação.", "Revogação.", "Caducidade."],
        correctIndex: 3,
        explanation: "Revogação incide sobre ato legal/válido por análise de mérito administrativo (conveniência e oportunidade), produzindo efeitos ex nunc (para frente)."
      }
    ],
    finalReview: ["Domino CO-FI-FO-M-OB e PATI?", "Sei diferenciar anulação de revogação?", "Lembro da responsabilidade objetiva × regressiva subjetiva?"],
    mindMap: {
      center: "Direito Administrativo",
      subtitle: "Atos, Poderes e Responsabilidade Civil",
      branches: [
        { label: "Elementos do ato", items: ["COmpetência / FInalidade", "FOrma (sempre vinculada)", "Motivo / OBjeto"], color: "#0B1F3A" },
        { label: "Atributos (PATI)", items: ["Presunção legitimidade", "Autoexecutoriedade", "Tipicidade / Imperatividade"], color: "#C99A2E" },
        { label: "Extinção", items: ["Anulação: ilegal (ex tunc)", "Revogação: mérito (ex nunc)"], color: "#8B2635" },
        { label: "Poder de Polícia", items: ["Restringe p/ bem comum", "DAC: Discr., Autoex., Coerc."], color: "#1B3D6B" }
      ],
      formulaOrArticle: "CF Art. 37 §6º: Estado responde objetivamente | Servidor (regresso): dolo ou culpa.",
      visualSummary: "Anulação = ilegal (Judiciário ou Adm); Revogação = mérito (só Adm)."
    }
  },
  {
    id: "esp-penal",
    subjectId: "especificos",
    chapter: 5,
    title: "Direito Penal",
    durationMinutes: 45,
    priority: "Essencial",
    editalSubtopics: ["Princípios e aplicação da lei", "Excludentes de ilicitude", "Crimes contra a pessoa e patrimônio", "Crimes contra a Administração"],
    explanation: [
      "Passo 1 — Princípio da Legalidade e Lei no Tempo (Arts. 1º e 2º do CP): não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal. A lei penal NÃO retroage para fatos passados, SALVO quando for mais benéfica ao réu (novatio legis in mellius ou abolitio criminis).",
      "Passo 2 — Conceito analítico de crime (tripartido): crime é um fato TÍPICO (encaixa na lei + conduta + resultado + nexo) + ILÍCITO (contrário ao direito) + CULPÁVEL (reprovável). Se faltar qualquer um desses três pilares, não há crime!",
      "Passo 3 — Dolo × Culpa: DOLO é querer o resultado (direto) ou assumir o risco de produzi-lo (eventual). CULPA ocorre quando o agente não queria o resultado, mas o causou por imprudência (agir com precipitação), negligência (deixar de tomar cuidado) ou imperícia (falta de técnica profissional).",
      "Passo 4 — As 4 Excludentes de Ilicitude (Art. 23 do CP — essenciais para o agente!): (1) Estado de Necessidade (sacrifício de bem para salvar outro de perigo atual não provocado); (2) Legítima Defesa (repelir injusta agressão, atual ou iminente, a direito seu ou de terceiro, usando moderadamente os meios necessários); (3) Estrito Cumprimento de Dever Legal (agir dentro da obrigação imposta por lei); (4) Exercício Regular de Direito. Atenção: quem excede (por dolo ou culpa) responde pelo EXCESSO!",
      "Passo 5 — Crimes contra o Patrimônio que mais caem: FURTO (subtrair coisa alheia móvel SEM violência nem grave ameaça); ROUBO (subtrair COM violência, grave ameaça ou reduzindo a capacidade de resistência da vítima); EXTORSÃO (constranger a vítima a fazer/entregar algo mediante violência/grave ameaça para vantagem econômica); ESTELIONATO (enganar a vítima com fraude para que ELA entregue voluntariamente o bem); APROPRIAÇÃO INDÉBITA (já tinha a posse lícita do bem e resolveu ficar com ele).",
      "Passo 6 — Crimes contra a Administração Pública (decore o VERBO de cada um!): PECULATO (Art. 312 — servidor apropria-se ou desvia dinheiro/bem público que tem posse pelo cargo; no peculato culposo, reparar antes da sentença irrecorrível extingue a punibilidade; depois, reduz pela metade!). CONCUSSÃO (Art. 316 — EXIGIR vantagem indevida). CORRUPÇÃO PASSIVA (Art. 317 — SOLICITAR, receber ou aceitar promessa de vantagem). CORRUPÇÃO ATIVA (Art. 333 — particular OFERECE ou promete vantagem). PREVARICAÇÃO (Art. 319 — retardar ou deixar de praticar ato por interesse ou sentimento PESSOAL).",
      "Dica de prova: fique atento à diferença entre Desobediência (descumprir ordem legal de servidor), Desacato (ofender servidor no exercício da função) e Resistência (opor-se com violência ou ameaça à execução de ato legal)."
    ],
    examples: [
      { title: "Concussão × Corrupção Passiva", detail: "Verbo EXIGIR = Concussão (Art. 316). Verbos SOLICITAR, receber, aceitar promessa = Corrupção Passiva (Art. 317)." },
      { title: "Furto × Roubo", detail: "Furto = subtrair SEM violência nem grave ameaça. Roubo = subtrair COM violência, grave ameaça ou reduzindo capacidade de resistência." }
    ],
    summary: [
      "Excludentes de ilicitude: Estado de necessidade, Legítima defesa, Estrito cumprimento de dever legal, Exercício regular de direito.",
      "Concussão = EXIGIR | Corrupção passiva = SOLICITAR/RECEBER.",
      "Prevaricação = sentimento ou interesse PESSOAL.",
      "Legítima defesa: injusta agressão, atual ou iminente, uso moderado dos meios necessários."
    ],
    examTips: ["Ao ver 'peculato culposo' (Art. 312 §2º): se reparar o dano ANTES da sentença irrecorrível → extingue a punibilidade; se DEPOIS → reduz a pena pela metade!"],
    traps: ["Confundir concussão (exigir vantagem) com corrupção passiva (solicitar/receber).", "Chamar furto mediante fraude de estelionato (no furto a vítima não quer entregar o bem; no estelionato ela entrega enganada!)."],
    exercises: [
      {
        question: "O servidor público que, em razão da função, EXIGE vantagem indevida de um cidadão comete o crime de:",
        options: ["Corrupção passiva.", "Corrupção ativa.", "Prevaricação.", "Concussão.", "Peculato."],
        correctIndex: 3,
        explanation: "A conduta de 'exigir' vantagem indevida em razão da função tipifica o crime de Concussão (Art. 316 do Código Penal)."
      }
    ],
    finalReview: ["Memorizei as 4 excludentes do Art. 23?", "Sei o verbo de cada crime contra a Administração?"],
    mindMap: {
      center: "Direito Penal",
      subtitle: "Parte geral, excludentes e crimes funcionais",
      branches: [
        { label: "Excludentes (Art. 23)", items: ["Estado de necessidade", "Legítima defesa", "Estrito cump. dever legal", "Exercício regular direito"], color: "#0B1F3A" },
        { label: "Administração Pública", items: ["Concussão = EXIGIR", "Corr. passiva = SOLICITAR", "Prevaricação = sent. pessoal", "Peculato = apropriar/desviar"], color: "#C99A2E" },
        { label: "Patrimônio", items: ["Furto: sem violência", "Roubo: com violência/ameaça", "Extorsão: constranger"], color: "#1B3D6B" },
        { label: "Lei no tempo", items: ["Irretroatividade regra", "Retroage se BENEFICIAR"], color: "#8B2635" }
      ],
      visualSummary: "Exigir = Concussão | Solicitar/Receber = Corrupção Passiva | Sentimento pessoal = Prevaricação."
    }
  },
  {
    id: "esp-processual-penal",
    subjectId: "especificos",
    chapter: 6,
    title: "Direito Processual Penal",
    durationMinutes: 40,
    priority: "Alta",
    editalSubtopics: ["Prisão em flagrante (Art. 302)", "Inquérito policial", "Ação penal", "Busca pessoal"],
    explanation: [
      "Passo 1 — Para que serve o Processo Penal (CPP): enquanto o Direito Penal diz o que é crime e qual a pena, o Direito Processual Penal define as REGRAS de investigação, prisão, defesa e julgamento para que o Estado puna com legalidade e respeito aos direitos fundamentais.",
      "Passo 2 — Prisão em Flagrante: quem PODE e quem DEVE prender (Art. 301 do CPP): QUALQUER DO POVO poderá prender quem quer que seja encontrado em flagrante delito (flagrante FACULTATIVO — vale para o cidadão comum e também abrange o amparo constitucional da Guarda em ocorrências). As autoridades policiais e seus agentes DEVERÃO prender (flagrante OBRIGATÓRIO).",
      "Passo 3 — As 4 hipóteses legais do Art. 302 do CPP (memorize todas!): (I) Próprio: está cometendo a infração penal; (II) Próprio: acaba de cometê-la; (III) Impróprio (ou quase-flagrante): é perseguido, logo APÓS, pela autoridade, ofendido ou qualquer pessoa em situação que faça presumir ser autor; (IV) Presumido (ou ficto): é encontrado, logo DEPOIS, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor (sem perseguição!).",
      "Passo 4 — Cadeia de custódia e apresentação da ocorrência: ao conduzir um preso em flagrante à delegacia, o agente deve preservar o local e os objetos/vestígios apreendidos, evitar exposição vexatória, garantir a integridade física do detido e respeitar a Súmula Vinculante 11 sobre uso excepcional de algemas. A audiência de custódia ocorre em regra em até 24 horas após a prisão.",
      "Passo 5 — Inquérito Policial (IP) — características clássicas: é um procedimento administrativo pré-processual conduzido pela Polícia Judiciária (PC ou PF) para juntar provas mínimas. Principais características: ESCRITO, SIGILOSO (mas o advogado tem acesso às provas já documentadas nos autos — Súmula Vinculante 14!), INQUISITIVO (não há contraditório pleno/acusação formal nessa fase), INDISPONÍVEL (a autoridade policial NÃO pode mandar arquivar o IP!) e DISPENSÁVEL (o Ministério Público pode oferecer denúncia se já tiver provas suficientes).",
      "Passo 6 — Busca pessoal (Art. 244 do CPP): independe de mandado judicial quando houver prisão ou fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos/papéis que constituam corpo de delito. Atenção: não basta 'atitude subjetiva' ou discriminação — a jurisprudência exige fundada suspeita baseada em elementos objetivos!",
      "Dica de prova: diferencie claramente Ação Penal Pública Incondicionada (o MP denuncia sem precisar de autorização), Condicionada à Representação (exige manifestação da vítima, ex.: ameaça) e Ação Penal Privada (a vítima contrata advogado e apresenta queixa-crime, ex.: injúria/difamação comuns)."
    ],
    examples: [
      { title: "Diferença temporal do flagrante", detail: "Impróprio = 'logo APÓS' + perseguição contínua. Presumido = 'logo DEPOIS' + encontrado com objetos/armas (sem perseguição!)." }
    ],
    summary: [
      "Flagrante facultativo = qualquer do povo; obrigatório = autoridade/agentes.",
      "4 tipos de flagrante: próprio (I e II), impróprio (III — perseguição), presumido (IV — objetos).",
      "Inquérito policial é dispensável, inquisitivo e não pode ser arquivado pela polícia (regra).",
      "Audiência de custódia: em regra até 24 horas após a prisão."
    ],
    examTips: ["A autoridade policial NÃO pode mandar arquivar autos de inquérito policial (Art. 17 CPP)!"],
    traps: ["Confundir flagrante impróprio (com perseguição) com presumido/ficto (sem perseguição, achado com objetos do crime)."],
    exercises: [
      {
        question: "Quando o suspeito é encontrado, logo depois da infração, com armas e objetos que façam presumir ser o autor (sem ter havido perseguição), configura-se flagrante:",
        options: ["Próprio.", "Impróprio.", "Presumido (ou ficto).", "Preparado.", "Forjado."],
        correctIndex: 2,
        explanation: "É a hipótese do Art. 302, IV do CPP — flagrante presumido ou ficto ('logo depois' + instrumentos/objetos)."
      }
    ],
    finalReview: ["Sei as 4 hipóteses do Art. 302?", "Memorizei que delegado não arquiva inquérito?"],
    mindMap: {
      center: "Processo Penal (CPP)",
      subtitle: "Flagrante delito e Inquérito Policial",
      branches: [
        { label: "Flagrante (Art. 302)", items: ["Próprio: cometendo / acabou", "Impróprio: perseguição", "Presumido: objetos/armas"], color: "#0B1F3A" },
        { label: "Quem prende (301)", items: ["Qualquer do povo: PODE", "Autoridades/agentes: DEVE"], color: "#C99A2E" },
        { label: "Inquérito Policial", items: ["Inquisitivo / Escrito", "Dispensável p/ ação", "Polícia não arquiva"], color: "#1B3D6B" }
      ],
      visualSummary: "Perseguição = impróprio | Objetos = presumido | Policial não arquiva IP."
    }
  },
  {
    id: "esp-lei-13022",
    subjectId: "especificos",
    chapter: 7,
    title: "Lei 13.022/2014",
    durationMinutes: 55,
    priority: "Essencial",
    editalSubtopics: ["Estatuto Geral das Guardas", "Princípios mínimos (Art. 3º)", "Competências (Arts. 4º e 5º)", "Limites de efetivo e controle"],
    explanation: [
      "Passo 1 — Importância estratégica desta lei: a Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais) é uma das leis que MAIS geram questões na prova! Ela regulamenta o Art. 144, § 8º da CF/88 e define a identidade, missão, estrutura, limites de efetivo e vedações de todas as Guardas Municipais do Brasil.",
      "Passo 2 — Os 5 Princípios Mínimos de atuação (Art. 3º — decore palavra por palavra!): (I) proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas; (II) preservação da vida, redução do sofrimento e diminuição das perdas; (III) patrulhamento preventivo; (IV) compromisso com a evolução social da comunidade; e (V) uso progressivo da força.",
      "Passo 3 — Competência geral e específicas (Arts. 4º e 5º): a competência GERAL é a proteção de bens, serviços, logradouros públicos municipais e instalações do Município (inclui também bens de uso comum, especial e dominicais). Entre as competências ESPECÍFICAS (Art. 5º): zelar pela segurança pública preventiva, colaborar com a pacificação de conflitos, exercer competências de trânsito delegadas/conveniadas, proteger o patrimônio ecológico, histórico e cultural, agir em calamidades junto à Defesa Civil, interagir com o Conselho Tutelar e encaminhar ao delegado diante de flagrante delito.",
      "Passo 4 — Natureza civil, subordinação e proibições (Arts. 6º, 14 e 19): a Guarda Municipal é de caráter CIVIL, uniformizada e armada conforme a lei, subordinada ao Chefe do Poder Executivo Municipal (Prefeito). É expressamente PROIBIDO: (a) sujeitar a Guarda a regulamento disciplinar de natureza militar (Art. 14); e (b) usar denominações de postos e graduações idênticas às das forças militares (Art. 19 — ex.: capitão, major, coronel, sargento!).",
      "Passo 5 — Limites máximos de efetivo conforme a população (Art. 7º — cai muito!): até 50 mil habitantes → máximo de 0,4%; mais de 50 mil e menos de 500 mil habitantes → máximo de 0,3% (ESSE É O CASO DE IMPERATRIZ, ~273 mil habitantes!); mais de 500 mil habitantes → máximo de 0,2%.",
      "Passo 6 — Requisitos mínimos para investidura (Art. 10): nacionalidade brasileira; gozo dos direitos políticos; quitação com obrigações militares e eleitorais; nível MÉDIO completo de escolaridade; idade mínima de 18 anos; aptidão física, mental e psicológica; idoneidade moral comprovada por investigação social e certidões.",
      "Passo 7 — Órgãos de controle (Art. 13): o funcionamento das Guardas Municipais é acompanhado por órgãos próprios de controle: CORREGEDORIA (controle INTERNO — obrigatória se a GM tiver mais de 50 servidores ou se utilizar arma de fogo!) e OUVIDORIA (controle EXTERNO, independente em relação à direção da Guarda, para receber elogios, críticas e denúncias da população)."
    ],
    examples: [
      { title: "Limite de efetivo para Imperatriz", detail: "Como Imperatriz tem entre 50 mil e 500 mil habitantes, aplica-se a regra do Art. 7º, II: máximo de 0,3% da população!" },
      { title: "Controle interno e externo", detail: "Corregedoria (controle interno — obrigatória se efetivo > 50 guardas ou se armados) e Ouvidoria (controle externo, independente da direção da GM)." }
    ],
    summary: [
      "5 Princípios mínimos (Art. 3º): DH, preservação da vida, patrulhamento preventivo, evolução social, uso progressivo da força.",
      "Caráter civil, subordinada ao chefe do Executivo municipal — vedado regulamento militar.",
      "Efetivo máximo (Art. 7º): 0,4% (≤50k) | 0,3% (50k–500k) | 0,2% (>500k).",
      "Mínimo 4º grau/ensino médio completo (Art. 10), idade mínima 18 anos."
    ],
    examTips: ["A Lei 13.022/2014 PROÍBE expressamente a denominação de postos e graduações idêntica às forças militares (Art. 19)!"],
    traps: ["Afirmar que a Guarda Municipal pode adotar regulamento disciplinar militar ou patentes militares (PROIBIDO!).", "Trocar Corregedoria (interno) com Ouvidoria (externo)."],
    exercises: [
      {
        question: "Nos termos do Art. 7º da Lei Federal nº 13.022/2014, em municípios com população entre 50.000 e 500.000 habitantes (como Imperatriz-MA), o efetivo da Guarda Municipal não poderá ultrapassar:",
        options: ["0,1% da população.", "0,2% da população.", "0,3% da população.", "0,4% da população.", "1,0% da população."],
        correctIndex: 2,
        explanation: "Art. 7º, II: 0,3% da população nos municípios com mais de 50.000 e menos de 500.000 habitantes."
      }
    ],
    finalReview: ["Decorei os 5 princípios do Art. 3º?", "Sei a regra 0,4% / 0,3% / 0,2%?", "Diferencio Corregedoria (interna) e Ouvidoria (externa)?"],
    mindMap: {
      center: "Lei 13.022/2014",
      subtitle: "Estatuto Geral das Guardas Municipais",
      branches: [
        { label: "5 Princípios (Art. 3º)", items: ["Direitos humanos", "Preservação da vida", "Patrulhamento preventivo", "Evolução social / Uso progr. força"], color: "#0B1F3A" },
        { label: "Efetivo Máximo (Art. 7º)", items: ["≤ 50 mil: 0,4%", "50k–500k: 0,3% (Imperatriz)", "> 500 mil: 0,2%"], color: "#C99A2E" },
        { label: "Controle (Art. 13)", items: ["Corregedoria: INTERNO", "Ouvidoria: EXTERNO"], color: "#1B3D6B" },
        { label: "Proibições", items: ["Sem regulamento militar", "Sem patentes militares", "Subordinada ao Prefeito"], color: "#8B2635" }
      ],
      formulaOrArticle: "Lei 13.022/2014 — Arts. 3º, 4º, 5º, 7º, 10, 13, 14 e 19",
      visualSummary: "Guarda civil, preventiva, subordinada ao Prefeito, 0,3% em Imperatriz, controle por Corregedoria + Ouvidoria."
    }
  },
  {
    id: "esp-lei-13675",
    subjectId: "especificos",
    chapter: 8,
    title: "Lei 13.675/2018 – SUSP",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["PNSPDS e SUSP", "Integrantes operacionais e estratégicos", "Princípios e diretrizes", "Guarda Municipal no SUSP"],
    explanation: [
      "Passo 1 — O que é a Lei 13.675/2018 (analogia simples): pense no SUS da Saúde, só que para a Segurança Pública! Essa lei instituiu a Política Nacional de Segurança Pública e Defesa Social (PNSPDS) e criou o Sistema Único de Segurança Pública (SUSP) para acabar com o trabalho isolado, unindo forças da União, Estados, DF e Municípios em planejamento, inteligência e dados.",
      "Passo 2 — Quem coordena o sistema: o órgão central do SUSP é o Ministério da Justiça e Segurança Pública (MJSP). A coordenação NÃO retira a autonomia de cada ente federado nem mistura as atribuições constitucionais de cada polícia — o foco é cooperação e interoperabilidade.",
      "Passo 3 — A grande divisão: Integrantes ESTRATÉGICOS × OPERACIONAIS (Art. 9º — campeã de prova!). Os ESTRATÉGICOS definem rumos e políticas: União, Estados, DF e Municípios (por meio de seus poderes e órgãos) e os Conselhos de Segurança Pública e Defesa Social.",
      "Passo 4 — Quem são os Integrantes OPERACIONAIS (Art. 9º, § 2º): são as forças que atuam na ponta! Entre eles: Polícia Federal, Polícia Rodoviária Federal, Polícias Civis, Polícias Militares, Corpos de Bombeiros Militares, Polícias Penais/sistema prisional, GUARDAS MUNICIPAIS (inciso VII!), órgãos de perícia oficial e órgãos/agentes de trânsito, além de integrantes do sistema socioeducativo.",
      "Passo 5 — Princípios e diretrizes do SUSP: respeito aos direitos humanos, eficiência na prevenção e repressão, uso proporcional da força, proteção prioritária a grupos vulneráveis, integração das informações criminais e valorização/capacitação dos profissionais de segurança pública.",
      "Passo 6 — Plano Nacional de Segurança Pública e Defesa Social: o plano nacional tem vigência de 10 ANOS, com metas, indicadores e avaliações periódicas para reduzir mortes violentas e fortalecer a atuação integrada nos territórios.",
      "Atenção à pegadinha de banca: nunca marque que a Guarda Municipal é órgão 'estratégico' ou 'meramente consultivo' no SUSP — ela é expressamente integrante OPERACIONAL!"
    ],
    examples: [
      { title: "Atuação integrada", detail: "Operações conjuntas entre GCM, PM, PC e órgãos de trânsito municipal seguem a lógica de interoperabilidade e compartilhamento de informações do SUSP." }
    ],
    summary: [
      "Institui a PNSPDS e cria o SUSP.",
      "Órgão central: Ministério da Justiça e Segurança Pública.",
      "Guardas Municipais = integrantes OPERACIONAIS do SUSP.",
      "Plano Nacional de Segurança Pública tem vigência de 10 anos."
    ],
    examTips: ["A banca costuma trocar 'integrante operacional' por 'integrante estratégico' para confundir sobre as Guardas Municipais!"],
    traps: ["Afirmar que os Conselhos de Segurança são órgãos operacionais (são estratégicos/consultivos)."],
    exercises: [
      {
        question: "De acordo com a Lei nº 13.675/2018, as Guardas Municipais figuram no Sistema Único de Segurança Pública (SUSP) como:",
        options: [
          "Órgão central coordenador.",
          "Integrantes operacionais do SUSP.",
          "Entidades meramente privadas auxiliares.",
          "Apenas órgãos consultivos sem poder operacional.",
          "Substitutas da Polícia Federal."
        ],
        correctIndex: 1,
        explanation: "O Art. 9º, § 2º, VII da Lei nº 13.675/2018 inclui expressamente as Guardas Municipais entre os integrantes operacionais do SUSP."
      }
    ],
    finalReview: ["Sei a diferença entre operacional e estratégico no SUSP?", "Lembro da vigência de 10 anos do Plano Nacional?"],
    mindMap: {
      center: "Lei 13.675/2018 – SUSP",
      subtitle: "Integração nacional da segurança pública",
      branches: [
        { label: "Objetivo", items: ["Institui PNSPDS", "Cria o SUSP", "Integração e inteligência"], color: "#0B1F3A" },
        { label: "Operacionais (Art. 9º)", items: ["PF, PRF, PC, PM, CBM", "Polícias Penais", "Guardas Municipais", "Agentes de trânsito"], color: "#C99A2E" },
        { label: "Estratégicos", items: ["União, Estados, DF, Municípios", "Conselhos de Segurança"], color: "#1B3D6B" },
        { label: "Plano Nacional", items: ["Vigência de 10 anos", "Metas e indicadores"], color: "#295287" }
      ],
      visualSummary: "Guarda Municipal = integrante OPERACIONAL do SUSP."
    }
  },
  {
    id: "esp-maria-da-penha",
    subjectId: "especificos",
    chapter: 9,
    title: "Lei Maria da Penha",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Lei 11.340/2006", "5 formas de violência", "Medidas protetivas de urgência", "Descumprimento (Art. 24-A)"],
    explanation: [
      "Passo 1 — Quando se aplica a Lei Maria da Penha (Lei nº 11.340/2006): cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a MULHER. O Art. 5º define três âmbitos de aplicação: (1) unidade doméstica (convívio permanente de pessoas, inclusive empregada doméstica); (2) família (laços naturais, afinidade ou vontade expressa); (3) qualquer relação íntima de afeto — INDEPENDENTE de coabitação (morar junto) ou orientação sexual!",
      "Passo 2 — As 5 formas de violência (Art. 7º — mnemônico F-P-S-P-M): (1) FÍSICA (ofende integridade ou saúde corporal); (2) PSICOLÓGICA (dano emocional, humilhação, manipulação, isolamento, ameaça, controle); (3) SEXUAL (forçar relação sexual ou impedir uso de método contraceptivo); (4) PATRIMONIAL (reter documentos pessoais, dinheiro, destruir celular ou bens da vítima); (5) MORAL (calúnia, difamação ou injúria).",
      "Passo 3 — Medidas Protetivas de Urgência (Arts. 22–24): obrigam o agressor (afastamento do lar, proibição de aproximação e contato, suspensão/restrição de posse ou porte de armas) e protegem a ofendida. Atenção ao Art. 12-C: havendo risco atual ou iminente à vida ou integridade da mulher, o agressor será IMEDIATAMENTE afastado do lar pelo juiz — ou pelo delegado se o município não for sede de comarca — ou até pelo policial se não houver delegado no momento (comunicando o juiz em até 24h!).",
      "Passo 4 — Crime de descumprimento de medida protetiva (Art. 24-A): descumprir decisão judicial que defere medida protetiva de urgência é CRIME! Atenção à atualização legislativa (Lei nº 14.994/2024): a pena foi endurecida para RECLUSÃO de 2 a 5 anos e multa! Nessa hipótese, apenas o juiz pode conceder fiança.",
      "Passo 5 — Vedações absolutas (caem em toda prova!): (a) é PROIBIDA a aplicação de penas de cesta básica ou outras de prestação pecuniária isolada/substituição por multa (Art. 17); (b) é PROIBIDA a aplicação da Lei dos Juizados Especiais — Lei nº 9.099/95 (Art. 41) — logo, não cabe transação penal nem composição civil!",
      "Passo 6 — Renúncia à representação (Art. 16): nos crimes que dependem de representação da vítima (ex.: ameaça), ela NÃO pode renunciar na delegacia! A renúncia só é admitida perante o JUIZ, em audiência designada especialmente para essa finalidade, antes do recebimento da denúncia e ouvido o Ministério Público.",
      "Dica de prova: segundo a Súmula 542 do STJ, a ação penal nos crimes de lesão corporal leve resultante de violência doméstica contra a mulher é PÚBLICA INCONDICIONADA — mesmo que a vítima não queira prosseguir!"
    ],
    examples: [
      { title: "Violência patrimonial", detail: "Esconder o RG da esposa, cancelar seu cartão ou quebrar o celular caracteriza violência patrimonial mesmo sem agressão física." },
      { title: "Afastamento imediato do agressor", detail: "Pode ser determinado pelo juiz ou, na ausência de município sede de comarca, pelo delegado ou até policial (Art. 12-C), comunicando o juiz em 24h." }
    ],
    summary: [
      "5 formas: Física, Psicológica, Sexual, Patrimonial e Moral.",
      "Não exige morar junto (coabitação).",
      "VEDADA cesta básica e Lei 9.099/95.",
      "Renúncia à representação só perante o JUIZ em audiência específica (Art. 16)."
    ],
    examTips: ["Na delegacia a mulher NÃO pode renunciar à representação nos crimes condicionados — somente perante o JUIZ!"],
    traps: ["Afirmar que a Lei Maria da Penha exige convivência sob o mesmo teto (falso: basta relação íntima de afeto!)."],
    exercises: [
      {
        question: "Quando o agressor retém documentos pessoais, dinheiro ou destrói bens da mulher no contexto doméstico, configura-se qual forma de violência da Lei 11.340/2006?",
        options: ["Violência moral.", "Violência física.", "Violência patrimonial.", "Violência institucional.", "Violência simbólica."],
        correctIndex: 2,
        explanation: "Conforme o Art. 7º, IV da Lei 11.340/2006, retenção, subtração ou destruição de objetos, instrumentos de trabalho e documentos caracteriza violência patrimonial."
      }
    ],
    finalReview: ["Decorei as 5 formas de violência?", "Lembro das vedações (cesta básica / 9.099)?", "Sei que renúncia é só perante o juiz?"],
    mindMap: {
      center: "Lei Maria da Penha",
      subtitle: "Lei nº 11.340/2006",
      branches: [
        { label: "5 Violências (Art. 7º)", items: ["Física", "Psicológica", "Sexual", "Patrimonial / Moral"], color: "#0B1F3A" },
        { label: "Âmbito (Art. 5º)", items: ["Doméstica / Família", "Relação íntima de afeto", "Independe de coabitação"], color: "#C99A2E" },
        { label: "Vedações", items: ["Proibida cesta básica", "Proibida Lei 9.099/95", "Renúncia só perante juiz"], color: "#8B2635" },
        { label: "Descumprimento", items: ["Crime (Art. 24-A)", "Apreensão/flagrante"], color: "#1B3D6B" }
      ],
      visualSummary: "5 formas + sem coabitação obrigatória + sem cesta básica + renúncia só no juiz."
    }
  },
  {
    id: "esp-desarmamento",
    subjectId: "especificos",
    chapter: 10,
    title: "Estatuto do Desarmamento",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Lei 10.826/2003", "Posse × Porte", "Porte para Guardas Municipais", "Crimes principais"],
    explanation: [
      "Passo 1 — Objetivo da Lei nº 10.826/2003 (Estatuto do Desarmamento): dispõe sobre registro, posse, porte e comercialização de armas de fogo e munição, integrando o Sistema Nacional de Armas (SINARM, mantido pela Polícia Federal).",
      "Passo 2 — A diferença mais cobrada: POSSE × PORTE. POSSE (Art. 12) = manter a arma de fogo de uso permitido DENTRO da sua residência (ou dependência dela) OU no local de trabalho (desde que você seja o titular ou responsável legal do estabelecimento). PORTE (Art. 14) = conduzir/carregar a arma de fogo FORA desses limites (na rua, no carro, em local público).",
      "Passo 3 — Requisitos básicos para aquisição civil de arma (Art. 4º e Art. 28): idade mínima de 25 ANOS (atenção: diferente dos 18 anos da maioridade penal!), comprovação de idoneidade (certidões), ocupação lícita, residência certa, capacidade técnica e aptidão psicológica atestadas em laudo.",
      "Passo 4 — Porte de arma para Guardas Municipais (STF ADI 5538 e 5948): a lei antiga limitava o porte apenas a cidades com mais de 50 mil habitantes (em serviço) e mais de 500 mil (fora de serviço). O STF derrubou essa trava populacional por violar a isonomia! Hoje, TODOS os integrantes das Guardas Municipais têm direito ao porte de arma de fogo, desde que cumpridos os requisitos legais de capacitação técnica, aptidão psicológica, idoneidade, formação e mecanismos de fiscalização/controle junto à Polícia Federal.",
      "Passo 5 — Principais crimes do Estatuto (Arts. 12 a 16): Art. 12 (Posse irregular de uso permitido — detenção de 1 a 3 anos e multa); Art. 13 (Omissão de cautela — deixar arma ao alcance de menor de 18 anos ou pessoa com deficiência mental; atenção: é crime CULPOSO!); Art. 14 (Porte ilegal de uso permitido — reclusão de 2 a 4 anos e multa); Art. 15 (Disparo de arma de fogo em lugar habitado ou via pública); Art. 16 (Posse ou porte ilegal de arma de uso restrito ou com numeração raspada/suprimida — pena mais severa, reclusão de 3 a 6 anos!).",
      "Dica de prova: lembre que disparar arma em via pública (Art. 15) só se configura se NÃO tiver por finalidade a prática de outro crime mais grave (ex.: homicídio ou roubo absorve o disparo)."
    ],
    examples: [
      { title: "Omissão de cautela (Art. 13)", detail: "Crime CULPOSO: ocorre quando o dono não toma os cuidados necessários e impede que menor de 18 anos ou deficiente mental pegue sua arma." }
    ],
    summary: [
      "Posse (Art. 12): dentro de casa/trabalho (titular) — uso permitido.",
      "Porte (Art. 14): fora de casa/trabalho — uso permitido.",
      "STF (ADI 5538/5948): porte válido para Guardas Municipais sem trava de nº de habitantes.",
      "Idade mínima para aquisição civil de arma: 25 anos (regra do Art. 28)."
    ],
    examTips: ["Atenção à idade mínima geral para comprar arma no Estatuto (25 anos), distinta dos 18 anos para maioridade penal!"],
    traps: ["Dizer que somente cidades com mais de 500 mil habitantes têm porte para Guarda Municipal (derrubado pelo STF!)."],
    exercises: [
      {
        question: "Manter arma de fogo de uso permitido dentro da própria residência, sem o devido registro no órgão competente, configura crime de:",
        options: ["Porte ilegal (Art. 14).", "Omissão de cautela (Art. 13).", "Posse irregular de arma de fogo de uso permitido (Art. 12).", "Tráfico internacional.", "Comércio ilegal."],
        correctIndex: 2,
        explanation: "No interior da residência ou dependência desta (ou local de trabalho se titular), trata-se de POSSE irregular (Art. 12)."
      }
    ],
    finalReview: ["Diferencio Posse (Art. 12) de Porte (Art. 14)?", "Lembro dos 25 anos (Art. 28) e da omissão de cautela?"],
    mindMap: {
      center: "Estatuto do Desarmamento",
      subtitle: "Lei nº 10.826/2003",
      branches: [
        { label: "Posse × Porte", items: ["Posse (12): em casa/trabalho", "Porte (14): na rua/fora", "Restrito (16): mais grave"], color: "#0B1F3A" },
        { label: "Guardas Municipais", items: ["STF derrubou trava pop.", "Exige aptidão téc./psicol.", "Convênio/controle PF"], color: "#C99A2E" },
        { label: "Outros artigos", items: ["Art. 13: omissão cautela", "Art. 15: disparo via pública", "Art. 28: mín. 25 anos"], color: "#1B3D6B" }
      ],
      visualSummary: "Dentro = Posse (12) | Fora = Porte (14) | Comprar = 25 anos."
    }
  },
  {
    id: "esp-eca",
    subjectId: "especificos",
    chapter: 11,
    title: "ECA",
    durationMinutes: 40,
    priority: "Alta",
    editalSubtopics: ["Lei 8.069/1990", "Criança × Adolescente", "Ato infracional", "Apreensão e direitos"],
    explanation: [
      "Passo 1 — Princípio base do ECA (Lei nº 8.069/1990): adota a doutrina da PROTEÇÃO INTEGRAL — crianças e adolescentes são sujeitos de direitos com prioridade absoluta (preferência na formulação de políticas, socorro e atendimento público).",
      "Passo 2 — Faixas etárias obrigatórias (Art. 2º — não erre!): CRIANÇA é a pessoa até 12 anos de idade INCOMPLETOS (de 0 até 11 anos, 11 meses e 29 dias). ADOLESCENTE é a pessoa entre 12 e 18 anos de idade (no dia em que completa 12 anos, já é adolescente!). Excepcionalmente, aplica-se o ECA entre 18 e 21 anos nos casos previstos em lei (como cumprimento de internação).",
      "Passo 3 — Inimputabilidade e Ato Infracional (Arts. 103–104): menores de 18 anos são penalmente inimputáveis — não cometem 'crime' nem 'contravenção penal'. A conduta descrita como crime/contravenção chama-se ATO INFRACIONAL (considera-se a idade da pessoa NA DATA DO FATO).",
      "Passo 4 — O que aplicar para Criança × Adolescente (pegadinha clássica!): se o ato infracional for praticado por CRIANÇA (<12 anos), aplicam-se EXCLUSIVAMENTE MEDIDAS DE PROTEÇÃO (ex.: encaminhamento aos pais, apoio escolar, tratamento psicológico — nunca internação!). Se for ADOLESCENTE (12 a 18), aplicam-se MEDIDAS SOCIOEDUCATIVAS: advertência, obrigação de reparar o dano, prestação de serviços à comunidade, liberdade assistida, semiliberdade e internação.",
      "Passo 5 — Regras da Internação (Art. 121): obedece aos princípios da brevidade, excepcionalidade e respeito à condição peculiar de pessoa em desenvolvimento. Prazo MÁXIMO: 3 ANOS (reavaliada a cada 6 meses). A liberação é COMPULSÓRIA aos 21 anos de idade! Atenção: só cabe internação em hipóteses graves (ato com violência/grave ameaça, reiteração de infrações graves ou descumprimento reiterado de medida anterior).",
      "Passo 6 — Apreensão e garantias na abordagem (Arts. 106–111): nenhum adolescente será privado de liberdade senão em flagrante de ato infracional ou por ordem escrita e fundamentada do juiz. A apreensão deve ser comunicada IMEDIATAMENTE ao juiz competente e à família (ou pessoa indicada). É proibido divulgar nome, foto ou dados que identifiquem o adolescente infrator, e o transporte não pode ser em compartimento fechado insalubre."
    ],
    examples: [
      { title: "Apreensão de adolescente (Art. 106)", detail: "Só em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente." },
      { title: "Identificação do responsável", detail: "Ao apreender adolescente, devem ser comunicados imediatamente o juiz competente e a família/pessoa indicada por ele." }
    ],
    summary: [
      "Criança: até 12 incompletos | Adolescente: 12 a 18 anos.",
      "Criança → medida de PROTEÇÃO (não sofre medida socioeducativa!).",
      "Adolescente → medidas socioeducativas (internação máx. 3 anos).",
      "Proibida divulgação de nome/foto que identifique infrator."
    ],
    examTips: ["A banca sempre tenta aplicar 'internação' ou 'liberdade assistida' para criança de 10 anos — ERRADO! Criança só recebe medida de proteção."],
    traps: ["Dizer que 12 anos completos ainda é criança (12 anos completos JÁ é adolescente!)."],
    exercises: [
      {
        question: "Nos termos do ECA (Lei nº 8.069/1990), qual é o prazo máximo de duração da medida socioeducativa de internação para adolescente?",
        options: ["1 ano.", "2 anos.", "3 anos.", "5 anos.", "6 meses."],
        correctIndex: 2,
        explanation: "Art. 121, § 3º do ECA: em nenhuma hipótese o período máximo de internação excederá a 3 anos, sendo a liberação compulsória aos 21 anos."
      }
    ],
    finalReview: ["Acerto faixa etária criança × adolescente?", "Lembro dos 3 anos máx. / reavaliação 6 meses / liberação 21 anos?"],
    mindMap: {
      center: "ECA (Lei 8.069/1990)",
      subtitle: "Proteção integral e ato infracional",
      branches: [
        { label: "Idades", items: ["Criança: < 12 anos", "Adolescente: 12 a 18 anos", "Liberação compulsória: 21"], color: "#0B1F3A" },
        { label: "Ato Infracional", items: ["Criança: proteção", "Adolescente: socioeducativa", "Inimputáveis (<18)"], color: "#C99A2E" },
        { label: "Internação (121)", items: ["Máximo: 3 anos", "Reavaliação: 6 em 6 meses", "Excepcional e breve"], color: "#8B2635" }
      ],
      visualSummary: "12 anos = adolescente | Internação = 3 anos máx. (reavalia a cada 6 meses)."
    }
  },
  {
    id: "esp-abuso-autoridade",
    subjectId: "especificos",
    chapter: 12,
    title: "Abuso de Autoridade",
    durationMinutes: 35,
    priority: "Essencial",
    editalSubtopics: ["Lei 13.869/2019", "Elemento subjetivo especial", "Divergência hermenêutica", "Crimes de abordagem/algemas"],
    explanation: [
      "Passo 1 — Quem responde pela Lei nº 13.869/2019: qualquer AGENTE PÚBLICO (servidor efetivo, comissionado, temporário, militar, guarda municipal, policial, promotor, juiz, parlamentar) que, no exercício de suas funções ou a pretexto de exercê-las, abuse do poder que lhe foi conferido.",
      "Passo 2 — O requisito indispensável: DOLO ESPECÍFICO (Art. 1º, § 1º). Não basta agir errado por descuido — NÃO EXISTE crime de abuso de autoridade culposo! Para haver crime, é obrigatório provar uma das 3 finalidades especiais: (1) prejudicar outrem; (2) beneficiar a si mesmo ou a terceiro; ou (3) agir por mero capricho ou satisfação pessoal.",
      "Passo 3 — Proibição do crime de hermenêutica (Art. 1º, § 2º): a divergência na interpretação de lei ou na avaliação de fatos e provas NÃO configura abuso de autoridade. O legislador protegeu a independência técnica de quem decide de boa-fé.",
      "Passo 4 — Natureza da ação penal (Art. 3º): todos os crimes da Lei de Abuso de Autoridade são de ação penal PÚBLICA INCONDICIONADA. Se o Ministério Público não oferecer denúncia no prazo legal, admite-se ação penal privada subsidiária da pública pela vítima (no prazo de 6 meses).",
      "Passo 5 — Efeitos da condenação e perda do cargo (Art. 4º): tornar certa a obrigação de indenizar é efeito automático. JÁ a inabilitação para cargo/função (1 a 5 anos) e a PERDA DO CARGO, mandato ou função pública NÃO são automáticas: exigem que o réu seja REINCIDENTE em crime de abuso de autoridade E que o juiz declare motivadamente na sentença!",
      "Passo 6 — Crimes práticos mais cobrados em abordagem (atenção total para GCM!): decretar prisão ilegal; deixar de identificar-se ou identificar-se falsamente ao preso; submeter preso a constrangimento vexatório ou exibição do corpo (ex.: forçar pose para foto/rede social); manter presos de sexos diferentes na mesma cela; impedir entrevista reservada do preso com o advogado; prosseguir no interrogatório de quem optou pelo silêncio; invadir domicílio fora das hipóteses legais; exigir informação/cumprimento de obrigação sem amparo legal."
    ],
    examples: [
      { title: "Ação penal (Art. 3º)", detail: "Todos os crimes de abuso de autoridade são de ação penal PÚBLICA INCONDICIONADA. Admite-se ação privada subsidiária da pública se o MP não agir no prazo." },
      { title: "Perda do cargo (Art. 4º)", detail: "Efeito NÃO automático — exige reincidência em crime de abuso de autoridade e declaração motivada na sentença." }
    ],
    summary: [
      "Exige finalidade especial (prejudicar / beneficiar / capricho ou satisfação pessoal).",
      "Divergência interpretativa NÃO é crime.",
      "Ação penal pública incondicionada.",
      "Perda do cargo: não automática, depende de reincidência + motivação."
    ],
    examTips: ["Não existe crime de abuso de autoridade na modalidade CULPOSA!"],
    traps: ["Afirmar que erro de interpretação da lei gera automaticamente crime de abuso de autoridade."],
    exercises: [
      {
        question: "De acordo com a Lei nº 13.869/2019, os crimes de abuso de autoridade admitem punição:",
        options: [
          "Apenas na forma culposa.",
          "Tanto na forma dolosa simples quanto culposa.",
          "Somente quando praticados com dolo específico (finalidade de prejudicar, beneficiar ou por capricho/satisfação pessoal).",
          "Sempre que houver divergência na interpretação da lei.",
          "Apenas contra autoridades do Poder Judiciário."
        ],
        correctIndex: 2,
        explanation: "O Art. 1º, § 1º exige finalidade específica (dolo especial), inexistindo forma culposa ou crime de mera divergência interpretativa."
      }
    ],
    finalReview: ["Memorizei o dolo específico do Art. 1º?", "Sei que perda do cargo exige reincidência?"],
    mindMap: {
      center: "Abuso de Autoridade",
      subtitle: "Lei nº 13.869/2019",
      branches: [
        { label: "Dolo Especial (1º)", items: ["Prejudicar outrem", "Beneficiar a si/terceiro", "Capricho/satisfação pessoal"], color: "#0B1F3A" },
        { label: "Não é crime", items: ["Culpa (não existe!)", "Divergência de interpretação"], color: "#8B2635" },
        { label: "Ação e efeitos", items: ["Pública incondicionada", "Perda cargo = reincidência"], color: "#C99A2E" }
      ],
      visualSummary: "Exige dolo específico + sem modalidade culposa + ação pública incondicionada."
    }
  },
  {
    id: "esp-crimes-transito",
    subjectId: "especificos",
    chapter: 13,
    title: "Crimes de trânsito",
    durationMinutes: 35,
    priority: "Alta",
    editalSubtopics: ["CTB (Arts. 291–312)", "Embriaguez ao volante (306)", "Omissão de socorro (304)", "Homicídio culposo (302)"],
    explanation: [
      "Passo 1 — Onde estão os crimes de trânsito: no Código de Trânsito Brasileiro (CTB — Lei nº 9.503/1997), entre os artigos 302 e 312 (com regras gerais nos Arts. 291–301). Aplicam-se de forma subsidiária o Código Penal, o CPP e a Lei 9.099/95 quando cabível. Atenção: não confunda INFRAÇÃO administrativa (multa/pontos) com CRIME de trânsito (processo criminal/pena de prisão)!",
      "Passo 2 — Embriaguez ao volante (Art. 306 — campeão de prova!): crime de conduzir veículo automotor com capacidade psicomotora alterada em razão da influência de álcool ou outra substância psicoativa. Como provar? (a) ≥ 6 decigramas de álcool por litro de sangue (6 dg/L); OU (b) ≥ 0,30 miligrama de álcool por litro de ar alveolar no bafômetro (0,30 mg/L — após desconto de erro máximo); OU (c) sinais notórios de alteração (hálito etílico, fala arrastada, vídeos, testemunhas!). Pena: detenção de 6 meses a 3 anos, multa e suspensão/proibição de obter CNH.",
      "Passo 3 — Diferença entre Art. 165 (infração) e Art. 306 (crime): no Art. 165 (infração gravíssima administrativa), QUALQUER concentração de álcool acima da tolerância do equipamento (a partir de 0,05 mg/L no visor) já gera multa e suspensão por 12 meses. No Art. 306 (CRIME), exige-se ≥ 0,30 mg/L no ar alveolar ou sinais claros de alteração psicomotora!",
      "Passo 4 — Homicídio culposo (Art. 302) e Lesão corporal culposa (Art. 303): no homicídio culposo comum a pena é detenção de 2 a 4 anos. Aumenta de 1/3 à metade se praticado sem CNH, na faixa de pedestres/calçada, deixando de prestar socorro (quando possível sem risco) ou conduzindo transporte de passageiros. Se sob influência de álcool ou outra substância psicoativa, vira QUALIFICADORA com RECLUSÃO de 5 a 8 anos (impossibilita substituição por pena restritiva de direitos segundo o STF/lei!).",
      "Passo 5 — Omissão de socorro (Art. 304) e Fuga do local (Art. 305): deixar de prestar socorro à vítima do sinistro (quando possível sem risco pessoal) ou não pedir auxílio público é crime — mesmo que a morte seja instantânea! Já afastar-se do local do sinistro para fugir à responsabilidade penal ou civil (Art. 305) também é crime autônomo (constitucionalidade confirmada pelo STF!).",
      "Passo 6 — Outros crimes frequentes: Art. 307 (dirigir com CNH suspensa ou cassada); Art. 308 (participar de 'racha' ou exibição perigosa gerando risco); Art. 309 (dirigir SEM habilitação gerando perigo concreto de dano); Art. 311 (trafegar em velocidade incompatível com a segurança próximo a escolas, hospitais ou grande concentração de pessoas gerando perigo de dano)."
    ],
    examples: [
      { title: "Fuga do local (Art. 305)", detail: "Afastar-se do local do sinistro para fugir à responsabilidade penal ou civil é crime (constitucionalidade confirmada pelo STF!)." }
    ],
    summary: [
      "Art. 306 (Embriaguez): ≥ 0,30 mg/L ar alveolar OU ≥ 6 dg/L sangue OU sinais.",
      "Art. 302: Homicídio culposo (com álcool = reclusão 5–8 anos).",
      "Art. 303: Lesão corporal culposa.",
      "Art. 307: Dirigir com habilitação suspensa/cassada."
    ],
    examTips: ["Não confunda infração administrativa do Art. 165 (qualquer concentração > 0) com o crime do Art. 306 (≥ 0,30 mg/L ou sinais!)."],
    traps: ["Afirmar que só o teste do bafômetro prova o crime do Art. 306 (sinais clínicos/testemunhas/vídeos também provam!)."],
    exercises: [
      {
        question: "Qual o índice mínimo no teste do etilômetro (bafômetro), segundo o Art. 306 do CTB, para configurar objetivamente o crime de embriaguez ao volante?",
        options: ["0,05 mg/L de ar alveolar.", "0,10 mg/L de ar alveolar.", "0,30 mg/L de ar alveolar.", "0,60 mg/L de ar alveolar.", "1,00 mg/L de ar alveolar."],
        correctIndex: 2,
        explanation: "Art. 306, § 1º, I: 6 decigramas de álcool por litro de sangue OU 0,3 miligrama de álcool por litro de ar alveolar."
      }
    ],
    finalReview: ["Sei a diferença entre 0,05 (adm.) e 0,30 mg/L (crime)?", "Memorizei Arts. 302, 304, 305 e 306?"],
    mindMap: {
      center: "Crimes de Trânsito (CTB)",
      subtitle: "Lei nº 9.503/1997 (Arts. 302–312)",
      branches: [
        { label: "Embriaguez (306)", items: ["≥ 0,30 mg/L ar alveolar", "≥ 6 dg/L sangue", "OU sinais de alteração"], color: "#8B2635" },
        { label: "Principais crimes", items: ["302: homicídio culposo", "303: lesão culposa", "304: omissão de socorro", "305: fuga do local"], color: "#0B1F3A" },
        { label: "Direção perigosa", items: ["308: racha", "309: s/ CNH com perigo", "311: velocidade excessiva"], color: "#C99A2E" }
      ],
      visualSummary: "Infração adm. = qualquer valor | Crime 306 = ≥0,30 mg/L ar ou sinais."
    }
  },
  {
    id: "esp-lei-organica",
    subjectId: "especificos",
    chapter: 14,
    title: "Lei Orgânica de Imperatriz",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Competências do Município", "Poder Executivo e Legislativo", "Servidores Públicos Municipais", "Ordem pública e patrimônio"],
    explanation: [
      "Passo 1 — O que é a Lei Orgânica Municipal (LOM): imagine uma Constituição feita sob medida para Imperatriz. A LOM é a norma máxima dentro do município, aprovada pela Câmara Municipal (votada em dois turnos, interstício mínimo de 10 dias e quórum de 2/3 — regra geral da CF/88). Ela deve respeitar tanto a Constituição Federal quanto a Constituição do Estado do Maranhão.",
      "Passo 2 — Competências do Município (Art. 30 CF refletido na LOM): compete a Imperatriz legislar sobre assuntos de INTERESSE LOCAL; suplementar a legislação federal e estadual no que couber; instituir e arrecadar tributos municipais (IPTU, ISS, ITBI); organizar transporte coletivo, trânsito urbano e sinalização; fiscalizar posturas municipais e licenciar estabelecimentos; proteger o patrimônio histórico, cultural e ambiental local.",
      "Passo 3 — Organização dos Poderes locais: o Poder Executivo é chefiado pelo Prefeito (auxiliado pelo Vice-Prefeito e Secretários), responsável pela administração direta e indireta. O Poder Legislativo é exercido pela Câmara Municipal (Vereadores), que cria leis municipais e fiscaliza os atos e contas do Executivo (com auxílio técnico do Tribunal de Contas). Lembre: não existe Poder Judiciário municipal!",
      "Passo 4 — Classificação dos bens públicos municipais (cai muito!): (1) USO COMUM DO POVO: ruas, avenidas, praças, parques e praias fluviais de livre circulação; (2) USO ESPECIAL: edifícios ou terrenos afetados a um serviço público (escolas, hospitais/UBSs, Prefeitura, sede da Guarda Municipal); (3) DOMINICAIS: bens sem destinação pública específica (patrimônio disponível do Município). Todos são impenhoráveis!",
      "Passo 5 — Regras dos servidores públicos municipais: seguem os princípios do LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência). Ingresso em cargo efetivo por concurso público de provas ou provas e títulos; estabilidade constitucional após 3 anos de efetivo exercício e avaliação especial de desempenho; vedação geral de acumulação remunerada de cargos (salvo exceções da CF/88).",
      "Dica de prova: sempre que uma alternativa atribuir à Câmara Municipal funções típicas de gestão (como nomear guardas ou celebrar contratos administrativos executivos) ou ao Município legislar sobre Direito Penal/Trabalhista (privativos da União), elimine imediatamente!"
    ],
    examples: [
      { title: "Proteção patrimonial", detail: "A proteção dos bens de uso comum (praças, parques) e de uso especial (prédios públicos) dialoga diretamente com a missão da Guarda Municipal." }
    ],
    summary: [
      "LOM é a norma máxima municipal (respeitando CF/88 e Constituição Estadual).",
      "Bens: uso comum, uso especial e dominicais.",
      "Regime jurídico único e estabilidade após 3 anos de efetivo exercício (regra constitucional).",
      "Câmara legisla e fiscaliza o Executivo (inclusive com auxílio do TCE)."
    ],
    examTips: ["Confira sempre na versão oficial atualizada da Lei Orgânica de Imperatriz prazos específicos de mandato de mesa diretora e quórum de emenda."],
    traps: ["Afirmar que a Lei Orgânica pode contrariar a Constituição Federal ou Estadual."],
    exercises: [
      {
        question: "Em relação aos bens públicos municipais previstos no ordenamento e refletidos na Lei Orgânica de Imperatriz, praças, ruas e avenidas classificam-se como bens de:",
        options: ["Uso especial.", "Uso comum do povo.", "Natureza dominical.", "Uso privativo da Câmara.", "Propriedade federal exclusiva."],
        correctIndex: 1,
        explanation: "Praças, vias públicas e praias fluviais de livre circulação são bens públicos de uso comum do povo."
      }
    ],
    finalReview: ["Sei as 3 categorias de bens públicos?", "Revisei competências municipais de interesse local?"],
    mindMap: {
      center: "Lei Orgânica de Imperatriz",
      subtitle: "Norma superior do município",
      branches: [
        { label: "Competências", items: ["Interesse local", "Suplementar leis fed./est.", "Trânsito e posturas"], color: "#0B1F3A" },
        { label: "Bens públicos", items: ["Uso comum (ruas/praças)", "Uso especial (escolas/sedes)", "Dominicais (disponíveis)"], color: "#C99A2E" },
        { label: "Poderes", items: ["Executivo (Prefeito)", "Legislativo (Câmara)"], color: "#1B3D6B" }
      ],
      visualSummary: "LOM = 'Constituição Municipal' subordinada à CF/88 e CE/MA."
    }
  },
  {
    id: "esp-lei-1694",
    subjectId: "especificos",
    chapter: 15,
    title: "Lei Municipal 1.694/2017",
    durationMinutes: 50,
    priority: "Essencial",
    editalSubtopics: ["Criação e natureza (Arts. 1º–2º)", "Competências e princípios", "Quadro de pessoal", "Estrutura e carreira"],
    explanation: [
      "Passo 1 — O papel da Lei Municipal nº 1.694/2017: esta é a lei específica de criação, organização e funcionamento da Guarda Municipal de Imperatriz (GMI). Ela nasce apoiada em dois pilares maiores: o Art. 144, § 8º da Constituição Federal e o Estatuto Geral das Guardas Municipais (Lei Federal nº 13.022/2014). Para questões sobre o regime geral dos servidores municipais, soma-se o Estatuto dos Servidores (Lei Municipal nº 1.593/2015).",
      "Passo 2 — Natureza jurídica e vínculo institucional (Art. 2º — decore!): a Guarda Municipal de Imperatriz é um órgão de NATUREZA PERMANENTE, de caráter CIVIL, uniformizado e armado conforme a legislação federal, vinculado diretamente ao GABINETE DO PREFEITO MUNICIPAL (ou órgão municipal de segurança previsto em atualização legal — confira sempre o edital oficial!).",
      "Passo 3 — Missão e princípios de atuação: tem como missão promover a segurança urbana preventiva, proteger os bens, serviços, logradouros e instalações públicas municipais, prevenir a violência e fomentar a cidadania. Seus princípios refletem fielmente a Lei 13.022/2014: proteção dos direitos humanos, preservação da vida, patrulhamento preventivo, compromisso social e uso progressivo da força.",
      "Passo 4 — Atribuições práticas no dia a dia de Imperatriz: proteger escolas, praças, prédios públicos, patrimônio histórico e ambiental; apoiar fiscalização de trânsito e posturas municipais; atuar de modo integrado com Defesa Civil, Conselho Tutelar, PM, PC e demais órgãos do SUSP; colaborar na pacificação de conflitos; atender ocorrências de flagrante delito encaminhando à autoridade policial.",
      "Passo 5 — Estrutura de direção, carreira e controle: prevê órgãos de direção e comando (Comando Geral e divisões/superintendências), quadro efetivo organizado em carreira, além de mecanismos de controle interno (Corregedoria) e controle externo (Ouvidoria), em obediência à Lei Federal nº 13.022/2014.",
      "Passo 6 — Remuneração e adicional da categoria: o edital destaca o vencimento-base da carreira somado às vantagens legais previstas para o cargo, com destaque para o adicional por risco de morte (100% sobre o vencimento-base conforme previsão municipal correlata). Dica: confira sempre a redação vigente da Lei 1.694/2017 no portal oficial da Câmara/Prefeitura de Imperatriz antes da prova para checar eventuais alterações recentes de numeração!"
    ],
    examples: [
      { title: "Pegadinha clássica de vínculo", detail: "Pela Lei 1.694/2017 (texto base), a GMI vincula-se ao Gabinete do Prefeito Municipal — confira no edital/diário oficial eventuais alterações posteriores." },
      { title: "Base legal dupla", detail: "Lei 1.694/2017 = estrutura municipal; Lei 13.022/2014 = estatuto nacional; Lei 1.593/2015 = Estatuto dos Servidores de Imperatriz." }
    ],
    summary: [
      "Lei Municipal nº 1.694/2017 cria e organiza a Guarda Municipal de Imperatriz.",
      "Órgão de natureza PERMANENTE, caráter civil, vinculado ao Gabinete do Prefeito.",
      "Atuação baseada em prevenção, proteção municipal (BIS) e direitos humanos.",
      "Previsão de adicional por risco de morte (100% sobre o vencimento-base no edital atual)."
    ],
    examTips: ["Leia o texto integral atualizado da Lei nº 1.694/2017 no portal da Prefeitura/Câmara de Imperatriz para fixar números exatos de artigos e eventuais emendas."],
    traps: ["Dizer que a Guarda Municipal de Imperatriz é subordinada à Polícia Militar do Maranhão (ERRADO — é subordinada ao Executivo Municipal!)."],
    exercises: [
      {
        question: "De acordo com a Lei Ordinária Municipal nº 1.694/2017, a Guarda Municipal de Imperatriz constitui um órgão de natureza:",
        options: [
          "Provisória, vinculada à Secretaria Estadual de Segurança.",
          "Permanente, vinculada ao Gabinete do Prefeito Municipal.",
          "Militar, integrada ao comando da Polícia Militar do MA.",
          "Privada contratada por licitação anual.",
          "Autônoma ligada ao Poder Judiciário."
        ],
        correctIndex: 1,
        explanation: "A Lei nº 1.694/2017 (Art. 2º) define a GMI como órgão de natureza permanente vinculado ao Gabinete do Prefeito Municipal, com caráter civil e atuação preventiva."
      }
    ],
    finalReview: ["Sei a diferença entre Lei 1.694/2017 e Lei 13.022/2014?", "Memorizei natureza permanente e vínculo ao Gabinete do Prefeito?"],
    mindMap: {
      center: "Lei Municipal 1.694/2017",
      subtitle: "Criação e organização da GMI",
      branches: [
        { label: "Fundamento", items: ["CF Art. 144, § 8º", "Lei Fed. 13.022/2014"], color: "#0B1F3A" },
        { label: "Natureza (Art. 2º)", items: ["Natureza permanente", "Caráter civil", "Vinculada ao Gabinete do Prefeito"], color: "#C99A2E" },
        { label: "Missão", items: ["Segurança urbana", "Prevenção da violência", "Proteção bens/serviços/instalações"], color: "#1B3D6B" },
        { label: "Carreira", items: ["Comando Geral", "Risco de morte (100% no edital)", "Estatuto Geral (Lei 1.593/15)"], color: "#295287" }
      ],
      visualSummary: "GMI = órgão permanente, civil, preventivo, subordinado ao Executivo Municipal."
    }
  },
  {
    id: "esp-codigo-conduta",
    subjectId: "especificos",
    chapter: 16,
    title: "Código de Conduta da Guarda Municipal",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Ética e decoro", "Deveres e proibições", "Uso progressivo da força", "Sanções disciplinares"],
    explanation: [
      "Passo 1 — Para que serve o Código de Conduta: estabelece as regras éticas, deveres, proibições e responsabilidades disciplinares dos integrantes da Guarda Municipal — orientando tanto o comportamento durante o serviço quanto a preservação da honra e imagem institucional da corporação fora do expediente.",
      "Passo 2 — Valores e deveres éticos fundamentais: agir sempre com legalidade, impessoalidade, imparcialidade, urbanidade e cortesia no atendimento ao cidadão; proteger os direitos humanos e grupos vulneráveis sem qualquer discriminação; manter sigilo sobre informações e operações sensíveis; zelar pelo uniforme, viaturas e equipamentos públicos; obedecer às ordens superiores legais (hierarquia e disciplina de caráter CIVIL, nunca militar!).",
      "Passo 3 — Proibições clássicas de serviço: usar o cargo, uniforme ou viatura para proveito próprio ou de terceiros; praticar ou tolerar abuso de autoridade, violência arbitrária ou tratamento humilhante; comparecer ao serviço sob efeito de álcool ou substâncias ilícitas; faltar ao posto ou abandonar o serviço sem autorização; divulgar indevidamente imagens de ocorrências ou vítimas.",
      "Passo 4 — A escala do Uso Progressivo / Diferenciado da Força (essencial!): o guarda deve responder apenas com o nível de força NECESSÁRIO e PROPORCIONAL ao grau de resistência encontrado. Ordem clássica dos 6 níveis: (1) Presença física legal; (2) Verbalização clara e firme; (3) Controle de contato (mãos livres/condução suave); (4) Técnicas de submissão/controle físico; (5) Técnicas defensivas não letais (espargidor, bastão, Taser); (6) Força letal — SOMENTE como último recurso para defender a própria vida ou a de terceiros contra agressão letal atual ou iminente!",
      "Passo 5 — Garantias no Processo Disciplinar: nenhuma penalidade administrativa (advertência, suspensão ou demissão) pode ser aplicada de forma arbitrária ou secreta! A Constituição garante SEMPRE o devido processo legal, a ampla defesa e o contraditório por meio de sindicância ou Processo Administrativo Disciplinar (PAD), sob fiscalização da Corregedoria e acompanhamento externo da Ouvidoria.",
      "Dica de prova: lembre que 'obediência hierárquica' NÃO obriga o guarda a cumprir ordem MANIFESTAMENTE ILEGAL — diante de ordem ilegal, o dever é recusar e comunicar formalmente à autoridade competente!"
    ],
    examples: [
      { title: "Uso diferenciado da força", detail: "Presença → Verbalização → Controle de contato → Técnicas defensivas não letais → Força letal (somente em último recurso para proteger vida contra agressão iminente)." }
    ],
    summary: [
      "Ética, imparcialidade, urbanidade e sigilo.",
      "Uso progressivo e proporcional da força.",
      "Garantia de ampla defesa e contraditório em toda sindicância/PAD.",
      "Vedado abuso, preconceito ou uso do cargo em proveito próprio."
    ],
    examTips: ["Na escala do uso da força, a arma letal é sempre a ÚLTIMA alternativa, proporcional à injusta agressão letal."],
    traps: ["Afirmar que sanção disciplinar de suspensão pode ser aplicada sem contraditório e ampla defesa."],
    exercises: [
      {
        question: "Durante uma ocorrência com cidadão exaltado mas desarmado, o princípio do uso progressivo da força orienta o guarda municipal a priorizar inicialmente:",
        options: [
          "Uso imediato de arma de fogo.",
          "Presença física ostensiva e verbalização calma e firme.",
          "Algemamento imediato mesmo sem resistência.",
          "Afastamento e omissão do atendimento.",
          "Uso de força letal preventiva."
        ],
        correctIndex: 1,
        explanation: "A escala do uso diferenciado da força inicia com presença legal e verbalização, evoluindo apenas conforme o nível de resistência."
      }
    ],
    finalReview: ["Conheço a escala do uso progressivo da força?", "Lembro de ampla defesa/contraditório?"],
    mindMap: {
      center: "Código de Conduta GMI",
      subtitle: "Ética, deveres e uso da força",
      branches: [
        { label: "Deveres", items: ["Respeito aos DH", "Urbanidade e imparcialidade", "Sigilo operacional"], color: "#0B1F3A" },
        { label: "Uso da Força", items: ["1. Presença / Verbalização", "2. Controle / Não letal", "3. Letal (último recurso)"], color: "#C99A2E" },
        { label: "Disciplina", items: ["PAD com ampla defesa", "Contraditório obrigatório", "Proibido abuso"], color: "#1B3D6B" }
      ],
      visualSummary: "Ética + proporcionalidade + ampla defesa em qualquer processo disciplinar."
    }
  },
  {
    id: "esp-primeiros-socorros",
    subjectId: "especificos",
    chapter: 17,
    title: "Primeiros socorros",
    durationMinutes: 40,
    priority: "Alta",
    editalSubtopics: ["Protocolo XABCDE", "PCR e RCP", "Manobra de Heimlich (OVACE)", "Hemorragias, queimaduras e fraturas"],
    explanation: [
      "Passo 1 — Regra número 1: SEGURANÇA DA CENA e acionamento. Antes de tocar na vítima, olhe ao redor (trânsito, fio elétrico, vazamento de gás, agressão ativa) e use EPIs (luvas). Nunca vire a segunda vítima! Em seguida, sinalize o local e acione rapidamente o socorro especializado: SAMU (192) para emergências médicas e Corpo de Bombeiros (193) para incêndio, afogamento, resgate ou ferragens.",
      "Passo 2 — Protocolo atualizado do trauma: XABCDE (decore cada letra!). X = Controle imediato de hemorragias externas graves/exsanguinantes (compressão direta firme com pano limpo ou torniquete em membro se indicado); A = Vias aéreas e estabilização manual da coluna cervical (NUNCA retire capacete de motociclista sem equipe treinada!); B = Boa respiração/ventilação; C = Circulação (pulso, perfusão, choque); D = Déficit neurológico (nível de consciência e pupilas); E = Exposição controlada da vítima e prevenção de hipotermia.",
      "Passo 3 — Parada Cardiorrespiratória (PCR) e RCP no adulto: cheque segurança da cena → chame a vítima pelos ombros → verifique se responde e se respira normalmente (em até 10 segundos). Se NÃO responde e NÃO respira (ou apenas gasping): acione 192 e peça um DEA! Inicie compressões torácicas no centro do peito: fortes (5 a 6 cm de profundidade), rápidas (100 a 120 compressões por minuto) e permitindo o retorno total do tórax. Socorrista leigo faz apenas compressões contínuas; profissional treinado com máscara faz ciclo de 30 compressões para 2 ventilações.",
      "Passo 4 — Engasgo / Obstrução de Vias Aéreas (OVACE): se a vítima tosse com força, incentive a tossir (obstrução parcial). Se NÃO consegue falar, respirar nem tossir (obstrução total) e está consciente: em adulto e criança maior de 1 ano, aplique compressões abdominais para dentro e para cima — Manobra de Heimlich! Em lactente (<1 ano), alterne 5 tapas firmes entre as escápulas e 5 compressões torácicas com 2 dedos.",
      "Passo 5 — Queimaduras (o que fazer e o que é PROIBIDO): afaste a fonte de calor e resfrie o local com água corrente limpa em temperatura ambiente (nunca gelo!). Cubra suavemente com pano limpo/gaze úmida. É PROIBIDO furar bolhas, arrancar roupas grudadas na pele ou passar manteiga, pasta de dente, pó de café ou pomadas caseiras!",
      "Passo 6 — Fraturas, desmaios e convulsões: em suspeita de fratura ou luxação, IMOBILIZE o membro na posição encontrada sem tentar 'colocar o osso no lugar'! Em crise convulsiva: proteja a cabeça, afaste objetos, coloque de lado após cessar a crise e NUNCA coloque dedos ou pano na boca da pessoa nem tente segurar seus braços. Nunca dê líquidos para vítima inconsciente ou sonolenta!"
    ],
    examples: [
      { title: "Queimaduras (O QUE NÃO FAZER)", detail: "NUNCA fure bolhas, não passe pasta de dente, manteiga, café ou gelo direto. Resfrie apenas com água corrente limpa em temperatura ambiente e cubra com pano/gaze estéril." },
      { title: "Fraturas", detail: "Imobilize na posição encontrada (sem tentar colocar o osso no lugar!)." }
    ],
    summary: [
      "1º passo sempre: avaliar segurança da cena e acionar 192/193.",
      "RCP adulto: 100–120 compressões/min, 5–6 cm profundidade.",
      "X do XABCDE = hemorragia grave externa.",
      "Heimlich = engasgo (OVACE) em adulto/criança >1 ano consciente."
    ],
    examTips: ["Na prova, 'retirar capacete de motociclista', 'furar bolha de queimadura' e 'dar água para vítima inconsciente' são SEMPRE alternativas ERRADAS!"],
    traps: ["Colocar a avaliação das vias aéreas (A) na frente de hemorragia grave (X) no protocolo XABCDE."],
    exercises: [
      {
        question: "No protocolo atualizado de atendimento inicial ao trauma (XABCDE), a letra 'X' refere-se prioritariamente a:",
        options: [
          "Exame de raio-X no local.",
          "Controle de hemorragias externas graves (exsanguinantes).",
          "Abertura das vias aéreas.",
          "Verificação de pupilas.",
          "Exposição total da vítima ao frio."
        ],
        correctIndex: 1,
        explanation: "A letra 'X' foi inserida antes do 'A' exatamente para priorizar o estancamento de grandes hemorragias externas com risco imediato de morte."
      }
    ],
    finalReview: ["Memorizei 100–120/min e 5–6 cm na RCP?", "Sei o XABCDE e a Manobra de Heimlich?", "Sei o que NUNCA fazer em queimadura e fratura?"],
    mindMap: {
      center: "Primeiros Socorros",
      subtitle: "XABCDE, RCP e emergências",
      branches: [
        { label: "Segurança + Acionamento", items: ["1º Cena segura", "SAMU: 192", "Bombeiros: 193"], color: "#8B2635" },
        { label: "Protocolo XABCDE", items: ["X: hemorragia grave", "A: vias aéreas + cervical", "B: respiração / C: circulação", "D: neurológico / E: exposição"], color: "#0B1F3A" },
        { label: "RCP Adulto", items: ["100 a 120 comp./min", "5 a 6 cm profundidade", "30:2 (se treinado)"], color: "#C99A2E" },
        { label: "Regras de ouro", items: ["Heimlich p/ engasgo", "Não furar bolhas", "Não recolocar fratura"], color: "#1B3D6B" }
      ],
      visualSummary: "Cena segura → 192/193 → X (hemorragia) → RCP 100–120/min."
    }
  }
];
