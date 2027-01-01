import * as React from 'react';
import { Popover } from '../popover/Popover';
import { Tag } from '../primitives/Primitives';
import { Button } from '../button/Button';
import { cx } from '../utils/refs';
import styles from './Pickers.module.css';

/* ── TagInput ── */
export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

export function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  placeholder = 'Add tag and press Enter…',
  maxTags,
  disabled,
  'aria-label': ariaLabel = 'Tags',
  className,
}: TagInputProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const tags = isControlled ? value : inner;
  const [draft, setDraft] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  const commit = (next: string[]) => {
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (tags.includes(clean)) {
      setDraft('');
      return;
    }
    if (maxTags !== undefined && tags.length >= maxTags) return;
    commit([...tags, clean]);
    setDraft('');
  };

  return (
    <div
      className={cx(styles.tagBox, className)}
      onClick={() => inputRef.current?.focus()}
    >
      {tags.map((tag) => (
        <Tag
          key={tag}
          tone="accent"
          onRemove={disabled ? undefined : () => commit(tags.filter((t) => t !== tag))}
          removeLabel={`Remove ${tag}`}
        >
          {tag}
        </Tag>
      ))}
      <input
        ref={inputRef}
        type="text"
        disabled={disabled}
        aria-label={ariaLabel}
        value={draft}
        placeholder={tags.length === 0 ? placeholder : ''}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addTag(draft);
          } else if (e.key === 'Backspace' && !draft && tags.length > 0) {
            commit(tags.slice(0, -1));
          }
        }}
        onBlur={() => addTag(draft)}
        className={styles.tagInlineInput}
      />
    </div>
  );
}

