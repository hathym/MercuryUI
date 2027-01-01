import * as React from 'react';
import {
  ACCENT_PRESETS,
  Badge,
  Button,
  CarouselGallery,
  createVelocityTracker,
  defaultMotion,
  DraggableList,
  elasticClamp,
  EmojiPicker,
  expressionAmplitude,
  ExpressionScope,
  FilmstripGallery,
  FloatingToolbar,
  getMercuryThemeInitScript,
  GlidingHighlight,
  GooeyLayer,
  ImageComparison,
  ImageZoom,
  isMercurySoundEnabled,
  KanbanBoard,
  Lightbox,
  MasonryGallery,
  MERCURY_THEME_INIT_SCRIPT,
  MERCURY_VERSION,
  MercuryThemeScript,
  MOTION_DURATIONS,
  MOTION_EASING,
  MOTION_SPRINGS,
  MotionProvider,
  playTactile,
  projectInertia,
  ReactionBar,
  ReorderableGrid,
  ResizablePanels,
  resolveMotion,
  rubberBand,
  ScrollArea,
  ScrollProgress,
  ScrollShadow,
  setMercurySoundEnabled,
  ShareSheet,
  snapToNearest,
  stepSpring,
  subscribeMercurySound,
  SwipeDeck,
  ThemeProvider,
  ThemeToggle,
  useExpression,
  useMagneticPull,
  useMotionSettings,
  useResolvedMotion,
  useSpringAnimation,
  useTactilePress,
  useTheme,
  type KanbanColumn,
  type ReactionOption,
  type ReorderItem,
} from '@mercuryui/ui';
import { GALLERY_IMAGES } from '../../galleryArt';
import { PREVIEW_ICONS, PreviewNote, type PreviewRegistry } from './shared';

const SAMPLE_IMAGES = GALLERY_IMAGES.slice(0, 4);

function LightboxPreview() {
  const [index, setIndex] = React.useState<number | null>(null);
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="neutral" onClick={() => setIndex(0)}>Open Lightbox</Button>
      <Lightbox
        images={SAMPLE_IMAGES}
        index={index}
        onIndexChange={setIndex}
        onClose={() => setIndex(null)}
      />
    </div>
  );
}

function DraggableListPreview() {
  const [items, setItems] = React.useState<ReorderItem[]>([
    { id: '1', label: 'Spring tokens', meta: 'P0' },
    { id: '2', label: 'Ink overlays', meta: 'P1' },
    { id: '3', label: 'Inline docs previews', meta: 'P1' },
  ]);
  return (
    <div style={{ width: 'min(400px, 100%)' }}>
      <DraggableList items={items} onReorder={setItems} />
    </div>
  );
}

function ReorderableGridPreview() {
  const [items, setItems] = React.useState<ReorderItem[]>([
    { id: 'a', label: 'Mint', meta: '#65EFBD' },
    { id: 'b', label: 'Butter', meta: '#FFE58F' },
    { id: 'c', label: 'Periwinkle', meta: '#B8B8FF' },
    { id: 'd', label: 'Tangerine', meta: '#FF784F' },
  ]);
  return (
    <div style={{ width: 'min(520px, 100%)' }}>
      <ReorderableGrid items={items} onReorder={setItems} />
    </div>
  );
}

function KanbanBoardPreview() {
  const [columns, setColumns] = React.useState<KanbanColumn[]>([
    { id: 'todo', title: 'Queued', cards: [{ id: 'c1', title: 'Audit tokens', tag: 'UI' }] },
    { id: 'doing', title: 'Active', cards: [{ id: 'c2', title: 'Docs live demos', tag: 'DX' }] },
    { id: 'done', title: 'Shipped', cards: [{ id: 'c3', title: 'DynamicIsland', tag: '0.3' }] },
  ]);
  const move = (cardId: string, fromId: string, toId: string) => {
    if (fromId === toId) return;
    setColumns((prev) => {
      const card = prev.find((c) => c.id === fromId)?.cards.find((x) => x.id === cardId);
      if (!card) return prev;
      return prev.map((col) => {
        if (col.id === fromId) return { ...col, cards: col.cards.filter((x) => x.id !== cardId) };
        if (col.id === toId) return { ...col, cards: [...col.cards, card] };
        return col;
      });
    });
  };
  return (
    <div style={{ width: '100%' }}>
      <KanbanBoard columns={columns} onMoveCard={move} />
    </div>
  );
}

