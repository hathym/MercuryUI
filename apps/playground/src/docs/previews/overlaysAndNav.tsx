import * as React from 'react';
import {
  Accordion,
  ActionSheet,
  AlertDialog,
  BottomSheet,
  Breadcrumbs,
  Button,
  Collapsible,
  CollapsibleSidebar,
  CommandPalette,
  ContextMenu,
  Dialog,
  Dock,
  Drawer,
  FullscreenDialog,
  HoverCard,
  Menu,
  Menubar,
  NavigationBar,
  Pagination,
  Popover,
  SegmentedControl,
  Sidebar,
  SpeedDial,
  Stepper,
  Tabs,
  Tooltip,
  TooltipBar,
  VerticalTabs,
} from '@mercuryui/ui';
import { PREVIEW_ICONS, PreviewNote, type PreviewRegistry } from './shared';

function PopoverPreview() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="neutral">Open Popover</Button>} />
      <Popover.Portal>
        <Popover.Positioner side="bottom" sideOffset={10}>
          <Popover.Popup>
            <Popover.Title>Origin-aware morph</Popover.Title>
            <Popover.Description>
              Expands from its trigger with cached geometry and ink contrast.
            </Popover.Description>
            <div style={{ marginTop: 12 }}>
              <Popover.Close render={<Button size="sm" variant="accent">Got it</Button>} />
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function DialogPreview() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="neutral">Open Dialog</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Publish v0.3.0</Dialog.Title>
          <Dialog.Description>
            Centered dialog on desktop; swipeable sheet on mobile viewports.
          </Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button size="sm" variant="ghost">Cancel</Button>} />
            <Dialog.Close render={<Button size="sm" variant="accent">Publish</Button>} />
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function AlertDialogPreview() {
  const [status, setStatus] = React.useState('');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <AlertDialog.Root>
        <AlertDialog.Trigger render={<Button variant="destructive">Revoke token</Button>} />
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup>
            <AlertDialog.Title>Revoke API token?</AlertDialog.Title>
            <AlertDialog.Description>
              Active workers using this key will lose access immediately.
            </AlertDialog.Description>
            <AlertDialog.Actions>
              <AlertDialog.Close render={<Button size="sm" variant="ghost">Cancel</Button>} />
              <AlertDialog.Close
                render={
                  <Button size="sm" variant="destructive" onClick={() => setStatus('Token revoked')}>
                    Revoke
                  </Button>
                }
              />
            </AlertDialog.Actions>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
      {status && <PreviewNote>{status}</PreviewNote>}
    </div>
  );
}

function MenuPreview() {
  const [picked, setPicked] = React.useState('Select an item');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Menu.Root>
        <Menu.Trigger render={<Button variant="neutral">Actions ▾</Button>} />
        <Menu.Portal>
          <Menu.Positioner side="bottom" sideOffset={10}>
            <Menu.Popup>
              <Menu.Header title="Document" />
              <Menu.Item onClick={() => setPicked('Duplicated')}>Duplicate</Menu.Item>
              <Menu.Item onClick={() => setPicked('Exported PDF')}>Export PDF</Menu.Item>
              <Menu.Separator />
              <Menu.Item tone="danger" onClick={() => setPicked('Archived')}>Archive</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <PreviewNote>{picked}</PreviewNote>
    </div>
  );
}

function ContextMenuPreview() {
  const [picked, setPicked] = React.useState('Right-click the surface');
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        render={
          <div
            style={{
              padding: '20px 24px',
              borderRadius: 'var(--mx-radius-lg)',
              border: '1.5px dashed var(--mx-color-rim-strong)',
              background: 'var(--mx-color-surface)',
              cursor: 'context-menu',
              userSelect: 'none',
            }}
          >
            {picked}
          </div>
        }
      />
      <ContextMenu.Portal>
        <ContextMenu.Positioner>
          <ContextMenu.Popup>
            <ContextMenu.Item onClick={() => setPicked('Copied link')}>Copy link</ContextMenu.Item>
            <ContextMenu.Item onClick={() => setPicked('Pinned to board')}>Pin to board</ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.Item tone="danger" onClick={() => setPicked('Deleted')}>Delete</ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

function TooltipBarPreview() {
  const [last, setLast] = React.useState('Hover or focus an icon');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <TooltipBar
        items={[
          { id: 'reply', label: 'Reply', icon: PREVIEW_ICONS.reply, onClick: () => setLast('Reply clicked') },
          { id: 'bookmark', label: 'Bookmark', icon: PREVIEW_ICONS.bookmark, onClick: () => setLast('Bookmarked') },
          { id: 'share', label: 'Share', icon: PREVIEW_ICONS.share, onClick: () => setLast('Shared') },
        ]}
      />
      <PreviewNote>{last}</PreviewNote>
    </div>
  );
}

