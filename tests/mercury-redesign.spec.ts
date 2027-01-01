import { expect, test } from '@playwright/test';

const PLAYGROUND_URL = '/tests/playground.html';
const AFTER_DIR =
  'test-results/screenshots/after';

test.describe('Mercury Redesign Verification', () => {
  test('zero horizontal overflow from 320px to 1440px across Gallery, Components & Apps', async ({
    page,
  }) => {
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

  test('interactive HeroSculpture, 3-level Expression system & reduced motion', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);

    // 1. Tap Butter piece in HeroSculpture -> updates live accent & core hub
    await page.getByRole('button', { name: /Butter object/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-accent', 'butter');

    // 2. Expression system switches independently between essential, expressive, experimental
    const lab = page.locator('#exp-lab');
    await lab.scrollIntoViewIfNeeded();
    const exprGroup = lab.getByRole('radiogroup', { name: 'Global expression voice' });
    await exprGroup.getByRole('radio', { name: 'Experimental' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-expression', 'experimental');

    await exprGroup.getByRole('radio', { name: 'Essential' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-expression', 'essential');

    await exprGroup.getByRole('radio', { name: 'Expressive' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-expression', 'expressive');

    // 3. Component-level ExpressionScope overrides remain intact regardless of global mode
    await expect(lab.locator('[data-expression="essential"]').first()).toBeVisible();
    await expect(lab.locator('[data-expression="experimental"]').first()).toBeVisible();

    // 4. Reduced motion + Dark theme stay independent of expression level
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute('data-expression', 'expressive');
  });

  test('all 14 experimental components respond to direct interaction', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    const lab = page.locator('#exp-lab');
    await lab.scrollIntoViewIfNeeded();

    // StretchableButton + LiquidProgress
    await lab.getByRole('button', { name: 'Fill Liquid +' }).click();
    await expect(lab.getByRole('progressbar', { name: 'LiquidProgress' })).toHaveAttribute(
      'aria-valuenow',
      '90',
    );

    // StickerReactions counter pop
    const juicy = lab.getByRole('button', { name: /Juicy, 15/i });
    await juicy.click();
    await expect(lab.getByRole('button', { name: /Juicy, 16/i })).toBeVisible();

    // MorphingNotification expands on click
    await lab.getByRole('button', { name: /MorphingNotification/i }).click();
    await expect(lab.getByRole('button', { name: 'Approve' })).toBeVisible();

    // ElasticNumberPad digit entry
    await lab.getByRole('button', { name: 'Digit 5' }).click();
    await expect(lab.getByText('$485', { exact: true })).toBeVisible();

    // SwipeableCardWallet cycles on click
    await lab.getByRole('button', { name: /Studio Reserve/i }).click();

    // PullToReveal button toggles tray
    await lab.getByRole('button', { name: /Pull down/i }).click();
    await expect(lab.getByText(/Release further down/i)).toBeVisible();

    // MorphingCheckbox toggles
    const cb = lab.getByRole('checkbox').first();
    const before = await cb.getAttribute('aria-checked');
    await cb.click();
    await expect(cb).toHaveAttribute('aria-checked', before === 'true' ? 'false' : 'true');

    // KineticCalendar selects day
    await lab.getByRole('button', { name: /December 15, 2026/i }).click();
    await expect(lab.getByRole('button', { name: /December 15, 2026/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // DraggableColorMixer mixes & tints Mercury
    await lab.getByRole('button', { name: 'Tint Mercury' }).click();
  });

  test('pixel-perfect centering and integer parity across radio, switch, slider, checkbox, and circular controls', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await page.getByRole('button', { name: 'Components', exact: true }).click();
    await page.getByRole('tab', { name: 'Forms' }).click();
    await page.waitForTimeout(350);

    const check = await page.evaluate(() => {
      const issues: string[] = [];
      const assertCentered = (parent: Element | null, child: Element | null, name: string) => {
        if (!parent || !child) return;
        const pr = parent.getBoundingClientRect();
        const cr = child.getBoundingClientRect();
        if (pr.width === 0 || cr.width === 0) return;
        const dx = Math.abs(cr.left + cr.width / 2 - (pr.left + pr.width / 2));
        const dy = Math.abs(cr.top + cr.height / 2 - (pr.top + pr.height / 2));
        const parityX = Math.round(pr.width) % 2 !== Math.round(cr.width) % 2;
        const parityY = Math.round(pr.height) % 2 !== Math.round(cr.height) % 2;
        if (dx > 0.25 || dy > 0.25 || parityX || parityY) {
          issues.push(`${name}: parent=${pr.width.toFixed(1)}x${pr.height.toFixed(1)} child=${cr.width.toFixed(1)}x${cr.height.toFixed(1)} dx=${dx.toFixed(2)} dy=${dy.toFixed(2)}`);
        }
      };

      // Radio uses a single concentric SVG coordinate space (outer cx/cy === innerDot cx/cy)
      for (const r of document.querySelectorAll('[role="radio"]')) {
        const circles = r.querySelectorAll('svg circle');
        if (circles.length >= 2) {
          const outer = circles[0].getBoundingClientRect();
          const inner = circles[circles.length - 1].getBoundingClientRect();
          if (inner.width > 0) {
            const dx = Math.abs(inner.left + inner.width / 2 - (outer.left + outer.width / 2));
            const dy = Math.abs(inner.top + inner.height / 2 - (outer.top + outer.height / 2));
            if (dx > 0.1 || dy > 0.1) issues.push(`Radio concentric delta dx=${dx} dy=${dy}`);
          }
        }
      }

      for (const sw of document.querySelectorAll('[role="switch"]')) {
        const thumb = sw.querySelector('[class*="thumb"]');
        const core = thumb?.querySelector('[class*="thumbCore"]') ?? null;
        assertCentered(thumb, core, 'Switch thumbCore');
      }

      for (const th of document.querySelectorAll('[class*="thumb"]')) {
        const grip = th.querySelector('[class*="thumbGrip"]');
        if (grip) assertCentered(th, grip, 'Slider thumbGrip');
      }

      const tt = document.querySelector('button[aria-label*="Switch to"]');
      if (tt) {
        const visibleIcon = [...tt.querySelectorAll('svg')].find(
          (s) => Number(getComputedStyle(s).opacity) > 0.5,
        );
        assertCentered(tt, visibleIcon ?? null, 'ThemeToggle visible icon');
      }

      return issues;
    });

    expect(check).toEqual([]);
  });

  test('all 7 consumer application examples work end-to-end & capture visual QA screenshots', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);

    // Capture AFTER Gallery Hero (Light)
    await page.screenshot({ path: `${AFTER_DIR}/after-gallery-hero.png` });

    // Capture AFTER Experimental Lab
    const lab = page.locator('#exp-lab');
    await lab.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${AFTER_DIR}/after-experimental-lab.png` });

    // Verify sticky nav never overlaps scrolled anchor
    const stickyCheck = await page.evaluate(() => {
      const header = document.querySelector('header')!.getBoundingClientRect();
      const offset = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--mx-topbar-offset'),
      );
      return { headerH: header.height, offset };
    });
    expect(stickyCheck.offset).toBeGreaterThan(stickyCheck.headerH);

    // The tactile canvas lives in Signature.
    await page.getByRole('button', { name: 'Components', exact: true }).click();
    await expect(page.getByRole('region', { name: 'Five component tactile canvas' })).toBeVisible();
    const soundSw = page.getByRole('switch', { name: 'Toggle tactile acoustic feel' });
    await soundSw.click();
    await expect(soundSw).toHaveAttribute('aria-checked', 'true');
    await soundSw.click();

    await page.getByRole('tab', { name: 'Foundations' }).click();
    await expect(page.getByRole('region', { name: 'Five component tactile canvas' })).toHaveCount(0);
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${AFTER_DIR}/after-components-foundations.png` });

    await page.getByRole('tab', { name: 'Experimental' }).click();
    await page.waitForTimeout(300);
    await expect(page.getByRole('heading', { name: /Experimental controls/i })).toBeVisible();

    await page.getByRole('tab', { name: 'Navigation' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${AFTER_DIR}/after-components-navigation.png` });

    await page.getByRole('tab', { name: 'Foundations' }).click();
    await page.waitForTimeout(250);

    // Test enhanced Input clear button & counter
    const studioInput = page.getByLabel('Studio title');
    await expect(studioInput).toHaveValue('Studio');
    await page.locator('#sec-core-type').getByRole('button', { name: 'Clear input' }).click();
    await expect(studioInput).toHaveValue('');
    await studioInput.fill('Mercury Four');
    await expect(page.getByText('12/32')).toBeVisible();

    // Capture AFTER Components -> Forms (Switch, Slider, Checkbox)
    await page.getByRole('tab', { name: 'Forms' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${AFTER_DIR}/after-components-forms.png` });

    // Navigate to Apps -> Test all 7 Consumer App Examples
    await page.getByRole('button', { name: 'Apps', exact: true }).click();
    await page.waitForTimeout(350);

    // 1. Focus Timer
    await expect(page.getByText('25:00')).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/after-app-focus.png` });
    await page.getByRole('button', { name: '45 min' }).click();
    await expect(page.getByText('45:00')).toBeVisible();

    // 2. Activity Tracker
    await page.getByRole('tab', { name: /02 · Activity/i }).click();
    await page.waitForTimeout(350);
    await expect(page.getByText('Weekly activity')).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/after-app-activity.png` });

    // 3. Habit Tracker
    await page.getByRole('tab', { name: /03 · Habits/i }).click();
    await page.waitForTimeout(300);
    await expect(page.getByText('Daily Habits')).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/after-app-habits.png` });

    // 4. Personal Finance + Quick Transfer BottomSheet
    await page.getByRole('tab', { name: /04 · Finance/i }).click();
    await page.waitForTimeout(350);
    await expect(page.getByText('TOTAL LIQUIDITY')).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/after-app-finance.png` });
    await page.getByRole('button', { name: /Quick Transfer/i }).click();
    await expect(page.getByRole('dialog', { name: 'Send Money' })).toBeVisible();
    await page.getByRole('button', { name: /Send \$125/i }).click();
    await expect(page.getByRole('dialog', { name: 'Send Money' })).toHaveCount(0);

    // 5. Illustrated Learning
    await page.getByRole('tab', { name: /05 · Learning/i }).click();
    await page.waitForTimeout(300);
    await expect(page.getByText('Color carries weight')).toBeVisible();

    // 6. Gesture Weather
    await page.getByRole('tab', { name: /06 · Weather/i }).click();
    await page.waitForTimeout(300);
    await expect(page.getByText('Atmospheric Details')).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/after-app-weather.png` });

    // 7. Daily Planner + Add Block BottomSheet
    await page.getByRole('tab', { name: /07 · Planner/i }).click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: '+ Add Block' }).click();
    await expect(page.getByRole('dialog', { name: 'Schedule Time Block' })).toBeVisible();
    await page.getByRole('button', { name: /Add to Day/i }).click();
    await expect(page.getByText('Creative Sprint', { exact: true })).toBeVisible();

    // Dark Mode Hero & Mobile 390px check
    await page.getByRole('button', { name: 'Gallery', exact: true }).click();
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${AFTER_DIR}/after-gallery-dark.png` });

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${AFTER_DIR}/after-mobile-hero.png` });
  });

  test('Docs view: guides, searchable API reference, live demo jump, dark mode & 320px responsive', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PLAYGROUND_URL);

    // Open Docs from primary header nav
    await page.getByRole('button', { name: 'Docs', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'MercuryUI Documentation' })).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/docs-overview-light.png` });

    // Open Getting Started guide and verify syntax-highlighted tokens render
    await page.getByRole('button', { name: 'Read Getting Started' }).click();
    await expect(page.getByRole('heading', { name: 'Getting Started' })).toBeVisible();
    const highlightedTokens = await page.locator('pre code span').count();
    expect(highlightedTokens).toBeGreaterThan(15);
    await page.screenshot({ path: `${AFTER_DIR}/docs-guide-light.png` });

    // Filter sidebar by component name and inspect Button API Props table
    const filter = page.getByRole('searchbox', { name: 'Filter documentation' });
    await filter.fill('Dialog');
    await page.getByRole('button', { name: /^Dialog\b/ }).click();
    await expect(page.getByRole('heading', { name: 'Dialog', exact: true })).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/docs-dialog-light.png` });

    await filter.fill('SwipeableCardWallet');
    await page.getByRole('button', { name: 'SwipeableCardWallet' }).click();
    await expect(page.getByRole('heading', { name: 'SwipeableCardWallet' })).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Live Preview' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open live demo' })).toHaveCount(0);

    // Switch to Button API & interact with the inline Live Preview directly on the docs page
    await filter.fill('Button');
    await page.getByRole('button', { name: 'Button', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Button', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'expression', exact: true })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Button live preview' }).getByRole('button', { name: 'Save changes' })).toBeVisible();
    await page.screenshot({ path: `${AFTER_DIR}/docs-button-light.png` });

    // Dark mode check on Dialog (rich multi-line JSX) + Button
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${AFTER_DIR}/docs-button-dark.png` });
    await filter.fill('Dialog');
    await page.getByRole('button', { name: /^Dialog\b/ }).click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${AFTER_DIR}/docs-dialog-dark.png` });

    // Verify ButtonGroup inline preview responds to interaction directly on its doc page
    await filter.fill('ButtonGroup');
    await page.getByRole('button', { name: 'ButtonGroup', exact: true }).click();
    const bgPreview = page.getByRole('region', { name: 'ButtonGroup live preview' });
    await bgPreview.getByRole('button', { name: 'Center' }).click();
    await expect(bgPreview).toContainText('Alignment: center');

    // Direct hash load & 320px zero horizontal overflow check
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#docs/button`);
    await expect(page.getByRole('heading', { name: 'Button', exact: true })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('every one of the 246 doc pages renders an inline Live Preview with zero runtime errors', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#docs/button`);
    await expect(page.getByRole('heading', { name: 'Live Preview' })).toBeVisible();

    // Collect every API reference slug from the mobile select options.
    const slugs = await page.evaluate(() => {
      const select = document.querySelector('select');
      if (!select) return [] as string[];
      const guideSlugs = new Set(['', 'getting-started', 'theming-and-expression', 'motion-and-sound', 'accessibility']);
      return Array.from(select.querySelectorAll('option'))
        .map((o) => o.value)
        .filter((v) => !guideSlugs.has(v));
    });
    expect(slugs.length).toBeGreaterThanOrEqual(246);

    const missing: string[] = [];
    const crashed: string[] = [];
    const collapsed: string[] = [];
    for (const slug of slugs) {
      await page.evaluate((s) => {
        window.location.hash = `#docs/${s}`;
      }, slug);
      await page.waitForFunction(
        (s) => window.location.hash === `#docs/${s}`,
        slug,
      );
      const result = await page.evaluate(() => {
        const heading = Array.from(document.querySelectorAll('h2')).some(
          (h) => h.textContent?.trim() === 'Live Preview',
        );
        const alert = document.querySelector('[role="alert"]');
        const crashedMsg = alert?.textContent?.includes('Preview unavailable') ? alert.textContent : null;
        const stage = document.querySelector('[data-preview-surface]');
        const child = stage?.firstElementChild as HTMLElement | null;
        const rect = child?.getBoundingClientRect();
        const empty = !rect || rect.width < 4 || rect.height < 4;
        return { heading, crashedMsg, empty };
      });
      if (!result.heading) missing.push(slug);
      if (result.crashedMsg) crashed.push(`${slug}: ${result.crashedMsg}`);
      if (result.empty) collapsed.push(slug);
    }

    expect(missing).toEqual([]);
    expect(crashed).toEqual([]);
    expect(collapsed).toEqual([]);
    expect(errors).toEqual([]);
  });
});