function FloatingToolbarPreview() {
  const [bold, setBold] = React.useState(true);
  const [last, setLast] = React.useState('Tap any tool');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <FloatingToolbar
        actions={[
          { id: 'bold', label: 'Bold', active: bold, onClick: () => { setBold((v) => !v); setLast('Toggled Bold'); } },
          { id: 'edit', label: 'Edit', icon: PREVIEW_ICONS.edit, onClick: () => setLast('Edit') },
          { id: 'share', label: 'Share', icon: PREVIEW_ICONS.share, onClick: () => setLast('Share') },
        ]}
      />
      <PreviewNote>{last}</PreviewNote>
    </div>
  );
}

function EmojiPickerPreview() {
  const [selected, setSelected] = React.useState('heart');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <EmojiPicker value={selected} onSelect={setSelected} />
      <PreviewNote>Selected: {selected}</PreviewNote>
    </div>
  );
}

function ReactionBarPreview() {
  const [items, setItems] = React.useState<ReactionOption[]>([
    { emoji: 'flame', label: 'Momentum', count: 12, reacted: true },
    { emoji: 'heart', label: 'Love', count: 7, reacted: false },
    { emoji: 'thumbs-up', label: 'Approve', count: 4, reacted: false },
  ]);
  return (
    <ReactionBar
      items={items}
      onToggle={(emoji) =>
        setItems((prev) =>
          prev.map((item) =>
            item.emoji === emoji
              ? { ...item, reacted: !item.reacted, count: item.count + (item.reacted ? -1 : 1) }
              : item,
          ),
        )
      }
    />
  );
}

