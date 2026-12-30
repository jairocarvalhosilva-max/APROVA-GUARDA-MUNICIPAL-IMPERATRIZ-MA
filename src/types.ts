export type SubjectId =
  | "portugues"
  | "informatica"
  | "rlm"
  | "imperatriz"
  | "especificos";

export type Difficulty = "Fácil" | "Médio" | "Difícil";

export type NavRoute =
  | "inicio"
  | "materias"
  | "videoaulas"
  | "mapas"
  | "questoes"
  | "simulados"
  | "plano"
  | "revisoes"
  | "desempenho"
  | "taf"
  | "professor";

export interface MindMapBranch {
  label: string;
  items: string[];
  color: string;
}

export interface MindMapData {
  center: string;
  subtitle: string;
  branches: MindMapBranch[];
  formulaOrArticle?: string;
  comparison?: { leftTitle: string; leftItems: string[]; rightTitle: string; rightItems: string[] };
  visualSummary: string;
}

export interface LessonExercise {
  question: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface Topic {
  id: string;
  subjectId: SubjectId;
  chapter: number;
  title: string;
  durationMinutes: number;
  priority: "Alta" | "Média" | "Essencial";
  editalSubtopics: string[];
  explanation: string[];
  examples: { title: string; detail: string }[];
  summary: string[];
  examTips: string[];
  traps: string[];
  exercises: LessonExercise[];
  finalReview: string[];
  mindMap: MindMapData;
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  examQuestions: number;
  weightLabel: string;
  description: string;
  color: string;
}

export interface VideoLesson {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  title: string;
  channel: string;
  duration: string;
  level: "Básico ao Avançado" | "Teoria + Questões" | "Revisão" | "Legislação";
  youtubeId?: string;
  isCustom?: boolean;
  description: string;
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  statement: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  explanation: string;
  difficulty: Difficulty;
  sourceLabel: string;
}

export interface SimuladoAttempt {
  id: string;
  simuladoId: string;
  title: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  scorePercent: number;
  durationSeconds: number;
  completedAt: string;
  bySubject: Record<SubjectId, { total: number; correct: number }>;
  answers: Record<string, number>;
}

export interface ReviewItem {
  topicId: string;
  subjectId: SubjectId;
  label: string;
  stageDays: 1 | 7 | 15 | 30;
  dueDate: string; // ISO date
  completed: boolean;
}

export interface WrongQuestionRecord {
  questionId: string;
  wrongCount: number;
  lastWrongAt: string;
  lastSelectedIndex: number;
  mastered: boolean;
}

export interface StudySlot {
  id: string;
  day: number; // 1 = Segunda .. 6 = Sábado
  startTime: string;
  endTime: string;
  subjectId: SubjectId;
  topicId: string;
  activity: "Videoaula" | "Leitura" | "Exercícios" | "Revisão" | "Simulado" | "Mapa Mental";
}

export interface TafLogEntry {
  id: string;
  date: string;
  modalityId: string;
  value: number;
  sex: "M" | "F";
  passed: boolean;
  note?: string;
}

export interface UserProgressState {
  completedLessons: string[];
  watchedVideos: string[];
  studiedMindMaps: string[];
  answeredQuestions: Record<string, { selectedIndex: number; correct: boolean; answeredAt: string }>;
  wrongNotebook: Record<string, WrongQuestionRecord>;
  simuladoHistory: SimuladoAttempt[];
  reviews: ReviewItem[];
  customVideos: VideoLesson[];
  studyHoursPerDay: 1 | 2 | 3 | 4;
  completedPlanSlots: Record<string, string[]>; // weekKey -> slotIds
  tafLogs: TafLogEntry[];
  tafSex: "M" | "F";
  lastVisited: { route: NavRoute; subjectId?: SubjectId; topicId?: string; label?: string };
  streakDays: number;
  lastStudyDate: string;
  studentName: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: string;
  subject?: string;
  createdAt: string;
}
