// Web Audio simple pixel click / success / warning SFX + MauPintar expressive Web Speech API engine

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playPixelSfx(type: 'click' | 'success' | 'warning' | 'star' | 'lock', enabled: boolean) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'click') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.045);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.055);
  } else if (type === 'success' || type === 'star') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.08);
    osc.frequency.setValueAtTime(783.99, now + 0.16);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.36);
  } else if (type === 'warning' || type === 'lock') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.setValueAtTime(210, now + 0.12);
    osc.frequency.setValueAtTime(160, now + 0.24);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.start(now);
    osc.stop(now + 0.44);
  }
}

export interface VoiceCallbacks {
  onStart?: (text: string) => void;
  onWordIndex?: (charIndex: number) => void;
  onEnd?: () => void;
  onBlocked?: () => void;
}

function pickIndonesianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (idVoices.length > 0) {
    // Prefer natural Google/Microsoft id-ID voice
    const preferred = idVoices.find((v) => /google|damayanti|ardi|gadis/i.test(v.name));
    return preferred || idVoices[0];
  }
  return voices[0];
}

export function stopMauPintarVoice() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function pauseMauPintarVoice() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.pause();
  }
}

export function resumeMauPintarVoice() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.resume();
  }
}

export function speakMauPintar(
  text: string,
  options: { enabled: boolean; rate: 'lambat' | 'normal'; emotion?: 'ceria' | 'tenang' | 'tegas' },
  callbacks?: VoiceCallbacks
) {
  stopMauPintarVoice();
  if (!text.trim()) return;

  if (!options.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    callbacks?.onEnd?.();
    return;
  }

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'id-ID';
  const voice = pickIndonesianVoice();
  if (voice) utter.voice = voice;

  // Expressive ~10-year-old boy voice profile via pitch & rate tuning
  const baseRate = options.rate === 'lambat' ? 0.85 : 1.02;
  if (options.emotion === 'tegas') {
    utter.rate = baseRate * 0.96;
    utter.pitch = 1.15;
  } else if (options.emotion === 'tenang') {
    utter.rate = baseRate * 0.92;
    utter.pitch = 1.22;
  } else {
    utter.rate = baseRate;
    utter.pitch = 1.32;
  }

  let started = false;
  utter.onstart = () => {
    started = true;
    callbacks?.onStart?.(text);
  };
  utter.onboundary = (e) => {
    if (typeof e.charIndex === 'number') {
      callbacks?.onWordIndex?.(e.charIndex);
    }
  };
  utter.onend = () => {
    callbacks?.onEnd?.();
  };
  utter.onerror = (ev: SpeechSynthesisErrorEvent) => {
    if (!started && ev?.error === 'not-allowed') {
      callbacks?.onBlocked?.();
      return;
    }
    callbacks?.onEnd?.();
  };

  try {
    window.speechSynthesis.speak(utter);
    // Some browsers silently ignore ungestured speak() without firing onerror immediately
    window.setTimeout(() => {
      if (!started && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
        callbacks?.onBlocked?.();
      }
    }, 350);
  } catch {
    callbacks?.onBlocked?.();
  }
}
