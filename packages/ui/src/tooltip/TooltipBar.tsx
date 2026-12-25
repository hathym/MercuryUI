import * as React from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { useResolvedMotion } from '../motion/MotionProvider';
import { cx } from '../utils/refs';
import styles from './TooltipBar.module.css';

export interface TooltipBarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export interface TooltipBarProps {
  items: TooltipBarItem[];
  side?: 'top' | 'bottom';
  sideOffset?: number;
  'aria-label'?: string;
  className?: string;
}

interface TooltipPayload {
  label: string;
}

/**
 * Icon action bar backed by ONE shared Base UI Tooltip handle.
 * Moving across items smoothly glides and resizes the single tooltip pill.
 * Never hover-only: every button exposes `aria-label`, works via keyboard focus,
 * and activates immediately on touch tap.
 */
export function TooltipBar({
  items,
  side = 'top',
  sideOffset = 10,
  'aria-label': ariaLabel = 'Actions',
  className,
}: TooltipBarProps) {
  const handle = React.useMemo(() => BaseTooltip.createHandle<TooltipPayload>(), []);
  const resolvedMotion = useResolvedMotion();

  return (
    <BaseTooltip.Provider delay={160} closeDelay={80}>
      <div role="toolbar" aria-label={ariaLabel} className={cx(styles.bar, className)}>
        {items.map((item) => (
          <BaseTooltip.Trigger
            key={item.id}
            handle={handle}
            payload={{ label: item.label }}
            aria-label={item.label}
            disabled={item.disabled}
            onClick={item.onClick}
            className={styles.action}
          >
            {item.icon}
          </BaseTooltip.Trigger>
        ))}

        <BaseTooltip.Root handle={handle}>
          {({ payload }) => (
            <BaseTooltip.Portal>
              <BaseTooltip.Positioner
                side={side}
                sideOffset={sideOffset}
                collisionPadding={12}
                className={styles.positioner}
              >
                <BaseTooltip.Popup data-motion={resolvedMotion} className={styles.popup}>
                  <span className={styles.label}>{payload?.label ?? ''}</span>
                </BaseTooltip.Popup>
              </BaseTooltip.Positioner>
            </BaseTooltip.Portal>
          )}
        </BaseTooltip.Root>
      </div>
    </BaseTooltip.Provider>
  );
}
