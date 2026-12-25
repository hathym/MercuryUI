import * as React from 'react';
import {
  AnimatedNumber,
  BarChart,
  BottomSheet,
  Button,
  Card,
  CardStack,
  DonutChart,
  ElasticBottomNavigation,
  ElasticNumberPad,
  Input,
  InteractiveRadialDial,
  KineticCalendar,
  LiquidProgress,
  LiquidTabs,
  MagneticSegmentedControl,
  MorphingCheckbox,
  MorphingNotification,
  PeelCard,
  PullToReveal,
  RollingTimePicker,
  SegmentedGauge,
  Slider,
  StickerBadge,
  StickerReactions,
  StretchableButton,
  SwipeableCardWallet,
  Switch,
  type CardStackItem,
  type ExpressiveMaterial,
} from '@mercuryui/ui';
import styles from '../App.module.css';
import type { ExampleTabId } from '../componentIndex';

type ExampleId = ExampleTabId;

const WEATHER_CITIES = [
  { id: 'kyoto', name: 'Kyoto', baseTemp: 19, condition: 'Clear Breeze', wind: '11 km/h', uv: '4 · Moderate', humidity: '52%', rain: [5, 10, 15, 8, 4, 2, 0] },
  { id: 'lisbon', name: 'Lisbon', baseTemp: 24, condition: 'Warm Sun', wind: '16 km/h', uv: '7 · High', humidity: '44%', rain: [0, 0, 2, 5, 4, 0, 0] },
  { id: 'reykjavik', name: 'Reykjavík', baseTemp: 7, condition: 'Crisp Mist', wind: '28 km/h', uv: '1 · Low', humidity: '78%', rain: [32, 48, 60, 42, 35, 22, 18] },
  { id: 'oaxaca', name: 'Oaxaca', baseTemp: 27, condition: 'Golden Sky', wind: '9 km/h', uv: '8 · High', humidity: '36%', rain: [0, 0, 6, 18, 28, 12, 4] },
] as const;

function weatherMood(hour: number): { label: string; tone: ExpressiveMaterial; tempDelta: number } {
  if (hour < 9) return { label: 'Morning Dew', tone: 'peach', tempDelta: -4 };
  if (hour < 14) return { label: 'High Sun', tone: 'butter', tempDelta: 2 };
  if (hour < 18) return { label: 'Warm Afternoon', tone: 'sky', tempDelta: 4 };
  if (hour < 21) return { label: 'Golden Dusk', tone: 'tangerine', tempDelta: 0 };
  return { label: 'Clear Night', tone: 'ink', tempDelta: -5 };
}

const LESSON_CARDS: Array<{
  id: string;
  tag: string;
  title: string;
  copy: string;
  material: ExpressiveMaterial;
  art: React.ReactNode;
}> = [
  {
    id: 'l1',
    tag: 'Lesson 01',
    title: 'Color carries weight',
    copy: 'Warm tones advance toward the hand; cool tones create calm breathing room.',
    material: 'butter',
    art: (
      <svg viewBox="0 0 220 140" width="210" height="132" aria-hidden="true">
        <circle cx="80" cy="74" r="46" fill="#FF784F" />
        <circle cx="144" cy="68" r="38" fill="#AFE4FF" />
        <circle cx="114" cy="86" r="16" fill="#171717" />
      </svg>
    ),
  },
  {
    id: 'l2',
    tag: 'Lesson 02',
    title: 'Motion answers touch',
    copy: 'Anticipation, direct manipulation, and spring resolution make digital objects feel real.',
    material: 'pistachio',
    art: (
      <svg viewBox="0 0 220 140" width="210" height="132" aria-hidden="true">
        <path d="M26 98 Q 84 18 140 86 T 196 48" fill="none" stroke="#171717" strokeWidth="7" strokeLinecap="round" />
        <circle cx="26" cy="98" r="12" fill="#B8B8FF" />
        <circle cx="196" cy="48" r="16" fill="#FF784F" />
      </svg>
    ),
  },
  {
    id: 'l3',
    tag: 'Lesson 03',
    title: 'Contrast is clarity',
    copy: 'Pair deep ink on luminous matte materials for instant legibility without borders.',
    material: 'periwinkle',
    art: (
      <svg viewBox="0 0 220 140" width="210" height="132" aria-hidden="true">
        <rect x="34" y="34" width="152" height="72" rx="36" fill="#171717" />
        <circle cx="76" cy="70" r="22" fill="#FFE58F" />
        <rect x="114" y="54" width="52" height="32" rx="16" fill="#E5F5BC" />
      </svg>
    ),
  },
];

