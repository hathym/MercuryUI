import * as React from 'react';
/** Combines refs without re-creating callbacks every render. */
export declare function useMergedRefs<T>(...refs: Array<React.Ref<T> | undefined>): React.RefCallback<T>;
export declare function cx(...parts: Array<string | false | null | undefined>): string;
