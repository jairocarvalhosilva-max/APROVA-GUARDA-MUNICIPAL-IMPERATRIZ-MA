import type { Difficulty, Question } from "../../types";
import { makeQuestion } from "./utils";

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}
function fmt(n: number): string {
  return n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}
function optsNum(correct: number, deltas: [number, number, number, number], suffix = ""): [string, string, string, string, string] {
  return [
    `${fmt(correct)}${suffix}`,
    `${fmt(correct + deltas[0])}${suffix}`,
    `${fmt(correct + deltas[1])}${suffix}`,
    `${fmt(correct + deltas[2])}${suffix}`,
    `${fmt(correct + deltas[3])}${suffix}`,
  ];
}

export function buildRlmQuestions(): Question[] {
  const qs: Question[] = [];
  let n = 1;
  const nextId = () => `rlm-q-${String(n++).padStart(3, "0")}`;

  // 1. MMC e MDC (13 questões)
  const mmcPairs: Array<[number, number, string]> = [
    [12, 18, "rondas motorizadas"],
    [15, 20, "equipes de rádio-patrulha"],
    [10, 15, "bases móveis"],
    [12, 16, "viaturas da GMI"],
    [18, 24, "inspetores escolares"],
    [20, 30, "sentinelas eletrônicas"],
    [8, 12, "ciclos de semáforo"],
    [14, 21, "rondas na Beira-Rio"],
    [15, 25, "patrulhas do centro"],
    [16, 20, "turnos de checagem"],
  ];
  mmcPairs.forEach(([a, b, label], i) => {
    const res = lcm(a, b);
    const diff: Difficulty = i < 4 ? "Fácil" : i < 8 ? "Médio" : "Difícil";
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-operacoes",
        diff,
        `Duas ${label} partem simultaneamente da base central às 8h00. A primeira retorna a cada ${a} minutos e a segunda a cada ${b} minutos. Após quantos minutos elas voltarão a sair juntas?`,
        optsNum(res, [-6, 6, 12, -10], " min"),
        0,
        `Problemas de reencontro cíclico resolvem-se pelo MMC(${a}, ${b}) = ${res} minutos.`
      )
    );
  });

  const mdcPairs: Array<[number, number, string, string]> = [
    [24, 36, "coletes", "lanternas"],
    [30, 45, "rádios", "apitos"],
    [40, 60, "kits de primeiros socorros", "cones de trânsito"],
  ];
  mdcPairs.forEach(([a, b, item1, item2]) => {
    const res = gcd(a, b);
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-operacoes",
        "Médio",
        `A coordenação precisa distribuir ${a} ${item1} e ${b} ${item2} no maior número possível de kits idênticos, sem sobrar nenhum material. Quantos kits serão formados?`,
        optsNum(res, [-2, 2, 4, -4], " kits"),
        0,
        `Para dividir em partes iguais do maior tamanho possível sem sobras, calcula-se MDC(${a}, ${b}) = ${res} kits (${a / res} ${item1} e ${b / res} ${item2} em cada).`
      )
    );
  });

  // 2. Porcentagem (15 questões)
  const pctCases: Array<[number, number, "aumento" | "desconto"]> = [
    [200, 15, "aumento"], [400, 25, "desconto"], [500, 12, "aumento"],
    [800, 15, "desconto"], [350, 20, "aumento"], [600, 30, "desconto"],
    [1200, 10, "aumento"], [900, 20, "desconto"], [750, 16, "aumento"],
    [1500, 8, "desconto"],
  ];
  pctCases.forEach(([base, p, mode], i) => {
    const val = mode === "aumento" ? base * (1 + p / 100) : base * (1 - p / 100);
    const step = Math.max(5, Math.round(base * 0.04));
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-porcentagem",
        i < 5 ? "Fácil" : "Médio",
        `Um equipamento de proteção custava R$ ${fmt(base)} e sofreu um ${mode} de ${p}%. Qual passou a ser o seu novo valor?`,
        optsNum(val, [-step, step, 2 * step, -2 * step], ""),
        0,
        `${mode === "aumento" ? "Fator = 1 + " : "Fator = 1 - "}${p}/100 = ${fmt(mode === "aumento" ? 1 + p / 100 : 1 - p / 100)}. Multiplicando: ${fmt(base)} × fator = R$ ${fmt(val)}.`
      )
    );
  });
  const succCases: Array<[number, number]> = [
    [10, 10], [20, 20], [10, 20], [30, 10], [25, 20],
  ];
  succCases.forEach(([a, b], i) => {
    const factor = (1 + a / 100) * (1 - b / 100);
    const netPct = Math.round((factor - 1) * 1000) / 10;
    const desc = netPct === 0 ? "0% (sem variação)" : netPct > 0 ? `aumento de ${fmt(netPct)}%` : `desconto de ${fmt(Math.abs(netPct))}%`;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-porcentagem",
        i < 2 ? "Médio" : "Difícil",
        `Um produto recebeu um aumento de ${a}% e, na semana seguinte, um desconto de ${b}% sobre o novo preço. Em relação ao valor original, houve:`,
        [
          desc,
          `aumento de ${fmt(Math.abs(a - b) + 1)}%`,
          `desconto de ${fmt(Math.abs(a - b) + 3)}%`,
          `aumento de ${fmt(a + b)}%`,
          `desconto de ${fmt(a + b / 2)}%`,
        ],
        0,
        `Em variações sucessivas, multiplicam-se os fatores: ${fmt(1 + a / 100)} × ${fmt(1 - b / 100)} = ${fmt(factor)}, equivalente a ${desc}.`
      )
    );
  });

  // 3. Regra de três (13 questões)
  const r3Direct: Array<[number, number, number]> = [
    [4, 120, 7], [5, 150, 8], [3, 90, 11], [6, 240, 9], [8, 320, 5], [4, 200, 6],
  ];
  r3Direct.forEach(([v1, d1, v2], i) => {
    const ans = (d1 * v2) / v1;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-regra-tres",
        i < 3 ? "Fácil" : "Médio",
        `Se ${v1} viaturas percorrem juntas ${d1} km com o mesmo consumo unitário, quantos quilômetros percorrerão ${v2} viaturas nas mesmas condições?`,
        optsNum(ans, [-15, 15, 30, -30], " km"),
        0,
        `Grandezas diretamente proporcionais: (${d1} ÷ ${v1}) × ${v2} = ${d1 / v1} × ${v2} = ${ans} km.`
      )
    );
  });
  const r3Inv: Array<[number, number, number]> = [
    [60, 4, 80], [50, 6, 75], [40, 5, 50], [80, 3, 60], [90, 4, 60], [100, 3, 75], [45, 8, 60],
  ];
  r3Inv.forEach(([vel1, t1, vel2], i) => {
    const ans = (vel1 * t1) / vel2;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-regra-tres",
        i < 3 ? "Médio" : "Difícil",
        `Em velocidade média de ${vel1} km/h, uma equipe completa um percurso em ${t1} horas. Mantendo ${vel2} km/h, o tempo gasto será de:`,
        optsNum(ans, [-0.5, 0.5, 1, 1.5], " h"),
        0,
        `Velocidade e tempo são inversamente proporcionais: ${vel1} × ${t1} = ${vel2} × t → t = ${vel1 * t1}/${vel2} = ${fmt(ans)} h.`
      )
    );
  });

  // 4. Razão e proporção (12 questões)
  const ratioCases: Array<[number, number, number]> = [
    [2, 3, 40], [3, 5, 64], [1, 4, 50], [2, 5, 49], [3, 4, 56], [4, 5, 90], [3, 7, 80],
  ];
  ratioCases.forEach(([a, b, total], i) => {
    const k = total / (a + b);
    const big = b * k;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-razao",
        i < 3 ? "Fácil" : "Médio",
        `Em um efetivo de ${total} guardas, a razão entre agentes em treinamento e agentes veteranos é de ${a} para ${b}. Quantos são os veteranos?`,
        optsNum(big, [-4, 4, 8, -8], " agentes"),
        0,
        `Método K: ${a}k + ${b}k = ${total} → ${a + b}k = ${total} → k = ${k}. Veteranos = ${b} × ${k} = ${big}.`
      )
    );
  });
  const scaleCases: Array<[number, number]> = [
    [50000, 6], [100000, 4], [200000, 3], [25000, 8], [150000, 4],
  ];
  scaleCases.forEach(([scale, cm]) => {
    const km = (scale * cm) / 100000;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-razao",
        "Médio",
        `Em um mapa urbano de Imperatriz na escala 1:${scale.toLocaleString("pt-BR")}, dois postos de apoio distam ${cm} cm. Qual é a distância real em quilômetros?`,
        optsNum(km, [-1, 1, 2, 3], " km"),
        0,
        `Distância real = ${cm} × ${scale.toLocaleString("pt-BR")} cm = ${(scale * cm).toLocaleString("pt-BR")} cm. Dividindo por 100.000 (1 km = 100.000 cm), obtemos ${fmt(km)} km.`
      )
    );
  });

  // 5. Média, Mediana e Moda (12 questões)
  const avgCases: Array<[number, number, number]> = [
    [4, 7, 12], [5, 24, 30], [6, 8, 15], [3, 18, 26], [5, 6, 12], [4, 15, 25], [8, 20, 29],
  ];
  avgCases.forEach(([qtd, media, novo], i) => {
    const novaMedia = (qtd * media + novo) / (qtd + 1);
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-media",
        i < 3 ? "Fácil" : "Médio",
        `A média de ${qtd} registros é ${media}. Acrescentando-se um novo registro igual a ${novo}, qual passará a ser a média dos ${qtd + 1} valores?`,
        optsNum(novaMedia, [-0.5, 0.5, 1, -1], ""),
        0,
        `Soma inicial = ${qtd} × ${media} = ${qtd * media}. Nova soma = ${qtd * media + novo}. Nova média = ${qtd * media + novo} ÷ ${qtd + 1} = ${fmt(novaMedia)}.`
      )
    );
  });
  const medianSets: Array<[number[], number]> = [
    [[12, 5, 9, 20, 7], 9],
    [[18, 10, 14, 22, 16, 12], 15],
    [[3, 11, 7, 15, 5], 7],
    [[25, 15, 35, 20, 30, 10], 22.5],
    [[8, 2, 14, 6, 10], 8],
  ];
  medianSets.forEach(([arr, med]) => {
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-media",
        "Médio",
        `A mediana do conjunto de valores {${arr.join(", ")}} é igual a:`,
        optsNum(med, [-2, 2, 4, -1], ""),
        0,
        `Ordenando os dados: {${[...arr].sort((a, b) => a - b).join(", ")}}. O valor central (ou média dos dois centrais) é ${fmt(med)}.`
      )
    );
  });

  // 6. Probabilidade (13 questões)
  const probCases: Array<[number, number, string]> = [
    [3, 7, "azuis"], [4, 6, "brancas"], [2, 8, "vermelhas"], [5, 5, "douradas"],
    [6, 4, "pretas"], [3, 9, "verdes"], [4, 8, "cinzas"], [5, 10, "azuis"],
  ];
  probCases.forEach(([fav, other, color], i) => {
    const total = fav + other;
    const pct = Math.round((fav / total) * 1000) / 10;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-probabilidade",
        i < 4 ? "Fácil" : "Médio",
        `Em uma caixa há ${fav} fichas ${color} e ${other} fichas amarelas. Ao sortear uma ficha ao acaso, a probabilidade de ela ser das ${color} é aproximadamente:`,
        optsNum(pct, [-5, 5, 10, -10], "%"),
        0,
        `P = casos favoráveis / possíveis = ${fav}/${total} ≈ ${fmt(pct)}%.`
      )
    );
  });
  const noRepl: Array<[number, number]> = [[3, 2], [4, 2], [3, 3], [5, 3], [4, 4]];
  noRepl.forEach(([a, b]) => {
    const tot = a + b;
    const num = a * (a - 1);
    const den = tot * (tot - 1);
    const g = gcd(num, den);
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-probabilidade",
        "Difícil",
        `Uma urna contém ${a} bolas azuis e ${b} bolas brancas. Retirando-se 2 bolas sucessivamente e SEM reposição, qual é a probabilidade de ambas serem azuis?`,
        [
          `${num / g}/${den / g}`,
          `${a}/${tot}`,
          `${(a * a) / gcd(a * a, tot * tot)}/${(tot * tot) / gcd(a * a, tot * tot)}`,
          `${b}/${tot}`,
          `${1}/${tot}`,
        ],
        0,
        `Sem reposição: (${a}/${tot}) × (${a - 1}/${tot - 1}) = ${num}/${den} = ${num / g}/${den / g}.`
      )
    );
  });

  // 7. Conjuntos / Venn (12 questões)
  const vennCases: Array<[number, number, number, number]> = [
    [100, 60, 50, 10], [80, 50, 40, 10], [120, 70, 65, 15], [90, 55, 45, 5],
    [150, 90, 80, 20], [60, 35, 30, 5], [110, 68, 52, 12], [200, 120, 110, 30],
    [140, 85, 75, 10], [70, 42, 38, 8], [160, 95, 85, 15], [180, 100, 95, 25],
  ];
  vennCases.forEach(([total, a, b, none], i) => {
    const both = a + b - (total - none);
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-conjuntos",
        i < 4 ? "Fácil" : i < 8 ? "Médio" : "Difícil",
        `Entre ${total} candidatos, ${a} revisam Português, ${b} revisam Informática e ${none} não revisam nenhuma das duas hoje. Quantos revisam AMBAS?`,
        optsNum(both, [-5, 5, 10, -8], " candidatos"),
        0,
        `Quem revisa pelo menos uma = ${total} − ${none} = ${total - none}. Logo, ambos = ${a} + ${b} − ${total - none} = ${both}.`
      )
    );
  });

  // 8. Análise combinatória (12 questões)
  const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
  const combCases: Array<[number, number]> = [[5, 2], [6, 2], [6, 3], [7, 2], [7, 3], [8, 2]];
  combCases.forEach(([total, k], i) => {
    const ans = fact(total) / (fact(k) * fact(total - k));
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-combinatoria",
        i < 3 ? "Médio" : "Difícil",
        `Quantas comissões distintas de ${k} guardas (sem cargos diferenciados) podem ser formadas a partir de um grupo de ${total} profissionais?`,
        optsNum(ans, [-4, 4, 8, ans], ""),
        0,
        `Como a ordem não importa, aplica-se Combinação: C(${total}, ${k}) = ${total}! / (${k}!·${total - k}!) = ${ans}.`
      )
    );
  });
  const arrCases: Array<[number, number]> = [[5, 2], [6, 2], [4, 3], [5, 3], [7, 2], [6, 3]];
  arrCases.forEach(([total, k]) => {
    const ans = fact(total) / fact(total - k);
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-combinatoria",
        "Médio",
        `De quantas maneiras distintas pode-se escolher uma liderança com ${k} cargos diferentes (1º, 2º...) entre ${total} candidatos?`,
        optsNum(ans, [-5, 5, 10, -2], ""),
        0,
        `Como a ordem dos cargos importa, usa-se Arranjo: A(${total}, ${k}) = ${total}! / ${total - k}! = ${ans}.`
      )
    );
  });

  // 9. Proposições lógicas (15 questões)
  const condNegations: Array<[string, string]> = [
    ["o guarda patrulha a praça", "há tranquilidade no local"],
    ["chove em Imperatriz", "a corrida do TAF é transferida"],
    ["o servidor age com legalidade", "o ato é válido"],
    ["estudo todos os dias", "aumento meus acertos"],
    ["há flagrante delito", "o ingresso é permitido"],
    ["a lei proíbe", "o agente não executa"],
    ["a viatura chega", "o trânsito se normaliza"],
    ["o backup está em dia", "os dados são recuperados"],
  ];
  condNegations.forEach(([p, q], i) => {
    const negQ = q.startsWith("não ") ? q.slice(4) : `não ${q}`;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-proposicoes",
        i < 4 ? "Médio" : "Difícil",
        `Assinale a negação lógica correta da proposição: "Se ${p}, então ${q}."`,
        [
          `${p[0].toUpperCase() + p.slice(1)} e ${negQ}.`,
          `Se não ${p}, então ${negQ}.`,
          `Se ${negQ}, então não ${p}.`,
          `Não ${p} ou ${negQ}.`,
          `Não ${p} e ${negQ}.`,
        ],
        0,
        `Regra MANÉ para negar condicional (P → Q): mantém a primeira (${p}), troca por E, e nega a segunda (${negQ}).`
      )
    );
  });
  const equivCases: Array<[string, string]> = [
    ["estudo legislação", "passo na prova"],
    ["o sol aparece", "vou treinar corrida"],
    ["é feriado", "o setor fecha"],
    ["existe ordem judicial", "o mandado é cumprido de dia"],
    ["a senha vaza", "a conta fica vulnerável"],
    ["há crime de trânsito", "aplica-se o CTB"],
    ["falta energia", "o gerador liga"],
  ];
  equivCases.forEach(([p, q]) => {
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-proposicoes",
        "Médio",
        `Assinale a proposição logicamente EQUIVALENTE (contrapositiva) a: "Se ${p}, então ${q}."`,
        [
          `Se não ${q}, então não ${p}.`,
          `Se não ${p}, então não ${q}.`,
          `${p[0].toUpperCase() + p.slice(1)} e não ${q}.`,
          `Se ${q}, então ${p}.`,
          `Não ${p} e ${q}.`,
        ],
        0,
        `A equivalência contrapositiva de P → Q é ¬Q → ¬P (inverte a ordem negando ambas as partes).`
      )
    );
  });

  // 10. Problemas matemáticos e PA (13 questões)
  const sumDiff: Array<[number, number]> = [
    [46, 12], [60, 14], [72, 18], [84, 16], [90, 20], [54, 8], [100, 24],
  ];
  sumDiff.forEach(([soma, dif]) => {
    const maior = (soma + dif) / 2;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-problemas",
        "Fácil",
        `A soma de dois números inteiros é ${soma} e a diferença entre eles é ${dif}. Qual é o valor do MAIOR número?`,
        optsNum(maior, [-4, 4, -8, 8], ""),
        0,
        `x + y = ${soma} e x − y = ${dif}. Somando: 2x = ${soma + dif} → x = ${maior}.`
      )
    );
  });
  const paCases: Array<[number, number, number]> = [
    [3, 4, 8], [5, 3, 10], [2, 5, 9], [10, 6, 7], [4, 7, 6], [1, 4, 12],
  ];
  paCases.forEach(([a1, r, k]) => {
    const ak = a1 + (k - 1) * r;
    qs.push(
      makeQuestion(
        nextId(),
        "rlm",
        "rlm-problemas",
        "Médio",
        `Em uma progressão aritmética cujo primeiro termo é ${a1} e a razão é ${r}, qual é o ${k}º termo da sequência?`,
        optsNum(ak, [-r, r, 2 * r, -2], ""),
        0,
        `Fórmula da PA: aₙ = a₁ + (n − 1)·r → a${k} = ${a1} + (${k - 1})·${r} = ${ak}.`
      )
    );
  });

  return qs;
}
