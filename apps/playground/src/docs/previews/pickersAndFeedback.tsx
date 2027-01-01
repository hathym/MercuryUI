import * as React from 'react';
import {
  Alert,
  Autocomplete,
  Banner,
  Button,
  Calendar,
  ColorPicker,
  Combobox,
  ConfirmationPopover,
  ConnectionStatus,
  CopyButton,
  DatePicker,
  DateRangePicker,
  DEFAULT_TOAST_ICONS,
  DEFAULT_TOAST_SPRINGS,
  Dropzone,
  EmptyState,
  ErrorState,
  FileUpload,
  InlineMessage,
  LoadingOverlay,
  Meter,
  MultiSelect,
  NotificationCenter,
  OfflineIndicator,
  Progress,
  PullToRefresh,
  Rating,
  Select,
  Skeleton,
  Snackbar,
  SuccessState,
  TagInput,
  TimePicker,
  toast,
  TOAST_TIMING,
  Toaster,
  toastSpringEasing,
  UndoToast,
  useOnlineStatus,
  useToast,
  createToaster,
  type NotificationItem,
} from '@mercuryui/ui';
import { PreviewNote, type PreviewRegistry } from './shared';

const MODELS = [
  { label: 'Balanced', value: 'balanced' },
  { label: 'Fastest', value: 'fast' },
  { label: 'Detailed', value: 'detailed' },
];

function SelectPreview() {
  const [val, setVal] = React.useState('balanced');
  return (
    <div style={{ width: 'min(260px, 100%)' }}>
      <Select.Root value={val} onValueChange={(v) => v && setVal(String(v))}>
        <Select.Trigger aria-label="Model">
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={8}>
            <Select.Popup>
              <Select.List>
                {MODELS.map((m) => (
                  <Select.Item key={m.value} value={m.value}>
                    <Select.ItemText>{m.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

function ComboboxPreview() {
  const items = ['UTC', 'Europe/Paris', 'America/New_York', 'Asia/Tokyo', 'Australia/Sydney'];
  return (
    <div style={{ width: 'min(280px, 100%)' }}>
      <Combobox.Root items={items} defaultValue="Europe/Paris">
        <Combobox.InputControl placeholder="Choose timezone…" aria-label="Timezone" />
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={8}>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => (
                  <Combobox.Item key={item} value={item}>
                    {item}
                  </Combobox.Item>
                )}
              </Combobox.List>
              <Combobox.Empty>No matching timezone</Combobox.Empty>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}

function TagInputPreview() {
  const [tags, setTags] = React.useState(['spring', 'tactile', 'base-ui']);
  return (
    <div style={{ width: 'min(420px, 100%)' }}>
      <TagInput value={tags} onValueChange={setTags} placeholder="Add tag and press Enter…" />
    </div>
  );
}

function MultiSelectPreview() {
  const [selected, setSelected] = React.useState(['mint', 'butter']);
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <MultiSelect
        value={selected}
        onValueChange={setSelected}
        options={[
          { value: 'mint', label: 'Mint' },
          { value: 'butter', label: 'Butter' },
          { value: 'periwinkle', label: 'Periwinkle' },
          { value: 'tangerine', label: 'Tangerine' },
        ]}
      />
    </div>
  );
}

function AutocompletePreview() {
  const [val, setVal] = React.useState('');
  return (
    <div style={{ width: 'min(320px, 100%)' }}>
      <Autocomplete
        value={val}
        onValueChange={setVal}
        placeholder="Type a component…"
        options={['DynamicIsland', 'FluidBottomSheet', 'MorphingNotification', 'LiquidTabs', 'ExpandableCard']}
      />
    </div>
  );
}

function RatingPreview() {
  const [stars, setStars] = React.useState(4);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Rating value={stars} onValueChange={setStars} />
      <PreviewNote>{stars} / 5</PreviewNote>
    </div>
  );
}

function ColorPickerPreview() {
  const [hex, setHex] = React.useState('#65EFBD');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <ColorPicker value={hex} onValueChange={setHex} />
      <PreviewNote>Selected: {hex}</PreviewNote>
    </div>
  );
}

function CalendarPreview() {
  const [date, setDate] = React.useState<Date | null>(() => new Date(2026, 11, 15));
  return <Calendar value={date} onSelect={setDate} />;
}

function DatePickerPreview() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date(2026, 11, 15));
  return (
    <div style={{ width: 'min(280px, 100%)' }}>
      <DatePicker value={date} onValueChange={setDate} />
    </div>
  );
}

function DateRangePickerPreview() {
  const [range, setRange] = React.useState<[Date | null, Date | null]>([
    new Date(2026, 11, 10),
    new Date(2026, 11, 18),
  ]);
  return (
    <div style={{ width: 'min(340px, 100%)' }}>
      <DateRangePicker value={range} onValueChange={setRange} />
    </div>
  );
}

function TimePickerPreview() {
  const [time, setTime] = React.useState('09:30');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <TimePicker value={time} onValueChange={setTime} />
      <PreviewNote>{time}</PreviewNote>
    </div>
  );
}

