import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
declare function Root({ className, ...rest }: Omit<BaseCollapsible.Root.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Trigger({ className, children, ...rest }: Omit<BaseCollapsible.Trigger.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Panel({ className, children, ...rest }: Omit<BaseCollapsible.Panel.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
export declare const Collapsible: {
    Root: typeof Root;
    Trigger: typeof Trigger;
    Panel: typeof Panel;
};
export {};
