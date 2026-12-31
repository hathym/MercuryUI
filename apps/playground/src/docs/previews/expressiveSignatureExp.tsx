import * as React from 'react';
import {
  AnimatedNumber,
  Button,
  CardStack,
  DraggableColorMixer,
  DynamicIsland,
  ElasticAccordion,
  ElasticBottomNavigation,
  ElasticNumberPad,
  ElasticSwitch,
  ExpandableCard,
  FluidBottomSheet,
  InteractiveRadialDial,
  KineticCalendar,
  KineticType,
  LiquidButton,
  LiquidProgress,
  LiquidRange,
  LiquidSlider,
  LiquidTabs,
  MagneticDock,
  MagneticSegmentedControl,
  MercuryDock,
  MorphingCheckbox,
  MorphingFab,
  MorphingNotification,
  MorphingPopover,
  MorphingSearch,
  OrbitMenu,
  PeelCard,
  PullToReveal,
  RollingPicker,
  RollingTimePicker,
  SegmentedGauge,
  SmartToastStack,
  StickerBadge,
  StickerReactions,
  StretchableButton,
  SwipeableCardWallet,
  type DynamicIslandState,
  type LiquidButtonState,
  type SmartToastItem,
} from '@mercuryui/ui';
import { PREVIEW_ICONS, PreviewNote, type PreviewRegistry } from './shared';

function RollingPickerPreview() {
  const [city, setCity] = React.useState<string | number>('Paris');
  const [is3D, setIs3D] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <RollingPicker
        label="City"
        material="periwinkle"
        perspective={is3D}
        loop
        value={city}
        onValueChange={setCity}
        items={[
          { value: 'Tokyo', label: 'Tokyo' },
          { value: 'Paris', label: 'Paris' },
          { value: 'New York', label: 'New York' },
          { value: 'Seoul', label: 'Seoul' },
          { value: 'Zurich', label: 'Zurich' },
          { value: 'London', label: 'London' },
        ]}
      />
      <div style={{ display: 'inline-flex', gap: 6 }}>
        <Button size="sm" variant={is3D ? 'accent' : 'neutral'} onClick={() => setIs3D(true)}>
          3D Drum
        </Button>
        <Button size="sm" variant={!is3D ? 'accent' : 'neutral'} onClick={() => setIs3D(false)}>
          Flat 2D
        </Button>
      </div>
    </div>
  );
}

function LiquidRangePreview() {
  const [val, setVal] = React.useState(62);
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <LiquidRange value={val} onValueChange={setVal} label="Intensity" />
    </div>
  );
}

