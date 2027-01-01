import type { LegacyToastAddOptions, ToastOptions, ToastPatch, ToastPromiseMessages, ToastType, ToasterConfig, ToasterState } from './types.js';
export declare const TOAST_TIMING: {
    /** Delay while circular badge arrives before expanding into the pill. */
    openDelay: number;
    /** Copy clears and pill shrinks back to the circular badge. */
    closing: number;
    /** Badge exits the viewport. */
    exit: number;
    /** Default auto-close duration for quick toasts. */
    duration: number;
};
export declare const toastCountdown: unique symbol;
/**
 * Creates an isolated morphing toast store.
 * Most applications use the shared `toast` singleton; use `createToaster()` for
 * isolated regions or deterministic tests.
 */
export declare function createToaster(initialConfig?: ToasterConfig): {
    [toastCountdown](id: string, onChange: () => void): {
        remaining: () => number;
        running: () => boolean;
        unsubscribe: () => void;
    } | undefined;
    show: (type: ToastType, title: string, opts?: ToastOptions) => string;
    add: (opts: LegacyToastAddOptions) => string;
    success: (title: string, o?: ToastOptions) => string;
    error: (title: string, o?: ToastOptions) => string;
    warning: (title: string, o?: ToastOptions) => string;
    info: (title: string, o?: ToastOptions) => string;
    loading: (title: string, o?: ToastOptions) => string;
    promise: <T>(p: Promise<T> | (() => Promise<T>), m: ToastPromiseMessages<T>) => Promise<T>;
    update: (callerId: string, p: ToastPatch) => void;
    act: (id: string, which?: 'action' | 'secondary') => void;
    dismiss: (id?: string, opts?: {
        immediate?: boolean;
    }) => void;
    close: (id: string, opts?: {
        immediate?: boolean;
    }) => void;
    pause: (id?: string) => void;
    resume: (id?: string) => void;
    configure: (c: ToasterConfig) => void;
    subscribe(fn: () => void): () => void;
    getState: () => ToasterState;
};
export type ToasterStore = ReturnType<typeof createToaster>;
/** Global MercuryUI morphing toast controller. Render `<Toaster />` once at your app root. */
export declare const toast: ToasterStore;
