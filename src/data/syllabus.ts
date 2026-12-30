import type { SubjectId, Topic } from "../types";
import { PORTUGUES_TOPICS } from "./topics/portugues";
import { INFORMATICA_TOPICS } from "./topics/informatica";
import { RLM_TOPICS } from "./topics/rlm";
import { IMPERATRIZ_TOPICS } from "./topics/imperatriz";
import { ESPECIFICOS_TOPICS } from "./topics/especificos";

export const ALL_TOPICS: Topic[] = [
  ...ESPECIFICOS_TOPICS,
  ...PORTUGUES_TOPICS,
  ...INFORMATICA_TOPICS,
  ...IMPERATRIZ_TOPICS,
  ...RLM_TOPICS,
];

export const TOPICS_BY_SUBJECT: Record<SubjectId, Topic[]> = {
  especificos: ESPECIFICOS_TOPICS,
  portugues: PORTUGUES_TOPICS,
  informatica: INFORMATICA_TOPICS,
  imperatriz: IMPERATRIZ_TOPICS,
  rlm: RLM_TOPICS,
};

export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);
