import { ArrowRight, BookOpen, Calendar, CheckCircle2, Dumbbell, FileText, Network, PlayCircle, Sparkles, Target, Trophy } from "lucide-react";
import { EXAM_INFO, SUBJECTS } from "../data/subjects";
import { ALL_TOPICS, TOPICS_BY_SUBJECT } from "../data/syllabus";
import { ALL_QUESTIONS } from "../data/questions";
import { VERIFIED_YOUTUBE_VIDEOS } from "../data/videos";
import type { NavRoute, SubjectId, UserProgressState } from "../types";

const HERO_IMG = "/src/assets/images/hero_gmi_imperatriz_1798484018821.jpg";
const SHIELD_IMG = "/src/assets/images/gmi_shield_emblem_1798484017689.jpg";

interface HomeViewProps {
  state: UserProgressState;
  onNavigate: (route: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => void;
  onOpenTodayModal: () => void;
}

export function HomeView({ state, onNavigate, onOpenTodayModal }: HomeViewProps) {
  const daysLeft = Math.max(
    0,
    Math.ceil((new Date(EXAM_INFO.examDateIso).getTime() - Date.now()) / 86400000)
  );

  const answeredValues = Object.values(state.answeredQuestions);
  const totalAnswered = answeredValues.length;
  const totalCorrect = answeredValues.filter((a) => a.correct).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const pendingErrors = Object.values(state.wrongNotebook).filter((w) => !w.mastered).length;
  const overallProgress = Math.round(
    ((state.completedLessons.length / ALL_TOPICS.length) * 0.5 +
      (state.studiedMindMaps.length / ALL_TOPICS.length) * 0.25 +
      Math.min(1, totalAnswered / 120) * 0.25) *
      100
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0B1F3A] text-white shadow-[0_14px_34px_-12px_rgba(11,31,58,0.32)]">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Ponte ao entardecer representando Imperatriz no Maranhão"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071527]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45" />
        </div>

