import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lightbulb,
  Maximize2,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";
import { SUBJECTS, SUBJECT_MAP } from "../data/subjects";
import { TOPICS_BY_SUBJECT, TOPIC_MAP } from "../data/syllabus";
import type { SubjectId, Topic, UserProgressState } from "../types";

interface MindMapsViewProps {
  state: UserProgressState;
  initialSubjectId?: SubjectId;
  initialTopicId?: string;
  onToggleStudied: (topicId: string) => void;
}

const BRANCH_COLORS = [
  { stroke: "#36558F", tint: "#F1F4FA", text: "#1F3660" },
  { stroke: "#C96A5B", tint: "#FCF4F2", text: "#7F3B31" },
  { stroke: "#2B8A6E", tint: "#EFF8F5", text: "#195644" },
  { stroke: "#B88A28", tint: "#FBF7EC", text: "#6E5215" },
  { stroke: "#6A5A9E", tint: "#F4F2FA", text: "#3E3363" },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = text.trim();
  if (clean.length <= maxChars) return [clean];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function splitLeadKeyword(text: string): { lead: string; rest: string } | null {
  const match = text.match(/^([^:=→]{2,26})([:=→])\s*(.+)$/);
  if (!match) return null;
  return { lead: `${match[1]}${match[2]} `, rest: match[3] };
}

interface LeafLayout {
  raw: string;
  lines: string[];
  x: number;
  y: number;
  w: number;
  h: number;
  cy: number;
}

interface BranchLayout {
  index: number;
  label: string;
  labelLines: string[];
  stroke: string;
  tint: string;
  textColor: string;
  x: number;
  y: number;
  w: number;
  h: number;
  cy: number;
  leaves: LeafLayout[];
}

interface TreeLayout {
  width: number;
  height: number;
  root: {
    lines: string[];
    subLines: string[];
    x: number;
    y: number;
    w: number;
    h: number;
    cy: number;
  };
  branches: BranchLayout[];
}

function computeTreeLayout(topic: Topic): TreeLayout {
  const mm = topic.mindMap;
  const padX = 36;
  const padTop = 36;
  const padBottom = 36;

  const rootW = 248;
  const gap1 = 76;
  const branchW = 242;
  const gap2 = 54;
  const leafX = padX + rootW + gap1 + branchW + gap2;
  const leafMaxChars = 40;
  const branchMaxChars = 20;
  const rootMaxChars = 18;

  const leafLineH = 18;
  const leafPadY = 10;
  const leafPadX = 16;
  const leafGap = 10;
  const branchGap = 30;

  let maxLeafRight = leafX + 260;
  let cursorY = padTop;

  const branches: BranchLayout[] = mm.branches.map((b, bIdx) => {
    const palette = BRANCH_COLORS[bIdx % BRANCH_COLORS.length];
    const items = b.items.length > 0 ? b.items : ["Conceito-chave"];
    const branchStartY = cursorY;

    const leaves: LeafLayout[] = items.map((item) => {
      const lines = wrapText(item, leafMaxChars);
      const longest = Math.max(...lines.map((l) => l.length), 14);
      const w = Math.min(365, Math.max(210, longest * 7.6 + leafPadX * 2 + 12));
      const h = lines.length * leafLineH + leafPadY * 2;
      const y = cursorY;
      cursorY += h + leafGap;
      if (leafX + w > maxLeafRight) maxLeafRight = leafX + w;
      return { raw: item, lines, x: leafX, y, w, h, cy: y + h / 2 };
    });

    const leavesEndY = cursorY - leafGap;
    const groupCenterY = (branchStartY + leavesEndY) / 2;

    const labelLines = wrapText(b.label, branchMaxChars);
    const branchH = Math.max(58, labelLines.length * 20 + 26);
    const branchX = padX + rootW + gap1;
    const branchY = groupCenterY - branchH / 2;

    const bottomOccupied = Math.max(leavesEndY, branchY + branchH);
    cursorY = bottomOccupied + branchGap;

    return {
      index: bIdx,
      label: b.label,
      labelLines,
      stroke: palette.stroke,
      tint: palette.tint,
      textColor: palette.text,
      x: branchX,
      y: branchY,
      w: branchW,
      h: branchH,
      cy: groupCenterY,
      leaves,
    };
  });

  const contentBottom = cursorY - branchGap;
  const totalContentH = contentBottom - padTop;
  const height = Math.max(380, totalContentH + padTop + padBottom);
  const centerY = height / 2;

  const rootLines = wrapText(mm.center, rootMaxChars);
  const subLines = mm.subtitle ? wrapText(mm.subtitle, 24).slice(0, 2) : [];
  const rootH = Math.max(110, rootLines.length * 25 + subLines.length * 16 + 44);
  const rootY = centerY - rootH / 2;

  const width = Math.ceil(maxLeafRight + padX);

  return {
    width,
    height,
    root: {
      lines: rootLines,
      subLines,
      x: padX,
      y: rootY,
      w: rootW,
      h: rootH,
      cy: centerY,
    },
    branches,
  };
}

function renderSvgLeafText(line: string, lineIdx: number, x: number, y: number, color: string): string {
  if (lineIdx === 0) {
    const split = splitLeadKeyword(line);
    if (split) {
      return `<text x="${x}" y="${y}" text-anchor="start" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="12.5" fill="#334155"><tspan font-weight="700" fill="${color}">${escapeXml(split.lead)}</tspan><tspan font-weight="500">${escapeXml(split.rest)}</tspan></text>`;
    }
  }
  return `<text x="${x}" y="${y}" text-anchor="start" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="12.5" font-weight="500" fill="#334155">${escapeXml(line)}</text>`;
}

function buildOrganicSvgMarkup(topic: Topic, includeHeaderFooter: boolean): { svg: string; width: number; height: number } {
  const layout = computeTreeLayout(topic);
  const headerH = includeHeaderFooter ? 74 : 0;
  const formulaLines = topic.mindMap.formulaOrArticle ? wrapText(topic.mindMap.formulaOrArticle, 108) : [];
  const summaryLines = wrapText(`Resumo: ${topic.mindMap.visualSummary}`, 114);
  const footerContentH =
    (formulaLines.length > 0 ? formulaLines.length * 18 + 10 : 0) + summaryLines.length * 17 + 26;
  const footerH = includeHeaderFooter ? footerContentH + 24 : 0;
  const totalW = layout.width;
  const totalH = layout.height + headerH + footerH;

  const linesMarkup: string[] = [];
  const nodesMarkup: string[] = [];

  const rootRight = layout.root.x + layout.root.w;
  const rootCy = layout.root.cy + headerH;

  for (const b of layout.branches) {
    const bLeft = b.x;
    const bRight = b.x + b.w;
    const bCy = b.cy + headerH;

    const c1x = rootRight + (bLeft - rootRight) * 0.52;
    const c2x = rootRight + (bLeft - rootRight) * 0.48;
    linesMarkup.push(
      `<path d="M ${rootRight} ${rootCy} C ${c1x} ${rootCy}, ${c2x} ${bCy}, ${bLeft} ${bCy}" stroke="${b.stroke}" stroke-width="2.8" fill="none" stroke-linecap="round" />`
    );

    const forkX = bRight + 22;
    for (const leaf of b.leaves) {
      const lCy = leaf.cy + headerH;
      const dy = lCy - bCy;
      if (Math.abs(dy) < 2) {
        linesMarkup.push(
          `<line x1="${bRight}" y1="${bCy}" x2="${leaf.x}" y2="${lCy}" stroke="${b.stroke}" stroke-width="1.7" stroke-opacity="0.72" stroke-linecap="round" />`
        );
      } else {
        const r = Math.min(10, Math.abs(dy) / 2);
        const sign = Math.sign(dy);
        linesMarkup.push(
          `<path d="M ${bRight} ${bCy} L ${forkX - 6} ${bCy} Q ${forkX} ${bCy} ${forkX} ${bCy + sign * r} L ${forkX} ${lCy - sign * r} Q ${forkX} ${lCy} ${forkX + 6} ${lCy} L ${leaf.x} ${lCy}" stroke="${b.stroke}" stroke-width="1.6" stroke-opacity="0.65" fill="none" stroke-linecap="round" stroke-linejoin="round" />`
        );
      }
    }

    // Ramo principal com fundo suave + selo numerado
    const bRadius = Math.min(28, b.h / 2);
    nodesMarkup.push(
      `<rect x="${b.x}" y="${b.y + headerH}" width="${b.w}" height="${b.h}" rx="${bRadius}" fill="${b.tint}" stroke="${b.stroke}" stroke-width="2.4" />`
    );
    nodesMarkup.push(
      `<circle cx="${b.x + 24}" cy="${bCy}" r="12" fill="${b.stroke}" />`
    );
    nodesMarkup.push(
      `<text x="${b.x + 24}" y="${bCy + 4}" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF">${b.index + 1}</text>`
    );

    const bTextStartY = bCy - ((b.labelLines.length - 1) * 19) / 2 + 5;
    b.labelLines.forEach((line, idx) => {
      nodesMarkup.push(
        `<text x="${b.x + 44}" y="${bTextStartY + idx * 19}" text-anchor="start" font-family="Plus Jakarta Sans, Outfit, system-ui, sans-serif" font-size="14" font-weight="700" fill="${b.textColor}">${escapeXml(line)}</text>`
      );
    });

    // Sub-folhas com ponto colorido e palavra-chave destacada
    for (const leaf of b.leaves) {
      const lRadius = Math.min(18, leaf.h / 2);
      nodesMarkup.push(
        `<rect x="${leaf.x}" y="${leaf.y + headerH}" width="${leaf.w}" height="${leaf.h}" rx="${lRadius}" fill="#FFFFFF" stroke="${b.stroke}" stroke-width="1.4" stroke-opacity="0.72" />`
      );
      nodesMarkup.push(
        `<circle cx="${leaf.x + 14}" cy="${leaf.cy + headerH}" r="3.2" fill="${b.stroke}" />`
      );
      const lTextStartY = leaf.y + headerH + leaf.h / 2 - ((leaf.lines.length - 1) * 17) / 2 + 4.5;
      leaf.lines.forEach((line, idx) => {
        nodesMarkup.push(renderSvgLeafText(line, idx, leaf.x + 25, lTextStartY + idx * 17, b.textColor));
      });
    }
  }

  // Nó Central em destaque (azul-marinho com contorno dourado)
  const rRadius = Math.min(34, layout.root.h / 2);
  nodesMarkup.push(
    `<rect x="${layout.root.x}" y="${layout.root.y + headerH}" width="${layout.root.w}" height="${layout.root.h}" rx="${rRadius}" fill="#0B1F3A" stroke="#C99A2E" stroke-width="3.2" />`
  );
  const totalRootTextH =
    layout.root.lines.length * 24 + (layout.root.subLines.length > 0 ? layout.root.subLines.length * 16 + 8 : 0);
  let ry = rootCy - totalRootTextH / 2 + 16;
  layout.root.lines.forEach((line) => {
    nodesMarkup.push(
      `<text x="${layout.root.x + layout.root.w / 2}" y="${ry}" text-anchor="middle" font-family="Outfit, Plus Jakarta Sans, system-ui, sans-serif" font-size="19" font-weight="700" fill="#FFFFFF">${escapeXml(line)}</text>`
    );
    ry += 24;
  });
  if (layout.root.subLines.length > 0) {
    ry += 4;
    layout.root.subLines.forEach((line) => {
      nodesMarkup.push(
        `<text x="${layout.root.x + layout.root.w / 2}" y="${ry}" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="11.5" font-weight="500" fill="#DFB654">${escapeXml(line)}</text>`
      );
      ry += 16;
    });
  }

  const headerMarkup = includeHeaderFooter
    ? `<rect x="0" y="0" width="${totalW}" height="${headerH}" fill="#0B1F3A" />
       <text x="32" y="29" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#DFB654">APROVA GUARDA MUNICIPAL – IMPERATRIZ MA · ${escapeXml(SUBJECT_MAP[topic.subjectId].shortName.toUpperCase())}</text>
       <text x="32" y="54" font-family="Outfit, sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">${escapeXml(topic.title)} (Mapa Didático Numerado)</text>`
    : "";

  const footerTop = layout.height + headerH;
  let footerTexts = "";
  let fy = footerTop + 26;
  if (formulaLines.length > 0) {
    formulaLines.forEach((line) => {
      footerTexts += `<text x="${totalW / 2}" y="${fy}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#0B1F3A">${escapeXml(line)}</text>`;
      fy += 18;
    });
    fy += 8;
  }
  summaryLines.forEach((line) => {
    footerTexts += `<text x="${totalW / 2}" y="${fy}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="500" fill="#475569">${escapeXml(line)}</text>`;
    fy += 17;
  });

  const footerMarkup = includeHeaderFooter
    ? `<rect x="28" y="${footerTop}" width="${totalW - 56}" height="${footerH - 18}" rx="14" fill="#FBF4E1" stroke="#C99A2E" stroke-width="1.3" />
       ${footerTexts}`
    : "";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">
    <rect width="${totalW}" height="${totalH}" fill="#FFFFFF" />
    ${headerMarkup}
    ${linesMarkup.join("\n    ")}
    ${nodesMarkup.join("\n    ")}
    ${footerMarkup}
  </svg>`;

  return { svg, width: totalW, height: totalH };
}

export function MindMapsView({
  state,
  initialSubjectId,
  initialTopicId,
  onToggleStudied,
}: MindMapsViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>(initialSubjectId || "especificos");
  const topics = TOPICS_BY_SUBJECT[subjectId];
  const [topicId, setTopicId] = useState<string>(
    initialTopicId && TOPIC_MAP[initialTopicId]?.subjectId === (initialSubjectId || "especificos")
      ? initialTopicId
      : topics[0].id
  );
  const [zoom, setZoom] = useState(1);
  const [downloadNote, setDownloadNote] = useState("");
  const [activeBranchIdx, setActiveBranchIdx] = useState<number | null>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [revealedBranches, setRevealedBranches] = useState<Record<number, boolean>>({});
  const busyRef = useRef(false);

  const topic = TOPIC_MAP[topicId]?.subjectId === subjectId ? TOPIC_MAP[topicId] : topics[0];
  const topicIndex = topics.findIndex((t) => t.id === topic.id);
  const isStudied = state.studiedMindMaps.includes(topic.id);

  const tree = useMemo(() => computeTreeLayout(topic), [topic]);
  const rootRight = tree.root.x + tree.root.w;
  const rootCy = tree.root.cy;

  const resetInteraction = () => {
    setActiveBranchIdx(null);
    setRevealedBranches({});
    setZoom(1);
  };

  const handleSelectTopic = (nextId: string) => {
    setTopicId(nextId);
    resetInteraction();
  };

  const handleSelectSubject = (nextSubject: SubjectId) => {
    setSubjectId(nextSubject);
    setTopicId(TOPICS_BY_SUBJECT[nextSubject][0].id);
    resetInteraction();
  };

  const handleBranchClick = (bIdx: number) => {
    if (quizMode) {
      setRevealedBranches((prev) => ({ ...prev, [bIdx]: !prev[bIdx] }));
      setActiveBranchIdx(bIdx);
    } else {
      setActiveBranchIdx((prev) => (prev === bIdx ? null : bIdx));
    }
  };

  const toggleQuizMode = () => {
    setQuizMode((prev) => {
      const next = !prev;
      setRevealedBranches({});
      if (next) setActiveBranchIdx(null);
      return next;
    });
  };

  const revealedCount = tree.branches.filter((b) => revealedBranches[b.index]).length;
  const focusedBranch = activeBranchIdx !== null ? tree.branches[activeBranchIdx] || null : null;
  const focusedRawBranch = activeBranchIdx !== null ? topic.mindMap.branches[activeBranchIdx] || null : null;
  const focusedTip =
    activeBranchIdx !== null && topic.examTips.length > 0
      ? topic.examTips[activeBranchIdx % topic.examTips.length]
      : null;
  const focusedTrap =
    activeBranchIdx !== null && topic.traps.length > 0
      ? topic.traps[activeBranchIdx % topic.traps.length]
      : null;
  const focusedExample =
    activeBranchIdx !== null && topic.examples.length > 0
      ? topic.examples[activeBranchIdx % topic.examples.length]
      : null;

  const handleDownloadSvg = () => {
    const { svg } = buildOrganicSvgMarkup(topic, true);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mapa-mental-${topic.id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadNote("Mapa mental didático salvo em SVG!");
    setTimeout(() => setDownloadNote(""), 2500);
  };

  const handleDownloadPng = () => {
    if (busyRef.current) return;
    busyRef.current = true;
    const { svg, width, height } = buildOrganicSvgMarkup(topic, true);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const scale = 2;
      const canvas = document.createElement("canvas");
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `mapa-mental-${topic.id}.png`;
        a.click();
        setDownloadNote("Mapa mental didático salvo em PNG (alta nitidez)!");
        setTimeout(() => setDownloadNote(""), 2500);
      }
      URL.revokeObjectURL(url);
      busyRef.current = false;
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      busyRef.current = false;
    };
    img.src = url;
  };

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Mapas mentais didáticos</h1>
          <p className="mt-1 text-sm text-slate-600">
            Todos os {SUBJECTS.reduce((acc, s) => acc + TOPICS_BY_SUBJECT[s.id].length, 0)} assuntos com ordem numerada de leitura, palavras-chave em destaque, estudo ramo a ramo e modo Teste de Memória.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {SUBJECTS.map((s) => {
            const list = TOPICS_BY_SUBJECT[s.id];
            const done = list.filter((t) => state.studiedMindMaps.includes(t.id)).length;
            const active = subjectId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSubject(s.id)}
                className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? "bg-[#0B1F3A] text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-[#C99A2E]"
                }`}
              >
                {s.shortName}
                <span className={`ml-2 font-mono tabular-nums ${active ? "text-[#DFB654]" : "text-slate-400"}`}>
                  {done}/{list.length}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Lista de mapas da disciplina */}
        <aside className="xl:col-span-3">
          <div className="surface-card max-h-[260px] space-y-1 overflow-y-auto rounded-2xl p-2.5 xl:max-h-[760px]">
            {topics.map((t) => {
              const studied = state.studiedMindMaps.includes(t.id);
              const active = t.id === topic.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTopic(t.id)}
                  className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                    active ? "bg-[#0B1F3A] font-semibold text-white" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="truncate">
                    {String(t.chapter).padStart(2, "0")}. {t.title}
                  </span>
                  {studied && (
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${active ? "text-[#DFB654]" : "text-emerald-600"}`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Visualizador interativo didático */}
        <section className="space-y-4 xl:col-span-9">
          <div className="surface-card overflow-hidden rounded-3xl">
            {/* Toolbar superior */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div className="min-w-0">
                <div className="text-xs text-slate-500">
                  {SUBJECT_MAP[topic.subjectId].shortName} · Capítulo {String(topic.chapter).padStart(2, "0")} · {tree.branches.length} ramos
                </div>
                <h2 className="truncate text-lg font-bold text-[#0B1F3A]">{topic.mindMap.center}</h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleStudied(topic.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                    isStudied
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "bg-[#C99A2E] text-[#071527] hover:bg-[#DFB654]"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isStudied ? "Estudado" : "Marcar estudado"}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Baixar PNG
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  SVG
                </button>
              </div>
            </div>

            {downloadNote && (
              <div className="bg-emerald-50 px-5 py-2 text-xs font-semibold text-emerald-800">
                {downloadNote}
              </div>
            )}

            {/* Barra Didática: Modo Estudo / Teste de Memória + Zoom */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleQuizMode}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 font-semibold transition cursor-pointer ${
                    quizMode
                      ? "bg-[#0B1F3A] text-[#DFB654]"
                      : "border border-[#C99A2E]/60 bg-[#FBF4E1] text-[#0B1F3A] hover:bg-[#F5E7C1]"
                  }`}
                >
                  {quizMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {quizMode ? `Modo Teste (${revealedCount}/${tree.branches.length})` : "Testar memória"}
                </button>

                {quizMode && (
                  <button
                    type="button"
                    onClick={() => {
                      const allOpen = revealedCount === tree.branches.length;
                      const next: Record<number, boolean> = {};
                      if (!allOpen) tree.branches.forEach((b) => (next[b.index] = true));
                      setRevealedBranches(next);
                    }}
                    className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 font-semibold text-slate-700 hover:border-[#C99A2E] cursor-pointer"
                  >
                    {revealedCount === tree.branches.length ? "Ocultar tudo" : "Revelar tudo"}
                  </button>
                )}

                {activeBranchIdx !== null && (
                  <button
                    type="button"
                    onClick={() => setActiveBranchIdx(null)}
                    className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
                  >
                    Mostrar todos os ramos
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
                  aria-label="Diminuir zoom"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-[11px] font-semibold text-[#0B1F3A] tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                  aria-label="Aumentar zoom"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  title="Ajustar 100%"
                  className="ml-1 inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                  100%
                </button>
              </div>
            </div>

            {/* Navegação rápida por ramo numerado (tipografia limpa, sem excesso de pílulas) */}
            <div className="flex items-center gap-4 overflow-x-auto border-b border-slate-100 bg-white px-5 pt-2.5 pb-0">
              <span className="shrink-0 pb-2.5 text-[11px] font-medium text-slate-500">Ordem:</span>
              {tree.branches.map((b) => {
                const selected = activeBranchIdx === b.index;
                return (
                  <button
                    key={b.index}
                    type="button"
                    onClick={() => handleBranchClick(b.index)}
                    className={`relative inline-flex shrink-0 items-center gap-1.5 pb-2.5 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      selected ? "font-bold text-[#0B1F3A]" : "font-medium text-slate-500 hover:text-[#0B1F3A]"
                    }`}
                  >
                    <span className="font-mono text-[11px]" style={{ color: b.stroke }}>
                      {b.index + 1}.
                    </span>
                    <span>{b.label}</span>
                    {selected && (
                      <span
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                        style={{ backgroundColor: b.stroke }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Canvas suave com textura de caderno pontilhado e árvore orgânica SVG */}
            <div className="overflow-x-auto bg-[#FAFBFD] p-4 sm:p-6">
              <div
                style={{
                  width: `${Math.round(tree.width * zoom)}px`,
                  minWidth: zoom === 1 ? "100%" : undefined,
                }}
                className="mx-auto transition-[width] duration-150"
              >
                <svg
                  viewBox={`0 0 ${tree.width} ${tree.height}`}
                  className="block h-auto w-full select-none rounded-2xl"
                  role="img"
                  aria-label={`Mapa mental didático sobre ${topic.mindMap.center}`}
                >
                  <defs>
                    <pattern id="mm-dot-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="#DDE4EE" />
                    </pattern>
                    <filter id="mm-node-shadow" x="-10%" y="-15%" width="120%" height="135%">
                      <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0B1F3A" floodOpacity="0.06" />
                    </filter>
                  </defs>
                  <rect width={tree.width} height={tree.height} fill="#FAFBFD" />
                  <rect width={tree.width} height={tree.height} fill="url(#mm-dot-grid)" />

                  {/* Conexões curvas suaves */}
                  {tree.branches.map((b) => {
                    const dimmed = !quizMode && activeBranchIdx !== null && activeBranchIdx !== b.index;
                    const bLeft = b.x;
                    const bRight = b.x + b.w;
                    const c1x = rootRight + (bLeft - rootRight) * 0.52;
                    const c2x = rootRight + (bLeft - rootRight) * 0.48;
                    const forkX = bRight + 22;

                    return (
                      <g
                        key={`lines-${b.index}`}
                        opacity={dimmed ? 0.2 : 1}
                        className="transition-opacity duration-200"
                      >
                        <path
                          d={`M ${rootRight} ${rootCy} C ${c1x} ${rootCy}, ${c2x} ${b.cy}, ${bLeft} ${b.cy}`}
                          stroke={b.stroke}
                          strokeWidth={activeBranchIdx === b.index ? 3.5 : 2.6}
                          fill="none"
                          strokeLinecap="round"
                        />
                        {b.leaves.map((leaf, li) => {
                          const dy = leaf.cy - b.cy;
                          if (Math.abs(dy) < 2) {
                            return (
                              <line
                                key={`l-${b.index}-${li}`}
                                x1={bRight}
                                y1={b.cy}
                                x2={leaf.x}
                                y2={leaf.cy}
                                stroke={b.stroke}
                                strokeWidth="1.7"
                                strokeOpacity="0.72"
                                strokeLinecap="round"
                              />
                            );
                          }
                          const sign = Math.sign(dy);
                          const r = Math.min(10, Math.abs(dy) / 2);
                          return (
                            <path
                              key={`l-${b.index}-${li}`}
                              d={`M ${bRight} ${b.cy} L ${forkX - 6} ${b.cy} Q ${forkX} ${b.cy} ${forkX} ${b.cy + sign * r} L ${forkX} ${leaf.cy - sign * r} Q ${forkX} ${leaf.cy} ${forkX + 6} ${leaf.cy} L ${leaf.x} ${leaf.cy}`}
                              stroke={b.stroke}
                              strokeWidth="1.6"
                              strokeOpacity="0.65"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          );
                        })}
                      </g>
                    );
                  })}

                  {/* Nós dos ramos principais + folhas clicáveis */}
                  {tree.branches.map((b) => {
                    const dimmed = !quizMode && activeBranchIdx !== null && activeBranchIdx !== b.index;
                    const isFocused = activeBranchIdx === b.index;
                    const isMasked = quizMode && !revealedBranches[b.index];
                    const bRadius = Math.min(28, b.h / 2);
                    const bTextStartY = b.cy - ((b.labelLines.length - 1) * 19) / 2 + 5;

                    return (
                      <g
                        key={`nodes-${b.index}`}
                        opacity={dimmed ? 0.24 : 1}
                        className="cursor-pointer transition-opacity duration-200"
                        onClick={() => handleBranchClick(b.index)}
                      >
                        <rect
                          x={b.x}
                          y={b.y}
                          width={b.w}
                          height={b.h}
                          rx={bRadius}
                          fill={b.tint}
                          stroke={b.stroke}
                          strokeWidth={isFocused ? 2.8 : 1.8}
                          filter="url(#mm-node-shadow)"
                        />
                        <circle cx={b.x + 24} cy={b.cy} r="12" fill={b.stroke} />
                        <text
                          x={b.x + 24}
                          y={b.cy + 4}
                          textAnchor="middle"
                          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                          fontSize="11.5"
                          fontWeight="700"
                          fill="#FFFFFF"
                        >
                          {b.index + 1}
                        </text>
                        {b.labelLines.map((line, idx) => (
                          <text
                            key={idx}
                            x={b.x + 44}
                            y={bTextStartY + idx * 19}
                            textAnchor="start"
                            fontFamily="Plus Jakarta Sans, Outfit, system-ui, sans-serif"
                            fontSize="14"
                            fontWeight="700"
                            fill={b.textColor}
                          >
                            {line}
                          </text>
                        ))}

                        {b.leaves.map((leaf, li) => {
                          const lRadius = Math.min(18, leaf.h / 2);
                          const lTextStartY = leaf.y + leaf.h / 2 - ((leaf.lines.length - 1) * 17) / 2 + 4.5;
                          return (
                            <g key={`leaf-${b.index}-${li}`}>
                              <rect
                                x={leaf.x}
                                y={leaf.y}
                                width={leaf.w}
                                height={leaf.h}
                                rx={lRadius}
                                fill={isMasked ? "#F1F5F9" : "#FFFFFF"}
                                stroke={isMasked ? "#CBD5E1" : b.stroke}
                                strokeWidth={isMasked ? 1.3 : 1.4}
                                strokeDasharray={isMasked ? "5 4" : undefined}
                                strokeOpacity={isMasked ? 0.9 : 0.72}
                              />
                              {isMasked ? (
                                <text
                                  x={leaf.x + leaf.w / 2}
                                  y={leaf.y + leaf.h / 2 + 4}
                                  textAnchor="middle"
                                  fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                                  fontSize="12"
                                  fontWeight="600"
                                  fill="#64748B"
                                >
                                  Clique no ramo {b.index + 1} p/ revelar
                                </text>
                              ) : (
                                <>
                                  <circle cx={leaf.x + 14} cy={leaf.cy} r="3.2" fill={b.stroke} />
                                  {leaf.lines.map((line, idx) => {
                                    const split = idx === 0 ? splitLeadKeyword(line) : null;
                                    return (
                                      <text
                                        key={idx}
                                        x={leaf.x + 25}
                                        y={lTextStartY + idx * 17}
                                        textAnchor="start"
                                        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                                        fontSize="12.5"
                                        fill="#334155"
                                      >
                                        {split ? (
                                          <>
                                            <tspan fontWeight="700" fill={b.textColor}>
                                              {split.lead}
                                            </tspan>
                                            <tspan fontWeight="500">{split.rest}</tspan>
                                          </>
                                        ) : (
                                          <tspan fontWeight="500">{line}</tspan>
                                        )}
                                      </text>
                                    );
                                  })}
                                </>
                              )}
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}

                  {/* Nó central principal (azul-marinho com borda dourada) */}
                  <g className="cursor-pointer" onClick={() => setActiveBranchIdx(null)}>
                    <rect
                      x={tree.root.x}
                      y={tree.root.y}
                      width={tree.root.w}
                      height={tree.root.h}
                      rx={Math.min(34, tree.root.h / 2)}
                      fill="#0B1F3A"
                      stroke="#C99A2E"
                      strokeWidth="2.8"
                      filter="url(#mm-node-shadow)"
                    />
                    {(() => {
                      const totalH =
                        tree.root.lines.length * 24 +
                        (tree.root.subLines.length > 0 ? tree.root.subLines.length * 16 + 8 : 0);
                      let y = rootCy - totalH / 2 + 16;
                      return (
                        <>
                          {tree.root.lines.map((line, idx) => {
                            const cyLine = y;
                            y += 24;
                            return (
                              <text
                                key={`rt-${idx}`}
                                x={tree.root.x + tree.root.w / 2}
                                y={cyLine}
                                textAnchor="middle"
                                fontFamily="Outfit, Plus Jakarta Sans, system-ui, sans-serif"
                                fontSize="19"
                                fontWeight="700"
                                fill="#FFFFFF"
                              >
                                {line}
                              </text>
                            );
                          })}
                          {tree.root.subLines.map((line, idx) => {
                            const cySub = y + (idx === 0 ? 4 : 0);
                            y = cySub + 16;
                            return (
                              <text
                                key={`rs-${idx}`}
                                x={tree.root.x + tree.root.w / 2}
                                y={cySub}
                                textAnchor="middle"
                                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                                fontSize="11.5"
                                fontWeight="500"
                                fill="#DFB654"
                              >
                                {line}
                              </text>
                            );
                          })}
                        </>
                      );
                    })()}
                  </g>
                </svg>
              </div>
            </div>

            {/* Painel Didático Abaixo do Mapa */}
            <div className="space-y-5 border-t border-slate-100 bg-[#F7F9FC] p-5 sm:p-6">
              {focusedBranch && focusedRawBranch ? (
                <div
                  className="space-y-4 rounded-xl border-2 bg-white p-4 sm:p-5"
                  style={{ borderColor: focusedBranch.stroke }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: focusedBranch.stroke }}
                      >
                        {focusedBranch.index + 1}
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">
                          Estudo guiado · Ramo {focusedBranch.index + 1} de {tree.branches.length}
                        </div>
                        <h3 className="text-base font-bold text-[#0B1F3A]">{focusedRawBranch.label}</h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const prev =
                            (focusedBranch.index - 1 + tree.branches.length) % tree.branches.length;
                          setActiveBranchIdx(prev);
                          if (quizMode) setRevealedBranches((r) => ({ ...r, [prev]: true }));
                        }}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#0B1F3A] hover:border-[#C99A2E] cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        Anterior
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = (focusedBranch.index + 1) % tree.branches.length;
                          setActiveBranchIdx(next);
                          if (quizMode) setRevealedBranches((r) => ({ ...r, [next]: true }));
                        }}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#0B1F3A] px-2.5 text-xs font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
                      >
                        Próximo
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {(!quizMode || revealedBranches[focusedBranch.index]) ? (
                    <>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {focusedRawBranch.items.map((item, k) => {
                          const split = splitLeadKeyword(item);
                          return (
                            <li
                              key={k}
                              className="rounded-lg px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 sm:text-sm"
                              style={{ backgroundColor: focusedBranch.tint }}
                            >
                              {split ? (
                                <>
                                  <strong style={{ color: focusedBranch.textColor }}>{split.lead}</strong>
                                  <span>{split.rest}</span>
                                </>
                              ) : (
                                item
                              )}
                            </li>
                          );
                        })}
                      </ul>

                      <div className="grid gap-3 md:grid-cols-2">
                        {focusedTip && (
                          <div className="rounded-xl border border-[#C99A2E]/35 bg-[#FBF4E1]/70 p-3.5 text-xs leading-relaxed text-slate-800">
                            <div className="mb-1 flex items-center gap-1.5 font-bold text-[#0B1F3A]">
                              <Lightbulb className="h-3.5 w-3.5 text-[#A37618]" />
                              Como cai na prova
                            </div>
                            {focusedTip}
                          </div>
                        )}
                        {focusedTrap && (
                          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                            <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-900">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              Atenção à pegadinha
                            </div>
                            {focusedTrap}
                          </div>
                        )}
                      </div>

                      {focusedExample && (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                          <span className="font-bold text-[#0B1F3A]">Exemplo prático ({focusedExample.title}): </span>
                          {focusedExample.detail}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-600">
                      Tente lembrar de cabeça os conceitos do ramo <strong>{focusedRawBranch.label}</strong> e clique novamente no ramo acima para conferir!
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A]">
                    <Sparkles className="h-4 w-4 text-[#C99A2E]" />
                    Como aprender este mapa em 3 passos
                  </div>
                  <div className="mt-2.5 grid gap-2.5 text-xs text-slate-600 sm:grid-cols-3">
                    <div className="rounded-lg bg-slate-50 p-3">
                      <span className="font-bold text-[#0B1F3A]">1. Leia pela numeração:</span> siga os círculos 1 → {tree.branches.length} para entender o assunto na ordem certa.
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                      <span className="font-bold text-[#0B1F3A]">2. Clique em um ramo:</span> o mapa foca só naquele bloco e abre dicas, exemplos e pegadinhas.
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                      <span className="font-bold text-[#0B1F3A]">3. Ative “Testar memória”:</span> esconda os detalhes e tente lembrar cada ramo antes de revelar.
                    </div>
                  </div>
                </div>
              )}

              {topic.mindMap.formulaOrArticle && (
                <div className="rounded-xl border border-[#C99A2E]/40 bg-[#FBF4E1] px-4 py-3 text-center text-sm font-semibold text-[#0B1F3A]">
                  <span className="mr-1.5 text-xs font-bold text-[#A37618]">REGRA / ARTIGO-CHAVE:</span>
                  {topic.mindMap.formulaOrArticle}
                </div>
              )}

              {topic.mindMap.comparison && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-[#0B1F3A]">
                      {topic.mindMap.comparison.leftTitle}
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {topic.mindMap.comparison.leftItems.map((li, k) => (
                        <li key={k}>• {li}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-[#A37618]">
                      {topic.mindMap.comparison.rightTitle}
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {topic.mindMap.comparison.rightItems.map((ri, k) => (
                        <li key={k}>• {ri}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="grid gap-3 md:grid-cols-2">
                {topic.examTips[0] && (
                  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-700">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-[#0B1F3A]">
                      <BookOpen className="h-3.5 w-3.5 text-[#C99A2E]" />
                      Ponto forte para a prova
                    </div>
                    {topic.examTips[0]}
                  </div>
                )}
                {topic.traps[0] && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-900">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Pegadinha mais comum
                    </div>
                    {topic.traps[0]}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-xs font-medium text-slate-700">
                <span className="font-bold text-[#0B1F3A]">Resumo para memorização: </span>
                {topic.mindMap.visualSummary}
              </div>

              {/* Navegação Anterior / Próximo Mapa */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  disabled={topicIndex <= 0}
                  onClick={() => handleSelectTopic(topics[topicIndex - 1].id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-[#0B1F3A] disabled:opacity-40 hover:border-[#C99A2E] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Mapa anterior
                </button>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {topicIndex + 1} / {topics.length}
                </span>
                <button
                  type="button"
                  disabled={topicIndex >= topics.length - 1}
                  onClick={() => handleSelectTopic(topics[topicIndex + 1].id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 text-xs font-semibold text-white disabled:opacity-40 hover:bg-[#1B3D6B] cursor-pointer"
                >
                  Próximo mapa
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
