import * as React from 'react';
import { Audio, getStaticFiles, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useAudioData, visualizeAudio, type MediaUtilsAudioData } from '@remotion/media-utils';

/**
 * AudioMaster — plays the two calibrated stems produced by `npm run audio`:
 *   audio/mix/music.wav  – licensed `public/audio/track.wav` if present, otherwise the built-in generator
 *   audio/mix/sfx.wav    – the beat-locked foley bed rendered from src/timing/sfxCues.ts
 * Both are pre-balanced so that their plain sum measures ≈ -14 LUFS / < -1 dBTP.
 */
export const MUSIC_SRC = 'audio/mix/music.wav';
export const SFX_SRC = 'audio/mix/sfx.wav';

export const hasAudio = (): boolean => {
  try {
    const files = getStaticFiles().map((f) => f.name);
    return files.includes(MUSIC_SRC) && files.includes(SFX_SRC);
  } catch {
    return false;
  }
};

export const AudioMaster: React.FC = () => {
  if (!hasAudio()) return null;
  return (
    <>
      <Audio src={staticFile(MUSIC_SRC)} volume={1} />
      <Audio src={staticFile(SFX_SRC)} volume={1} />
    </>
  );
};

/* ───────── audio-reactive energy (bass / mid / high / transient) from the real music stem ───────── */

export interface Pulse {
  bass: number; //  0..1 smoothed low-band energy
  mid: number;
  high: number;
  hit: number; //   0..1 transient (bass rise vs previous frame)
  bars: number[]; // 24 normalised spectrum bars
}
const ZERO: Pulse = { bass: 0, mid: 0, high: 0, hit: 0, bars: Array.from({ length: 24 }, () => 0) };
const PulseContext = React.createContext<Pulse>(ZERO);
export const usePulse = (): Pulse => React.useContext(PulseContext);

const SAMPLES = 128;

function analyse(audioData: MediaUtilsAudioData, fps: number, frame: number): Pulse {
  const spec = (f: number) =>
    visualizeAudio({ fps, frame: Math.max(0, f), audioData, numberOfSamples: SAMPLES, optimizeFor: 'speed' });
  const cur = spec(frame);
  const prev = spec(frame - 2);
  const avg = (a: number[], lo: number, hi: number) => {
    let s = 0;
    for (let i = lo; i < hi; i++) s += a[i];
    return s / (hi - lo);
  };
  const norm = (v: number, gain: number) => Math.min(1, Math.sqrt(v) * gain);
  const bass = norm(avg(cur, 0, 4), 3.2);
  const bassPrev = norm(avg(prev, 0, 4), 3.2);
  const bars = Array.from({ length: 24 }, (_, i) => {
    const lo = Math.floor(Math.pow(i / 24, 1.7) * 64);
    const hi = Math.max(lo + 1, Math.floor(Math.pow((i + 1) / 24, 1.7) * 64));
    return norm(avg(cur, lo, hi), 2.4 + i * 0.12);
  });
  return {
    bass,
    mid: norm(avg(cur, 6, 20), 4),
    high: norm(avg(cur, 24, 64), 8),
    hit: Math.max(0, Math.min(1, (bass - bassPrev) * 3)),
    bars,
  };
}

/** Decodes the music stem once and publishes per-frame spectrum energy to the whole film. */
export const PulseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const present = hasAudio();
  // `present` is constant for the lifetime of a render/bundle, so this hook order is stable.
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const audioData = present ? useAudioData(staticFile(MUSIC_SRC)) : null;
  const value = React.useMemo(
    () => (present && audioData ? analyse(audioData, fps, frame) : ZERO),
    [present, audioData, fps, frame],
  );
  return <PulseContext.Provider value={value}>{children}</PulseContext.Provider>;
};
