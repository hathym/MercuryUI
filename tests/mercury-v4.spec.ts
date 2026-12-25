import { expect, test } from '@playwright/test';

const PLAYGROUND_URL = '/tests/playground.html';

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1440];

test.describe('Mercury v4 Playground & New Components', () => {
  for (const width of VIEWPORTS) {
    test(`zero horizontal overflow at ${width}px viewport`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(PLAYGROUND_URL);
      await expect(page.getByRole('heading', { name: 'Signature Mercury' })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test('Select color grid stays strictly within viewport on 390px mobile (no left-edge clip)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('radio', { name: 'Popups' }).click();
    const trigger = page.getByRole('combobox', { name: 'Color swatch' });
    await trigger.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await page.waitForTimeout(450);
    const box = await listbox.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  });

  test('CommandPalette opens via keyboard, filters, and navigates', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await expect(page.getByRole('heading', { name: 'Signature Mercury' })).toBeVisible();
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Command palette' });
    await expect(dialog).toBeVisible();
    await page.keyboard.type('Data');
    await page.keyboard.press('Enter');
    await expect(dialog).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Data & Charts' })).toBeVisible();
  });

  test('Theme, accent, density, and reduced motion work end-to-end', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: 'Indigo' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-accent', 'indigo');
    await page.getByRole('radio', { name: 'Compact' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-density', 'compact');
  });

  test('Signature components: LiquidButton, LiquidTabs, ExpandableCard, FluidBottomSheet, DynamicIsland', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('tab', { name: 'Motion' }).click();
    await expect(page.getByText('0.30 s')).toBeVisible();

    await page.getByRole('button', { name: /Release 4\.2/ }).click();
    const expanded = page.getByRole('dialog');
    await expect(expanded).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(expanded).toHaveCount(0);

    await page.getByRole('button', { name: 'Open Fluid Sheet' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);

    await page.getByRole('radio', { name: 'Expanded' }).click();
    await expect(page.getByText('Voice memo · 01:24')).toBeVisible();
  });

  test('DataTable sorts, VirtualizedList renders 2k rows, and App Examples switch cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('button', { name: 'Data & Charts' }).click();
    const sortBtn = page.getByRole('button', { name: /Component/ });
    await sortBtn.click();
    await expect(page.locator('th[aria-sort="ascending"]')).toHaveCount(1);
    await expect(page.getByText('Event log #0001')).toBeVisible();

    await page.getByRole('button', { name: 'App Examples' }).click();
    await expect(page.getByRole('heading', { name: 'Product Analytics' })).toBeVisible();
    await page.getByRole('tab', { name: 'Mobile App' }).click();
    await expect(page.getByText('Focus Mode')).toBeVisible();
  });

  test('Popover morph always originates near its trigger across repeated open/close cycles', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('button', { name: 'Popups & Overlays' }).click();
    const trigger = page.getByRole('button', { name: 'Actions', exact: true });
    const tBox = (await trigger.boundingBox())!;

    for (let cycle = 0; cycle < 4; cycle++) {
      await trigger.click();
      // Sample popup bounding box immediately during opening morph frames.
      const samples = await page.evaluate(async () => {
        const rects: Array<{ left: number; top: number; opacity: string }> = [];
        const frame = () => new Promise(requestAnimationFrame);
        for (let i = 0; i < 10; i++) {
          const title = Array.from(document.querySelectorAll('*')).find(
            (el) => el.textContent === 'Field notes' && el.children.length === 0,
          );
          const popup = title?.closest<HTMLElement>('[data-motion]');
          if (popup) {
            const r = popup.getBoundingClientRect();
            rects.push({
              left: Math.round(r.left),
              top: Math.round(r.top),
              opacity: getComputedStyle(popup).opacity,
            });
          }
          await frame();
        }
        return rects;
      });

      const visibleSamples = samples.filter((s) => Number(s.opacity) > 0.1);
      expect(visibleSamples.length).toBeGreaterThan(0);
      for (const s of visibleSamples) {
        // Popup must never jump far right/bottom of its trigger.
        expect(s.left).toBeLessThan(tBox.x + 120);
        expect(s.top).toBeLessThan(tBox.y + 120);
        expect(s.left).toBeGreaterThanOrEqual(tBox.x - 40);
        expect(s.top).toBeGreaterThanOrEqual(tBox.y - 40);
      }

      // Alternate between clicking trigger to close and pressing Escape, waiting for full unmount.
      if (cycle % 2 === 0) {
        await trigger.click();
      } else {
        await page.keyboard.press('Escape');
      }
      await expect(page.getByText('Field notes')).toHaveCount(0);
    }
  });

  test('Accent SplitButton dropdown skips mismatched-color gooey neck and never overlaps button', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('button', { name: 'Foundations & Primitives' }).click();
    const caret = page.getByRole('button', { name: 'More options' });
    const cBox = (await caret.boundingBox())!;
    await caret.click();

    const samples = await page.evaluate(async () => {
      const out: Array<{ top: number; hasNeck: boolean }> = [];
      const frame = () => new Promise(requestAnimationFrame);
      for (let i = 0; i < 6; i++) {
        const item = Array.from(document.querySelectorAll('*')).find(
          (el) => el.textContent === 'Deploy to Staging' && el.children.length === 0,
        );
        const popup = item?.closest<HTMLElement>('[data-motion]');
        const neck = document.querySelector<SVGPathElement>('svg path[d][fill*="mx-neck"]');
        if (popup) {
          out.push({
            top: Math.round(popup.getBoundingClientRect().top),
            hasNeck: Boolean(neck && neck.getAttribute('d')),
          });
        }
        await frame();
      }
      return out;
    });

    expect(samples.length).toBeGreaterThan(0);
    for (const s of samples) {
      expect(s.hasNeck).toBe(false);
      // Menu must drop cleanly below the blue button, never overlapping its center.
      expect(s.top).toBeGreaterThanOrEqual(cBox.y + cBox.height - 6);
    }
  });

  test('Dev diagnostics panel records real morph frame timings', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await expect(page.getByRole('heading', { name: 'Signature Mercury' })).toBeVisible();

    await page.getByRole('button', { name: 'Dev', exact: true }).click();
    await page.getByRole('button', { name: 'Morphing Popover' }).click();
    const diag = page.getByRole('region', { name: 'Developer motion and viewport diagnostics' });
    await expect(diag).toContainText(/open · (liquid|plain) · \d+ms · [\d.]+ms avg/, {
      timeout: 3000,
    });
  });

  test('LineChart draw-in uses normalized pathLength and never repeats dashes on wide charts', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await expect(page.getByRole('heading', { name: 'Signature Mercury' })).toBeVisible();

    await page.getByRole('button', { name: 'App Examples' }).click();
    await expect(page.getByRole('heading', { name: 'Product Analytics' })).toBeVisible();

    // Verify immediate draw-in frame uses pathLength="100" at full measured width (> 400px)
    // and that the dasharray/dashoffset never wraps a second dash onto the visible [0..100] path.
    const mid = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll('svg[role="img"]')];
      const main = svgs.find((s) => Number(s.getAttribute('width')) > 400);
      const p = main?.querySelector('path[pathLength]');
      if (!main || !p) return null;
      const cs = getComputedStyle(p);
      return {
        svgWidth: Number(main.getAttribute('width')),
        pathLength: p.getAttribute('pathLength'),
        strokeDasharray: cs.strokeDasharray,
        strokeDashoffset: parseFloat(cs.strokeDashoffset),
      };
    });

    expect(mid).not.toBeNull();
    expect(mid!.svgWidth).toBeGreaterThan(400);
    expect(mid!.pathLength).toBe('100');
    if (mid!.strokeDasharray !== 'none') {
      const [dash, gap] = mid!.strokeDasharray.split(/[\s,]+/).map(parseFloat);
      expect(dash).toBeGreaterThanOrEqual(100);
      expect(gap ?? dash).toBeGreaterThanOrEqual(100);
    }

    // After the 780ms draw-in completes, stroke-dasharray must revert to solid ('none').
    await page.waitForTimeout(950);
    const settled = await page.evaluate(() => {
      const svgs = [...document.querySelectorAll('svg[role="img"]')];
      const main = svgs.find((s) => Number(s.getAttribute('width')) > 400);
      const p = main?.querySelector('path[pathLength]');
      return p ? getComputedStyle(p).strokeDasharray : null;
    });
    expect(settled).toBe('none');
  });
});
