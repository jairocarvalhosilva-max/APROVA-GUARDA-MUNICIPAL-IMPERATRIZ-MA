/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Dumbbell,
  FileText,
  Home,
  Menu,
  Network,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { HomeView } from "./components/HomeView";
import { SubjectsView } from "./components/SubjectsView";
import { VideosView } from "./components/VideosView";
import { MindMapsView } from "./components/MindMapsView";
import { QuestionsView } from "./components/QuestionsView";
import { SimuladosView } from "./components/SimuladosView";
import { StudyPlanView } from "./components/StudyPlanView";
import { ReviewsView } from "./components/ReviewsView";
import { PerformanceView } from "./components/PerformanceView";
import { TafView } from "./components/TafView";
import { ProfessorView } from "./components/ProfessorView";
import { useAppState } from "./store/useAppState";
import { DAY_NAMES, generateWeeklyPlan, getCurrentPlanDay } from "./data/studyPlan";
import { SUBJECT_MAP } from "./data/subjects";
import { TOPIC_MAP } from "./data/syllabus";
import type { NavRoute, StudySlot, SubjectId } from "./types";

const SHIELD_IMG = "/src/assets/images/gmi_shield_emblem_1798484017689.jpg";

interface NavItem {
  id: NavRoute;
  label: string;
  shortLabel: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { id: "inicio", label: "Início", shortLabel: "Início", icon: Home },
  { id: "materias", label: "Minhas matérias", shortLabel: "Matérias", icon: BookOpen },
  { id: "videoaulas", label: "Videoaulas", shortLabel: "Vídeos", icon: PlayCircle },
  { id: "mapas", label: "Mapas mentais", shortLabel: "Mapas", icon: Network },
  { id: "questoes", label: "Questões", shortLabel: "Questões", icon: CheckCircle2 },
  { id: "simulados", label: "Simulados", shortLabel: "Simulados", icon: FileText },
  { id: "plano", label: "Plano de estudos", shortLabel: "Plano", icon: Calendar },
  { id: "revisoes", label: "Revisões", shortLabel: "Revisões", icon: RotateCcw },
  { id: "desempenho", label: "Meu desempenho", shortLabel: "Painel", icon: Trophy },
  { id: "taf", label: "Preparação física", shortLabel: "TAF", icon: Dumbbell },
  { id: "professor", label: "Professor IA", shortLabel: "Professor", icon: Sparkles },
];

const MOBILE_PRIMARY_IDS: NavRoute[] = ["inicio", "materias", "questoes", "simulados"];

function routeForActivity(activity: StudySlot["activity"]): NavRoute {
  switch (activity) {
    case "Videoaula":
      return "videoaulas";
    case "Leitura":
      return "materias";
    case "Exercícios":
      return "questoes";
    case "Mapa Mental":
      return "mapas";
    case "Revisão":
      return "revisoes";
    case "Simulado":
      return "simulados";
  }
}

