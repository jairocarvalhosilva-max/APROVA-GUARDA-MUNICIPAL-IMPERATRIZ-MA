import type { Topic } from "../../types";

export const PORTUGUES_TOPICS: Topic[] = [
  {
    id: "pt-interpretacao",
    subjectId: "portugues",
    chapter: 1,
    title: "Interpretação de textos",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Inferência e pressupostos", "Tese e argumentos", "Gêneros textuais", "Coesão e coerência"],
    explanation: [
      "Passo 1 — Entenda o que é interpretar: interpretar um texto não é adivinhar o que o autor quis dizer, nem usar apenas a sua opinião pessoal. É ler com atenção para descobrir a ideia central, a intenção do autor, os argumentos usados para defender uma tese e as conclusões que podem ser provadas com base no que está escrito.",
      "Passo 2 — A técnica das duas leituras (ideal para quem começa do zero): na primeira leitura, leia sem parar apenas para descobrir o assunto geral ('sobre o quê este texto fala?'). Na segunda leitura, pegue a caneta e grife: (a) palavras de ligação (mas, porém, embora, portanto, porque), (b) adjetivos que mostram a opinião do autor e (c) a frase principal de cada parágrafo.",
      "Passo 3 — Diferencie tema, tese e argumento: o TEMA é o assunto amplo (ex.: 'segurança pública municipal'). A TESE é a opinião ou ponto de vista do autor sobre o tema (ex.: 'a guarda preventiva reduz delitos'). Os ARGUMENTOS são as provas, dados, exemplos e raciocínios usados para convencer o leitor de que a tese está certa.",
      "Passo 4 — Domine os implícitos (pressuposto × subentendido): pressuposto é uma ideia implícita que deixa pista clara na própria língua (ex.: 'O candidato ainda revisa crase' → pressupõe que ele já revisava antes). Subentendido é uma sugestão que depende da situação e pode ser negada (ex.: 'Está abafado aqui' pode sugerir ligar o ventilador, mas não prova isso matematicamente).",
      "Passo 5 — Reconheça coesão e coerência: coesão é a costura do texto (pronomes como 'ele', 'isso', 'esse', 'tal medida' retomando algo já dito; e conectivos que dão sentido de soma, oposição, causa ou conclusão). Coerência é o sentido lógico geral — um texto coerente não se contradiz no meio do caminho.",
      "Passo 6 — Os gêneros textuais mais cobrados: notícia e reportagem (informam fatos, linguagem objetiva), artigo de opinião e editorial (defendem uma tese com argumentos), crônica (cotidiano com tom reflexivo ou leve) e charge/tirinha (juntam imagem e texto para fazer crítica ou humor).",
      "Na prova da FSADU: quase toda alternativa errada comete um dos três desvios clássicos — extrapolação (inventa algo que o texto não disse), redução (pega apenas um detalhe secundário e transforma na ideia principal) ou contradição (diz o oposto do que o autor defendeu). Se uma frase parecer bonita ou verdadeira na vida real, mas não tiver apoio no texto, elimine!"
    ],
    examples: [
      { title: "Inferência válida", detail: "Texto: 'Mesmo com chuvas intensas, o efetivo patrulhou as praças centrais.' Infere-se que a chuva era um obstáculo esperado, mas não impediu o patrulhamento." },
      { title: "Extrapolação (ERRO)", detail: "Afirmar que 'o efetivo sempre trabalha melhor na chuva' extrapola — o texto não compara desempenho." }
    ],
    summary: [
      "Ideia central responde: 'qual a mensagem principal do texto inteiro?'",
      "Inferência é conclusão lógica apoiada em pistas textuais.",
      "Pressuposto fica marcado por palavras (ainda, já, deixou de, voltou a).",
      "Subentendido depende do contexto e pode ser negado pelo autor."
    ],
    examTips: [
      "Leia o enunciado antes do texto para direcionar sua atenção.",
      "Desconfie de alternativas com palavras absolutas: sempre, nunca, exclusivamente, todos, nenhum.",
      "Substitua pronomes (ele, isso, onde, cujo) pelo termo anterior para checar coesão referencial."
    ],
    traps: [
      "Confundir 'o texto afirma' (explícito) com 'infere-se do texto' (implícito válido).",
      "Marcar alternativa verdadeira na vida real, mas que não tem base no texto apresentado."
    ],
    exercises: [
      {
        question: "Em um texto que afirma 'A Guarda Municipal deixou de atuar apenas nos prédios públicos', qual pressuposto é logicamente verdadeiro?",
        options: [
          "A corporação não atua mais em prédios públicos.",
          "Anteriormente, a atuação era restrita aos prédios públicos.",
          "A segurança pública estadual foi extinta no município.",
          "Apenas praças esportivas passaram a ser vigiadas.",
          "O efetivo municipal diminuiu após a mudança."
        ],
        correctIndex: 1,
        explanation: "A expressão verbal 'deixou de' traz o pressuposto de que a situação anterior existia (atuação apenas em prédios públicos) e deixou de ser restrita a isso."
      }
    ],
    finalReview: [
      "Identifiquei a tese e o gênero textual?",
      "Eliminei extrapolações e contradições?",
      "Chequei conectivos de oposição, causa e conclusão?"
    ],
    mindMap: {
      center: "Interpretação de Textos",
      subtitle: "Ler além das linhas com rigor lógico",
      branches: [
        { label: "Níveis de leitura", items: ["Ideia central", "Argumentos", "Intenção do autor", "Público-alvo"], color: "#0B1F3A" },
        { label: "Implícitos", items: ["Pressuposto (pista linguística)", "Subentendido (contexto)", "Inferência válida"], color: "#C99A2E" },
        { label: "3 Erros clássicos", items: ["Extrapolação", "Redução", "Contradição"], color: "#8B2635" },
        { label: "Coesão", items: ["Anáfora (retoma)", "Catáfora (antecipa)", "Conectivos lógicos"], color: "#1B3D6B" }
      ],
      formulaOrArticle: "Regra de ouro: se a ideia não pode ser provada pelo texto, é extrapolação.",
      comparison: {
        leftTitle: "Pressuposto",
        leftItems: ["Marcado no texto", "Ex.: 'ainda estuda' → já estudava", "Não pode ser negado sem contradição"],
        rightTitle: "Subentendido",
        rightItems: ["Sugerido pelo contexto", "Ex.: 'está frio aqui' → feche a janela", "Pode ser negado pelo falante"]
      },
      visualSummary: "Leia o comando → ache o tema → marque conectivos → corte absolutos → prove a resposta no texto."
    }
  },
  {
    id: "pt-compreensao",
    subjectId: "portugues",
    chapter: 2,
    title: "Compreensão textual",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Informações explícitas", "Paráfrase", "Significação contextual", "Denotação e conotação"],
    explanation: [
      "Passo 1 — Compreensão não é interpretação: enquanto a interpretação busca conclusões implícitas (o que está 'nas entrelinhas'), a compreensão textual exige fidelidade literal ao que está escrito na superfície do texto. A resposta está lá, muitas vezes copiada com outras palavras.",
      "Passo 2 — Identifique o comando da questão: quando o enunciado começa com 'Segundo o texto...', 'De acordo com o autor...', 'O texto informa que...' ou 'Consta no 2º parágrafo...', você não precisa deduzir nada novo. Volte imediatamente ao parágrafo indicado e confira frase por frase.",
      "Passo 3 — Aprenda a reconhecer paráfrases fiéis: parafrasear é reescrever a mesma ideia usando sinônimos ou mudando a ordem das palavras, SEM alterar o sentido. Exemplo: 'O projeto ampliou o efetivo em 50%' equivale a 'O número de agentes cresceu pela metade'. Cuidado se a banca trocar 'pode reduzir' (possibilidade) por 'reduzirá sempre' (certeza).",
      "Passo 4 — Denotação e conotação sem erro: DENOTAÇÃO (D de Dicionário) é o sentido real, literal, exato da palavra (ex.: 'o guarda abriu a porta de ferro'). CONOTAÇÃO (C de Criativo) é o sentido figurado, simbólico, metafórico (ex.: 'a aprovação abriu portas para uma nova vida'). A banca adora pedir para identificar qual frase usa sentido figurado.",
      "Passo 5 — Sinônimos e antônimos dependem do contexto: uma mesma palavra pode ter vários sentidos (polissemia). Exemplo: 'cargo' pode ser função pública; 'peso' pode ser massa em quilos ou responsabilidade moral. Nunca substitua uma palavra apenas de cabeça: coloque o sinônimo dentro da frase e releia tudo para ver se manteve o sentido e a classe gramatical.",
      "Passo 6 — Atenção a palavras modificadoras e restritivas: palavras como 'apenas', 'somente', 'ainda', 'nem sempre', 'quase todos', 'exceto' e 'salvo' mudam completamente o sentido de uma afirmação. Muitas questões de compreensão erram exatamente por trocar 'a maioria' por 'todos' ou apagar a palavra 'não'.",
      "Estratégia prática para a prova: leia cada alternativa comparando lado a lado com o trecho do texto. Sublinhe o verbo, o sujeito e as palavras de quantidade ou tempo ('sempre', 'raramente', 'em alguns casos'). A alternativa correta respeita exatamente a força e o limite da frase original."
    ],
    examples: [
      { title: "Denotação x Conotação", detail: "'O guarda atravessou o muro de concreto.' (denotação). 'A falta de diálogo virou um muro entre os setores.' (conotação)." },
      { title: "Paráfrase fiel", detail: "'A medida reduziu os furtos em 20%' equivale a 'Houve queda de um quinto nas ocorrências de furto'." }
    ],
    summary: [
      "Compreensão = o que ESTÁ no texto (explícito).",
      "Paráfrase troca palavras mantendo o sentido original.",
      "Denotação = sentido real (D de Dicionário).",
      "Conotação = sentido figurado (C de Criativo)."
    ],
    examTips: [
      "Ao trocar uma palavra por sinônimo, releia a frase inteira para garantir que o sentido e a classe gramatical se mantêm.",
      "Observe termos que invertem sentido: 'malgrado', 'conquanto', 'a despeito de' (oposição/concessão)."
    ],
    traps: [
      "Trocar 'pode causar' por 'causa necessariamente' em paráfrases.",
      "Avaliar o significado isolado da palavra sem olhar o contexto da frase."
    ],
    exercises: [
      {
        question: "Em 'A viatura cortou o silêncio da madrugada', a palavra destacada 'cortou' foi empregada em sentido:",
        options: ["Denotativo e literal.", "Conotativo e figurado.", "Técnico e jurídico.", "Etimológico restrito.", "Pejorativo e coloquial."],
        correctIndex: 1,
        explanation: "Não se corta fisicamente o silêncio; trata-se de sentido figurado (conotação) para indicar interrupção súbita."
      }
    ],
    finalReview: ["Diferenciei compreensão (explícito) de interpretação (implícito)?", "Revisei denotação vs. conotação?", "Verifiquei sinonímia no contexto?"],
    mindMap: {
      center: "Compreensão Textual",
      subtitle: "Fidelidade literal ao que o autor escreveu",
      branches: [
        { label: "Comandos típicos", items: ["Segundo o texto", "De acordo com o autor", "Assinale a paráfrase"], color: "#0B1F3A" },
        { label: "Sentido das palavras", items: ["Denotação (literal)", "Conotação (figurado)", "Sinônimos contextuais"], color: "#C99A2E" },
        { label: "Polissemia", items: ["Mesma palavra", "Vários sentidos", "Contexto define"], color: "#1B3D6B" },
        { label: "Paráfrase", items: ["Mantém ideia", "Altera vocabulário", "Não amplia escopo"], color: "#295287" }
      ],
      formulaOrArticle: "D = Denotação = Dicionário | C = Conotação = Criativo/Figurado",
      visualSummary: "Volte ao trecho exato → confirme a ideia literal → teste a paráfrase sem alterar a força do verbo."
    }
  },
  {
    id: "pt-ortografia",
    subjectId: "portugues",
    chapter: 3,
    title: "Ortografia",
    durationMinutes: 35,
    priority: "Alta",
    editalSubtopics: ["Emprego de S/Z/X/CH/G/J", "Porquês", "Mal/Mau, Mas/Mais, Há/A", "Uso do hífen"],
    explanation: [
      "Passo 1 — O que a ortografia cobra: ortografia significa 'escrita correta' das palavras de acordo com o Vocabulário Ortográfico e o Novo Acordo Ortográfico. Nas provas de Guarda Municipal, as bancas quase não pedem regras raras; elas focam nos erros mais comuns do dia a dia: uso dos 4 porquês, homônimos/parônimos, letras S/Z/X/CH/G/J e hífen.",
      "Passo 2 — Domine os 4 porquês de uma vez por todas: (1) 'POR QUE' (separado e sem acento) = usado em perguntas ou quando pode ser trocado por 'pelo qual/pela qual' ou 'por qual motivo' ('Por que você estuda?' / 'A razão por que vim'). (2) 'POR QUÊ' (separado e com acento) = sempre no final de frase ou imediatamente antes de ponto, vírgula ou interrogação ('Você saiu por quê?'). (3) 'PORQUE' (junto e sem acento) = usado em respostas e explicações, equivalente a 'pois' ou 'já que'. (4) 'PORQUÊ' (junto e com acento) = funciona como substantivo (significa 'motivo') e quase sempre vem com artigo antes ('o porquê', 'um porquê').",
      "Passo 3 — Pares campeões de prova: MAL (oposto de bem; advérbio ou substantivo: 'ele agiu mal') × MAU (oposto de bom; adjetivo: 'ele é um mau exemplo'). MAS (ideia de oposição, igual a 'porém': 'estudou, mas atrasou') × MAIS (ideia de quantidade/soma: 'preciso de mais tempo'). HÁ (tempo passado ou sentido de existir, trocável por 'faz': 'há dois anos') × A (tempo futuro ou distância: 'daqui a dois anos' / 'a dois quilômetros').",
      "Passo 4 — Sessão, Seção e Cessão (não confunda nunca): SESSÃO = espaço de tempo, reunião ou exibição ('sessão plenária', 'sessão de cinema'). SEÇÃO = divisão, setor ou departamento ('seção de trânsito', 'seção eleitoral'). CESSÃO = ato de ceder, transferir ou emprestar ('cessão de viaturas', 'cessão de direitos').",
      "Passo 5 — Uso de S, Z, X, CH, G e J: após ditongo (duas vogais juntas na mesma sílaba), usa-se X (caixa, peixe, baixo, ameixa — exceção clássica: caucho/recauchutar). Os sufixos -ESA e -ISA (origem/título/profissão feminina) e -OSO/-OSA (cheio de) usam S (portuguesa, princesa, perigoso). Já os verbos derivados de substantivos com S mantêm S (análise → analisar; pesquisa → pesquisar); se não têm S no nome, usam Z (canal → canalizar; atualização → atualizar).",
      "Passo 6 — Regras fáceis do hífen após o Novo Acordo: (1) letras IGUAIS se separam com hífen (micro-ondas, anti-inflamatório, inter-regional, sub-bibliotecário); (2) letras DIFERENTES se juntam sem hífen (autoestrada, infraestrutura, semiaberto); (3) prefixo terminado em vogal seguido de R ou S junta e DOBRA a consoante (antissocial, contrarregra, ultrassom, minissaia); (4) com 'h' inicial, sempre usa hífen (anti-higiênico, super-homem).",
      "Passo 7 — Onde × Aonde e lista de grafias que caem muito: use 'onde' para lugar fixo (quem está, está EM algum lugar) e 'aonde' para movimento (quem vai, vai A algum lugar). Grave também a grafia correta de: privilégio (com I), exceção (X e Ç), paralisar (com S), beneficente (sem I extra), empecilho (com E), reivindicar (com I), adivinhar (com I) e impecável."
    ],
    examples: [
      { title: "Os 4 porquês", detail: "'Por que você estuda?' | 'Estuda por quê?' | 'Porque quero passar.' | 'Entendi o porquê da regra.'" },
      { title: "Parônimos clássicos", detail: "'O guarda foi à seção de trânsito para participar da sessão extraordinária sobre cessão de viaturas.'" }
    ],
    summary: [
      "Mal × Bem | Mau × Bom.",
      "Mas = porém | Mais = quantidade/soma.",
      "Há = passado/faz (há dois anos) | A = futuro/distância (daqui a dois anos).",
      "Hífen: vogais/consoantes iguais separam (micro-ondas, sub-bloco); diferentes juntam (autoestrada)."
    ],
    examTips: [
      "Na dúvida com 'hífen' após prefixos: vogal + vogal IGUAIS = hífen; diferentes = junta. Antes de R ou S dobra a letra (antissocial, contrarregra).",
      "Palavras terminadas em -esa/-isa/-oso/-osa usam S (imperatriz → exceção feminina; princesa, cheirosa)."
    ],
    traps: [
      "Grafar 'exceção' com SS ou 'privilégio' com E (previlégio é errado).",
      "Confundir 'onde' (lugar fixo) com 'aonde' (ideia de movimento com verbo que pede 'a')."
    ],
    exercises: [
      {
        question: "Assinale a alternativa em que TODAS as palavras estão grafadas corretamente:",
        options: [
          "Privilégio, exceção, sessão plenária e mal-educado.",
          "Previlégio, exceção, seção plenária e mau-educado.",
          "Privilégio, excessão, cessão plenária e mal-educado.",
          "Privilégio, exceção, sessão plenária e mau-educado.",
          "Previlégio, esceção, sessão plenária e mal educado."
        ],
        correctIndex: 0,
        explanation: "'Privilégio' (com i), 'exceção' (x e ç), 'sessão plenária' (reunião no tempo) e 'mal-educado' (oposto de bem-educado, com hífen antes de vogal)."
      }
    ],
    finalReview: ["Dominei os 4 porquês?", "Acerto mal/mau e há/a de olhos fechados?", "Memorizei sessão/seção/cessão?"],
    mindMap: {
      center: "Ortografia Oficial",
      subtitle: "Grafia, homônimos, porquês e hífen",
      branches: [
        { label: "Os 4 Porquês", items: ["por que (pergunta/pelo qual)", "por quê (fim de frase)", "porque (pois)", "porquê (substantivo)"], color: "#0B1F3A" },
        { label: "Pares de prova", items: ["mal (bem) × mau (bom)", "mas (porém) × mais (soma)", "há (passado) × a (futuro)"], color: "#C99A2E" },
        { label: "Sessão/Seção/Cessão", items: ["Sessão = reunião", "Seção = setor/divisão", "Cessão = ato de ceder"], color: "#1B3D6B" },
        { label: "Hífen (Acordo)", items: ["Iguais: separa (micro-ondas)", "Diferentes: junta (autoescola)", "R/S: dobra (antirracismo)"], color: "#295287" }
      ],
      formulaOrArticle: "Teste rápido: 'há' troca por 'faz' (passado). 'mal' troca por 'bem'; 'mau' troca por 'bom'.",
      visualSummary: "Leia sempre procurando porquês, homônimos e regras de hífen com prefixos."
    }
  },
  {
    id: "pt-acentuacao",
    subjectId: "portugues",
    chapter: 4,
    title: "Acentuação",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Oxítonas, paroxítonas e proparoxítonas", "Hiatos", "Ditongos abertos", "Acentos diferenciais"],
    explanation: [
      "Passo 1 — Comece achando a sílaba tônica: toda palavra com duas ou mais sílabas tem uma sílaba pronunciada com mais força (tônica). Conte SEMPRE de trás para frente: última sílaba = OXÍTONA (ca-FÉ, a-ni-MAL); penúltima sílaba = PAROXÍTONA (CA-sa, FÁ-cil); antepenúltima sílaba = PROPAROXÍTONA (MÉ-di-co, TRÂN-si-to). Um truque simples é chamar a palavra como se ela estivesse longe: a sílaba que alongar é a tônica.",
      "Passo 2 — Regra das Proparoxítonas (a mais fácil de todas): TODAS as proparoxítonas são acentuadas, sem nenhuma exceção! Exemplos de prova: município, público, trânsito, código, médico, ônibus, matemática, lâmpada, segurança (não, atenção: se-gu-RAN-ça é paroxítona!).",
      "Passo 3 — Regra das Oxítonas e Monossílabos tônicos: nas oxítonas, coloque acento quando terminarem em A(s), E(s), O(s), EM ou ENS (sofá, café, cipó, também, parabéns, ninguém). Nos monossílabos tônicos (apenas uma sílaba forte), acentuam-se os terminados em A(s), E(s), O(s) (pá, pé, pó, já, mês, nós). Perceba que 'aqui', 'saci' e 'urubu' não têm acento porque terminam em I e U!",
      "Passo 4 — Regra das Paroxítonas (exatamente o oposto da oxítona): acentue as paroxítonas que NÃO terminam em A(s), E(s), O(s), EM/ENS — ou seja, as terminadas em L, I(s), N, U(s), R, X, PS, Ã(s), ÃO(s), UM/UNS e ditongos (fácil, júri, hífen, vírus, caráter, tórax, bíceps, ímã, órgão, álbum, história, polícia, série).",
      "Passo 5 — Regra especial do Hiato (I e U): hiato é quando duas vogais ficam em sílabas separadas (sa-í-da, ba-ú). Acentue o I e o U tônicos quando ficarem SOZINHOS na sílaba ou seguidos apenas de S (sa-í-da, pa-ís, sa-ú-de, ba-ús). NÃO acentue quando houver NH depois (ra-i-nha, mo-i-nho) nem quando a letra antes for ditongo em paroxítona (fei-u-ra, bai-u-ca).",
      "Passo 6 — O que mudou no Novo Acordo Ortográfico: caiu o acento dos ditongos abertos EI e OI apenas nas PAROXÍTONAS (ideia, assembleia, plateia, jiboia, heroico, paranoia — todas SEM acento!). Nas oxítonas e monossílabos, o acento continua (herói, papéis, anéis, céu, dói, véu). Também caíram os acentos em vogais dobradas (voo, enjoo, creem, deem, leem, veem).",
      "Passo 7 — Acentos diferenciais que ainda existem (muito cobrados): PÔDE (passado: 'ontem ele não pôde ir') × PODE (presente: 'hoje ele pode ir'); PÔR (verbo: 'vou pôr o livro') × POR (preposição: 'passar por aqui'); TEM/VEM (singular: 'ele tem, ele vem') × TÊM/VÊM (plural: 'eles têm, eles vêm'). Nos derivados (manter, conter, intervir, obter), o singular leva agudo ('ele mantém') e o plural leva circunflexo ('eles mantêm').",
      "Atenção às palavras sem acento que confundem: 'gratuito', 'rubrica', 'recorde', 'fluido', 'ibero' e 'condor' não levam acento gráfico. Sempre separe as sílabas antes de marcar sua resposta!"
    ],
    examples: [
      { title: "Regra do hiato (I e U)", detail: "Acentua-se I e U tônicos sozinhos na sílaba ou com S: sa-í-da, pa-ís, ba-ú. Não se acentua antes de NH (rainha)." },
      { title: "Acentos diferenciais obrigatórios", detail: "Pôde (passado) × pode (presente); pôr (verbo) × por (preposição); têm/vêm (plural) × tem/vem (singular)." }
    ],
    summary: [
      "Proparoxítona: TODAS têm acento.",
      "Oxítona: termina em A, E, O, EM/ENS.",
      "Paroxítona: regra oposta da oxítona (L, I, N, U, R, X, PS, Ã, ÃO, UM, ditongo).",
      "Sem acento nas paroxítonas com EI/OI abertos: ideia, boia, heroico."
    ],
    examTips: [
      "Verbos ter/vir no plural levam acento circunflexo: 'ele tem / eles têm'; 'ele vem / eles vêm'.",
      "Derivados de ter/vir (manter, conter, intervir): singular agudo (mantém), plural circunflexo (mantêm)."
    ],
    traps: [
      "Achar que 'gratuito', 'rubrica' e 'recorde' têm acento (todas são paroxítonas terminadas em O/A/E — não acentuadas!).",
      "Esquecer que 'feiura' e 'bocaiuva' perderam acento por ter ditongo decrescente antes do U."
    ],
    exercises: [
      {
        question: "Assinale a alternativa em que ambas as palavras são acentuadas pela MESMA regra:",
        options: [
          "Município e público.",
          "Saúde e café.",
          "Polícia e caráter.",
          "Trânsito e código.",
          "Herói e também."
        ],
        correctIndex: 3,
        explanation: "Tanto 'trânsito' quanto 'código' são proparoxítonas (antepenúltima sílaba tônica), todas acentuadas."
      }
    ],
    finalReview: ["Separei as sílabas corretamente?", "Lembrei de ideia/heroico sem acento?", "Revisei têm/vêm e mantém/mantêm?"],
    mindMap: {
      center: "Acentuação Gráfica",
      subtitle: "Posição tônica + Novo Acordo Ortográfico",
      branches: [
        { label: "Proparoxítonas", items: ["Antepenúltima tônica", "100% acentuadas", "Ex.: público, trânsito"], color: "#0B1F3A" },
        { label: "Oxítonas", items: ["A(s), E(s), O(s), EM/ENS", "Ex.: sofá, você, alguém", "Monossílabos: pá, pé, pó"], color: "#C99A2E" },
        { label: "Paroxítonas", items: ["Não terminam em A/E/O/EM", "Fácil, órgão, vírus, júri", "Ditongo: história, série"], color: "#1B3D6B" },
        { label: "Acordo (Cortados)", items: ["ideia, assembleia", "heroico, jiboia", "voo, enjoo, creem"], color: "#8B2635" }
      ],
      formulaOrArticle: "Diferenciais vivos: pôde×pode | pôr×por | tem×têm | vem×vêm | mantém×mantêm",
      visualSummary: "Conte de trás para frente → ache a tônica → cheque se é proparoxítona, hiato ou ditongo aberto."
    }
  },
  {
    id: "pt-pontuacao",
    subjectId: "portugues",
    chapter: 5,
    title: "Pontuação",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Uso da vírgula", "Ponto e vírgula", "Dois-pontos", "Travessão e parênteses"],
    explanation: [
      "Passo 1 — Quebre o maior mito do português: em concursos públicos, vírgula NÃO serve para marcar pausa para respirar. A vírgula serve para organizar a estrutura sintática da frase (quem faz, o que faz, onde faz e quais explicações estão no meio). A ordem direta da língua é: Sujeito + Verbo + Complemento + Adjunto Adverbial (S-V-C-A).",
      "Passo 2 — A regra proibitiva número 1 (memorize para a vida): NUNCA coloque UMA vírgula separando: (a) sujeito do verbo ('Os guardas municipais, patrulham a cidade' → ERRADO); (b) verbo do seu objeto direto ou indireto ('Entregaram, o relatório' → ERRADO); (c) nome do seu complemento ou adjunto restritivo. Se houver um termo 'intruso' no meio, ele precisa de DUAS vírgulas — uma abrindo e outra fechando.",
      "Passo 3 — Quando a vírgula é OBRIGATÓRIA: (1) em enumerações/listas ('viaturas, rádios, coletes e lanternas'); (2) para isolar vocativo, que é o chamamento ('Cidadão, apresente o documento'); (3) para isolar aposto explicativo ('Imperatriz, segunda maior cidade do Maranhão, cresce rápido'); (4) antes de conjunções adversativas, conclusivas e explicativas (mas, porém, portanto, logo, pois); (5) para marcar omissão de verbo/zeugma ('Eu estudo direito; ela, português').",
      "Passo 4 — Adjunto adverbial deslocado (muito cobrado): quando o tempo, lugar ou modo sai do final da frase e vai para o início (ou meio), observe o tamanho. Se for longo (3 ou mais palavras), a vírgula é obrigatória: 'Na manhã de segunda-feira, a equipe iniciou a ronda.' Se for curto (1 ou 2 palavras), a vírgula é facultativa: 'Ontem(,) fizemos revisão.'",
      "Passo 5 — Vírgula que muda o sentido (oração adjetiva): com vírgula = explicativa (fala de TODOS do grupo). Ex.: 'Os candidatos, que estudaram a lei, passaram.' (todos estudaram e todos passaram). Sem vírgula = restritiva (separa APENAS uma parte do grupo). Ex.: 'Os candidatos que estudaram a lei passaram.' (apenas os que estudaram passaram).",
      "Passo 6 — Vírgula antes do 'E': normalmente não se usa vírgula antes de 'e', mas ela é correta em três casos: quando os sujeitos das orações são diferentes ('O chefe falou, e os guardas ouviram'), quando o 'e' tem valor de 'mas' ('Estudou muito, e não dormiu bem') ou em repetições enfáticas.",
      "Passo 7 — Dois-pontos, ponto e vírgula, travessão e parênteses: dois-pontos (:) anunciam explicação, enumeração ou fala direta. Ponto e vírgula (;) separa itens de uma lista ou orações coordenadas que já têm vírgulas dentro. Travessões (—) e parênteses ( ) podem substituir um par de vírgulas em termos explicativos ou intercalados, dando mais destaque à informação."
    ],
    examples: [
      { title: "PROIBIDO", detail: "'Os guardas municipais, patrulham o centro.' (Erro: separou sujeito do verbo!)" },
      { title: "PERMITIDO (intercalação)", detail: "'Os guardas municipais, ontem à noite, patrulharam o centro.' (Duas vírgulas isolando o adjunto.)" }
    ],
    summary: [
      "Ordem direta (SVC) dispensa vírgula.",
      "Adjunto adverbial deslocado longo (≥3 palavras): vírgula obrigatória; curto (1–2 palavras): facultativa.",
      "Aposto explicativo e vocativo: SEMPRE com vírgula.",
      "Oração adjetiva explicativa (com vírgula) generaliza; restritiva (sem vírgula) especifica."
    ],
    examTips: [
      "Tirar a vírgula antes de 'que' muda o sentido inteiro em orações adjetivas: é a questão favorita de bancas!",
      "Vírgula + 'e' só aparece corretamente quando os sujeitos são diferentes ou há ênfase/valor adversativo."
    ],
    traps: [
      "Colocar apenas UMA vírgula em um termo intercalado (ou abre e fecha com duas vírgulas, ou não coloca nenhuma).",
      "Separar sujeito oracional do verbo por causa do tamanho da frase."
    ],
    exercises: [
      {
        question: "Em qual alternativa o emprego da vírgula está plenamente correto segundo a norma culta?",
        options: [
          "O comandante da Guarda, determinou novo patrulhamento no parque.",
          "Na manhã de segunda-feira, os candidatos compareceram ao local de prova.",
          "Os agentes entregaram, os relatórios ao setor administrativo.",
          "Estudar todos os dias, garante melhor desempenho nas provas.",
          "O prefeito disse, que o edital será divulgado em breve."
        ],
        correctIndex: 1,
        explanation: "'Na manhã de segunda-feira' é adjunto adverbial de tempo deslocado no início da oração (mais de duas palavras), exigindo vírgula."
      }
    ],
    finalReview: ["Nunca separei S-V-C?", "Verifiquei pares de vírgulas em intercalações?", "Domino explicativa × restritiva?"],
    mindMap: {
      center: "Pontuação",
      subtitle: "Sintaxe, nunca respiração",
      branches: [
        { label: "Proibido usar 1 vírgula", items: ["Sujeito , Verbo", "Verbo , Objeto", "Nome , Adjunto restritivo"], color: "#8B2635" },
        { label: "Vírgula obrigatória", items: ["Enumeração", "Vocativo (chamamento)", "Aposto explicativo", "Adjunto longo deslocado"], color: "#0B1F3A" },
        { label: "Orações adjetivas", items: ["Com vírgula = explicativa", "Sem vírgula = restritiva", "Muda o sentido!"], color: "#C99A2E" },
        { label: "Outros sinais", items: [": explica/cita/enumera", "; pausa maior/listas", "— isola ênfase"], color: "#1B3D6B" }
      ],
      formulaOrArticle: "SVC sem vírgula! Se quebrar a ordem direta, isole o intruso com vírgula(s).",
      visualSummary: "Ache o sujeito e o verbo primeiro → verifique o que está fora do lugar → proteja os pares de vírgula."
    }
  },
  {
    id: "pt-classes",
    subjectId: "portugues",
    chapter: 6,
    title: "Classes de palavras",
    durationMinutes: 45,
    priority: "Alta",
    editalSubtopics: ["Variáveis e invariáveis", "Pronomes", "Verbos (tempos/modos)", "Conjunções"],
    explanation: [
      "Passo 1 — Visão geral das 10 classes: o português organiza todas as palavras em 10 classes gramaticais. Divida em dois grupos fáceis de decorar: 6 VARIÁVEIS (podem mudar de gênero, número ou tempo: substantivo, adjetivo, artigo, numeral, pronome e verbo) e 4 INVARIÁVEIS (nunca mudam de forma: advérbio, preposição, conjunção e interjeição).",
      "Passo 2 — Núcleo nominal (quem dá nome e qualifica): o SUBSTANTIVO dá nome às coisas, pessoas e ideias (guarda, lei, segurança). O ADJETIVO caracteriza o substantivo (público, eficiente, municipal). O ARTIGO (o, a, um, uma) vem antes e define ou indefine o substantivo — detalhe útil: qualquer palavra com artigo antes vira substantivo ('o estudar faz bem'). O NUMERAL indica quantidade ou ordem (três, segundo, dobro).",
      "Passo 3 — Pronomes (os que acompanham ou substituem nomes): os demonstrativos indicam posição no texto ou no espaço: ESTE/ESTA/ISTO (perto de quem fala ou anuncia algo novo); ESSE/ESSA/ISSO (perto de quem ouve ou retoma algo já mencionado no texto); AQUELE/AQUELA (distante ou o primeiro de dois elementos já citados). Os relativos (que, o qual, onde, cujo, quem) retomam um termo anterior; atenção ao 'cujo', que indica posse e NUNCA aceita artigo depois ('cujo livro', jamais 'cujo o livro').",
      "Passo 4 — Verbos (ação, estado ou fenômeno): o verbo varia em pessoa, número, tempo e modo (indicativo = certeza; subjuntivo = dúvida/hipótese; imperativo = ordem/conselho). Nas provas, fique atento à correlação verbal: se há condição no pretérito imperfeito do subjuntivo ('Se estudasse...'), a resposta pede futuro do pretérito ('...passaria'); no futuro do subjuntivo ('Quando estudar...'), pede futuro do presente ('...passará').",
      "Passo 5 — Advérbio (o invariável que engana): o advérbio modifica um verbo, um adjetivo ou outro advérbio (ex.: 'fala muito bem', 'ela está meio cansada'). Atenção máxima: palavras como 'meio', 'bastante', 'caro' e 'barato' podem ser adjetivo (variam: 'meia hora', 'bastantes pessoas') ou advérbio (invariáveis: 'meio cansada', 'eles falam bastante').",
      "Passo 6 — Conjunções (a alma das provas de concurso): conjunção liga orações e cria sentido lógico. Decore as famílias nobres: concessivas (embora, ainda que, mesmo que, conquanto, posto que); adversativas (mas, porém, contudo, todavia, entretanto, no entanto); conclusivas (logo, portanto, assim, por conseguinte); causais (porque, já que, visto que, uma vez que); condicionais (se, caso, desde que, contanto que).",
      "Passo 7 — Como diferenciar os usos do 'QUE' e do 'SE': se 'que' puder ser trocado por 'o qual / a qual', é pronome relativo. Se puder trocar a oração inteira por 'ISSO', é conjunção integrante ('Espero que passe' = 'Espero ISSO'). Já o 'SE' é conjunção condicional quando equivale a 'caso' ('Se chover, adiamos') e partícula apassivadora quando acompanha verbo transitivo direto ('Alugam-se casas' = 'Casas são alugadas')."
    ],
    examples: [
      { title: "Pronome relativo × Integrante", detail: "'A lei que estudei é clara.' (que = a qual → relativo). 'Sei que passarei.' (Sei ISSO → conjunção integrante)." },
      { title: "Conjunções-chave", detail: "'Embora' = concessão; 'Portanto' = conclusão; 'Contudo' = adversidade; 'Visto que' = causa; 'Caso' = condição." }
    ],
    summary: [
      "6 variáveis + 4 invariáveis (advérbio, preposição, conjunção, interjeição).",
      "Advérbio modifica verbo, adjetivo ou outro advérbio — nunca varia.",
      "Conjunção liga orações e carrega o sentido lógico do texto.",
      "Demonstrativos: este (perto de quem fala / vai anunciar), esse (retoma o já dito), aquele (distante)."
    ],
    examTips: [
      "Memorize as conjunções concessivas: embora, ainda que, mesmo que, conquanto, posto que.",
      "Atenção ao 'cujo': indica posse, não aceita artigo depois ('cujo livro', nunca 'cujo o livro')."
    ],
    traps: [
      "Confundir 'meio' adjetivo (varia: meia hora) com 'meio' advérbio (invariável: ela está meio cansada).",
      "Confundir 'bastante' pronome indefinido (bastantes pessoas = muitas) com advérbio (falam bastante)."
    ],
    exercises: [
      {
        question: "Em 'Conquanto estivesse chovendo, a operação foi mantida', a conjunção 'Conquanto' expressa ideia de:",
        options: ["Causa.", "Conclusão.", "Concessão.", "Finalidade.", "Proporção."],
        correctIndex: 2,
        explanation: "'Conquanto' é equivalente a 'embora', 'ainda que', 'apesar de que' — conjunção subordinativa concessiva."
      }
    ],
    finalReview: ["Sei diferenciar 'que' relativo de integrante?", "Revisei conjunções concessivas e adversativas?", "Domino 'este' vs. 'esse'?"],
    mindMap: {
      center: "Classes de Palavras",
      subtitle: "Morfologia aplicada ao sentido",
      branches: [
        { label: "Variáveis (6)", items: ["Substantivo", "Adjetivo / Artigo / Numeral", "Pronome", "Verbo"], color: "#0B1F3A" },
        { label: "Invariáveis (4)", items: ["Advérbio", "Preposição", "Conjunção", "Interjeição"], color: "#C99A2E" },
        { label: "Valores de 'QUE'", items: ["o qual = pron. relativo", "ISSO = conj. integrante", "pois = explicativa"], color: "#1B3D6B" },
        { label: "Conjunções nobres", items: ["Embora/conquanto (concessão)", "Porém/todavia (oposição)", "Logo/portanto (conclusão)"], color: "#295287" }
      ],
      formulaOrArticle: "Dica: 'ISSO' identifica conjunção integrante; 'O QUAL' identifica pronome relativo.",
      visualSummary: "Olhe a função na frase, não a palavra isolada — o mesmo vocábulo muda de classe conforme o contexto."
    }
  },
  {
    id: "pt-concordancia",
    subjectId: "portugues",
    chapter: 7,
    title: "Concordância verbal e nominal",
    durationMinutes: 45,
    priority: "Essencial",
    editalSubtopics: ["Verbo haver e fazer", "Partícula SE", "Sujeito composto", "Anexo, bastante, meio, menos"],
    explanation: [
      "Passo 1 — Princípio fundamental: concordância verbal é fazer o verbo combinar em número (singular/plural) e pessoa com o NÚCLEO do sujeito — e não com a palavra que está colada ao verbo. Exemplo: 'A lista de novos guardas foi publicada' (o núcleo é 'lista', no singular, e não 'guardas'). Sempre pergunte: 'quem/o que + verbo?'.",
      "Passo 2 — Verbos impessoais (campeões absolutos de prova): verbo impessoal NÃO tem sujeito e fica SEMPRE na 3ª pessoa do singular. Os dois mais cobrados: (1) HAVER com sentido de existir, ocorrer ou tempo passado ('Havia muitos inscritos', 'Há dois anos'); (2) FAZER indicando tempo decorrido ou clima ('Faz três meses', 'Faz dias frios'). Atenção: 'existir', 'ocorrer' e 'acontecer' são pessoais e vão para o plural ('Existiam muitos inscritos').",
      "Passo 3 — Locução verbal com verbo impessoal: quando 'haver' (existir) ou 'fazer' (tempo) vêm acompanhados de um verbo auxiliar, o auxiliar também fica no singular! Correto: 'Deve haver soluções', 'Vai fazer dez anos'. Errado: 'Devem haver soluções', 'Vão fazer dez anos'.",
      "Passo 4 — A regra da partícula SE: olhe se o verbo tem preposição depois. (a) Verbo Transitivo Direto (sem preposição) + SE = partícula apassivadora, o termo é sujeito paciente e o verbo CONCORDA com ele ('Vendem-se apartamentos', 'Realizaram-se duas rondas'). (b) Verbo Transitivo Indireto, Intransitivo ou de Ligação + SE = índice de indeterminação do sujeito, verbo fica SEMPRE no singular ('Precisa-se de guardas', 'Trata-se de direitos').",
      "Passo 5 — Sujeito composto e porcentagens: se o sujeito composto vem ANTES do verbo, o verbo vai para o plural ('A polícia e a guarda agiram'). Se vem DEPOIS, pode ficar no plural ou concordar com o núcleo mais próximo ('Agiu a polícia e a guarda' ou 'Agiram a polícia e a guarda'). Com porcentagem acompanhada de substantivo ('20% dos candidatos passaram'), o verbo pode concordar com o número ou com o substantivo ('1% dos alunos faltou/faltaram').",
      "Passo 6 — Concordância nominal (nomes combinando com substantivos): palavras que SEMPRE variam para concordar com o nome: 'anexo', 'incluso', 'obrigado', 'mesmo', 'próprio', 'quite' ('Seguem anexas as cópias', 'As agentes disseram obrigadas'). Palavras que NUNCA variam: 'menos' ('menas' não existe!), 'alerta' (no sentido de atento, advérbio: 'os guardas estão alerta') e 'em anexo' (expressão fixa).",
      "Passo 7 — Teste rápido para 'bastante', 'meio' e 'é proibido': troque 'bastante' por 'muito' — se virar 'muitos/muitas', use 'bastantes' ('bastantes questões'). Troque 'meio' por 'um pouco' — se couber, é invariável ('ela está meio cansada'); se indicar metade, varia ('meia hora'). Já 'é proibido / é necessário / é bom' só varia se houver artigo antes ('É proibido entrada' × 'É proibida A entrada')."
    ],
    examples: [
      { title: "Haver × Existir", detail: "'Havia vagas.' (singular) | 'Existiam vagas.' (plural — existir É pessoal!)." },
      { title: "VTD + SE × VTI + SE", detail: "'Alugam-se apartamentos.' (VTD → plural). 'Necessita-se de apartamentos.' (VTI → singular)." }
    ],
    summary: [
      "Haver (existir) e Fazer (tempo) = sempre singular.",
      "Existir, ocorrer, acontecer = flexionam normalmente com o sujeito.",
      "Porcentagem + determinante: concorda com o número ou com o substantivo.",
      "'Menos' nunca tem feminino ('menas' não existe)."
    ],
    examTips: [
      "Quando houver locução verbal com 'haver' impessoal, o auxiliar também fica no singular: 'Deve haver soluções' (nunca 'Devem haver').",
      "Fique atento à expressão 'haja vista' e ao particípio 'anexo' ('Seguem anexas as certidões')."
    ],
    traps: [
      "Colocar 'Fazem três meses' em vez de 'Faz três meses'.",
      "Flexionar 'Precisam-se de voluntários' (errado: 'de voluntários' é objeto indireto, logo o verbo fica no singular!)."
    ],
    exercises: [
      {
        question: "Assinale a frase CORRETA quanto à concordância verbal:",
        options: [
          "Haviam muitos editais publicados naquela semana.",
          "Fazem cinco anos que a lei municipal foi sancionada.",
          "Devem haver medidas preventivas nos eventos públicos.",
          "Precisam-se de novos agentes de trânsito no município.",
          "Realizaram-se, ontem, duas operações conjuntas."
        ],
        correctIndex: 4,
        explanation: "'Realizaram-se duas operações' tem VTD + partícula apassivadora 'se', concordando no plural com o sujeito paciente 'duas operações'. As demais erram haver/fazer impessoais e VTI+se."
      }
    ],
    finalReview: ["Haver = singular, existir = plural?", "Testei VTD+SE vs VTI+SE?", "Revisei 'menos', 'anexo' e 'bastante'?"],
    mindMap: {
      center: "Concordância",
      subtitle: "Verbal (sujeito) e Nominal (substantivo)",
      branches: [
        { label: "Impessoais (3ª sing.)", items: ["Haver (existir/tempo)", "Fazer (tempo/clima)", "Auxiliar acompanha: deve haver"], color: "#8B2635" },
        { label: "Partícula SE", items: ["VTD + SE → plural", "VTI/VI + SE → singular", "Ex.: Alugam-se / Precisa-se de"], color: "#0B1F3A" },
        { label: "Nominal invariável", items: ["menos", "alerta", "meio (= um pouco)"], color: "#C99A2E" },
        { label: "Nominal variável", items: ["anexo / incluso", "obrigado / mesmo", "bastante (= muito/os)"], color: "#1B3D6B" }
      ],
      formulaOrArticle: "Teste do VTD+SE: passe para a voz passiva analítica ('Casas são vendidas' → 'Vendem-se casas').",
      visualSummary: "Encontre o núcleo do sujeito → chegue impessoais (haver/fazer) → teste transitividade com SE."
    }
  },
  {
    id: "pt-regencia",
    subjectId: "portugues",
    chapter: 8,
    title: "Regência",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Regência verbal clássica", "Regência nominal", "Mudança de sentido pela preposição", "Pronomes relativos"],
    explanation: [
      "Passo 1 — O que é regência (sem complicação): regência é o estudo da ligação entre um verbo ou nome (quem manda) e o complemento dele (quem obedece). A pergunta central é: 'este verbo ou nome exige preposição (a, de, em, com, por) antes do complemento?' Quando erramos a preposição, cometemos erro de regência — e isso também derruba questões de crase e pronome relativo.",
      "Passo 2 — Os 3 verbos que mudam de sentido com a preposição: (1) ASSISTIR: no sentido de ver/presenciar exige 'a' ('Assistir ao filme', 'Assistir à aula'); no sentido de ajudar/socorrer NÃO exige preposição ('O médico assistiu o ferido'). (2) ASPIRAR: cheirar não exige preposição ('Aspirar o ar puro'); desejar/almejar exige 'a' ('Aspirar ao cargo'). (3) VISAR: mirar ou dar visto não exige ('Visar o alvo'); objetivar exige 'a' ('Visar à aprovação').",
      "Passo 3 — Verbos que SEMPRE pedem a preposição 'A': OBEDECER e DESOBEDECER ('obedecer ao regulamento', nunca 'obedecer o regulamento'); RESPONDER (ao questionário, ao chefe); CHEGAR e IR indicando destino exigem 'a' e nunca 'em' ('Cheguei ao local de prova', 'Vou à cidade' — não 'cheguei no local').",
      "Passo 4 — O verbo PREFERIR (pegadinha clássica): quem prefere, prefere uma coisa A outra! Correto: 'Prefiro estudar a descansar.' Estão ERRADOS 'prefiro mais' (redundância) e 'prefiro do que' (preposição trocada). Outro detalhe: PAGAR e PERDOAR não usam preposição para COISAS ('Paguei a taxa'), mas exigem 'a' para PESSOAS ('Paguei ao vendedor').",
      "Passo 5 — Verbos que NÃO aceitam preposição: IMPLICAR no sentido de acarretar/gerar consequência é transitivo direto ('A falta implicará sanção', nunca 'implicará em sanção'). NAMORAR também não aceita 'com' na norma culta ('Ela namora o colega'). ATENDER com sentido de acolher pessoa geralmente é direto ('Atender o cidadão').",
      "Passo 6 — Esquecer e Lembrar (regra espelho): ou você usa pronome E preposição 'de', ou não usa nenhum dos dois! Sem pronome = sem 'de' ('Esqueci o prazo', 'Lembrei a lei'). Com pronome = com 'de' ('Esqueci-me do prazo', 'Lembrei-me da lei'). Errar essa simetria ('Esqueci do prazo') é erro clássico de concurso.",
      "Passo 7 — Regência com pronomes relativos e nomes: sempre descubra o que o verbo depois do pronome pede e jogue a preposição ANTES do relativo. Exemplo: 'O cargo a que aspiro' (porque quem aspira, aspira A algo); 'A lei em que confio' (quem confia, confia EM). Na regência nominal, memorize pares frequentes: acessível a, apto a/para, alheio a, ansioso por, compatível com, favorável a, passível de, residente em."
    ],
    examples: [
      { title: "Esquecer / Lembrar", detail: "Sem pronome → sem 'de' ('Esqueci o prazo'). Com pronome → com 'de' ('Esqueci-me do prazo')." },
      { title: "Chegar / Ir", detail: "Verbos de movimento exigem preposição 'a', nunca 'em': 'Cheguei ao posto' (e não 'no posto')." }
    ],
    summary: [
      "Assistir (ver) / Aspirar (desejar) / Visar (objetivar) → pedem preposição A.",
      "Obedecer / Responder / Pagar (a pessoa) → pedem A.",
      "Implicar (acarretar) → VTD, SEM 'em'.",
      "Preferir X a Y (nunca 'do que' nem 'mais')."
    ],
    examTips: [
      "Antes de pronome relativo, jogue a preposição antes do relativo: 'O cargo a que aspiro' (quem aspira, aspira A).",
      "Namorar é VTD: 'Ele namora a aluna' (nunca 'namora com')."
    ],
    traps: [
      "Escrever 'Assistimos o vídeo' (na norma culta é 'Assistimos ao vídeo' quando significa ver).",
      "Usar 'Simpatizo com você' corretamente, mas errar 'Simpatizei-me' (simpatizar não é pronominal!)."
    ],
    exercises: [
      {
        question: "Assinale a alternativa cuja regência verbal está de acordo com a norma culta:",
        options: [
          "Os guardas obedecem o comando geral.",
          "Todos aspiravam o cargo efetivo na corporação.",
          "O atraso implicará em sanção administrativa.",
          "Os candidatos assistiram à palestra sobre legislação.",
          "Prefiro ler a lei do que fazer simulados."
        ],
        correctIndex: 3,
        explanation: "'Assistir' no sentido de presenciar é VTI e exige preposição 'a'; unindo ao artigo feminino 'a' de 'palestra', ocorre crase: 'à palestra'."
      }
    ],
    finalReview: ["Assistir/aspirar/visar revisados?", "Obedecer pede sempre 'a'?", "Lembro da regra de implicar e preferir?"],
    mindMap: {
      center: "Regência Verbal e Nominal",
      subtitle: "Preposição certa, sentido certo",
      branches: [
        { label: "Mudam sentido", items: ["Assistir: ver (A) × ajudar", "Aspirar: desejar (A) × cheirar", "Visar: objetivar (A) × mirar"], color: "#0B1F3A" },
        { label: "Sempre com 'A'", items: ["Obedecer / Desobedecer", "Chegar / Ir (destino)", "Preferir X a Y"], color: "#C99A2E" },
        { label: "Sem preposição", items: ["Implicar (= acarretar)", "Namorar", "Esquecer (sem pronome)"], color: "#1B3D6B" },
        { label: "Regência Nominal", items: ["Alheio a / Apto a", "Compatível com", "Ansioso por / Acessível a"], color: "#295287" }
      ],
      formulaOrArticle: "Pronome relativo: 'a vaga A QUE concorro' | 'o princípio EM QUE confio'.",
      visualSummary: "Pergunte ao verbo qual preposição ele pede antes de colocar artigo, pronome relativo ou crase."
    }
  },
  {
    id: "pt-crase",
    subjectId: "portugues",
    chapter: 9,
    title: "Crase",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Casos obrigatórios", "Casos proibidos", "Casos facultativos", "Locuções femininas"],
    explanation: [
      "Passo 1 — Entenda o que é a crase de verdade: crase NÃO é o nome do acento. Crase é o fenômeno da FUSÃO de duas vogais iguais: a preposição 'a' (pedida por um verbo ou nome anterior) + o artigo feminino 'a(s)' (aceito pelo substantivo feminino que vem depois). Também ocorre fusão da preposição 'a' com o 'a' inicial de 'aquele', 'aquela' e 'aquilo'. O sinal gráfico (`à`) se chama acento grave.",
      "Passo 2 — O macete do masculino (resolve 80% das questões): troque a palavra feminina que está depois do 'a' por uma palavra MASCULINA de mesmo sentido. Se aparecer 'AO', há crase! Se aparecer apenas 'O' ou 'A', não há. Exemplo: 'Fui à praça' → 'Fui ao parque' (apareceu AO = crase!). 'Visitei a praça' → 'Visitei o parque' (apareceu O = sem crase!).",
      "Passo 3 — Regra das cidades e lugares (topônimos): use o verso clássico: 'Vou a, volto da → crase há! Vou a, volto de → crase para quê?' Exemplos: 'Vou à Bahia' (volto DA Bahia → tem crase); 'Vou a Imperatriz' (volto DE Imperatriz → não tem crase!). Mas se você especificar a cidade, o artigo aparece e a crase passa a existir: 'Vou à Imperatriz das águas e do desenvolvimento'.",
      "Passo 4 — Casos OBRIGATÓRIOS (além de prep. + art.): (1) locuções adverbiais femininas de tempo, modo e lugar ('à noite', 'à tarde', 'à vista', 'às vezes', 'às pressas', 'à direita'); (2) locuções prepositivas e conjuntivas femininas ('à medida que', 'à proporção que', 'à procura de', 'à espera de'); (3) horas exatas ('a aula começa às 8h', 'até as/às 18h'), exceto após as preposições 'para', 'desde', 'após' e 'entre' ('para as 8h').",
      "Passo 5 — Casos PROIBIDOS (decore todos!): (1) antes de palavra masculina ('a pé', 'a prazo', 'a serviço'); (2) antes de verbo ('a partir de', 'disposto a estudar'); (3) antes de pronomes pessoais, indefinidos ou de tratamento ('a ela', 'a todas', 'a Vossa Excelência' — salvo senhora, senhorita e dona); (4) 'a' no SINGULAR antes de palavra no PLURAL ('refiro-me a pessoas' — se virar 'às pessoas', aí há crase); (5) entre palavras repetidas ('dia a dia', 'face a face', 'cara a cara').",
      "Passo 6 — Os 3 casos FACULTATIVOS (macete 'ATÉ minha Maria'): a crase pode ou não ser usada (ambas corretas!): (1) depois da preposição 'ATÉ' ('Fui até a/à praça'); (2) antes de pronome possessivo feminino NO SINGULAR ('Obedeço a/à minha escala'); (3) antes de nome próprio feminino ('Entreguei o aviso a/à Maria').",
      "Passo 7 — Casos especiais ('casa', 'terra' e 'aquele'): com 'casa' (no sentido de próprio lar) e 'terra' (chão firme oposto a bordo), não há crase se não estiverem especificadas ('voltei a casa'); se especificadas, há crase ('voltei à casa de meus pais'). Com 'aquele/aquela/aquilo', troque por 'a este/a esta': se couber a preposição 'a', ponha o acento ('Refiro-me àquele edital' = 'a este edital')."
    ],
    examples: [
      { title: "Casos facultativos (até minha Maria)", detail: "Crase é facultativa: (1) após a preposição 'até'; (2) antes de pronome possessivo feminino singular ('à/a minha casa'); (3) antes de nome próprio feminino ('à/a Maria')." },
      { title: "Topônimos (cidades/lugares)", detail: "'Vou a, volto da → crase há! Vou a, volto de → crase para quê?' Ex.: Vou à Bahia (volto da Bahia). Vou a Imperatriz (volto de Imperatriz)." }
    ],
    summary: [
      "Troca por masculina → virou AO = tem crase.",
      "Locuções adverbiais, prepositivas e conjuntivas femininas: sempre com crase (à noite, à medida que, às vezes).",
      "Horas exatas: sempre com crase (às 8h), salvo após preposição (para as 8h, após as 8h).",
      "Singular antes de plural = PROIBIDA ('refiro-me a leis')."
    ],
    examTips: [
      "Com 'casa' e 'terra' sem especificação, NÃO há crase ('voltei a casa'); se especificadas, há crase ('voltei à casa dos meus pais').",
      "Para testar 'aquele/aquela', troque por 'a este/a esta': se couber preposição, tem crase ('àquele')."
    ],
    traps: [
      "Colocar crase em 'a partir de', 'a respeito de' ou 'a fim de' (todas proibidas — verbo ou masculina!).",
      "Colocar crase em 'Vou à Imperatriz' sem especificador — como 'volto de Imperatriz', não há crase!"
    ],
    exercises: [
      {
        question: "Assinale a alternativa em que o uso do acento grave indicativo de crase está CORRETO:",
        options: [
          "O servidor dirigiu-se à ela com respeito.",
          "A reunião começará à partir das 14 horas.",
          "À medida que revisava, consolidava o conteúdo.",
          "O documento foi entregue à diversas unidades.",
          "Voltei à Imperatriz após a formação."
        ],
        correctIndex: 2,
        explanation: "'À medida que' é locução conjuntiva proporcional feminina e recebe crase obrigatoriamente. As demais ferem proibições (pronome, verbo, singular+plural, cidade sem artigo)."
      }
    ],
    finalReview: ["Testei a troca por masculina (AO)?", "Memorizei os 5 casos proibidos?", "Decorei 'até minha Maria' (facultativos)?"],
    mindMap: {
      center: "Crase (a + a = à)",
      subtitle: "Regência + Artigo Feminino",
      branches: [
        { label: "Obrigatória", items: ["Preposição a + artigo a", "Locuções fem.: à noite, à vista", "Horas exatas: às 8h"], color: "#0B1F3A" },
        { label: "Proibida", items: ["Masculina / Verbo", "Repetidas: dia a dia", "Singular antes de plural"], color: "#8B2635" },
        { label: "Facultativa", items: ["Após 'ATÉ'", "Possessivo fem. sing.", "Nome próprio feminino"], color: "#C99A2E" },
        { label: "Cidades", items: ["Volto DA → crase HÁ", "Volto DE → crase pra quê?", "A Imperatriz (sem crase)"], color: "#1B3D6B" }
      ],
      formulaOrArticle: "Macete: troque por masculina → virou AO = crase! 'Até minha Maria' = facultativa.",
      visualSummary: "Cheque se o termo pede 'a' → cheque se o próximo aceita artigo 'a' → exclua proibições."
    }
  },
  {
    id: "pt-sintaxe",
    subjectId: "portugues",
    chapter: 10,
    title: "Sintaxe",
    durationMinutes: 45,
    priority: "Alta",
    editalSubtopics: ["Tipos de sujeito", "Predicação verbal", "Termos integrantes e acessórios", "Vozes verbais"],
    explanation: [
      "Passo 1 — Diferença entre morfologia e sintaxe: morfologia analisa a palavra sozinha (substantivo, adjetivo, verbo). Sintaxe analisa a FUNÇÃO que a palavra cumpre quando está dentro de uma oração. Pense em um ator: a pessoa (morfologia) é a mesma, mas o papel que ela faz na peça (sintaxe) pode mudar de uma frase para outra.",
      "Passo 2 — Comece sempre pelo verbo e depois ache o sujeito: toda análise sintática nasce no verbo. Pergunte 'quem?' ou 'o quê?' antes do verbo para descobrir o sujeito. Nunca procure sujeito dentro de termo com preposição. Ex.: 'Chegaram os novos equipamentos' → 'O que chegou?' → 'os novos equipamentos' (sujeito simples posposto).",
      "Passo 3 — Os 5 tipos de sujeito: (1) SIMPLES (1 núcleo: 'O guarda patrulha'); (2) COMPOSTO (2 ou mais núcleos: 'O guarda e o fiscal patrulham'); (3) OCULTO/DESINENCIAL (não aparece escrito, mas o verbo revela: 'Estudamos muito' = nós); (4) INDETERMINADO (não dá para saber quem fez: verbo na 3ª pessoa do plural sem referente ['Roubaram a bike'] ou VTI/VI/VL + SE ['Precisa-se de ajuda']); (5) INEXISTENTE/ORAÇÃO SEM SUJEITO (verbo haver=existir, fazer=tempo, fenômenos da natureza como chover).",
      "Passo 4 — Predicação verbal e complementos (termos integrantes): VERBO DE LIGAÇÃO (ser, estar, parecer, ficar, continuar, tornar-se) liga o sujeito a uma qualidade (predicativo do sujeito). VERBO TRANSITIVO DIRETO (VTD) pede objeto direto, sem preposição obrigatória. VERBO TRANSITIVO INDIRETO (VTI) pede objeto indireto, com preposição obrigatória. VERBO INTRANSITIVO (VI) tem sentido completo sozinho.",
      "Passo 5 — Termos acessórios e vocativo: adjunto adverbial indica circunstância (tempo, lugar, modo, causa, intensidade). Adjunto adnominal acompanha e especifica um substantivo. Aposto explica, resume ou enumera um termo anterior ('Imperatriz, polo regional, ...'). Vocativo é um termo independente usado para chamar alguém ('Atenção, alunos!').",
      "Passo 6 — O duelo mais cobrado: Adjunto Adnominal (AA) × Complemento Nominal (CN). Decore o método em 3 passos: (1) Se completa substantivo CONCRETO ('casa de pedra', 'livro do aluno'), é SEMPRE adjunto adnominal. (2) Se completa ADJETIVO, ADVÉRBIO ou substantivo ABSTRATO com ideia de alvo/paciente ('amor à pátria', 'medo de altura', 'útil ao povo'), é SEMPRE complemento nominal. (3) Se completa substantivo abstrato com ideia de agente/dono ('o amor de mãe' — a mãe pratica o amor), é adjunto adnominal.",
      "Passo 7 — Vozes verbais (ativa, passiva e reflexiva): na ativa, o sujeito pratica a ação ('A Guarda protegeu a praça'). Na passiva analítica, o sujeito sofre a ação e usamos auxiliar + particípio ('A praça foi protegida pela Guarda'). Atenção: só verbos VTD e VTDI aceitam voz passiva, e na conversão o TEMPO verbal deve permanecer idêntico ('protegeu' = passado → 'foi protegida' = passado)."
    ],
    examples: [
      { title: "AA × CN", detail: "'O amor de mãe' (mãe ama = agente → adjunto adnominal). 'O amor à pátria' (pátria é amada = paciente → complemento nominal)." },
      { title: "Conversão de voz", detail: "Ativa: 'A Guarda protegeu o parque.' → Passiva analítica: 'O parque foi protegido pela Guarda.'" }
    ],
    summary: [
      "Verbo de ligação (ser, estar, parecer, ficar, continuar) liga sujeito ao predicativo.",
      "Complemento nominal SEMPRE tem preposição e completa abstrato/adjetivo/advérbio.",
      "Objeto direto não tem preposição obrigatória; objeto indireto tem.",
      "Só VTD e VTDI admitem voz passiva."
    ],
    examTips: [
      "Para achar o sujeito, pergunte 'o que/quem + verbo?'. Nunca comece procurando sujeito por palavra com preposição.",
      "Na conversão da ativa para passiva, mantenha sempre o mesmo tempo verbal ('protegeu' → 'foi protegido')."
    ],
    traps: [
      "Confundir sujeito paciente ('Venderam-se casas' = sujeito é 'casas') com objeto direto.",
      "Achar que 'de' em 'copo de vidro' é complemento nominal (é adjunto adnominal — 'copo' é substantivo concreto!)."
    ],
    exercises: [
      {
        question: "Em 'A necessidade de segurança preocupa a população', o termo 'de segurança' exerce função sintática de:",
        options: ["Adjunto adnominal.", "Objeto indireto.", "Complemento nominal.", "Predicativo do sujeito.", "Aposto especificativo."],
        correctIndex: 2,
        explanation: "'Necessidade' é substantivo abstrato e 'de segurança' é o alvo/paciente dessa necessidade, com preposição obrigatória — trata-se de complemento nominal."
      }
    ],
    finalReview: ["Sei identificar os 5 tipos de sujeito?", "Domino AA × CN?", "Acerto transposição de voz ativa para passiva?"],
    mindMap: {
      center: "Sintaxe da Oração",
      subtitle: "Funções dos termos na frase",
      branches: [
        { label: "Essenciais", items: ["Sujeito (5 tipos)", "Predicado (verbal/nominal/VN)"], color: "#0B1F3A" },
        { label: "Integrantes", items: ["OD e OI", "Complemento nominal", "Agente da passiva"], color: "#C99A2E" },
        { label: "Acessórios", items: ["Adjunto adnominal", "Adjunto adverbial", "Aposto (+ Vocativo à parte)"], color: "#1B3D6B" },
        { label: "AA × CN", items: ["Concreto = sempre AA", "Adj./Adv. = sempre CN", "Abstrato: agente=AA / paciente=CN"], color: "#295287" }
      ],
      formulaOrArticle: "Regra de ouro: substantivo CONCRETO nunca tem complemento nominal!",
      visualSummary: "Ache o verbo → ache o sujeito → classifique a transitividade → mapeie complementos e acessórios."
    }
  },
  {
    id: "pt-oracoes",
    subjectId: "portugues",
    chapter: 11,
    title: "Orações coordenadas e subordinadas",
    durationMinutes: 45,
    priority: "Alta",
    editalSubtopics: ["Coordenadas (sindéticas e assindéticas)", "Subordinadas substantivas", "Adjetivas", "Adverbiais"],
    explanation: [
      "Passo 1 — Conte os verbos primeiro: cada verbo (ou locução verbal) forma uma oração. Período simples tem 1 oração. Período composto tem 2 ou mais orações. Essas orações se relacionam de duas formas: COORDENAÇÃO (uma oração tem sentido completo e independência em relação à outra) ou SUBORDINAÇÃO (uma oração depende da outra para completar seu sentido ou função).",
      "Passo 2 — Orações Coordenadas (assindéticas × sindéticas): assindética não tem conjunção ('Cheguei, estudei, revisei'). Sindética tem conjunção e possui 5 tipos fáceis (AD-AD-AL-CO-EX): Aditiva (soma: e, nem, mas também), Adversativa (oposição: mas, porém, contudo, todavia, entretanto), Alternativa (escolha: ou, ora...ora, quer...quer), Conclusiva (conclusão: logo, portanto, assim, por isso) e Explicativa (justificativa/ordem: porque, que, pois antes do verbo).",
      "Passo 3 — Atenção especial à conjunção POIS: quando aparece ANTES do verbo da oração (geralmente após ordem ou pedido), é EXPLICATIVA ('Venha logo, pois a aula começou'). Quando aparece DEPOIS do verbo e isolada entre vírgulas, equivale a 'portanto' e é CONCLUSIVA ('Você treinou muito; será, pois, aprovado').",
      "Passo 4 — Subordinadas Substantivas (o truque do ISSO): elas funcionam como um substantivo dentro da oração principal e quase sempre começam com 'que' ou 'se' (conjunções integrantes). Teste: troque toda a oração por ISSO. Ex.: 'É necessário que você revise' → 'É necessário ISSO' (função de sujeito = subjetiva). Outras funções: objetiva direta ('Espero isso'), objetiva indireta ('Preciso disso'), completiva nominal ('Tenho certeza disso'), predicativa e apositiva.",
      "Passo 5 — Subordinadas Adjetivas (pronome relativo): começam sempre com pronome relativo (que, o qual, onde, cujo, quem) e qualificam um nome anterior. Teste: troque 'que' por 'o qual / a qual'. Dividem-se em EXPLICATIVA (COM vírgula — generaliza todo o grupo) e RESTRITIVA (SEM vírgula — especifica apenas uma parte do grupo).",
      "Passo 6 — Subordinadas Adverbiais (as 9 circunstâncias — 6C + F-P-T): funcionam como um advérbio ligado ao verbo principal. Memorize todas: (1) Causal (porque, já que, visto que, como no início); (2) Consecutiva (efeito: tão/tanto/tamanho... que); (3) Condicional (se, caso, desde que); (4) Concessiva (oposição que não impede a ação: embora, ainda que, conquanto, posto que); (5) Conformativa (de acordo com: conforme, segundo, como); (6) Comparativa (como, mais... que); (7) Final (para que, a fim de que); (8) Proporcional (à medida que, à proporção que); (9) Temporal (quando, enquanto, assim que, logo que).",
      "Passo 7 — Cuidado com as trocas que a banca ama: não confunda 'à medida que' (proporcional, sempre com crase) com 'na medida em que' (causal, sem crase). Também não confunda causa (vem primeiro no tempo: 'Porque estudou, passou') com consequência (resultado: 'Estudou tanto que passou')."
    ],
    examples: [
      { title: "Consequência × Causa", detail: "'Estudou tanto QUE foi aprovado.' (consequência). 'Foi aprovado PORQUE estudou.' (causa)." },
      { title: "Explicativa × Conclusiva (POIS)", detail: "Antes do verbo = explicativa ('Corra, pois está chovendo'). Depois do verbo, entre vírgulas = conclusiva ('Estudou; será, pois, aprovado')." }
    ],
    summary: [
      "Coordenadas = independentes (AD-AD-AL-CO-EX).",
      "Substantiva = cabe 'ISSO'.",
      "Adjetiva = tem pronome relativo (o qual).",
      "Adverbial = funciona como advérbio (6C + F-P-T)."
    ],
    examTips: [
      "Atenção máxima ao 'como': no início da frase com sentido de 'porque' é causal ('Como choveu, adiamos'); em comparação é comparativa; em 'como manda a lei' é conformativa.",
      "'Posto que' em concursos clássicos é CONCESSIVA (= embora), não causal!"
    ],
    traps: [
      "Confundir 'tão... que' (consecutiva) com 'pois/já que' (causal).",
      "Marcar oração adjetiva explicativa como se fosse restritiva após retirada da vírgula."
    ],
    exercises: [
      {
        question: "Em 'O plano foi tão bem executado que zerou os incidentes na praça', a oração subordinada classifica-se como:",
        options: ["Adverbial causal.", "Adverbial consecutiva.", "Adverbial concessiva.", "Coordenada explicativa.", "Subordinada substantiva subjetiva."],
        correctIndex: 1,
        explanation: "A correlação 'tão... que' expressa o efeito/resultado da execução — oração subordinada adverbial consecutiva."
      }
    ],
    finalReview: ["Memorizei as 5 coordenadas sindéticas?", "Sei o teste do ISSO para substantivas?", "Domino as 9 adverbiais?"],
    mindMap: {
      center: "Período Composto",
      subtitle: "Coordenação e Subordinação",
      branches: [
        { label: "Coordenadas (5)", items: ["Aditiva (e, nem)", "Adversativa (mas, porém)", "Alternativa (ou)", "Conclusiva (logo, portanto)", "Explicativa (pois, porque)"], color: "#0B1F3A" },
        { label: "Sub. Substantivas", items: ["Cabe 'ISSO'", "Conj. integrante que/se", "Subjetiva, OD, OI, CN..."], color: "#C99A2E" },
        { label: "Sub. Adjetivas", items: ["Pronome relativo", "Com vírgula = explicativa", "Sem vírgula = restritiva"], color: "#1B3D6B" },
        { label: "Sub. Adverbiais (9)", items: ["6C: causa, conseq, cond, conc, conf, comp", "F: finalidade", "P: proporção / T: tempo"], color: "#295287" }
      ],
      formulaOrArticle: "POIS antes do verbo = explicativa | POIS após verbo (entre vírgulas) = conclusiva (= portanto).",
      visualSummary: "Conte os verbos → veja o conectivo → teste 'ISSO' ou 'O QUAL' → classifique a relação lógica."
    }
  }
];
