"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AudioLines,
  Baby,
  Clock,
  Download,
  Ghost,
  Pause,
  Play,
  Plus,
  Search,
  Trash2,
  User,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";

type Voice = {
  id: number;
  title: string;
  text: string;
  type: "male" | "female" | "child" | "cartoon";
  tone: string;
  language: string;
  duration: string; // m:ss
  cost: number;
  date: string;
};

// Hardcoded for now – will come from backend later
const initialVoices: Voice[] = [
  {
    id: 1,
    title: "Product intro",
    text: "Welcome to our store. Today we are launching a new collection made for everyday comfort and style.",
    type: "female",
    tone: "Friendly",
    language: "English",
    duration: "0:42",
    cost: 0.31,
    date: "Dec 3, 2026",
  },
  {
    id: 2,
    title: "Bedtime story",
    text: "Once upon a time, in a small village by the river, there lived a curious little fox who loved the stars.",
    type: "child",
    tone: "Storyteller",
    language: "English",
    duration: "1:18",
    cost: 0.58,
    date: "Dec 2, 2026",
  },
  {
    id: 3,
    title: "Podcast opening",
    text: "Hello and welcome back to the show. In this episode, we talk about how small habits shape big results.",
    type: "male",
    tone: "Professional",
    language: "English",
    duration: "0:56",
    cost: 0.42,
    date: "Dec 1, 2026",
  },
  {
    id: 4,
    title: "Game character line",
    text: "You dare enter my castle? Prepare yourself, tiny traveler, for the greatest adventure of your life!",
    type: "cartoon",
    tone: "Energetic",
    language: "English",
    duration: "0:24",
    cost: 0.27,
    date: "Nov 29, 2026",
  },
  {
    id: 5,
    title: "Meditation guide",
    text: "Close your eyes, take a slow breath in, and let your shoulders relax as you breathe out.",
    type: "female",
    tone: "Calm",
    language: "English",
    duration: "1:40",
    cost: 0.75,
    date: "Nov 27, 2026",
  },
];

const typeMeta: Record<Voice["type"], { label: string; icon: LucideIcon }> = {
  male: { label: "Male", icon: User },
  female: { label: "Female", icon: UserRound },
  child: { label: "Child", icon: Baby },
  cartoon: { label: "Cartoon", icon: Ghost },
};

const filters = [
  { value: "all", label: "All" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "child", label: "Child" },
  { value: "cartoon", label: "Cartoon" },
];

function Voices() {
  const [voices, setVoices] = useState(initialVoices);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const visible = voices.filter((v) => {
    const matchType = filter === "all" || v.type === filter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q || v.title.toLowerCase().includes(q) || v.text.toLowerCase().includes(q);
    return matchType && matchQuery;
  });

  const deleteVoice = (id: number) => {
    setVoices((list) => list.filter((v) => v.id !== id));
    setConfirmId(null);
    if (playingId === id) setPlayingId(null);
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Created Voices</h1>
          <p className="mt-1 text-sm text-theme-gray md:text-base">
            Listen to, download or delete the voices you have made.
          </p>
        </div>
        <Link
          href="/create-voice"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-theme to-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90"
        >
          <Plus className="size-4" />
          New voice
        </Link>
      </div>

      {/* Search + filter */}
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-theme-gray" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or text"
            className="w-full rounded-xl border border-theme-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-theme-gray/60 focus:border-theme focus:ring-2 focus:ring-theme/20"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filters.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${
                  active
                    ? "border-theme/30 bg-theme/10 font-medium text-theme"
                    : "border-theme-border text-theme-gray hover:bg-theme/5 hover:text-theme"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* List */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-theme-border bg-white px-6 py-16 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-theme/10 text-theme">
            <AudioLines className="size-7" />
          </span>
          <h2 className="mt-4 text-base font-semibold text-foreground">
            {voices.length === 0 ? "No voices yet" : "No voices match your search"}
          </h2>
          <p className="mt-1 max-w-sm text-sm text-theme-gray">
            {voices.length === 0
              ? "Create your first voice and it will show up here."
              : "Try a different word or clear the filter."}
          </p>
          {voices.length === 0 && (
            <Link
              href="/create-voice"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-theme px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              <Plus className="size-4" />
              Create voice
            </Link>
          )}
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {visible.map((v) => {
            const { label, icon: Icon } = typeMeta[v.type];
            const playing = playingId === v.id;
            const confirming = confirmId === v.id;

            return (
              <li
                key={v.id}
                className="rounded-2xl border border-theme-border bg-white p-4 md:p-5"
              >
                <div className="flex items-start gap-4">
                  {/* Play */}
                  <button
                    type="button"
                    onClick={() => setPlayingId(playing ? null : v.id)}
                    aria-label={playing ? "Pause" : "Play"}
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition ${
                      playing
                        ? "bg-gradient-to-br from-theme to-indigo-600 text-white shadow-md shadow-theme/30"
                        : "bg-theme/10 text-theme hover:bg-theme/20"
                    }`}
                  >
                    {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
                  </button>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h2 className="truncate text-base font-semibold text-foreground">
                        {v.title}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-theme/20 bg-theme/10 px-2.5 py-0.5 text-xs font-medium text-theme">
                        <Icon className="size-3.5" />
                        {label}
                      </span>
                      <span className="rounded-full border border-theme-border px-2.5 py-0.5 text-xs text-theme-gray">
                        {v.tone}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-sm text-theme-gray">{v.text}</p>

                    {/* Progress (UI only) */}
                    {playing && (
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-theme-border">
                        <div className="h-full w-1/3 rounded-full bg-theme" />
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-theme-gray">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {v.duration}
                      </span>
                      <span>{v.language}</span>
                      <span>Cost ${v.cost.toFixed(2)}</span>
                      <span>{v.date}</span>
                    </div>
                  </div>

                  {/* Actions (desktop) */}
                  {!confirming && (
                    <div className="hidden shrink-0 items-center gap-2 sm:flex">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-3 py-2 text-xs font-medium text-theme-gray transition hover:bg-theme/10 hover:text-theme"
                      >
                        <Download className="size-4" />
                        Download
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(v.id)}
                        aria-label="Delete"
                        className="inline-flex size-9 items-center justify-center rounded-lg border border-theme-border text-theme-gray transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Actions (mobile) */}
                {!confirming && (
                  <div className="mt-4 flex gap-2 sm:hidden">
                    <button
                      type="button"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-theme-border px-3 py-2.5 text-xs font-medium text-theme-gray transition hover:bg-theme/10 hover:text-theme"
                    >
                      <Download className="size-4" />
                      Download
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(v.id)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-theme-border px-3 py-2.5 text-xs font-medium text-theme-gray transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="size-4" />
                      Delete
                    </button>
                  </div>
                )}

                {/* Delete confirm */}
                {confirming && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                    <p className="text-sm text-red-700">
                      Delete this voice? This cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-medium text-theme-gray transition hover:bg-theme-border/40"
                      >
                        <X className="size-4" />
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteVoice(v.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-red-700"
                      >
                        <Trash2 className="size-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Voices;