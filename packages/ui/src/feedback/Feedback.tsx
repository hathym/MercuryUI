import * as React from 'react';
import { Button } from '../button/Button';
import { Popover } from '../popover/Popover';
import { Spinner, StatusDot } from '../primitives/Primitives';
import { MercuryMark } from '../primitives/MercuryMark';
import { rubberBand } from '../motion/spring';
import { cx } from '../utils/refs';
import styles from './Feedback.module.css';

function ToneGlyph({ tone }: { tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger' }) {
  if (tone === 'success') {
    return (
      <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5l3.2 3.2L14 5.5" />
      </svg>
    );
  }
  if (tone === 'danger') {
    return (
      <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="9" r="6.5" />
        <path d="M9 6v3.5M9 12.2h.01" />
      </svg>
    );
  }
  if (tone === 'warning') {
    return (
      <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3.2L15.4 14.5H2.6L9 3.2z" />
        <path d="M9 7.5v3M9 12.6h.01" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="9" r="6.5" />
      <path d="M9 8.5v3.5M9 6h.01" />
    </svg>
  );
}

function DismissGlyph() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

/* ── Alert ── */
export interface AlertProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  onDismiss?: () => void;
}

export function Alert({
  tone = 'info',
  title,
  description,
  action,
  onDismiss,
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      {...rest}
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      data-tone={tone}
      className={cx(styles.alert, className)}
    >
      <span className={styles.alertIcon} aria-hidden="true">
        <ToneGlyph tone={tone} />
      </span>
      <div className={styles.alertBody}>
        {title && <p className={styles.alertTitle}>{title}</p>}
        {description && <p className={styles.alertDesc}>{description}</p>}
        {children}
      </div>
      {action}
      {onDismiss && (
        <Button size="sm" variant="ghost" onClick={onDismiss} aria-label="Dismiss alert">
          <DismissGlyph />
        </Button>
      )}
    </div>
  );
}

/* ── Banner ── */
export interface BannerProps extends React.ComponentProps<'div'> {
  tone?: 'neutral' | 'accent' | 'warning';
  action?: React.ReactNode;
  onDismiss?: () => void;
}

export function Banner({
  tone = 'accent',
  action,
  onDismiss,
  className,
  children,
  ...rest
}: BannerProps) {
  return (
    <div {...rest} role="status" data-tone={tone} className={cx(styles.banner, className)}>
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        {action}
        {onDismiss && (
          <Button size="sm" variant="ghost" onClick={onDismiss} aria-label="Dismiss banner">
            <DismissGlyph />
          </Button>
        )}
      </div>
    </div>
  );
}

/* ── InlineMessage ── */
export interface InlineMessageProps extends React.ComponentProps<'span'> {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
}

export function InlineMessage({ tone = 'info', className, children, ...rest }: InlineMessageProps) {
  return (
    <span {...rest} data-tone={tone} className={cx(styles.inlineMsg, className)}>
      <StatusDot tone={tone} />
      <span>{children}</span>
    </span>
  );
}

/* ── Snackbar & UndoToast ── */
export interface SnackbarProps {
  open: boolean;
  message: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  className?: string;
}

export function Snackbar({
  open,
  message,
  actionLabel,
  onAction,
  onClose,
  className,
}: SnackbarProps) {
  if (!open) return null;
  return (
    <div role="status" aria-live="polite" className={cx(styles.snackbar, className)}>
      <span>{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          style={{
            border: 0,
            borderRadius: 999,
            background: 'var(--mx-color-accent)',
            color: 'var(--mx-color-accent-contrast)',
            font: 'inherit',
            fontWeight: 700,
            cursor: 'pointer',
            padding: '4px 12px',
          }}
        >
          {actionLabel}
        </button>
      )}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          style={{ border: 0, background: 'transparent', color: 'inherit', opacity: 0.78, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', padding: 2 }}
        >
          <DismissGlyph />
        </button>
      )}
    </div>
  );
}