function CardStackPreview() {
  return (
    <div style={{ width: 'min(340px, 100%)' }}>
      <CardStack
        cards={[
          {
            id: '1',
            title: 'Spring Physics',
            render: () => (
              <div style={{ padding: 20, background: 'var(--mx-palette-butter)', color: 'var(--mx-palette-ink)', borderRadius: 24, height: 180 }}>
                <strong>01 · Spring Physics</strong>
                <p style={{ margin: '6px 0 0', fontSize: 13 }}>Swipe left or right to cycle cards.</p>
              </div>
            ),
          },
          {
            id: '2',
            title: 'Ink Overlays',
            render: () => (
              <div style={{ padding: 20, background: 'var(--mx-palette-periwinkle)', color: 'var(--mx-palette-ink)', borderRadius: 24, height: 180 }}>
                <strong>02 · Ink Overlays</strong>
                <p style={{ margin: '6px 0 0', fontSize: 13 }}>High contrast in every theme.</p>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

function OrbitMenuPreview() {
  const [picked, setPicked] = React.useState('Tap center to orbit');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', paddingBlock: 28 }}>
      <OrbitMenu
        radius={76}
        items={[
          { id: 'home', label: 'Home', icon: PREVIEW_ICONS.home, material: 'butter', onSelect: () => setPicked('Home') },
          { id: 'star', label: 'Star', icon: PREVIEW_ICONS.star, material: 'pistachio', onSelect: () => setPicked('Star') },
          { id: 'share', label: 'Share', icon: PREVIEW_ICONS.share, material: 'periwinkle', onSelect: () => setPicked('Share') },
        ]}
      />
      <PreviewNote>{picked}</PreviewNote>
    </div>
  );
}

function MorphingFabPreview() {
  return (
    <div style={{ minHeight: 84, display: 'flex', alignItems: 'center' }}>
      <MorphingFab label="Compose" material="butter">
        {(close) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong>New quick note</strong>
            <Button size="sm" variant="accent" onClick={close}>Save &amp; close</Button>
          </div>
        )}
      </MorphingFab>
    </div>
  );
}

function SegmentedGaugePreview() {
  const [val, setVal] = React.useState(68);
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <SegmentedGauge value={val} onValueChange={setVal} label="Energy" />
    </div>
  );
}

function MagneticDockPreview() {
  const [val, setVal] = React.useState('home');
  return (
    <MagneticDock
      value={val}
      onValueChange={setVal}
      items={[
        { id: 'home', label: 'Home', icon: PREVIEW_ICONS.home },
        { id: 'inbox', label: 'Inbox', icon: PREVIEW_ICONS.inbox },
        { id: 'search', label: 'Search', icon: PREVIEW_ICONS.search },
      ]}
    />
  );
}

function DynamicIslandPreview() {
  const [state, setState] = React.useState<DynamicIslandState>('idle');
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
      <DynamicIsland
        state={state}
        onExpandedChange={(open) => setState(open ? 'expanded' : 'idle')}
        title={state === 'expanded' ? 'Night Swim' : state === 'success' ? 'Saved' : 'Night Swim'}
        subtitle={state === 'expanded' ? 'Stereo · 01:24' : '1′24″'}
        secondary={{ label: 'Timer', icon: <span style={{ fontSize: 11, fontWeight: 700 }}>5m</span> }}
        actions={
          <>
            <Button size="sm" variant="accent" onClick={() => setState('success')}>Save</Button>
            <Button size="sm" variant="ghost" onClick={() => setState('idle')}>Close</Button>
          </>
        }
      />
      <PreviewNote>Tap or drag the island vertically to expand or collapse.</PreviewNote>
    </div>
  );
}

function LiquidButtonPreview() {
  const [status, setStatus] = React.useState<LiquidButtonState>('idle');
  const run = () => {
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      window.setTimeout(() => setStatus('idle'), 1400);
    }, 750);
  };
  return (
    <LiquidButton variant="accent" status={status} loadingLabel="Publishing…" successLabel="Published" onClick={run}>
      Publish release
    </LiquidButton>
  );
}

function LiquidTabsPreview() {
  const [tab, setTab] = React.useState('overview');
  return (
    <LiquidTabs
      value={tab}
      onValueChange={setTab}
      options={[
        { value: 'overview', label: 'Overview' },
        { value: 'tokens', label: 'Tokens' },
        { value: 'motion', label: 'Motion' },
      ]}
    />
  );
}

function FluidBottomSheetPreview() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="neutral" onClick={() => setOpen(true)}>Open FluidBottomSheet</Button>
      <FluidBottomSheet open={open} onOpenChange={setOpen} title="Multi-snap Fluid Sheet">
        <p style={{ margin: 0, color: 'var(--mx-color-text-muted)' }}>
          Drag anywhere on the sheet to snap between 42% and 85% height or dismiss.
        </p>
      </FluidBottomSheet>
    </>
  );
}

function MercuryDockPreview() {
  const [active, setActive] = React.useState('home');
  return (
    <MercuryDock
      activeId={active}
      onSelect={setActive}
      items={[
        { id: 'home', label: 'Home', icon: PREVIEW_ICONS.home },
        { id: 'inbox', label: 'Inbox', icon: PREVIEW_ICONS.inbox, badge: 3 },
        { id: 'files', label: 'Files', icon: PREVIEW_ICONS.folder },
        { id: 'prefs', label: 'Prefs', icon: PREVIEW_ICONS.sliders },
      ]}
    />
  );
}

function SmartToastStackPreview() {
  const [items, setItems] = React.useState<SmartToastItem[]>([
    { id: '1', title: 'v0.3.0 deployed', description: 'All 11 budgets passing', tone: 'success', progress: 100 },
    { id: '2', title: 'Draft archived', description: 'Tap undo to restore', tone: 'accent' },
  ]);
  return (
    <div style={{ width: 'min(380px, 100%)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <SmartToastStack items={items} onDismiss={(id) => setItems((prev) => prev.filter((x) => x.id !== id))} />
      {items.length === 0 && (
        <Button
          size="sm"
          variant="neutral"
          onClick={() => setItems([{ id: '1', title: 'Restored toast', description: 'Stacked spring deck', tone: 'accent' }])}
        >
          Restore toasts
        </Button>
      )}
    </div>
  );
}

function MorphingSearchPreview() {
  const [picked, setPicked] = React.useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <MorphingSearch
        suggestions={['DynamicIsland', 'FluidBottomSheet', 'MorphingNotification', 'ButtonGroup', 'LiquidTabs']}
        onSelect={setPicked}
      />
      {picked && <PreviewNote>Selected: {picked}</PreviewNote>}
    </div>
  );
}

function AnimatedNumberPreview() {
  const [val, setVal] = React.useState(48920);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
      <strong style={{ fontSize: 32, fontFamily: 'var(--mx-font-display)' }}>
        <AnimatedNumber value={val} prefix="$" />
      </strong>
      <Button size="sm" variant="neutral" onClick={() => setVal((v) => v + 2450)}>+$2,450</Button>
    </div>
  );
}

