import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";

function Features() {
    return (
        <section id="features" className="w-full" >
            <div className="w-full flex flex-col sm:items-start lg:items-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col lg:flex-row lg:justify-between gap-6 w-full max-w-182 lg:max-w-full">

                    <div className="flex flex-col items-start justify-between">

                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-theme-border text-xs sm:text-sm font-medium text-theme-gray">
                            <span className="w-2 h-2 rounded-full bg-theme" />
                            <span>AI Prompt-to-Voice Platform</span>
                        </div>



                        <h1 className="text-4xl sm:text-5xl lg:text-4xl font-bold tracking-tight leading-tight">
                            <span>Generate </span>
                            <span className="text-theme">Studio Voice</span>
                            <span className="block">in Seconds</span>
                        </h1>

                        <p className="text-base sm:text-lg text-theme-gray leading-relaxed max-w-xl">
                            Turn simple text prompts into natural, expressive voiceovers for
                            your business, ads, tutorials, and client work. Type your script,
                            pick your tone and pace, and generate ready-to-use voice audio
                            instantly.
                        </p>



                        <div className="flex flex-col xs:flex-row items-stretch sm:items-center gap-4 pt-1 w-full">
                            <Link
                                href='/create-voice'
                                type="button"
                                style={{ backgroundImage: "linear-gradient(to right, var(--theme-color), #4f46e5)", }}
                                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-background font-semibold cursor-pointer w-full">
                                <span>Start Free Credit</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            <Link
                                href="#pricing"
                                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border border-theme-border text-theme-gray font-medium cursor-pointer w-full">
                                <span>subscription pricing</span>
                                <ArrowDown className="w-4 h-4" />
                            </Link>
                        </div>


                        {/* 3 Core Highlights: Row on sm+, Column below sm */}
                        <div className="hidden lg:flex flex-col xs:flex-row justify-between gap-4 sm:gap-6  pt-8 border-theme-border">
                            <div>
                                <h2 className="text-sm ">AI Voice Engine</h2>
                                <p className=" text-xs sm:text-sm text-theme-gray mt-1">
                                    Smart prompt-to-speech synthesis
                                </p>
                            </div>

                            <div>
                                <h2 className="text-sm ">Instant Output</h2>
                                <p className=" text-xs sm:text-sm text-theme-gray mt-1">
                                    Generate voice clips in seconds
                                </p>
                            </div>

                            <div>
                                <h2 className="text-sm">Business Ready</h2>
                                <p className="text-xs sm:text-sm text-theme-gray mt-1">
                                    Consistent tone for brand work
                                </p>
                            </div>
                        </div>

                    </div>


                    {/* Right Column: AI Studio Card */}
                    <div className="w-full lg:max-w-120">
                        <div className="rounded-2xl border border-theme-border p-4 lg:p-6 space-y-6">


                            <div className="flex flex-col items-start justify-between gap-4 border-b border-theme-border pb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-theme text-background font-semibold flex items-center justify-center text-sm">
                                        AI
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold">
                                            PromptToVoice AI Studio
                                        </h3>
                                        <p className="text-xs text-theme-gray">
                                            Core Voice Generation Capabilities
                                        </p>
                                    </div>
                                </div>

                                <div className=" flex flex-row items-center gap-2 text-xs">
                                    <span className=" text-theme-gray">
                                        ENGINE MODE
                                    </span>
                                    <span className="text-theme-gray">
                                        #VOICE-AI
                                    </span>
                                    <span className="rounded-md border border-theme-border text-theme py-1 px-3">
                                        Active
                                    </span>
                                </div>
                            </div>


                            <div className="space-y-4 text-sm">

                                <div className="flex flex-col md:flex-row lg:justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-theme" />
                                        <span className="text-theme-gray text-sm">
                                            Emotion & Tone Control
                                        </span>
                                    </div>
                                    <span className="font-medium pl-4.5 text-xs md:text-sm">Natural, Energetic, Formal</span>

                                </div>

                                <div className="flex flex-col md:flex-row lg:justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-theme" />
                                        <span className="text-theme-gray font-medium">
                                            Custom Speed & Pitch Tuning
                                        </span>
                                    </div>
                                    <span className="font-medium pl-4.5 text-xs md:text-sm">0.5x – 2.0x</span>
                                </div>

                                <div className="flex flex-col md:flex-row lg:justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-2 h-2 rounded-full bg-theme" />
                                        <span className="text-theme-gray font-medium">
                                            Multi-Speaker & Script Cleanup
                                        </span>
                                    </div>
                                    <span className="font-medium pl-4.5 text-xs md:text-sm">Auto Pacing</span>
                                </div>
                            </div>

                            <div className="border-t border-theme-border pt-4 space-y-2.5 text-sm">
                                <div className="flex items-center justify-between text-theme-gray">
                                    <span>Prompt Parsing</span>
                                    <span>Instant</span>
                                </div>
                                <div className="flex items-center justify-between text-theme-gray">
                                    <span>Audio Format</span>
                                    <span>MP3 / WAV</span>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-theme-border font-semibold text-base">
                                    <span>Voice Quality</span>
                                    <span className="text-theme">Studio Grade</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-1">
                                <div className="py-4 rounded-xl border border-theme-border text-center text-sm font-medium text-theme-gray">
                                    Sample Preview
                                </div>
                                <div style={{ backgroundImage: "linear-gradient(to right, var(--theme-color), #4f46e5)", }}
                                    className="p-4 rounded-xl text-background text-center text-sm font-semibold">
                                    Generate Voice
                                </div>
                            </div>
                        </div>

                    </div>

                </div>



                {/* 3 Core Highlights: Row on sm+, Column below sm */}
                <div className="flex lg:hidden flex-col xs:flex-row justify-between w-full gap-4 sm:gap-6  pt-8 border-theme-border">
                    <div>
                        <h2 className="text-sm ">AI Voice Engine</h2>
                        <p className=" text-xs sm:text-sm text-theme-gray mt-1">
                            Smart prompt-to-speech synthesis
                        </p>
                    </div>

                    <div>
                        <h2 className="text-sm ">Instant Output</h2>
                        <p className=" text-xs sm:text-sm text-theme-gray mt-1">
                            Generate voice clips in seconds
                        </p>
                    </div>

                    <div>
                        <h2 className="text-sm">Business Ready</h2>
                        <p className="text-xs sm:text-sm text-theme-gray mt-1">
                            Consistent tone for brand work
                        </p>
                    </div>
                </div>



            </div>
        </section>
    );
}

export default Features;