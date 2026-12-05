"use client";

import { useState } from "react";
import {
  Baby,
  Clock,
  ClipboardPaste,
  Ghost,
  Sparkles,
  Trash2,
  User,
  UserRound,
  type LucideIcon,
} from "lucide-react";

type Option = { value: string; label: string; hint: string; icon?: LucideIcon };

const MAX_CHARS = 1500;
const CHARS_PER_SECOND = 15; // rough estimate, only for the UI preview

const voiceTypes: Option[] = [
  { value: "male", label: "Male", hint: "Deep & clear", icon: User },
  { value: "female", label: "Female", hint: "Soft & natural", icon: UserRound },
  { value: "child", label: "Child", hint: "Young & playful", icon: Baby },
  { value: "cartoon", label: "Cartoon", hint: "Fun character", icon: Ghost },
];

const tones: Option[] = [
  { value: "friendly", label: "Friendly", hint: "Warm and welcoming" },
  { value: "professional", label: "Professional", hint: "Clean and formal" },
  { value: "calm", label: "Calm", hint: "Slow and relaxing" },
  { value: "energetic", label: "Energetic", hint: "Bright and lively" },
  { value: "serious", label: "Serious", hint: "Firm and direct" },
  { value: "storyteller", label: "Storyteller", hint: "Expressive narration" },
];

const languages = ["English", "Bangla", "Hindi", "Arabic"];

function formatDuration(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function CreateVoice() {
  const [voiceType, setVoiceType] = useState("female");
  const [tone, setTone] = useState("friendly");
  const [language, setLanguage] = useState("English");
  const [text, setText] = useState("");

  const chars = text.length;
  const seconds = Math.ceil(chars / CHARS_PER_SECOND);
  const progress = Math.min((chars / MAX_CHARS) * 100, 100);
  const nearLimit = chars > MAX_CHARS * 0.9;
  const canGenerate = text.trim().length > 0;

  const selectedType = voiceTypes.find((v) => v.value === voiceType);
  const selectedTone = tones.find((t) => t.value === tone);

  const pasteFromClipboard = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      setText((prev) => (prev + clip).slice(0, MAX_CHARS));
    } catch {
      // clipboard permission denied, ignore
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          Create New Voice
        </h1>
        <p className="mt-1 text-sm text-theme-gray md:text-base">
          Choose a voice, set the tone, and paste your text. We will turn it into
          speech.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Left: form */}
        <div className="flex flex-col gap-6">
          {/* Voice type */}
          <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <h2 className="text-base font-semibold text-foreground">Voice type</h2>
            <p className="mt-0.5 text-sm text-theme-gray">
              Who should be speaking?
            </p>

            <div
              role="radiogroup"
              aria-label="Voice type"
              className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4"
            >
              {voiceTypes.map(({ value, label, hint, icon: Icon }) => {
                const active = voiceType === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setVoiceType(value)}
                    className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-4 text-center transition ${
                      active
                        ? "border-theme/30 bg-theme/10 text-theme"
                        : "border-theme-border text-theme-gray hover:border-theme/30 hover:bg-theme/5 hover:text-theme"
                    }`}
                  >
                    {Icon && <Icon className="size-6" />}
                    <span className="text-sm font-medium">{label}</span>
                    <span className="text-xs opacity-80">{hint}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tone + language */}
          <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <h2 className="text-base font-semibold text-foreground">Tone</h2>
            <p className="mt-0.5 text-sm text-theme-gray">
              How should it sound?
            </p>

            <div
              role="radiogroup"
              aria-label="Tone"
              className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3"
            >
              {tones.map(({ value, label, hint }) => {
                const active = tone === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTone(value)}
                    className={`rounded-xl border px-4 py-3 text-left transition ${
                      active
                        ? "border-theme/30 bg-theme/10 text-theme"
                        : "border-theme-border text-theme-gray hover:border-theme/30 hover:bg-theme/5 hover:text-theme"
                    }`}
                  >
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block text-xs opacity-80">{hint}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <label
                htmlFor="language"
                className="text-sm font-medium text-foreground"
              >
                Language
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="mt-2 w-full rounded-xl border border-theme-border bg-white px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-theme focus:ring-2 focus:ring-theme/20 md:max-w-xs"
              >
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Text */}
          <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-foreground">Your text</h2>
                <p className="mt-0.5 text-sm text-theme-gray">
                  Type or paste what the voice should say.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={pasteFromClipboard}
                  className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-3 py-2 text-xs font-medium text-theme-gray transition hover:bg-theme/10 hover:text-theme"
                >
                  <ClipboardPaste className="size-4" />
                  Paste
                </button>
                <button
                  type="button"
                  onClick={() => setText("")}
                  disabled={!chars}
                  className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-3 py-2 text-xs font-medium text-theme-gray transition hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-40"
                >
                  <Trash2 className="size-4" />
                  Clear
                </button>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
              placeholder="Paste or write your script here..."
              rows={9}
              className="mt-4 w-full resize-y rounded-xl border border-theme-border bg-white p-4 text-sm leading-relaxed text-foreground outline-none transition placeholder:text-theme-gray/60 focus:border-theme focus:ring-2 focus:ring-theme/20"
            />

            <div className="mt-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-theme-border">
                <div
                  className={`h-full rounded-full transition-all ${
                    nearLimit ? "bg-red-500" : "bg-theme"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-theme-gray">
                <span className={nearLimit ? "font-medium text-red-600" : ""}>
                  {chars.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" />
                  About {formatDuration(seconds)}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right: summary (sticky on desktop) */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <h2 className="text-base font-semibold text-foreground">Summary</h2>

            <dl className="mt-4 divide-y divide-theme-border text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-theme-gray">Voice</dt>
                <dd className="font-medium text-foreground">{selectedType?.label}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-theme-gray">Tone</dt>
                <dd className="font-medium text-foreground">{selectedTone?.label}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-theme-gray">Language</dt>
                <dd className="font-medium text-foreground">{language}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-theme-gray">Characters</dt>
                <dd className="font-medium text-foreground">{chars.toLocaleString()}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-theme-gray">Estimated length</dt>
                <dd className="font-medium text-foreground">{formatDuration(seconds)}</dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={!canGenerate}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-theme to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
            >
              <Sparkles className="size-4" />
              Generate Voice
            </button>

            <p className="mt-3 text-center text-xs text-theme-gray">
              Longer text takes more time to generate.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CreateVoice;