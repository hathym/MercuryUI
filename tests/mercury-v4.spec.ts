import { expect, test } from '@playwright/test';

const PLAYGROUND_URL = '/tests/playground.html';

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1440];

test.describe('Mercury v4 Playground & New Components', () => {
  for (const width of VIEWPORTS) {
    test(`zero horizontal overflow at ${width}px viewport`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height: 844 });
      await page.goto(PLAYGROUND_URL);
      await expect(page.getByRole('heading', { name: /Hold the/i })).toBeVisible();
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
    await page.goto(`${PLAYGROUND_URL}#components/popups`);
    const trigger = page.getByRole('combobox', { name: 'Color swatch' });
    await trigger.scrollIntoViewIfNeeded();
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
    await expect(page.getByRole('heading', { name: /Hold the/i })).toBeVisible();
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Command palette' });
    await expect(dialog).toBeVisible();
    await page.keyboard.type('DataTable');
    await page.keyboard.press('Enter');
    await expect(dialog).toHaveCount(0);
    await expect(page).toHaveURL(/#components\/data/);
  });

  test('Theme, accent, density, and reduced motion work end-to-end via Studio appearance settings', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: 'Studio appearance settings' }).click();
    await page.getByRole('group', { name: 'Accent color' }).getByRole('button', { name: 'Periwinkle' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-accent', 'periwinkle');
    await page.getByRole('radiogroup', { name: 'Density' }).getByRole('radio', { name: 'Compact' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-density', 'compact');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${PLAYGROUND_URL}#components/forms`);
    const thumb = page.getByRole('switch', { name: 'Auto-save' }).locator('[data-motion]');
    await expect(thumb).toHaveAttribute('data-motion', 'reduced');
  });

  test('Signature components: LiquidButton, LiquidTabs, ExpandableCard, FluidBottomSheet, DynamicIsland', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);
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

  test('DataTable sorts, VirtualizedList renders rows, and Apps view switches cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/data`);
    const sortBtn = page.locator('table th').getByRole('button', { name: /Component/ });
    await sortBtn.click();
    await expect(page.locator('th[aria-sort="ascending"]')).toHaveCount(1);
    await expect(page.getByText('Event log #0001')).toBeVisible();

    await page.getByRole('button', { name: 'Apps', exact: true }).click();
    await expect(page.getByText('25:00')).toBeVisible();
  });

  test('Popover morph always originates near its trigger across repeated open/close cycles', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/popups`);
    const trigger = page.getByRole('button', { name: 'Actions', exact: true }).first();
    await trigger.scrollIntoViewIfNeeded();
    const tBox = (await trigger.boundingBox())!;

    for (let cycle = 0; cycle < 4; cycle++) {
      await trigger.click();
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
        // Popup may open below or flip above its trigger depending on viewport space,
        // but must always originate near its trigger horizontally and vertically.
        expect(Math.abs(s.left - tBox.x)).toBeLessThan(160);
        expect(Math.abs(s.top - tBox.y)).toBeLessThan(260);
      }

      if (cycle % 2 === 0) {
        await trigger.click();
      } else {
        await page.keyboard.press('Escape');
      }
      await expect(page.locator('[data-motion]').filter({ hasText: 'Field notes' })).toHaveCount(0);
    }
  });

  test('Accent SplitButton dropdown skips mismatched-color gooey neck and never overlaps button', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/foundations`);
    const caret = page.getByRole('button', { name: 'More options' }).first();
    await caret.scrollIntoViewIfNeeded();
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
      expect(s.top).toBeGreaterThanOrEqual(cBox.y + cBox.height - 6);
    }
  });

  test('Dev diagnostics panel records real morph frame timings', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);
    await page.getByRole('button', { name: 'Studio appearance settings' }).click();
    await page.getByRole('button', { name: 'Open', exact: true }).click();
    await page.keyboard.press('Escape');
    const trigger = page.getByRole('button', { name: 'Morphing Popover' });
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    const diag = page.getByRole('region', { name: 'Developer motion and viewport diagnostics' });
    await expect(diag).toContainText(/open · (liquid|plain) · \d+ms · [\d.]+ms avg/, {
      timeout: 3000,
    });
  });

  test('LineChart draw-in uses normalized pathLength and never repeats dashes on wide charts', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${PLAYGROUND_URL}#components/data`);
    const chart = page.locator('#sec-data-charts svg[role="img"]').first();
    await expect(chart).toBeVisible();

    const mid = await chart.evaluate((el) => {
      const svg = el as SVGSVGElement;
      const p = svg.querySelector('path[pathLength]');
      if (!p) return null;
      const cs = getComputedStyle(p);
      return {
        svgWidth: Number(svg.getAttribute('width') ?? svg.getBoundingClientRect().width),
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

    await page.waitForTimeout(950);
    const settled = await chart.evaluate((el) => {
      const p = el.querySelector('path[pathLength]');
      return p ? getComputedStyle(p).strokeDasharray : null;
    });
    expect(settled).toBe('none');
  });
});