function LiquidProgressPreview() {
  const [val, setVal] = React.useState(64);
  return (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <LiquidProgress value={val} label="LiquidProgress" material="tangerine" />
      <Button size="sm" variant="neutral" onClick={() => setVal((v) => (v >= 95 ? 25 : Math.min(100, v + 20)))}>
        Fill +20%
      </Button>
    </div>
  );
}

function ElasticBottomNavPreview() {
  const [val, setVal] = React.useState('home');
  return (
    <ElasticBottomNavigation
      value={val}
      onValueChange={setVal}
      items={[
        { id: 'home', label: 'Home', icon: PREVIEW_ICONS.home },
        { id: 'search', label: 'Search', icon: PREVIEW_ICONS.search },
        { id: 'inbox', label: 'Inbox', icon: PREVIEW_ICONS.inbox },
      ]}
    />
  );
}

function ElasticNumberPadPreview() {
  const [val, setVal] = React.useState('48');
  return <ElasticNumberPad value={val} onValueChange={setVal} />;
}

function RollingTimePickerPreview() {
  const [time, setTime] = React.useState({ hour: 18, minute: 15 });
  return <RollingTimePicker hour={time.hour} minute={time.minute} onChange={setTime} />;
}

function InteractiveRadialDialPreview() {
  const [val, setVal] = React.useState(72);
  return <InteractiveRadialDial value={val} onValueChange={setVal} label="Intensity" />;
}

