import * as React from 'react';
export interface TagInputProps {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (tags: string[]) => void;
    placeholder?: string;
    maxTags?: number;
    disabled?: boolean;
    'aria-label'?: string;
    className?: string;
}
export declare function TagInput({ value, defaultValue, onValueChange, placeholder, maxTags, disabled, 'aria-label': ariaLabel, className, }: TagInputProps): React.JSX.Element;
export interface MultiSelectOption {
    value: string;
    label: string;
}
export interface MultiSelectProps {
    options: MultiSelectOption[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    'aria-label'?: string;
    className?: string;
}
export declare function MultiSelect({ options, value, defaultValue, onValueChange, placeholder, 'aria-label': ariaLabel, className, }: MultiSelectProps): React.JSX.Element;
export interface AutocompleteProps {
    options: string[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    'aria-label'?: string;
    className?: string;
}
export declare function Autocomplete({ options, value, defaultValue, onValueChange, placeholder, 'aria-label': ariaLabel, className, }: AutocompleteProps): React.JSX.Element;
export interface RatingProps {
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    max?: number;
    readOnly?: boolean;
    'aria-label'?: string;
    className?: string;
}
export declare function Rating({ value, defaultValue, onValueChange, max, readOnly, 'aria-label': ariaLabel, className, }: RatingProps): React.JSX.Element;
export interface ColorPickerProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (hex: string) => void;
    swatches?: string[];
    className?: string;
}
export declare function ColorPicker({ value, defaultValue, onValueChange, swatches, className, }: ColorPickerProps): React.JSX.Element;
export interface CalendarProps {
    value?: Date | null;
    range?: [Date | null, Date | null];
    onSelect?: (date: Date) => void;
    className?: string;
}
export declare function Calendar({ value, range, onSelect, className }: CalendarProps): React.JSX.Element;
export interface DatePickerProps {
    value?: Date | null;
    defaultValue?: Date | null;
    onValueChange?: (date: Date) => void;
    placeholder?: string;
    className?: string;
}
export declare function DatePicker({ value, defaultValue, onValueChange, placeholder, className, }: DatePickerProps): React.JSX.Element;
export interface DateRangePickerProps {
    value?: [Date | null, Date | null];
    defaultValue?: [Date | null, Date | null];
    onValueChange?: (range: [Date | null, Date | null]) => void;
    placeholder?: string;
    className?: string;
}
export declare function DateRangePicker({ value, defaultValue, onValueChange, placeholder, className, }: DateRangePickerProps): React.JSX.Element;
export interface TimePickerProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (time: string) => void;
    className?: string;
}
export declare function TimePicker({ value, defaultValue, onValueChange, className, }: TimePickerProps): React.JSX.Element;
export interface DropzoneProps {
    accept?: string;
    multiple?: boolean;
    onFilesChange?: (files: File[]) => void;
    title?: string;
    description?: string;
    className?: string;
}
export declare function Dropzone({ accept, multiple, onFilesChange, title, description, className, }: DropzoneProps): React.JSX.Element;
export interface FileUploadProps {
    accept?: string;
    multiple?: boolean;
    label?: string;
    onFilesChange?: (files: File[]) => void;
    className?: string;
}
export declare function FileUpload({ accept, multiple, label, onFilesChange, className, }: FileUploadProps): React.JSX.Element;