function TooltipPreview() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Tooltip content="Press ⌘K to jump anywhere">
        <Button size="sm" variant="neutral">Hover or focus me</Button>
      </Tooltip>
      <Tooltip content="Synced 2s ago" side="bottom">
        <Button size="sm" variant="outline">Bottom tooltip</Button>
      </Tooltip>
    </div>
  );
}

function HoverCardPreview() {
  return (
    <HoverCard trigger={<Button size="sm" variant="neutral">@mercuryui</Button>}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <strong style={{ fontSize: 14 }}>Mercury Design System</strong>
        <span style={{ fontSize: 12.5, opacity: 0.78 }}>
          Tactile React components built on Base UI with interruptible springs.
        </span>
      </div>
    </HoverCard>
  );
}

function CommandPalettePreview() {
  const [open, setOpen] = React.useState(false);
  const [picked, setPicked] = React.useState('');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="neutral" onClick={() => setOpen(true)}>Open Command Palette</Button>
      {picked && <PreviewNote>Ran: {picked}</PreviewNote>}
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        items={[
          { id: 'new', label: 'New Prototype', group: 'Actions', shortcut: 'N', onSelect: () => { setPicked('New Prototype'); setOpen(false); } },
          { id: 'theme', label: 'Toggle Theme', group: 'Preferences', shortcut: 'T', onSelect: () => { setPicked('Toggle Theme'); setOpen(false); } },
          { id: 'docs', label: 'Open API Reference', group: 'Navigation', shortcut: 'D', onSelect: () => { setPicked('Open API Reference'); setOpen(false); } },
        ]}
      />
    </div>
  );
}

function DrawerPreview() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="neutral" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer open={open} onOpenChange={setOpen} title="Inspector" side="right">
        <p style={{ margin: 0, fontSize: 14, color: 'var(--mx-color-text-muted)' }}>
          Slide-over drawer with modal focus trapping, background inertness, and Escape dismissal.
        </p>
      </Drawer>
    </>
  );
}

function BottomSheetPreview() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="neutral" onClick={() => setOpen(true)}>Open BottomSheet</Button>
      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        title="Quick Share"
        description="Drag anywhere on the sheet to snap or dismiss."
        snapPoints={[0.45, 0.85]}
      >
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button size="sm" variant="accent" onClick={() => setOpen(false)}>Copy link</Button>
          <Button size="sm" variant="neutral" onClick={() => setOpen(false)}>Export PNG</Button>
        </div>
      </BottomSheet>
    </>
  );
}

function ActionSheetPreview() {
  const [open, setOpen] = React.useState(false);
  const [last, setLast] = React.useState('');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="neutral" onClick={() => setOpen(true)}>Open ActionSheet</Button>
      {last && <PreviewNote>{last}</PreviewNote>}
      <ActionSheet
        open={open}
        onOpenChange={setOpen}
        title="Export options"
        actions={[
          { id: 'svg', label: 'Export SVG', onSelect: () => { setLast('Exported SVG'); setOpen(false); } },
          { id: 'png', label: 'Export 2× PNG', onSelect: () => { setLast('Exported PNG'); setOpen(false); } },
          { id: 'del', label: 'Delete draft', tone: 'danger', onSelect: () => { setLast('Deleted draft'); setOpen(false); } },
        ]}
      />
    </div>
  );
}

function FullscreenDialogPreview() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="neutral" onClick={() => setOpen(true)}>Open FullscreenDialog</Button>
      <FullscreenDialog open={open} onOpenChange={setOpen} title="Canvas Studio">
        <p style={{ margin: 0, color: 'var(--mx-color-text-muted)' }}>
          Full-viewport workspace modal with focus management and Escape dismissal.
        </p>
      </FullscreenDialog>
    </>
  );
}

