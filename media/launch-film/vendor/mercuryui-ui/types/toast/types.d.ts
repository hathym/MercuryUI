import type { ExpressiveMaterial } from '../expressive/RollingPicker.js';
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';
/**
 * Lifecycle phase of a morphing toast:
 * - `enter`: circular icon badge arrives from the viewport edge
 * - `open`: pill expands on a spring to reveal copy and actions
 * - `closing`: copy clears and pill shrinks back to the badge
 * - `exit`: badge leaves the viewport
 */
export type ToastPhase = 'enter' | 'open' | 'closing' | 'exit';
export type ToastPosition = 'top-center' | 'top-left' | 'top-right' | 'bottom-center' | 'bottom-left' | 'bottom-right';
export type ToastTheme = 'system' | 'light' | 'dark';
/**
 * What happens when a held toast (error, action button, or `duration: 0`) is on screen
 * and another toast arrives:
 * - `'list'` (default): held toasts keep their slot; quick toasts appear beside them.
 * - `'queue'`: incoming toasts wait in FIFO order until the held toast closes.
 * - `'replace'`: always one toast on screen — new calls morph even held toasts.
 */
export type ToastHeldMode = 'list' | 'queue' | 'replace';
export type ToastSoundOption = boolean | 'mercury' | ((type: ToastType) => void);
export interface ToastSpringConfig {
    stiffness?: number;
    damping?: number;
    mass?: number;
}
export interface ToastSpringSettings {
    /** Arrival of the circular badge from the viewport edge. */
    enter?: ToastSpringConfig;
    /** Pill opening, content morphing, and resizing. */
    morph?: ToastSpringConfig;
    /** Column shuffling and icon pop transitions. */
    stack?: ToastSpringConfig;
}
/** Accessible names announced to screen readers. */
export interface ToastLabels {
    /** Accessible name of the notifications landmark region. Default `'Notifications'`. */
    region: string;
    /** Accessible name of the close button on held toasts. Default `'Dismiss notification'`. */
    dismiss: string;
}
export interface ToastAction {
    label: string;
    /**
     * Returning a synchronous `ToastPatch` morphs the toast in place.
     * Returning `void` or a `Promise` closes the toast immediately.
     */
    onClick: () => void | ToastPatch | Promise<void | ToastPatch>;
}
/** Status icons as SVG path `d` strings on a 24x24 viewBox, rendered as strokes. */
export type ToastIcons = Partial<Record<ToastType, string[]>>;
export interface ToastOptions {
    /** Stable caller ID so repeated calls from one source share ownership. */
    id?: string;
    /** Secondary line of supporting copy. */
    description?: string;
    /** Primary action button. */
    action?: ToastAction;
    /** Quieter secondary button placed beside the primary action. */
    secondary?: ToastAction;
    /** Compact trailing metadata next to the title (e.g. `'now'`, `'2m'`, `'⌘V'`). */
    meta?: string;
    /** Avatar or thumbnail URL replacing the status icon. */
    image?: string;
    /** Auto-close delay in ms. `0` holds until dismissed. Defaults to `5000` (0 for error/loading/action). */
    duration?: number;
    /** Determinate progress from `0` to `1` rendered as a bar along the bottom edge. */
    progress?: number;
    /** Extra CSS class applied to the toast pill element. */
    className?: string;
    /** Fill the pill surface with its semantic status color. */
    filled?: boolean;
    /** Override the toast pill surface with a flat matte Mercury material. */
    material?: ExpressiveMaterial;
}
export interface ToastPatch {
    title?: string;
    description?: string;
    type?: ToastType;
    duration?: number;
    /** `0` to `1`, or `null` to remove the progress bar. */
    progress?: number | null;
    /** `null` removes the primary action button. */
    action?: ToastAction | null;
    /** `null` removes the secondary action button. */
    secondary?: ToastAction | null;
    /** `null` removes the trailing metadata text. */
    meta?: string | null;
    /** `null` restores the status icon. */
    image?: string | null;
    /** `null` removes the custom class. */
    className?: string | null;
    /** `null` restores the toaster default filled setting. */
    filled?: boolean | null;
    /** `null` removes the material override. */
    material?: ExpressiveMaterial | null;
}
export interface ToastItem {
    id: string;
    type: ToastType;
    title: string;
    description?: string;
    phase: ToastPhase;
    /** ms until auto-close; `0` stays until dismissed. */
    duration: number;
    action?: ToastAction;
    secondary?: ToastAction;
    meta?: string;
    image?: string;
    progress?: number;
    /** Repeated identical toasts collapse into one pill with an incrementing counter. */
    count: number;
    className?: string;
    filled?: boolean;
    material?: ExpressiveMaterial;
}
export interface ToastPromiseMessages<T> {
    loading: string;
    success: string | ((value: T) => string);
    error: string | ((error: unknown) => string);
}
export interface ToasterConfig {
    position?: ToastPosition;
    theme?: ToastTheme;
    labels?: Partial<ToastLabels>;
    sound?: ToastSoundOption;
    volume?: number;
    springs?: ToastSpringSettings;
    icons?: ToastIcons;
    held?: ToastHeldMode;
    filled?: boolean;
}
export interface ResolvedToastSprings {
    enter: Required<ToastSpringConfig>;
    morph: Required<ToastSpringConfig>;
    stack: Required<ToastSpringConfig>;
}
export interface ToasterState {
    toasts: ToastItem[];
    position: ToastPosition;
    theme: ToastTheme;
    labels: ToastLabels;
    filled: boolean;
    springs: ResolvedToastSprings;
    icons: Record<ToastType, string[]>;
    /** Persistent polite live region text (`role="status"`). */
    status: string;
    /** Persistent assertive live region text (`role="alert"`). */
    alert: string;
}
/** Backwards-compatible options accepted by `useToast().add(...)`. */
export interface LegacyToastAddOptions {
    id?: string;
    title?: string;
    description?: string;
    type?: ToastType | 'accent' | 'danger' | 'neutral' | string;
    timeout?: number;
    duration?: number;
    action?: ToastAction;
    secondary?: ToastAction;
    meta?: string;
    image?: string;
    progress?: number;
    className?: string;
    filled?: boolean;
    material?: ExpressiveMaterial;
}