export function UndoToast(props: Omit<SnackbarProps, 'actionLabel'> & { onUndo: () => void }) {
  const { onUndo, ...rest } = props;
  return <Snackbar {...rest} actionLabel="Undo" onAction={onUndo} />;
}

/* ── LoadingOverlay ── */
export interface LoadingOverlayProps {
  loading: boolean;
  label?: string;
  children: React.ReactNode;
  className?: string;
}

export function LoadingOverlay({
  loading,
  label = 'Loading…',
  children,
  className,
}: LoadingOverlayProps) {
  return (
    <div className={cx(styles.loadingHost, className)} aria-busy={loading || undefined}>
      {children}
      {loading && (
        <div className={styles.loadingMask} role="status" aria-live="polite">
          <MercuryMark size={28} animated style={{ color: 'var(--mx-color-accent)' }} />
          <span style={{ fontSize: 13, color: 'var(--mx-color-text-muted)' }}>{label}</span>
        </div>
      )}
    </div>
  );
}

/* ── ErrorState & SuccessState ── */
export interface StatusStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function ErrorState({ title, description, action, className }: StatusStateProps) {
  return (
    <div role="alert" className={cx(styles.stateCard, className)}>
      <span data-tone="danger" className={styles.stateBadge} aria-hidden="true">
        <ToneGlyph tone="danger" />
      </span>
      <h3 style={{ margin: 0, fontFamily: 'var(--mx-font-display)', fontSize: 16 }}>{title}</h3>
      {description && <p style={{ margin: 0, fontSize: 13, color: 'var(--mx-color-text-muted)', maxWidth: 340 }}>{description}</p>}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

export function SuccessState({ title, description, action, className }: StatusStateProps) {
  return (
    <div role="status" className={cx(styles.stateCard, className)}>
      <span data-tone="success" className={styles.stateBadge} aria-hidden="true">
        <ToneGlyph tone="success" />
      </span>
      <h3 style={{ margin: 0, fontFamily: 'var(--mx-font-display)', fontSize: 16 }}>{title}</h3>
      {description && <p style={{ margin: 0, fontSize: 13, color: 'var(--mx-color-text-muted)', maxWidth: 340 }}>{description}</p>}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

/* ── ConfirmationPopover ── */
export interface ConfirmationPopoverProps {
  trigger: React.ReactElement;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  onConfirm: () => void;
}

export function ConfirmationPopover({
  trigger,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  onConfirm,
}: ConfirmationPopoverProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger render={trigger} />
      <Popover.Portal>
        <Popover.Positioner sideOffset={10}>
          <Popover.Popup style={{ width: 256 }}>
            <Popover.Title>{title}</Popover.Title>
            {description && <Popover.Description>{description}</Popover.Description>}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
              <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
                {cancelLabel}
              </Button>
              <Button
                size="sm"
                variant={tone === 'danger' ? 'destructive' : 'primary'}
                onClick={() => {
                  onConfirm();
                  setOpen(false);
                }}
              >
                {confirmLabel}
              </Button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ── CopyButton ── */
export interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  size?: 'sm' | 'md';
  variant?: 'neutral' | 'outline' | 'ghost';
  className?: string;
}

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  size = 'sm',
  variant = 'outline',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <Button size={size} variant={variant} onClick={handleCopy} className={className} aria-live="polite">
      {copied ? '✓ ' + copiedLabel : label}
    </Button>
  );
}

/* ── ConnectionStatus & OfflineIndicator ── */
export function useOnlineStatus(): boolean {
  const [online, setOnline] = React.useState(
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );
  React.useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);
  return online;
}

export function ConnectionStatus({
  status,
  className,
}: {
  status?: 'online' | 'reconnecting' | 'offline';
  className?: string;
}) {
  const browserOnline = useOnlineStatus();
  const resolved = status ?? (browserOnline ? 'online' : 'offline');
  const tone = resolved === 'online' ? 'success' : resolved === 'reconnecting' ? 'warning' : 'danger';
  const text = resolved === 'online' ? 'Connected' : resolved === 'reconnecting' ? 'Reconnecting…' : 'Offline';

  return (
    <span role="status" className={cx(styles.connPill, className)}>
      <StatusDot tone={tone} />
      <span>{text}</span>
    </span>
  );
}

export function OfflineIndicator({ forceShow = false, className }: { forceShow?: boolean; className?: string }) {
  const online = useOnlineStatus();
  if (online && !forceShow) return null;
  return <ConnectionStatus status="offline" className={className} />;
}

/* ── NotificationCenter ── */
export interface NotificationItem {
  id: string;
  title: string;
  description?: string;
  time: string;
  read?: boolean;
  tone?: 'accent' | 'success' | 'warning' | 'danger';
}

export interface NotificationCenterProps {
  items: NotificationItem[];
  onMarkAllRead?: () => void;
  onItemClick?: (id: string) => void;
  className?: string;
}

export function NotificationCenter({
  items,
  onMarkAllRead,
  onItemClick,
  className,
}: NotificationCenterProps) {
  const unreadCount = items.filter((i) => !i.read).length;

  return (
    <div className={cx(styles.notifPanel, className)}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2px' }}>
        <span style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 600, fontSize: 15 }}>
          Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
        </span>
        {unreadCount > 0 && onMarkAllRead && (
          <Button size="sm" variant="quiet" onClick={onMarkAllRead}>
            Mark all read
          </Button>
        )}
      </div>
      {items.length === 0 ? (
        <p style={{ margin: '12px 0', fontSize: 13, color: 'var(--mx-color-text-subtle)', textAlign: 'center' }}>
          You’re all caught up.
        </p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            data-unread={!item.read ? '' : undefined}
            className={styles.notifItem}
            onClick={() => onItemClick?.(item.id)}
            style={onItemClick ? { cursor: 'pointer' } : undefined}
          >
            <StatusDot tone={item.read ? 'neutral' : item.tone ?? 'accent'} style={{ marginTop: 5 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 540 }}>{item.title}</span>
                <span style={{ fontSize: 11, color: 'var(--mx-color-text-subtle)', whiteSpace: 'nowrap' }}>
                  {item.time}
                </span>
              </div>
              {item.description && (
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--mx-color-text-muted)' }}>
                  {item.description}
                </p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

/* ── PullToRefresh ── */
export interface PullToRefreshProps {
  onRefresh: () => Promise<void> | void;
  children: React.ReactNode;
  className?: string;
}

export function PullToRefresh({ onRefresh, children, className }: PullToRefreshProps) {
  const [pull, setPull] = React.useState(0);
  const [refreshing, setRefreshing] = React.useState(false);
  const startYRef = React.useRef<number | null>(null);

  const triggerRefresh = async () => {
    setRefreshing(true);
    setPull(48);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
      setPull(0);
    }
  };

  return (
    <div
      className={cx(styles.ptrWrap, className)}
      onPointerDown={(e) => {
        if (!refreshing) startYRef.current = e.clientY;
      }}
      onPointerMove={(e) => {
        if (startYRef.current === null || refreshing || e.buttons === 0) return;
        const dy = e.clientY - startYRef.current;
        if (dy > 0) setPull(rubberBand(dy, 120, 0.6));
      }}
      onPointerUp={() => {
        if (startYRef.current === null) return;
        startYRef.current = null;
        if (pull >= 44 && !refreshing) {
          void triggerRefresh();
        } else {
          setPull(0);
        }
      }}
      onPointerCancel={() => {
        startYRef.current = null;
        setPull(0);
      }}
    >
      <div className={styles.ptrIndicator} style={{ height: pull }}>
        {refreshing ? <Spinner size="xs" tone="accent" /> : pull >= 44 ? 'Release to refresh' : 'Pull to refresh'}
      </div>
      {children}
    </div>
  );
}
