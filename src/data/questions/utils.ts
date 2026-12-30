import type { Difficulty, Question, SubjectId } from "../../types";

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeQuestion(
  id: string,
  subjectId: SubjectId,
  topicId: string,
  difficulty: Difficulty,
  statement: string,
  options: [string, string, string, string, string],
  correctIndex: number,
  explanation: string,
  sourceLabel = "Questão inédita estilo FSADU"
): Question {
  // Deterministic rotation/permutation so correctIndex is evenly distributed across A–E
  const correctText = options[correctIndex];
  const indexed = options.map((text, idx) => ({ text, idx }));
  let seed = hashSeed(id);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  const shuffled = indexed.map((item) => item.text) as [string, string, string, string, string];
  const newCorrectIndex = shuffled.indexOf(correctText);
  return {
    id,
    subjectId,
    topicId,
    statement,
    options: shuffled,
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
    explanation,
    difficulty,
    sourceLabel,
  };
}

export function pickDistractors(
  pool: string[],
  exclude: string,
  seedKey: string,
  count = 4
): string[] {
  const unique = Array.from(new Set(pool.filter((x) => x !== exclude)));
  let seed = hashSeed(seedKey);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique.slice(0, count);
}