export const EXPRESSIVE_SIGNATURE_EXP_PREVIEWS: PreviewRegistry = {
  /* ── Expressive ── */
  RollingPicker: () => <RollingPickerPreview />,
  LiquidRange: () => <LiquidRangePreview />,
  CardStack: () => <CardStackPreview />,
  StickerBadge: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <StickerBadge material="butter" rotate={-2}>01 · Tactile</StickerBadge>
      <StickerBadge material="periwinkle" rotate={1.5}>02 · Liquid</StickerBadge>
      <StickerBadge material="pistachio" rotate={-1}>03 · Crisp</StickerBadge>
    </div>
  ),
  KineticType: () => (
    <div style={{ fontSize: 32, fontWeight: 700, fontFamily: 'var(--mx-font-display)' }}>
      Hold the <KineticType text="interface." size="inherit" />
    </div>
  ),
  OrbitMenu: () => <OrbitMenuPreview />,
  MorphingFab: () => <MorphingFabPreview />,
  SegmentedGauge: () => <SegmentedGaugePreview />,
  ElasticAccordion: () => (
    <div style={{ width: 'min(420px, 100%)' }}>
      <ElasticAccordion
        defaultOpenId="1"
        items={[
          { id: '1', title: 'Material Surfaces', material: 'butter', content: 'Bold flat color-blocking with WCAG AA+ ink polarity.' },
          { id: '2', title: 'Spring Physics', material: 'periwinkle', content: 'Velocity-preserving motion that settles crisply.' },
        ]}
      />
    </div>
  ),
  PeelCard: () => (
    <div style={{ width: 'min(320px, 100%)' }}>
      <PeelCard
        front={<div style={{ padding: 18 }}><strong>Front Surface</strong><p style={{ margin: '6px 0 0', fontSize: 13 }}>Click to peel back and inspect specs.</p></div>}
        back={<div style={{ padding: 18 }}><strong>Physics Spec</strong><p style={{ margin: '6px 0 0', fontSize: 13 }}>response: 0.34s · damping: 0.85</p></div>}
      />
    </div>
  ),
  MagneticDock: () => <MagneticDockPreview />,

  /* ── Signature ── */
  DynamicIsland: () => <DynamicIslandPreview />,
  LiquidButton: () => <LiquidButtonPreview />,
  MorphingPopover: () => (
    <MorphingPopover trigger={<Button variant="neutral">Morphing Popover</Button>} title="Spatial continuity">
      <p style={{ margin: 0, fontSize: 13.5 }}>Emerges smoothly from the trigger surface.</p>
    </MorphingPopover>
  ),
  LiquidTabs: () => <LiquidTabsPreview />,
  ExpandableCard: () => (
    <div style={{ width: 'min(360px, 100%)' }}>
      <ExpandableCard title="Release 0.3.0" subtitle="Spring surfaces & ink overlays">
        <p style={{ margin: 0, fontSize: 14 }}>Expands from its card bounds into a focus-trapped dialog.</p>
      </ExpandableCard>
    </div>
  ),
  FluidBottomSheet: () => <FluidBottomSheetPreview />,
  MercuryDock: () => <MercuryDockPreview />,
  FloatingDock: () => <MercuryDockPreview />,
  ElasticSwitch: () => (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 14, cursor: 'pointer' }}>
      <ElasticSwitch defaultChecked aria-label="Elastic toggle" />
      <span>Elastic toggle</span>
    </label>
  ),
  SmartToastStack: () => <SmartToastStackPreview />,
  StackedToasts: () => <SmartToastStackPreview />,
  LiquidSlider: () => (
    <div style={{ width: 'min(360px, 100%)' }}>
      <LiquidSlider defaultValue={58} aria-label="Spring mass" />
    </div>
  ),
  MorphingSearch: () => <MorphingSearchPreview />,
  AnimatedNumber: () => <AnimatedNumberPreview />,
  AnimatedCounter: () => <AnimatedNumberPreview />,
  NumberTicker: () => <AnimatedNumberPreview />,

  /* ── Experimental ── */
  StretchableButton: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <StretchableButton material="ink">Pull &amp; Snap</StretchableButton>
      <StretchableButton material="tangerine">Stretch me</StretchableButton>
    </div>
  ),
  MorphingCheckbox: () => <MorphingCheckbox defaultChecked label="Morphing checkmark" />,
  LiquidProgress: () => <LiquidProgressPreview />,
  StickerReactions: () => (
    <StickerReactions
      items={[
        { id: '1', emoji: '+', label: 'Tactile', count: 24, active: true, material: 'pistachio' },
        { id: '2', emoji: '+', label: 'Juicy', count: 15, material: 'periwinkle' },
        { id: '3', emoji: '+', label: 'Bold', count: 9, material: 'bubblegum' },
      ]}
    />
  ),
  MagneticSegmentedControl: () => (
    <MagneticSegmentedControl
      defaultValue="a"
      options={[
        { value: 'a', label: 'Spring' },
        { value: 'b', label: 'Liquid' },
        { value: 'c', label: 'Snap' },
      ]}
    />
  ),
  ElasticBottomNavigation: () => <ElasticBottomNavPreview />,
  MorphingNotification: () => (
    <MorphingNotification
      title="MorphingNotification"
      summary="Tap to expand live action surface"
      tone="pistachio"
    >
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="sm" material="butter">Approve</Button>
        <Button size="sm" variant="ghost">Snooze</Button>
      </div>
    </MorphingNotification>
  ),
  ElasticNumberPad: () => <ElasticNumberPadPreview />,
  RollingTimePicker: () => <RollingTimePickerPreview />,
  KineticCalendar: () => <KineticCalendar />,
  InteractiveRadialDial: () => <InteractiveRadialDialPreview />,
  SwipeableCardWallet: () => (
    <div style={{ width: 'min(360px, 100%)' }}>
      <SwipeableCardWallet
        cards={[
          { id: '1', title: 'Studio Reserve', subtitle: 'Design Ops', amount: '$12,480', last4: '4281', material: 'butter' },
          { id: '2', title: 'Cloudflare Edge', subtitle: 'Workers', amount: '$3,920', last4: '9042', material: 'periwinkle' },
          { id: '3', title: 'Kyoto Travel', subtitle: 'Team Offsite', amount: '$6,150', last4: '1108', material: 'pistachio' },
        ]}
      />
    </div>
  ),
  PullToReveal: () => (
    <div style={{ width: 'min(360px, 100%)' }}>
      <PullToReveal revealContent={<strong>Hidden action tray revealed!</strong>}>
        <div style={{ padding: 18, borderRadius: 'var(--mx-radius-lg)', background: 'var(--mx-color-surface)' }}>
          Pull down or click to reveal hidden tray
        </div>
      </PullToReveal>
    </div>
  ),
  DraggableColorMixer: () => <DraggableColorMixer />,
};
