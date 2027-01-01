import * as React from 'react';
import { type SpringConfig, type SpringState } from './spring.js';
/**
 * Imperative, zero-rerender interruptible spring runner.
 * Calls `onUpdate(value)` on every animation frame with velocity preserved across retargets.
 */
export declare function useSpringAnimation(onUpdate: (value: number) => void, config?: SpringConfig): {
    stateRef: React.RefObject<SpringState>;
    animateTo: (target: number, opts?: {
        velocity?: number;
        config?: SpringConfig;
        onComplete?: () => void;
    }) => void;
    setImmediate: (value: number) => void;
    stop: () => void;
};