function DropzonePreview() {
  const [files, setFiles] = React.useState<string[]>([]);
  return (
    <div style={{ width: 'min(420px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Dropzone onFilesChange={(list) => setFiles(list.map((f) => f.name))} />
      {files.length > 0 && <PreviewNote>Dropped: {files.join(', ')}</PreviewNote>}
    </div>
  );
}

function FileUploadPreview() {
  return (
    <div style={{ width: 'min(420px, 100%)' }}>
      <FileUpload label="Upload design tokens" />
    </div>
  );
}

function ProgressPreview() {
  const [val, setVal] = React.useState(68);
  return (
    <div style={{ width: 'min(380px, 100%)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Progress value={val} label="Exporting archive" showValue />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="sm" variant="neutral" onClick={() => setVal((v) => Math.max(0, v - 15))}>−15%</Button>
        <Button size="sm" variant="neutral" onClick={() => setVal((v) => Math.min(100, v + 15))}>+15%</Button>
      </div>
    </div>
  );
}

function MeterPreview() {
  return (
    <div style={{ width: 'min(380px, 100%)' }}>
      <Meter value={74} min={0} max={100} label="Bundle budget" showValue />
    </div>
  );
}

function SkeletonPreview() {
  return (
    <div style={{ width: 'min(340px, 100%)', display: 'flex', alignItems: 'center', gap: 12 }}>
      <Skeleton shape="circle" width={44} height={44} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Skeleton height={14} width="70%" />
        <Skeleton height={12} width="45%" />
      </div>
    </div>
  );
}

function EmptyStatePreview() {
  return (
    <EmptyState
      title="No releases yet"
      description="Create your first release snapshot to track bundle budgets."
      action={<Button size="sm" variant="accent">Create release</Button>}
    />
  );
}

function ToastTriggerPreview() {
  const t = useToast();
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Button
        size="sm"
        variant="accent"
        onClick={() => t.success('Release published', { description: '@mercuryui/ui is live.' })}
      >
        Success
      </Button>
      <Button
        size="sm"
        variant="neutral"
        onClick={() =>
          void t.promise(
            new Promise<void>((resolve) => window.setTimeout(resolve, 900)),
            { loading: 'Saving changes…', success: 'Saved', error: 'Failed to save' },
          )
        }
      >
        Promise morph
      </Button>
      <Button
        size="sm"
        variant="neutral"
        onClick={() =>
          t.success('Item archived', {
            action: { label: 'Undo', onClick: () => ({ type: 'info', title: 'Restored' }) },
          })
        }
      >
        Undo action
      </Button>
    </div>
  );
}

function ToasterPreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <ToastTriggerPreview />
      <PreviewNote>
        Mount &lt;Toaster /&gt; once at your app root, then call toast.success(), toast.promise(), or useToast().
      </PreviewNote>
      {false && <Toaster position="top-center" />}
    </div>
  );
}

function ToastControllerPreview() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Button size="sm" variant="accent" onClick={() => toast.success('Copied link')}>
        toast.success()
      </Button>
      <Button size="sm" variant="destructive" onClick={() => toast.error('Upload failed', { description: 'Try again' })}>
        toast.error()
      </Button>
      <Button size="sm" variant="neutral" onClick={() => toast.warning('Low disk space')}>
        toast.warning()
      </Button>
      <Button size="sm" variant="ghost" onClick={() => toast.dismiss()}>
        Dismiss
      </Button>
    </div>
  );
}

function AlertPreview() {
  return (
    <div style={{ width: 'min(480px, 100%)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Alert tone="info" title="Cool neutral tokens">All overlays now use ink polarity automatically.</Alert>
      <Alert tone="success" title="All checks passing">11/11 gzip budgets within limits.</Alert>
    </div>
  );
}

function BannerPreview() {
  const [visible, setVisible] = React.useState(true);
  return visible ? (
    <div style={{ width: '100%' }}>
      <Banner tone="accent" title="MercuryUI v0.3.0" onDismiss={() => setVisible(false)}>
        Live Activities, spring selection pills, and ink overlays are ready.
      </Banner>
    </div>
  ) : (
    <Button size="sm" variant="neutral" onClick={() => setVisible(true)}>Restore banner</Button>
  );
}

function InlineMessagePreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <InlineMessage tone="info">Changes sync automatically across tabs.</InlineMessage>
      <InlineMessage tone="warning">2 components exceed the compact touch target.</InlineMessage>
    </div>
  );
}

