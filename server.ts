import express from "express";
import dotenv from "dotenv";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const SYSTEM_INSTRUCTION_BASE = `Você é o Professor Virtual do aplicativo "APROVA GUARDA MUNICIPAL – IMPERATRIZ MA".
Sua missão é preparar o aluno do zero até a aprovação no concurso da Guarda Municipal de Imperatriz – MA (banca Fundação Sousândrade – FSADU).

Diretrizes pedagógicas obrigatórias:
- Use português brasileiro claro, acolhedor, objetivo e didático, como se o aluno estivesse começando do zero.
- Organize sempre a resposta em seções curtas, fáceis de ler no celular (títulos em negrito, listas curtas, exemplos práticos).
- Quando falar de legislação ou prova, priorize o que realmente cai em concursos da Guarda Municipal: Constituição Federal (art. 5º e art. 144 § 8º), Lei Federal 13.022/2014 (Estatuto Geral das Guardas Municipais), Lei 13.675/2018 (SUSP), Lei Maria da Penha (11.340/2006), Estatuto do Desarmamento (10.826/2003), ECA (8.069/1990), Lei de Abuso de Autoridade (13.869/2019), Crimes de Trânsito (CTB), Lei Orgânica do Município de Imperatriz, Lei Municipal 1.694/2017 (Guarda Municipal de Imperatriz), Primeiros Socorros e aspectos históricos/geográficos de Imperatriz-MA.
- Nunca invente artigos de lei ou números falsos; se não tiver certeza literal sobre um inciso municipal específico, explique o conceito correto e recomende conferir o texto oficial do edital/diário oficial.
- Não use jargões de sistema nem mencione APIs ou modelos de IA.`;

function buildPromptForMode(
  mode: string,
  subject: string,
  message: string
): string {
  const ctx = subject ? `Disciplina selecionada: ${subject}.\n` : "";
  switch (mode) {
    case "questao":
      return `${ctx}Crie 1 questão INÉDITA de múltipla escolha com 5 alternativas (A, B, C, D, E), no estilo da banca FSADU para a Guarda Municipal de Imperatriz – MA, sobre: "${message}".
Ao final, inclua:
- **Gabarito oficial desta questão inédita**
- **Comentário completo** explicando por que a correta está certa e por que cada uma das demais alternativas está errada.
- **Dica de ouro / Pegadinha de banca**.
Identifique claramente como "Questão inédita estilo FSADU".`;
    case "resumo":
      return `${ctx}Elabore um **Resumo Estruturado para Memorização Rápida** sobre: "${message}".
Inclua:
1. Conceito em 2 linhas (linguagem simples).
2. Pontos-chave que mais caem em prova.
3. Palavras-chave / Artigos / Fórmulas essenciais.
4. Principais pegadinhas de concurso.
5. Um macete ou mnemônico prático para não esquecer na hora da prova.`;
    case "corrigir":
      return `${ctx}Corrija e avalie de forma construtiva a resposta/raciocínio abaixo do aluno sobre o tema indicado:
"${message}"
Diga claramente:
- O que está **certo**.
- O que precisa ser **corrigido ou complementado**.
- Uma **versão ideal** curta para memorização.
- Um mini-exercício de fixação para o aluno praticar.`;
    default:
      return `${ctx}Dúvida do aluno: "${message}"
Explique passo a passo, partindo do básico, com exemplos práticos do cotidiano ou do serviço da Guarda Municipal em Imperatriz – MA, e termine com 1 dica rápida de prova.`;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/professor", async (req, res) => {
    try {
      const { mode = "duvida", subject = "", message = "", history = [] } = req.body ?? {};
      const cleanMessage = String(message).trim();
      if (!cleanMessage) {
        return res.status(400).json({ error: "Digite sua dúvida ou tema para o professor." });
      }
      if (cleanMessage.length > 4000) {
        return res.status(400).json({ error: "Mensagem muito longa. Resuma para até 4.000 caracteres." });
      }
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: "O serviço do Professor Virtual não está configurado neste ambiente. Verifique a chave GEMINI_API_KEY em Settings > Secrets.",
        });
      }

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .filter(
              (m) =>
                m &&
                (m.role === "user" || m.role === "assistant") &&
                typeof m.content === "string"
            )
        : [];

      const userPrompt = buildPromptForMode(String(mode), String(subject), cleanMessage);

      const inputBlocks = safeHistory.length
        ? [
            ...safeHistory.map((m) => ({
              type: m.role === "user" ? ("user_input" as const) : ("model_output" as const),
              content: [{ type: "text" as const, text: m.content.slice(0, 2000) }],
            })),
            {
              type: "user_input" as const,
              content: [{ type: "text" as const, text: userPrompt }],
            },
          ]
        : userPrompt;

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: inputBlocks,
        system_instruction: SYSTEM_INSTRUCTION_BASE,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: "Não foi possível obter resposta do Professor agora. Tente novamente em instantes.",
        });
      }

      return res.json({ reply });
    } catch (err) {
      const errorObj = err as { status?: number; message?: string };
      console.error("Erro no /api/professor:", errorObj?.message || err);
      const status = typeof errorObj?.status === "number" ? errorObj.status : 500;
      if (status === 401 || status === 403) {
        return res.status(status).json({
          error: "Verifique a chave do serviço em Settings > Secrets para ativar o Professor Virtual.",
        });
      }
      if (status === 429) {
        return res.status(429).json({
          error: "Limite temporário de uso atingido. Aguarde alguns segundos e tente novamente.",
        });
      }
      return res.status(500).json({
        error: "Erro temporário ao consultar o Professor Virtual. Tente novamente.",
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.use((req, res) => {
      if (req.path.startsWith("/api/")) {
        return res.status(404).json({ error: "Rota não encontrada." });
      }
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        return res.sendFile(indexFile);
      }
      return res.status(404).send("Aplicação não compilada.");
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`APROVA GMI servidor ativo na porta ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Falha ao iniciar servidor:", err);
  process.exit(1);
});