/* ── MultiSelect ── */
export interface MultiSelectOption {
  value: string;
  label: string;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  'aria-label'?: string;
  className?: string;
}

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = 'Select items…',
  'aria-label': ariaLabel = 'Multi-select',
  className,
}: MultiSelectProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const selected = isControlled ? value : inner;
  const [query, setQuery] = React.useState('');

  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));

  const toggle = (val: string) => {
    const next = selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val];
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <Popover.Root>
      <Popover.Trigger
        render={
          <button type="button" aria-label={ariaLabel} className={cx(styles.pickerTrigger, className)} style={{ width: '100%', borderRadius: 'var(--mx-radius-md)', padding: '6px 12px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
              {selected.length === 0 ? (
                <span style={{ color: 'var(--mx-color-text-subtle)' }}>{placeholder}</span>
              ) : (
                selected.map((val) => {
                  const opt = options.find((o) => o.value === val);
                  return (
                    <Tag key={val} size="sm" tone="accent">
                      {opt?.label ?? val}
                    </Tag>
                  );
                })
              )}
            </span>
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </button>
        }
      />
      <Popover.Portal>
        <Popover.Positioner sideOffset={10} align="start">
          <Popover.Popup style={{ width: 260 }}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter options…"
              aria-label="Filter options"
              className={styles.hexInput}
              style={{ width: '100%', fontFamily: 'var(--mx-font-sans)', marginBottom: 8 }}
            />
            <div className={styles.dropdownList} role="listbox" aria-multiselectable="true">
              {filtered.map((opt) => {
                const isSel = selected.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSel}
                    data-selected={isSel ? '' : undefined}
                    onClick={() => toggle(opt.value)}
                    className={styles.dropdownOption}
                  >
                    <span>{opt.label}</span>
                    {isSel && (
                      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 8.5l3 3 6-6.5" />
                      </svg>
                    )}
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <span style={{ padding: 10, fontSize: 13, color: 'var(--mx-color-text-subtle)' }}>
                  No matches
                </span>
              )}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ── Autocomplete ── */
export interface AutocompleteProps {
  options: string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  'aria-label'?: string;
  className?: string;
}

export function Autocomplete({
  options,
  value,
  defaultValue = '',
  onValueChange,
  placeholder = 'Type to search…',
  'aria-label': ariaLabel = 'Autocomplete',
  className,
}: AutocompleteProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const current = isControlled ? value : inner;
  const [open, setOpen] = React.useState(false);
  const [hi, setHi] = React.useState(0);
  const listId = React.useId();

  const matches = options.filter((o) => o.toLowerCase().includes(current.toLowerCase())).slice(0, 8);

  const setVal = (next: string) => {
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <div style={{ position: 'relative' }} className={className}>
      <input
        type="text"
        role="combobox"
        aria-expanded={open && matches.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={current}
        className={styles.hexInput}
        style={{ width: '100%', height: 'var(--mx-size-control)', borderRadius: 'var(--mx-radius-md)', fontFamily: 'var(--mx-font-sans)', padding: '0 14px' }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 140)}
        onChange={(e) => {
          setVal(e.target.value);
          setOpen(true);
          setHi(0);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
            setHi((h) => Math.min(matches.length - 1, h + 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHi((h) => Math.max(0, h - 1));
          } else if (e.key === 'Enter' && open && matches[hi]) {
            e.preventDefault();
            setVal(matches[hi]);
            setOpen(false);
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
      />
      {open && matches.length > 0 && (
        <div
          id={listId}
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            zIndex: 'var(--mx-z-popover)',
            padding: 6,
            borderRadius: 'var(--mx-radius-md)',
            background: 'var(--mx-color-surface)',
            boxShadow: 'var(--mx-elevation-3)',
          }}
        >
          {matches.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              role="option"
              aria-selected={opt === current}
              data-highlighted={idx === hi ? '' : undefined}
              data-selected={opt === current ? '' : undefined}
              onMouseDown={(e) => {
                e.preventDefault();
                setVal(opt);
                setOpen(false);
              }}
              className={styles.dropdownOption}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Rating ── */
export interface RatingProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  readOnly?: boolean;
  'aria-label'?: string;
  className?: string;
}

export function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  'aria-label': ariaLabel = 'Rating',
  className,
}: RatingProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const current = isControlled ? value : inner;
  const [hover, setHover] = React.useState<number | null>(null);
  const shown = hover ?? current;

  const pick = (v: number) => {
    if (readOnly) return;
    if (!isControlled) setInner(v);
    onValueChange?.(v);
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cx(styles.rating, className)}
      onPointerLeave={() => setHover(null)}
    >
      {Array.from({ length: max }, (_, idx) => {
        const star = idx + 1;
        const filled = star <= shown;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={star === current}
            aria-label={`${star} out of ${max} stars`}
            disabled={readOnly}
            data-filled={filled ? '' : undefined}
            className={styles.starBtn}
            onPointerEnter={() => !readOnly && setHover(star)}
            onClick={() => pick(star)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                pick(Math.min(max, current + 1));
              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                pick(Math.max(1, current - 1));
              }
            }}
          >
            <svg viewBox="0 0 20 20" width="20" height="20" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2.6l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7L10 2.6z" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

/* ── ColorPicker ── */
const DEFAULT_SWATCHES = ['#73c6f5', '#8b95ff', '#5dd8a8', '#f2be5c', '#f4726b', '#f582a7', '#b794f6'];

function hslToHex(h: number, s = 78, l = 66): string {
  const lNorm = l / 100;
  const a = (s * Math.min(lNorm, 1 - lNorm)) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (hex: string) => void;
  swatches?: string[];
  className?: string;
}

export function ColorPicker({
  value,
  defaultValue = '#73c6f5',
  onValueChange,
  swatches = DEFAULT_SWATCHES,
  className,
}: ColorPickerProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const current = isControlled ? value : inner;
  const [hue, setHue] = React.useState(202);

  const commit = (hex: string) => {
    if (!isControlled) setInner(hex);
    onValueChange?.(hex);
  };

  return (
    <div className={cx(styles.colorPicker, className)}>
      <div className={styles.colorPreviewRow}>
        <span className={styles.colorWell} style={{ backgroundColor: current }} aria-hidden="true" />
        <input
          type="text"
          aria-label="Hex color"
          value={current}
          onChange={(e) => commit(e.target.value)}
          className={styles.hexInput}
        />
      </div>
      <input
        type="range"
        min={0}
        max={359}
        value={hue}
        aria-label="Hue"
        onChange={(e) => {
          const nextHue = Number(e.target.value);
          setHue(nextHue);
          commit(hslToHex(nextHue));
        }}
        className={styles.hueTrack}
      />
      <div className={styles.swatchGrid} role="group" aria-label="Color presets">
        {swatches.map((hex) => (
          <button
            key={hex}
            type="button"
            aria-label={`Select color ${hex}`}
            aria-pressed={current.toLowerCase() === hex.toLowerCase()}
            onClick={() => commit(hex)}
            className={styles.swatchBtn}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Calendar ── */
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function sameDay(a: Date | null | undefined, b: Date | null | undefined): boolean {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export interface CalendarProps {
  value?: Date | null;
  range?: [Date | null, Date | null];
  onSelect?: (date: Date) => void;
  className?: string;
}

export function Calendar({ value, range, onSelect, className }: CalendarProps) {
  const today = React.useMemo(() => new Date(), []);
  const anchor = value ?? range?.[0] ?? today;
  const [viewYear, setViewYear] = React.useState(anchor.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(anchor.getMonth());
  const [focusedDate, setFocusedDate] = React.useState<Date>(
    () => new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate()),
  );
  const cellRefs = React.useRef<Map<string, HTMLButtonElement>>(new Map());
  const pendingFocusKey = React.useRef<string | null>(null);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

  const cells: Array<{ date: Date; outside: boolean }> = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: new Date(viewYear, viewMonth - 1, prevMonthDays - i), outside: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(viewYear, viewMonth, d), outside: false });
  }
  while (cells.length < 42) {
    const nextDay = cells.length - firstDay - daysInMonth + 1;
    cells.push({ date: new Date(viewYear, viewMonth + 1, nextDay), outside: true });
  }

  const weeks: Array<Array<{ date: Date; outside: boolean }>> = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  // Pick a single roving tab stop visible in the grid.
  const focusedKey = React.useMemo(() => {
    const visibleKeys = new Set(cells.map((c) => dateKey(c.date)));
    const candidate = dateKey(focusedDate);
    if (visibleKeys.has(candidate)) return candidate;
    if (value && visibleKeys.has(dateKey(value))) return dateKey(value);
    if (sameDay(today, new Date(viewYear, viewMonth, today.getDate())) && visibleKeys.has(dateKey(today))) {
      return dateKey(today);
    }
    return dateKey(new Date(viewYear, viewMonth, 1));
  }, [cells, focusedDate, value, today, viewYear, viewMonth]);

  React.useLayoutEffect(() => {
    const target = pendingFocusKey.current;
    if (!target) return;
    const btn = cellRefs.current.get(target);
    if (btn) {
      pendingFocusKey.current = null;
      btn.focus();
    }
  });

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
    setFocusedDate(d);
  };

  const moveFocusTo = (target: Date) => {
    const normalized = new Date(target.getFullYear(), target.getMonth(), target.getDate());
    const key = dateKey(normalized);
    setFocusedDate(normalized);
    if (normalized.getFullYear() !== viewYear || normalized.getMonth() !== viewMonth) {
      pendingFocusKey.current = key;
      setViewYear(normalized.getFullYear());
      setViewMonth(normalized.getMonth());
    } else {
      cellRefs.current.get(key)?.focus();
    }
  };

  const handleDayKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, date: Date) => {
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        moveFocusTo(new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1));
        break;
      case 'ArrowRight':
        e.preventDefault();
        moveFocusTo(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        moveFocusTo(new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7));
        break;
      case 'ArrowDown':
        e.preventDefault();
        moveFocusTo(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7));
        break;
      case 'Home':
        e.preventDefault();
        moveFocusTo(new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay()));
        break;
      case 'End':
        e.preventDefault();
        moveFocusTo(new Date(date.getFullYear(), date.getMonth(), date.getDate() + (6 - date.getDay())));
        break;
      case 'PageUp': {
        e.preventDefault();
        const yearDelta = e.shiftKey ? -1 : 0;
        const monthDelta = e.shiftKey ? 0 : -1;
        const maxDay = new Date(date.getFullYear() + yearDelta, date.getMonth() + monthDelta + 1, 0).getDate();
        moveFocusTo(new Date(date.getFullYear() + yearDelta, date.getMonth() + monthDelta, Math.min(date.getDate(), maxDay)));
        break;
      }
      case 'PageDown': {
        e.preventDefault();
        const yearDelta = e.shiftKey ? 1 : 0;
        const monthDelta = e.shiftKey ? 0 : 1;
        const maxDay = new Date(date.getFullYear() + yearDelta, date.getMonth() + monthDelta + 1, 0).getDate();
        moveFocusTo(new Date(date.getFullYear() + yearDelta, date.getMonth() + monthDelta, Math.min(date.getDate(), maxDay)));
        break;
      }
    }
  };

  return (
    <div className={cx(styles.calendar, className)} role="group" aria-label="Calendar">
      <div className={styles.calHeader}>
        <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month" className={styles.calNavBtn}>
          ‹
        </button>
        <span className={styles.calMonth} aria-live="polite">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month" className={styles.calNavBtn}>
          ›
        </button>
      </div>
      <div className={styles.calGrid} role="grid" aria-label={`${MONTHS[viewMonth]} ${viewYear}`}>
        <div className={styles.calRow} role="row">
          {WEEKDAYS.map((w, idx) => (
            <span key={w} role="columnheader" aria-label={WEEKDAY_NAMES[idx]} className={styles.calWeekday}>
              {w}
            </span>
          ))}
        </div>
        {weeks.map((week, weekIdx) => (
          <div key={weekIdx} className={styles.calRow} role="row">
            {week.map(({ date, outside }) => {
              const key = dateKey(date);
              const isToday = sameDay(date, today);
              const isSelected =
                sameDay(date, value) || sameDay(date, range?.[0]) || sameDay(date, range?.[1]);
              const inRange =
                range?.[0] &&
                range?.[1] &&
                date.getTime() > range[0].getTime() &&
                date.getTime() < range[1].getTime();
              const isTabStop = key === focusedKey;
              const fullLabel = `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}${isToday ? ' (today)' : ''}`;
              return (
                <div key={key} role="gridcell" aria-selected={isSelected} className={styles.calCell}>
                  <button
                    ref={(el) => {
                      if (el) cellRefs.current.set(key, el);
                      else cellRefs.current.delete(key);
                    }}
                    type="button"
                    tabIndex={isTabStop ? 0 : -1}
                    aria-label={fullLabel}
                    aria-current={isToday ? 'date' : undefined}
                    data-outside={outside ? '' : undefined}
                    data-today={isToday ? '' : undefined}
                    data-selected={isSelected ? '' : undefined}
                    data-in-range={inRange ? '' : undefined}
                    onFocus={() => setFocusedDate(date)}
                    onKeyDown={(e) => handleDayKeyDown(e, date)}
                    onClick={() => {
                      setFocusedDate(date);
                      if (outside) {
                        setViewYear(date.getFullYear());
                        setViewMonth(date.getMonth());
                      }
                      onSelect?.(date);
                    }}
                    className={styles.calDay}
                  >
                    {date.getDate()}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── DatePicker ── */
function formatDate(d: Date | null): string {
  if (!d) return '';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
}

export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder = 'Pick a date',
  className,
}: DatePickerProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<Date | null>(defaultValue);
  const current = isControlled ? value : inner;
  const [open, setOpen] = React.useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        render={
          <button type="button" className={cx(styles.pickerTrigger, className)}>
            <span>{current ? formatDate(current) : placeholder}</span>
            <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="3.5" width="13" height="12" rx="2.5" />
              <path d="M6 2v3M12 2v3M2.5 7.5h13" />
            </svg>
          </button>
        }
      />
      <Popover.Portal>
        <Popover.Positioner sideOffset={10}>
          <Popover.Popup>
            <Calendar
              value={current}
              onSelect={(d) => {
                if (!isControlled) setInner(d);
                onValueChange?.(d);
                setOpen(false);
              }}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ── DateRangePicker ── */
export interface DateRangePickerProps {
  value?: [Date | null, Date | null];
  defaultValue?: [Date | null, Date | null];
  onValueChange?: (range: [Date | null, Date | null]) => void;
  placeholder?: string;
  className?: string;
}

export function DateRangePicker({
  value,
  defaultValue = [null, null],
  onValueChange,
  placeholder = 'Select date range',
  className,
}: DateRangePickerProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<[Date | null, Date | null]>(defaultValue);
  const current = isControlled ? value : inner;

  const handleSelect = (d: Date) => {
    let next: [Date | null, Date | null];
    if (!current[0] || (current[0] && current[1])) {
      next = [d, null];
    } else if (d.getTime() < current[0].getTime()) {
      next = [d, current[0]];
    } else {
      next = [current[0], d];
    }
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  const label = current[0]
    ? current[1]
      ? `${formatDate(current[0])} – ${formatDate(current[1])}`
      : `${formatDate(current[0])} – …`
    : placeholder;

  return (
    <Popover.Root>
      <Popover.Trigger
        render={
          <button type="button" className={cx(styles.pickerTrigger, className)}>
            <span>{label}</span>
            <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="3.5" width="13" height="12" rx="2.5" />
              <path d="M6 2v3M12 2v3M2.5 7.5h13" />
            </svg>
          </button>
        }
      />
      <Popover.Portal>
        <Popover.Positioner sideOffset={10}>
          <Popover.Popup>
            <Calendar range={current} onSelect={handleSelect} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ── TimePicker ── */
export interface TimePickerProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (time: string) => void;
  className?: string;
}

export function TimePicker({
  value,
  defaultValue = '09:30',
  onValueChange,
  className,
}: TimePickerProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const current = isControlled ? value : inner;
  const [hh, mm] = current.split(':');

  const commit = (h: string, m: string) => {
    const next = `${h}:${m}`;
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <Popover.Root>
      <Popover.Trigger
        render={
          <button type="button" className={cx(styles.pickerTrigger, className)} style={{ minWidth: 132 }}>
            <span>{current}</span>
            <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="9" r="6.5" />
              <path d="M9 5.5V9l2.5 1.5" />
            </svg>
          </button>
        }
      />
      <Popover.Portal>
        <Popover.Positioner sideOffset={10}>
          <Popover.Popup>
            <div className={styles.timeGrid}>
              <div className={styles.timeCol} role="listbox" aria-label="Hours">
                {Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0')).map((h) => (
                  <button
                    key={h}
                    type="button"
                    role="option"
                    aria-selected={h === hh}
                    data-selected={h === hh ? '' : undefined}
                    onClick={() => commit(h, mm ?? '00')}
                    className={styles.dropdownOption}
                  >
                    {h}h
                  </button>
                ))}
              </div>
              <div className={styles.timeCol} role="listbox" aria-label="Minutes">
                {['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="option"
                    aria-selected={m === mm}
                    data-selected={m === mm ? '' : undefined}
                    onClick={() => commit(hh ?? '09', m)}
                    className={styles.dropdownOption}
                  >
                    :{m}
                  </button>
                ))}
              </div>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ── Dropzone & FileUpload ── */
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export interface DropzoneProps {
  accept?: string;
  multiple?: boolean;
  onFilesChange?: (files: File[]) => void;
  title?: string;
  description?: string;
  className?: string;
}

export function Dropzone({
  accept,
  multiple = true,
  onFilesChange,
  title = 'Drop files here or click to browse',
  description = 'PNG, JPG, PDF up to 10 MB',
  className,
}: DropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);

  const handleFiles = (list: FileList | null) => {
    if (!list?.length) return;
    const next = multiple ? [...files, ...Array.from(list)] : [list[0]];
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div className={className}>
      <div
        role="button"
        tabIndex={0}
        data-dragging={dragging ? '' : undefined}
        className={styles.dropzone}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" />
          <path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
        </svg>
        <span style={{ fontSize: 14, fontWeight: 540, color: 'var(--mx-color-text)' }}>{title}</span>
        <span style={{ fontSize: 12 }}>{description}</span>
      </div>

      {files.length > 0 && (
        <div className={styles.fileList}>
          {files.map((file, idx) => (
            <div key={`${file.name}-${idx}`} className={styles.fileRow}>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className={styles.fileSize}>{formatBytes(file.size)}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const next = files.filter((_, i) => i !== idx);
                    setFiles(next);
                    onFilesChange?.(next);
                  }}
                >
                  Remove
                </Button>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  label?: string;
  onFilesChange?: (files: File[]) => void;
  className?: string;
}

export function FileUpload({
  accept,
  multiple,
  label = 'Upload file',
  onFilesChange,
  className,
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  return (
    <span className={className}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(e) => {
          if (e.target.files) onFilesChange?.(Array.from(e.target.files));
        }}
      />
      <Button variant="outline" onClick={() => inputRef.current?.click()}>
        {label}
      </Button>
    </span>
  );
}
