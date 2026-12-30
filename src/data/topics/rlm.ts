import type { Topic } from "../../types";

export const RLM_TOPICS: Topic[] = [
  {
    id: "rlm-operacoes",
    subjectId: "rlm",
    chapter: 1,
    title: "Operações básicas",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Números inteiros e racionais", "Expressões numéricas", "MMC e MDC", "Frações e decimais"],
    explanation: [
      "Passo 1 — Comece pela ordem obrigatória das contas (PEMDAS): quando uma expressão mistura vários sinais, você NÃO pode resolver na ordem em que lê! Siga sempre a hierarquia: (1) Símbolos de agrupamento: primeiro parênteses ( ), depois colchetes [ ], por fim chaves { }; (2) Potências e raízes; (3) Multiplicação × e Divisão ÷ (na ordem em que aparecerem, da esquerda para a direita); (4) Soma + e Subtração −.",
      "Passo 2 — Jogo de sinais (para nunca mais errar): na MULTIPLICAÇÃO e DIVISÃO, sinais IGUAIS dão positivo (+) e sinais DIFERENTES dão negativo (−). Ex.: (−3) × (−4) = +12; (−10) ÷ (+2) = −5. Já na SOMA e SUBTRAÇÃO, pense em dinheiro: (+) é saldo que você tem; (−) é dívida. Ex.: −8 + 5 = −3 (devia 8, pagou 5, ainda deve 3).",
      "Passo 3 — Frações sem sofrimento: a fração a/b representa 'a partes de um total dividido em b'. Para SOMAR ou SUBTRAIR frações com denominadores diferentes, tire o MMC dos de baixo, divida pelo de baixo e multiplique pelo de cima. Para MULTIPLICAR, multiplique linha reta (cima × cima, baixo × baixo). Para DIVIDIR, copie a primeira fração e multiplique pelo INVERSO da segunda!",
      "Passo 4 — Números decimais (vírgula): para somar e subtrair decimais, coloque VÍRGULA embaixo de VÍRGULA (preenchendo zeros à direita se precisar). Para multiplicar, ignore a vírgula, faça a conta normal e no final conte o total de casas decimais dos dois números. Para dividir, iguale as casas decimais com zeros, corte as vírgulas e divida normalmente.",
      "Passo 5 — Como reconhecer MMC na prova: MMC (Mínimo Múltiplo Comum) resolve problemas que falam de ENCONTRO no tempo, repetição de ciclos, ônibus/rondas/semáforos que saem juntos e voltam a coincidir. Como calcular: fatore os números simultaneamente por primos (2, 3, 5, 7...) até chegar em (1, 1) e multiplique todos os fatores.",
      "Passo 6 — Como reconhecer MDC na prova: MDC (Máximo Divisor Comum) resolve problemas que pedem para DIVIDIR, repartir ou cortar quantidades diferentes em partes IGUAIS do MAIOR tamanho possível, sem sobrar nada (ex.: montar kits de equipamentos ou cortar cordas). Fatore juntos e multiplique APENAS os fatores que dividiram todos os números ao mesmo tempo!",
      "Dica de prova: lembre da propriedade de ouro para dois números A e B: MMC(A,B) × MDC(A,B) = A × B. Isso economiza minutos preciosos em questões algébricas."
    ],
    examples: [
      { title: "Problema de MMC", detail: "Ronda A passa a cada 12 min; Ronda B a cada 18 min. MMC(12,18) = 36 min até se reencontrarem." },
      { title: "Problema de MDC", detail: "Dividir 24 coletes e 36 lanternas no maior número de kits iguais: MDC(24,36) = 12 kits (2 coletes e 3 lanternas cada)." }
    ],
    summary: [
      "Ordem: ( ) → potências/raízes → × e ÷ → + e −.",
      "Divisão de frações: mantém a 1ª × inverte a 2ª.",
      "MMC = encontros, simultaneidade, ciclos.",
      "MDC = repartir em partes iguais do maior tamanho possível."
    ],
    examTips: ["Na multiplicação/divisão de sinais: iguais dá (+), diferentes dá (−)."],
    traps: ["Somar antes de multiplicar em expressões como 5 + 3 × 2 (o correto é 5 + 6 = 11, nunca 16!)."],
    exercises: [
      {
        question: "Duas equipes de patrulhamento saem da base às 8h. A equipe A retorna a cada 15 min e a equipe B a cada 20 min. A que horas sairão juntas novamente?",
        options: ["8h35", "8h45", "9h00", "9h15", "9h20"],
        correctIndex: 2,
        explanation: "MMC(15, 20) = 60 minutos. 8h00 + 60 min = 9h00."
      }
    ],
    finalReview: ["Sei distinguir problema de MMC e MDC?", "Acerto operações com frações e sinais?"],
    mindMap: {
      center: "Operações Básicas",
      subtitle: "Base de todos os cálculos",
      branches: [
        { label: "Hierarquia", items: ["Parênteses / Colchetes", "Potência e Raiz", "× e ÷ (esq → dir)", "+ e −"], color: "#0B1F3A" },
        { label: "MMC", items: ["Ideia de encontro", "Ciclos simultâneos", "Múltiplo comum"], color: "#C99A2E" },
        { label: "MDC", items: ["Dividir sem sobrar", "Maior tamanho possível", "Divisor comum"], color: "#1B3D6B" },
        { label: "Frações", items: ["+/−: MMC", "×: linha reta", "÷: inverte a 2ª"], color: "#295287" }
      ],
      visualSummary: "Encontro = MMC | Divisão máxima igual = MDC."
    }
  },
  {
    id: "rlm-porcentagem",
    subjectId: "rlm",
    chapter: 2,
    title: "Porcentagem",
    durationMinutes: 35,
    priority: "Essencial",
    editalSubtopics: ["Cálculo direto", "Aumentos e descontos", "Fator multiplicativo", "Variações sucessivas"],
    explanation: [
      "Passo 1 — O que significa porcentagem: 'por cento' significa literalmente 'dividido por 100'. Assim, 25% = 25/100 = 0,25 = 1/4. Toda porcentagem pode ser escrita em três formatos equivalentes: percentual (20%), fração (20/100 = 1/5) ou decimal (0,20). Saber alternar entre eles deixa você muito mais rápido.",
      "Passo 2 — Cálculo mental rápido (economiza muito tempo): para achar 10% de qualquer número, ande uma casa com a vírgula para a esquerda (10% de 340 = 34). Para achar 1%, ande duas casas (1% de 340 = 3,4). A partir disso você monta qualquer valor: 5% é metade de 10%; 15% = 10% + 5%; 20% = dobro de 10%; 50% = metade; 25% = metade da metade.",
      "Passo 3 — Como calcular 'quanto % A é de B': monte a fração (PARTE / TODO) e multiplique por 100. Exemplo: 'Em 40 questões, acertei 30. Qual foi meu percentual?' → 30/40 = 0,75 → 0,75 × 100 = 75%. Dica: o valor que vem depois de 'de' ou 'em relação a' sempre vai no denominador (embaixo).",
      "Passo 4 — O segredo dos concursos: FATOR MULTIPLICATIVO. Em vez de fazer duas contas (achar o desconto e depois subtrair), faça em UMA linha! Para AUMENTAR p%, multiplique por (1 + p/100). Ex.: aumentar 20% → × 1,20; aumentar 8% → × 1,08. Para DESCONTAR p%, multiplique por (1 − p/100). Ex.: descontar 15% → × 0,85; descontar 30% → × 0,70.",
      "Passo 5 — Como voltar ao valor original (muito cobrado!): se um produto já subiu 25% e hoje custa R$ 250, NUNCA tire 25% de 250! Faça a operação inversa do fator: Valor inicial × 1,25 = 250 → Valor inicial = 250 ÷ 1,25 = R$ 200.",
      "Passo 6 — Aumentos e descontos SUCESSIVOS (pegadinha clássica!): NUNCA some nem subtraia porcentagens seguidas! Sempre MULTIPLIQUE os fatores decimais. Exemplo 1: dois aumentos de 20% → 1,20 × 1,20 = 1,44 (aumento real de 44%, e não 40%!). Exemplo 2: aumento de 10% seguido de desconto de 10% → 1,10 × 0,90 = 0,99 (queda real de 1%!).",
      "Dica de prova: sempre que uma questão não informar o valor inicial (ex.: 'um salário sofreu aumento de X% e depois queda de Y%'), invente o valor inicial igual a 100! As contas saem quase instantâneas."
    ],
    examples: [
      { title: "Aumento + Desconto igual", detail: "R$ 100 + 20% = R$ 120. Depois R$ 120 − 20% (R$ 24) = R$ 96 (prejuízo de 4%!)." },
      { title: "Descobrir valor original", detail: "Se após aumento de 25% um item custa R$ 250, o original é 250 ÷ 1,25 = R$ 200." }
    ],
    summary: [
      "x% de N = (x / 100) × N.",
      "Aumento de p% → × (1 + p/100).",
      "Desconto de p% → × (1 − p/100).",
      "Sucessivos: multiplique sempre os fatores."
    ],
    examTips: ["Aumentar 10% e descontar 10% nunca volta ao valor inicial (sempre reduz!)."],
    traps: ["Somar 20% + 20% = 40% em aumentos sucessivos (o certo é 1,20 × 1,20 = 1,44 → 44%!)."],
    exercises: [
      {
        question: "Um equipamento recebeu dois aumentos sucessivos de 10%. O aumento total acumulado em relação ao preço inicial foi de:",
        options: ["20%", "21%", "22%", "19%", "110%"],
        correctIndex: 1,
        explanation: "1,10 × 1,10 = 1,21, o que corresponde a aumento acumulado de 21%."
      }
    ],
    finalReview: ["Domino fator multiplicativo?", "Não somo taxas sucessivas?"],
    mindMap: {
      center: "Porcentagem",
      subtitle: "Fatores e variações sucessivas",
      branches: [
        { label: "Cálculo rápido", items: ["10% = ÷ 10", "1% = ÷ 100", "25% = ÷ 4"], color: "#0B1F3A" },
        { label: "Fator aumento", items: ["+20% → × 1,20", "+5% → × 1,05", "+100% → × 2,00"], color: "#C99A2E" },
        { label: "Fator desconto", items: ["−15% → × 0,85", "−30% → × 0,70", "−5% → × 0,95"], color: "#1B3D6B" },
        { label: "Sucessivos", items: ["Multiplica fatores!", "+10% e −10% = −1%"], color: "#8B2635" }
      ],
      formulaOrArticle: "Valor final = Valor inicial × F₁ × F₂",
      visualSummary: "Converta cada percentual em fator decimal e multiplique em cadeia."
    }
  },
  {
    id: "rlm-regra-tres",
    subjectId: "rlm",
    chapter: 3,
    title: "Regra de três",
    durationMinutes: 35,
    priority: "Essencial",
    editalSubtopics: ["Grandezas diretamente proporcionais", "Grandezas inversamente proporcionais", "Regra de três composta"],
    explanation: [
      "Passo 1 — O que é regra de três: é um método prático para descobrir um valor desconhecido (X) quando já conhecemos a relação proporcional entre grandezas (ex.: tempo, distância, quantidade de agentes, litros de combustível, dias de serviço). Comece sempre organizando uma tabela simples com uma coluna para cada grandeza e alinhando as MESMAS unidades (horas com horas, km com km).",
      "Passo 2 — A pergunta obrigatória antes de calcular: NUNCA multiplique cruzado no automático! Coloque o dedo na grandeza que tem o X e pergunte: 'Se eu DOBRAR a outra grandeza, o que acontece com o resultado?' Essa única pergunta decide se você acerta ou erra a questão.",
      "Passo 3 — Grandeza DIRETAMENTE proporcional (↑↑ ou ↓↓): quando uma sobe e a outra também sobe na mesma proporção (ex.: mais horas de ronda → mais km percorridos; mais agentes → mais boletins atendidos). Nesse caso, monte a fração normal e MULTIPLIQUE CRUZADO (em X).",
      "Passo 4 — Grandeza INVERSAMENTE proporcional (↑↓): quando uma sobe e a outra DESCE na mesma proporção (ex.: mais velocidade → MENOS tempo de viagem; mais agentes trabalhando → MENOS dias para concluir a missão; mais torneiras → MENOS horas para encher a caixa). Nesse caso, NÃO multiplique cruzado: multiplique EM LINHA RETA (horizontal)!",
      "Passo 5 — Regra de três COMPOSTA (3 ou mais grandezas): use o método clássico de comparação individual. (1) Deixe a fração da coluna do X isolada antes do '='. (2) Compare CADA uma das outras colunas separadamente com a coluna do X (fingindo que as demais estão paradas). (3) Se for direta, copie como está; se for inversa, INVERTA a fração. (4) Multiplique todas as frações do lado direito e resolva o X.",
      "Passo 6 — Atalho Processo × Produto (muito rápido!): separe as colunas que FAZEM o trabalho (agentes, máquinas, dias, horas/dia, eficiência) das colunas que são o PRODUTO/RESULTADO (obra, metros, processos, área). Multiplique o processo da 1ª linha × produto da 2ª linha = processo da 2ª linha × produto da 1ª linha!",
      "Dica de prova: simplifique sempre os números antes de multiplicar (dividindo em cima e em baixo por 2, 5, 10...). Contas pequenas reduzem drasticamente o erro por distração na hora da prova."
    ],
    examples: [
      { title: "Inversa clássica", detail: "6 agentes concluem uma inspeção em 10 dias. 12 agentes (o dobro) concluem em 5 dias (metade): 6×10 = 12×x → x=5." },
      { title: "Direta clássica", detail: "4 viaturas consomem 80 L. 6 viaturas consomem: 4x = 480 → x = 120 L." }
    ],
    summary: [
      "Direta (↑↑): multiplica cruzado.",
      "Inversa (↑↓): multiplica reto (em linha).",
      "Mais trabalhadores / maior velocidade → MENOS tempo (inversa!).",
      "Composta: compare cada grandeza individualmente com a coluna do X."
    ],
    examTips: ["Confira se todas as unidades estão compatíveis (converta horas em minutos, km em metros)."],
    traps: ["Multiplicar cruzado automaticamente em problemas de tempo × operários ou velocidade × tempo."],
    exercises: [
      {
        question: "A 60 km/h, uma viatura percorre um trecho em 4 horas. Se mantiver velocidade constante de 80 km/h, fará o mesmo trecho em:",
        options: ["2h30", "3h00", "3h20", "5h20", "2h00"],
        correctIndex: 1,
        explanation: "Velocidade e tempo são inversamente proporcionais: 60 × 4 = 80 × t → t = 240/80 = 3 horas."
      }
    ],
    finalReview: ["Sempre checo se é direta ou inversa?", "Sei alinhar unidades antes de calcular?"],
    mindMap: {
      center: "Regra de Três",
      subtitle: "Simples e composta sem erro",
      branches: [
        { label: "Direta (↑↑)", items: ["Mais horas → mais km", "Multiplica cruzado"], color: "#0B1F3A" },
        { label: "Inversa (↑↓)", items: ["Mais agentes → menos dias", "Mais vel. → menos tempo", "Multiplica em linha"], color: "#C99A2E" },
        { label: "Composta", items: ["Fixe coluna do X", "Compare uma a uma", "Inverta só as inversas"], color: "#1B3D6B" },
        { label: "Cuidado", items: ["Mesma unidade!", "1h = 60 min"], color: "#8B2635" }
      ],
      visualSummary: "Pergunte sempre: 'dobrando A, o que acontece com B?' antes de fazer qualquer conta."
    }
  },
  {
    id: "rlm-razao",
    subjectId: "rlm",
    chapter: 4,
    title: "Razão e proporção",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Razão a/b", "Divisão diretamente proporcional", "Divisão inversamente proporcional", "Escalas"],
    explanation: [
      "Passo 1 — O que é razão: razão é simplesmente uma divisão entre dois números na ordem em que o texto cita: 'a razão entre A e B' é A/B (com B ≠ 0). Exemplo: se há 12 homens e 18 mulheres, a razão entre homens e mulheres é 12/18 = 2/3 (a cada 2 homens, há 3 mulheres). Cuidado: a ordem importa! Mulheres para homens seria 3/2.",
      "Passo 2 — O que é proporção: proporção é a igualdade entre duas razões (a/b = c/d). Vale sempre a propriedade fundamental: 'o produto dos meios é igual ao produto dos extremos', isto é, a × d = b × c (multiplicação cruzada).",
      "Passo 3 — O método da constante K (resolve 90% das questões!): sempre que o texto disser 'dividir em partes diretamente proporcionais a 2, 3 e 5' ou 'a razão é 3 para 5 e o total é 40', coloque a letra K ao lado de cada número! Exemplo: 2k + 3k + 5k = total → 10k = total → ache o valor de K → multiplique K por cada número para achar cada parte.",
      "Passo 4 — Divisão INVERSAMENTE proporcional: se pedir dividir um valor inversamente proporcional a (2, 3 e 6), você inverte os números: k/2 + k/3 + k/6 = Total! Tire o MMC (no caso, 6), some as frações e descubra K. Quem tem o menor número recebe a MAIOR parte!",
      "Passo 5 — Escalas cartográficas (muito cobrado com Geografia): escala é a razão entre a medida no mapa (d) e a medida real (D), SEMPRE NA MESMA UNIDADE: E = d / D. Exemplo: escala 1:100.000 significa que 1 cm no mapa equivale a 100.000 cm no mundo real.",
      "Passo 6 — Conversão relâmpago de unidades: memorize a escada (km → hm → dam → m → dm → cm → mm). De km para cm você anda 5 casas à direita (multiplica por 100.000). De cm para km você CORTA 5 ZEROS! Logo, 1:50.000 significa 1 cm = 0,5 km (500 metros); 1:250.000 significa 1 cm = 2,5 km.",
      "Dica de prova: em questões de razão envolvendo áreas ou volumes de figuras semelhantes, lembre que a razão das áreas é o quadrado da razão linear (k²) e a dos volumes é o cubo (k³)."
    ],
    examples: [
      { title: "Divisão com K", detail: "Razão homens/mulheres = 3/5 com total de 40 pessoas: 3k + 5k = 40 → k=5 → 15 homens e 25 mulheres." },
      { title: "Escala", detail: "Mapa 1:50.000, distância de 4 cm → real = 200.000 cm = 2 km." }
    ],
    summary: [
      "Use a constante K em toda divisão proporcional!",
      "Produto dos extremos = produto dos meios.",
      "1 km = 100.000 cm (corte 5 zeros para transformar cm em km!).",
      "Divisão inversa a (a, b): some 1/a + 1/b."
    ],
    examTips: ["Ao ler 'na razão de A para B', respeite a ordem: A vai no numerador e B no denominador."],
    traps: ["Esquecer de converter cm para km em questões de escala."],
    exercises: [
      {
        question: "Em um pelotão de 48 agentes, a razão entre novatos e veteranos é de 3 para 5. Quantos veteranos há no pelotão?",
        options: ["18", "24", "30", "32", "36"],
        correctIndex: 2,
        explanation: "3k + 5k = 48 → 8k = 48 → k = 6. Veteranos = 5k = 30."
      }
    ],
    finalReview: ["Sei usar o método da constante K?", "Lembro que 1 km = 100.000 cm?"],
    mindMap: {
      center: "Razão e Proporção",
      subtitle: "Método K e Escalas",
      branches: [
        { label: "Razão", items: ["Quociente a / b", "Ordem importa!"], color: "#0B1F3A" },
        { label: "Proporção", items: ["a/b = c/d", "a·d = b·c"], color: "#C99A2E" },
        { label: "Divisão com K", items: ["Soma partes = Total", "Ache K", "Multiplique cada parte"], color: "#1B3D6B" },
        { label: "Escala", items: ["E = mapa / real", "1 km = 100.000 cm"], color: "#295287" }
      ],
      formulaOrArticle: "100.000 cm = 1.000 m = 1 km",
      visualSummary: "Sempre transforme razões em partes 'k' para resolver em segundos."
    }
  },
  {
    id: "rlm-media",
    subjectId: "rlm",
    chapter: 5,
    title: "Média",
    durationMinutes: 25,
    priority: "Alta",
    editalSubtopics: ["Média aritmética simples", "Média ponderada", "Mediana", "Moda"],
    explanation: [
      "Passo 1 — O que é média aritmética simples: é o valor que equilibra todos os dados como se todos fossem iguais. Fórmula: Média = (Soma de todos os valores) ÷ (Quantidade de valores). Exemplo: notas 6, 7 e 8 → soma 21 ÷ 3 = média 7.",
      "Passo 2 — O truque mágico da SOMA: em concursos, quase toda questão fornece a média e pede um novo valor que entrou ou saiu. Transforme imediatamente em SOMA: SOMA = MÉDIA × QUANTIDADE! Exemplo: '5 alunos têm média 8' → você já sabe que a soma das 5 notas é 5 × 8 = 40. Se entrou um 6º aluno com nota 2, a nova soma é 42 e a nova média é 42 ÷ 6 = 7.",
      "Passo 3 — Média aritmética ponderada (quando há pesos): usada quando cada item tem um peso/importância diferente (ex.: prova com peso 2 e outra com peso 3, ou frequência de funcionários com o mesmo salário). Fórmula: multiplique cada valor pelo seu peso, some tudo e divida pela SOMA DOS PESOS — nunca divida pela quantidade de matérias!",
      "Passo 4 — Entenda a Moda (Mo): moda é o valor que MAIS SE REPETE em um conjunto (lembre da palavra 'na moda' = o que mais aparece). Um conjunto pode ser unimodal (1 moda), bimodal (2 modas) ou amodal (nenhum valor se repete).",
      "Passo 5 — Entenda a Mediana (Md): mediana é o valor exatamente do MEIO da lista. REGRA DE OURO: você precisa OBRIGATORIAMENTE colocar os números em ordem crescente (ou decrescente) antes de achar o meio! Se a quantidade de dados for ÍMPAR, a mediana é o termo central exato. Se for PAR, a mediana é a média aritmética dos DOIS termos centrais.",
      "Passo 6 — Diferença prática em prova: valores extremos (muito altos ou muito baixos, chamados outliers) puxam muito a MÉDIA para cima ou para baixo, mas quase não alteram a MEDIANA. Por isso, a mediana é usada para medir renda típica sem distorção.",
      "Dica de prova: em toda questão que diz 'a média de N valores é M', a primeira linha do seu rascunho deve ser: 'Soma = N × M'."
    ],
    examples: [
      { title: "Truque da soma", detail: "A média de 4 notas é 7 (soma = 28). Com uma 5ª nota igual a 10, a nova soma é 38 e a nova média é 38/5 = 7,6." },
      { title: "Mediana", detail: "Em {2, 9, 4, 7}, ordene primeiro: {2, 4, 7, 9}. Mediana = (4+7)/2 = 5,5." }
    ],
    summary: [
      "Soma = Média × Quantidade.",
      "Ponderada = Σ(valor × peso) ÷ Σ(pesos).",
      "Moda = mais frequente.",
      "Mediana = meio da lista ORDENADA."
    ],
    examTips: ["Na média ponderada, nunca divida pela quantidade de disciplinas — divida sempre pela soma dos pesos!"],
    traps: ["Calcular mediana sem colocar os números em ordem crescente antes."],
    exercises: [
      {
        question: "A média das idades de 5 candidatos é 26 anos. Entrou um 6º candidato com 32 anos. Qual é a nova média do grupo?",
        options: ["26,5", "27", "28", "29", "27,5"],
        correctIndex: 1,
        explanation: "Soma inicial = 5 × 26 = 130. Nova soma = 130 + 32 = 162. Nova média = 162 ÷ 6 = 27 anos."
      }
    ],
    finalReview: ["Uso Soma = Média × Qtd?", "Ordeno antes de tirar a mediana?"],
    mindMap: {
      center: "Médias e Estatística",
      subtitle: "Simples, ponderada, moda e mediana",
      branches: [
        { label: "Simples", items: ["Soma ÷ quantidade", "Soma = Média × Qtd"], color: "#0B1F3A" },
        { label: "Ponderada", items: ["Σ(valor × peso)", "÷ Σ(pesos)"], color: "#C99A2E" },
        { label: "Mediana", items: ["ORDENE primeiro!", "Ímpar: central", "Par: média dos 2 centrais"], color: "#1B3D6B" },
        { label: "Moda", items: ["Valor que mais repete", "Pode ser amodal/bimodal"], color: "#295287" }
      ],
      visualSummary: "Média envolve soma total; mediana exige ordem; moda é frequência."
    }
  },
  {
    id: "rlm-probabilidade",
    subjectId: "rlm",
    chapter: 6,
    title: "Probabilidade",
    durationMinutes: 35,
    priority: "Alta",
    editalSubtopics: ["Casos favoráveis / possíveis", "Evento complementar", "Regra do E (multiplicação)", "Regra do OU (soma)"],
    explanation: [
      "Passo 1 — O que é probabilidade (sem complicar): probabilidade mede a chance matemática de um evento acontecer. Fórmula base: P(A) = (Número de casos favoráveis — o que eu quero) ÷ (Número de casos possíveis — tudo o que pode acontecer). O resultado sempre fica entre 0 (impossível, 0%) e 1 (certeza absoluta, 100%).",
      "Passo 2 — Conheça os espaços amostrais clássicos: moeda (2 faces: cara/coroa); 2 moedas (4 resultados: KK, KC, CK, CC); 1 dado (6 faces: 1 a 6); 2 dados (6 × 6 = 36 resultados possíveis!); baralho comum (52 cartas: 4 naipes de 13 cartas cada — 2 naipes vermelhos e 2 pretos).",
      "Passo 3 — A regra do 'E' (eventos em sequência ou simultâneos): quando a questão pede que aconteça o evento A E depois o evento B, você MULTIPLICA as probabilidades: P(A e B) = P(A) × P(B). Atenção máxima à palavra 'reposição'!",
      "Passo 4 — Com reposição × Sem reposição: se você tira uma bola e devolve à urna (COM reposição), o total não muda na 2ª tentativa. Se você NÃO devolve (SEM reposição), diminua 1 do total (denominador) — e diminua 1 do numerador se a 2ª bola for da mesma cor!",
      "Passo 5 — A regra do 'OU' (união): quando a questão pede que ocorra A OU B, você SOMA as probabilidades — mas precisa SUBTRAIR a interseção (os casos que servem para A e B ao mesmo tempo) para não contar em dobro! Fórmula: P(A ou B) = P(A) + P(B) − P(A e B).",
      "Passo 6 — O atalho genial do evento complementar ('pelo menos um'): sempre que o enunciado pedir a chance de ocorrer 'pelo menos um' (ex.: pelo menos uma cara, pelo menos uma mulher, pelo menos um acerto), não calcule todos os casos! Faça o contrário: P(pelo menos 1) = 1 − P(nenhum). Ex.: 1 − P(todos errarem).",
      "Dica de prova: simplifique as frações antes de multiplicar e verifique se a alternativa está em fração irredutível, número decimal (ex.: 0,25) ou porcentagem (25%)."
    ],
    examples: [
      { title: "Sem reposição", detail: "Urna com 3 bolas azuis e 2 brancas (total 5). Tirar 2 azuis sem reposição: (3/5) × (2/4) = 6/20 = 30%." },
      { title: "Pelo menos uma cara", detail: "Em 2 moedas: 1 − P(coroa e coroa) = 1 − (1/2 × 1/2) = 3/4 = 75%." }
    ],
    summary: [
      "P = O que eu quero ÷ Tudo que pode acontecer.",
      "E = Multiplica | OU = Soma (− interseção).",
      "P(pelo menos 1) = 1 − P(nenhum).",
      "Sem reposição: diminua 1 do total na 2ª retirada."
    ],
    examTips: ["Leia devagar se a questão diz 'com reposição' ou 'sem reposição'."],
    traps: ["Esquecer de subtrair a interseção em P(A ou B) quando A e B podem ocorrer juntos."],
    exercises: [
      {
        question: "Ao lançar um dado comum de 6 faces, qual é a probabilidade de sair um número par OU maior que 4?",
        options: ["1/2", "2/3", "5/6", "1/3", "1/6"],
        correctIndex: 1,
        explanation: "Pares: {2,4,6}. Maiores que 4: {5,6}. União: {2,4,5,6} = 4 casos em 6 = 4/6 = 2/3."
      }
    ],
    finalReview: ["Uso 'E' = × e 'OU' = +?", "Lembro de P(pelo menos 1) = 1 − P(nenhum)?"],
    mindMap: {
      center: "Probabilidade",
      subtitle: "Chances e eventos compostos",
      branches: [
        { label: "Fórmula base", items: ["Favoráveis / Possíveis", "0 ≤ P ≤ 1 (0% a 100%)"], color: "#0B1F3A" },
        { label: "Regra do E", items: ["MULTIPLICA", "Atenção à reposição!"], color: "#C99A2E" },
        { label: "Regra do OU", items: ["SOMA", "− Interseção (A e B)"], color: "#1B3D6B" },
        { label: "Complementar", items: ["P(≥1) = 1 − P(0)", "Atalho mais rápido"], color: "#8B2635" }
      ],
      visualSummary: "Defina o espaço amostral, cheque reposição e aplique E (×) ou OU (+)."
    }
  },
  {
    id: "rlm-conjuntos",
    subjectId: "rlm",
    chapter: 7,
    title: "Conjuntos",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["União, interseção e diferença", "Diagrama de Venn", "Problemas de pesquisa"],
    explanation: [
      "Passo 1 — O que é um conjunto: é uma coleção de elementos com uma característica comum (ex.: candidatos que estudam Direito). As operações principais que caem em prova são: UNIÃO (A ∪ B = quem está em A, em B ou em ambos — ideia de OU); INTERSEÇÃO (A ∩ B = quem está nos DOIS ao mesmo tempo — ideia de E); e DIFERENÇA (A − B = quem está SOMENTE em A).",
      "Passo 2 — O método infalível do Diagrama de Venn (desenhe círculos!): quase toda questão de conjuntos é uma pesquisa ('em uma turma de 100 pessoas, 60 gostam de A, 50 gostam de B...'). Desenhe dois (ou três) círculos cruzados dentro de um retângulo (o universo Total).",
      "Passo 3 — Ordem OBRIGATÓRIA de preenchimento (nunca inverta!): (1) Comece SEMPRE pelo miolo — a INTERSEÇÃO (quem faz os 3 ou os 2 ao mesmo tempo); (2) Subtraia esse valor dos totais individuais para descobrir quem faz 'APENAS A' e 'APENAS B'; (3) Escreva fora dos círculos quem não faz 'NENHUM'; (4) Some todas as regiões separadas e iguale ao Total geral.",
      "Passo 4 — Atenção à pegadinha de linguagem ('A' × 'apenas A'): dizer '50 estudam Português' inclui quem estuda Português E outra matéria! Já dizer '50 estudam APENAS Português' significa o pedaço exclusivo da esquerda, sem o meio. Ler essa única palavra errada muda toda a resposta.",
      "Passo 5 — Fórmula rápida para 2 conjuntos: se preferir álgebra, use o Princípio da Inclusão-Exclusão: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Lembre que Total Geral = n(A ∪ B) + n(Nenhum). Se a questão não der a interseção, chame o meio de X e monte a equação!",
      "Passo 6 — Número de subconjuntos (conjunto das partes): se um conjunto tem n elementos (ex.: {a, b, c}, n = 3), o total de subconjuntos que podem ser formados (incluindo o vazio e o próprio conjunto) é sempre 2ⁿ (no exemplo, 2³ = 8 subconjuntos).",
      "Dica de prova: depois de preencher o diagrama, faça a prova real somando todas as regiões visíveis. Se a soma bater exatamente com o Total do enunciado, seu gabarito está garantido!"
    ],
    examples: [
      { title: "Pesquisa rápida", detail: "100 alunos: 60 estudam PT, 50 INF, 20 os dois. Somente PT = 40; Somente INF = 30; Ambos = 20. Total que estuda algo = 90. Nenhum = 10." }
    ],
    summary: [
      "Comece SEMPRE preenchendo o miolo (interseção).",
      "'Apenas A' ≠ 'A' (A inclui a interseção).",
      "Total = (Só A) + (Só B) + (Ambos) + (Nenhum).",
      "Subconjuntos de um conjunto com n elementos = 2ⁿ."
    ],
    examTips: ["Se o enunciado não der o valor de 'ambos', chame-o de X e monte a equação igual ao total."],
    traps: ["Somar os valores brutos de A e B sem descontar a interseção (conta as pessoas duas vezes!)."],
    exercises: [
      {
        question: "Em um grupo de 80 alunos, 50 estudam Direito, 40 estudam Português e 10 não estudam nenhum dos dois. Quantos estudam AMBAS as matérias?",
        options: ["10", "15", "20", "25", "30"],
        correctIndex: 2,
        explanation: "Total que estuda pelo menos uma = 80 − 10 = 70. Ambos = 50 + 40 − 70 = 20."
      }
    ],
    finalReview: ["Sempre começo pelo meio do diagrama?", "Diferencio 'A' de 'apenas A'?"],
    mindMap: {
      center: "Teoria dos Conjuntos",
      subtitle: "Diagrama de Venn e inclusões",
      branches: [
        { label: "Operações", items: ["União (∪): OU", "Interseção (∩): E", "Diferença (−): SÓ A"], color: "#0B1F3A" },
        { label: "Método infalível", items: ["1º preencha o meio", "2º subtraia os lados", "3º some + nenhum = total"], color: "#C99A2E" },
        { label: "Fórmula", items: ["n(A∪B)=n(A)+n(B)−n(A∩B)", "Subconjuntos = 2ⁿ"], color: "#1B3D6B" }
      ],
      visualSummary: "Nunca some A e B direto sem retirar quem está na interseção."
    }
  },
  {
    id: "rlm-combinatoria",
    subjectId: "rlm",
    chapter: 8,
    title: "Análise combinatória",
    durationMinutes: 40,
    priority: "Média",
    editalSubtopics: ["Princípio Fundamental da Contagem", "Permutação", "Arranjo × Combinação"],
    explanation: [
      "Passo 1 — Princípio Fundamental da Contagem (PFC — método dos tracinhos): é a base de toda combinatória! Quando você precisa tomar várias decisões independentes em sequência (ex.: escolher 1 camisa E 1 calça E 1 sapato, ou montar uma senha), desenhe um tracinho para cada escolha, anote quantas opções existem em cada um e MULTIPLIQUE tudo. Se for 'OU' (casos separados), SOME os resultados.",
      "Passo 2 — Entenda o Fatorial (n!): significa multiplicar um número por todos os inteiros positivos menores que ele até chegar em 1. Ex.: 5! = 5 × 4 × 3 × 2 × 1 = 120. Grave os mais usados: 0! = 1 | 1! = 1 | 2! = 2 | 3! = 6 | 4! = 24 | 5! = 120 | 6! = 720.",
      "Passo 3 — A pergunta mágica que separa ARRANJO de COMBINAÇÃO: sempre que for escolher um subgrupo menor (p) dentro de um total maior (n), pegue dois nomes de exemplo (ex.: João e Maria) e inverta a ordem (Maria e João). Pergunte: 'isso criou um grupo DIFERENTE?'",
      "Passo 4 — Se a ordem IMPORTA → ARRANJO (use tracinhos!): acontece em pódios (1º, 2º e 3º lugar), cargos diferentes (presidente e vice), senhas, placas e filas. João chefe + Maria vice é DIFERENTE de Maria chefe + João vice! Basta fazer p tracinhos e multiplicar decrescendo a partir de n.",
      "Passo 5 — Se a ordem NÃO importa → COMBINAÇÃO (divida por p!): acontece em duplas, comissões, equipes sem cargos diferentes, aperto de mãos e salada de frutas. A dupla (João, Maria) é a MESMA dupla (Maria, João)! Macete rápido: faça os tracinhos no numerador e divida por p! embaixo. Ex.: C(6,2) = (6 × 5) ÷ (2 × 1) = 15.",
      "Passo 6 — Permutação e Anagramas: quando você usa TODOS os elementos disponíveis apenas trocando a ordem de lugar (fila com todos ou anagrama de palavra), use Permutação: Pₙ = n!. Se houver letras REPETIDAS (ex.: 'PROVA' não repete; 'BANANA' tem 3 'A' e 2 'N'), divida o total pelo fatorial de cada repetição: 6! ÷ (3! × 2!) = 60 anagramas.",
      "Dica de prova: sempre resolva primeiro as restrições! Exemplo: 'quantas senhas pares?' → comece escolhendo o último dígito. 'Pessoas que querem ficar juntas?' → amarre as duas em um 'bloco' e permute dentro do bloco depois."
    ],
    examples: [
      { title: "Comissão (Combinação)", detail: "Escolher 2 agentes de 5 para formar uma dupla: C(5,2) = (5×4) ÷ (2×1) = 10 duplas." },
      { title: "Pódio (Arranjo)", detail: "Escolher chefe e subchefe entre 5 agentes: A(5,2) = 5 × 4 = 20 possibilidades." }
    ],
    summary: [
      "Ordem IMPORTA → Arranjo / Tracinhos.",
      "Ordem NÃO importa → Combinação (divide por p!).",
      "Anagrama com n letras distintas = n! (com repetição, divide pelos fatoriais repetidos).",
      "0! = 1 e 1! = 1."
    ],
    examTips: ["Na combinação C(n,p), faça p tracinhos no numerador descendo de n e divida por p! (ex.: C(6,3) = 6·5·4 / 3·2·1 = 20)."],
    traps: ["Usar arranjo em problemas de 'escolher comissão' ou 'aperto de mãos' (a ordem não importa → combinação!)."],
    exercises: [
      {
        question: "De quantas maneiras distintas pode-se formar uma equipe de 3 guardas (sem hierarquia de cargos) escolhendo entre 6 disponíveis?",
        options: ["18", "20", "36", "120", "720"],
        correctIndex: 1,
        explanation: "A ordem não importa (sem cargos): C(6,3) = (6 × 5 × 4) ÷ (3 × 2 × 1) = 120 ÷ 6 = 20."
      }
    ],
    finalReview: ["Sempre pergunto 'a ordem importa?'?", "Sei calcular C(n,p) rápido com fração?"],
    mindMap: {
      center: "Análise Combinatória",
      subtitle: "PFC, Permutação, Arranjo e Combinação",
      branches: [
        { label: "PFC (Tracinhos)", items: ["Decisões em sequência", "Multiplica possibilidades"], color: "#0B1F3A" },
        { label: "Ordem IMPORTA", items: ["Arranjo: cargos, pódio, senha", "Permutação: n! (anagramas)"], color: "#C99A2E" },
        { label: "Ordem NÃO importa", items: ["Combinação: dupla, comissão", "Divide por p!"], color: "#1B3D6B" },
        { label: "Repetições", items: ["Anagrama: n! / (a!·b!)"], color: "#8B2635" }
      ],
      visualSummary: "Cargo diferente = Arranjo | Grupo igual = Combinação | Fila inteira = Permutação."
    }
  },
  {
    id: "rlm-proposicoes",
    subjectId: "rlm",
    chapter: 9,
    title: "Proposições lógicas",
    durationMinutes: 45,
    priority: "Essencial",
    editalSubtopics: ["Conceito de proposição", "Conectivos e tabela-verdade", "Negações (De Morgan e MANÉ)", "Equivalências"],
    explanation: [
      "Passo 1 — O que É e o que NÃO É uma proposição lógica: proposição é toda frase DECLARATIVA com verbo e sentido completo que pode receber julgamento objetivo de VERDADEIRA (V) ou FALSA (F). NÃO são proposições: (a) perguntas ('Que horas são?'); (b) ordens/imperativas ('Estude agora!'); (c) exclamações ('Que dia lindo!'); (d) frases sem verbo; (e) sentenças abertas com incógnita indefinida ('x + 2 = 5', 'Ele é alto'); (f) paradoxos ('Esta frase é falsa').",
      "Passo 2 — Os 5 conectivos lógicos e o caso ÚNICO de cada um (decore esta tabela!): (1) CONJUNÇÃO 'E' (∧): só é V quando AMBAS são V (basta um F para tudo dar F). (2) DISJUNÇÃO 'OU' (∨): só é F quando AMBAS são F (basta um V para tudo dar V). (3) DISJUNÇÃO EXCLUSIVA 'OU...OU' (⊻): só é V quando têm valores DIFERENTES (V/F ou F/V). (4) CONDICIONAL 'SE...ENTÃO' (→): só é F na 'Vera Fischer' (1ª V e 2ª F = F!). (5) BICONDICIONAL 'SE E SOMENTE SE' (↔): só é V quando têm valores IGUAIS (V/V ou F/F).",
      "Passo 3 — Negação do E e do OU (Leis de De Morgan): para negar 'A e B', troque o 'E' por 'OU' e negue as duas partes → 'não A OU não B'. Para negar 'A ou B', troque o 'OU' por 'E' e negue as duas partes → 'não A E não B'. Nunca negue 'E' mantendo o 'E'!",
      "Passo 4 — Negação do 'SE...ENTÃO' (regra MANÉ): esta é a questão número 1 de RLM em concursos! NUNCA negue 'Se A, então B' escrevendo outro 'Se...então'. Use o MANÉ: MAntém a primeira E NEga a segunda (A ∧ ¬B). Ex.: negar 'Se chove, então levo guarda-chuva' → 'Chove E não levo guarda-chuva'.",
      "Passo 5 — Equivalências do 'SE...ENTÃO' (duas fórmulas de ouro!): uma frase equivalente diz exatamente a mesma coisa lógica (tem a mesma tabela-verdade). Para 'A → B', existem duas equivalências clássicas: (1) CONTRAPOSITIVA (inverte as duas e nega ambas): '¬B → ¬A' ('Se estudo, passo' ≡ 'Se não passo, não estudo'); (2) REGRA NEYMAR (troca a seta por OU): '¬A ∨ B' (NEga a primeira OU MAntém a segunda).",
      "Passo 6 — Negação de quantificadores (Todo / Algum / Nenhum): para negar 'TODO A é B', basta achar UM contraexemplo → 'ALGUM A NÃO é B' (também escrito 'pelo menos um A não é B' ou 'existe A que não é B'). Para negar 'NENHUM A é B', use 'ALGUM A é B'. E para negar 'ALGUM A é B', use 'NENHUM A é B'.",
      "Dica de prova: lembre que 'se...então' tem vários disfarces em português — 'quando P, Q', 'todo P é Q' ('Se é guarda, então é servidor'), 'P implica Q', e 'P logo Q' seguem a mesma lógica condicional!"
    ],
    examples: [
      { title: "Negar condicional (MANÉ)", detail: "Frase: 'Se chover, então estudo.' Negação: 'Chove E não estudo.' (Nunca responda uma negação de 'se...então' com outro 'se...então'!)" },
      { title: "Equivalência contrapositiva", detail: "'Se estudo, passo' ≡ 'Se não passo, não estudo'." }
    ],
    summary: [
      "V → F = F (Vera Fischer — único caso falso do condicional!).",
      "Negação de → = MANÉ (A ∧ ¬B).",
      "Equivalência de → = ¬B → ¬A  ou  ¬A ∨ B (NEYMAR).",
      "De Morgan: ¬(A ∧ B) = ¬A ∨ ¬B | ¬(A ∨ B) = ¬A ∧ ¬B."
    ],
    examTips: ["Pergunta, ordem e exclamação NUNCA são proposições lógicas!"],
    traps: ["Tentar negar 'Se P então Q' usando 'Se não P então não Q' (ERRADO! Use o MANÉ: P e não Q)."],
    exercises: [
      {
        question: "A negação lógica da proposição 'Se o agente patrulha a praça, então há segurança' é:",
        options: [
          "Se o agente não patrulha a praça, então não há segurança.",
          "Se não há segurança, então o agente não patrulha a praça.",
          "O agente patrulha a praça e não há segurança.",
          "O agente não patrulha a praça ou há segurança.",
          "O agente não patrulha a praça e não há segurança."
        ],
        correctIndex: 2,
        explanation: "Pela regra MANÉ, nega-se 'P → Q' mantendo P, trocando para 'E', e negando Q: 'O agente patrulha a praça e não há segurança'."
      }
    ],
    finalReview: ["Decorei os casos únicos da tabela-verdade?", "Domino MANÉ, De Morgan e contrapositiva?"],
    mindMap: {
      center: "Proposições Lógicas",
      subtitle: "Tabela-verdade, negações e equivalências",
      branches: [
        { label: "Casos únicos", items: ["E (∧): só V se V+V", "OU (∨): só F se F+F", "→: só F se V→F (Vera Fischer)"], color: "#0B1F3A" },
        { label: "Negações", items: ["¬(A∧B) = ¬A ∨ ¬B", "¬(A∨B) = ¬A ∧ ¬B", "¬(A→B) = A ∧ ¬B (MANÉ)"], color: "#C99A2E" },
        { label: "Equivalências de →", items: ["Contrapositiva: ¬B → ¬A", "NEYMAR: ¬A ∨ B"], color: "#1B3D6B" },
        { label: "Não são proposições", items: ["Perguntas / Ordens", "Exclamações / Sem verbo"], color: "#8B2635" }
      ],
      formulaOrArticle: "MANÉ = Mantém A e Nega B | NEYMAR = Nega A ou Mantém B",
      visualSummary: "Memorize a Vera Fischer (V→F=F), MANÉ e contrapositiva — resolvem 80% de lógica!"
    }
  },
  {
    id: "rlm-problemas",
    subjectId: "rlm",
    chapter: 10,
    title: "Problemas matemáticos",
    durationMinutes: 35,
    priority: "Alta",
    editalSubtopics: ["Equações de 1º grau", "Sistemas simples", "Sequências e PA", "Interpretação algébrica"],
    explanation: [
      "Passo 1 — Traduzindo português para matemática: o segredo para resolver problemas do zero é transformar frases em símbolos. Dicionário essencial: 'um número' = x | 'o dobro' = 2x | 'o triplo' = 3x | 'a metade' = x/2 | 'a terça parte' = x/3 | 'excede em 5' = +5 | 'é igual a' / 'equivale a' / 'resulta em' = sinal de '=' | 'a soma de dois consecutivos' = x + (x + 1).",
      "Passo 2 — Como resolver equações de 1º grau: o objetivo é isolar a letra X de um lado do sinal '='. Tudo o que muda de lado faz a operação inversa: soma (+) vira subtração (−); subtração (−) vira soma (+); multiplicação (×) vira divisão (÷). Ex.: 3x + 5 = 20 → 3x = 15 → x = 5. Sempre confira substituindo o valor na frase original!",
      "Passo 3 — Sistemas com 2 equações (problemas de carros e motos, cédulas, idades): quando há duas incógnitas (x e y), escreva duas equações. Use o MÉTODO DA SOMA (quando os sinais já são opostos, ex.: +y e −y cancelam na hora!) ou o MÉTODO DA SUBSTITUIÇÃO (isole uma letra na 1ª equação e substitua na 2ª).",
      "Passo 4 — Atalho mental para problemas de '4 rodas e 2 rodas' (ou 2 tipos de cédula): imagine que todos os veículos fossem motos (2 rodas). Calcule quantas rodas sobraram em relação ao total real e divida pela diferença de rodas (4 − 2 = 2). O resultado já é a quantidade de carros!",
      "Passo 5 — Sequências numéricas e Progressão Aritmética (PA): quando uma lista de números sempre soma (ou subtrai) o mesmo valor fixo (razão r), é uma PA. Termo geral: aₙ = a₁ + (n − 1) × r. Soma dos n primeiros termos: Sₙ = (a₁ + aₙ) × n ÷ 2. Nas questões de sequência lógica sem PA, teste diferenças de 2ª ordem, multiplicações alternadas ou duas sequências intercaladas!",
      "Passo 6 — Estratégia de teste das alternativas (arma secreta!): se travar na montagem algébrica, teste as alternativas de trás para frente! Comece pela alternativa do meio (C), simule a história do enunciado e veja se precisa de um número maior ou menor.",
      "Dica de prova: antes de marcar o gabarito, RELEIA A ÚLTIMA FRASE do enunciado. Muitas vezes você encontra x corretamente (ex.: idade do filho), mas a pergunta pedia o dobro, a soma ou a idade do pai daqui a 5 anos!"
    ],
    examples: [
      { title: "Sistema rápido", detail: "10 veículos entre carros (4 rodas) e motos (2 rodas), total 28 rodas. Se fossem todos motos = 20 rodas; sobraram 8 rodas ÷ 2 = 4 carros e 6 motos." }
    ],
    summary: [
      "Traduzir o enunciado em equação resolve problemas de idade e dinheiro.",
      "Dica de teste: quando possível, teste as alternativas de C para fora!",
      "PA: diferença constante → aₙ = a₁ + (n−1)·r.",
      "Verifique SEMPRE o que o enunciado pergunta (x, 2x, ou soma)."
    ],
    examTips: ["Releia a última frase do enunciado antes de marcar o gabarito para não entregar a incógnita errada."],
    traps: ["Achar o valor de x (ex.: número de motos) e esquecer que a questão pedia o número de carros."],
    exercises: [
      {
        question: "A soma de dois números é 46 e a diferença entre eles é 12. Qual é o MAIOR número?",
        options: ["17", "23", "29", "34", "32"],
        correctIndex: 2,
        explanation: "x + y = 46 e x − y = 12. Somando as equações: 2x = 58 → x = 29 (e y = 17)."
      }
    ],
    finalReview: ["Traduzo bem expressões para álgebra?", "Checo a pergunta final antes de marcar?"],
    mindMap: {
      center: "Problemas Matemáticos",
      subtitle: "Equações, sistemas e sequências",
      branches: [
        { label: "Tradução", items: ["dobro = 2x", "metade = x/2", "diferença = x−y"], color: "#0B1F3A" },
        { label: "Sistemas", items: ["Soma ou substituição", "Conferir resultado"], color: "#C99A2E" },
        { label: "PA", items: ["Diferença constante (r)", "aₙ = a₁ + (n−1)·r"], color: "#1B3D6B" },
        { label: "Estratégia", items: ["Teste alternativas", "Releia a pergunta final"], color: "#295287" }
      ],
      visualSummary: "Organize os dados → monte a equação → resolva → confirme na pergunta original."
    }
  }
];
