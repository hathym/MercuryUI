import * as React from 'react';
export type DynamicIslandState = 'idle' | 'loading' | 'success' | 'expanded';
export interface DynamicIslandProps {
    state: DynamicIslandState;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    actions?: React.ReactNode;
    onClick?: () => void;
    className?: string;
    /** When provided, set state to expanded in response to opening. */
    onExpandedChange?: (expanded: boolean) => void;
    /** A second activity that joins the main surface when it opens. */
    secondary?: {
        label: string;
        icon: React.ReactNode;
        onClick?: () => void;
    };
}
export declare function DynamicIsland({ state, title, subtitle, actions, secondary, onClick, className, onExpandedChange, }: DynamicIslandProps): React.JSX.Element;
