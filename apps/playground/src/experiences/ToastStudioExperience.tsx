import * as React from 'react';
import {
  Button,
  SegmentedControl,
  StickerBadge,
  Switch,
  toast,
  type ExpressiveMaterial,
  type ToastHeldMode,
  type ToastPosition,
  type ToastSpringSettings,
} from '@mercuryui/ui';
import styles from './Experiences.module.css';

type MotionPreset = 'default' | 'bouncy' | 'snappy';
type SurfacePreset = 'default' | 'filled' | ExpressiveMaterial;

const SPRING_PRESETS: Record<MotionPreset, ToastSpringSettings> = {
  default: { enter: { stiffness: 320, damping: 26 }, morph: { stiffness: 340, damping: 27 } },
  bouncy: { enter: { stiffness: 190, damping: 13 }, morph: { stiffness: 230, damping: 16 } },
  snappy: { enter: { stiffness: 520, damping: 32 }, morph: { stiffness: 560, damping: 34 } },
};

const POSITIONS: ReadonlyArray<{ id: ToastPosition; label: string }> = [
  { id: 'top-left', label: 'Top Left' },
  { id: 'top-center', label: 'Top Center' },
  { id: 'top-right', label: 'Top Right' },
  { id: 'bottom-left', label: 'Bottom Left' },
  { id: 'bottom-center', label: 'Bottom Center' },
  { id: 'bottom-right', label: 'Bottom Right' },
];

const INVITE_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='32' fill='%23FFE58F'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%230B0B0E'/%3E%3Cpath d='M14 55c3-11 11-16 18-16s15 5 18 16' fill='%230B0B0E'/%3E%3C/svg%3E";

export interface ToastStudioExperienceProps {
  /** Compact heading style when embedded inside the Components -> Feedback tab. */
  embedded?: boolean;
}

/**
 * Flagship Experience 05:
 * Interactive Morphing Toast Studio showcasing spring physics, in-place morph flows,
 * held modes, 6 viewport positions, Mercury matte materials, and sound chimes.
 */