function SpeedDialPreview() {
  const [last, setLast] = React.useState('Tap + to fan actions');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, minHeight: 72 }}>
      <SpeedDial
        actions={[
          { id: 'edit', label: 'New note', icon: PREVIEW_ICONS.edit, onClick: () => setLast('New note') },
          { id: 'share', label: 'Share', icon: PREVIEW_ICONS.share, onClick: () => setLast('Shared') },
          { id: 'star', label: 'Favorite', icon: PREVIEW_ICONS.star, onClick: () => setLast('Favorited') },
        ]}
      />
      <PreviewNote>{last}</PreviewNote>
    </div>
  );
}

function DockPreview() {
  const [tab, setTab] = React.useState('home');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <Dock.Root value={tab} onValueChange={setTab}>
        <Dock.List aria-label="Workspace dock">
          <Dock.Item value="home">{PREVIEW_ICONS.home}<span>Home</span></Dock.Item>
          <Dock.Item value="inbox">{PREVIEW_ICONS.inbox}<span>Inbox</span></Dock.Item>
          <Dock.Item value="files">{PREVIEW_ICONS.folder}<span>Files</span></Dock.Item>
        </Dock.List>
      </Dock.Root>
      <PreviewNote>Active dock item: {tab}</PreviewNote>
    </div>
  );
}

function SegmentedControlPreview() {
  const [mode, setMode] = React.useState('liquid');
  return (
    <SegmentedControl
      value={mode}
      onValueChange={setMode}
      aria-label="Motion mode"
      options={[
        { value: 'liquid', label: 'Liquid' },
        { value: 'spring', label: 'Spring' },
        { value: 'reduced', label: 'Reduced' },
      ]}
    />
  );
}

function TabsPreview() {
  return (
    <Tabs.Root defaultValue="overview" style={{ width: 'min(420px, 100%)' }}>
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="tokens">Tokens</Tabs.Tab>
        <Tabs.Tab value="motion">Motion</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">Shared spring pill stretches in the direction of travel.</Tabs.Panel>
      <Tabs.Panel value="tokens">Cool neutral surfaces with mint default accent.</Tabs.Panel>
      <Tabs.Panel value="motion">Velocity-preserving springs with reduced-motion parity.</Tabs.Panel>
    </Tabs.Root>
  );
}

