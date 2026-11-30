import { useAppStore } from "../store/useAppStore";

let ctx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(audio: AudioContext, freq: number, start: number, duration: number, type: OscillatorType) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, audio.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.18, audio.currentTime + start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + duration + 0.02);
}

export function playSound(kind: "correct" | "wrong") {
  if (!useAppStore.getState().soundOn) return;
  const audio = getContext();
  if (!audio) return;
  if (kind === "correct") {
    tone(audio, 660, 0, 0.12, "sine");
    tone(audio, 880, 0.09, 0.16, "sine");
  } else {
    tone(audio, 220, 0, 0.22, "triangle");
  }
}
