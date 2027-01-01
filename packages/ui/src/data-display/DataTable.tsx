import * as React from 'react';
import { cx } from '../utils/refs';
import styles from './DataDisplay.module.css';

const NESTED_CONTROL_SELECTOR = [
  'button',
  'a',
  'input',
  'select',
  'textarea',
  'label',
  'summary',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
  '[role="button"]',
  '[role="link"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="combobox"]',
  '[role="menuitem"]',
  '[role="radio"]',
  '[role="slider"]',
  '[role="option"]',
  '[role="tab"]',
].join(', ');

export interface DataColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: 'start' | 'end';
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends { id: string | number }> {
  data: T[];
  columns: DataColumn<T>[];
  emptyText?: string;
  selectedId?: string | number | null;
  onRowClick?: (row: T) => void;
  /** Accessible name for the table or grid. */
  label?: string;
  caption?: React.ReactNode;
  className?: string;
}

function isNestedInteractive(target: EventTarget | null, current: EventTarget): boolean {
  const el = target as HTMLElement | null;
  if (!el || el === current || !(current instanceof Node)) return false;
  const match = el.closest(NESTED_CONTROL_SELECTOR);
  if (!match || match === current || !current.contains(match)) return false;
  if (match.getAttribute('role') === 'gridcell' || match.tagName === 'TD' || match.tagName === 'TH') {
    return false;
  }
  return true;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  emptyText = 'No records to display.',
  selectedId,
  onRowClick,
  label = 'Data table',
  caption,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ key: string; dir: 'asc' | 'desc' } | null>(null);
  const [focusedRowId, setFocusedRowId] = React.useState<string | number | null>(null);
  const [focusedColIndex, setFocusedColIndex] = React.useState(0);
  const cellRefs = React.useRef<Map<string, HTMLTableCellElement>>(new Map());

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    return [...data].sort((a, b) => {
      const av = a[sort.key as keyof T];
      const bv = b[sort.key as keyof T];
      if (av === bv) return 0;
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''));
      return sort.dir === 'asc' ? cmp : -cmp;
    });
  }, [data, sort]);

  const toggleSort = (key: string) => {
    setSort((prev) =>
      prev?.key === key
        ? prev.dir === 'asc'
          ? { key, dir: 'desc' }
          : null
        : { key, dir: 'asc' },
    );
  };

  const isSelectable = selectedId !== undefined;
  const keyboardEnabled = Boolean(onRowClick) || isSelectable;
  const activeRowId =
    focusedRowId !== null && sorted.some((r) => r.id === focusedRowId)
      ? focusedRowId
      : selectedId !== null && selectedId !== undefined && sorted.some((r) => r.id === selectedId)
        ? selectedId
        : sorted[0]?.id ?? null;
  const activeColIndex = Math.max(0, Math.min(columns.length - 1, focusedColIndex));

  const cellKey = (rowId: string | number, colIndex: number) => `${rowId}:${colIndex}`;

  const focusCellAt = (rowIndex: number, colIndex: number) => {
    const nextRow = sorted[Math.max(0, Math.min(sorted.length - 1, rowIndex))];
    if (!nextRow) return;
    const nextCol = Math.max(0, Math.min(columns.length - 1, colIndex));
    setFocusedRowId(nextRow.id);
    setFocusedColIndex(nextCol);
    const key = cellKey(nextRow.id, nextCol);
    const focus = () => cellRefs.current.get(key)?.focus();
    if (cellRefs.current.get(key)) focus();
    else requestAnimationFrame(focus);
  };

  return (
    <div className={cx(styles.tableWrap, className)}>
      <table
        className={styles.table}
        role={keyboardEnabled ? 'grid' : undefined}
        aria-label={caption ? undefined : label}
      >
        {caption ? <caption className={styles.caption}>{caption}</caption> : null}
        <thead>
          <tr role={keyboardEnabled ? 'row' : undefined}>
            {columns.map((col) => {
              const activeSort = sort?.key === col.key ? sort.dir : undefined;
              const sortLabel =
                activeSort === 'asc'
                  ? `${col.header}, sorted ascending`
                  : activeSort === 'desc'
                    ? `${col.header}, sorted descending`
                    : `${col.header}, not sorted`;
              return (
                <th
                  key={col.key}
                  role={keyboardEnabled ? 'columnheader' : undefined}
                  className={styles.th}
                  style={{ textAlign: col.align ?? 'start' }}
                  aria-sort={
                    activeSort === 'asc'
                      ? 'ascending'
                      : activeSort === 'desc'
                        ? 'descending'
                        : col.sortable
                          ? 'none'
                          : undefined
                  }
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className={styles.sortBtn}
                      aria-label={sortLabel}
                    >
                      <span>{col.header}</span>
                      <span aria-hidden="true">
                        {activeSort === 'asc' ? '↑' : activeSort === 'desc' ? '↓' : '↕'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr role={keyboardEnabled ? 'row' : undefined}>
              <td
                role={keyboardEnabled ? 'gridcell' : undefined}
                colSpan={columns.length}
                className={styles.td}
                style={{ textAlign: 'center', color: 'var(--mx-color-text-subtle)', padding: 24 }}
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row, rowIndex) => (
              <tr
                key={row.id}
                role={keyboardEnabled ? 'row' : undefined}
                aria-selected={isSelectable ? selectedId === row.id : undefined}
                data-selected={selectedId === row.id ? '' : undefined}
                data-interactive={onRowClick ? '' : undefined}
                onClick={
                  onRowClick
                    ? (e) => {
                        if (isNestedInteractive(e.target, e.currentTarget)) return;
                        const cell = (e.target as HTMLElement | null)?.closest('td');
                        const colIndex = cell ? Array.from(e.currentTarget.children).indexOf(cell) : 0;
                        setFocusedRowId(row.id);
                        setFocusedColIndex(Math.max(0, colIndex));
                        onRowClick(row);
                      }
                    : undefined
                }
                style={onRowClick ? { cursor: 'pointer' } : undefined}
                className={styles.tr}
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={col.key}
                    ref={(el) => {
                      const key = cellKey(row.id, colIndex);
                      if (el) cellRefs.current.set(key, el);
                      else cellRefs.current.delete(key);
                    }}
                    role={keyboardEnabled ? 'gridcell' : undefined}
                    tabIndex={
                      keyboardEnabled
                        ? row.id === activeRowId && colIndex === activeColIndex
                          ? 0
                          : -1
                        : undefined
                    }
                    onFocus={
                      keyboardEnabled
                        ? () => {
                            setFocusedRowId(row.id);
                            setFocusedColIndex(colIndex);
                          }
                        : undefined
                    }
                    onKeyDown={
                      keyboardEnabled
                        ? (e) => {
                            if (e.target !== e.currentTarget) return;
                            if ((e.key === 'Enter' || e.key === ' ') && onRowClick) {
                              e.preventDefault();
                              onRowClick(row);
                            } else if (e.key === 'ArrowRight' && !e.altKey && !e.metaKey && !e.ctrlKey) {
                              e.preventDefault();
                              focusCellAt(rowIndex, colIndex + 1);
                            } else if (e.key === 'ArrowLeft' && !e.altKey && !e.metaKey && !e.ctrlKey) {
                              e.preventDefault();
                              focusCellAt(rowIndex, colIndex - 1);
                            } else if (e.key === 'ArrowDown' && !e.altKey && !e.metaKey && !e.ctrlKey) {
                              e.preventDefault();
                              focusCellAt(rowIndex + 1, colIndex);
                            } else if (e.key === 'ArrowUp' && !e.altKey && !e.metaKey && !e.ctrlKey) {
                              e.preventDefault();
                              focusCellAt(rowIndex - 1, colIndex);
                            } else if (e.key === 'Home') {
                              e.preventDefault();
                              if (e.ctrlKey || e.metaKey) focusCellAt(0, 0);
                              else focusCellAt(rowIndex, 0);
                            } else if (e.key === 'End') {
                              e.preventDefault();
                              if (e.ctrlKey || e.metaKey) focusCellAt(sorted.length - 1, columns.length - 1);
                              else focusCellAt(rowIndex, columns.length - 1);
                            }
                          }
                        : undefined
                    }
                    className={styles.td}
                    style={{ textAlign: col.align ?? 'start' }}
                  >
                    {col.render ? col.render(row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export const SortableTable = DataTable;
