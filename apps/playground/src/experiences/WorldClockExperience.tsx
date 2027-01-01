import * as React from 'react';
import {
  LiquidRange,
  RollingPicker,
  StickerBadge,
  type ExpressiveMaterial,
} from '@mercuryui/ui';
import styles from './Experiences.module.css';

interface WorldCity {
  code: string;
  name: string;
  region: string;
  offsetMinutes: number; // UTC offset in minutes
}

const WORLD_CITIES: WorldCity[] = [
  { code: 'PAR', name: 'Paris', region: 'Europe', offsetMinutes: 60 },
  { code: 'TYO', name: 'Tokyo', region: 'Asia', offsetMinutes: 540 },
  { code: 'NYC', name: 'New York', region: 'Americas', offsetMinutes: -300 },
  { code: 'REK', name: 'Reykjavík', region: 'Atlantic', offsetMinutes: 0 },
  { code: 'GRU', name: 'São Paulo', region: 'Americas', offsetMinutes: -180 },
  { code: 'SYD', name: 'Sydney', region: 'Oceania', offsetMinutes: 660 },
];

interface SkyTheme {
  label: string;
  bg: string;
  fg: string;
  orb: string;
  isNight: boolean;
  material: ExpressiveMaterial;
}

function getSkyTheme(hourFloat: number): SkyTheme {
  const h = ((hourFloat % 24) + 24) % 24;
  if (h >= 5 && h < 8) {
    return {
      label: 'First Light · Dawn',
      bg: 'var(--mx-palette-peach)',
      fg: 'var(--mx-palette-ink)',
      orb: 'var(--mx-palette-tangerine)',
      isNight: false,
      material: 'peach',
    };
  }
  if (h >= 8 && h < 12) {
    return {
      label: 'Crisp Morning',
      bg: 'var(--mx-palette-butter)',
      fg: 'var(--mx-palette-ink)',
      orb: 'var(--mx-palette-tangerine)',
      isNight: false,
      material: 'butter',
    };
  }
  if (h >= 12 && h < 17) {
    return {
      label: 'High Afternoon',
      bg: 'var(--mx-palette-sky)',
      fg: 'var(--mx-palette-ink)',
      orb: 'var(--mx-palette-butter)',
      isNight: false,
      material: 'sky',
    };
  }
  if (h >= 17 && h < 20) {
    return {
      label: 'Golden Hour',
      bg: 'var(--mx-palette-tangerine)',
      fg: 'var(--mx-palette-ink)',
      orb: 'var(--mx-palette-butter)',
      isNight: false,
      material: 'tangerine',
    };
  }
  if (h >= 20 && h < 22) {
    return {
      label: 'Blue Twilight',
      bg: 'var(--mx-palette-periwinkle)',
      fg: 'var(--mx-palette-ink)',
      orb: 'var(--mx-palette-milk)',
      isNight: false,
      material: 'periwinkle',
    };
  }
  return {
    label: 'Deep Night',
    bg: 'var(--mx-surface-ink-card, var(--mx-palette-ink))',
    fg: 'var(--mx-palette-milk)',
    orb: 'var(--mx-palette-butter)',
    isNight: true,
    material: 'ink',
  };
}

function pad2(n: number): string {
  return String(Math.floor(n)).padStart(2, '0');
}

function getMinutesInCity(utcMinutes: number, offsetMinutes: number) {
  const raw = utcMinutes + offsetMinutes;
  const dayShift = Math.floor(raw / 1440);
  const mod = ((raw % 1440) + 1440) % 1440;
  const hours = Math.floor(mod / 60);
  const mins = Math.floor(mod % 60);
  return { hours, mins, totalMins: mod, dayShift };
}

const HOUR_ITEMS = Array.from({ length: 24 }, (_, h) => ({
  value: h,
  label: pad2(h),
}));

const MIN_ITEMS = Array.from({ length: 60 }, (_, m) => ({
  value: m,
  label: pad2(m),
}));

/**
 * Flagship Experience 01:
 * Typographic World Clock with Tactile Rolling Time Picker & Interactive Celestial Scrubber.
 */
