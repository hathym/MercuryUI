import { expect, test } from '@playwright/test';

const PLAYGROUND_URL = '/tests/playground.html';
const QA_DIR = 'test-results/screenshots/qa';

function relativeLuminance(rgb: [number, number, number]): number {
  const s = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test.describe('Mercury Craft & Production QA', () => {
  test('button roundness refined while signature liquid components stay capsule', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);

    // LiquidButton stays capsule (pill radius)
    const liquidRadius = await page
      .getByRole('button', { name: 'Publish release' })
      .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
    expect(liquidRadius).toBeGreaterThanOrEqual(20);

    // Essential expression uses the refined non-pill button radius.
    await page.getByRole('button', { name: 'Studio appearance settings' }).click();
    await page.getByRole('radiogroup', { name: 'Expression level' }).getByRole('radio', { name: 'Essential' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-expression', 'essential');
    await page.keyboard.press('Escape');
    await page.goto(`${PLAYGROUND_URL}#components/foundations`);
    await expect(page.getByRole('heading', { name: 'Foundations' })).toBeVisible();
    const tokenRadius = await page.evaluate(() =>
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mx-radius-button')),
    );
    expect(tokenRadius).toBeGreaterThanOrEqual(10);
    expect(tokenRadius).toBeLessThanOrEqual(14);
    const squircleRadius = await page
      .locator('#sec-core-buttons')
      .getByRole('button', { name: 'Squircle' })
      .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
    expect(squircleRadius).toBeGreaterThanOrEqual(10);
    expect(squircleRadius).toBeLessThanOrEqual(14);
    await page.goto(`${PLAYGROUND_URL}#components/signature`);
    const liquidAfter = await page
      .getByRole('button', { name: 'Publish release' })
      .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
    expect(liquidAfter).toBeGreaterThanOrEqual(20);
  });

  test('secondary and subtle text achieve WCAG AA (>= 4.5:1) in dark and light themes', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);

    const parseHex = (hex: string): [number, number, number] => {
      const clean = hex.trim().replace('#', '');
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16),
      ];
    };

    for (const theme of ['dark', 'light'] as const) {
      const tokens = await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t);
        const cs = getComputedStyle(document.documentElement);
        return {
          surface: cs.getPropertyValue('--mx-color-surface').trim(),
          interactive: cs.getPropertyValue('--mx-color-surface-interactive').trim(),
          muted: cs.getPropertyValue('--mx-color-text-muted').trim(),
          subtle: cs.getPropertyValue('--mx-color-text-subtle').trim(),
        };
      }, theme);

      expect(contrastRatio(parseHex(tokens.muted), parseHex(tokens.surface))).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(parseHex(tokens.muted), parseHex(tokens.interactive))).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(parseHex(tokens.subtle), parseHex(tokens.surface))).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(parseHex(tokens.subtle), parseHex(tokens.interactive))).toBeGreaterThanOrEqual(4.5);
    }
  });

  test('non-destructive error button uses soft bubblegum tint, not solid screaming red', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);
    const retryBtn = page.getByRole('button', { name: 'Retry sync' });
    await expect(retryBtn).toBeVisible();
    const bg = await retryBtn.evaluate((el) => getComputedStyle(el).backgroundColor);
    // Soft bubblegum matte tint (#FFC9D8 -> rgb(255, 201, 216)) or translucent mix.
    expect(bg).toMatch(/rgb\(255,\s*201,\s*216\)|rgba|color\(srgb.*\/|\//);
  });

  test('brand MercuryMark renders in header and LoadingOverlay animates', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/feedback`);
    await expect(page.locator('header svg, header img').first()).toBeVisible();
    const sim = page.getByRole('button', { name: 'Simulate load' });
    await sim.scrollIntoViewIfNeeded();
    await sim.click();
    await expect(page.locator('#sec-fb-states [role="status"] svg').first()).toBeVisible();
  });

  test('ExpandableCard, FluidBottomSheet, CommandPalette, Drawer & FullscreenDialog trap focus, inert background, lock scroll, and restore focus', async ({ page }) => {
    test.setTimeout(60_000);
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);

    const assertModalA11y = async (opener: ReturnType<typeof page.locator>, dialogName?: string | RegExp) => {
      await opener.scrollIntoViewIfNeeded();
      await opener.focus();
      await opener.click();
      const dialog = dialogName ? page.getByRole('dialog', { name: dialogName }) : page.getByRole('dialog');
      await expect(dialog).toBeVisible();

      const state = await page.evaluate(() => ({
        rootInert: (document.getElementById('root') as HTMLElement).inert,
        overflow: document.documentElement.style.overflow,
      }));
      expect(state.rootInert).toBe(true);
      expect(state.overflow).toBe('hidden');

      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab');
        const inside = await dialog.evaluate((el) => el.contains(document.activeElement));
        expect(inside).toBe(true);
      }

      for (let i = 0; i < 6; i++) {
        await page.keyboard.press('Shift+Tab');
        const inside = await dialog.evaluate((el) => el.contains(document.activeElement));
        expect(inside).toBe(true);
      }

      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      const after = await page.evaluate(() => ({
        rootInert: (document.getElementById('root') as HTMLElement).inert,
        overflow: document.documentElement.style.overflow,
      }));
      expect(after.rootInert).toBe(false);
      expect(after.overflow).toBe('');
      await expect(opener).toBeFocused();
    };

    await assertModalA11y(page.getByRole('button', { name: /Release 4\.2/ }), /Release 4\.2/);
    await assertModalA11y(page.getByRole('button', { name: 'Open Fluid Sheet' }), /Multi-snap Fluid Sheet/);
    await assertModalA11y(page.getByRole('button', { name: 'Open command palette' }), 'Command palette');

    await page.getByRole('tab', { name: 'Popups' }).click();
    await assertModalA11y(page.getByRole('button', { name: 'Drawer', exact: true }), /Inspector Drawer/);
    await assertModalA11y(page.getByRole('button', { name: 'Fullscreen', exact: true }), /Fullscreen Workspace/);
  });

  test('switching sections resets scroll and sticky header offset stays accurate', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);
    await expect(page.getByRole('button', { name: /Release 4\.2/ })).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);

    await page.getByRole('tab', { name: 'Data & Charts' }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    const headerCheck = await page.evaluate(() => {
      const header = document.querySelector('header')!;
      const offset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mx-topbar-offset'));
      return { height: header.getBoundingClientRect().height, offset };
    });
    expect(headerCheck.offset).toBeGreaterThan(headerCheck.height);
  });

  test('CommandPalette indexes individual components, scrolls clearly past sticky header, and highlights target', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await expect(page.getByRole('heading', { name: /Hold the/i })).toBeVisible();
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Command palette' });
    await expect(dialog).toBeVisible();
    await page.keyboard.type('KanbanBoard');
    await dialog.getByRole('option', { name: /KanbanBoard.*gallery/i }).click();
    await expect(dialog).toHaveCount(0);

    const target = page.locator('#sec-gal-boards');
    await expect(target).toBeVisible();
    await expect(target).toHaveAttribute('data-search-highlight', '');
    await page.waitForTimeout(450);

    const pos = await page.evaluate(() => {
      const header = document.querySelector('header')!.getBoundingClientRect();
      const el = document.getElementById('sec-gal-boards')!.getBoundingClientRect();
      return { headerBottom: header.bottom, elTop: el.top, elBottom: el.bottom, vh: window.innerHeight };
    });
    expect(pos.elTop).toBeGreaterThanOrEqual(pos.headerBottom - 2);
    expect(pos.elBottom).toBeGreaterThan(pos.headerBottom);
    await expect(target).not.toHaveAttribute('data-search-highlight', { timeout: 3000 });
  });

  test('LiquidTabs handles rapid mid-flight retargeting cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/signature`);
    const overview = page.getByRole('tab', { name: 'Overview' });
    const a11y = page.getByRole('tab', { name: 'A11y' });
    const tokens = page.getByRole('tab', { name: 'Tokens' });

    await a11y.click();
    await page.waitForTimeout(40);
    await tokens.click();
    await page.waitForTimeout(40);
    await overview.click();
    await page.waitForTimeout(40);
    await tokens.click();

    await expect(tokens).toHaveAttribute('aria-selected', 'true');
    await expect
      .poll(async () =>
        page.evaluate(() => {
          const list = document.querySelector('[role="tablist"]')!;
          const pill = list.querySelector('span[aria-hidden="true"]') as HTMLElement | null;
          const active = list.querySelector('[aria-selected="true"]') as HTMLElement | null;
          if (!pill || !active) return 999;
          const pr = pill.getBoundingClientRect();
          const ar = active.getBoundingClientRect();
          return Math.round(Math.abs(pr.left - ar.left) + Math.abs(pr.width - ar.width));
        }),
      )
      .toBeLessThanOrEqual(2);
  });

  test('capture desktop, tablet, mobile, light/dark & overlay QA screenshots', async ({ page }) => {
    test.setTimeout(60_000);
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await expect(page.getByRole('heading', { name: /Hold the/i })).toBeVisible();
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-signature.png` });

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await page.goto(`${PLAYGROUND_URL}#components/foundations`);
    await expect(page.getByRole('heading', { name: 'Foundations' })).toBeVisible();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${QA_DIR}/desktop-light-foundations.png` });

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await page.goto(`${PLAYGROUND_URL}#components/data`);
    await expect(page.getByRole('heading', { name: 'Data & Charts' })).toBeVisible();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-data.png` });

    await page.keyboard.press('Control+k');
    await page.keyboard.type('Liquid');
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-command.png` });
    await page.keyboard.press('Escape');

    await page.goto(`${PLAYGROUND_URL}#components/signature`);
    await page.getByRole('button', { name: /Release 4\.2/ }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-expanded.png` });
    await page.keyboard.press('Escape');

    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${QA_DIR}/tablet-dark-signature.png` });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${QA_DIR}/mobile-dark-signature.png` });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
