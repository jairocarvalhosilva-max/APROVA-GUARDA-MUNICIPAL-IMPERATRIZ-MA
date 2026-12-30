import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, PlayCircle, Plus, Search, Trash2, X } from "lucide-react";
import { SUBJECTS, SUBJECT_MAP } from "../data/subjects";
import { TOPICS_BY_SUBJECT, TOPIC_MAP } from "../data/syllabus";
import { VERIFIED_YOUTUBE_VIDEOS, buildYouTubeSearchUrl, extractYouTubeId } from "../data/videos";
import type { SubjectId, UserProgressState, VideoLesson } from "../types";

interface VideosViewProps {
  state: UserProgressState;
  initialSubjectId?: SubjectId;
  initialTopicId?: string;
  onToggleWatched: (videoId: string) => void;
  onAddCustomVideo: (video: VideoLesson) => void;
  onRemoveCustomVideo: (videoId: string) => void;
}

export function VideosView({
  state,
  initialSubjectId,
  initialTopicId,
  onToggleWatched,
  onAddCustomVideo,
  onRemoveCustomVideo,
}: VideosViewProps) {
  const [filterSubject, setFilterSubject] = useState<SubjectId | "all">(initialSubjectId || "all");
  const [search, setSearch] = useState("");
  const allVideos = useMemo(() => [...state.customVideos, ...VERIFIED_YOUTUBE_VIDEOS], [state.customVideos]);

  const initialVideo = useMemo(() => {
    if (initialTopicId) {
      const match = allVideos.find((v) => v.topicId === initialTopicId && v.youtubeId);
      if (match) return match;
    }
    return allVideos[0];
  }, [initialTopicId, allVideos]);

  const [activeVideoId, setActiveVideoId] = useState<string>(initialVideo?.id || "");
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state for adding custom YouTube video
  const [formUrl, setFormUrl] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formSubject, setFormSubject] = useState<SubjectId>(initialSubjectId || "especificos");
  const [formTopic, setFormTopic] = useState<string>(
    initialTopicId || TOPICS_BY_SUBJECT[initialSubjectId || "especificos"][0].id
  );
  const [formError, setFormError] = useState("");

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allVideos.filter((v) => {
      if (filterSubject !== "all" && v.subjectId !== filterSubject) return false;
      if (q) {
        const topicName = TOPIC_MAP[v.topicId]?.title.toLowerCase() || "";
        return (
          v.title.toLowerCase().includes(q) ||
          v.channel.toLowerCase().includes(q) ||
          topicName.includes(q)
        );
      }
      return true;
    });
  }, [allVideos, filterSubject, search]);

  const activeVideo = allVideos.find((v) => v.id === activeVideoId) || filteredVideos[0] || allVideos[0];

  const topicsWithoutVideo = useMemo(() => {
    const covered = new Set(allVideos.map((v) => v.topicId));
    return SUBJECTS.filter((s) => filterSubject === "all" || s.id === filterSubject).flatMap((s) =>
      TOPICS_BY_SUBJECT[s.id].filter((t) => !covered.has(t.id))
    );
  }, [allVideos, filterSubject]);

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const id = extractYouTubeId(formUrl);
    if (!id) {
      setFormError("Cole um link válido do YouTube (ex.: https://www.youtube.com/watch?v=...) ou o código de 11 caracteres.");
      return;
    }
    if (!formTitle.trim()) {
      setFormError("Informe um título para a videoaula.");
      return;
    }
    const newVid: VideoLesson = {
      id: `custom-${Date.now()}`,
      subjectId: formSubject,
      topicId: formTopic,
      title: formTitle.trim(),
      channel: "Adicionada pelo aluno",
      duration: "Personalizada",
      level: "Básico ao Avançado",
      youtubeId: id,
      isCustom: true,
      description: `Aula adicionada manualmente para o assunto ${TOPIC_MAP[formTopic]?.title || ""}.`,
    };
    onAddCustomVideo(newVid);
    setActiveVideoId(newVid.id);
    setFormUrl("");
    setFormTitle("");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Videoaulas</h1>
          <p className="mt-1 text-sm text-slate-600">
            {VERIFIED_YOUTUBE_VIDEOS.length} aulas reais verificadas do YouTube incorporadas + {state.customVideos.length} adicionadas por você.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1B3D6B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Adicionar vídeo do YouTube
        </button>
      </header>

      {/* Filtros */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilterSubject("all")}
            className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              filterSubject === "all" ? "bg-[#0B1F3A] text-white" : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Todas ({allVideos.length})
          </button>
          {SUBJECTS.map((s) => {
            const count = allVideos.filter((v) => v.subjectId === s.id).length;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setFilterSubject(s.id);
                  const first = allVideos.find((v) => v.subjectId === s.id);
                  if (first) setActiveVideoId(first.id);
                }}
                className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  filterSubject === s.id ? "bg-[#0B1F3A] text-white" : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {s.shortName}
                <span className={`ml-1.5 font-mono tabular-nums ${filterSubject === s.id ? "text-[#DFB654]" : "text-slate-400"}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar aula ou professor..."
            className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none focus:border-[#C99A2E]"
          />
        </div>
      </div>

      {/* Player + Playlist */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {activeVideo?.youtubeId && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="aspect-video w-full bg-[#0B1F3A]">
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <div className="space-y-3 p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{SUBJECT_MAP[activeVideo.subjectId].shortName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{TOPIC_MAP[activeVideo.topicId]?.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeVideo.level}</span>
                </div>
                <h2 className="text-lg font-bold text-[#0B1F3A]">{activeVideo.title}</h2>
                <p className="text-sm leading-relaxed text-slate-600">{activeVideo.description}</p>
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onToggleWatched(activeVideo.id)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      state.watchedVideos.includes(activeVideo.id)
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-[#C99A2E] text-[#071527] hover:bg-[#DFB654]"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {state.watchedVideos.includes(activeVideo.id) ? "Assistida" : "Marcar como assistida"}
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-[#0B1F3A]/40"
                  >
                    Abrir no YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between px-2 pb-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0B1F3A]">Aulas incorporadas</span>
              <span className="tabular-nums">{filteredVideos.length} vídeos</span>
            </div>
            <div className="max-h-[460px] space-y-1.5 overflow-y-auto">
              {filteredVideos.map((vid) => {
                const isWatched = state.watchedVideos.includes(vid.id);
                const isActive = activeVideo?.id === vid.id;
                return (
                  <div
                    key={vid.id}
                    className={`flex items-start gap-2 rounded-xl p-2.5 transition ${
                      isActive ? "bg-[#0B1F3A]/6" : "hover:bg-slate-50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(vid.id)}
                      className="flex min-w-0 flex-1 items-start gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isWatched
                            ? "bg-emerald-600 text-white"
                            : isActive
                            ? "bg-[#0B1F3A] text-white"
                            : "bg-slate-100 text-[#0B1F3A]"
                        }`}
                      >
                        {isWatched ? <CheckCircle2 className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 text-xs font-semibold text-[#0B1F3A]">{vid.title}</span>
                        <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                          {vid.channel} · {SUBJECT_MAP[vid.subjectId].shortName}
                        </span>
                      </span>
                    </button>
                    {vid.isCustom && (
                      <button
                        type="button"
                        onClick={() => onRemoveCustomVideo(vid.id)}
                        title="Remover vídeo adicionado"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
              {filteredVideos.length === 0 && (
                <p className="p-6 text-center text-xs text-slate-500">Nenhuma videoaula encontrada para esse filtro.</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Assuntos complementares com busca direta + opção de adicionar vídeo */}
      {topicsWithoutVideo.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <h2 className="text-base font-bold text-[#0B1F3A]">Buscar aulas complementares no YouTube</h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Para não inventar links inválidos, os assuntos abaixo abrem a busca direta no YouTube e podem ser incorporados usando o botão “Adicionar vídeo do YouTube”.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {topicsWithoutVideo.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 px-3 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[#0B1F3A]">{t.title}</div>
                  <div className="text-[11px] text-slate-500">{SUBJECT_MAP[t.subjectId].shortName}</div>
                </div>
                <a
                  href={buildYouTubeSearchUrl(t.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-[#0B1F3A] hover:bg-[#FBF4E1] whitespace-nowrap shrink-0"
                >
                  Buscar
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Modal Adicionar Vídeo */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveCustom}
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#0B1F3A]">Adicionar vídeo do YouTube</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Link ou ID do YouTube</label>
                <input
                  type="text"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#C99A2E]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Título da aula</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Ex.: Lei 1.694/2017 completa comentada"
                  className="min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#C99A2E]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Disciplina</label>
                  <select
                    value={formSubject}
                    onChange={(e) => {
                      const s = e.target.value as SubjectId;
                      setFormSubject(s);
                      setFormTopic(TOPICS_BY_SUBJECT[s][0].id);
                    }}
                    className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm outline-none"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>{s.shortName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Assunto</label>
                  <select
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm outline-none"
                  >
                    {TOPICS_BY_SUBJECT[formSubject].map((t) => (
                      <option key={t.id} value={t.id}>{t.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              {formError && <p className="text-xs font-medium text-rose-600">{formError}</p>}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-h-[42px] rounded-lg border border-slate-200 px-4 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="min-h-[42px] rounded-lg bg-[#0B1F3A] px-4 text-xs font-semibold text-white hover:bg-[#1B3D6B] cursor-pointer"
              >
                Incorporar vídeo
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