function SnackbarPreview() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <Button size="sm" variant="neutral" onClick={() => setOpen(true)}>Trigger Snackbar</Button>
      <Snackbar
        open={open}
        onClose={() => setOpen(false)}
        message="Draft moved to archive"
        actionLabel="Undo"
        onAction={() => setOpen(false)}
      />
    </div>
  );
}

function UndoToastPreview() {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState('Trigger toast, then tap Undo');
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="sm" variant="neutral" onClick={() => setOpen(true)}>Archive 3 notes</Button>
      <PreviewNote>{status}</PreviewNote>
      <UndoToast
        open={open}
        onClose={() => setOpen(false)}
        message="Archived 3 notes"
        onUndo={() => {
          setStatus('Restored 3 notes');
          setOpen(false);
        }}
      />
    </div>
  );
}

function LoadingOverlayPreview() {
  const [loading, setLoading] = React.useState(false);
  const trigger = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  };
  return (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <LoadingOverlay loading={loading} label="Building bundle…">
        <div style={{ padding: 20, borderRadius: 'var(--mx-radius-lg)', background: 'var(--mx-color-surface)' }}>
          <strong>Release Preview</strong>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--mx-color-text-muted)' }}>
            Click below to test the loading scrim.
          </p>
        </div>
      </LoadingOverlay>
      <Button size="sm" variant="neutral" onClick={trigger} style={{ alignSelf: 'flex-start' }}>
        Simulate loading
      </Button>
    </div>
  );
}

function ErrorStatePreview() {
  const [retried, setRetried] = React.useState(0);
  return (
    <ErrorState
      title="Sync interrupted"
      description={retried ? `Retry attempt #${retried} queued.` : 'Unable to reach edge storage.'}
      action={<Button size="sm" variant="neutral" onClick={() => setRetried((n) => n + 1)}>Retry</Button>}
    />
  );
}

function SuccessStatePreview() {
  return (
    <SuccessState
      title="Deployment complete"
      description="All 246 exports compiled and verified."
    />
  );
}

function ConfirmationPopoverPreview() {
  const [done, setDone] = React.useState('');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <ConfirmationPopover
        trigger={<Button size="sm" variant="destructive">Clear cache</Button>}
        title="Clear local cache?"
        description="Cached preview builds will be regenerated."
        confirmLabel="Clear"
        onConfirm={() => setDone('Cache cleared')}
      />
      {done && <PreviewNote>{done}</PreviewNote>}
    </div>
  );
}

function CopyButtonPreview() {
  return <CopyButton value="npm install @mercuryui/ui" label="Copy install command" copiedLabel="Copied!" />;
}

function ConnectionStatusPreview() {
  const [status, setStatus] = React.useState<'online' | 'offline'>('online');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <ConnectionStatus status={status} />
      <Button size="sm" variant="neutral" onClick={() => setStatus((s) => (s === 'online' ? 'offline' : 'online'))}>
        Simulate {status === 'online' ? 'offline' : 'online'}
      </Button>
    </div>
  );
}

function OfflineIndicatorPreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <OfflineIndicator forceShow />
      <PreviewNote>Shown above with forceShow for preview.</PreviewNote>
    </div>
  );
}

function NotificationCenterPreview() {
  const [items, setItems] = React.useState<NotificationItem[]>([
    { id: '1', title: 'v0.3.0 released', description: 'DynamicIsland & ink overlays', time: '2m ago', tone: 'success' },
    { id: '2', title: 'Review requested', description: 'Motion tokens PR #42', time: '14m ago', tone: 'accent' },
  ]);
  return (
    <NotificationCenter
      items={items}
      onMarkAllRead={() => setItems((prev) => prev.map((i) => ({ ...i, read: true })))}
    />
  );
}

function PullToRefreshPreview() {
  const [count, setCount] = React.useState(0);
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <PullToRefresh
        onRefresh={async () => {
          await new Promise((r) => window.setTimeout(r, 450));
          setCount((c) => c + 1);
        }}
      >
        <div style={{ padding: 18, borderRadius: 'var(--mx-radius-lg)', background: 'var(--mx-color-surface)' }}>
          <strong>Pull down to refresh</strong>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--mx-color-text-muted)' }}>
            Refreshed {count} time{count === 1 ? '' : 's'}.
          </p>
        </div>
      </PullToRefresh>
    </div>
  );
}

