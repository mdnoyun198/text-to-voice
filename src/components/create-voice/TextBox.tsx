import { ClipboardPaste, Trash2, Clock } from 'lucide-react'

type TextBoxProps = {
    onCanage: (value: string) => void;
}

function TextBox({ onCanage }: TextBoxProps) {
    return (
        <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 className="text-base font-semibold text-foreground">Your text</h2>
                    <p className="mt-0.5 text-sm text-theme-gray">
                        Type or paste what the voice should say.
                    </p>
                </div>

                <div className="flex gap-2">
                    <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-3 py-2 text-xs text-theme-gray">
                        <ClipboardPaste className="size-4" />
                        Paste
                    </button>
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-3 py-2 text-xs text-theme-gray">
                        <Trash2 className="size-4" />
                        Clear
                    </button>
                </div>
            </div>

            <textarea
                placeholder="Paste or write your script here..."
                rows={9}
                className="mt-4 w-full resize-y rounded-xl border border-theme-border p-4 text-sm leading-relaxed outline-0"
                onChange={(e) => { onCanage(e.target.value) }}
            />

            <div className="mt-3">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-theme-border">
                    <div
                        className={`h-full rounded-full transition-all`}
                        style={{ width: `000` }}
                    />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-theme-gray">
                    <span className={''}>
                        500 characters
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" />
                        About 140 seconds
                    </span>
                </div>
            </div>

        </section>
    )
}

export default TextBox
