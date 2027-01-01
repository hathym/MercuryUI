import * as React from 'react';
export interface TextareaProps extends React.ComponentProps<'textarea'> {
    autoGrow?: boolean;
}
export declare const Textarea: React.ForwardRefExoticComponent<Omit<TextareaProps, "ref"> & React.RefAttributes<HTMLTextAreaElement>>;