function UseOnlineStatusPreview() {
  const online = useOnlineStatus();
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <ConnectionStatus status={online ? 'online' : 'offline'} />
      <PreviewNote>useOnlineStatus() =&gt; {String(online)}</PreviewNote>
    </div>
  );
}

function CreateToasterPreview() {
  const [count, setCount] = React.useState(0);
  const isolated = React.useMemo(() => createToaster({ position: 'bottom-right' }), []);
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button
        size="sm"
        variant="neutral"
        onClick={() => {
          isolated.info('Isolated toast');
          setCount(isolated.getState().toasts.length);
        }}
      >
        Push to isolated store
      </Button>
      <PreviewNote>Active isolated toasts: {count}</PreviewNote>
    </div>
  );
}

function ToastTimingPreview() {
  return (
    <PreviewNote>
      openDelay: {TOAST_TIMING.openDelay}ms · closing: {TOAST_TIMING.closing}ms · exit: {TOAST_TIMING.exit}ms · duration: {TOAST_TIMING.duration}ms
    </PreviewNote>
  );
}

function DefaultToastIconsPreview() {
  const types = Object.keys(DEFAULT_TOAST_ICONS) as Array<keyof typeof DEFAULT_TOAST_ICONS>;
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
      {types.map((type) => (
        <span key={type} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5 }}>
          <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {DEFAULT_TOAST_ICONS[type].map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>
          {type}
        </span>
      ))}
    </div>
  );
}

function ToastSpringEasingPreview() {
  const enter = React.useMemo(() => toastSpringEasing(DEFAULT_TOAST_SPRINGS.enter), []);
  const morph = React.useMemo(() => toastSpringEasing(DEFAULT_TOAST_SPRINGS.morph), []);
  return (
    <PreviewNote>
      enter settle: {enter.duration}ms (k={DEFAULT_TOAST_SPRINGS.enter.stiffness}, c={DEFAULT_TOAST_SPRINGS.enter.damping}) · morph settle: {morph.duration}ms (k={DEFAULT_TOAST_SPRINGS.morph.stiffness}, c={DEFAULT_TOAST_SPRINGS.morph.damping})
    </PreviewNote>
  );
}

export const PICKERS_AND_FEEDBACK_PREVIEWS: PreviewRegistry = {
  Select: () => <SelectPreview />,
  Combobox: () => <ComboboxPreview />,
  TagInput: () => <TagInputPreview />,
  MultiSelect: () => <MultiSelectPreview />,
  Autocomplete: () => <AutocompletePreview />,
  Rating: () => <RatingPreview />,
  ColorPicker: () => <ColorPickerPreview />,
  Calendar: () => <CalendarPreview />,
  DatePicker: () => <DatePickerPreview />,
  DateRangePicker: () => <DateRangePickerPreview />,
  TimePicker: () => <TimePickerPreview />,
  Dropzone: () => <DropzonePreview />,
  FileUpload: () => <FileUploadPreview />,
  Progress: () => <ProgressPreview />,
  Meter: () => <MeterPreview />,
  Skeleton: () => <SkeletonPreview />,
  EmptyState: () => <EmptyStatePreview />,
  Toaster: () => <ToasterPreview />,
  toast: () => <ToastControllerPreview />,
  createToaster: () => <CreateToasterPreview />,
  useToast: () => <ToastTriggerPreview />,
  TOAST_TIMING: () => <ToastTimingPreview />,
  DEFAULT_TOAST_ICONS: () => <DefaultToastIconsPreview />,
  toastSpringEasing: () => <ToastSpringEasingPreview />,
  DEFAULT_TOAST_SPRINGS: () => <ToastSpringEasingPreview />,
  Alert: () => <AlertPreview />,
  Banner: () => <BannerPreview />,
  InlineMessage: () => <InlineMessagePreview />,
  Snackbar: () => <SnackbarPreview />,
  UndoToast: () => <UndoToastPreview />,
  LoadingOverlay: () => <LoadingOverlayPreview />,
  ErrorState: () => <ErrorStatePreview />,
  SuccessState: () => <SuccessStatePreview />,
  ConfirmationPopover: () => <ConfirmationPopoverPreview />,
  CopyButton: () => <CopyButtonPreview />,
  ConnectionStatus: () => <ConnectionStatusPreview />,
  OfflineIndicator: () => <OfflineIndicatorPreview />,
  NotificationCenter: () => <NotificationCenterPreview />,
  PullToRefresh: () => <PullToRefreshPreview />,
  useOnlineStatus: () => <UseOnlineStatusPreview />,
};
