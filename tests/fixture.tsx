import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CarouselGallery,
  Combobox,
  Dialog,
  FilmstripGallery,
  FluidBottomSheet,
  MasonryGallery,
  MotionProvider,
  SwipeDeck,
  ThemeProvider,
  toast,
  Toaster,
  useToast,
} from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import {
  ChartCase,
  ChartEdgeCase,
  ControlCase,
  EmptyGalleryCase,
  FormCase,
  MorphCase,
  MotionCase,
  RadiogroupCase,
  ThemeCase,
} from './review-cases';

const images = ['One', 'Two', 'Three'].map((alt) => ({
  id: alt,
  alt,
  src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="60"/%3E',
}));
const zones = ['UTC', 'Europe/Paris', 'Europe/London', 'America/New_York', 'America/Los_Angeles', 'Asia/Tokyo', 'Australia/Sydney'];
function ComboCase() {
  return (
    <div style={{ paddingTop: 220, paddingInline: 16 }}>
      <Combobox.Root items={zones} defaultValue="Europe/Paris">
        <Combobox.InputControl placeholder="Search timezone…" />
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={12}>
            <Combobox.Popup>
              <Combobox.List>
                {(tz: string) => (
                  <Combobox.Item key={tz} value={tz}>
                    {tz}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}
function Sheet({ guard }: { guard: boolean }) {
  const [locked, setLocked] = useState(guard);
  return (
    <Dialog.Root
      onOpenChange={(open, details) => {
        if (!open && locked) details.cancel();
      }}
    >
      <Dialog.Trigger>Open sheet</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup>
          <Dialog.Title>Sheet</Dialog.Title>
          <button onClick={() => setLocked(false)}>Unlock</button>
          <Dialog.Close>Close sheet</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
function GuardedFluidSheet() {
  const [open, setOpen] = useState(false);
  const [declined, setDeclined] = useState(false);
  return <>
    <button onClick={() => setOpen(true)}>Open fluid sheet</button>
    <FluidBottomSheet open={open} onOpenChange={next => {
      if (!next && !declined) setDeclined(true);
      else setOpen(next);
    }}>
      {declined ? 'Close declined' : 'Ready'}
    </FluidBottomSheet>
  </>;
}

function ToastCase() {
  (window as unknown as { __toast: typeof toast }).__toast = toast;
  function LegacyButtons() {
    const t = useToast();
    return (
      <div style={{ display: 'flex', gap: 8, padding: 16, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => t.add({ title: 'Legacy accent', description: 'From useToast', type: 'accent' })}>
          Legacy Accent
        </button>
        <button type="button" onClick={() => t.add({ title: 'Legacy danger', type: 'danger' })}>
          Legacy Danger
        </button>
        <input aria-label="Busy field" placeholder="Type here" />
      </div>
    );
  }
  return (
    <ThemeProvider defaultTheme="light">
      <MotionProvider mode="system">
        <Toaster position="top-center">
          <LegacyButtons />
        </Toaster>
      </MotionProvider>
    </ThemeProvider>
  );
}

const view = location.hash.slice(1);
const galleries: Record<string, typeof SwipeDeck | undefined> = {
  deck: SwipeDeck,
  film: FilmstripGallery,
  carousel: CarouselGallery,
  masonry: MasonryGallery,
};
const looping = view.endsWith('-loop');
const galleryKey = looping ? view.slice(0, -'-loop'.length) : view;
const Gallery = galleries[galleryKey];
const galleryProps = looping ? { images, loop: true } : { images };
const cases: Record<string, (() => React.JSX.Element) | undefined> = {
  'guarded-fluid': GuardedFluidSheet,
  combobox: ComboCase,
  morph: MorphCase,
  controls: ControlCase,
  forms: FormCase,
  charts: ChartCase,
  'chart-edges': ChartEdgeCase,
  radiogroups: RadiogroupCase,
  motion: MotionCase,
  theme: ThemeCase,
  'empty-galleries': EmptyGalleryCase,
  toast: ToastCase,
};
const Case = cases[view];
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <button>Outside</button>
    {Gallery ? <Gallery {...galleryProps} /> : Case ? <Case /> : <Sheet guard={view === 'guarded'} />}
  </StrictMode>,
);
