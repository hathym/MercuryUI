import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
declare function Root({ className, ...rest }: Omit<BaseAccordion.Root.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Item({ className, ...rest }: Omit<BaseAccordion.Item.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Trigger({ className, children, ...rest }: Omit<BaseAccordion.Trigger.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Panel({ className, children, ...rest }: Omit<BaseAccordion.Panel.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
export declare const Accordion: {
    Root: typeof Root;
    Item: typeof Item;
    Trigger: typeof Trigger;
    Panel: typeof Panel;
};
export {};