function GlidingHighlightPreview() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(0);
  const items = ['Overview', 'Physics', 'Contrast', 'Shortcuts'];
  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        width: 'min(260px, 100%)',
        padding: 6,
        borderRadius: 'var(--mx-radius-lg)',
        background: 'var(--mx-color-surface)',
      }}
    >
      <GlidingHighlight containerRef={containerRef} />
      {items.map((label, idx) => (
        <button
          key={label}
          type="button"
          data-highlighted={active === idx ? '' : undefined}
          onMouseEnter={() => setActive(idx)}
          onClick={() => setActive(idx)}
          style={{
            position: 'relative',
            zIndex: 1,
            border: 0,
            background: 'transparent',
            color: 'var(--mx-color-text)',
            textAlign: 'left',
            padding: '8px 12px',
            borderRadius: 'var(--mx-radius-md)',
            cursor: 'pointer',
            font: 'inherit',
            fontSize: 13.5,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function SpringPlaygroundPreview() {
  const dotRef = React.useRef<HTMLDivElement>(null);
  const [end, setEnd] = React.useState(false);
  const spring = useSpringAnimation((x) => {
    if (dotRef.current) dotRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
  }, MOTION_SPRINGS.expressive);
  const toggle = () => {
    const next = !end;
    setEnd(next);
    spring.animateTo(next ? 180 : 0);
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <div
        style={{
          width: 228,
          height: 48,
          padding: 4,
          borderRadius: 999,
          background: 'var(--mx-color-surface-interactive)',
        }}
      >
        <div
          ref={dotRef}
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            background: 'var(--mx-color-accent)',
          }}
        />
      </div>
      <Button size="sm" variant="neutral" onClick={toggle}>
        Retarget spring ({end ? 'Back' : 'Forward'})
      </Button>
    </div>
  );
}

function UseTactilePressPreview() {
  const ref = React.useRef<HTMLButtonElement>(null);
  useTactilePress(ref, { maxTilt: 3, maxShift: 2 });
  return (
    <button
      ref={ref}
      type="button"
      style={{
        padding: '12px 20px',
        borderRadius: 999,
        border: 0,
        background: 'var(--mx-palette-ink)',
        color: 'var(--mx-palette-milk)',
        font: '600 14px var(--mx-font-sans)',
        cursor: 'pointer',
        transform:
          'translate3d(var(--mx-press-dx, 0px), var(--mx-press-dy, 0px), 0) perspective(400px) rotateX(var(--mx-press-rx, 0deg)) rotateY(var(--mx-press-ry, 0deg))',
        transition: 'transform 240ms var(--mx-ease-spring)',
      }}
    >
      Press near edges to feel tilt
    </button>
  );
}

function UseMagneticPullPreview() {
  const ref = React.useRef<HTMLButtonElement>(null);
  useMagneticPull(ref, { strength: 10 });
  return (
    <button
      ref={ref}
      type="button"
      style={{
        padding: '12px 20px',
        borderRadius: 999,
        border: 0,
        background: 'var(--mx-color-accent)',
        color: 'var(--mx-color-accent-contrast)',
        font: '600 14px var(--mx-font-sans)',
        cursor: 'pointer',
        transform: 'translate3d(var(--mx-mag-x, 0px), var(--mx-mag-y, 0px), 0)',
        transition: 'transform 200ms ease-out',
      }}
    >
      Hover to pull magnetically
    </button>
  );
}

function MotionReadoutPreview() {
  const settings = useMotionSettings();
  const resolved = useResolvedMotion();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Badge tone="accent">resolved: {resolved}</Badge>
        <Badge tone="neutral">mode: {settings.mode}</Badge>
        <Badge tone="neutral">timeScale: {settings.timeScale}x</Badge>
      </div>
      <PreviewNote>
        defaultMotion.open = response {defaultMotion.open.response}s, damping {defaultMotion.open.dampingRatio} · resolveMotion = {resolveMotion(settings.mode)}
      </PreviewNote>
    </div>
  );
}

function SoundControlPreview() {
  const enabled = React.useSyncExternalStore(subscribeMercurySound, isMercurySoundEnabled, () => false);
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="sm" variant={enabled ? 'accent' : 'neutral'} onClick={() => setMercurySoundEnabled(!enabled)}>
        Sound: {enabled ? 'On' : 'Off'}
      </Button>
      <Button size="sm" variant="neutral" onClick={() => playTactile('pop', true)}>Play pop</Button>
      <Button size="sm" variant="neutral" onClick={() => playTactile('chime', true)}>Play chime</Button>
    </div>
  );
}

function ThemeHookPreview() {
  const { resolvedTheme, accent, setAccent, expression } = useTheme();
  const resolvedExpr = useExpression();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <ThemeToggle />
        {ACCENT_PRESETS.slice(0, 5).map((p) => (
          <Button
            key={p.id}
            size="sm"
            variant={accent === p.id ? 'accent' : 'neutral'}
            onClick={() => setAccent(p.id)}
          >
            {p.label}
          </Button>
        ))}
      </div>
      <PreviewNote>
        theme={resolvedTheme} · accent={accent} · expression={expression} (useExpression={resolvedExpr})
      </PreviewNote>
    </div>
  );
}

function PhysicsMathPreview() {
  const [raw, setRaw] = React.useState(120);
  const clamped = elasticClamp(raw, 0, 100, 48);
  const snapped = snapToNearest(projectInertia(raw, 240), [0, 50, 100, 150]);
  const tracker = React.useMemo(() => {
    const t = createVelocityTracker();
    t.push(0, 0);
    t.push(80, 100);
    return Math.round(t.getVelocity());
  }, []);
  const springStep = React.useMemo(() => {
    const st = { value: 0, velocity: 0, target: 1 };
    stepSpring(st, MOTION_SPRINGS.tactile, 0.016);
    return st.value.toFixed(3);
  }, []);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 'min(420px, 100%)' }}>
      <input
        type="range"
        min={-40}
        max={160}
        value={raw}
        onChange={(e) => setRaw(Number(e.target.value))}
        aria-label="Test displacement"
      />
      <PreviewNote>
        raw={raw} · rubberBand={rubberBand(raw, 48).toFixed(1)} · elasticClamp=({clamped.value}, +{clamped.overscroll.toFixed(1)}) · snap={snapped} · v={tracker}px/s · stepSpring={springStep} · amp(expressive)={expressionAmplitude('expressive')}
      </PreviewNote>
    </div>
  );
}

