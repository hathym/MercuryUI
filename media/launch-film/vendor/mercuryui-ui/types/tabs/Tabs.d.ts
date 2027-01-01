import { Tabs as BaseTabs } from '@base-ui/react/tabs';
declare function Root({ className, ...rest }: Omit<BaseTabs.Root.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function List({ className, children, ...rest }: Omit<BaseTabs.List.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Tab({ className, ...rest }: Omit<BaseTabs.Tab.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function Panel({ className, ...rest }: Omit<BaseTabs.Panel.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
export declare const Tabs: {
    Root: typeof Root;
    List: typeof List;
    Tab: typeof Tab;
    Panel: typeof Panel;
};
export {};