export function ExamplesSection({
  activeTab,
  onActiveTabChange,
  notify,
}: {
  activeTab?: ExampleTabId;
  onActiveTabChange?: (tab: ExampleTabId) => void;
  notify: (title: string, tone?: 'accent' | 'danger') => void;
  onOpenCommandPalette?: () => void;
}) {
  const [innerActive, setInnerActive] = React.useState<ExampleId>('focus');
  const active = activeTab ?? innerActive;
  const setActive = (next: ExampleId) => {
    setInnerActive(next);
    onActiveTabChange?.(next);
  };

  /* 1. Focus Timer state */
  const [focusMins, setFocusMins] = React.useState(25);
  const [secondsLeft, setSecondsLeft] = React.useState(25 * 60);
  const [session, setSession] = React.useState<'ready' | 'running' | 'paused' | 'complete'>('ready');
  const [chimeOn, setChimeOn] = React.useState(true);
  const ticking = session === 'running' && secondsLeft > 0;
  const focusStatus = secondsLeft === 0 ? 'Focus session complete'
    : ticking ? 'Focus session started'
    : session === 'paused' ? 'Focus session paused'
    : '';

  React.useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [ticking]);

  React.useEffect(() => {
    if (session !== 'running' || secondsLeft !== 0) return;
    setSession('complete');
    if (active !== 'focus') notify('Focus session complete!', 'accent');
  }, [active, notify, secondsLeft, session]);

  const setFocusPreset = (m: number) => {
    setSession('ready');
    setFocusMins(m);
    setSecondsLeft(m * 60);
  };

  /* 2. Activity Tracker state */
  const [actRange, setActRange] = React.useState('week');
  const [moveGoal, setMoveGoal] = React.useState(68);

  /* 3. Habit Tracker state */
  const [habits, setHabits] = React.useState([
    { id: 'h1', title: 'Morning walk without phone', streak: 14, done: true, mat: 'pistachio' as ExpressiveMaterial },
    { id: 'h2', title: '20 pages of design reading', streak: 9, done: true, mat: 'butter' as ExpressiveMaterial },
    { id: 'h3', title: 'Sketch one tactile interaction', streak: 21, done: false, mat: 'periwinkle' as ExpressiveMaterial },
    { id: 'h4', title: 'Stretch & hydrate at dusk', streak: 6, done: false, mat: 'peach' as ExpressiveMaterial },
  ]);
  const [habitDate, setHabitDate] = React.useState(() => new Date(2026, 11, 24));

  /* 4. Personal Finance state */
  const [transferOpen, setTransferOpen] = React.useState(false);
  const [transferAmt, setTransferAmt] = React.useState('125');
  const [balance, setBalance] = React.useState(7080);

  /* 5. Illustrated Learning state */
  const [lessonsDone, setLessonsDone] = React.useState(1);
  const [quizAnswer, setQuizAnswer] = React.useState('spring');

  /* 6. Gesture Weather state */
  const [cityId, setCityId] = React.useState<(typeof WEATHER_CITIES)[number]['id']>('kyoto');
  const [weatherHour, setWeatherHour] = React.useState(15);

  /* 7. Tactile Daily Planner state */
  const [planNav, setPlanNav] = React.useState('today');
  const [planSheet, setPlanSheet] = React.useState(false);
  const [newTaskTitle, setNewTaskTitle] = React.useState('');
  const [newTaskTime, setNewTaskTime] = React.useState({ hour: 16, minute: 30 });
  const [planDate, setPlanDate] = React.useState(() => new Date(2026, 11, 24));
  const [blocks, setBlocks] = React.useState([
    { id: 'b1', time: '09:00', title: 'Studio crit & motion tuning', tone: 'butter' as ExpressiveMaterial, done: true },
    { id: 'b2', time: '11:30', title: 'Prototype tactile dial physics', tone: 'pistachio' as ExpressiveMaterial, done: false },
    { id: 'b3', time: '14:00', title: 'Coffee walk & notebook sketches', tone: 'peach' as ExpressiveMaterial, done: false },
  ]);

  const lessonStackItems: CardStackItem[] = React.useMemo(
    () =>
      LESSON_CARDS.map((card) => ({
        id: card.id,
        title: card.title,
        render: () => (
          <div
            style={{
              height: '100%',
              borderRadius: 34,
              padding: 26,
              background: `var(--mx-palette-${card.material})`,
              color: '#171717',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>
              {card.tag}
            </span>
            <div style={{ display: 'flex', justifyContent: 'center' }}>{card.art}</div>
            <div>
              <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                {card.title}
              </div>
              <p style={{ margin: '8px 0 0', fontSize: 14.5, lineHeight: 1.45, opacity: 0.84 }}>{card.copy}</p>
            </div>
          </div>
        ),
      })),
    [],
  );

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const focusProgress = Math.round(((focusMins * 60 - secondsLeft) / Math.max(1, focusMins * 60)) * 100);

  const habitsCompleted = habits.filter((h) => h.done).length;
  const activeWeatherCity = WEATHER_CITIES.find((c) => c.id === cityId) ?? WEATHER_CITIES[0];
  const mood = weatherMood(weatherHour);

  return (
    <div id="sec-examples-stage" className={styles.sectionGrid}>
      <LiquidTabs
        aria-label="Consumer application examples"
        value={active}
        onValueChange={(v) => setActive(v as ExampleId)}
        options={[
          { value: 'focus', label: '01 · Focus Timer' },
          { value: 'activity', label: '02 · Activity' },
          { value: 'habits', label: '03 · Habits' },
          { value: 'finance', label: '04 · Finance' },
          { value: 'onboarding', label: '05 · Learning' },
          { value: 'weather', label: '06 · Weather' },
          { value: 'planner', label: '07 · Planner' },
        ]}
      />

      {/* 01. Focus Timer */}
      {active === 'focus' && (
        <div className={styles.asymGrid}>
          <Card tone={ticking ? 'ink' : 'butter'} silhouette="editorial">
            <Card.Body style={{ justifyContent: 'space-between', minHeight: 390, padding: 30 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <StickerBadge material={ticking ? 'tangerine' : 'ink'}>
                  {secondsLeft === 0 ? 'Complete' : ticking ? 'In session' : focusStatus ? 'Paused' : 'Ready'}
                </StickerBadge>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 13, fontWeight: 700, opacity: 0.78 }}>
                    Chime
                  </span>
                  <Switch checked={chimeOn} onCheckedChange={setChimeOn} aria-label="Session chime" />
                </div>
              </div>

              <div role="status" className={styles.srOnly}>{focusStatus}</div>
              <div style={{ textAlign: 'center', paddingBlock: 14 }}>
                <div
                  role="timer"
                  aria-label="Focus time remaining"
                  aria-live="off"
                  style={{
                    fontFamily: 'var(--mx-font-display)',
                    fontSize: 'clamp(72px, 12vw, 132px)',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.94,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {mm}:{ss}
                </div>
                <div style={{ fontSize: 14, opacity: 0.72, marginTop: 10 }}>
                  {focusMins} min studio block
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <LiquidProgress value={focusProgress} material={ticking ? 'pistachio' : 'tangerine'} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                  <StretchableButton
                    material={ticking ? 'butter' : 'ink'}
                    onClick={() => {
                      if (secondsLeft === 0) setSecondsLeft(focusMins * 60);
                      setSession(ticking ? 'paused' : 'running');
                    }}
                  >
                    {ticking ? 'Pause Session' : 'Start Focus'}
                  </StretchableButton>
                  <Button
                    size="lg"
                    variant="neutral"
                    shape="circle"
                    aria-label="Reset timer"
                    onClick={() => setFocusPreset(focusMins)}
                  >
                    ↺
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card tone="subtle" silhouette="soft">
            <Card.Body style={{ alignItems: 'center', justifyContent: 'space-between', gap: 20, padding: 28 }}>
              <div style={{ width: '100%' }}>
                <Card.Title>Dial Duration</Card.Title>
                <Card.Description>Scrub the radial ring to shape your block.</Card.Description>
              </div>
              <InteractiveRadialDial
                value={focusMins}
                onValueChange={(v) => setFocusPreset(v)}
                min={5}
                max={90}
                unit="m"
                label="Duration"
                size={236}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                {[10, 25, 45, 60].map((m) => (
                  <StickerBadge
                    key={m}
                    material={focusMins === m ? 'tangerine' : 'peach'}
                    rotate={m % 2 === 0 ? -2 : 2}
                    onClick={() => setFocusPreset(m)}
                  >
                    {m} min
                  </StickerBadge>
                ))}
              </div>
            </Card.Body>
          </Card>
        </div>
      )}

      {/* 02. Activity Tracker */}
      {active === 'activity' && (
        <div className={styles.sectionGrid}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <h2 style={{ fontFamily: 'var(--mx-font-display)', fontSize: 30, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              Weekly activity
            </h2>
            <MagneticSegmentedControl
              aria-label="Activity range"
              value={actRange}
              onValueChange={setActRange}
              options={[
                { value: 'week', label: 'This Week' },
                { value: 'month', label: 'This Month' },
              ]}
            />
          </div>

          <div className={styles.asymGrid}>
            <Card tone="pistachio" silhouette="editorial">
              <Card.Body style={{ padding: 28, gap: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.7 }}>ACTIVE STEPS</div>
                    <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 'clamp(44px, 6vw, 68px)', fontWeight: 800, lineHeight: 0.96, letterSpacing: '-0.03em' }}>
                      <AnimatedNumber value={actRange === 'week' ? 54820 : 218400} />
                    </div>
                  </div>
                  <StickerBadge material="ink">+18% pace</StickerBadge>
                </div>
                <BarChart
                  height={190}
                  color="#171717"
                  data={
                    actRange === 'week'
                      ? [
                          { label: 'Mo', value: 7200 },
                          { label: 'Tu', value: 9400 },
                          { label: 'We', value: 6800 },
                          { label: 'Th', value: 11200, color: '#FF784F' },
                          { label: 'Fr', value: 8600 },
                          { label: 'Sa', value: 10400 },
                          { label: 'Su', value: 7900 },
                        ]
                      : [
                          { label: 'W1', value: 48200 },
                          { label: 'W2', value: 56400 },
                          { label: 'W3', value: 61800, color: '#FF784F' },
                          { label: 'W4', value: 52000 },
                        ]
                  }
                />
              </Card.Body>
            </Card>

            <Card tone="ink" silhouette="soft">
              <Card.Body style={{ alignItems: 'center', justifyContent: 'space-between', padding: 28, gap: 16 }}>
                <div style={{ width: '100%' }}>
                  <Card.Title>Energy Ring</Card.Title>
                  <Card.Description>Drag to tune daily movement goal</Card.Description>
                </div>
                <SegmentedGauge
                  value={moveGoal}
                  onValueChange={setMoveGoal}
                  min={15}
                  max={120}
                  unit="m"
                  label="Move"
                  activeColor="var(--mx-palette-butter)"
                  size={224}
                />
                <DonutChart
                  size={156}
                  thickness={20}
                  centerLabel="Zones"
                  data={[
                    { id: 'walk', label: 'Walk', value: 46, color: '#E5F5BC' },
                    { id: 'run', label: 'Run', value: 28, color: '#FF784F' },
                    { id: 'bike', label: 'Cycle', value: 26, color: '#B8B8FF' },
                  ]}
                />
              </Card.Body>
            </Card>
          </div>
        </div>
      )}

      {/* 03. Habit Tracker */}
      {active === 'habits' && (
        <div className={styles.asymGrid}>
          <Card tone="subtle" silhouette="soft">
            <Card.Body style={{ padding: 28, gap: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div>
                  <Card.Title style={{ fontSize: 26 }}>Daily Habits</Card.Title>
                  <Card.Description>Check off each habit to keep your streak going.</Card.Description>
                </div>
                <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 32, fontWeight: 800 }}>
                  {habitsCompleted}/{habits.length}
                </span>
              </div>

              <LiquidProgress
                value={Math.round((habitsCompleted / habits.length) * 100)}
                material="pistachio"
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {habits.map((h) => (
                  <div
                    key={h.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '14px 16px',
                      borderRadius: 22,
                      background: h.done ? `var(--mx-palette-${h.mat})` : 'var(--mx-color-surface)',
                      color: h.done ? '#171717' : 'var(--mx-color-text)',
                      transition: 'background-color 240ms ease-out',
                    }}
                  >
                    <MorphingCheckbox
                      checked={h.done}
                      material={h.mat}
                      label={h.title}
                      onCheckedChange={(v) => {
                        setHabits((prev) => {
                          const next = prev.map((item) => (item.id === h.id ? { ...item, done: v } : item));
                          if (v && next.every((x) => x.done)) {
                            notify('All habits complete for today.', 'accent');
                          }
                          return next;
                        });
                      }}
                    />
                    <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 13, fontWeight: 800, opacity: 0.72 }}>
                      {h.streak}d
                    </span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Card tone="peach" silhouette="asymmetric">
              <Card.Body style={{ padding: 24, gap: 14 }}>
                <Card.Title>Milestones</Card.Title>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <StickerBadge material="butter" rotate={-3} shape="ticket">14-Day Streak</StickerBadge>
                  <StickerBadge material="pistachio" rotate={2.5}>200 Pages</StickerBadge>
                  <StickerBadge material="periwinkle" rotate={-2}>21 Sketches</StickerBadge>
                  {habitsCompleted === habits.length && (
                    <StickerBadge material="tangerine" rotate={3}>Day Complete</StickerBadge>
                  )}
                </div>
                <StickerReactions
                  items={[
                    { id: 'cheer', emoji: '+', label: 'On track', count: 12, active: true, material: 'butter' },
                    { id: 'fire', emoji: '+', label: 'Steady', count: 8, material: 'sky' },
                  ]}
                />
              </Card.Body>
            </Card>
            <KineticCalendar
              value={habitDate}
              onValueChange={setHabitDate}
              markedDays={[2, 3, 5, 8, 9, 12, 15, 18, 21, 22, 23, 24]}
            />
          </div>
        </div>
      )}

      {/* 04. Personal Finance */}
      {active === 'finance' && (
        <div className={styles.asymGrid}>
          <Card tone="ink" silhouette="editorial">
            <Card.Body style={{ padding: 30, gap: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.65 }}>
                    TOTAL LIQUIDITY
                  </div>
                  <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 'clamp(46px, 6.5vw, 72px)', fontWeight: 800, lineHeight: 0.96, letterSpacing: '-0.03em' }}>
                    $<AnimatedNumber value={balance} />
                  </div>
                </div>
                <StickerBadge material="pistachio">+$640 this mo</StickerBadge>
              </div>

              <SwipeableCardWallet
                cards={[
                  { id: 'w1', title: 'Studio Everyday', subtitle: 'Available balance', amount: `$${balance.toLocaleString()}`, last4: '4092', material: 'butter' },
                  { id: 'w2', title: 'Kyoto Trip Pot', subtitle: 'Auto-rounded savings', amount: '$2,140', last4: '8814', material: 'pistachio' },
                  { id: 'w3', title: 'Hardware Fund', subtitle: 'Synths & cameras', amount: '$1,390', last4: '2201', material: 'periwinkle' },
                ]}
              />

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <StretchableButton material="tangerine" onClick={() => setTransferOpen(true)}>
                  Quick Transfer →
                </StretchableButton>
                <Button
                  size="lg"
                  material="milk"
                  onClick={() => {
                    setBalance((b) => b + 250);
                    notify('Added $250 to Studio Everyday', 'accent');
                  }}
                >
                  + Top Up $250
                </Button>
              </div>
            </Card.Body>
          </Card>

          <Card tone="subtle" silhouette="soft">
            <Card.Body style={{ padding: 28, gap: 18 }}>
              <Card.Title style={{ fontSize: 22 }}>Spending by category</Card.Title>
              <BarChart
                height={220}
                data={[
                  { label: 'Coffee', value: 140, color: '#FFE58F' },
                  { label: 'Studio', value: 420, color: '#FF784F' },
                  { label: 'Books', value: 210, color: '#B8B8FF' },
                  { label: 'Travel', value: 380, color: '#E5F5BC' },
                  { label: 'Dining', value: 290, color: '#FFC9D8' },
                ]}
                formatValue={(v) => `$${v}`}
              />
              <MorphingNotification
                title="Round-up saved $18.40"
                summary="Moved automatically into Kyoto Trip Pot"
                tone="butter"
              />
            </Card.Body>
          </Card>

          <BottomSheet
            open={transferOpen}
            onOpenChange={setTransferOpen}
            title="Send Money"
            description="Tap the elastic keypad to transfer instantly."
            snapPoints={[0.72, 0.9]}
          >
            <div style={{ display: 'flex', justifyContent: 'center', paddingBlock: 8 }}>
              <ElasticNumberPad
                value={transferAmt}
                onValueChange={setTransferAmt}
                onConfirm={(val) => {
                  const n = Math.round(Number(val) || 0);
                  if (n > 0) setBalance((b) => Math.max(0, b - n));
                  setTransferOpen(false);
                  notify(`Sent $${val} instantly`, 'accent');
                }}
              />
            </div>
          </BottomSheet>
        </div>
      )}

      {/* 05. Onboarding and Learning */}
      {active === 'onboarding' && (
        <div className={styles.asymGrid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <LiquidProgress
              value={Math.min(100, Math.round((lessonsDone / LESSON_CARDS.length) * 100))}
              label={`Design Craft Path · ${Math.min(lessonsDone, LESSON_CARDS.length)}/${LESSON_CARDS.length}`}
              material="periwinkle"
            />
            <CardStack
              cards={lessonStackItems}
              keepLabel="Got it"
              passLabel="Skip"
              onSwipe={() => setLessonsDone((n) => Math.min(LESSON_CARDS.length, n + 1))}
              onReset={() => setLessonsDone(1)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <PeelCard
              frontMaterial="peach"
              backMaterial="ink"
              peelLabel="Reveal answer ↗"
              closeLabel="Hide ↙"
              front={
                <>
                  <StickerBadge material="ink">Flashcard</StickerBadge>
                  <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 24, fontWeight: 800, marginTop: 14, lineHeight: 1.1 }}>
                    What gives an interrupted gesture natural continuity?
                  </div>
                </>
              }
              back={
                <>
                  <div style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 12, color: 'var(--mx-palette-butter)' }}>
                    ANSWER
                  </div>
                  <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 20, fontWeight: 750 }}>
                    Preserving instantaneous release velocity into the analytical spring solver.
                  </div>
                </>
              }
            />

            <Card tone="subtle" silhouette="soft">
              <Card.Body style={{ padding: 24, gap: 14 }}>
                <Card.Title>Quick Check</Card.Title>
                <Card.Description>Which curve adapts cleanly to interrupted hand motion?</Card.Description>
                <MagneticSegmentedControl
                  aria-label="Quiz choice"
                  value={quizAnswer}
                  onValueChange={(v) => {
                    setQuizAnswer(v);
                    if (v === 'spring') notify('Correct. Springs preserve release velocity.', 'accent');
                  }}
                  options={[
                    { value: 'linear', label: 'Fixed Linear' },
                    { value: 'spring', label: 'Physics Spring' },
                    { value: 'step', label: 'Instant Cut' },
                  ]}
                />
              </Card.Body>
            </Card>
          </div>
        </div>
      )}

      {/* 06. Weather */}
      {active === 'weather' && (
        <div className={styles.sectionGrid}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {WEATHER_CITIES.map((c) => (
              <StickerBadge
                key={c.id}
                material={cityId === c.id ? 'ink' : 'butter'}
                rotate={cityId === c.id ? 0 : -1.5}
                onClick={() => setCityId(c.id)}
              >
                {c.name}
              </StickerBadge>
            ))}
          </div>

          <div className={styles.asymGrid}>
            <Card tone={mood.tone} silhouette="editorial">
              <Card.Body style={{ padding: 30, gap: 22, justifyContent: 'space-between', minHeight: 370 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 28, fontWeight: 800 }}>
                      {activeWeatherCity.name}
                    </div>
                    <div style={{ fontSize: 14, opacity: 0.78 }}>
                      {activeWeatherCity.condition} · {mood.label}
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 16, fontWeight: 800, padding: '6px 14px', borderRadius: 999, background: 'oklch(0.14 0.01 80 / 0.12)' }}>
                    {String(weatherHour).padStart(2, '0')}:00
                  </span>
                </div>

                <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 'clamp(76px, 12vw, 136px)', fontWeight: 800, lineHeight: 0.9, letterSpacing: '-0.03em' }}>
                  <AnimatedNumber value={activeWeatherCity.baseTemp + mood.tempDelta} suffix="°" />
                </div>

                <Slider
                  label="Scrub Hour"
                  min={6}
                  max={23}
                  ticks={10}
                  value={weatherHour}
                  onValueChange={(v) => setWeatherHour(Array.isArray(v) ? v[0] : v)}
                  formatValue={(v) => `${String(v).padStart(2, '0')}:00`}
                />
              </Card.Body>
            </Card>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <PullToReveal
                revealContent={`Wind ${activeWeatherCity.wind} · UV ${activeWeatherCity.uv} · Humidity ${activeWeatherCity.humidity}`}
              >
                <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 18, fontWeight: 800 }}>
                  Atmospheric Details
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--mx-color-text-muted)' }}>
                  Pull downward to inspect live wind, UV index, and humidity for {activeWeatherCity.name}.
                </p>
              </PullToReveal>

              <Card tone="subtle" silhouette="soft">
                <Card.Body style={{ padding: 24 }}>
                  <Card.Title>Rain Chance (%)</Card.Title>
                  <BarChart
                    height={170}
                    color="var(--mx-palette-periwinkle)"
                    formatValue={(v) => `${v}%`}
                    data={['09h', '12h', '15h', '18h', '21h', '00h', '03h'].map((label, i) => ({
                      label,
                      value: activeWeatherCity.rain[i],
                    }))}
                  />
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* 07. Daily Planner */}
      {active === 'planner' && (
        <div className={styles.asymGrid}>
          <Card tone="subtle" silhouette="soft">
            <Card.Body style={{ padding: 26, gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <Card.Title style={{ fontSize: 26 }}>
                    {planDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                  </Card.Title>
                  <Card.Description>{blocks.filter((b) => !b.done).length} tactile blocks remaining</Card.Description>
                </div>
                <Button variant="accent" shape="asymmetric" onClick={() => setPlanSheet(true)}>
                  + Add Block
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {blocks.map((block) => (
                  <Card key={block.id} tone={block.tone} silhouette="soft" interactive>
                    <Card.Body style={{ padding: '16px 20px', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <MorphingCheckbox
                        checked={block.done}
                        material="ink"
                        label={block.title}
                        onCheckedChange={(v) =>
                          setBlocks((prev) => prev.map((b) => (b.id === block.id ? { ...b, done: v } : b)))
                        }
                      />
                      <span style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 13, fontWeight: 700, opacity: 0.72 }}>
                        {block.time}
                      </span>
                    </Card.Body>
                  </Card>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 6 }}>
                <ElasticBottomNavigation
                  value={planNav}
                  onValueChange={setPlanNav}
                  items={[
                    {
                      id: 'today',
                      label: 'Today',
                      icon: (
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                          <circle cx="8" cy="8" r="5" />
                          <path d="M8 5v3l2 1.2" />
                        </svg>
                      ),
                    },
                    {
                      id: 'upcoming',
                      label: 'Upcoming',
                      icon: (
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
                          <path d="M5.5 2v2.5M10.5 2v2.5M2.5 7h11" />
                        </svg>
                      ),
                    },
                    {
                      id: 'done',
                      label: 'Done',
                      icon: (
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3.5 8.5l3 3 6-6.5" />
                        </svg>
                      ),
                    },
                  ]}
                />
              </div>
            </Card.Body>
          </Card>

          <KineticCalendar
            value={planDate}
            onValueChange={setPlanDate}
            markedDays={[10, 14, 19, 24, 28]}
          />

          <BottomSheet
            open={planSheet}
            onOpenChange={setPlanSheet}
            title="Schedule Time Block"
            description="Spin the time drums and name your session."
            snapPoints={[0.72, 0.92]}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Input
                label="Block title"
                placeholder="e.g. Review button specs"
                clearable
                showCount
                maxLength={48}
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onClear={() => setNewTaskTitle('')}
              />
              <RollingTimePicker hour={newTaskTime.hour} minute={newTaskTime.minute} onChange={setNewTaskTime} />
              <Button
                variant="accent"
                fullWidth
                size="lg"
                onClick={() => {
                  const label = newTaskTitle.trim() || 'Creative Sprint';
                  const timeStr = `${String(newTaskTime.hour).padStart(2, '0')}:${String(newTaskTime.minute).padStart(2, '0')}`;
                  setBlocks((prev) => [
                    ...prev,
                    { id: `b-${Date.now()}`, time: timeStr, title: label, tone: 'sky', done: false },
                  ]);
                  setNewTaskTitle('');
                  setPlanSheet(false);
                  notify(`Scheduled "${label}" at ${timeStr}`, 'accent');
                }}
              >
                Add to Day →
              </Button>
            </div>
          </BottomSheet>
        </div>
      )}
    </div>
  );
}
