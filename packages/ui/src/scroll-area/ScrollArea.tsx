import { ScrollArea as BaseScroll } from '@base-ui/react/scroll-area';
import { cx } from '../utils/refs';
import styles from './ScrollArea.module.css';

export interface ScrollAreaProps {
  maxHeight?: number | string;
  children: React.ReactNode;
  className?: string;
}

export function ScrollArea({ maxHeight = 200, children, className }: ScrollAreaProps) {
  return (
    <BaseScroll.Root className={cx(styles.root, className)} style={{ maxHeight }}>
      <BaseScroll.Viewport className={styles.viewport} style={{ maxHeight }}>
        <BaseScroll.Content className={styles.content}>{children}</BaseScroll.Content>
      </BaseScroll.Viewport>
      <BaseScroll.Scrollbar orientation="vertical" className={styles.scrollbar}>
        <BaseScroll.Thumb className={styles.thumb} />
      </BaseScroll.Scrollbar>
    </BaseScroll.Root>
  );
}
