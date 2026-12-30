export interface TafModality {
  id: string;
  name: string;
  unit: string;
  type: "reps" | "time-asc" | "distance";
  targetM: number;
  targetF: number;
  targetLabelM: string;
  targetLabelF: string;
  appliesTo: "both" | "M" | "F";
  timeLimitLabel: string;
  description: string;
  executionSteps: string[];
  commonErrors: string[];
  trainingTips: string[];
}

export const TAF_DISCLAIMER =
  "Referência de preparação baseada nos parâmetros clássicos divulgados para a Guarda Municipal de Imperatriz – MA (FSADU). Confira sempre o Anexo específico do TAF no edital vigente para confirmar índices exatos, idades e regras de tentativa.";

export const TAF_MODALITIES: TafModality[] = [
  {
    id: "barra-fixa",
    name: "Flexão na barra fixa",
    unit: "reps",
    type: "reps",
    targetM: 6,
    targetF: 0,
    targetLabelM: "6 repetições (referência)",
    targetLabelF: "Substituída por flexão com apoio",
    appliesTo: "M",
    timeLimitLabel: "Sem limite de tempo (sem tocar o solo)",
    description:
      "Avalia força muscular de membros superiores e costas. O candidato deve partir da extensão completa dos cotovelos e ultrapassar o queixo acima da barra superior.",
    executionSteps: [
      "Pegada pronada (palmas voltadas para frente), mãos um pouco mais afastadas que a largura dos ombros.",
      "Corpo totalmente estendido, sem balanço (pendular) nem auxílio das pernas.",
      "Flexionar os cotovelos elevando o corpo até que o queixo ultrapasse claramente a linha da barra.",
      "Retornar à extensão completa dos cotovelos antes de iniciar a repetição seguinte."
    ],
    commonErrors: [
      "Usar impulsão das pernas ('kipping') ou balançar o quadril.",
      "Não estender totalmente os cotovelos na descida.",
      "Apoiar o queixo na barra em vez de ultrapassá-la sem encostar."
    ],
    trainingTips: [
      "Pratique negativas lentas (descida controlada de 4–5 segundos) e isometria com queixo acima da barra.",
      "Treine remada australiana e barra com elástico 3x por semana, com 48h de descanso."
    ]
  },
  {
    id: "flexao-braco",
    name: "Flexão de braço no solo",
    unit: "reps",
    type: "reps",
    targetM: 20,
    targetF: 10,
    targetLabelM: "20 repetições (treino geral)",
    targetLabelF: "10 repetições em 1 min (ref. edital)",
    appliesTo: "both",
    timeLimitLabel: "Até 60 segundos",
    description:
      "Teste de resistência muscular de peitoral, ombros e tríceps. Para o público feminino nos critérios divulgados da GMI, aplica-se apoio de joelhos no banco/solo conforme anexo do edital.",
    executionSteps: [
      "Mãos apoiadas no solo/banco na largura dos ombros, coluna alinhada e abdômen contraído.",
      "Descer flexionando os cotovelos até formar ângulo próximo de 90° (ou aproximar o peitoral do solo).",
      "Subir estendendo totalmente os cotovelos mantendo o tronco rígido.",
      "Manter ritmo contínuo sem interromper o apoio do tronco."
    ],
    commonErrors: [
      "Deixar o quadril cair ('quebrar' a lombar) ou elevar demais os quadris.",
      "Realizar movimento curto sem estender completamente os cotovelos.",
      "Encostar o peitoral para descansar no solo durante a contagem."
    ],
    trainingTips: [
      "Faça séries submáximas (4 séries de 60% do seu máximo) com 60–90s de pausa.",
      "Fortaleça core (prancha) para evitar queda de quadril sob fadiga."
    ]
  },
  {
    id: "abdominal-remador",
    name: "Abdominal remador",
    unit: "reps",
    type: "reps",
    targetM: 25,
    targetF: 15,
    targetLabelM: "25 repetições em 1 min (ref.)",
    targetLabelF: "15 repetições em 1 min (ref.)",
    appliesTo: "both",
    timeLimitLabel: "60 segundos",
    description:
      "Avalia força e resistência da musculatura abdominal e flexores do quadril. Partindo totalmente deitado, flexiona-se simultaneamente tronco e joelhos.",
    executionSteps: [
      "Posição inicial: decúbito dorsal, pernas estendidas e braços estendidos atrás da cabeça tocando o solo.",
      "Ao sinal, flexionar tronco e joelhos simultaneamente abraçando/alinhando os cotovelos aos joelhos.",
      "Pés devem estar apoiados no solo no ponto alto da flexão.",
      "Retornar à posição inicial com ombros e braços tocando o colchonete atrás da cabeça."
    ],
    commonErrors: [
      "Não encostar as mãos/braços atrás da cabeça no retorno.",
      "Não alinhar os cotovelos além da linha dos joelhos na subida.",
      "Deixar de manter ritmo constante nos últimos 20 segundos."
    ],
    trainingTips: [
      "Treine simulados cronometrados de 1 minuto uma vez por semana para calibrar cadência.",
      "Solte o ar ao subir e inspire na descida — isso evita fadiga precoce."
    ]
  },
  {
    id: "shuttle-run",
    name: "Shuttle Run (Agilidade)",
    unit: "s",
    type: "time-asc",
    targetM: 11.5,
    targetF: 13.0,
    targetLabelM: "≤ 11,5 s (referência de treino)",
    targetLabelF: "≤ 13,0 s (referência de treino)",
    appliesTo: "both",
    timeLimitLabel: "Menor tempo possível (percurso 4 × 9,14 m)",
    description:
      "Teste clássico de agilidade, aceleração, desaceleração e mudança rápida de direção. Consiste em buscar e devolver dois blocos de madeira entre linhas paralelas distantes 9,14 m.",
    executionSteps: [
      "Largar atrás da linha inicial e correr em máxima velocidade até a linha oposta (9,14 m).",
      "Cruzar com pelo menos um pé, pegar um bloco (sem arremessá-lo!) e retornar.",
      "Depositar o primeiro bloco atrás da linha de partida.",
      "Correr novamente para buscar o segundo bloco e cruzar a linha final em sprint."
    ],
    commonErrors: [
      "Jogar ou arremessar o bloco em vez de depositá-lo no chão (causa anulação!).",
      "Não pisar/ultrapassar a linha antes de pegar o bloco.",
      "Derrubar o corpo por usar calçado liso sem aderência."
    ],
    trainingTips: [
      "Use tênis com boa tração lateral e treine frenagem baixa (centro de gravidade baixo).",
      "Faça 6 tiros curtos de 10 m com mudança de direção, 2 vezes por semana."
    ]
  },
  {
    id: "corrida-12min",
    name: "Corrida de 12 minutos",
    unit: "m",
    type: "distance",
    targetM: 2200,
    targetF: 1800,
    targetLabelM: "≥ 2.200 m (referência de treino)",
    targetLabelF: "≥ 1.800 m (referência de treino)",
    appliesTo: "both",
    timeLimitLabel: "12 minutos exatos",
    description:
      "Avalia capacidade cardiorrespiratória e resistência aeróbica (teste de Cooper). Deve ser realizada preferencialmente em pista demarcada de 400 m.",
    executionSteps: [
      "Fazer aquecimento leve e mobilidade articular por 8 minutos antes da largada.",
      "Evitar sair em sprint máximo nos primeiros 2 minutos para não quebrar.",
      "Controlar o ritmo por volta (ex.: 2.200 m = 5 voltas e meia de 400 m → ~2m10s por volta).",
      "Ao soar o apito de 12 minutos, parar imediatamente no ponto alcançado e aguardar demarcação."
    ],
    commonErrors: [
      "Começar forte demais e precisar caminhar a partir do 6º minuto.",
      "Treinar apenas em esteira sem se adaptar ao asfalto/pista e ao calor de Imperatriz.",
      "Desidratação na véspera ou na manhã do teste."
    ],
    trainingTips: [
      "Alterne 2 treinos de corrida contínua moderada + 1 treino intervalado (ex.: 4 × 400 m) por semana.",
      "Treine no mesmo horário da prova para adaptar seu corpo à temperatura local."
    ]
  }
];

export const TAF_8_WEEK_PLAN = [
  { weeks: "Semanas 1–2", focus: "Adaptação e técnica", details: "3 corridas leves (20–25 min alternando trote), 2 sessões de barra/negativas + flexão + abdominal (3×40% do alvo) e mobilidade." },
  { weeks: "Semanas 3–4", focus: "Construção de volume", details: "Corrida contínua de 25 min + 1 dia de tiros (4×200 m). Subir repetições para 60–70% do alvo e incluir prática técnica do Shuttle Run." },
  { weeks: "Semanas 5–6", focus: "Especificidade FSADU", details: "Simulado parcial quinzenal (ordem dos exercícios com descanso real). Intervalados 4×400 m para ritmo de 12 min e séries de abdominal em 60 s." },
  { weeks: "Semanas 7–8", focus: "Pico e polimento", details: "1 simulado completo na semana 7. Na semana 8, reduzir volume em 40%, manter hidratação, sono e mobilidade leve até o dia do TAF." }
];
