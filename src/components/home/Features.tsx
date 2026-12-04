import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";

function Features() {
    return (
        <section
            id="features"
            className="w-full bg-background"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-6 space-y-5">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-(--theme-border) text-xs sm:text-sm font-medium text-(--theme-gray)">
                            <span className="w-2 h-2 rounded-full bg-(--theme-color)" />
                            <span>AI Prompt-to-Voice Platform</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                            Generate{" "}
                            <span className="text-(--theme-color)">Studio Voice</span>
                            <span className="block">in Seconds</span>
                        </h1>
                        <p className="text-base sm:text-lg text-(--theme-gray) leading-relaxed max-w-xl">
                            Turn simple text prompts into natural, expressive voiceovers for
                            your business, ads, tutorials, and client work. Type your script,
                            pick your tone and pace, and generate ready-to-use voice audio
                            instantly.
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
                            <Link
                                href='/create-voice'
                                type="button"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(to right, var(--theme-color), #4f46e5)",
                                }}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-background font-semibold cursor-pointer"
                            >
                                <span>Start Free Credit</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            <Link
                                href="#pricing"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-(--theme-border) text-(--theme-gray) font-medium cursor-pointer"
                            >
                                <span>subscription pricing</span>
                                <ArrowDown className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* 3 Core Highlights: Row on sm+, Column below sm */}
                        <div className="flex flex-row justify-between gap-4 sm:gap-6 pt-5 border-t border-(--theme-border)">
                            <div>
                                <h2 className="text-sm font-semibold">AI Voice Engine</h2>
                                <p className="hidden sm:block text-xs sm:text-sm text-(--theme-gray) mt-1">
                                    Smart prompt-to-speech synthesis
                                </p>
                            </div>

                            <div>
                                <h2 className="text-sm font-semibold">Instant Output</h2>
                                <p className="hidden sm:block text-xs sm:text-sm text-(--theme-gray) mt-1">
                                    Generate voice clips in seconds
                                </p>
                            </div>

                            <div>
                                <h2 className="text-sm font-semibold">Business Ready</h2>
                                <p className="hidden sm:block text-xs sm:text-sm text-(--theme-gray) mt-1">
                                    Consistent tone for brand work
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: AI Studio Card */}
                    <div className="lg:col-span-6">
                        <div className="rounded-2xl border border-(--theme-border) p-6 sm:p-8 space-y-6">
                            <div className="flex items-start justify-between gap-4 border-b border-(--theme-border) pb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-(--theme-color) text-background font-semibold flex items-center justify-center text-sm">
                                        AI
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold">
                                            PromptToVoice AI Studio
                                        </h3>
                                        <p className="text-xs text-(--theme-gray)">
                                            Core Voice Generation Capabilities
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-(--theme-gray) block">
                                        ENGINE MODE
                                    </span>
                                    <span className="text-sm font-semibold block mt-0.5">
                                        #VOICE-AI
                                    </span>
                                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md border border-(--theme-border) text-(--theme-color) text-xs font-medium">
                                        Active
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4 text-sm">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-(--theme-color)" />
                                        <span className="text-(--theme-gray) font-medium">
                                             Emotion &amp; Tone Control
                                        </span>
                                    </div>
                                    <span className="font-medium">Natural, Energetic, Formal</span>
                                </div>

                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-(--theme-color)" />
                                        <span className="text-(--theme-gray) font-medium">
                                            Custom Speed &amp; Pitch Tuning
                                        </span>
                                    </div>
                                    <span className="font-medium">0.5x – 2.0x</span>
                                </div>

                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-(--theme-color)" />
                                        <span className="text-(--theme-gray) font-medium">
                                            Multi-Speaker &amp; Script Cleanup
                                        </span>
                                    </div>
                                    <span className="font-medium">Auto Pacing</span>
                                </div>
                            </div>

                            <div className="border-t border-(--theme-border) pt-4 space-y-2.5 text-sm">
                                <div className="flex items-center justify-between text-(--theme-gray)">
                                    <span>Prompt Parsing</span>
                                    <span>Instant</span>
                                </div>
                                <div className="flex items-center justify-between text-(--theme-gray)">
                                    <span>Audio Format</span>
                                    <span>MP3 / WAV</span>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-(--theme-border) font-semibold text-base">
                                    <span>Voice Quality</span>
                                    <span className="text-(--theme-color)">Studio Grade</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-1">
                                <div className="py-2.5 px-4 rounded-xl border border-(--theme-border) text-center text-sm font-medium text-(--theme-gray)">
                                    Sample Preview
                                </div>
                                <div
                                    style={{
                                        backgroundImage:
                                            "linear-gradient(to right, var(--theme-color), #4f46e5)",
                                    }}
                                    className="py-2.5 px-4 rounded-xl text-background text-center text-sm font-semibold"
                                >
                                    Generate Voice
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Features;