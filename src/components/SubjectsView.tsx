import { useState } from "react";
import { AlertTriangle, BookOpen, CheckCircle2, ChevronRight, Lightbulb, ListChecks, Network, PlayCircle, Sparkles, Target } from "lucide-react";
import { SUBJECTS, SUBJECT_MAP } from "../data/subjects";
import { TOPICS_BY_SUBJECT, TOPIC_MAP } from "../data/syllabus";
import { VERIFIED_YOUTUBE_VIDEOS } from "../data/videos";
import type { NavRoute, SubjectId, UserProgressState } from "../types";
import { FsaduAnalysisSection } from "./FsaduAnalysisSection";

interface SubjectsViewProps {
  state: UserProgressState;
  initialSubjectId?: SubjectId;
  initialTopicId?: string;
  onToggleLesson: (topicId: string) => void;
  onNavigate: (route: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => void;
  onVisitTopic: (subjectId: SubjectId, topicId: string, label: string) => void;
}

type LessonTab = "explicacao" | "exemplos" | "resumo" | "pegadinhas" | "exercicios" | "revisao";

export function SubjectsView({
  state,
  initialSubjectId,
  initialTopicId,
  onToggleLesson,
  onNavigate,
  onVisitTopic,
}: SubjectsViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubjectId || "especificos");
  const topics = TOPICS_BY_SUBJECT[selectedSubject];
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId && TOPIC_MAP[initialTopicId]?.subjectId === (initialSubjectId || "especificos")
      ? initialTopicId
      : topics[0].id
  );
  const [activeTab, setActiveTab] = useState<LessonTab>("explicacao");
  const [selectedOpt, setSelectedOpt] = useState<Record<string, number>>({});

  const topic = TOPIC_MAP[selectedTopicId]?.subjectId === selectedSubject ? TOPIC_MAP[selectedTopicId] : topics[0];
  const isDone = state.completedLessons.includes(topic.id);
  const relatedVideos = [...VERIFIED_YOUTUBE_VIDEOS, ...state.customVideos].filter((v) => v.topicId === topic.id);

  const handleSelectSubject = (sid: SubjectId) => {
    setSelectedSubject(sid);
    const first = TOPICS_BY_SUBJECT[sid][0];
    setSelectedTopicId(first.id);
    setActiveTab("explicacao");
    onVisitTopic(sid, first.id, first.title);
  };

  const handleSelectTopic = (tid: string) => {
    setSelectedTopicId(tid);
    setActiveTab("explicacao");
    const t = TOPIC_MAP[tid];
    if (t) onVisitTopic(t.subjectId, t.id, t.title);
  };

  const tabs: Array<{ id: LessonTab; label: string }> = [
    { id: "explicacao", label: "Explicação" },
    { id: "exemplos", label: "Exemplos" },
    { id: "resumo", label: "Resumo e prova" },
    { id: "pegadinhas", label: "Pegadinhas" },
    { id: "exercicios", label: "Exercícios" },
    { id: "revisao", label: "Revisão final" },
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Minhas matérias</h1>
          <p className="mt-1 text-sm text-slate-600">
            Conteúdo completo do zero ao avançado organizado por disciplina e capítulo do edital.
          </p>
        </div>

        {/* Discipline selector bar */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {SUBJECTS.map((subj) => {
            const list = TOPICS_BY_SUBJECT[subj.id];
            const doneCount = list.filter((t) => state.completedLessons.includes(t.id)).length;
            const active = selectedSubject === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => handleSelectSubject(subj.id)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-left text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#C99A2E]"
                }`}
              >
                <span>{subj.shortName}</span>
                <span className={`ml-2 font-mono tabular-nums ${active ? "text-[#DFB654]" : "text-slate-400"}`}>
                  {doneCount}/{list.length}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Lista de capítulos */}
        <aside className="lg:col-span-4">
          <div className="surface-card rounded-2xl p-3">
            <div className="flex items-center justify-between px-2 pb-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0B1F3A]">{SUBJECT_MAP[selectedSubject].shortName}</span>
              <span className="tabular-nums">{SUBJECT_MAP[selectedSubject].examQuestions} questões na prova</span>
            </div>
            <div className="max-h-[440px] space-y-1 overflow-y-auto lg:max-h-[680px]">
              {topics.map((t) => {
                const done = state.completedLessons.includes(t.id);
                const active = t.id === topic.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTopic(t.id)}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition cursor-pointer ${
                      active ? "bg-[#0B1F3A]/6 text-[#0B1F3A]" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-semibold tabular-nums ${
                        done
                          ? "bg-emerald-600 text-white"
                          : active
                          ? "bg-[#0B1F3A] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {done ? "✓" : String(t.chapter).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm ${active ? "font-bold" : "font-medium"}`}>{t.title}</span>
                      <span className="block text-[11px] text-slate-500 tabular-nums">
                        {t.durationMinutes} min · Prioridade {t.priority}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Leitor de Aula Escrita */}
        <article className="lg:col-span-8">
          <div className="surface-card overflow-hidden rounded-2xl">
            {/* Cabeçalho da Aula */}
            <div className="space-y-4 border-b border-slate-100 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>Capítulo {String(topic.chapter).padStart(2, "0")}</span>
                <span aria-hidden="true">·</span>
                <span>{SUBJECT_MAP[topic.subjectId].shortName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{topic.durationMinutes} min de leitura</span>
                <span aria-hidden="true">·</span>
                <span>Prioridade {topic.priority}</span>
              </div>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <h2 className="text-xl font-bold text-[#0B1F3A] sm:text-2xl">{topic.title}</h2>
                <button
                  type="button"
                  onClick={() => onToggleLesson(topic.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    isDone
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                      : "bg-[#C99A2E] text-[#071527] hover:bg-[#DFB654]"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isDone ? "Aula concluída" : "Marcar como concluída"}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold text-slate-700">Subtópicos:</span>
                <span>{topic.editalSubtopics.join(" · ")}</span>
              </div>

              {/* Atalhos diretos da aula */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate("mapas", { subjectId: topic.subjectId, topicId: topic.id })}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#C99A2E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Network className="h-3.5 w-3.5" />
                  Ver mapa mental
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("videoaulas", { subjectId: topic.subjectId, topicId: topic.id })}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#C99A2E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Videoaulas ({relatedVideos.length})
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("questoes", { subjectId: topic.subjectId, topicId: topic.id })}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#C99A2E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ListChecks className="h-3.5 w-3.5" />
                  Treinar questões
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("professor", { subjectId: topic.subjectId, topicId: topic.id })}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-[#C99A2E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Perguntar ao professor
                </button>
                {["esp-administrativo", "esp-lei-organica", "esp-lei-1694", "esp-codigo-conduta", "esp-lei-13022"].includes(topic.id) && (
                  <button
                    type="button"
                    onClick={() => document.getElementById("raio-x-fsadu")?.scrollIntoView({ behavior: "smooth" })}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#C99A2E]/60 bg-[#FBF4E1] px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F5E7C1] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Target className="h-3.5 w-3.5 text-[#A37618]" />
                    Raio-X FSADU
                  </button>
                )}
              </div>
            </div>

            {/* Abas do conteúdo */}
            <div className="flex gap-1 overflow-x-auto border-b border-slate-100 bg-slate-50/70 px-4 py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-white text-[#0B1F3A] shadow-sm"
                      : "text-slate-600 hover:text-[#0B1F3A]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Corpo da Aula */}
            <div className="p-5 sm:p-6">
              {activeTab === "explicacao" && (
                <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-slate-700">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-semibold text-[#0B1F3A]">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[#C99A2E]" />
                      Explicação didática passo a passo (do zero)
                    </span>
                    <span className="font-mono text-[11px] font-medium text-slate-500 tabular-nums">
                      {topic.explanation.length} etapas de leitura
                    </span>
                  </div>
                  <div className="space-y-4">
                    {topic.explanation.map((p, i) => {
                      const colonIdx = p.indexOf(":");
                      const hasHeading = colonIdx > 3 && colonIdx <= 68 && !p.slice(0, colonIdx).includes(".");
                      const dashIdx = p.indexOf(" — ");
                      const hasStepDash = /^Passo\s+\d+/i.test(p) && dashIdx > 3 && dashIdx <= 64;
                      if (hasStepDash) {
                        const [head, ...rest] = p.split(" — ");
                        return (
                          <div key={i} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                            <h3 className="text-sm font-bold text-[#0B1F3A]">{head}</h3>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700">{rest.join(" — ")}</p>
                          </div>
                        );
                      }
                      if (hasHeading) {
                        const head = p.slice(0, colonIdx);
                        const body = p.slice(colonIdx + 1).trim();
                        return (
                          <div key={i} className="rounded-xl bg-[#FBF8F0] px-4 py-3.5">
                            <h3 className="text-sm font-bold text-[#0B1F3A]">{head}</h3>
                            <p className="mt-1 text-[15px] leading-[1.7] text-slate-700">{body}</p>
                          </div>
                        );
                      }
                      return <p key={i}>{p}</p>;
                    })}
                  </div>
                  {topic.mindMap.formulaOrArticle && (
                    <div className="mt-5 rounded-xl bg-[#0B1F3A] px-4 py-3.5 text-sm font-medium text-[#FBF4E1]">
                      <span className="font-mono text-xs text-[#DFB654]">Destaque de memorização: </span>
                      <span>{topic.mindMap.formulaOrArticle}</span>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "exemplos" && (
                <div className="space-y-4">
                  {topic.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <h3 className="text-sm font-bold text-[#0B1F3A]">{ex.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{ex.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "resumo" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                      <BookOpen className="h-4 w-4 text-[#C99A2E]" />
                      Resumo objetivo
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                      {topic.summary.map((s, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#C99A2E] tabular-nums">{i + 1}.</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-100 pt-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                      <Lightbulb className="h-4 w-4 text-[#C99A2E]" />
                      Pontos importantes para a prova
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                      {topic.examTips.map((tip, i) => (
                        <li key={i} className="rounded-lg bg-[#FBF4E1]/70 px-3.5 py-2.5 text-slate-800">{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "pegadinhas" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Atenção redobrada: onde a maioria dos candidatos erra</span>
                  </div>
                  {topic.traps.map((trap, i) => (
                    <div key={i} className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-relaxed text-amber-950">
                      {trap}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "exercicios" && (
                <div className="space-y-6">
                  {topic.exercises.map((ex, idx) => {
                    const key = `${topic.id}-ex-${idx}`;
                    const chosen = selectedOpt[key];
                    const answered = chosen !== undefined;
                    return (
                      <div key={key} className="space-y-4">
                        <p className="text-sm font-semibold leading-relaxed text-[#0B1F3A]">
                          {idx + 1}. {ex.question}
                        </p>
                        <div className="space-y-2">
                          {ex.options.map((opt, oi) => {
                            const letter = String.fromCharCode(65 + oi);
                            let cls = "border-slate-200 bg-white text-slate-700 hover:border-[#0B1F3A]/40";
                            if (answered) {
                              if (oi === ex.correctIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                              else if (oi === chosen) cls = "border-rose-400 bg-rose-50 text-rose-950";
                            }
                            return (
                              <button
                                key={oi}
                                type="button"
                                onClick={() => setSelectedOpt((p) => ({ ...p, [key]: oi }))}
                                className={`flex min-h-[46px] w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition cursor-pointer ${cls}`}
                              >
                                <span className="font-mono text-xs font-bold">{letter})</span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                            <p className="font-semibold text-[#0B1F3A]">
                              {chosen === ex.correctIndex ? "Resposta correta!" : `Gabarito: letra ${String.fromCharCode(65 + ex.correctIndex)}`}
                            </p>
                            <p className="mt-1 leading-relaxed">{ex.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === "revisao" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">
                    Ao marcar a aula como concluída, o sistema agenda automaticamente revisões de 24h, 7, 15 e 30 dias.
                  </p>
                  {topic.finalReview.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C99A2E]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>

      {selectedSubject === "especificos" && (
        <FsaduAnalysisSection
          key={
            ["esp-lei-organica", "esp-lei-1694", "esp-codigo-conduta", "esp-lei-13022"].includes(topic.id)
              ? "mun"
              : "adm"
          }
          defaultDomain={
            ["esp-lei-organica", "esp-lei-1694", "esp-codigo-conduta", "esp-lei-13022"].includes(topic.id)
              ? "legislacao_municipal"
              : "administrativo"
          }
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
}
