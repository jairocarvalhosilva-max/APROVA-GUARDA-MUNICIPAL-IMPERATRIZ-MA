import { useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ListChecks,
  Scale,
  ShieldCheck,
  Target,
} from "lucide-react";
import {
  FSADU_ANALYSIS_TOPICS,
  FSADU_BOARD_PATTERNS,
  type FsaduDomainId,
} from "../data/fsaduAnalysis";
import type { NavRoute, SubjectId } from "../types";

interface FsaduAnalysisSectionProps {
  onNavigate?: (route: NavRoute, opts?: { subjectId?: SubjectId; topicId?: string }) => void;
  defaultDomain?: FsaduDomainId;
  compact?: boolean;
}

export function FsaduAnalysisSection({
  onNavigate,
  defaultDomain = "administrativo",
  compact = false,
}: FsaduAnalysisSectionProps) {
  const [domain, setDomain] = useState<FsaduDomainId>(defaultDomain);
  const [expandedId, setExpandedId] = useState<string>(
    FSADU_ANALYSIS_TOPICS.find((t) => t.domain === defaultDomain)?.id || ""
  );

  const items = FSADU_ANALYSIS_TOPICS.filter((t) => t.domain === domain);
  const adminCount = FSADU_ANALYSIS_TOPICS.filter((t) => t.domain === "administrativo").length;
  const munCount = FSADU_ANALYSIS_TOPICS.filter((t) => t.domain === "legislacao_municipal").length;

  const handleSwitchDomain = (next: FsaduDomainId) => {
    setDomain(next);
    const first = FSADU_ANALYSIS_TOPICS.find((t) => t.domain === next);
    setExpandedId(first?.id || "");
  };

  return (
    <section
      id="raio-x-fsadu"
      className="surface-card space-y-6 rounded-3xl p-5 sm:p-7"
    >
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A37618]">
            <Target className="h-3.5 w-3.5" />
            <span>Raio-X da banca Fundação Sousândrade (FSADU)</span>
          </div>
          <h2 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
            Pontos mais cobrados: Direito Administrativo e Legislação Municipal
          </h2>
          <p className="max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
            Guia detalhado com foco nos dispositivos de maior cobrança, pegadinhas recorrentes e dicas diretas de memorização para a prova da Guarda Municipal de Imperatriz.
          </p>
        </div>

        {/* Seletor de domínio */}
        <div className="flex w-full gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => handleSwitchDomain("administrativo")}
            className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition whitespace-nowrap cursor-pointer sm:flex-none ${
              domain === "administrativo"
                ? "bg-[#0B1F3A] text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#C99A2E]"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            <span>Direito Administrativo ({adminCount})</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchDomain("legislacao_municipal")}
            className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition whitespace-nowrap cursor-pointer sm:flex-none ${
              domain === "legislacao_municipal"
                ? "bg-[#0B1F3A] text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#C99A2E]"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Legislação Municipal ({munCount})</span>
          </button>
        </div>
      </div>

      {/* Como a banca costuma cobrar */}
      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FSADU_BOARD_PATTERNS.map((pattern) => (
            <div
              key={pattern.title}
              className="rounded-2xl bg-[#F5F7FB] p-4"
            >
              <div className="text-xs font-bold text-[#0B1F3A]">{pattern.title}</div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{pattern.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Lista detalhada por eixo */}
      <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-[#FAFBFD]">
        {items.map((item) => {
          const isOpen = expandedId === item.id;
          const recurrenceTextColor =
            item.recurrence === "Muito alta"
              ? "text-[#9E7216]"
              : item.recurrence === "Alta"
              ? "text-[#0B1F3A]"
              : "text-slate-600";

          return (
            <article key={item.id} className={isOpen ? "bg-white" : "transition-colors hover:bg-white/70"}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : item.id)}
                className="flex w-full items-start justify-between gap-3 p-4 text-left cursor-pointer sm:px-5"
                aria-expanded={isOpen}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <span className={`font-semibold ${recurrenceTextColor}`}>
                      Incidência {item.recurrence.toLowerCase()}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.legalBasis}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1F3A] sm:text-base">{item.title}</h3>
                </div>
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#0B1F3A]/70">
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="space-y-4 border-t border-slate-100 px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
                  <div>
                    <div className="text-xs font-bold text-[#0B1F3A]">O que estudar primeiro</div>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {item.keyPoints.map((pt, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#C99A2E] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
                      <div className="text-xs font-bold text-[#0B1F3A]">Como a FSADU costuma cobrar</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{item.howFsaduAsks}</p>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50/75 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        Pegadinha clássica
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-amber-950">{item.classicTrap}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B1F3A] px-4 py-3 text-white">
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-[#FBF4E1]">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB654]" />
                      <span>
                        <strong className="text-[#DFB654]">Dica de memorização:</strong> {item.quickTip}
                      </span>
                    </div>

                    {onNavigate && (
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate("materias", { subjectId: "especificos", topicId: item.topicId })
                          }
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-white/12 px-3 text-[11px] font-semibold text-white hover:bg-white/20 cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Ver aula
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate("questoes", { subjectId: "especificos", topicId: item.topicId })
                          }
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#C99A2E] px-3 text-[11px] font-bold text-[#071527] hover:bg-[#DFB654] cursor-pointer"
                        >
                          <ListChecks className="h-3.5 w-3.5" />
                          Questões
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Nota de transparência */}
      <p className="text-[11px] leading-relaxed text-slate-500">
        Nota: análise pedagógica elaborada a partir do perfil típico de cobrança da Fundação Sousândrade (FSADU) e da estrutura do edital — serve como orientação estratégica de estudo e não substitui a leitura integral da legislação atualizada.
      </p>
    </section>
  );
}
