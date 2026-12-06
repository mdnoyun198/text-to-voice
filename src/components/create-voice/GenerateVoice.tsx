import React from 'react'
import { Sparkles } from 'lucide-react'

function GenerateVoice() {
    return (
        <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
                <h2 className="text-base font-semibold text-foreground">Summary</h2>

                <dl className="mt-4 divide-y divide-theme-border text-sm">
                    <div className="flex items-center justify-between py-3">
                        <dt className="text-theme-gray">Voice</dt>
                        <dd className="font-medium text-foreground">Male</dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <dt className="text-theme-gray">Tone</dt>
                        <dd className="font-medium text-foreground">Friendly</dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <dt className="text-theme-gray">Characters</dt>
                        <dd className="font-medium text-foreground">0</dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <dt className="text-theme-gray">Estimated length</dt>
                        <dd className="font-medium text-foreground">0:00</dd>
                    </div>
                </dl>

                <button
                    type="button"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-theme to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                >
                    <Sparkles className="size-4" />
                    Generate Voice
                </button>

                <p className="mt-3 text-center text-xs text-theme-gray">
                    Longer text takes more time to generate.
                </p>
            </div>
        </aside>
    )
}

export default GenerateVoice