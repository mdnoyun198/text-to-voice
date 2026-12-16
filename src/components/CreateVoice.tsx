"use client";
import VoiceType from "./create-voice/VoiceType";
import ToneType from "./create-voice/ToneType";
import TextBox from "./create-voice/TextBox";
import GenerateVoice from "./create-voice/GenerateVoice";
import { useState } from "react";
import { VoiceTypes, VoiceTypeOption, VoiceToneOption } from "@/types/VoiceTypes";

function CreateVoice() {

  const [formData, setFormData] = useState<VoiceTypes>({
    voice: 'Male',
    tone: 'Friendly',
    text: ''
  })

  console.log(formData)

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold md:text-3xl">
          Create New Voice
        </h1>
        <p className="mt-1 text-sm text-theme-gray md:text-base">
          Choose a voice, set the tone, and paste your text. We will turn it into
          speech.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

        <div className="flex flex-col gap-6">

          <VoiceType isSelect={formData.voice} onChange={(value) => setFormData((e) => ({ ...formData, voice: value as VoiceTypeOption }))} />

          <ToneType isSelect={formData.tone} onCanage={(value) => setFormData({ ...formData, tone: value as VoiceToneOption })} />

          <TextBox onCanage={(value) => setFormData({ ...formData, text: value })} />

        </div>

        <GenerateVoice />


      </div>
    </div>
  );
}

export default CreateVoice;