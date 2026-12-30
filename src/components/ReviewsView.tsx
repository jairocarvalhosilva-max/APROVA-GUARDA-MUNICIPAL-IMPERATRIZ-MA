import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";
import { QUESTION_MAP } from "../data/questions";
import { SUBJECTS, SUBJECT_MAP } from "../data/subjects";
import { TOPIC_MAP } from "../data/syllabus";
import type { NavRoute, SubjectId, UserProgressState } from "../types";

interface ReviewsViewProps {
  state: UserProgressState;
  onToggleReview: (topicId: string, stageDays: 1 | 7 | 15 | 30) => void;
  onToggleWrongMastered: (questionId: string) => void;
  onRecordAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onNavigate: (route: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => void;
}

type TabId = "ciclo" | "erros" | "reforco";

const STAGES: Array<{ days: 1 | 7 | 15 | 30; title: string; desc: string }> = [
  { days: 1, title: "24 horas", desc: "Fixação imediata após concluir a aula" },
  { days: 7, title: "7 dias", desc: "Reforço semanal contra esquecimento" },
  { days: 15, title: "15 dias", desc: "Consolidação de médio prazo" },
  { days: 30, title: "30 dias", desc: "Memória de longo prazo pré-prova" },
];

const LETTERS = ["A", "B", "C", "D", "E"];

function formatDateBr(iso: string): string {
  const parts = iso.slice(0, 10).split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function ReviewsView({
  state,
  onToggleReview,
  onToggleWrongMastered,
  onRecordAnswer,
  onNavigate,
}: ReviewsViewProps) {
  const [activeTab, setActiveTab] = useState<TabId>("ciclo");
  const [retrySelection, setRetrySelection] = useState<Record<string, number>>({});
  const [showMasteredErrors, setShowMasteredErrors] = useState(false);

  const todayIso = new Date().toISOString().slice(0, 10);

  const pendingReviewsCount = state.reviews.filter((r) => !r.completed).length;
  const dueNowCount = state.reviews.filter((r) => !r.completed && r.dueDate <= todayIso).length;

  const wrongRecords = useMemo(() => {
    return Object.values(state.wrongNotebook)
      .filter((w) => QUESTION_MAP[w.questionId])
      .sort((a, b) => {
        if (a.mastered !== b.mastered) return a.mastered ? 1 : -1;
        return b.lastWrongAt.localeCompare(a.lastWrongAt);
      });
  }, [state.wrongNotebook]);

  const pendingWrongCount = wrongRecords.filter((w) => !w.mastered).length;
  const visibleWrong = showMasteredErrors
    ? wrongRecords
    : wrongRecords.filter((w) => !w.mastered);

  const subjectDiagnostics = useMemo(() => {
    return SUBJECTS.map((subj) => {
      const answeredForSubj = Object.entries(state.answeredQuestions).filter(([qid]) => {
        const q = QUESTION_MAP[qid];
        return q && q.subjectId === subj.id;
      });
      const total = answeredForSubj.length;
      const correct = answeredForSubj.filter(([, a]) => a.correct).length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;
      const pendingErrors = wrongRecords.filter(
        (w) => !w.mastered && QUESTION_MAP[w.questionId]?.subjectId === subj.id
      ).length;
      return {
        subject: subj,
        total,
        correct,
        accuracy,
        pendingErrors,
      };
    }).sort((a, b) => {
      if (a.accuracy === null && b.accuracy === null) return b.subject.examQuestions - a.subject.examQuestions;
      if (a.accuracy === null) return 1;
      if (b.accuracy === null) return -1;
      return a.accuracy - b.accuracy;
    });
  }, [state.answeredQuestions, wrongRecords]);

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#A37618]">
          <RotateCcw className="h-4 w-4" />
          <span>Revisão inteligente e caderno de erros</span>
        </div>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0B1F3A]">
          Revisões programadas
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600">
          Toda aula concluída gera automaticamente revisões de 24 horas, 7, 15 e 30 dias. Todas as questões que você errar ficam salvas no Caderno de Erros até você dominar o assunto.
        </p>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {[
            { id: "ciclo" as TabId, label: `Ciclo 24h / 7 / 15 / 30d (${pendingReviewsCount})` },
            { id: "erros" as TabId, label: `Caderno de erros (${pendingWrongCount})` },
            { id: "reforco" as TabId, label: "Matérias para reforçar" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Aba 1: Ciclo de Revisões Espaçadas */}
      {activeTab === "ciclo" && (
        <div className="space-y-5">
          {dueNowCount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C99A2E]/40 bg-[#FBF4E1] px-5 py-4">
              <div className="flex items-center gap-3 text-sm text-[#0B1F3A]">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#A37618]" />
                <span>
                  Você tem <strong className="tabular-nums">{dueNowCount}</strong> revisão(ões) prevista(s) para hoje ou em atraso.
                </span>
              </div>
            </div>
          )}

          {state.reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
              <h2 className="mt-3 text-base font-bold text-[#0B1F3A]">
                Nenhuma revisão agendada ainda
              </h2>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
                Conclua sua primeira aula em Minhas matérias para ativar automaticamente o ciclo de 24 horas, 7 dias, 15 dias e 30 dias.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("materias")}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
              >
                Ir para Minhas matérias
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {STAGES.map((stage) => {
                const items = state.reviews
                  .filter((r) => r.stageDays === stage.days)
                  .sort((a, b) => {
                    if (a.completed !== b.completed) return a.completed ? 1 : -1;
                    return a.dueDate.localeCompare(b.dueDate);
                  });
                const done = items.filter((i) => i.completed).length;

                return (
                  <div
                    key={stage.days}
                    className="flex flex-col rounded-2xl border border-slate-200/85 bg-white"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                      <div>
                        <h2 className="text-base font-bold text-[#0B1F3A]">
                          Revisão de {stage.title}
                        </h2>
                        <p className="text-xs text-slate-500">{stage.desc}</p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums">
                        {done}/{items.length}
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100 p-2">
                      {items.map((item) => {
                        const subj = SUBJECT_MAP[item.subjectId];
                        const isDue = !item.completed && item.dueDate <= todayIso;

                        return (
                          <div
                            key={`${item.topicId}-${item.stageDays}`}
                            className={`flex items-start gap-3 rounded-xl p-3 ${
                              item.completed
                                ? "bg-emerald-50/45"
                                : isDue
                                  ? "bg-[#FBF4E1]/50"
                                  : "hover:bg-slate-50"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onToggleReview(item.topicId, item.stageDays)}
                              aria-label={item.completed ? "Desmarcar revisão" : "Concluir revisão"}
                              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-[#0B1F3A] cursor-pointer"
                            >
                              {item.completed ? (
                                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                              ) : (
                                <Circle className="h-5 w-5" />
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
                                <span className="font-semibold" style={{ color: subj.color }}>
                                  {subj.shortName}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className={`tabular-nums ${isDue ? "font-semibold text-[#A37618]" : ""}`}>
                                  {isDue ? "Hoje / pendente" : `Data: ${formatDateBr(item.dueDate)}`}
                                </span>
                              </div>
                              <p
                                className={`mt-0.5 text-sm font-semibold ${
                                  item.completed ? "text-slate-500 line-through" : "text-[#0B1F3A]"
                                }`}
                              >
                                {item.label}
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-3 text-xs font-semibold">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onNavigate("mapas", {
                                      subjectId: item.subjectId,
                                      topicId: item.topicId,
                                    })
                                  }
                                  className="text-[#0B1F3A] hover:text-[#A37618] cursor-pointer"
                                >
                                  Ver mapa mental →
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onNavigate("questoes", {
                                      subjectId: item.subjectId,
                                      topicId: item.topicId,
                                    })
                                  }
                                  className="text-[#A37618] hover:text-[#0B1F3A] cursor-pointer"
                                >
                                  Resolver questões →
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Aba 2: Caderno de Erros */}
      {activeTab === "erros" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              {pendingWrongCount === 0
                ? "Excelente: nenhuma questão pendente no caderno de erros."
                : `${pendingWrongCount} questão(ões) aguardando revisão. Acerte novamente para marcar como dominada.`}
            </p>
            {wrongRecords.some((w) => w.mastered) && (
              <button
                type="button"
                onClick={() => setShowMasteredErrors((v) => !v)}
                className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
              >
                {showMasteredErrors ? "Ocultar já dominadas" : "Mostrar também dominadas"}
              </button>
            )}
          </div>

          {visibleWrong.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h2 className="mt-3 text-base font-bold text-[#0B1F3A]">
                Caderno de erros limpo
              </h2>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
                Resolva questões no Banco de Questões ou faça um Simulado. Todo erro será registrado automaticamente aqui com o gabarito comentado.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("questoes")}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
              >
                Ir para Banco de questões
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleWrong.map((rec) => {
                const q = QUESTION_MAP[rec.questionId];
                if (!q) return null;
                const subj = SUBJECT_MAP[q.subjectId];
                const topic = TOPIC_MAP[q.topicId];
                const chosen = retrySelection[q.id];
                const answeredNow = chosen !== undefined;
                const isRightNow = answeredNow && chosen === q.correctIndex;

                return (
                  <article
                    key={q.id}
                    className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2 text-slate-500">
                        <span className="font-semibold" style={{ color: subj.color }}>
                          {subj.shortName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{topic?.title || "Assunto do edital"}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-rose-700 tabular-nums">
                          Errada {rec.wrongCount}x
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleWrongMastered(q.id)}
                        className={`min-h-[38px] rounded-lg border px-3 text-xs font-semibold transition cursor-pointer ${
                          rec.mastered
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "border-slate-200 bg-slate-50 text-[#0B1F3A] hover:border-[#C99A2E]"
                        }`}
                      >
                        {rec.mastered ? "Dominada ✓" : "Marcar como dominada"}
                      </button>
                    </div>

                    <p className="mt-3 text-sm font-medium leading-relaxed text-[#0B1F3A] sm:text-base">
                      {q.statement}
                    </p>

                    <div className="mt-4 space-y-2">
                      {q.options.map((opt, idx) => {
                        let cls = "border-slate-200 bg-white text-slate-800 hover:border-[#0B1F3A]/40";
                        if (answeredNow) {
                          if (idx === q.correctIndex) {
                            cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                          } else if (idx === chosen) {
                            cls = "border-rose-400 bg-rose-50 text-rose-950";
                          } else {
                            cls = "border-slate-100 bg-slate-50 text-slate-500";
                          }
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setRetrySelection((prev) => ({ ...prev, [q.id]: idx }));
                              onRecordAnswer(q.id, idx, idx === q.correctIndex);
                            }}
                            className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${cls}`}
                          >
                            <span className="mt-0.5 font-mono text-xs font-bold">{LETTERS[idx]})</span>
                            <span className="flex-1">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {answeredNow && (
                      <div
                        className={`mt-4 rounded-xl border p-4 text-sm ${
                          isRightNow
                            ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                            : "border-rose-200 bg-rose-50 text-rose-950"
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold">
                          {isRightNow ? (
                            <>
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                              Acertou na revisão! Questão marcada como dominada.
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4 text-rose-600" />
                              Resposta correta: {LETTERS[q.correctIndex]}. Continue revisando!
                            </>
                          )}
                        </div>
                        <p className="mt-1.5 leading-relaxed">{q.explanation}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Aba 3: Diagnóstico de Matérias para Reforçar */}
      {activeTab === "reforco" && (
        <div className="grid gap-4 md:grid-cols-2">
          {subjectDiagnostics.map(({ subject, total, correct, accuracy, pendingErrors }) => {
            const needsFocus = accuracy !== null && accuracy < 70;
            const statusText =
              accuracy === null
                ? "Sem questões respondidas ainda"
                : accuracy >= 80
                  ? "Desempenho sólido"
                  : accuracy >= 70
                    ? "Bom ritmo · vale revisar erros"
                    : "Prioridade de reforço";

            return (
              <div
                key={subject.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold" style={{ color: subject.color }}>
                      {subject.weightLabel}
                    </span>
                    <span className={needsFocus ? "font-semibold text-rose-700" : "font-medium"}>
                      {statusText}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#0B1F3A]">{subject.name}</h3>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl font-bold text-[#0B1F3A] tabular-nums">
                      {accuracy !== null ? `${accuracy}%` : "—"}
                    </span>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {total > 0 ? `${correct}/${total} acertos` : "0 respondidas"}
                      {pendingErrors > 0 ? ` · ${pendingErrors} erro(s) pendente(s)` : ""}
                    </span>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${accuracy ?? 0}%`,
                        backgroundColor:
                          accuracy === null
                            ? "#CBD5E1"
                            : accuracy >= 80
                              ? "#059669"
                              : accuracy >= 70
                                ? "#C99A2E"
                                : "#BE123C",
                      }}
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate("questoes", { subjectId: subject.id })}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 text-xs font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
                  >
                    <Target className="h-3.5 w-3.5" />
                    Praticar questões
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("materias", { subjectId: subject.id })}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Revisar teoria
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
