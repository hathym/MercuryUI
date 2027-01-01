import * as React from 'react';
export interface VerticalTabItem {
    value: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
}
export interface VerticalTabsProps {
    items: VerticalTabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function VerticalTabs({ items, value, defaultValue, onValueChange, 'aria-label': ariaLabel, className, }: VerticalTabsProps): React.JSX.Element;
export interface NavigationBarProps extends React.ComponentProps<'header'> {
    leading?: React.ReactNode;
    center?: React.ReactNode;
    trailing?: React.ReactNode;
}
export declare function NavigationBar({ leading, center, trailing, className, children, ...rest }: NavigationBarProps): React.JSX.Element;
export interface SidebarItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
}
export interface SidebarSection {
    title?: string;
    items: SidebarItem[];
}
export interface SidebarProps extends Omit<React.ComponentProps<'aside'>, 'onSelect'> {
    sections: SidebarSection[];
    activeId?: string;
    onSelect?: (id: string) => void;
    collapsed?: boolean;
    header?: React.ReactNode;
    footer?: React.ReactNode;
}
export declare function Sidebar({ sections, activeId, onSelect, collapsed, header, footer, className, ...rest }: SidebarProps): React.JSX.Element;
export declare function CollapsibleSidebar({ defaultCollapsed, ...props }: Omit<SidebarProps, 'collapsed'> & {
    defaultCollapsed?: boolean;
}): React.JSX.Element;
export interface BreadcrumbItem {
    label: React.ReactNode;
    href?: string;
    onClick?: () => void;
}
export interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    separator?: React.ReactNode;
    className?: string;
}
export declare function Breadcrumbs({ items, separator, className }: BreadcrumbsProps): React.JSX.Element;
export interface PaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}
export declare function Pagination({ page, totalPages, onPageChange, className }: PaginationProps): React.JSX.Element;
export interface StepperStep {
    title: string;
    description?: string;
}
export interface StepperProps {
    steps: StepperStep[];
    activeStep: number;
    onStepClick?: (index: number) => void;
    orientation?: 'horizontal' | 'vertical';
    className?: string;
}
export declare function Stepper({ steps, activeStep, onStepClick, orientation, className, }: StepperProps): React.JSX.Element;
export interface MenubarMenu {
    label: string;
    items: Array<{
        type: 'separator';
    } | {
        type?: 'item';
        label: string;
        shortcut?: string;
        tone?: 'default' | 'danger';
        onSelect: () => void;
    }>;
}
export interface MenubarProps {
    menus: MenubarMenu[];
    className?: string;
}
export declare function Menubar({ menus, className }: MenubarProps): React.JSX.Element;
export declare const DropdownMenu: {
    Root: (props: import("../index.js").MenuRootProps) => React.JSX.Element;
    Trigger: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuTrigger.Props<unknown>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: ({ children, ...props }: import("@base-ui/react").MenuPortal.Props) => React.JSX.Element;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").MenuPositionerProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").MenuPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Header: ({ title, subtitle, className, }: {
        title: React.ReactNode;
        subtitle?: React.ReactNode;
        className?: string;
    }) => React.JSX.Element;
    Item: React.ForwardRefExoticComponent<Omit<import("../index.js").MenuItemProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Separator: ({ className, ...rest }: Omit<import("@base-ui/react").Separator.Props, 'className'> & {
        className?: string;
    }) => React.JSX.Element;
    Group: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    GroupLabel: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuGroupLabelProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    SubmenuRoot: typeof import("@base-ui/react").MenuSubmenuRoot;
    SubmenuTrigger: ({ className, children, ...rest }: Omit<import("@base-ui/react").MenuSubmenuTrigger.Props, 'className'> & {
        className?: string;
    }) => React.JSX.Element;
    CheckboxItem: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuCheckboxItemProps, "ref"> & React.RefAttributes<HTMLElement>>;
    RadioGroup: <Value = any>(props: import("@base-ui/react").MenuRadioGroup.Props<Value>) => React.JSX.Element;
    RadioItem: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuRadioItemProps, "ref"> & React.RefAttributes<HTMLElement>>;
};