export const MEDIA_AND_SYSTEM_PREVIEWS: PreviewRegistry = {
  ScrollArea: () => (
    <div style={{ width: 'min(360px, 100%)', padding: 12, background: 'var(--mx-color-surface)', borderRadius: 'var(--mx-radius-lg)' }}>
      <ScrollArea maxHeight={120}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} style={{ padding: '6px 0', fontSize: 13.5 }}>Scrollable entry #{i + 1}</div>
        ))}
      </ScrollArea>
    </div>
  ),
  CarouselGallery: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <CarouselGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  Carousel: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <CarouselGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  SwipeDeck: () => (
    <div style={{ width: 'min(360px, 100%)' }}>
      <SwipeDeck images={SAMPLE_IMAGES} />
    </div>
  ),
  FilmstripGallery: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <FilmstripGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  Filmstrip: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <FilmstripGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  MasonryGallery: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <MasonryGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  MasonryGrid: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <MasonryGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  ImageGallery: () => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <MasonryGallery images={SAMPLE_IMAGES} />
    </div>
  ),
  Lightbox: () => <LightboxPreview />,
  ImageZoom: () => (
    <div style={{ width: 'min(340px, 100%)' }}>
      <ImageZoom src={SAMPLE_IMAGES[0].src} alt={SAMPLE_IMAGES[0].alt} />
    </div>
  ),
  ImageComparison: () => (
    <div style={{ width: 'min(420px, 100%)' }}>
      <ImageComparison
        beforeSrc={SAMPLE_IMAGES[0].src}
        afterSrc={SAMPLE_IMAGES[1].src}
        beforeAlt="Before"
        afterAlt="After"
      />
    </div>
  ),
  ResizablePanels: () => (
    <div style={{ width: 'min(480px, 100%)', height: 140 }}>
      <ResizablePanels
        left={<div style={{ padding: 14, fontSize: 13.5 }}>Left pane</div>}
        right={<div style={{ padding: 14, fontSize: 13.5 }}>Right pane (drag handle)</div>}
      />
    </div>
  ),
  ScrollProgress: () => (
    <div style={{ width: 'min(420px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <ScrollProgress />
      <PreviewNote>Tracks page scroll progress at the top edge.</PreviewNote>
    </div>
  ),
  ScrollShadow: () => (
    <ScrollShadow style={{ width: 'min(360px, 100%)', height: 110, padding: 12, background: 'var(--mx-color-surface)', borderRadius: 'var(--mx-radius-lg)' }}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ padding: '6px 0', fontSize: 13.5 }}>ScrollShadow row #{i + 1}</div>
      ))}
    </ScrollShadow>
  ),
  DraggableList: () => <DraggableListPreview />,
  ReorderableGrid: () => <ReorderableGridPreview />,
  KanbanBoard: () => <KanbanBoardPreview />,
  FloatingToolbar: () => <FloatingToolbarPreview />,
  SelectionToolbar: () => <FloatingToolbarPreview />,
  EmojiPicker: () => <EmojiPickerPreview />,
  ReactionBar: () => <ReactionBarPreview />,
  ShareSheet: () => (
    <ShareSheet
      url="https://mercuryui.dev"
      title="MercuryUI v0.3.0"
      trigger={<Button size="sm" variant="neutral">Open ShareSheet</Button>}
    />
  ),

  /* ── System / Motion / Theme / Sound ── */
  MERCURY_VERSION: () => <Badge tone="accent">@mercuryui/ui v{MERCURY_VERSION}</Badge>,
  GooeyLayer: () => (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <GooeyLayer id="doc-goo-demo" />
      <PreviewNote>SVG silhouette bridge automatically mounted by Popover, Menu, Select, and Combobox.</PreviewNote>
    </div>
  ),
  GlidingHighlight: () => <GlidingHighlightPreview />,
  MotionProvider: () => (
    <MotionProvider mode="liquid">
      <MotionReadoutPreview />
    </MotionProvider>
  ),
  useMotionSettings: () => <MotionReadoutPreview />,
  useResolvedMotion: () => <MotionReadoutPreview />,
  defaultMotion: () => <MotionReadoutPreview />,
  resolveMotion: () => <MotionReadoutPreview />,
  stepSpring: () => <PhysicsMathPreview />,
  rubberBand: () => <PhysicsMathPreview />,
  createVelocityTracker: () => <PhysicsMathPreview />,
  projectInertia: () => <PhysicsMathPreview />,
  snapToNearest: () => <PhysicsMathPreview />,
  elasticClamp: () => <PhysicsMathPreview />,
  expressionAmplitude: () => <PhysicsMathPreview />,
  MOTION_SPRINGS: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {Object.entries(MOTION_SPRINGS).slice(0, 8).map(([name, cfg]) => (
        <Badge key={name} tone="neutral">{name}: {cfg.response}s / ζ{cfg.dampingRatio}</Badge>
      ))}
    </div>
  ),
  MOTION_DURATIONS: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {Object.entries(MOTION_DURATIONS).map(([name, ms]) => (
        <Badge key={name} tone="neutral">{name}: {ms}ms</Badge>
      ))}
    </div>
  ),
  MOTION_EASING: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {Object.entries(MOTION_EASING).map(([name, val]) => (
        <PreviewNote key={name}>{name}: {String(val).slice(0, 56)}{String(val).length > 56 ? '…' : ''}</PreviewNote>
      ))}
    </div>
  ),
  useSpringAnimation: () => <SpringPlaygroundPreview />,
  useTactilePress: () => <UseTactilePressPreview />,
  useMagneticPull: () => <UseMagneticPullPreview />,
  playTactile: () => <SoundControlPreview />,
  isMercurySoundEnabled: () => <SoundControlPreview />,
  setMercurySoundEnabled: () => <SoundControlPreview />,
  subscribeMercurySound: () => <SoundControlPreview />,
  ThemeProvider: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <ThemeHookPreview />
      {false && <ThemeProvider><div /></ThemeProvider>}
    </div>
  ),
  useTheme: () => <ThemeHookPreview />,
  useExpression: () => <ThemeHookPreview />,
  ExpressionScope: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <ExpressionScope level="essential"><Button variant="neutral">Essential</Button></ExpressionScope>
      <ExpressionScope level="expressive"><Button variant="neutral">Expressive</Button></ExpressionScope>
      <ExpressionScope level="experimental"><Button variant="neutral">Experimental</Button></ExpressionScope>
    </div>
  ),
  ThemeToggle: () => <ThemeToggle />,
  getMercuryThemeInitScript: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 'min(520px, 100%)' }}>
      <Badge tone="accent">Pre-paint script ({getMercuryThemeInitScript().length} chars)</Badge>
      <PreviewNote>Injects stored theme, accent, custom accent, density, and expression before first paint.</PreviewNote>
    </div>
  ),
  MERCURY_THEME_INIT_SCRIPT: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 'min(520px, 100%)' }}>
      <Badge tone="neutral">Default script ({MERCURY_THEME_INIT_SCRIPT.length} chars)</Badge>
      <PreviewNote>Ready-to-inline string using default MercuryUI theme options.</PreviewNote>
    </div>
  ),
  MercuryThemeScript: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 'min(520px, 100%)' }}>
      <Badge tone="accent">{'<MercuryThemeScript />'}</Badge>
      <PreviewNote>Render inside {'<head>'} for SSR/static apps to eliminate first-paint theme flashes.</PreviewNote>
      {false && <MercuryThemeScript defaultTheme="system" />}
    </div>
  ),
  ACCENT_PRESETS: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {ACCENT_PRESETS.map((p) => (
        <span
          key={p.id}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 10px',
            borderRadius: 999,
            background: 'var(--mx-color-surface)',
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 99, background: p.swatchLight }} />
          {p.label}
        </span>
      ))}
    </div>
  ),
};
