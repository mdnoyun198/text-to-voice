
function StudioCard() {
  return (
    <div className="flex w-full flex-col gap-6 rounded-2xl border border-theme-border p-5 sm:p-6 lg:w-110 lg:shrink-0">

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-theme text-sm font-semibold text-background">
            AI
          </div>
          <div>
            <h2 className="text-base font-semibold">PromptToVoice AI Studio</h2>
            <p className="text-xs text-theme-gray">Core Voice Generation Capabilities</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-theme-gray">
          <span>ENGINE MODE</span>
          <span>#VOICE-AI</span>
          <span className="rounded-md border border-theme-border px-3 py-1 text-theme">Active</span>
        </div>
      </div>

      <div className="flex flex-col gap-6 border-t border-theme-border pt-6 md:flex-row md:gap-8 lg:flex-col lg:gap-6">

        <div className="flex flex-col gap-4 text-sm md:flex-1">
          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <div className="flex items-center gap-2.5">
              <span className="size-2 shrink-0 rounded-full bg-theme" />
              <span className="text-theme-gray">Emotion & Tone Control</span>
            </div>
            <span className="pl-4.5 text-xs font-medium sm:text-sm lg:pl-0">Natural, Energetic, Formal</span>
          </div>

          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <div className="flex items-center gap-2.5">
              <span className="size-2 shrink-0 rounded-full bg-theme" />
              <span className="text-theme-gray">Custom Speed & Pitch Tuning</span>
            </div>
            <span className="pl-4.5 text-xs font-medium sm:text-sm lg:pl-0">0.5x – 2.0x</span>
          </div>

          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <div className="flex items-center gap-2.5">
              <span className="size-2 shrink-0 rounded-full bg-theme" />
              <span className="text-theme-gray">Multi-Speaker & Script Cleanup</span>
            </div>
            <span className="pl-4.5 text-xs font-medium sm:text-sm lg:pl-0">Auto Pacing</span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-theme-border pt-6 text-sm md:flex-1 md:border-l md:border-t-0 md:pl-8 md:pt-0 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6">
          <div className="flex items-center justify-between text-theme-gray">
            <span>Prompt Parsing</span>
            <span>Instant</span>
          </div>
          <div className="flex items-center justify-between text-theme-gray">
            <span>Audio Format</span>
            <span>MP3 / WAV</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-theme-border pt-3 text-base font-semibold">
            <span>Voice Quality</span>
            <span className="text-theme">Studio Grade</span>
          </div>
        </div>

      </div>

      <div className="flex gap-3">
        <button
          type="button"
          className="flex-1 rounded-xl border border-theme-border px-3 py-4 text-sm font-medium text-theme-gray hover:border-theme hover:text-theme"
        >
          Sample Preview
        </button>
        <button
          type="button"
          className="flex-1 rounded-xl bg-linear-to-r from-theme to-indigo-600 px-3 py-4 text-sm font-semibold text-background hover:opacity-90"
        >
          Generate Voice
        </button>
      </div>

    </div>
  );
}

export default StudioCard;