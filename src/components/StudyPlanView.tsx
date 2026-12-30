import { useMemo } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Network,
  PlayCircle,
  RotateCcw,
  Target,
} from "lucide-react";
import { DAY_NAMES, generateWeeklyPlan, getCurrentPlanDay } from "../data/studyPlan";
import { SUBJECT_MAP } from "../data/subjects";
import { TOPIC_MAP } from "../data/syllabus";
import type { NavRoute, StudySlot, SubjectId, UserProgressState } from "../types";

interface StudyPlanViewProps {
  state: UserProgressState;
  weekKey: string;
  onSetHours: (hours: 1 | 2 | 3 | 4) => void;
  onToggleSlot: (slotId: string) => void;
  onNavigate: (route: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => void;
  onOpenTodayModal: () => void;
}

const HOUR_OPTIONS: Array<1 | 2 | 3 | 4> = [1, 2, 3, 4];

function getActivityMeta(activity: StudySlot["activity"]): {
  route: NavRoute;
  icon: typeof BookOpen;
  label: string;
} {
  switch (activity) {
    case "Videoaula":
      return { route: "videoaulas", icon: PlayCircle, label: "Abrir vídeo" };
    case "Leitura":
      return { route: "materias", icon: BookOpen, label: "Ler aula" };
    case "Exercícios":
      return { route: "questoes", icon: CheckCircle2, label: "Praticar" };
    case "Mapa Mental":
      return { route: "mapas", icon: Network, label: "Ver mapa" };
    case "Revisão":
      return { route: "revisoes", icon: RotateCcw, label: "Revisar" };
    case "Simulado":
      return { route: "simulados", icon: FileText, label: "Fazer simulado" };
  }
}

export function StudyPlanView({
  state,
  weekKey,
  onSetHours,
  onToggleSlot,
  onNavigate,
  onOpenTodayModal,
}: StudyPlanViewProps) {
  const slots = useMemo(
    () => generateWeeklyPlan(state.studyHoursPerDay),
    [state.studyHoursPerDay]
  );

  const completedIds = useMemo(
    () => new Set(state.completedPlanSlots[weekKey] ?? []),
    [state.completedPlanSlots, weekKey]
  );

  const todayDay = getCurrentPlanDay();
  const totalSlots = slots.length;
  const doneCount = slots.filter((s) => completedIds.has(s.id)).length;
  const pct = totalSlots > 0 ? Math.round((doneCount / totalSlots) * 100) : 0;

  const days = [1, 2, 3, 4, 5, 6];
  const isSunday = new Date().getDay() === 0;

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A37618]">
            <Calendar className="h-4 w-4" />
            <span>Cronograma automático de segunda a sábado</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">Plano de estudos</h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Distribuição equilibrada entre videoaulas, leitura, exercícios, mapas mentais, revisões e simulado semanal aos sábados, priorizando o peso real da prova FSADU.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenTodayModal}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C99A2E] px-5 py-2.5 text-sm font-semibold text-[#071527] transition hover:bg-[#DFB654] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Target className="h-4 w-4" />
          O que estudar hoje?
        </button>
      </div>

      {/* Controles de carga horária e progresso da semana */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200/85 bg-white p-5 lg:col-span-7">
          <div className="text-xs font-semibold text-slate-500">Carga horária diária</div>
          <p className="mt-1 text-xs text-slate-500">
            Escolha quantas horas consegue estudar por dia. O cronograma é recalculado na hora.
          </p>
          <div className="mt-4 grid grid-cols-4 gap-2.5">
            {HOUR_OPTIONS.map((h) => {
              const active = state.studyHoursPerDay === h;
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => onSetHours(h)}
                  className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border text-sm font-semibold transition cursor-pointer ${
                    active
                      ? "border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-[#0B1F3A] hover:border-[#C99A2E]"
                  }`}
                >
                  <span className="font-mono text-base tabular-nums">{h}h</span>
                  <span className={`text-[11px] font-normal ${active ? "text-[#DFB654]" : "text-slate-500"}`}>
                    por dia
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200/85 bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Progresso da semana</span>
              <span className="font-mono text-[#0B1F3A] tabular-nums">
                {doneCount}/{totalSlots} blocos ({pct}%)
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#C99A2E] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#A37618]" />
              Total semanal: <strong className="text-[#0B1F3A]">{state.studyHoursPerDay * 6} horas</strong>
            </span>
            <span>
              {isSunday
                ? "Domingo livre · Próximo foco: Segunda"
                : `Hoje: ${DAY_NAMES[todayDay]}`}
            </span>
          </div>
        </div>
      </section>

      {/* Grade de Segunda a Sábado */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {days.map((day) => {
          const daySlots = slots.filter((s) => s.day === day);
          const dayDone = daySlots.filter((s) => completedIds.has(s.id)).length;
          const isToday = day === todayDay;

          return (
            <div
              key={day}
              className={`flex flex-col rounded-2xl border bg-white transition ${
                isToday
                  ? "border-[#C99A2E] ring-1 ring-[#C99A2E]/35"
                  : "border-slate-200/85"
              }`}
            >
              <div
                className={`flex items-center justify-between rounded-t-2xl border-b px-5 py-3.5 ${
                  isToday
                    ? "border-[#C99A2E]/25 bg-[#FBF4E1]/65"
                    : "border-slate-100 bg-slate-50/70"
                }`}
              >
                <div>
                  <h2 className="text-sm font-bold text-[#0B1F3A]">
                    {DAY_NAMES[day]}
                  </h2>
                  {isToday && (
                    <span className="text-[11px] font-semibold text-[#A37618]">
                      {isSunday ? "Sugestão inicial da semana" : "Meta de hoje"}
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {dayDone}/{daySlots.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100 p-2">
                {daySlots.map((slot) => {
                  const checked = completedIds.has(slot.id);
                  const subj = SUBJECT_MAP[slot.subjectId];
                  const topic = TOPIC_MAP[slot.topicId];
                  const meta = getActivityMeta(slot.activity);
                  const Icon = meta.icon;

                  return (
                    <div
                      key={slot.id}
                      className={`rounded-xl p-3 transition ${
                        checked ? "bg-emerald-50/55" : "hover:bg-slate-50/80"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleSlot(slot.id)}
                          aria-label={checked ? "Desmarcar bloco" : "Marcar bloco como concluído"}
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white hover:text-[#0B1F3A] cursor-pointer"
                        >
                          {checked ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1 space-y-1">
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

                          <p
                            className={`text-sm font-semibold leading-snug ${
                              checked ? "text-slate-500 line-through" : "text-[#0B1F3A]"
                            }`}
                          >
                            {topic ? topic.title : "Bloco geral de revisão"}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(meta.route, {
                                subjectId: slot.subjectId,
                                topicId: slot.topicId,
                              })
                            }
                            className="inline-flex min-h-[36px] items-center gap-1.5 pt-0.5 text-xs font-semibold text-[#A37618] hover:text-[#0B1F3A] cursor-pointer"
                          >
                            <Icon className="h-3.5 w-3.5" />
                            <span>{meta.label}</span>
                            <ArrowRight className="h-3 w-3" />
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
      </section>

      <div className="rounded-xl border border-slate-200/80 bg-[#0B1F3A] p-5 text-sm text-slate-200">
        <strong className="text-[#DFB654]">Dica de organização:</strong> os horários exibidos (a partir das 19:00) são uma sugestão padrão para quem trabalha de dia. Adapte para sua rotina da manhã ou tarde mantendo a mesma ordem e duração de cada bloco. No domingo, descanse ou faça apenas uma leitura leve do Caderno de Erros.
      </div>
    </div>
  );
}
