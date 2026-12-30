import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Dumbbell,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Trash2,
} from "lucide-react";
import { TAF_8_WEEK_PLAN, TAF_DISCLAIMER, TAF_MODALITIES } from "../data/taf";
import type { TafLogEntry, UserProgressState } from "../types";

const TAF_IMG = "/src/assets/images/taf_training_field_1798484020316.jpg";

interface TafViewProps {
  state: UserProgressState;
  onSetSex: (sex: "M" | "F") => void;
  onAddLog: (entry: TafLogEntry) => void;
  onDeleteLog: (id: string) => void;
}

type TimerMode = "free" | "60s" | "12m";

function formatChrono(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function TafView({ state, onSetSex, onAddLog, onDeleteLog }: TafViewProps) {
  const [timerMode, setTimerMode] = useState<TimerMode>("free");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  const [selectedModality, setSelectedModality] = useState(TAF_MODALITIES[0].id);
  const [inputValue, setInputValue] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => {
        if (timerMode === "free") return prev + 1;
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, timerMode]);

  const applyTimerMode = (mode: TimerMode) => {
    setRunning(false);
    setTimerMode(mode);
    if (mode === "free") setSeconds(0);
    if (mode === "60s") setSeconds(60);
    if (mode === "12m") setSeconds(12 * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    if (timerMode === "free") setSeconds(0);
    if (timerMode === "60s") setSeconds(60);
    if (timerMode === "12m") setSeconds(12 * 60);
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const modality = TAF_MODALITIES.find((m) => m.id === selectedModality);
    if (!modality) return;
    const numeric = Number(inputValue.replace(",", "."));
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setFormError("Informe um valor válido maior que zero.");
      return;
    }
    setFormError("");
    const target = state.tafSex === "M" ? modality.targetM : modality.targetF;
    let passed = false;
    if (modality.appliesTo === "M" && state.tafSex === "F") {
      passed = true;
    } else if (modality.type === "time-asc") {
      passed = numeric <= target;
    } else {
      passed = numeric >= target;
    }

    onAddLog({
      id: `taf-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      modalityId: modality.id,
      value: numeric,
      sex: state.tafSex,
      passed,
      note: note.trim() || undefined,
    });
    setInputValue("");
    setNote("");
  };

  return (
    <div className="space-y-6">
      {/* Hero TAF */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0B1F3A] text-white">
        <div className="absolute inset-0">
          <img
            src={TAF_IMG}
            alt="Pista de corrida e barras fixas ao amanhecer para treinamento físico"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071527]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45" />
        </div>

        <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#DFB654]">
              <Dumbbell className="h-4 w-4" />
              <span>Teste de Aptidão Física · Guarda Municipal de Imperatriz</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Preparação física (TAF)
            </h1>
            <p className="text-sm leading-relaxed text-slate-200">
              Treine barra fixa, flexão de braço, abdominal remador, Shuttle Run e corrida de 12 minutos com cronômetro integrado e registro de evolução.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/10 p-1.5 backdrop-blur-sm">
            {(["M", "F"] as const).map((sex) => {
              const active = state.tafSex === sex;
              return (
                <button
                  key={sex}
                  type="button"
                  onClick={() => onSetSex(sex)}
                  className={`min-h-[42px] rounded-lg px-4 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? "bg-[#C99A2E] text-[#071527]" : "text-white hover:bg-white/10"
                  }`}
                >
                  {sex === "M" ? "Masculino" : "Feminino"}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Aviso de transparência */}
      <div className="flex items-start gap-3 rounded-xl border border-[#C99A2E]/35 bg-[#FBF4E1] px-4 py-3.5 text-xs leading-relaxed text-[#0B1F3A]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A37618]" />
        <span>{TAF_DISCLAIMER}</span>
      </div>

      {/* Cronômetro + Registro de Treino */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A37618]">
            <Timer className="h-4 w-4" />
            <span>Cronômetro de treino</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { id: "free" as TimerMode, label: "Livre" },
              { id: "60s" as TimerMode, label: "60 seg" },
              { id: "12m" as TimerMode, label: "12 min" },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => applyTimerMode(m.id)}
                className={`min-h-[40px] rounded-lg border text-xs font-semibold transition cursor-pointer ${
                  timerMode === m.id
                    ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                    : "border-slate-200 bg-slate-50 text-[#0B1F3A] hover:border-[#C99A2E]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="my-6 text-center font-mono text-5xl font-bold tracking-tight text-[#0B1F3A] tabular-nums">
            {formatChrono(seconds)}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex min-h-[46px] min-w-[130px] items-center justify-center gap-2 rounded-xl bg-[#C99A2E] px-5 text-sm font-semibold text-[#071527] hover:bg-[#DFB654] cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "Pausar" : "Iniciar"}
            </button>
            <button
              type="button"
              onClick={resetTimer}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0B1F3A] hover:border-[#0B1F3A] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Zerar
            </button>
          </div>
        </div>

        <form
          onSubmit={handleAddLog}
          className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 lg:col-span-7"
        >
          <h2 className="text-base font-bold text-[#0B1F3A]">Registrar resultado de treino</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Salve suas marcas para acompanhar quando atingir o índice de referência.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor="taf-modality" className="block text-xs font-medium text-slate-600">
                Modalidade
              </label>
              <select
                id="taf-modality"
                value={selectedModality}
                onChange={(e) => setSelectedModality(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              >
                {TAF_MODALITIES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.unit})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="taf-value" className="block text-xs font-medium text-slate-600">
                Marca ({TAF_MODALITIES.find((m) => m.id === selectedModality)?.unit})
              </label>
              <input
                id="taf-value"
                type="text"
                inputMode="decimal"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ex.: 22 ou 11.2 ou 2300"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 px-3 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <label htmlFor="taf-note" className="block text-xs font-medium text-slate-600">
              Observação (opcional)
            </label>
            <input
              id="taf-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ex.: pista de 400m às 6h, sem vento"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 px-3 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
            />
          </div>

          {formError && <p className="mt-2 text-xs font-medium text-rose-700">{formError}</p>}

          <button
            type="submit"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0B1F3A] px-5 text-sm font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
          >
            Salvar marca
          </button>
        </form>
      </section>

      {/* Modalidades do TAF */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0B1F3A]">Modalidades e execução correta</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {TAF_MODALITIES.map((m) => {
            const targetLabel = state.tafSex === "M" ? m.targetLabelM : m.targetLabelF;
            const latest = state.tafLogs.find(
              (l) => l.modalityId === m.id && l.sex === state.tafSex
            );
            return (
              <article
                key={m.id}
                className="flex flex-col rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F3A]">{m.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{m.timeLimitLabel}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-[#A37618]">{targetLabel}</div>
                    {latest && (
                      <div className="text-[11px] font-medium text-slate-600 tabular-nums">
                        Última: {latest.value} {m.unit} ({latest.passed ? "Apto" : "Em evolução"})
                      </div>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{m.description}</p>

                <div className="mt-4 space-y-3 text-xs leading-relaxed">
                  <div>
                    <div className="font-bold text-[#0B1F3A]">Como executar:</div>
                    <ul className="mt-1 space-y-1 text-slate-600">
                      {m.executionSteps.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-bold text-rose-800">Erros comuns que reprovam:</div>
                    <ul className="mt-1 space-y-1 text-slate-600">
                      {m.commonErrors.map((e, i) => (
                        <li key={i}>• {e}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="font-bold text-[#0B1F3A]">Dica de treino:</div>
                    <ul className="mt-1 space-y-1 text-slate-600">
                      {m.trainingTips.map((t, i) => (
                        <li key={i}>• {t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Plano de 8 semanas */}
      <section className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#0B1F3A]">Plano progressivo de 8 semanas</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TAF_8_WEEK_PLAN.map((w) => (
            <div key={w.weeks} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="text-xs font-bold text-[#A37618]">{w.weeks}</div>
              <div className="mt-1 text-sm font-bold text-[#0B1F3A]">{w.focus}</div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{w.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Histórico de treinos registrados */}
      {state.tafLogs.length > 0 && (
        <section className="rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#0B1F3A]">Histórico de marcas registradas</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {state.tafLogs.map((log) => {
              const mod = TAF_MODALITIES.find((m) => m.id === log.modalityId);
              return (
                <div key={log.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#0B1F3A]">{mod?.name || log.modalityId}</span>
                      <span className="font-mono text-xs font-bold text-[#0B1F3A] tabular-nums">
                        {log.value} {mod?.unit}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          log.passed ? "text-emerald-700" : "text-[#A37618]"
                        }`}
                      >
                        {log.passed && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {log.passed ? "Apto (ref.)" : "Em evolução"}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      {log.date.split("-").reverse().join("/")} · {log.sex === "M" ? "Masc." : "Fem."}
                      {log.note ? ` · ${log.note}` : ""}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteLog(log.id)}
                    aria-label="Excluir registro"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
