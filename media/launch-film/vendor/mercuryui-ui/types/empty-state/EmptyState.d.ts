export interface EmptyStateProps {
    icon?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    action?: React.ReactNode;
    /** Heading level for the title so empty states fit the surrounding document outline. */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    className?: string;
}
export declare function EmptyState({ icon, title, description, action, headingLevel, className, }: EmptyStateProps): import("react").JSX.Element;
