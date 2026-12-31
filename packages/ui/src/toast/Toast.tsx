import { Toast as BaseToast } from '@base-ui/react/toast';
import { cx } from '../utils/refs';
import styles from './Toast.module.css';

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </svg>
  );
}

function ToastBadge({ type }: { type?: string }) {
  return (
    <span className={styles.toneDot} data-type={type} aria-hidden="true">
      {type === 'danger' ? (
        <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M7 3.2v4.2M7 10.6h.01" />
        </svg>
      ) : type === 'accent' ? (
        <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7.3l2.6 2.6L11 4.3" />
        </svg>
      ) : (
        <span className={styles.tonePip} />
      )}
    </span>
  );
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root key={toast.id} toast={toast} className={styles.toast}>
      <BaseToast.Content className={styles.content}>
        <ToastBadge type={toast.type} />
        <div className={styles.text}>
          <BaseToast.Title className={styles.title} />
          <BaseToast.Description className={styles.description} />
        </div>
        <BaseToast.Close aria-label="Dismiss" className={styles.close}>
          <CloseIcon />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  ));
}

export interface ToasterProps extends Omit<BaseToast.Provider.Props, 'children'> {
  bottomOffset?: number;
  className?: string;
  children: React.ReactNode;
}

export function Toaster({ bottomOffset, className, children, ...rest }: ToasterProps) {
  return (
    <BaseToast.Provider {...rest}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport
          className={cx(styles.viewport, className)}
          style={
            bottomOffset !== undefined
              ? { ['--mx-toast-offset-bottom' as string]: `${bottomOffset}px` }
              : undefined
          }
        >
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

export const useToast = BaseToast.useToastManager;
