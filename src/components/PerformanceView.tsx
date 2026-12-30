import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  RotateCcw,
  Trash2,
  Trophy,
  Upload,
} from "lucide-react";
import { ALL_QUESTIONS, QUESTION_MAP } from "../data/questions";
import { SUBJECTS } from "../data/subjects";
import { ALL_TOPICS } from "../data/syllabus";
import { VERIFIED_YOUTUBE_VIDEOS } from "../data/videos";
import type { UserProgressState } from "../types";

interface PerformanceViewProps {
  state: UserProgressState;
  onSetStudentName: (name: string) => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => boolean;
  onResetProgress: () => void;
}

export function PerformanceView({
  state,
  onSetStudentName,
  onExportBackup,
  onImportBackup,
  onResetProgress,
}: PerformanceViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const answeredEntries = Object.entries(state.answeredQuestions);
  const totalAnswered = answeredEntries.length;
  const totalCorrect = answeredEntries.filter(([, a]) => a.correct).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const totalVideos = VERIFIED_YOUTUBE_VIDEOS.length + state.customVideos.length;
  const completionPct = Math.round(
    ((state.completedLessons.length / ALL_TOPICS.length) * 0.45 +
      (state.studiedMindMaps.length / ALL_TOPICS.length) * 0.2 +
      (totalVideos > 0 ? state.watchedVideos.length / totalVideos : 0) * 0.15 +
      Math.min(1, totalAnswered / 120) * 0.2) *
      100
  );

  const bySubject = useMemo(() => {
    return SUBJECTS.map((subj) => {
      const subset = answeredEntries.filter(([qid]) => QUESTION_MAP[qid]?.subjectId === subj.id);
      const total = subset.length;
      const correct = subset.filter(([, a]) => a.correct).length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { subj, total, correct, pct };
    });
  }, [answeredEntries]);

  const recentSimulados = useMemo(
    () => [...state.simuladoHistory].slice(0, 8).reverse(),
    [state.simuladoHistory]
  );

  const avgSimulado = useMemo(() => {
    if (state.simuladoHistory.length === 0) return 0;
    const sum = state.simuladoHistory.reduce((acc, s) => acc + s.scorePercent, 0);
    return Math.round(sum / state.simuladoHistory.length);
  }, [state.simuladoHistory]);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportBackup(String(reader.result || ""));
      setStatusMsg(
        ok
          ? { type: "ok", text: "Backup importado com sucesso. Todo seu progresso foi restaurado." }
          : { type: "error", text: "Arquivo inválido. Selecione um backup JSON exportado por este aplicativo." }
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho e nome do aluno */}
      <section className="flex flex-col gap-5 rounded-2xl bg-[#0B1F3A] p-6 text-white lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#DFB654]">
            <Trophy className="h-4 w-4" />
            <span>Painel do aluno</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Meu desempenho</h1>
          <p className="max-w-xl text-sm text-slate-200">
            Todo o seu progresso é salvo automaticamente neste dispositivo. Use o backup JSON abaixo se quiser transferir seus dados para outro celular ou computador.
          </p>
        </div>

        <div className="w-full max-w-xs space-y-1.5">
          <label htmlFor="student-name-input" className="block text-xs font-medium text-[#DFB654]">
            Nome do aluno
          </label>
          <input
            id="student-name-input"
            type="text"
            value={state.studentName}
            onChange={(e) => onSetStudentName(e.target.value)}
            placeholder="Seu nome"
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-sm text-white placeholder:text-slate-300 focus:border-[#DFB654] focus:outline-none"
          />
          <p className="text-[11px] text-slate-300 tabular-nums">
            Sequência atual: {state.streakDays} dia(s) seguido(s)
          </p>
        </div>
      </section>

      {/* Cards de Indicadores */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200/85 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Conclusão geral</div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {completionPct}%
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-[#C99A2E]" style={{ width: `${completionPct}%` }} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/85 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Aulas concluídas</div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {state.completedLessons.length}
            <span className="text-base font-normal text-slate-400">/{ALL_TOPICS.length}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Aulas escritas completas</p>
        </div>

        <div className="rounded-xl border border-slate-200/85 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Vídeos assistidos</div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {state.watchedVideos.length}
            <span className="text-base font-normal text-slate-400">/{totalVideos}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Incluindo seus links salvos</p>
        </div>

        <div className="rounded-xl border border-slate-200/85 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Mapas mentais estudados</div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {state.studiedMindMaps.length}
            <span className="text-base font-normal text-slate-400">/{ALL_TOPICS.length}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Revisões visuais concluídas</p>
        </div>

        <div className="rounded-xl border border-slate-200/85 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Questões respondidas</div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {totalAnswered}
            <span className="text-base font-normal text-slate-400">/{ALL_QUESTIONS.length}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500 tabular-nums">
            Taxa de acertos: <strong className="text-[#0B1F3A]">{accuracy}%</strong> ({totalCorrect} certas)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/85 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Simulados realizados</div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#0B1F3A] tabular-nums">
            {state.simuladoHistory.length}
          </div>
          <p className="mt-2 text-xs text-slate-500 tabular-nums">
            Média geral: <strong className="text-[#0B1F3A]">{avgSimulado}%</strong>
          </p>
        </div>
      </section>

      {/* Gráficos */}
      <section className="grid gap-5 lg:grid-cols-2">
        {/* Taxa de acertos por disciplina (SVG limpo) */}
        <div className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#0B1F3A]">Taxa de acertos por disciplina</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Baseado nas questões respondidas no banco e nos simulados.
          </p>

          <div className="mt-5 space-y-4">
            {bySubject.map(({ subj, total, correct, pct }) => (
              <div key={subj.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0B1F3A]">{subj.shortName}</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {total > 0 ? `${pct}% (${correct}/${total})` : "Sem dados"}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: subj.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evolução nos Simulados (SVG inline) */}
        <div className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#0B1F3A]">Evolução nos simulados</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Percentual de acertos nos últimos simulados concluídos.
          </p>

          {recentSimulados.length === 0 ? (
            <div className="mt-6 flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center">
              <Award className="h-8 w-8 text-slate-400" />
              <p className="mt-2 text-xs text-slate-500">
                Conclua um simulado de 80 ou 100 questões para ver seu gráfico de evolução.
              </p>
            </div>
          ) : (
            <div className="mt-5">
              <svg
                viewBox="0 0 360 175"
                className="h-44 w-full"
                role="img"
                aria-label="Gráfico de barras de evolução nos simulados"
              >
                {[0, 50, 75, 100].map((v) => {
                  const y = 140 - (v / 100) * 115;
                  return (
                    <g key={v}>
                      <line x1="34" y1={y} x2="350" y2={y} stroke="#E2E8F0" strokeDasharray={v === 75 ? "4 3" : undefined} />
                      <text x="28" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B">
                        {v}%
                      </text>
                    </g>
                  );
                })}

                {recentSimulados.map((sim, idx) => {
                  const step = 300 / Math.max(1, recentSimulados.length);
                  const barW = Math.min(34, step * 0.58);
                  const x = 44 + idx * step + (step - barW) / 2;
                  const h = (sim.scorePercent / 100) * 115;
                  const y = 140 - h;
                  const fill = sim.scorePercent >= 70 ? "#0B1F3A" : "#C99A2E";
                  return (
                    <g key={sim.id}>
                      <rect x={x} y={y} width={barW} height={Math.max(4, h)} rx="5" fill={fill} />
                      <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0B1F3A">
                        {sim.scorePercent}%
                      </text>
                      <text x={x + barW / 2} y="158" textAnchor="middle" fontSize="10" fill="#64748B">
                        S{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-1 text-[11px] text-slate-500">
                Meta recomendada: manter constância acima de 75% nos simulados de 80 questões.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Histórico recente de simulados */}
      {state.simuladoHistory.length > 0 && (
        <section className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#0B1F3A]">Histórico de simulados</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="pb-2.5 font-medium">Simulado</th>
                  <th className="pb-2.5 font-medium">Data</th>
                  <th className="pb-2.5 font-medium">Acertos</th>
                  <th className="pb-2.5 font-medium">Nota</th>
                  <th className="pb-2.5 font-medium">Tempo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.simuladoHistory.map((sim) => {
                  const mins = Math.max(1, Math.round(sim.durationSeconds / 60));
                  return (
                    <tr key={sim.id}>
                      <td className="py-3 font-semibold text-[#0B1F3A]">{sim.title}</td>
                      <td className="py-3 text-slate-600 tabular-nums">
                        {new Date(sim.completedAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="py-3 text-slate-600 tabular-nums">
                        {sim.correctCount}/{sim.totalQuestions}
                      </td>
                      <td className="py-3 font-mono font-semibold text-[#0B1F3A] tabular-nums">
                        {sim.scorePercent}%
                      </td>
                      <td className="py-3 text-slate-600 tabular-nums">{mins} min</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Backup JSON e Reset */}
      <section className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
        <h2 className="text-base font-bold text-[#0B1F3A]">Backup e dados salvos</h2>
        <p className="mt-1 text-sm text-slate-600">
          Seu progresso fica armazenado localmente neste navegador. Exporte uma cópia de segurança em arquivo JSON sempre que desejar guardar seus avanços.
        </p>

        {statusMsg && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
              statusMsg.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            {statusMsg.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onExportBackup();
              setStatusMsg({ type: "ok", text: "Backup exportado com sucesso para a pasta de downloads." });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B3D6B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Exportar backup JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] hover:border-[#C99A2E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Restaurar backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Zerar progresso
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2">
              <span className="text-xs font-semibold text-rose-800">Confirmar exclusão?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg({ type: "ok", text: "Progresso reiniciado com sucesso." });
                }}
                className="min-h-[36px] rounded-lg bg-rose-700 px-3 text-xs font-semibold text-white hover:bg-rose-800 cursor-pointer"
              >
                Sim, zerar
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-rose-200 bg-white px-3 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
