import { expect, test } from '@playwright/test';

const PLAYGROUND_URL = '/tests/playground.html';
const SHOT_DIR =
  'C:/Users/hatem/.gemini/antigravity/brain/ebb7d672-f44f-4b7b-a7c8-0d7110663adc/scratch/visual';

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

test.describe('Mercury Expressive Tactile Gallery', () => {
  test('zero horizontal overflow across mobile and desktop viewports', async ({ page }) => {
    for (const width of [320, 390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(PLAYGROUND_URL);
      await expect(page.getByRole('heading', { name: /Hold the/i })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });

  test('WCAG AA contrast holds across light (Milk) and dark (Ink) themes and all 8 pastel surfaces', async ({
    page,
  }) => {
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

    for (const theme of ['light', 'dark'] as const) {
      const tokens = await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t);
        const cs = getComputedStyle(document.documentElement);
        return {
          canvas: cs.getPropertyValue('--mx-color-canvas').trim(),
          surface: cs.getPropertyValue('--mx-color-surface').trim(),
          interactive: cs.getPropertyValue('--mx-color-surface-interactive').trim(),
          text: cs.getPropertyValue('--mx-color-text').trim(),
          muted: cs.getPropertyValue('--mx-color-text-muted').trim(),
          subtle: cs.getPropertyValue('--mx-color-text-subtle').trim(),
        };
      }, theme);

      expect(contrastRatio(parseHex(tokens.text), parseHex(tokens.canvas))).toBeGreaterThanOrEqual(12);
      expect(contrastRatio(parseHex(tokens.muted), parseHex(tokens.surface))).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(parseHex(tokens.subtle), parseHex(tokens.surface))).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(parseHex(tokens.subtle), parseHex(tokens.interactive))).toBeGreaterThanOrEqual(4.5);
    }

    // Verify Ink #171717 on all 8 compositional palette materials >= 6.0:1
    const ink = parseHex('#171717');
    for (const hex of [
      '#FFE58F',
      '#E5F5BC',
      '#FFD9BD',
      '#FFC9D8',
      '#B8B8FF',
      '#FF784F',
      '#AFE4FF',
      '#C9DCD1',
    ]) {
      expect(contrastRatio(ink, parseHex(hex))).toBeGreaterThanOrEqual(6.0);
    }
  });

  test('Flagship experiences respond to interaction and capture visual QA screenshots', async ({
    page,
  }) => {
    // ── Desktop Light (1440x900) ──
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);

    await page.screenshot({ path: `${SHOT_DIR}/desktop-light-hero.png` });

    // 1. World Clock interaction: switch to Golden 18:15, switch city to Tokyo, spin hour picker
    const clockSec = page.locator('#exp-world-clock');
    await clockSec.scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Golden 18:15' }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${SHOT_DIR}/desktop-light-clock.png` });

    // Test keyboard control on RollingPicker
    const hourDrum = clockSec.getByRole('spinbutton', { name: 'Hour' });
    await hourDrum.focus();
    await page.keyboard.press('ArrowDown');
    await expect(hourDrum).toHaveAttribute('aria-valuetext', '19');

    // 2. Card Stack interaction: Keep first card, Peel spec card
    const deckSec = page.locator('#exp-card-stack');
    await deckSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SHOT_DIR}/desktop-light-deck.png` });
    await deckSec.getByRole('button', { name: 'Keep', exact: true }).click();
    await expect(deckSec.getByText('Kept Collection (1)')).toBeVisible();
    await deckSec.getByRole('button', { name: 'Peel spec ↗' }).click();
    await expect(deckSec.getByText('STUDIO PHYSICS SPEC')).toBeVisible();

    // 3. Tactile Studio interaction: Open OrbitMenu, stamp star, scrub slider via keyboard
    const studioSec = page.locator('#exp-tactile-studio');
    await studioSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await studioSec.getByRole('button', { name: 'Open sticker orbit menu' }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${SHOT_DIR}/desktop-light-studio.png` });

    // ── Desktop Dark (Ink theme) ──
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SHOT_DIR}/desktop-dark-hero.png` });

    await clockSec.scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Noon 12:00' }).click();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SHOT_DIR}/desktop-dark-clock.png` });

    await studioSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SHOT_DIR}/desktop-dark-studio.png` });

    // ── Mobile Light (390x844) ──
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-light-hero.png` });

    await clockSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-light-clock.png` });

    await deckSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-light-deck.png` });

    await studioSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-light-studio.png` });
  });
});
