import type { StudySlot, SubjectId } from "../types";
import { TOPICS_BY_SUBJECT } from "./syllabus";

export const DAY_NAMES: Record<number, string> = {
  1: "Segunda-feira",
  2: "Terça-feira",
  3: "Quarta-feira",
  4: "Quinta-feira",
  5: "Sexta-feira",
  6: "Sábado",
};

const SHORT_DAY_ORDER: Record<number, SubjectId[]> = {
  1: ["especificos", "portugues", "rlm", "especificos"],
  2: ["informatica", "especificos", "imperatriz", "portugues"],
  3: ["portugues", "especificos", "rlm", "informatica"],
  4: ["especificos", "imperatriz", "informatica", "portugues"],
  5: ["rlm", "especificos", "portugues", "especificos"],
  6: ["imperatriz", "especificos", "especificos", "portugues"],
};

const ACTIVITY_ROTATION: StudySlot["activity"][] = [
  "Videoaula",
  "Leitura",
  "Exercícios",
  "Mapa Mental",
];

function pad(h: number): string {
  return `${String(h).padStart(2, "0")}:00`;
}

export function generateWeeklyPlan(hoursPerDay: 1 | 2 | 3 | 4): StudySlot[] {
  const slots: StudySlot[] = [];
  const cursors: Record<SubjectId, number> = {
    especificos: 0,
    portugues: 0,
    informatica: 0,
    imperatriz: 0,
    rlm: 0,
  };

  for (let day = 1; day <= 6; day++) {
    const startHour = 19; // Sugestão padrão noturna (ajustável mentalmente pelo aluno)
    const daySubjects = SHORT_DAY_ORDER[day];

    for (let h = 0; h < hoursPerDay; h++) {
      // Sábado: último bloco sempre vira Revisão ou Simulado semanal
      const isSaturdayLast = day === 6 && h === hoursPerDay - 1;
      const isSaturdaySecondLast = day === 6 && hoursPerDay >= 2 && h === hoursPerDay - 2;
      const subjectId = daySubjects[h % daySubjects.length];
      const topicList = TOPICS_BY_SUBJECT[subjectId];
      const topic = topicList[cursors[subjectId] % topicList.length];
      cursors[subjectId]++;

      let activity: StudySlot["activity"] = ACTIVITY_ROTATION[(day + h) % ACTIVITY_ROTATION.length];
      if (isSaturdayLast) {
        activity = "Simulado";
      } else if (isSaturdaySecondLast) {
        activity = "Revisão";
      } else if (h === hoursPerDay - 1 && hoursPerDay >= 3) {
        activity = "Exercícios";
      } else if (h === 0) {
        activity = day % 2 === 1 ? "Videoaula" : "Leitura";
      }

      slots.push({
        id: `plan-d${day}-h${h}`,
        day,
        startTime: pad(startHour + h),
        endTime: pad(startHour + h + 1),
        subjectId,
        topicId: topic.id,
        activity,
      });
    }
  }

  return slots;
}

export function getCurrentPlanDay(): number {
  const jsDay = new Date().getDay(); // 0=Dom .. 6=Sáb
  if (jsDay === 0) return 1; // Domingo sugere planejamento de Segunda
  return jsDay;
}
