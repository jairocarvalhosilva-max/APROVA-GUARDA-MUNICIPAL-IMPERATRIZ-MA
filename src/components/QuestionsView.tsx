import { useMemo, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Search, XCircle } from "lucide-react";
import { ALL_QUESTIONS } from "../data/questions";
import { SUBJECTS, SUBJECT_MAP } from "../data/subjects";
import { TOPICS_BY_SUBJECT, TOPIC_MAP } from "../data/syllabus";
import type { Difficulty, SubjectId, UserProgressState } from "../types";

interface QuestionsViewProps {
  state: UserProgressState;
  initialSubjectId?: SubjectId;
  initialTopicId?: string;
  onRecordAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
}

const PAGE_SIZE = 15;

export function QuestionsView({
  state,
  initialSubjectId,
  initialTopicId,
  onRecordAnswer,
}: QuestionsViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | "all">(initialSubjectId || "all");
  const [topicFilter, setTopicFilter] = useState<string>(initialTopicId || "all");
  const [diffFilter, setDiffFilter] = useState<Difficulty | "all">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "unanswered" | "wrong" | "correct">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [revealed, setRevealed] = useState<Record<string, number>>({});

  const availableTopics = subjectFilter === "all" ? [] : TOPICS_BY_SUBJECT[subjectFilter];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (subjectFilter !== "all" && item.subjectId !== subjectFilter) return false;
      if (topicFilter !== "all" && item.topicId !== topicFilter) return false;
      if (diffFilter !== "all" && item.difficulty !== diffFilter) return false;
      const ans = state.answeredQuestions[item.id];
      if (statusFilter === "unanswered" && ans) return false;
      if (statusFilter === "wrong" && (!ans || ans.correct)) return false;
      if (statusFilter === "correct" && (!ans || !ans.correct)) return false;
      if (q) {
        const topicName = TOPIC_MAP[item.topicId]?.title.toLowerCase() || "";
        return item.statement.toLowerCase().includes(q) || topicName.includes(q);
      }
      return true;
    });
  }, [subjectFilter, topicFilter, diffFilter, statusFilter, search, state.answeredQuestions]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSelectOption = (questionId: string, optionIndex: number, correctIndex: number) => {
    setRevealed((prev) => ({ ...prev, [questionId]: optionIndex }));
    onRecordAnswer(questionId, optionIndex, optionIndex === correctIndex);
  };

  const resetFilters = () => {
    setSubjectFilter("all");
    setTopicFilter("all");
    setDiffFilter("all");
    setStatusFilter("all");
    setSearch("");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Banco de questões</h1>
          <p className="mt-1 text-sm text-slate-600">
            {ALL_QUESTIONS.length.toLocaleString("pt-BR")} questões inéditas estilo FSADU com 5 alternativas (A–E), gabarito e comentário completo.
          </p>
        </div>
        <div className="text-xs text-slate-500 tabular-nums">
          Exibindo <strong className="text-[#0B1F3A]">{filtered.length}</strong> questão(ões)
        </div>
      </header>

      {/* Painel de Filtros */}
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Buscar palavra-chave, artigo ou assunto..."
              className="min-h-[42px] w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-[#C99A2E]"
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value as SubjectId | "all");
              setTopicFilter("all");
              setPage(1);
            }}
            className="min-h-[42px] rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#C99A2E]"
          >
            <option value="all">Todas as matérias</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>{s.shortName}</option>
            ))}
          </select>

          <select
            value={diffFilter}
            onChange={(e) => {
              setDiffFilter(e.target.value as Difficulty | "all");
              setPage(1);
            }}
            className="min-h-[42px] rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#C99A2E]"
          >
            <option value="all">Qualquer dificuldade</option>
            <option value="Fácil">Fácil</option>
            <option value="Médio">Médio</option>
            <option value="Difícil">Difícil</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as "all" | "unanswered" | "wrong" | "correct");
              setPage(1);
            }}
            className="min-h-[42px] rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#C99A2E]"
          >
            <option value="all">Todos os status</option>
            <option value="unanswered">Não respondidas</option>
            <option value="wrong">Erradas</option>
            <option value="correct">Acertadas</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {availableTopics.length > 0 ? (
            <select
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                setPage(1);
              }}
              className="min-h-[38px] max-w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs outline-none focus:border-[#C99A2E]"
            >
              <option value="all">Todos os assuntos da disciplina</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>{String(t.chapter).padStart(2, "0")}. {t.title}</option>
              ))}
            </select>
          ) : (
            <span className="text-xs text-slate-500">
              Selecione uma disciplina para filtrar por capítulo específico.
            </span>
          )}

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpar filtros
          </button>
        </div>
      </section>

      {/* Lista de Questões */}
      <div className="space-y-4">
        {visible.map((q, i) => {
          const globalNum = (safePage - 1) * PAGE_SIZE + i + 1;
          const prevSaved = state.answeredQuestions[q.id];
          const chosen = revealed[q.id] ?? prevSaved?.selectedIndex;
          const isAnswered = chosen !== undefined;
          const isCorrect = isAnswered && chosen === q.correctIndex;

          return (
            <article key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">#{String(globalNum).padStart(3, "0")}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{SUBJECT_MAP[q.subjectId].shortName}</span>
                <span aria-hidden="true">·</span>
                <span>{TOPIC_MAP[q.topicId]?.title}</span>
                <span aria-hidden="true">·</span>
                <span>Nível {q.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span>{q.sourceLabel}</span>
              </div>

              <p className="mt-3 whitespace-pre-line text-[15px] font-medium leading-relaxed text-[#0F1D32]">
                {q.statement}
              </p>

              <div className="mt-4 space-y-2">
                {q.options.map((opt, oi) => {
                  const letter = String.fromCharCode(65 + oi);
                  let cls = "border-slate-200 bg-white text-slate-700 hover:border-[#0B1F3A]/40 hover:bg-slate-50";
                  if (isAnswered) {
                    if (oi === q.correctIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-medium";
                    else if (oi === chosen) cls = "border-rose-400 bg-rose-50 text-rose-950";
                    else cls = "border-slate-100 bg-slate-50/50 text-slate-500";
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => handleSelectOption(q.id, oi, q.correctIndex)}
                      className={`flex min-h-[46px] w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${cls}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold">{letter})</span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-4 rounded-xl border p-4 text-sm ${
                    isCorrect
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                      : "border-rose-200 bg-rose-50/70 text-rose-950"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {isCorrect ? <CheckCircle2 className="h-4 w-4 text-emerald-700" /> : <XCircle className="h-4 w-4 text-rose-700" />}
                    <span>
                      {isCorrect
                        ? "Parabéns! Você acertou."
                        : `Gabarito: alternativa ${String.fromCharCode(65 + q.correctIndex)}. Questão salva no Caderno de Erros.`}
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-800">{q.explanation}</p>
                </div>
              )}
            </article>
          );
        })}

        {visible.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Nenhuma questão encontrada com os filtros atuais. Clique em “Limpar filtros”.
          </div>
        )}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1F3A] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            Página {safePage} de {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1F3A] disabled:opacity-40 cursor-pointer"
          >
            Próxima
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
