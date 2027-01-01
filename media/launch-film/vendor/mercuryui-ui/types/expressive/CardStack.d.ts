import * as React from 'react';
export interface CardStackItem {
    id: string;
    title: string;
    render: (state: {
        isTop: boolean;
        dragging: boolean;
    }) => React.ReactNode;
}
export interface CardStackProps {
    cards: CardStackItem[];
    onSwipe?: (card: CardStackItem, direction: 'left' | 'right') => void;
    onReset?: () => void;
    keepLabel?: string;
    passLabel?: string;
    className?: string;
}
/**
 * Tactile swipeable illustrated card stack with 2D grab physics, angular torque,
 * velocity-based fling dismissal, depth cascade, and full button/keyboard alternatives.
 */
export declare function CardStack({ cards, onSwipe, onReset, keepLabel, passLabel, className, }: CardStackProps): React.JSX.Element;
