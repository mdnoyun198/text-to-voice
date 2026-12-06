export type VoiceTypeOption = "Male" | "Female" | "Child" | "Cartoon";

export type VoiceToneOption =
  | "Friendly"
  | "Professional"
  | "Calm"
  | "Energetic"
  | "Serious"
  | "Storyteller";

export interface VoiceTypes {
  voice: VoiceTypeOption;
  tone: VoiceToneOption;
  text: string;
}