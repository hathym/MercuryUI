import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { build, normalizePath } from 'vite';

// Compare like-for-like production clients, including the same React DOM and tokens.
// Budgets are incremental source tree-shaking gzip bytes (JS / CSS); the published npm
// package tree-shaking and tarball exports are verified by `smoke:release`.
const views = {
  Button: "h(Button, null, 'Open')",
  Popover: `h(Popover.Root, null, h(Popover.Trigger, null, 'Open'), h(Popover.Portal, null,
    h(Popover.Positioner, null, h(Popover.Popup, null, h(Popover.Close, null, 'Close')))))`,
  Dialog: `h(Dialog.Root, null, h(Dialog.Trigger, null, 'Open'), h(Dialog.Portal, null,
    h(Dialog.Popup, null, h(Dialog.Title, null, 'Title'))))`,
  SegmentedControl: `h(SegmentedControl, { options: [{ value: 'a', label: 'A' }] })`,
  Dock: `h(Dock.Root, null, h(Dock.List, null, h(Dock.Item, { value: 'a' }, 'A')))`,
  CarouselGallery: 'h(CarouselGallery, { images: [] })',
  FilmstripGallery: 'h(FilmstripGallery, { images: [] })',
  SwipeDeck: 'h(SwipeDeck, { images: [] })',
  LineChart: 'h(LineChart, { data: [] })',
  BarChart: 'h(BarChart, { data: [] })',
  DonutChart: 'h(DonutChart, { data: [] })',
  LiquidButton: "h(LiquidButton, null, 'Save')",
  DynamicIsland: "h(DynamicIsland, { state: 'idle', title: 'Now Playing' })",
  Toaster: "h(Toaster, null, h('div', null, 'App'))",
  StretchableButton: "h(StretchableButton, null, 'Pull')",
  Input: "h(Input, { placeholder: 'Name' })",
  Switch: "h(Switch, { 'aria-label': 'Toggle' })",
  Checkbox: "h(Checkbox, { 'aria-label': 'Check' })",
  Slider: "h(Slider, { defaultValue: 50, 'aria-label': 'Volume' })",
};

const budgets = {
  Button: [6200, 1650],
  Popover: [46000, 1200],
  Dialog: [34500, 1400],
  SegmentedControl: [3200, 750],
  Dock: [3350, 900],
  CarouselGallery: [55000, 3500],
  FilmstripGallery: [56500, 3500],
  SwipeDeck: [56000, 3500],
  LineChart: [3800, 1750],
  BarChart: [2800, 1750],
  DonutChart: [2300, 1750],
  LiquidButton: [7600, 5800],
  DynamicIsland: [4500, 950],
  Toaster: [11600, 4050],
  StretchableButton: [3600, 3600],
  Input: [5500, 1400],
  Switch: [8700, 950],
  Checkbox: [10600, 800],
  Slider: [14400, 950],
};

async function measure(component) {
  const id = 'virtual:mercury-size';
  const entry = normalizePath(resolve('size-fixture.js'));
  const view = component ? views[component] : "h('button', null, 'Open')";
  const { output } = await build({
    configFile: false, logLevel: 'error',
    plugins: [{
      name: 'size-fixture',
      resolveId(source) { if (source === id) return entry; },
      load(source) {
        if (source !== entry) return;
        return `import '@mercuryui/ui/tokens.css'; import {createRoot} from 'react-dom/client';
          import {createElement as h} from 'react'; ${component ? `import {${component}} from '@mercuryui/ui';` : ''}
          createRoot(document.body).render(${view});`;
      },
    }],
    build: { write: false, rolldownOptions: { input: id } },
  });
  const sizes = [0, 0];
  for (const file of output) {
    if (file.type === 'chunk') sizes[0] += gzipSync(file.code).length;
    else if (file.fileName.endsWith('.css')) sizes[1] += gzipSync(file.source).length;
  }
  return sizes;
}

const baseline = await measure();
for (const [name, budget] of Object.entries(budgets)) {
  const delta = (await measure(name)).map((bytes, i) => bytes - baseline[i]);
  console.log(`${name}: +${delta[0]} JS / +${delta[1]} CSS gzip bytes (limits ${budget.join(' / ')})`);
  if (delta.some((bytes, i) => bytes > budget[i])) process.exitCode = 1;
}
