import * as React from 'react';
export declare function ListGroup({ className, ...rest }: React.ComponentProps<'div'>): React.JSX.Element;
interface ListRowContentProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    chevron?: boolean;
    className?: string;
}
type ListRowButtonAttributes = Omit<React.ComponentProps<'button'>, 'title' | 'onClick' | 'className' | 'children'>;
type ListRowDivAttributes = Omit<React.ComponentProps<'div'>, 'title' | 'onClick' | 'className' | 'children'>;
export type ListRowProps = ListRowContentProps & (({
    onClick: React.MouseEventHandler<HTMLButtonElement>;
} & ListRowButtonAttributes) | ({
    onClick?: undefined;
} & ListRowDivAttributes));
export declare function ListRow(props: ListRowProps): React.JSX.Element;
export {};
