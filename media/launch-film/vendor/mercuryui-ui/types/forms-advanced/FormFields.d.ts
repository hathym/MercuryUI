import * as React from 'react';
export interface ValidationMessageProps extends React.ComponentProps<'p'> {
    tone?: 'danger' | 'warning' | 'success' | 'info';
}
export declare function ValidationMessage({ tone, className, children, ...rest }: ValidationMessageProps): React.JSX.Element | null;
export interface FormFieldProps extends React.ComponentProps<'div'> {
    label?: React.ReactNode;
    htmlFor?: string;
    required?: boolean;
    helperText?: React.ReactNode;
    error?: React.ReactNode;
    action?: React.ReactNode;
}
export declare function FormField({ label, htmlFor, required, helperText, error, action, className, children, ...rest }: FormFieldProps): React.JSX.Element;
export interface TextFieldProps extends Omit<React.ComponentProps<'input'>, 'size' | 'prefix'> {
    label?: React.ReactNode;
    helperText?: React.ReactNode;
    error?: React.ReactNode;
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    clearable?: boolean;
    onClear?: () => void;
    size?: 'sm' | 'md';
    pill?: boolean;
}
export declare const TextField: React.ForwardRefExoticComponent<Omit<TextFieldProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
export interface SearchFieldProps extends Omit<TextFieldProps, 'type' | 'prefix'> {
    shortcut?: string;
    onSearch?: (value: string) => void;
}
export declare const SearchField: React.ForwardRefExoticComponent<Omit<SearchFieldProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
export interface InputGroupProps extends Omit<React.ComponentProps<'input'>, 'prefix'> {
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    wrapperClassName?: string;
}
export declare const InputGroup: React.ForwardRefExoticComponent<Omit<InputGroupProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
export interface PINInputProps {
    length?: number;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onComplete?: (value: string) => void;
    mask?: boolean;
    disabled?: boolean;
    'aria-label'?: string;
    className?: string;
}
export declare function PINInput({ length, value, defaultValue, onValueChange, onComplete, mask, disabled, 'aria-label': ariaLabel, className, }: PINInputProps): React.JSX.Element;
export interface CheckboxGroupOption {
    value: string;
    label: React.ReactNode;
    disabled?: boolean;
}
export interface CheckboxGroupProps {
    options: CheckboxGroupOption[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    orientation?: 'vertical' | 'horizontal';
    'aria-label'?: string;
    className?: string;
}
export declare function CheckboxGroup({ options, value, defaultValue, onValueChange, orientation, 'aria-label': ariaLabel, className, }: CheckboxGroupProps): React.JSX.Element;
export interface ToggleProps extends Omit<React.ComponentProps<'button'>, 'onChange'> {
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
}
export declare const Toggle: React.ForwardRefExoticComponent<Omit<ToggleProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
export interface ToggleGroupItem {
    value: string;
    label: React.ReactNode;
    'aria-label'?: string;
    disabled?: boolean;
}
export interface ToggleGroupProps {
    items: ToggleGroupItem[];
    multiple?: boolean;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function ToggleGroup({ items, multiple, value, defaultValue, onValueChange, 'aria-label': ariaLabel, className, }: ToggleGroupProps): React.JSX.Element;
export interface RangeSliderProps {
    value?: [number, number];
    defaultValue?: [number, number];
    onValueChange?: (value: [number, number]) => void;
    min?: number;
    max?: number;
    step?: number;
    formatValue?: (v: number) => string;
    label?: string;
    className?: string;
}
export declare function RangeSlider({ value, defaultValue, onValueChange, min, max, step, formatValue, label, className, }: RangeSliderProps): React.JSX.Element;
export interface EditableTextProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    'aria-label'?: string;
    className?: string;
}
export declare function EditableText({ value, defaultValue, onValueChange, placeholder, 'aria-label': ariaLabel, className, }: EditableTextProps): React.JSX.Element;
