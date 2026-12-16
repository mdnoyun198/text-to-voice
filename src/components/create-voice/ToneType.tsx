'use client'

import { useState } from "react";

type Option = {
    value: string;
    hint: string;

};

type ToneTypeProps = {

    isSelect: string;
    onCanage: (value: string) => void;

}

function ToneType({ isSelect, onCanage }: ToneTypeProps) {

    const tones: Option[] = [
        { value: "Friendly", hint: "Warm and welcoming" },
        { value: "Professional", hint: "Clean and formal", },
        { value: "Calm", hint: "Slow and relaxing" },
        { value: "Energetic", hint: "Bright and lively" },
        { value: "Serious", hint: "Firm and direct" },
        { value: "Storyteller", hint: "Expressive narration" },
    ];


    return (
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
                {tones.map((item, index) => {
                    return (
                        <button
                            key={index}
                            type="button"
                            role="radio"
                            aria-checked={isSelect === item.value}
                            onClick={() => onCanage(item.value)}
                            className={`rounded-xl border px-4 py-3 text-left transition ${isSelect === item.value ? "border-theme/30 bg-theme/10 text-theme" : "border-theme-border text-theme-gray hover:border-theme/30 hover:bg-theme/5 hover:text-theme"}`}>
                            <span className="block text-sm font-medium">{item.value}</span>
                            <span className="block text-xs opacity-80">{item.hint}</span>
                        </button>
                    );
                })}
            </div>


        </section>
    )
}

export default ToneType
