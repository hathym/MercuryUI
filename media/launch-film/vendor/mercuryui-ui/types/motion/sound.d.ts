/**
 * Mercury Tactile Sound & Haptics Engine (Zero Dependencies)
 * Synthesizes subtle, warm, organic mechanical micro-sounds via Web Audio API
 * (inspired by physical switches, wooden detents, and tactile dials).
 * Opt-in via ThemeProvider / setMercurySoundEnabled(true); completely silent by default.
 */
export type TactileSoundKind = 'tap' | 'pop' | 'snap' | 'tick' | 'chime' | 'thud';
export declare function isMercurySoundEnabled(): boolean;
export declare function setMercurySoundEnabled(enabled: boolean): void;
export declare function subscribeMercurySound(fn: () => void): () => void;
/**
 * Plays a micro-synthesized tactile sound and optional subtle mobile vibration.
 * Automatically no-ops when sound is off or unavailable.
 */
export declare function playTactile(kind?: TactileSoundKind, force?: boolean): void;
