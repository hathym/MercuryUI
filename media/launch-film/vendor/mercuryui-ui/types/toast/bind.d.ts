import { type ToasterStore } from './store.js';
export interface ToastBindOptions {
    reducedMotion?: () => boolean;
    timeScale?: () => number;
}
/** Binds spring motion, drag-to-dismiss, and countdown bar to a toast slot element. */
export declare function bindToast(slot: HTMLElement, id: string, store?: ToasterStore, opts?: ToastBindOptions): () => void;
export declare function registerToastViewport(el: HTMLElement, store: ToasterStore): () => void;
export declare function restoreFocusAfterToastDismiss(closingSlot: HTMLElement | null): void;
export declare function onToastKey(e: KeyboardEvent): void;
export declare function retainToastKeys(): () => void;
