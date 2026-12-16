export type AudioTypes = {
  id: number;
  voice: string;
  tone: string;
  text: string;
  duration: string; // m:ss
  cost: number;
  date: string;
  audioBuffer: ArrayBuffer; // বা Uint8Array
};