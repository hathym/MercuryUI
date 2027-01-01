/**
 * Mercury Tactile Sound & Haptics Engine (Zero Dependencies)
 * Synthesizes subtle, warm, organic mechanical micro-sounds via Web Audio API
 * (inspired by physical switches, wooden detents, and tactile dials).
 * Opt-in via ThemeProvider / setMercurySoundEnabled(true); completely silent by default.
 */

export type TactileSoundKind = 'tap' | 'pop' | 'snap' | 'tick' | 'chime' | 'thud';

const SOUND_STORAGE_KEY = 'mx-sound';

function readStoredSoundEnabled(): boolean {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(SOUND_STORAGE_KEY) === '1';
    }
  } catch {
    // ignore storage errors
  }
  return false;
}

let soundEnabled = readStoredSoundEnabled();
let sharedCtx: AudioContext | null = null;
const listeners = new Set<() => void>();

export function isMercurySoundEnabled(): boolean {
  return soundEnabled;
}

export function setMercurySoundEnabled(enabled: boolean): void {
  if (soundEnabled === enabled) return;
  soundEnabled = enabled;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SOUND_STORAGE_KEY, enabled ? '1' : '0');
    }
  } catch {
    // ignore storage errors
  }
  for (const fn of listeners) fn();
}

export function subscribeMercurySound(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/**
 * Plays a micro-synthesized tactile sound and optional subtle mobile vibration.
 * Automatically no-ops when sound is off or unavailable.
 */
export function playTactile(kind: TactileSoundKind = 'tap', force = false): void {
  if (!soundEnabled && !force) return;
  const reduced =
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(kind === 'tick' ? 4 : kind === 'thud' ? 12 : 7);
    } catch {
      // ignore haptic denial
    }
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    switch (kind) {
      case 'tap': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.038);
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
        osc.start(now);
        osc.stop(now + 0.045);
        break;
      }
      case 'pop': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.055);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.062);
        osc.start(now);
        osc.stop(now + 0.065);
        break;
      }
      case 'snap': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(590, now);
        osc.frequency.exponentialRampToValueAtTime(290, now + 0.045);
        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.052);
        break;
      }
      case 'tick': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(860, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.018);
        gain.gain.setValueAtTime(0.036, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
        osc.start(now);
        osc.stop(now + 0.022);
        break;
      }
      case 'thud': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);
        osc.start(now);
        osc.stop(now + 0.072);
        break;
      }
      case 'chime': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.06);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      }
    }
  } catch {
    // ignore Web Audio restrictions
  }
}