function AccordionPreview() {
  return (
    <Accordion.Root defaultValue={['physics']} style={{ width: 'min(440px, 100%)' }}>
      <Accordion.Item value="physics">
        <Accordion.Trigger>How do Mercury springs work?</Accordion.Trigger>
        <Accordion.Panel>Analytical spring stepping preserves velocity across rapid retargets.</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="a11y">
        <Accordion.Trigger>Does it support reduced motion?</Accordion.Trigger>
        <Accordion.Panel>Every spring settles synchronously when prefers-reduced-motion is active.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}

function CollapsiblePreview() {
  return (
    <Collapsible.Root defaultOpen style={{ width: 'min(380px, 100%)' }}>
      <Collapsible.Trigger>Show build diagnostics</Collapsible.Trigger>
      <Collapsible.Panel>
        <div style={{ padding: '10px 14px', fontSize: 13.5, color: 'var(--mx-color-text-muted)' }}>
          Bundle gzip delta: +2.9 kB JS · 60fps spring frames.
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

function VerticalTabsPreview() {
  return (
    <div style={{ width: 'min(480px, 100%)' }}>
      <VerticalTabs
        items={[
          { value: 'general', label: 'General', content: <p style={{ margin: 0 }}>Workspace name, timezone, and default accent.</p> },
          { value: 'security', label: 'Security', content: <p style={{ margin: 0 }}>Passkeys, session timeouts, and audit logs.</p> },
          { value: 'billing', label: 'Billing', content: <p style={{ margin: 0 }}>Studio plan · 12 active seats.</p> },
        ]}
      />
    </div>
  );
}

function NavigationBarPreview() {
  return (
    <div style={{ width: '100%' }}>
      <NavigationBar
        leading={<strong>Mercury</strong>}
        center={<span style={{ fontSize: 13, color: 'var(--mx-color-text-muted)' }}>v0.3.0 Docs</span>}
        trailing={<Button size="sm" variant="accent">Deploy</Button>}
      />
    </div>
  );
}

function SidebarPreview() {
  const [active, setActive] = React.useState('home');
  return (
    <Sidebar
      activeId={active}
      onSelect={setActive}
      sections={[
        {
          title: 'Workspace',
          items: [
            { id: 'home', label: 'Overview', icon: PREVIEW_ICONS.home },
            { id: 'inbox', label: 'Inbox', icon: PREVIEW_ICONS.inbox, badge: '3' },
            { id: 'files', label: 'Files', icon: PREVIEW_ICONS.folder },
          ],
        },
      ]}
    />
  );
}

function CollapsibleSidebarPreview() {
  const [active, setActive] = React.useState('home');
  return (
    <CollapsibleSidebar
      activeId={active}
      onSelect={setActive}
      sections={[
        {
          title: 'Navigation',
          items: [
            { id: 'home', label: 'Overview', icon: PREVIEW_ICONS.home },
            { id: 'inbox', label: 'Inbox', icon: PREVIEW_ICONS.inbox },
            { id: 'settings', label: 'Settings', icon: PREVIEW_ICONS.sliders },
          ],
        },
      ]}
    />
  );
}

function BreadcrumbsPreview() {
  const [crumb, setCrumb] = React.useState('ButtonGroup');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Breadcrumbs
        items={[
          { label: 'Docs', onClick: () => setCrumb('Docs') },
          { label: 'Actions', onClick: () => setCrumb('Actions') },
          { label: 'ButtonGroup' },
        ]}
      />
      <PreviewNote>Current: {crumb}</PreviewNote>
    </div>
  );
}

function PaginationPreview() {
  const [page, setPage] = React.useState(2);
  return <Pagination page={page} totalPages={7} onPageChange={setPage} />;
}

function StepperPreview() {
  const [step, setStep] = React.useState(1);
  return (
    <div style={{ width: 'min(520px, 100%)' }}>
      <Stepper
        activeStep={step}
        onStepClick={setStep}
        steps={[
          { title: 'Tokens', description: 'Configure palette' },
          { title: 'Motion', description: 'Tune spring feel' },
          { title: 'Ship', description: 'Publish release' },
        ]}
      />
    </div>
  );
}

function MenubarPreview() {
  const [last, setLast] = React.useState('Open a menu above');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <Menubar
        menus={[
          {
            label: 'File',
            items: [
              { label: 'New Canvas', shortcut: '⌘N', onSelect: () => setLast('New Canvas') },
              { label: 'Export…', shortcut: '⌘E', onSelect: () => setLast('Exported') },
            ],
          },
          {
            label: 'Edit',
            items: [
              { label: 'Undo', shortcut: '⌘Z', onSelect: () => setLast('Undo') },
              { type: 'separator' },
              { label: 'Delete Layer', tone: 'danger', onSelect: () => setLast('Deleted Layer') },
            ],
          },
        ]}
      />
      <PreviewNote>{last}</PreviewNote>
    </div>
  );
}

export const OVERLAYS_AND_NAV_PREVIEWS: PreviewRegistry = {
  Popover: () => <PopoverPreview />,
  Dialog: () => <DialogPreview />,
  AlertDialog: () => <AlertDialogPreview />,
  Menu: () => <MenuPreview />,
  DropdownMenu: () => <MenuPreview />,
  ContextMenu: () => <ContextMenuPreview />,
  TooltipBar: () => <TooltipBarPreview />,
  Tooltip: () => <TooltipPreview />,
  HoverCard: () => <HoverCardPreview />,
  CommandPalette: () => <CommandPalettePreview />,
  SpotlightSearch: () => <CommandPalettePreview />,
  Drawer: () => <DrawerPreview />,
  BottomSheet: () => <BottomSheetPreview />,
  Sheet: () => <BottomSheetPreview />,
  ActionSheet: () => <ActionSheetPreview />,
  FullscreenDialog: () => <FullscreenDialogPreview />,
  SpeedDial: () => <SpeedDialPreview />,
  Dock: () => <DockPreview />,
  SegmentedControl: () => <SegmentedControlPreview />,
  Tabs: () => <TabsPreview />,
  Accordion: () => <AccordionPreview />,
  Collapsible: () => <CollapsiblePreview />,
  VerticalTabs: () => <VerticalTabsPreview />,
  NavigationBar: () => <NavigationBarPreview />,
  Sidebar: () => <SidebarPreview />,
  CollapsibleSidebar: () => <CollapsibleSidebarPreview />,
  Breadcrumbs: () => <BreadcrumbsPreview />,
  Pagination: () => <PaginationPreview />,
  Stepper: () => <StepperPreview />,
  Menubar: () => <MenubarPreview />,
};
