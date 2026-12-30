import { useState } from "react";
import { AlertCircle, Loader2, RotateCcw, Send, Sparkles } from "lucide-react";
import { SUBJECTS } from "../data/subjects";
import type { ChatMessage, SubjectId } from "../types";

interface ProfessorViewProps {
  initialSubjectId?: SubjectId;
}

type TutorMode = "duvida" | "questao" | "resumo" | "corrigir";

const MODES: Array<{ id: TutorMode; label: string; placeholder: string }> = [
  {
    id: "duvida",
    label: "Explicar matéria",
    placeholder: "Ex.: Explique a diferença entre poder de polícia e poder disciplinar com exemplos da Guarda.",
  },
  {
    id: "questao",
    label: "Criar questão",
    placeholder: "Ex.: Crie uma questão difícil sobre a Lei 13.022/2014 e princípios mínimos.",
  },
  {
    id: "resumo",
    label: "Elaborar resumo",
    placeholder: "Ex.: Faça um resumo de crase para não errar na prova da FSADU.",
  },
  {
    id: "corrigir",
    label: "Corrigir resposta",
    placeholder: "Cole sua resposta ou explicação sobre um tema para o professor corrigir.",
  },
];

const QUICK_PROMPTS: Array<{ mode: TutorMode; subject: string; label: string; prompt: string }> = [
  {
    mode: "duvida",
    subject: "Conhecimentos Específicos",
    label: "Lei 13.022/2014 do zero",
    prompt: "Explique a Lei 13.022/2014 (competências e princípios mínimos da Guarda Municipal) começando do zero.",
  },
  {
    mode: "questao",
    subject: "Conhecimentos Específicos",
    label: "Questão Lei Maria da Penha",
    prompt: "Lei Maria da Penha (11.340/2006) e medidas protetivas de urgência.",
  },
  {
    mode: "resumo",
    subject: "Língua Portuguesa",
    label: "Resumo de crase",
    prompt: "Regras obrigatórias, proibidas e facultativas da crase.",
  },
  {
    mode: "resumo",
    subject: "História, Geografia e Aspectos Socioculturais de Imperatriz",
    label: "Resumo de Imperatriz-MA",
    prompt: "Fundação, localização, economia e marcos históricos de Imperatriz do Maranhão.",
  },
];

/** Renderização segura em React (sem dangerouslySetInnerHTML) para negrito e listas simples. */
function FormattedReply({ text }: { text: string }) {
  const renderBold = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold text-[#0B1F3A]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-sm leading-relaxed text-slate-800">
      {lines.map((raw, i) => {
        const line = raw.trim();
        if (!line) return <div key={i} className="h-1.5" />;
        if (line.startsWith("### ") || line.startsWith("## ") || line.startsWith("# ")) {
          const clean = line.replace(/^#+\s*/, "").replace(/\*\*/g, "");
          return (
            <h4 key={i} className="pt-2 text-sm font-bold text-[#0B1F3A]">
              {clean}
            </h4>
          );
        }
        if (line.startsWith("- ") || line.startsWith("* ")) {
          return (
            <div key={i} className="flex gap-2 pl-1">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C99A2E]" />
              <span>{renderBold(line.slice(2))}</span>
            </div>
          );
        }
        return <p key={i}>{renderBold(raw)}</p>;
      })}
    </div>
  );
}

export function ProfessorView({ initialSubjectId }: ProfessorViewProps) {
  const defaultSubject = initialSubjectId
    ? SUBJECTS.find((s) => s.id === initialSubjectId)?.name || SUBJECTS[0].name
    : SUBJECTS[0].name;

  const [mode, setMode] = useState<TutorMode>("duvida");
  const [subject, setSubject] = useState<string>(defaultSubject);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const activeModeObj = MODES.find((m) => m.id === mode) || MODES[0];

  const sendMessage = async (
    textToSend: string,
    overrideMode?: TutorMode,
    overrideSubject?: string
  ) => {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    const usedMode = overrideMode ?? mode;
    const usedSubject = overrideSubject ?? subject;

    setError("");
    setLoading(true);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: clean,
      mode: usedMode,
      subject: usedSubject,
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");

    try {
      const resp = await fetch("/api/professor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: usedMode,
          subject: usedSubject,
          message: clean,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!resp.ok || !data.reply) {
        setError(data.error || "Não foi possível obter resposta do Professor agora.");
        setLoading(false);
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        mode: usedMode,
        subject: usedSubject,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setError("Falha de conexão com o Professor Virtual. Verifique sua internet e tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A37618]">
            <Sparkles className="h-4 w-4" />
            <span>Apoio de estudos personalizado</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">Professor virtual</h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Tire dúvidas em linguagem simples, peça questões inéditas no estilo FSADU, solicite resumos para memorização ou corrija suas respostas.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError("");
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Nova conversa
          </button>
        )}
      </div>

      {/* Área de conversa */}
      <section className="flex min-h-[380px] flex-col rounded-2xl border border-slate-200/85 bg-white">
        {/* Modos e disciplina */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#0B1F3A] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <select
            aria-label="Selecionar disciplina"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none sm:max-w-[230px]"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.name}>
                {s.shortName}
              </option>
            ))}
          </select>
        </div>

        {/* Mensagens */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 ? (
            <div className="space-y-4 py-4">
              <p className="text-center text-sm text-slate-500">
                Escolha um atalho abaixo ou digite sua dúvida sobre qualquer assunto do edital de Imperatriz – MA.
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => {
                      setMode(q.mode);
                      setSubject(q.subject);
                      void sendMessage(q.prompt, q.mode, q.subject);
                    }}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-[#C99A2E] hover:bg-[#FBF4E1]/50 cursor-pointer"
                  >
                    <div className="text-xs font-bold text-[#0B1F3A]">{q.label}</div>
                    <div className="mt-1 line-clamp-2 text-xs text-slate-600">{q.prompt}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-4 py-3 sm:max-w-[82%] ${
                    msg.role === "user"
                      ? "bg-[#0B1F3A] text-white"
                      : "border border-slate-200/80 bg-slate-50"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#A37618]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Professor Virtual</span>
                    </div>
                  )}
                  {msg.role === "user" ? (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    <FormattedReply text={msg.content} />
                  )}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-[#C99A2E]" />
              <span>Preparando explicação...</span>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Campo de envio */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="border-t border-slate-100 p-4"
        >
          <div className="flex gap-2.5">
            <textarea
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage(input);
                }
              }}
              placeholder={activeModeObj.placeholder}
              className="min-h-[52px] flex-1 resize-none rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#C99A2E] px-5 text-sm font-semibold text-[#071527] transition hover:bg-[#DFB654] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Enviar</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
