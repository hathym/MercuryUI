import { expect, test } from '@playwright/test';

const PLAYGROUND_URL = '/tests/playground.html';
const QA_DIR = 'C:/Users/hatem/.gemini/antigravity/brain/c7345909-27b8-4091-8d1d-0789daa87a30/scratch/qa';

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
    await page.goto(PLAYGROUND_URL);

    // LiquidButton stays capsule (pill radius)
    const liquidRadius = await page
      .getByRole('button', { name: 'Publish release' })
      .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
    expect(liquidRadius).toBeGreaterThanOrEqual(20);

    // Standard Button uses refined non-pill radius
    await page.getByRole('button', { name: 'Foundations & Primitives' }).click();
    const stdRadius = await page
      .getByRole('button', { name: 'Save changes' })
      .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
    expect(stdRadius).toBeGreaterThanOrEqual(10);
    expect(stdRadius).toBeLessThanOrEqual(14);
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

  test('non-destructive error button uses soft tint, not solid screaming red', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    const retryBtn = page.getByRole('button', { name: 'Retry sync' });
    const bg = await retryBtn.evaluate((el) => getComputedStyle(el).backgroundColor);
    // Soft translucent mix rather than opaque red
    expect(bg).toMatch(/rgba|color\(srgb.*\/|\//);
  });

  test('brand MercuryMark renders in wordmark, sidebar icons present, and LoadingOverlay animates', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    const sidebarSvg = page.locator('aside svg').first();
    await expect(sidebarSvg).toBeVisible();
    // Sidebar nav items include subtle icons
    const navIconCount = await page.locator('aside nav button svg').count();
    expect(navIconCount).toBe(9);

    // LoadingOverlay displays MercuryMark
    await page.getByRole('button', { name: 'Feedback & Status' }).click();
    await page.getByRole('button', { name: 'Simulate load' }).click();
    const loaderMark = page.locator('#sec-fb-states [role="status"] svg circle');
    await expect(loaderMark).toHaveCount(2);
  });

  test('ExpandableCard, FluidBottomSheet, CommandPalette, Drawer & FullscreenDialog trap focus, inert background, lock scroll, and restore focus', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);

    const assertModalA11y = async (opener: ReturnType<typeof page.locator>, dialogName?: string | RegExp) => {
      await opener.scrollIntoViewIfNeeded();
      await opener.focus();
      await opener.click();
      const dialog = dialogName ? page.getByRole('dialog', { name: dialogName }) : page.getByRole('dialog');
      await expect(dialog).toBeVisible();

      // Background root must be inert and root scroll locked
      const state = await page.evaluate(() => ({
        rootInert: (document.getElementById('root') as HTMLElement).inert,
        overflow: document.documentElement.style.overflow,
      }));
      expect(state.rootInert).toBe(true);
      expect(state.overflow).toBe('hidden');

      // Tabbing 12 times must NEVER leave the dialog
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab');
        const inside = await dialog.evaluate((el) => el.contains(document.activeElement));
        expect(inside).toBe(true);
      }

      // Shift+Tab must also stay inside
      for (let i = 0; i < 6; i++) {
        await page.keyboard.press('Shift+Tab');
        const inside = await dialog.evaluate((el) => el.contains(document.activeElement));
        expect(inside).toBe(true);
      }

      // Escape dismisses, removes inert, unlocks scroll, restores focus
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

    // 1. ExpandableCard
    await assertModalA11y(page.getByRole('button', { name: /Release 4\.2/ }), /Release 4\.2/);

    // 2. FluidBottomSheet
    await assertModalA11y(page.getByRole('button', { name: 'Open Fluid Sheet' }), /Multi-snap Fluid Sheet/);

    // 3. CommandPalette
    await assertModalA11y(page.getByRole('button', { name: 'Open command palette' }), 'Command palette');

    // 4. Drawer & 5. FullscreenDialog
    await page.getByRole('button', { name: 'Popups & Overlays' }).click();
    await assertModalA11y(page.getByRole('button', { name: 'Drawer', exact: true }), /Inspector Drawer/);
    await assertModalA11y(page.getByRole('button', { name: 'Fullscreen', exact: true }), /Fullscreen Workspace/);
  });

  test('switching sections resets scroll and sticky header offset stays accurate', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);

    await page.getByRole('button', { name: 'Data & Charts' }).click();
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
    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog', { name: 'Command palette' })).toBeVisible();
    await page.keyboard.type('KanbanBoard');
    await page.keyboard.press('Enter');

    await expect(page.getByRole('heading', { name: 'Gallery & Interactive' })).toBeVisible();
    const target = page.locator('#sec-gal-boards');
    await expect(target).toHaveAttribute('data-search-highlight', '');
    await page.waitForTimeout(450);

    const pos = await page.evaluate(() => {
      const header = document.querySelector('header')!.getBoundingClientRect();
      const el = document.getElementById('sec-gal-boards')!.getBoundingClientRect();
      return { headerBottom: header.bottom, elTop: el.top, elBottom: el.bottom, vh: window.innerHeight };
    });
    expect(pos.elTop).toBeGreaterThanOrEqual(pos.headerBottom - 2);
    expect(pos.elBottom).toBeGreaterThan(pos.headerBottom);

    // Highlight fades/clears automatically after ~1.9s
    await expect(target).not.toHaveAttribute('data-search-highlight', { timeout: 3000 });
  });

  test('LiquidTabs handles rapid mid-flight retargeting cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(PLAYGROUND_URL);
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
          const pill = list.querySelector('span[aria-hidden="true"]') as HTMLElement;
          const active = list.querySelector('[aria-selected="true"]') as HTMLElement;
          const pr = pill.getBoundingClientRect();
          const ar = active.getBoundingClientRect();
          return Math.round(Math.abs(pr.left - ar.left) + Math.abs(pr.width - ar.width));
        }),
      )
      .toBeLessThanOrEqual(2);
  });

  test('capture desktop, tablet, mobile, light/dark & overlay QA screenshots', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await expect(page.getByRole('heading', { name: 'Signature Mercury' })).toBeVisible();
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-signature.png` });

    // Light theme Foundations
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await page.getByRole('button', { name: 'Foundations & Primitives' }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${QA_DIR}/desktop-light-foundations.png` });

    // Dark theme Data
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await page.getByRole('button', { name: 'Data & Charts' }).click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-data.png` });

    // CommandPalette screenshot
    await page.keyboard.press('Control+k');
    await page.keyboard.type('Liquid');
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-command.png` });
    await page.keyboard.press('Escape');

    // Expanded card modal screenshot
    await page.getByRole('button', { name: 'Signature Mercury' }).click();
    await page.getByRole('button', { name: /Release 4\.2/ }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${QA_DIR}/desktop-dark-expanded.png` });
    await page.keyboard.press('Escape');

    // Tablet 768x900
    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${QA_DIR}/tablet-dark-signature.png` });

    // Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${QA_DIR}/mobile-dark-signature.png` });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
