import type { ToastIcons, ToastType } from './types.js';
export declare const DEFAULT_TOAST_ICONS: Record<ToastType, string[]>;
export declare function mergeToastIcons(current: Record<ToastType, string[]>, patch?: ToastIcons): Record<ToastType, string[]>;
