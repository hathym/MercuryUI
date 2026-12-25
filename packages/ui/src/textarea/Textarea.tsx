import * as React from 'react';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Textarea.module.css';

const MAX_AUTO_GROW_HEIGHT = 240;

function supportsFieldSizing(): boolean {
  return typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('field-sizing', 'content');
}

export interface TextareaProps extends React.ComponentProps<'textarea'> {
  autoGrow?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { autoGrow = true, className, ...rest },
  ref,
) {
  const innerRef = React.useRef<HTMLTextAreaElement>(null);
  const mergedRef = useMergedRefs(ref, innerRef);
  // CSS `field-sizing: content` where supported; JS height sync fallback elsewhere (older iOS Safari).
  const needsFallback = autoGrow && !supportsFieldSizing();
  const value = rest.value;

  React.useLayoutEffect(() => {
    if (!needsFallback) return;
    const el = innerRef.current;
    if (!el) return;
    const resize = () => {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, MAX_AUTO_GROW_HEIGHT)}px`;
    };
    const form = el.form;
    let raf = 0;
    const onReset = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(resize);
    };
    resize();
    el.addEventListener('input', resize);
    form?.addEventListener('reset', onReset);
    if (typeof window !== 'undefined') window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('input', resize);
      form?.removeEventListener('reset', onReset);
      if (typeof window !== 'undefined') window.removeEventListener('resize', resize);
    };
  }, [needsFallback, value]);

  return (
    <textarea
      {...rest}
      ref={mergedRef}
      data-auto-grow={autoGrow ? '' : undefined}
      className={cx(styles.textarea, className)}
    />
  );
});
