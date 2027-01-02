import { expect, test } from '@playwright/test';

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
const PLAYGROUND_URL = env?.PLAYGROUND_URL ?? '/tests/playground.html';

test.use({ ignoreHTTPSErrors: true });

test.describe('MorphingFab spring morph and stability', () => {
  test('morphs smoothly on open and close with zero sibling layout shift and continuous border-radius', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await page.evaluate(() => document.fonts.ready);

    const studio = page.locator('#exp-tactile-studio');
    const shell = studio.locator('[data-align="center"][data-open]').first();
    const surface = shell.locator('> [data-align="center"][data-open]').first();
    const trigger = surface.locator('button').first();
    const tile = shell.locator('..');

    await tile.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await expect(trigger).toBeVisible();

    // Measure card height and surface box before opening
    const beforeTile = await tile.boundingBox();
    const beforeSurface = await surface.boundingBox();
    expect(beforeTile).not.toBeNull();
    expect(beforeSurface).not.toBeNull();

    // Install rAF open sampler synchronously in the browser BEFORE clicking trigger (eliminates evaluate/click race)
    await surface.evaluate((el) => {
      const tileEl = el.parentElement?.parentElement as HTMLElement;
      const samples: Array<{
        t: number;
        w: number;
        h: number;
        r: number;
        tileH: number;
        active: boolean;
      }> = [];
      const created = performance.now();
      let morphStart: number | null = null;
      const record = () => {
        const now = performance.now();
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const active =
          el.getAttribute('data-open') === 'true' || el.hasAttribute('data-morphing');
        if (active && morphStart === null) morphStart = now;
        samples.push({
          t: Math.round(now - (morphStart ?? created)),
          w: Math.round(rect.width * 10) / 10,
          h: Math.round(rect.height * 10) / 10,
          r: Math.round(parseFloat(cs.borderTopLeftRadius) * 10) / 10,
          tileH: Math.round(tileEl.getBoundingClientRect().height * 10) / 10,
          active,
        });
        return now;
      };
      (window as unknown as { __fabOpenSamples?: Promise<typeof samples> }).__fabOpenSamples =
        new Promise((resolve) => {
          const sample = () => {
            const now = record();
            const done =
              (morphStart !== null && now - morphStart >= 520) || now - created >= 2500;
            if (!done) requestAnimationFrame(sample);
            else resolve(samples);
          };
          record();
          requestAnimationFrame(sample);
        });
    });

    await trigger.click();

    const allOpenSamples = await page.evaluate(
      () =>
        (
          window as unknown as {
            __fabOpenSamples: Promise<
              Array<{ t: number; w: number; h: number; r: number; tileH: number; active: boolean }>
            >;
          }
        ).__fabOpenSamples,
    );
    const openSamples = allOpenSamples.filter((s) => s.active);
    expect(openSamples.length).toBeGreaterThanOrEqual(3);

    // Include the pre-click collapsed frame so height delta spans collapsed -> expanded even on low-FPS WebKit CI.
    const minH = Math.min(...allOpenSamples.map((s) => s.h));
    const maxH = Math.max(...allOpenSamples.map((s) => s.h));
    expect(maxH - minH).toBeGreaterThan(50);

    const midOpenFrames = openSamples.filter((s) => s.h > minH + 2 && s.h < maxH - 2);
    expect(midOpenFrames.length).toBeGreaterThanOrEqual(1);

    // Verify border-radius never jumps to giant clipping pill values (> half collapsed height + 4px)
    const maxAllowedRadius = Math.max(beforeSurface!.height / 2 + 4, 38);
    for (const s of openSamples) {
      expect(s.r).toBeLessThanOrEqual(maxAllowedRadius);
      // Verify enclosing tile height NEVER shifted during open!
      expect(Math.abs(s.tileH - beforeTile!.height)).toBeLessThanOrEqual(1);
    }

    // Verify settled expanded width holds full natural width (no shrink-to-fit collapse at settle)
    const settledBox = await surface.boundingBox();
    expect(settledBox).not.toBeNull();
    expect(settledBox!.width).toBeGreaterThan(265);

    // Verify close button and swatches are visible
    const closeBtn = studio.getByRole('button', { name: 'Close Tint Sculpture' });
    await expect(closeBtn).toBeVisible();
    await expect(studio.getByRole('button', { name: 'Tangerine' })).toBeVisible();

    // Wait for open spring to settle, then install close sampler synchronously BEFORE clicking closeBtn
    await expect(surface).not.toHaveAttribute('data-morphing');
    await surface.evaluate((el) => {
      const tileEl = el.parentElement?.parentElement as HTMLElement;
      const samples: Array<{
        t: number;
        w: number;
        h: number;
        r: number;
        tileH: number;
        morphing: boolean;
      }> = [];
      const created = performance.now();
      let closeStart: number | null = null;
      const record = () => {
        const now = performance.now();
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const morphing = el.hasAttribute('data-morphing');
        const closing = el.getAttribute('data-open') !== 'true';
        if (closing && closeStart === null) closeStart = now;
        samples.push({
          t: Math.round(now - (closeStart ?? created)),
          w: Math.round(rect.width * 10) / 10,
          h: Math.round(rect.height * 10) / 10,
          r: Math.round(parseFloat(cs.borderTopLeftRadius) * 10) / 10,
          tileH: Math.round(tileEl.getBoundingClientRect().height * 10) / 10,
          morphing,
        });
        return now;
      };
      (window as unknown as { __fabCloseSamples?: Promise<typeof samples> }).__fabCloseSamples =
        new Promise((resolve) => {
          const sample = () => {
            const now = record();
            const done =
              (closeStart !== null && now - closeStart >= 520) || now - created >= 2500;
            if (!done) requestAnimationFrame(sample);
            else resolve(samples);
          };
          record();
          requestAnimationFrame(sample);
        });
    });

    await closeBtn.click();

    const closeSamples = await page.evaluate(
      () =>
        (
          window as unknown as {
            __fabCloseSamples: Promise<
              Array<{ t: number; w: number; h: number; r: number; tileH: number; morphing: boolean }>
            >;
          }
        ).__fabCloseSamples,
    );
    const closeMinH = Math.min(...closeSamples.map((s) => s.h));
    const closeMaxH = Math.max(...closeSamples.map((s) => s.h));
    expect(closeMaxH - closeMinH).toBeGreaterThan(50);

    const midCloseFrames = closeSamples.filter((s) => s.h > closeMinH + 2 && s.h < closeMaxH - 2);
    expect(midCloseFrames.length).toBeGreaterThanOrEqual(1);

    // Tile height stayed locked at beforeTile.height throughout close as well
    for (const s of closeSamples) {
      expect(Math.abs(s.tileH - beforeTile!.height)).toBeLessThanOrEqual(1);
      if (s.morphing) {
        expect(s.r).toBeLessThanOrEqual(maxAllowedRadius);
      }
    }

    // Focus returned to trigger button after close button click and close spring settled
    await expect(trigger).toBeFocused();
    await expect(closeBtn).toHaveCount(0);
    await expect(surface).not.toHaveAttribute('data-morphing');

    // Verify pill landed back at its exact original resting coordinates within its tile (zero drift)
    const afterTile = await tile.boundingBox();
    const afterSurface = await surface.boundingBox();
    expect(afterTile).not.toBeNull();
    expect(afterSurface).not.toBeNull();
    const beforeRelX = beforeSurface!.x - beforeTile!.x;
    const beforeRelY = beforeSurface!.y - beforeTile!.y;
    const afterRelX = afterSurface!.x - afterTile!.x;
    const afterRelY = afterSurface!.y - afterTile!.y;
    expect(Math.abs(afterRelX - beforeRelX)).toBeLessThanOrEqual(1);
    expect(Math.abs(afterRelY - beforeRelY)).toBeLessThanOrEqual(1);
    expect(Math.abs(afterSurface!.width - beforeSurface!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(afterSurface!.height - beforeSurface!.height)).toBeLessThanOrEqual(1);
  });

  test('handles mid-flight interruption, Escape, outside click, and narrow mobile viewport cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(PLAYGROUND_URL);
    await page.evaluate(() => document.fonts.ready);

    const studio = page.locator('#exp-tactile-studio');
    const trigger = studio.getByRole('button', { name: 'Tint Sculpture', exact: true });
    await trigger.scrollIntoViewIfNeeded();

    // Open and interrupt mid-flight via Escape
    await trigger.click();
    await page.waitForTimeout(90);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(420);
    await expect(studio.getByRole('button', { name: 'Close Tint Sculpture' })).toHaveCount(0);
    await expect(trigger).toBeFocused();

    // Re-open on 320px viewport and assert zero horizontal overflow
    await trigger.click();
    await page.waitForTimeout(460);
    await expect(studio.getByRole('button', { name: 'Close Tint Sculpture' })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    // Click outside to dismiss
    await studio.getByRole('heading', { name: /OrbitMenu/i }).click();
    await page.waitForTimeout(420);
    await expect(studio.getByRole('button', { name: 'Close Tint Sculpture' })).toHaveCount(0);
  });

  test('respects prefers-reduced-motion cleanly', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(PLAYGROUND_URL);

    const studio = page.locator('#exp-tactile-studio');
    const trigger = studio.getByRole('button', { name: 'Tint Sculpture', exact: true });
    await trigger.scrollIntoViewIfNeeded();

    await trigger.click();
    const closeBtn = studio.getByRole('button', { name: 'Close Tint Sculpture' });
    await expect(closeBtn).toBeVisible();

    await closeBtn.click();
    await expect(closeBtn).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
});