export default function App() {
  const {
    state,
    weekKey,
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
  } = useAppState();

  const [route, setRoute] = useState<NavRoute>("inicio");
  const [navTarget, setNavTarget] = useState<{ subjectId?: SubjectId; topicId?: string; nonce: number }>({
    nonce: 0,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [todayModalOpen, setTodayModalOpen] = useState(false);

  const navigate = (nextRoute: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => {
    setRoute(nextRoute);
    setNavTarget((prev) => ({
      subjectId: opts?.subjectId,
      topicId: opts?.topicId,
      nonce: prev.nonce + 1,
    }));
    setMobileMenuOpen(false);
    setTodayModalOpen(false);

    if (nextRoute !== "inicio") {
      setLastVisited({
        route: nextRoute,
        subjectId: opts?.subjectId,
        topicId: opts?.topicId,
        label: opts?.topicId ? TOPIC_MAP[opts.topicId]?.title : undefined,
      });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const todayDay = getCurrentPlanDay();
  const todaySlots = useMemo(
    () => generateWeeklyPlan(state.studyHoursPerDay).filter((s) => s.day === todayDay),
    [state.studyHoursPerDay, todayDay]
  );
  const completedPlanIds = useMemo(
    () => new Set(state.completedPlanSlots[weekKey] ?? []),
    [state.completedPlanSlots, weekKey]
  );

  const todayIso = new Date().toISOString().slice(0, 10);
  const dueReviewsCount = state.reviews.filter((r) => !r.completed && r.dueDate <= todayIso).length;
  const pendingErrorsCount = Object.values(state.wrongNotebook).filter((w) => !w.mastered).length;
  const activeNavItem = NAV_ITEMS.find((i) => i.id === route) || NAV_ITEMS[0];

  const isSecondaryRoute = !MOBILE_PRIMARY_IDS.includes(route);

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#162235]">
      {/* Sidebar fixa para desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-gradient-to-b from-[#0B1F3A] to-[#08172B] text-white shadow-[1px_0_0_rgba(255,255,255,0.06)] lg:flex">
        <div className="flex items-center gap-3 border-b border-white/8 px-5 py-5">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#C99A2E]/45 bg-[#071527]">
            <img
              src={SHIELD_IMG}
              alt="Emblema Aprova Guarda Municipal Imperatriz"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate font-display text-sm font-bold tracking-tight text-white">
              APROVA GUARDA
            </div>
            <div className="truncate text-[11px] font-medium text-[#DFB654]">
              Imperatriz – MA · FSADU
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4" aria-label="Menu principal">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            const badge =
              item.id === "revisoes" && dueReviewsCount + pendingErrorsCount > 0
                ? dueReviewsCount + pendingErrorsCount
                : 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3.5 text-left text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "bg-[#C99A2E] text-[#071527] font-semibold shadow-sm"
                    : "text-slate-200/90 hover:bg-white/8 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                {badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                      active ? "bg-[#071527] text-[#DFB654]" : "bg-[#C99A2E]/25 text-[#DFB654]"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={() => setTodayModalOpen(true)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 text-xs font-semibold text-[#DFB654] transition hover:bg-white/18 cursor-pointer"
          >
            <Target className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap">O que estudar hoje?</span>
          </button>
        </div>
      </aside>

      {/* Cabeçalho compacto no mobile */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#0B1F3A] px-4 text-white lg:hidden">
        <button
          type="button"
          onClick={() => navigate("inicio")}
          className="flex min-w-0 items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-[#C99A2E]/45">
            <img
              src={SHIELD_IMG}
              alt="Emblema"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-xs font-bold tracking-tight">APROVA GMI</div>
            <div className="truncate text-[10px] text-[#DFB654]">{activeNavItem.label}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setTodayModalOpen(true)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#C99A2E] px-3 text-xs font-semibold text-[#071527] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Target className="h-3.5 w-3.5" />
          <span>Meta hoje</span>
        </button>
      </header>

      {/* Conteúdo principal */}
      <main className="min-h-screen pb-24 lg:pb-10 lg:pl-64">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          {route === "inicio" && (
            <HomeView
              state={state}
              onNavigate={navigate}
              onOpenTodayModal={() => setTodayModalOpen(true)}
            />
          )}

          {route === "materias" && (
            <SubjectsView
              key={`subj-${navTarget.nonce}-${navTarget.subjectId || ""}-${navTarget.topicId || ""}`}
              state={state}
              initialSubjectId={navTarget.subjectId}
              initialTopicId={navTarget.topicId}
              onToggleLesson={toggleLessonComplete}
              onNavigate={navigate}
              onVisitTopic={(subjectId, topicId, label) =>
                setLastVisited({ route: "materias", subjectId, topicId, label })
              }
            />
          )}

          {route === "videoaulas" && (
            <VideosView
              key={`vid-${navTarget.nonce}-${navTarget.subjectId || ""}-${navTarget.topicId || ""}`}
              state={state}
              initialSubjectId={navTarget.subjectId}
              initialTopicId={navTarget.topicId}
              onToggleWatched={toggleVideoWatched}
              onAddCustomVideo={addCustomVideo}
              onRemoveCustomVideo={removeCustomVideo}
            />
          )}

          {route === "mapas" && (
            <MindMapsView
              key={`map-${navTarget.nonce}-${navTarget.subjectId || ""}-${navTarget.topicId || ""}`}
              state={state}
              initialSubjectId={navTarget.subjectId}
              initialTopicId={navTarget.topicId}
              onToggleStudied={toggleMindMapStudied}
            />
          )}

          {route === "questoes" && (
            <QuestionsView
              key={`q-${navTarget.nonce}-${navTarget.subjectId || ""}-${navTarget.topicId || ""}`}
              state={state}
              initialSubjectId={navTarget.subjectId}
              initialTopicId={navTarget.topicId}
              onRecordAnswer={recordAnswer}
            />
          )}

          {route === "simulados" && (
            <SimuladosView
              state={state}
              onSaveAttempt={saveSimuladoAttempt}
              onRecordAnswer={recordAnswer}
              onNavigate={navigate}
            />
          )}

          {route === "plano" && (
            <StudyPlanView
              state={state}
              weekKey={weekKey}
              onSetHours={setStudyHoursPerDay}
              onToggleSlot={togglePlanSlot}
              onNavigate={navigate}
              onOpenTodayModal={() => setTodayModalOpen(true)}
            />
          )}

          {route === "revisoes" && (
            <ReviewsView
              state={state}
              onToggleReview={toggleReviewComplete}
              onToggleWrongMastered={toggleWrongMastered}
              onRecordAnswer={recordAnswer}
              onNavigate={navigate}
            />
          )}

          {route === "desempenho" && (
            <PerformanceView
              state={state}
              onSetStudentName={setStudentName}
              onExportBackup={exportBackupJson}
              onImportBackup={importBackupJson}
              onResetProgress={resetProgress}
            />
          )}

          {route === "taf" && (
            <TafView
              state={state}
              onSetSex={setTafSex}
              onAddLog={addTafLog}
              onDeleteLog={deleteTafLog}
            />
          )}

          {route === "professor" && (
            <ProfessorView
              key={`prof-${navTarget.nonce}-${navTarget.subjectId || ""}`}
              initialSubjectId={navTarget.subjectId}
            />
          )}
        </div>
      </main>

      {/* Barra inferior para celular (5 itens com fácil alcance) */}
      <nav
        aria-label="Navegação móvel"
        className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid h-16 grid-cols-5">
          {MOBILE_PRIMARY_IDS.map((id) => {
            const item = NAV_ITEMS.find((n) => n.id === id)!;
            const Icon = item.icon;
            const active = route === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition cursor-pointer ${
                  active ? "text-[#0B1F3A] font-semibold" : "text-slate-500"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "text-[#C99A2E]" : ""}`} />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition cursor-pointer ${
              isSecondaryRoute ? "text-[#0B1F3A] font-semibold" : "text-slate-500"
            }`}
          >
            <Menu className={`h-5 w-5 ${isSecondaryRoute ? "text-[#C99A2E]" : ""}`} />
            <span>Mais</span>
          </button>
        </div>
      </nav>

      {/* Gaveta "Mais" no celular */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-[#071527]/60 backdrop-blur-[2px] lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 cursor-pointer"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="pb-safe relative z-10 w-full rounded-t-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div>
                <h2 className="text-base font-bold text-[#0B1F3A]">Menu completo</h2>
                <p className="text-xs text-slate-500">Todas as áreas de estudo</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.filter((i) => !MOBILE_PRIMARY_IDS.includes(i.id)).map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`flex min-h-[54px] items-center gap-3 rounded-xl border px-3.5 text-left text-sm font-semibold transition cursor-pointer ${
                      active
                        ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                        : "border-slate-200 bg-slate-50 text-[#0B1F3A]"
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#DFB654]" : "text-[#A37618]"}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal global: O QUE ESTUDAR HOJE? */}
      {todayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#071527]/65 p-0 backdrop-blur-[2px] sm:items-center sm:p-4">
          <button
            type="button"
            aria-label="Fechar modal"
            className="absolute inset-0 cursor-pointer"
            onClick={() => setTodayModalOpen(false)}
          />
          <div className="relative z-10 flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl">
            <div className="flex items-center justify-between bg-[#0B1F3A] px-5 py-4 text-white sm:px-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#DFB654]">
                  <Target className="h-4 w-4" />
                  <span>{DAY_NAMES[todayDay]} · Plano de {state.studyHoursPerDay}h/dia</span>
                </div>
                <h2 className="mt-1 text-lg font-bold">O que estudar hoje?</h2>
              </div>
              <button
                type="button"
                onClick={() => setTodayModalOpen(false)}
                aria-label="Fechar"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
              <div className="space-y-2.5">
                {todaySlots.map((slot) => {
                  const done = completedPlanIds.has(slot.id);
                  const subj = SUBJECT_MAP[slot.subjectId];
                  const topic = TOPIC_MAP[slot.topicId];
                  const targetRoute = routeForActivity(slot.activity);

                  return (
                    <div
                      key={slot.id}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                        done
                          ? "border-emerald-200 bg-emerald-50/50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => togglePlanSlot(slot.id)}
                        aria-label={done ? "Desmarcar bloco" : "Concluir bloco"}
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <Circle className="h-5 w-5" />
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
                          <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                            {slot.startTime}–{slot.endTime}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold" style={{ color: subj.color }}>
                            {subj.shortName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{slot.activity}</span>
                        </div>
                        <p className={`mt-0.5 text-sm font-semibold ${done ? "text-slate-500 line-through" : "text-[#0B1F3A]"}`}>
                          {topic?.title || "Bloco de revisão"}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(targetRoute, {
                              subjectId: slot.subjectId,
                              topicId: slot.topicId,
                            })
                          }
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#A37618] hover:text-[#0B1F3A] cursor-pointer"
                        >
                          Começar agora
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {(dueReviewsCount > 0 || pendingErrorsCount > 0) && (
                <div className="rounded-xl border border-[#C99A2E]/35 bg-[#FBF4E1] p-4">
                  <div className="text-xs font-bold text-[#0B1F3A]">Reforço rápido recomendado</div>
                  <p className="mt-1 text-xs text-slate-700">
                    {dueReviewsCount > 0 && `${dueReviewsCount} revisão(ões) programada(s) para hoje. `}
                    {pendingErrorsCount > 0 && `${pendingErrorsCount} questão(ões) no Caderno de Erros.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate("revisoes")}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] hover:text-[#A37618] cursor-pointer"
                  >
                    Abrir revisões e caderno de erros →
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => navigate("plano")}
                className="text-xs font-semibold text-[#0B1F3A] hover:text-[#A37618] cursor-pointer"
              >
                Ajustar carga horária (1h–4h) →
              </button>
              <button
                type="button"
                onClick={() => setTodayModalOpen(false)}
                className="min-h-[40px] rounded-xl bg-[#0B1F3A] px-4 text-xs font-semibold text-white cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
