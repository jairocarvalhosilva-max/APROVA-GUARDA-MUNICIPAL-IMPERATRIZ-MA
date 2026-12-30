import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Flag, Grid, Play, Trophy, XCircle } from "lucide-react";
import {
  SIMULADO_BLUEPRINTS,
  generateSimuladoQuestions,
  type SimuladoBlueprint,
} from "../data/questions";
import { SUBJECTS, SUBJECT_MAP } from "../data/subjects";
import { TOPIC_MAP } from "../data/syllabus";
import type { NavRoute, Question, SimuladoAttempt, SubjectId, UserProgressState } from "../types";
import { FsaduAnalysisSection } from "./FsaduAnalysisSection";

interface SimuladosViewProps {
  state: UserProgressState;
  onSaveAttempt: (attempt: SimuladoAttempt) => void;
  onRecordAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onNavigate?: (route: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => void;
}

function formatTime(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function SimuladosView({ state, onSaveAttempt, onRecordAnswer, onNavigate }: SimuladosViewProps) {
  const [activeBlueprint, setActiveBlueprint] = useState<SimuladoBlueprint | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [result, setResult] = useState<{ attempt: SimuladoAttempt; questions: Question[] } | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "blank">("all");

  useEffect(() => {
    if (!activeBlueprint || result) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeBlueprint, result]);

  const startExam = (bp: SimuladoBlueprint) => {
    const qs = generateSimuladoQuestions(bp);
    setActiveBlueprint(bp);
    setQuestions(qs);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(bp.durationMinutes * 60);
    setResult(null);
    setShowGrid(false);
  };

  const finishExam = () => {
    if (!activeBlueprint) return;
    const bySubject: Record<SubjectId, { total: number; correct: number }> = {
      especificos: { total: 0, correct: 0 },
      portugues: { total: 0, correct: 0 },
      informatica: { total: 0, correct: 0 },
      imperatriz: { total: 0, correct: 0 },
      rlm: { total: 0, correct: 0 },
    };
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    questions.forEach((q) => {
      bySubject[q.subjectId].total++;
      const ans = answers[q.id];
      if (ans === undefined) {
        blankCount++;
      } else if (ans === q.correctIndex) {
        correctCount++;
        bySubject[q.subjectId].correct++;
        onRecordAnswer(q.id, ans, true);
      } else {
        wrongCount++;
        onRecordAnswer(q.id, ans, false);
      }
    });

    const elapsed = Math.max(1, activeBlueprint.durationMinutes * 60 - secondsLeft);
    const attempt: SimuladoAttempt = {
      id: `att-${Date.now()}`,
      simuladoId: activeBlueprint.id,
      title: activeBlueprint.title,
      totalQuestions: questions.length,
      correctCount,
      wrongCount,
      blankCount,
      scorePercent: Math.round((correctCount / questions.length) * 100),
      durationSeconds: elapsed,
      completedAt: new Date().toISOString(),
      bySubject,
      answers,
    };

    onSaveAttempt(attempt);
    setResult({ attempt, questions });
  };

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  // Tela de Resultado & Gabarito Comentado
  if (result) {
    const { attempt } = result;
    const reviewQuestions = result.questions.filter((q) => {
      const a = attempt.answers[q.id];
      if (reviewFilter === "wrong") return a !== undefined && a !== q.correctIndex;
      if (reviewFilter === "blank") return a === undefined;
      return true;
    });

    return (
      <div className="space-y-6">
        <header className="rounded-2xl bg-[#0B1F3A] p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#DFB654]">Resultado final · {attempt.title}</div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                {attempt.correctCount} de {attempt.totalQuestions} acertos ({attempt.scorePercent}%)
              </h1>
              <p className="text-xs text-slate-300 tabular-nums">
                Tempo gasto: {formatTime(attempt.durationSeconds)} · {attempt.wrongCount} erro(s) · {attempt.blankCount} em branco
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setActiveBlueprint(null);
              }}
              className="min-h-[44px] rounded-xl bg-[#C99A2E] px-5 text-sm font-semibold text-[#071527] hover:bg-[#DFB654] cursor-pointer"
            >
              Voltar aos simulados
            </button>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-bold text-[#0B1F3A]">Desempenho por matéria</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SUBJECTS.map((s) => {
              const data = attempt.bySubject[s.id];
              const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
              return (
                <div key={s.id} className="rounded-xl border border-slate-200 p-3.5">
                  <div className="text-xs font-semibold text-[#0B1F3A]">{s.shortName}</div>
                  <div className="mt-1 font-mono text-xl font-bold text-[#0B1F3A] tabular-nums">{pct}%</div>
                  <div className="text-[11px] text-slate-500 tabular-nums">{data.correct}/{data.total} acertos</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Gabarito comentado</h2>
            <div className="flex gap-2">
              {[
                { id: "all", label: `Todas (${result.questions.length})` },
                { id: "wrong", label: `Erradas (${attempt.wrongCount})` },
                { id: "blank", label: `Em branco (${attempt.blankCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id as "all" | "wrong" | "blank")}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                    reviewFilter === tab.id ? "bg-[#0B1F3A] text-white" : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {reviewQuestions.slice(0, 100).map((q, idx) => {
              const userAns = attempt.answers[q.id];
              const ok = userAns === q.correctIndex;
              return (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-[#0B1F3A]">#{idx + 1}</span>
                    <span>·</span>
                    <span>{SUBJECT_MAP[q.subjectId].shortName}</span>
                    <span>·</span>
                    <span>{TOPIC_MAP[q.topicId]?.title}</span>
                    <span>·</span>
                    <span className={ok ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"}>
                      {userAns === undefined ? "Em branco" : ok ? "Correta" : "Errada"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#0F1D32]">{q.statement}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Gabarito: {String.fromCharCode(65 + q.correctIndex)}) {q.options[q.correctIndex]}
                    </span>
                    {userAns !== undefined && !ok && (
                      <span className="inline-flex items-center gap-1 text-rose-700">
                        <XCircle className="h-3.5 w-3.5" />
                        Sua marcação: {String.fromCharCode(65 + userAns)}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // Sala de Prova Ativa
  if (activeBlueprint && questions.length > 0) {
    const q = questions[currentIdx];
    const selected = answers[q.id];
    const isFlagged = !!flagged[q.id];

    return (
      <div className="space-y-4">
        {/* Top bar da sala de prova */}
        <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm lg:top-0">
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-[#0B1F3A]">{activeBlueprint.title}</div>
            <div className="text-xs text-slate-500 tabular-nums">
              Questão {currentIdx + 1}/{questions.length} · {answeredCount} respondida(s)
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 font-mono text-xs font-semibold text-[#DFB654] tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {formatTime(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setShowGrid((s) => !s)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-[#0B1F3A] cursor-pointer"
            >
              <Grid className="h-3.5 w-3.5" />
              Cartão
            </button>
            <button
              type="button"
              onClick={finishExam}
              className="min-h-[38px] rounded-lg bg-[#C99A2E] px-3.5 text-xs font-bold text-[#071527] hover:bg-[#DFB654] cursor-pointer whitespace-nowrap"
            >
              Finalizar prova
            </button>
          </div>
        </div>

        {/* Cartão de Respostas expansível */}
        {showGrid && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-bold text-[#0B1F3A]">Cartão de respostas</span>
              <span>Azul = respondida · Dourado = revisão · Branco = em aberto</span>
            </div>
            <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 md:grid-cols-16">
              {questions.map((item, i) => {
                const isAns = answers[item.id] !== undefined;
                const isFl = !!flagged[item.id];
                const isCur = i === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(i);
                      setShowGrid(false);
                    }}
                    className={`flex h-9 items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums transition cursor-pointer ${
                      isCur
                        ? "ring-2 ring-[#0B1F3A] bg-[#FBF4E1] text-[#0B1F3A]"
                        : isFl
                        ? "bg-[#C99A2E] text-[#071527]"
                        : isAns
                        ? "bg-[#0B1F3A] text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Questão Atual */}
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0B1F3A]">{SUBJECT_MAP[q.subjectId].shortName}</span>
              <span>·</span>
              <span>{TOPIC_MAP[q.topicId]?.title}</span>
              <span>·</span>
              <span>{q.difficulty}</span>
            </div>
            <button
              type="button"
              onClick={() => setFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                isFlagged ? "bg-[#FBF4E1] text-[#A37618]" : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {isFlagged ? "Marcada p/ revisão" : "Marcar revisão"}
            </button>
          </div>

          <p className="mt-4 whitespace-pre-line text-base font-medium leading-relaxed text-[#0F1D32]">
            {currentIdx + 1}. {q.statement}
          </p>

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, oi) => {
              const letter = String.fromCharCode(65 + oi);
              const active = selected === oi;
              return (
                <button
                  key={oi}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                  className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition cursor-pointer ${
                    active
                      ? "border-[#0B1F3A] bg-[#0B1F3A]/6 font-semibold text-[#0B1F3A]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#C99A2E]"
                  }`}
                >
                  <span className="font-mono text-xs font-bold">{letter})</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 text-xs font-semibold text-[#0B1F3A] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>
            <button
              type="button"
              onClick={() => {
                if (currentIdx < questions.length - 1) setCurrentIdx((i) => i + 1);
                else setShowGrid(true);
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-5 text-xs font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
            >
              {currentIdx < questions.length - 1 ? "Próxima" : "Ver cartão final"}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  // Lista de Simulados Disponíveis
  const officialList = SIMULADO_BLUEPRINTS.filter((b) => b.officialDistribution);
  const full100List = SIMULADO_BLUEPRINTS.filter((b) => !b.officialDistribution);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-[#0B1F3A]">Simulados</h1>
        <p className="mt-1 text-sm text-slate-600">
          Reproduza a prova real com cronômetro, cartão de respostas, correção automática e gabarito comentado.
        </p>
      </header>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#0B1F3A]">5 Testes Oficiais FSADU (80 questões cada)</h2>
            <p className="mt-1 text-xs text-slate-600">
              Estrutura exata do edital: 15 Português · 10 Informática · 7 Raciocínio Lógico · 8 Imperatriz–MA · 40 Conhecimentos Específicos · 4h de prova.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#A37618]">
            400 questões inéditas sem repetição entre os 5 testes
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {officialList.map((bp, index) => {
            const attempts = state.simuladoHistory.filter((h) => h.simuladoId === bp.id);
            const best = attempts.length > 0 ? Math.max(...attempts.map((a) => a.scorePercent)) : null;
            return (
              <div
                key={bp.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(11,31,58,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#9E7216]">
                      {bp.badge || `Teste ${String(index + 1).padStart(2, "0")} · Edital FSADU`}
                    </span>
                    {best !== null && (
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        Melhor: {best}%
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#0B1F3A]">{bp.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{bp.subtitle}</p>
                  {bp.focus && (
                    <p className="mt-3 rounded-xl bg-[#F5F7FB] px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-700">
                      <span className="font-semibold text-[#0B1F3A]">Foco do caderno:</span> {bp.focus}
                    </p>
                  )}
                  <p className="mt-3 text-[11px] text-slate-500 tabular-nums">
                    40 Específicos · 15 PT · 10 INF · 8 Imperatriz · 7 RLM · 4h
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startExam(bp)}
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] text-xs font-semibold text-white transition-colors hover:bg-[#1B3D6B] cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" />
                  {best !== null ? "Refazer teste FSADU" : "Iniciar teste FSADU"}
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-500">
          Observação: questões inéditas elaboradas no estilo da banca Fundação Sousândrade (FSADU) com base nos conteúdos oficiais do edital — não correspondem a provas oficiais vazadas ou aplicadas anteriormente.
        </p>
      </section>

      <FsaduAnalysisSection onNavigate={onNavigate} />

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#0B1F3A]">Simulados completos (100 questões)</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {full100List.map((bp) => (
            <div key={bp.id} className="surface-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{bp.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{bp.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => startExam(bp)}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C99A2E] px-5 text-xs font-bold text-[#071527] hover:bg-[#DFB654] sm:mt-0 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                Iniciar (100q)
              </button>
            </div>
          ))}
        </div>
      </section>

      {state.simuladoHistory.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
            <Trophy className="h-4 w-4 text-[#C99A2E]" />
            Histórico de simulados realizados
          </h2>
          <div className="divide-y divide-slate-100">
            {state.simuladoHistory.slice(0, 10).map((att) => (
              <div key={att.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <div>
                  <div className="font-semibold text-[#0B1F3A]">{att.title}</div>
                  <div className="text-xs text-slate-500">
                    {new Date(att.completedAt).toLocaleDateString("pt-BR")} · Tempo: {formatTime(att.durationSeconds)}
                  </div>
                </div>
                <div className="font-mono text-sm font-bold text-[#0B1F3A] tabular-nums">
                  {att.correctCount}/{att.totalQuestions} ({att.scorePercent}%)
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
