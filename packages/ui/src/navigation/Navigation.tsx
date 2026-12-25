import * as React from 'react';
import { Menu } from '../menu/Menu';
import { cx } from '../utils/refs';
import styles from './Navigation.module.css';

/* ── VerticalTabs ── */
export interface VerticalTabItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface VerticalTabsProps {
  items: VerticalTabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  'aria-label'?: string;
  className?: string;
}

export function VerticalTabs({
  items,
  value,
  defaultValue,
  onValueChange,
  'aria-label': ariaLabel = 'Sections',
  className,
}: VerticalTabsProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.value ?? '');
  const active = isControlled ? value : inner;
  const currentItem = items.find((i) => i.value === active) ?? items[0];
  const baseId = React.useId();

  const select = (next: string) => {
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <div className={cx(styles.vtabs, className)}>
      <div role="tablist" aria-label={ariaLabel} aria-orientation="vertical" className={styles.vtabList}>
        {items.map((item) => {
          const selected = item.value === currentItem?.value;
          return (
            <button
              key={item.value}
              id={`${baseId}-tab-${item.value}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.value}`}
              disabled={item.disabled}
              onClick={() => select(item.value)}
              className={styles.vtabBtn}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      {currentItem && (
        <div
          id={`${baseId}-panel-${currentItem.value}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${currentItem.value}`}
          className={styles.vtabPanel}
        >
          {currentItem.content}
        </div>
      )}
    </div>
  );
}

/* ── NavigationBar ── */
export interface NavigationBarProps extends React.ComponentProps<'header'> {
  leading?: React.ReactNode;
  center?: React.ReactNode;
  trailing?: React.ReactNode;
}

export function NavigationBar({
  leading,
  center,
  trailing,
  className,
  children,
  ...rest
}: NavigationBarProps) {
  return (
    <header {...rest} className={cx(styles.navbar, className)}>
      {leading && <div className={styles.navbarSlot}>{leading}</div>}
      {center && <div className={styles.navbarSlot}>{center}</div>}
      {children}
      {trailing && <div className={styles.navbarSlot}>{trailing}</div>}
    </header>
  );
}

/* ── Sidebar & CollapsibleSidebar ── */
export interface SidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

export interface SidebarProps extends Omit<React.ComponentProps<'aside'>, 'onSelect'> {
  sections: SidebarSection[];
  activeId?: string;
  onSelect?: (id: string) => void;
  collapsed?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export function Sidebar({
  sections,
  activeId,
  onSelect,
  collapsed = false,
  header,
  footer,
  className,
  ...rest
}: SidebarProps) {
  return (
    <aside
      {...rest}
      data-collapsed={collapsed ? '' : undefined}
      className={cx(styles.sidebar, className)}
    >
      {header}
      <nav aria-label="Sidebar navigation" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
        {sections.map((section, si) => (
          <div key={section.title ?? si} className={styles.sidebarSection}>
            {section.title && !collapsed && <span className={styles.sidebarLabel}>{section.title}</span>}
            {section.items.map((item) => (
              <button
                key={item.id}
                type="button"
                data-active={activeId === item.id ? '' : undefined}
                aria-current={activeId === item.id ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
                onClick={() => onSelect?.(item.id)}
                className={styles.sidebarItem}
                style={collapsed ? { justifyContent: 'center', padding: 0 } : undefined}
              >
                {item.icon}
                {!collapsed && <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>}
                {!collapsed && item.badge}
              </button>
            ))}
          </div>
        ))}
      </nav>
      {footer}
    </aside>
  );
}

export function CollapsibleSidebar({
  defaultCollapsed = false,
  ...props
}: Omit<SidebarProps, 'collapsed'> & { defaultCollapsed?: boolean }) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  return (
    <Sidebar
      {...props}
      collapsed={collapsed}
      header={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', width: '100%' }}>
          {!collapsed && props.header}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            className={styles.pageBtn}
          >
            {collapsed ? '»' : '«'}
          </button>
        </div>
      }
    />
  );
}

/* ── Breadcrumbs ── */
export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}

export function Breadcrumbs({ items, separator = '/', className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={styles.breadcrumbs}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {isLast ? (
                <span aria-current="page" className={styles.crumbCurrent}>
                  {item.label}
                </span>
              ) : item.href ? (
                <a href={item.href} onClick={item.onClick} className={styles.crumbLink}>
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className={styles.crumbLink}
                  style={{ border: 0, background: 'transparent', font: 'inherit', cursor: 'pointer' }}
                >
                  {item.label}
                </button>
              )}
              {!isLast && (
                <span className={styles.crumbSep} aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ── Pagination ── */
export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  const pages: Array<number | 'ellipsis'> = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== 'ellipsis') {
      pages.push('ellipsis');
    }
  }

  return (
    <nav aria-label="Pagination" className={cx(styles.pagination, className)}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={styles.pageBtn}
      >
        ‹
      </button>
      {pages.map((item, idx) =>
        item === 'ellipsis' ? (
          <span key={`e-${idx}`} className={styles.crumbSep} aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            className={styles.pageBtn}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={styles.pageBtn}
      >
        ›
      </button>
    </nav>
  );
}

/* ── Stepper ── */
export interface StepperStep {
  title: string;
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  activeStep: number;
  onStepClick?: (index: number) => void;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function Stepper({
  steps,
  activeStep,
  onStepClick,
  orientation = 'horizontal',
  className,
}: StepperProps) {
  return (
    <ol
      aria-label="Progress steps"
      data-orientation={orientation}
      className={cx(styles.stepper, className)}
      style={{ margin: 0, padding: 0, listStyle: 'none' }}
    >
      {steps.map((step, idx) => {
        const state = idx < activeStep ? 'complete' : idx === activeStep ? 'active' : 'upcoming';
        return (
          <li key={step.title} className={styles.stepItem}>
            <button
              type="button"
              disabled={!onStepClick}
              aria-current={state === 'active' ? 'step' : undefined}
              onClick={() => onStepClick?.(idx)}
              className={styles.stepBtn}
            >
              <span data-state={state} className={styles.stepCircle}>
                {state === 'complete' ? '✓' : idx + 1}
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span style={{ fontSize: 13, fontWeight: 540, color: state === 'upcoming' ? 'var(--mx-color-text-muted)' : 'var(--mx-color-text)' }}>
                  {step.title}
                </span>
                {step.description && (
                  <span style={{ fontSize: 11, color: 'var(--mx-color-text-subtle)' }}>
                    {step.description}
                  </span>
                )}
              </span>
            </button>
            {idx < steps.length - 1 && orientation === 'horizontal' && (
              <span data-complete={idx < activeStep ? '' : undefined} className={styles.stepLine} aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ── Menubar ── */
export interface MenubarMenu {
  label: string;
  items: Array<
    | { type: 'separator' }
    | { type?: 'item'; label: string; shortcut?: string; tone?: 'default' | 'danger'; onSelect: () => void }
  >;
}

export interface MenubarProps {
  menus: MenubarMenu[];
  className?: string;
}

export function Menubar({ menus, className }: MenubarProps) {
  return (
    <div role="menubar" className={cx(styles.menubar, className)}>
      {menus.map((menu) => (
        <Menu.Root key={menu.label}>
          <Menu.Trigger className={styles.menubarTrigger}>{menu.label}</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="start" sideOffset={8}>
              <Menu.Popup>
                {menu.items.map((item, idx) =>
                  item.type === 'separator' ? (
                    <Menu.Separator key={`sep-${idx}`} />
                  ) : (
                    <Menu.Item key={item.label} tone={item.tone} shortcut={item.shortcut} onClick={item.onSelect}>
                      {item.label}
                    </Menu.Item>
                  ),
                )}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))}
    </div>
  );
}

export const DropdownMenu = Menu;
