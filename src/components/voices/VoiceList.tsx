import React from 'react'

function VoiceList() {
  return (
    <>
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
                        ? "bg-linear-to-br from-theme to-indigo-600 text-white shadow-md shadow-theme/30"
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
    </>
  )
}

export default VoiceList