export function WorldClockExperience() {
  const [selectedCode, setSelectedCode] = React.useState('PAR');
  const [use24h, setUse24h] = React.useState(true);
  const [isLive, setIsLive] = React.useState(true);
  const [nowDate, setNowDate] = React.useState(() => new Date());
  const [offsetDeltaMin, setOffsetDeltaMin] = React.useState(0);
  const [draggingArc, setDraggingArc] = React.useState(false);
  const arcRef = React.useRef<SVGSVGElement>(null);
  const arcDragRef = React.useRef<{
    pointerId: number;
    left: number;
    width: number;
    pendingX: number | null;
    rafId: number;
  } | null>(null);

  React.useEffect(() => {
    if (!isLive) return;
    const id = window.setInterval(() => setNowDate(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [isLive]);

  React.useEffect(
    () => () => {
      if (arcDragRef.current?.rafId) {
        cancelAnimationFrame(arcDragRef.current.rafId);
      }
    },
    [],
  );

  const baseUtcMin = nowDate.getUTCHours() * 60 + nowDate.getUTCMinutes();
  const effectiveUtcMin = baseUtcMin + (isLive ? 0 : offsetDeltaMin);

  const activeCity = WORLD_CITIES.find((c) => c.code === selectedCode) ?? WORLD_CITIES[0];
  const activeTime = getMinutesInCity(effectiveUtcMin, activeCity.offsetMinutes);
  const sky = getSkyTheme(activeTime.totalMins / 60);

  const setActiveCityTime = React.useCallback(
    (targetTotalMins: number) => {
      const clamped = ((Math.round(targetTotalMins) % 1440) + 1440) % 1440;
      const currentLiveCity = getMinutesInCity(baseUtcMin, activeCity.offsetMinutes).totalMins;
      let diff = clamped - currentLiveCity;
      if (diff > 720) diff -= 1440;
      if (diff < -720) diff += 1440;
      setIsLive(false);
      setOffsetDeltaMin((prev) => (prev === diff ? prev : diff));
    },
    [activeCity.offsetMinutes, baseUtcMin],
  );

  const handleHourPick = (val: string | number) => {
    setActiveCityTime(Number(val) * 60 + activeTime.mins);
  };

  const handleMinPick = (val: string | number) => {
    setActiveCityTime(activeTime.hours * 60 + Number(val));
  };

  const applySolarArcX = React.useCallback(
    (clientX: number, left: number, width: number) => {
      const t = Math.max(0, Math.min(1, (clientX - left) / Math.max(1, width)));
      setActiveCityTime(Math.round(t * 1439));
    },
    [setActiveCityTime],
  );

  const endArcDrag = React.useCallback((pointerId?: number) => {
    const drag = arcDragRef.current;
    if (!drag || (pointerId !== undefined && drag.pointerId !== pointerId)) return;
    if (drag.rafId) cancelAnimationFrame(drag.rafId);
    arcDragRef.current = null;
    setDraggingArc(false);
  }, []);

  const formatDisplayHour = (h24: number) => {
    if (use24h) return pad2(h24);
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return pad2(h12);
  };

  const meridiem = activeTime.hours >= 12 ? 'PM' : 'AM';
  const dayFraction = activeTime.totalMins / 1440;
  // Celestial orb travels across a gentle sinusoidal dome
  const orbX = 20 + dayFraction * 360;
  const orbY = 66 - Math.sin(dayFraction * Math.PI) * 46;

  return (
    <section id="exp-world-clock" className={styles.exhibit} aria-labelledby="heading-world-clock">
      <div className={styles.exhibitHead}>
        <div>
          <div className={styles.exhibitKicker}>
            <span className={styles.exhibitNum}>01</span>
            <span>Meridian · Typographic Timepiece</span>
          </div>
          <h2 id="heading-world-clock" className={styles.exhibitTitle}>
            Touch the sky to shift the world.
          </h2>
        </div>
        <p className={styles.exhibitSub}>
          Drag the sun along its arc, spin the weighted hour &amp; minute drums, or overdrag the
          celestial scrubber to watch six cities move through daylight together.
        </p>
      </div>

      <div className={styles.clockGrid}>
        {/* Monumental Color-Blocked Hero Clock */}
        <div
          className={styles.clockHero}
          data-dragging={draggingArc ? 'true' : undefined}
          style={
            {
              background: sky.bg,
              color: sky.fg,
              '--_hero-bg': sky.bg,
            } as React.CSSProperties
          }
        >
          <div className={styles.clockTopRow}>
            <div className={styles.clockCityMeta}>
              <span className={styles.clockCityCode}>
                <span className={styles.clockCityCodeInner}>{activeCity.code}</span>
              </span>
              <div className={styles.clockCityText}>
                <div className={styles.clockCityName}>{activeCity.name}</div>
                <div className={styles.clockCitySub}>
                  {sky.label} · UTC{activeCity.offsetMinutes >= 0 ? '+' : ''}
                  {activeCity.offsetMinutes / 60}
                </div>
              </div>
            </div>

            <div className={styles.clockModeRow}>
              <button
                type="button"
                data-night={sky.isNight ? 'true' : undefined}
                aria-pressed={use24h}
                className={styles.clockPillBtn}
                onClick={() => setUse24h((v) => !v)}
              >
                {use24h ? '24H' : '12H'}
              </button>
              <button
                type="button"
                data-night={sky.isNight ? 'true' : undefined}
                aria-pressed={isLive}
                className={styles.clockPillBtn}
                onClick={() => {
                  setNowDate(new Date());
                  setIsLive(true);
                  setOffsetDeltaMin(0);
                }}
              >
                {isLive ? '● Live' : '↺ Return to Live'}
              </button>
            </div>
          </div>

          {/* Monumental Expressive Numerals */}
          <div className={styles.clockDigitsStage}>
            <div className={styles.clockDigits} aria-live={draggingArc ? 'off' : 'polite'}>
              <span>{formatDisplayHour(activeTime.hours)}</span>
              <span className={styles.clockColon}>:</span>
              <span>{pad2(activeTime.mins)}</span>
              {!use24h && <span className={styles.clockMeridiem}>{meridiem}</span>}
            </div>
            <span className={styles.clockSeconds}>
              {isLive ? `:${pad2(nowDate.getSeconds())}` : `${offsetDeltaMin >= 0 ? '+' : ''}${Math.round(offsetDeltaMin / 60)}h shift`}
            </span>
          </div>

          {/* Interactive Draggable Celestial Arc */}
          <div className={styles.solarArcWrap}>
            <svg
              ref={arcRef}
              viewBox="0 0 400 84"
              className={styles.solarArcSvg}
              role="slider"
              tabIndex={0}
              aria-label={`Scrub solar time in ${activeCity.name}`}
              aria-valuemin={0}
              aria-valuemax={1439}
              aria-valuenow={activeTime.totalMins}
              aria-valuetext={`${pad2(activeTime.hours)}:${pad2(activeTime.mins)}`}
              onPointerDown={(e) => {
                if (e.button !== 0 || arcDragRef.current) return;
                const rect = e.currentTarget.getBoundingClientRect();
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // Ignore synthetic events without an active pointer.
                }
                arcDragRef.current = {
                  pointerId: e.pointerId,
                  left: rect.left,
                  width: rect.width,
                  pendingX: null,
                  rafId: 0,
                };
                setDraggingArc(true);
                applySolarArcX(e.clientX, rect.left, rect.width);
              }}
              onPointerMove={(e) => {
                const drag = arcDragRef.current;
                if (!drag || drag.pointerId !== e.pointerId) return;
                drag.pendingX = e.clientX;
                if (!drag.rafId) {
                  drag.rafId = requestAnimationFrame(() => {
                    const current = arcDragRef.current;
                    if (!current) return;
                    current.rafId = 0;
                    if (current.pendingX !== null) {
                      const nextX = current.pendingX;
                      current.pendingX = null;
                      applySolarArcX(nextX, current.left, current.width);
                    }
                  });
                }
              }}
              onPointerUp={(e) => {
                const drag = arcDragRef.current;
                if (drag && drag.pointerId === e.pointerId && drag.pendingX !== null) {
                  applySolarArcX(drag.pendingX, drag.left, drag.width);
                }
                endArcDrag(e.pointerId);
              }}
              onPointerCancel={(e) => endArcDrag(e.pointerId)}
              onLostPointerCapture={(e) => endArcDrag(e.pointerId)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setActiveCityTime(activeTime.totalMins + 15);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setActiveCityTime(activeTime.totalMins - 15);
                }
              }}
            >
              {/* Horizon hairline */}
              <line
                x1="20"
                y1="66"
                x2="380"
                y2="66"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="2"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              {/* Solar trajectory dome */}
              <path
                d="M 20 66 Q 200 -24 380 66"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.26"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Grab halo */}
              <circle
                cx={orbX}
                cy={orbY}
                r="22"
                fill={sky.orb}
                fillOpacity="0.26"
              />
              {/* Celestial sun / moon disc */}
              <circle
                cx={orbX}
                cy={orbY}
                r="13"
                fill={sky.orb}
                stroke={sky.fg}
                strokeWidth="2.5"
              />
            </svg>
            <div className={styles.solarArcMeta}>
              <span>00:00</span>
              <span>Drag orb to time-travel</span>
              <span>23:59</span>
            </div>
          </div>
        </div>

        {/* Tactile Rolling Time Picker & Scrubber Column */}
        <div className={styles.pickerPanel}>
          <div>
            <div
              style={{
                fontFamily: 'var(--mx-font-display)',
                fontSize: 18,
                fontWeight: 750,
                letterSpacing: '-0.025em',
                marginBottom: 14,
              }}
            >
              Tactile Time Dial
            </div>
            <div className={styles.pickerDrums}>
              <RollingPicker
                label="Hour"
                material="butter"
                loop
                items={HOUR_ITEMS}
                value={activeTime.hours}
                onValueChange={handleHourPick}
              />
              <RollingPicker
                label="Minute"
                material="pistachio"
                loop
                items={MIN_ITEMS}
                value={activeTime.mins}
                onValueChange={handleMinPick}
              />
            </div>
          </div>

          <LiquidRange
            label="Scrub 24h Day"
            min={0}
            max={1439}
            step={5}
            value={activeTime.totalMins}
            onValueChange={(v) => setActiveCityTime(v)}
            formatValue={(v) => `${pad2(Math.floor(v / 60))}:${pad2(v % 60)}`}
            formatThumb={(v) => `${pad2(Math.floor(v / 60))}h`}
            fillColor="var(--mx-palette-periwinkle)"
            ticks={13}
          />

          <div className={styles.presetRow} role="group" aria-label="Time of day presets">
            <StickerBadge material="peach" rotate={-2} onClick={() => setActiveCityTime(6 * 60 + 30)}>
              Dawn 06:30
            </StickerBadge>
            <StickerBadge material="butter" rotate={1.5} onClick={() => setActiveCityTime(12 * 60)}>
              Noon 12:00
            </StickerBadge>
            <StickerBadge material="tangerine" rotate={-1.5} onClick={() => setActiveCityTime(18 * 60 + 15)}>
              Golden 18:15
            </StickerBadge>
            <StickerBadge
              material="ink"
              rotate={2}
              onClick={() => {
                setNowDate(new Date());
                setIsLive(true);
                setOffsetDeltaMin(0);
              }}
            >
              Live Now ↺
            </StickerBadge>
          </div>
        </div>
      </div>

      {/* World Cities Color-Blocked Strip */}
      <div className={styles.cityStrip} role="group" aria-label="World cities">
        {WORLD_CITIES.map((city) => {
          const t = getMinutesInCity(effectiveUtcMin, city.offsetMinutes);
          const citySky = getSkyTheme(t.totalMins / 60);
          const selected = city.code === activeCity.code;
          const relDay =
            t.dayShift > activeTime.dayShift
              ? 'Tomorrow'
              : t.dayShift < activeTime.dayShift
                ? 'Yesterday'
                : 'Today';
          return (
            <button
              key={city.code}
              type="button"
              data-selected={selected ? 'true' : undefined}
              aria-pressed={selected}
              className={styles.cityTile}
              style={{ background: citySky.bg, color: citySky.fg }}
              onClick={() => setSelectedCode(city.code)}
            >
              <div className={styles.cityTileTop}>
                <span className={styles.cityTileCode}>{city.code}</span>
                <span
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: citySky.orb,
                  }}
                />
              </div>
              <div>
                <div className={styles.cityTileTime}>
                  {formatDisplayHour(t.hours)}:{pad2(t.mins)}
                </div>
                <div className={styles.cityTileName}>
                  {city.name} · {relDay}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
