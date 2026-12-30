import { useCallback, useEffect, useState } from "react";
import type {
  NavRoute,
  ReviewItem,
  SimuladoAttempt,
  SubjectId,
  TafLogEntry,
  UserProgressState,
  VideoLesson,
} from "../types";
import { TOPIC_MAP } from "../data/syllabus";

const STORAGE_KEY = "aprova_gmi_imperatriz_state_v1";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_STATE: UserProgressState = {
  completedLessons: [],
  watchedVideos: [],
  studiedMindMaps: [],
  answeredQuestions: {},
  wrongNotebook: {},
  simuladoHistory: [],
  reviews: [],
  customVideos: [],
  studyHoursPerDay: 2,
  completedPlanSlots: {},
  tafLogs: [],
  tafSex: "M",
  lastVisited: {
    route: "materias",
    subjectId: "especificos",
    topicId: "esp-lei-1694",
    label: "Lei Municipal 1.694/2017",
  },
  streakDays: 0,
  lastStudyDate: "",
  studentName: "Futuro Guarda Municipal",
};

function loadState(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      answeredQuestions: parsed.answeredQuestions ?? {},
      wrongNotebook: parsed.wrongNotebook ?? {},
      completedPlanSlots: parsed.completedPlanSlots ?? {},
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      customVideos: Array.isArray(parsed.customVideos) ? parsed.customVideos : [],
      simuladoHistory: Array.isArray(parsed.simuladoHistory) ? parsed.simuladoHistory : [],
      tafLogs: Array.isArray(parsed.tafLogs) ? parsed.tafLogs : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function bumpStreak(state: UserProgressState): Pick<UserProgressState, "streakDays" | "lastStudyDate"> {
  const today = todayIso();
  if (state.lastStudyDate === today) {
    return { streakDays: Math.max(1, state.streakDays), lastStudyDate: today };
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yIso = yesterday.toISOString().slice(0, 10);
  if (state.lastStudyDate === yIso) {
    return { streakDays: state.streakDays + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}

function getWeekKey(): string {
  const d = new Date();
  const start = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${week}`;
}

export function useAppState() {
  const [state, setState] = useState<UserProgressState>(() => loadState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erro de cota se o navegador estiver em modo restrito
    }
  }, [state]);

  const setLastVisited = useCallback(
    (info: { route: NavRoute; subjectId?: SubjectId; topicId?: string; label?: string }) => {
      setState((prev) => ({
        ...prev,
        lastVisited: { ...prev.lastVisited, ...info },
      }));
    },
    []
  );

  const toggleLessonComplete = useCallback((topicId: string) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(topicId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== topicId)
        : [...prev.completedLessons, topicId];

      let reviews = prev.reviews;
      if (!exists) {
        const topic = TOPIC_MAP[topicId];
        if (topic) {
          const stages: Array<1 | 7 | 15 | 30> = [1, 7, 15, 30];
          const existingKeys = new Set(prev.reviews.map((r) => `${r.topicId}-${r.stageDays}`));
          const additions: ReviewItem[] = stages
            .filter((s) => !existingKeys.has(`${topicId}-${s}`))
            .map((stageDays) => ({
              topicId,
              subjectId: topic.subjectId,
              label: topic.title,
              stageDays,
              dueDate: addDaysIso(stageDays),
              completed: false,
            }));
          reviews = [...prev.reviews, ...additions];
        }
      }

      return {
        ...prev,
        completedLessons,
        reviews,
        ...(!exists ? bumpStreak(prev) : {}),
      };
    });
  }, []);

  const toggleVideoWatched = useCallback((videoId: string) => {
    setState((prev) => {
      const exists = prev.watchedVideos.includes(videoId);
      const watchedVideos = exists
        ? prev.watchedVideos.filter((id) => id !== videoId)
        : [...prev.watchedVideos, videoId];
      return {
        ...prev,
        watchedVideos,
        ...(!exists ? bumpStreak(prev) : {}),
      };
    });
  }, []);

  const addCustomVideo = useCallback((video: VideoLesson) => {
    setState((prev) => ({
      ...prev,
      customVideos: [video, ...prev.customVideos],
    }));
  }, []);

  const removeCustomVideo = useCallback((videoId: string) => {
    setState((prev) => ({
      ...prev,
      customVideos: prev.customVideos.filter((v) => v.id !== videoId),
    }));
  }, []);

  const toggleMindMapStudied = useCallback((topicId: string) => {
    setState((prev) => {
      const exists = prev.studiedMindMaps.includes(topicId);
      const studiedMindMaps = exists
        ? prev.studiedMindMaps.filter((id) => id !== topicId)
        : [...prev.studiedMindMaps, topicId];
      return {
        ...prev,
        studiedMindMaps,
        ...(!exists ? bumpStreak(prev) : {}),
      };
    });
  }, []);

  const recordAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setState((prev) => {
        const now = new Date().toISOString();
        const answeredQuestions = {
          ...prev.answeredQuestions,
          [questionId]: { selectedIndex, correct: isCorrect, answeredAt: now },
        };

        const wrongNotebook = { ...prev.wrongNotebook };
        if (!isCorrect) {
          const existing = wrongNotebook[questionId];
          wrongNotebook[questionId] = {
            questionId,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastWrongAt: now,
            lastSelectedIndex: selectedIndex,
            mastered: false,
          };
        } else if (wrongNotebook[questionId]) {
          wrongNotebook[questionId] = {
            ...wrongNotebook[questionId],
            mastered: true,
          };
        }

        return {
          ...prev,
          answeredQuestions,
          wrongNotebook,
          ...bumpStreak(prev),
        };
      });
    },
    []
  );

  const toggleWrongMastered = useCallback((questionId: string) => {
    setState((prev) => {
      const rec = prev.wrongNotebook[questionId];
      if (!rec) return prev;
      return {
        ...prev,
        wrongNotebook: {
          ...prev.wrongNotebook,
          [questionId]: { ...rec, mastered: !rec.mastered },
        },
      };
    });
  }, []);

  const saveSimuladoAttempt = useCallback((attempt: SimuladoAttempt) => {
    setState((prev) => ({
      ...prev,
      simuladoHistory: [attempt, ...prev.simuladoHistory],
      ...bumpStreak(prev),
    }));
  }, []);

  const toggleReviewComplete = useCallback((topicId: string, stageDays: 1 | 7 | 15 | 30) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) =>
        r.topicId === topicId && r.stageDays === stageDays
          ? { ...r, completed: !r.completed }
          : r
      ),
      ...bumpStreak(prev),
    }));
  }, []);

  const setStudyHoursPerDay = useCallback((hours: 1 | 2 | 3 | 4) => {
    setState((prev) => ({ ...prev, studyHoursPerDay: hours }));
  }, []);

  const togglePlanSlot = useCallback((slotId: string) => {
    const wk = getWeekKey();
    setState((prev) => {
      const current = prev.completedPlanSlots[wk] ?? [];
      const exists = current.includes(slotId);
      const next = exists ? current.filter((id) => id !== slotId) : [...current, slotId];
      return {
        ...prev,
        completedPlanSlots: { ...prev.completedPlanSlots, [wk]: next },
        ...(!exists ? bumpStreak(prev) : {}),
      };
    });
  }, []);

  const addTafLog = useCallback((entry: TafLogEntry) => {
    setState((prev) => ({
      ...prev,
      tafLogs: [entry, ...prev.tafLogs],
      ...bumpStreak(prev),
    }));
  }, []);

  const deleteTafLog = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tafLogs: prev.tafLogs.filter((l) => l.id !== id),
    }));
  }, []);

  const setTafSex = useCallback((sex: "M" | "F") => {
    setState((prev) => ({ ...prev, tafSex: sex }));
  }, []);

  const setStudentName = useCallback((studentName: string) => {
    setState((prev) => ({ ...prev, studentName }));
  }, []);

  const exportBackupJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aprova-gmi-backup-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackupJson = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserProgressState>;
      if (!parsed || typeof parsed !== "object") return false;
      setState({
        ...DEFAULT_STATE,
        ...parsed,
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    state,
    weekKey: getWeekKey(),
    setLastVisited,
    toggleLessonComplete,
    toggleVideoWatched,
    addCustomVideo,
    removeCustomVideo,
    toggleMindMapStudied,
    recordAnswer,
    toggleWrongMastered,
    saveSimuladoAttempt,
    toggleReviewComplete,
    setStudyHoursPerDay,
    togglePlanSlot,
    addTafLog,
    deleteTafLog,
    setTafSex,
    setStudentName,
    exportBackupJson,
    importBackupJson,
    resetProgress,
  };
}
