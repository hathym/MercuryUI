import * as React from 'react';
import type { GooeyLayerRefs } from '../goo/GooeyLayer.js';
import { type ResolvedMotion } from '../motion/MotionProvider.js';
import { type SpringState } from '../motion/spring.js';
export interface MorphActions {
    unmount: () => void;
    close: () => void;
}
export interface LiquidMorphController {
    open: boolean;
    triggerRef: React.RefObject<HTMLElement | null>;
    actionsRef: React.RefObject<MorphActions | null>;
    gooRef: React.RefObject<GooeyLayerRefs | null>;
    gooId: string;
    resolvedMotion: ResolvedMotion;
    springRef: React.RefObject<SpringState>;
    closingRef: React.RefObject<boolean>;
    startVersion: number;
    beginOpenChange: (nextOpen: boolean, details: {
        trigger: Element | undefined;
        preventUnmountOnClose: () => void;
        isCanceled: boolean;
    }) => void;
}
/**
 * Shared state controller for any Base UI popup component (Popover, Select, Menu, Combobox)
 * that uses the Mercury liquid droplet morph with velocity-preserving interruption.
 */
export declare function useLiquidMorphController(openProp: boolean | undefined, defaultOpen: boolean, externalActionsRef: React.RefObject<MorphActions | null> | undefined): {
    controller: LiquidMorphController;
    commitOpenChange: (nextOpen: boolean, isCanceled: boolean) => void;
};
/**
 * Runs the rAF spring morph loop on a popup element, its opaque surface, its clip wrapper,
 * its content container (blurred -> sharp), and its sibling GooeyLayer SVG bridge.
 *
 * Geometry and computed colors are measured once per morph cycle (and invalidated on
 * viewport resize/scroll) so every animation frame performs zero synchronous layout reads.
 */
export declare function useLiquidMorphPopup(ctx: LiquidMorphController, positionerRef: React.RefObject<HTMLDivElement | null> | null, refs: {
    popupRef: React.RefObject<HTMLDivElement | null>;
    surfaceRef: React.RefObject<HTMLDivElement | null>;
    clipRef: React.RefObject<HTMLDivElement | null>;
    contentRef: React.RefObject<HTMLDivElement | null>;
}): void;