export function ToastStudioExperience({ embedded = false }: ToastStudioExperienceProps) {
  const [position, setPosition] = React.useState<ToastPosition>('top-center');
  const [held, setHeld] = React.useState<ToastHeldMode>('list');
  const [motion, setMotion] = React.useState<MotionPreset>('default');
  const [surface, setSurface] = React.useState<SurfacePreset>('default');
  const [sound, setSound] = React.useState(false);
  const uploadTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (uploadTimerRef.current !== null) window.clearInterval(uploadTimerRef.current);
    };
  }, []);

  const surfaceOpts = React.useMemo(
    () =>
      surface === 'default'
        ? {}
        : surface === 'filled'
          ? { filled: true }
          : { material: surface },
    [surface],
  );

  const runUploadMorph = () => {
    if (uploadTimerRef.current !== null) window.clearInterval(uploadTimerRef.current);
    let pct = 0;
    const id = toast.loading('Uploading 14 assets…', { progress: 0, ...surfaceOpts });
    uploadTimerRef.current = window.setInterval(() => {
      pct = Math.min(1, pct + 0.25);
      if (pct < 1) {
        toast.update(id, { progress: pct, description: `${Math.round(pct * 100)}% synced` });
      } else {
        if (uploadTimerRef.current !== null) window.clearInterval(uploadTimerRef.current);
        uploadTimerRef.current = null;
        toast.update(id, {
          type: 'success',
          title: 'Assets uploaded',
          description: '14 files live on edge',
          progress: null,
        });
      }
    }, 360);
  };

  const runPromiseMorph = (shouldFail = false) => {
    void toast
      .promise(
        new Promise<string>((resolve, reject) =>
          window.setTimeout(
            () => (shouldFail ? reject(new Error('Edge timeout')) : resolve('42ms')),
            1150,
          ),
        ),
        {
          loading: 'Deploying release…',
          success: (ms) => `Deployed in ${ms}`,
          error: (err) => `Deploy failed: ${err instanceof Error ? err.message : String(err)}`,
        },
      )
      .catch(() => {});
  };

  const runHeldConflict = () => {
    toast.error('Sync paused', { description: 'Reconnect workspace to continue', ...surfaceOpts });
    window.setTimeout(() => {
      toast.success('Draft saved locally', surfaceOpts);
    }, 480);
  };

  const applyPosition = (next: ToastPosition) => {
    setPosition(next);
    toast.configure({ position: next });
    toast.info(`Anchored ${next.replace('-', ' ')}`, { meta: 'position', ...surfaceOpts });
  };

  const applyMotion = (next: MotionPreset) => {
    setMotion(next);
    toast.configure({ springs: SPRING_PRESETS[next] });
    toast.success(`${next[0].toUpperCase()}${next.slice(1)} spring active`, surfaceOpts);
  };

  const applySurface = (next: SurfacePreset) => {
    setSurface(next);
    toast.configure({ filled: next === 'filled' });
    toast.success(
      next === 'default'
        ? 'Default pill surface'
        : next === 'filled'
          ? 'Filled semantic surface'
          : `${next[0].toUpperCase()}${next.slice(1)} matte surface`,
      next === 'default' ? {} : next === 'filled' ? { filled: true } : { material: next },
    );
  };

  return (
    <section
      id={embedded ? undefined : 'exp-toast-studio'}
      className={styles.exhibit}
      aria-labelledby={embedded ? 'heading-toast-embedded' : 'heading-toast-studio'}
    >
      <div className={styles.exhibitHead}>
        <div>
          {!embedded && (
            <div className={styles.exhibitKicker}>
              <span className={styles.exhibitNum}>05</span>
              <span>Morphing Toast · Spring Notifications</span>
            </div>
          )}
          <h2
            id={embedded ? 'heading-toast-embedded' : 'heading-toast-studio'}
            className={embedded ? styles.embeddedTitle : styles.exhibitTitle}
          >
            {embedded ? 'Morphing Toast' : 'One pill that morphs in place.'}
          </h2>
        </div>
        <p className={styles.exhibitSub}>
          Real spring physics drive every resize, status morph, and swipe fling. Press{' '}
          <kbd>Alt+T</kbd> to focus the active toast or <kbd>Esc</kbd> to dismiss.
        </p>
      </div>

      <div className={styles.studioGrid}>
        {/* Tile 1: Statuses & Morph Flows */}
        <div
          className={styles.studioTile}
          style={{ background: 'var(--mx-palette-butter)', color: 'var(--mx-palette-ink)' }}
        >
          <div className={styles.studioTileHead}>
            <div>
              <h3 className={styles.studioTileTitle}>Statuses &amp; Morph Flows</h3>
              <p className={styles.studioTileCaption}>
                Fire statuses back-to-back to watch the pill morph in place instead of stacking.
              </p>
            </div>
            <StickerBadge material="ink" rotate={-2}>
              SPRING
            </StickerBadge>
          </div>

          <div className={styles.toastGroup}>
            <span className={styles.toastGroupLabel}>Statuses</span>
            <div className={styles.toastTriggerRow}>
              <Button
                size="sm"
                material="ink"
                onClick={() => toast.success('Saved changes', surfaceOpts)}
              >
                Success
              </Button>
              <Button
                size="sm"
                material="bubblegum"
                onClick={() =>
                  toast.error('Payment failed', {
                    description: 'Card declined by issuer',
                    ...surfaceOpts,
                  })
                }
              >
                Error (held)
              </Button>
              <Button
                size="sm"
                material="peach"
                onClick={() => toast.warning('Storage 90% full', surfaceOpts)}
              >
                Warning
              </Button>
              <Button
                size="sm"
                material="sky"
                onClick={() =>
                  toast.info('Update ready', { meta: 'v0.4', ...surfaceOpts })
                }
              >
                Info
              </Button>
              <Button
                size="sm"
                material="milk"
                onClick={() => toast.loading('Syncing workspace…', surfaceOpts)}
              >
                Loading
              </Button>
            </div>
          </div>

          <div className={styles.toastGroup}>
            <span className={styles.toastGroupLabel}>In-Place Morphs &amp; Rich Content</span>
            <div className={styles.toastTriggerRow}>
              <Button size="sm" material="milk" onClick={() => runPromiseMorph(false)}>
                Promise → Success
              </Button>
              <Button size="sm" material="milk" onClick={() => runPromiseMorph(true)}>
                Promise → Error
              </Button>
              <Button size="sm" material="pistachio" onClick={runUploadMorph}>
                Upload progress
              </Button>
              <Button
                size="sm"
                material="milk"
                onClick={() =>
                  toast.success('Message deleted', {
                    ...surfaceOpts,
                    action: {
                      label: 'Undo',
                      onClick: () => ({
                        type: 'info',
                        title: 'Message restored',
                        description: 'Back in your inbox',
                      }),
                    },
                  })
                }
              >
                Undo morph
              </Button>
              <Button
                size="sm"
                material="milk"
                onClick={() =>
                  toast.info('Alex Rivera', {
                    description: 'Ready to ship the toast springs?',
                    meta: 'now',
                    image: INVITE_AVATAR,
                    ...surfaceOpts,
                    secondary: {
                      label: 'Snooze',
                      onClick: () => ({ type: 'info', title: 'Snoozed 15m', description: '', image: null, meta: null }),
                    },
                    action: {
                      label: 'Accept',
                      onClick: () => ({ type: 'success', title: 'Invite accepted', description: '', image: null, meta: null }),
                    },
                  })
                }
              >
                Avatar + dual actions
              </Button>
              <Button
                size="sm"
                material="milk"
                onClick={() =>
                  toast.warning('Draft archived', {
                    duration: 5000,
                    ...surfaceOpts,
                    action: {
                      label: 'Restore',
                      onClick: () => ({ type: 'success', title: 'Draft restored' }),
                    },
                  })
                }
              >
                Timed undo bar
              </Button>
              <Button
                size="sm"
                material="milk"
                onClick={() => toast.info('Copied to clipboard')}
              >
                Repeat (×2)
              </Button>
            </div>
          </div>
        </div>

        {/* Tile 2: Position, Held Mode, Springs & Materials */}
        <div
          className={styles.studioTile}
          style={{ background: 'var(--mx-palette-periwinkle)', color: 'var(--mx-palette-ink)' }}
        >
          <div className={styles.studioTileHead}>
            <div>
              <h3 className={styles.studioTileTitle}>Position, Held &amp; Surface</h3>
              <p className={styles.studioTileCaption}>
                Retune placement, spring stiffness, held behavior, materials, and audio chimes live.
              </p>
            </div>
            <Button size="sm" material="ink" onClick={() => toast.dismiss()}>
              Dismiss all
            </Button>
          </div>

          <div className={styles.toastGroup}>
            <span className={styles.toastGroupLabel}>Viewport Position</span>
            <div className={styles.toastPosGrid} role="group" aria-label="Toast position">
              {POSITIONS.map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  className={styles.toastPosBtn}
                  data-active={position === pos.id ? 'true' : undefined}
                  aria-pressed={position === pos.id}
                  onClick={() => applyPosition(pos.id)}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.toastGroup}>
            <span className={styles.toastGroupLabel}>Held Behavior (Error + Quick Toast)</span>
            <div className={styles.toastControlRow}>
              <SegmentedControl
                size="sm"
                aria-label="Held toast behavior"
                value={held}
                onValueChange={(v) => {
                  const next = v as ToastHeldMode;
                  setHeld(next);
                  toast.configure({ held: next });
                }}
                options={[
                  { value: 'list', label: 'List' },
                  { value: 'queue', label: 'Queue' },
                  { value: 'replace', label: 'Replace' },
                ]}
              />
              <Button size="sm" material="milk" onClick={runHeldConflict}>
                Test conflict
              </Button>
            </div>
          </div>

          <div className={styles.toastGroup}>
            <span className={styles.toastGroupLabel}>Spring Feel &amp; Surface</span>
            <div className={styles.toastControlRow}>
              <SegmentedControl
                size="sm"
                aria-label="Toast spring preset"
                value={motion}
                onValueChange={(v) => applyMotion(v as MotionPreset)}
                options={[
                  { value: 'default', label: 'Default' },
                  { value: 'bouncy', label: 'Bouncy' },
                  { value: 'snappy', label: 'Snappy' },
                ]}
              />
              <div className={styles.toastSoundToggle}>
                <Switch
                  aria-label="Toast chime sound"
                  checked={sound}
                  onCheckedChange={(checked) => {
                    setSound(checked);
                    toast.configure({ sound: checked });
                    if (checked) toast.success('Chimes enabled', surfaceOpts);
                  }}
                />
                <span>Chime</span>
              </div>
            </div>
            <div className={styles.toastTriggerRow}>
              {(
                [
                  ['default', 'Default'],
                  ['filled', 'Filled'],
                  ['butter', 'Butter'],
                  ['pistachio', 'Pistachio'],
                  ['bubblegum', 'Bubblegum'],
                  ['sky', 'Sky'],
                  ['ink', 'Ink'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={styles.toastPosBtn}
                  data-active={surface === id ? 'true' : undefined}
                  aria-pressed={surface === id}
                  onClick={() => applySurface(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