        <div className="relative z-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#DFB654]">
              <span>Concurso {EXAM_INFO.board}</span>
              <span aria-hidden="true">·</span>
              <span>Prova em {EXAM_INFO.examDateLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{daysLeft} dias restantes</span>
            </div>

            <h1 className="max-w-2xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl [text-wrap:balance]">
              Preparação completa para a Guarda Municipal de Imperatriz
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {ALL_TOPICS.length} aulas escritas do zero, {ALL_TOPICS.length} mapas mentais para download, {(VERIFIED_YOUTUBE_VIDEOS.length + state.customVideos.length).toLocaleString("pt-BR")} videoaulas reais, {ALL_QUESTIONS.length.toLocaleString("pt-BR")} questões inéditas estilo FSADU, simulados oficiais de 80 e 100 questões e treino para o TAF.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenTodayModal}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#C99A2E] px-5 py-2.5 text-sm font-semibold text-[#071527] transition hover:bg-[#DFB654] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Target className="h-4 w-4" />
                O que estudar hoje?
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate(state.lastVisited.route || "materias", {
                    subjectId: state.lastVisited.subjectId,
                    topicId: state.lastVisited.topicId,
                  })
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white/12 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Continuar de onde parei
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="relative h-48 w-48 overflow-hidden rounded-2xl border border-[#C99A2E]/35 bg-[#071527] shadow-lg">
              <img
                src={SHIELD_IMG}
                alt="Emblema dourado e azul-marinho da Guarda Municipal"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strip de KPIs do Aluno + Edital */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Progresso geral</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[#0B1F3A] tabular-nums">{overallProgress}%</span>
            <span className="text-xs text-slate-500 tabular-nums">{state.completedLessons.length}/{ALL_TOPICS.length} aulas</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-[#C99A2E] transition-all duration-300" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Questões resolvidas</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[#0B1F3A] tabular-nums">{totalAnswered}</span>
            <span className="text-xs text-slate-500 tabular-nums">{accuracy}% acerto</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Banco com {ALL_QUESTIONS.length.toLocaleString("pt-BR")} questões</p>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Caderno de erros</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[#0B1F3A] tabular-nums">{pendingErrors}</span>
            <span className="text-xs text-slate-500">para revisar</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("revisoes")}
            className="mt-2 text-xs font-semibold text-[#9E7216] hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            Abrir revisões →
          </button>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Simulados feitos</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[#0B1F3A] tabular-nums">{state.simuladoHistory.length}</span>
            <span className="text-xs text-slate-500 tabular-nums">{state.streakDays} dia(s) seguido(s)</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("simulados")}
            className="mt-2 text-xs font-semibold text-[#9E7216] hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            Iniciar simulado →
          </button>
        </div>
      </section>

      {/* Disciplinas do Edital Oficial */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">Disciplinas do edital oficial</h2>
            <p className="mt-0.5 text-sm text-slate-600">
              {EXAM_INFO.totalQuestions} questões objetivas · {EXAM_INFO.durationHours}h de prova · Remuneração de referência: {EXAM_INFO.salary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("materias")}
            className="text-sm font-semibold text-[#0B1F3A] hover:text-[#A37618] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver todas as aulas →
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SUBJECTS.map((subj) => {
            const topics = TOPICS_BY_SUBJECT[subj.id];
            const done = topics.filter((t) => state.completedLessons.includes(t.id)).length;
            const pct = Math.round((done / topics.length) * 100);
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onNavigate("materias", { subjectId: subj.id, topicId: topics[0]?.id })}
                className="surface-card group flex flex-col justify-between rounded-2xl p-5 text-left transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(11,31,58,0.12)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0B1F3A] tabular-nums">{subj.examQuestions} questões</span>
                    <span>{subj.weightLabel}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-[#0B1F3A] group-hover:text-[#1B3D6B]">{subj.name}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">{subj.description}</p>
                </div>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span>{topics.length} capítulos</span>
                    <span className="font-medium text-[#0B1F3A]">{done}/{topics.length} concluídos ({pct}%)</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: subj.color }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Acessos Rápidos */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0B1F3A]">Ferramentas de preparação</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { route: "videoaulas" as NavRoute, icon: PlayCircle, title: "Videoaulas", desc: `${VERIFIED_YOUTUBE_VIDEOS.length + state.customVideos.length} vídeos incorporados + busca` },
            { route: "mapas" as NavRoute, icon: Network, title: "Mapas mentais", desc: `${ALL_TOPICS.length} mapas visuais p/ baixar` },
            { route: "plano" as NavRoute, icon: Calendar, title: "Plano de estudos", desc: `Cronograma seg–sáb · ${state.studyHoursPerDay}h/dia` },
            { route: "professor" as NavRoute, icon: Sparkles, title: "Professor virtual", desc: "Tire dúvidas e gere questões" },
            { route: "questoes" as NavRoute, icon: CheckCircle2, title: "Banco de questões", desc: `${ALL_QUESTIONS.length.toLocaleString("pt-BR")} questões A–E` },
            { route: "simulados" as NavRoute, icon: FileText, title: "Simulados", desc: "5 testes FSADU + provas 100q" },
            { route: "taf" as NavRoute, icon: Dumbbell, title: "Preparação física", desc: "TAF completo + cronômetro" },
            { route: "desempenho" as NavRoute, icon: Trophy, title: "Meu desempenho", desc: "Estatísticas e backup local" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="surface-card flex min-h-[74px] items-center gap-3.5 rounded-2xl p-4 text-left transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FAFBFD] cursor-pointer"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A]/6 text-[#0B1F3A]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-[#0B1F3A]">{item.title}</span>
                  <span className="block truncate text-xs text-slate-500">{item.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Nota de transparência do edital */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-[#C99A2E]" />
          <span>{EXAM_INFO.note}</span>
        </div>
        <span className="whitespace-nowrap">Inscrições previstas: {EXAM_INFO.registrationWindow}</span>
      </footer>
    </div>
  );
}
