'use client'
import React from 'react'
import { User, UserRound, Baby, Ghost, type LucideIcon } from "lucide-react";
import { useState } from 'react';

type Option = {
    value: string;
    hint: string;
    icon: LucideIcon;
};

type VoiceTypeProps = {
    isSelect: string;
    onChange: (value: string) => void;
};

function VoiceType({ isSelect, onChange }: VoiceTypeProps) {

    const voiceTypes: Option[] = [
        { value: "Male", hint: "Deep & clear", icon: User },
        { value: "Female", hint: "Soft & natural", icon: UserRound },
        { value: "Child", hint: "Young & playful", icon: Baby },
        { value: "Cartoon", hint: "Fun character", icon: Ghost },
    ];


    return (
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
                {voiceTypes.map((item, index) => {

                    const Icon = item.icon;

                    return (
                        <button
                            key={index}
                            type="button"
                            role="radio"
                            aria-checked={isSelect === item.value}
                            onClick={() => onChange(item.value)}
                            className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-4 text-center transition ${isSelect === item.value ? "border-theme/30 bg-theme/10 text-theme" : "border-theme-border text-theme-gray hover:border-theme/30 hover:bg-theme/5 hover:text-theme"}`}>
                            <Icon className="size-6" />
                            <span className="text-sm font-medium">{item.value}</span>
                            <span className="text-xs opacity-80">{item.hint}</span>
                        </button>
                    );
                })}
            </div>
        </section>

    )
}

export default VoiceType
