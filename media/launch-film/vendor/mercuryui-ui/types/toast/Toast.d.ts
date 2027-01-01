import * as React from 'react';
import { type ExpressionLevel } from '../theme/Theme.js';
import { createToaster, toast, TOAST_TIMING, type ToasterStore } from './store.js';
import type { ToastHeldMode, ToastIcons, ToastItem, ToastLabels, ToastPosition, ToastSoundOption, ToastSpringSettings, ToastTheme, ToasterState } from './types.js';
export interface ToasterProps {
    /** Viewport edge placement. Defaults to `'top-center'`. */
    position?: ToastPosition;
    /** Color polarity. Defaults to `'system'` (follows ThemeProvider or OS preference). */
    theme?: ToastTheme;
    /** How new toasts interact with held toasts (`'list'` | `'queue'` | `'replace'`). */
    held?: ToastHeldMode;
    /** Optional Web Audio chimes (`true`, `false`, `'mercury'`, or custom callback). */
    sound?: ToastSoundOption;
    /** Master sound volume (`0` to `1`). Defaults to `0.5`. */
    volume?: number;
    /** Fill pills with semantic status surfaces by default. */
    filled?: boolean;
    /** Custom spring stiffness/damping for enter, morph, and stack motions. */
    springs?: ToastSpringSettings;
    /** Custom 24x24 SVG stroke path lists per status type. */
    icons?: ToastIcons;
    /** Localized accessible labels for the region and dismiss button. */
    labels?: Partial<ToastLabels>;
    /** Extra clearance from the bottom viewport edge (px). */
    bottomOffset?: number;
    /** Extra clearance from the top viewport edge (px). */
    topOffset?: number;
    /** Expression level override (`'essential'` | `'expressive'` | `'experimental'`). */
    expression?: ExpressionLevel;
    /** Optional isolated toast store from `createToaster()`. Defaults to global `toast`. */
    store?: ToasterStore;
    /** Additional CSS class applied to the toast viewport. */
    className?: string;
    /** Inline style overrides applied to the toast viewport. */
    style?: React.CSSProperties;
    /** Optional children — `<Toaster />` works both standalone and as an app wrapper. */
    children?: React.ReactNode;
}
/**
 * Spring-morphing toast viewport inspired by Ding and styled with MercuryUI materials.
 * Mount once at the root of your app (standalone `<Toaster />` or wrapping `<Toaster>{children}</Toaster>`),
 * then call `toast.success()`, `toast.error()`, `toast.promise()`, or `useToast()` anywhere.
 */
export declare function Toaster({ position, theme, held, sound, volume, filled, springs, icons, labels, bottomOffset, topOffset, expression: expressionOverride, store, className, style, children, }: ToasterProps): React.JSX.Element;
/**
 * Returns the nearest `<Toaster>` store (or the global `toast` controller) along with
 * reactive `toasts` state and backwards-compatible `add()` support.
 */
export declare function useToast(): ToasterStore & {
    toasts: ToastItem[];
    state: ToasterState;
};
export { toast, createToaster, TOAST_TIMING, type ToasterStore };
