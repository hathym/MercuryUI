import { expect, test } from '@playwright/test';

const TOAST_FIXTURE = '/tests/fixture.html#toast';
const PLAYGROUND_URL = '/tests/playground.html';

async function openToastFixture(page: import('@playwright/test').Page) {
  await page.goto(TOAST_FIXTURE);
  await page.waitForFunction(() => Boolean((window as unknown as { __toast?: unknown }).__toast));
}

test.describe('Morphing Toast (Ding-inspired)', () => {
  test('4-phase lifecycle, spring expansion, and in-place morphing', async ({ page }) => {
    await openToastFixture(page);

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.success('Saved');
    });

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveAttribute('data-type', 'success');
    await expect(pill).toHaveAttribute('data-phase', 'open', { timeout: 2000 });

    // Wait for spring to expand past the initial 44px badge
    await expect
      .poll(async () => (await pill.boundingBox())?.width ?? 0, { timeout: 2000 })
      .toBeGreaterThan(95);

    const widthShort = (await pill.boundingBox())!.width;

    // A second quick toast morphs the same slot in place rather than stacking
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.info('Exported release archive with full bundle report');
    });

    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveAttribute('data-type', 'info');
    await expect(pill.getByText('Exported release archive with full bundle report')).toBeVisible();

    await expect
      .poll(async () => (await pill.boundingBox())?.width ?? 0, { timeout: 2000 })
      .toBeGreaterThan(widthShort + 60);

    // Dismiss transitions through closing -> exit -> removed
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.dismiss();
    });
    await expect(pill).toHaveCount(0, { timeout: 2500 });
  });

  test('duplicate collapsing increments repeat counter (×2, ×3)', async ({ page }) => {
    await openToastFixture(page);

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.info('Copied');
      t.info('Copied');
      t.info('Copied');
    });

    const slots = page.locator('[data-toast-slot]');
    await expect(slots).toHaveCount(1);
    await expect(slots.first()).toContainText('Copied');
    await expect(slots.first()).toContainText('×3');
  });

  test('caller ownership protects newer toast from stale updates and dismissals', async ({ page }) => {
    await openToastFixture(page);

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      const firstId = t.loading('Old upload…');
      t.success('Fresh message');
      t.update(firstId, { type: 'error', title: 'Hijacked!' });
      t.dismiss(firstId);
    });

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveAttribute('data-type', 'success');
    await expect(pill).toContainText('Fresh message');
    await expect(pill).not.toContainText('Hijacked!');
  });

  test('promise morphs loading -> success and announces via persistent live regions', async ({ page }) => {
    await openToastFixture(page);

    const statusRegion = page.getByRole('status');
    const alertRegion = page.getByRole('alert');
    await expect(statusRegion).toBeAttached();
    await expect(alertRegion).toBeAttached();

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      void t.promise(
        new Promise<string>((resolve) => setTimeout(() => resolve('v0.4.0'), 250)),
        {
          loading: 'Publishing…',
          success: (ver) => `Published ${ver}`,
          error: 'Publish failed',
        },
      );
    });

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveAttribute('data-type', 'loading');
    await expect(statusRegion).toContainText('Publishing…');

    await expect(pill).toHaveAttribute('data-type', 'success', { timeout: 2000 });
    await expect(pill).toContainText('Published v0.4.0');
    await expect(statusRegion).toContainText('Published v0.4.0');

    // Error uses assertive alert live region
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.error('Payment failed', { description: 'Card declined' });
    });
    await expect(alertRegion).toContainText('Payment failed. Card declined');
  });

  test('synchronous action patch morphs in place; void action closes immediately', async ({ page }) => {
    await openToastFixture(page);

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.success('Message deleted', {
        action: {
          label: 'Undo',
          onClick: () => ({ type: 'info', title: 'Restored', description: 'Back in inbox' }),
        },
      });
    });

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveAttribute('data-phase', 'open', { timeout: 2000 });
    const undoBtn = page.getByRole('button', { name: 'Undo' });
    await expect(undoBtn).toBeVisible();
    await undoBtn.click();

    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveAttribute('data-type', 'info');
    await expect(pill).toContainText('Restored');
    await expect(undoBtn).toHaveCount(0);

    // Void action closes
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.info('Session ending', {
        action: {
          label: 'Dismiss now',
          onClick: () => {},
        },
      });
    });

    const closeAction = page.getByRole('button', { name: 'Dismiss now' });
    await expect(closeAction).toBeVisible();
    await closeAction.click();
    await expect(pill).toHaveCount(0, { timeout: 2000 });
  });

  test('held modes: list, queue, and replace', async ({ page }) => {
    await openToastFixture(page);

    // 1. list (default): error stays, quick toast opens next to it
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.configure({ held: 'list' });
      t.error('Sync failed');
      t.success('Copied link');
    });

    const slots = page.locator('[data-toast-slot]');
    await expect(slots).toHaveCount(2);
    await expect(page.locator('[data-toast-viewport]')).toHaveAttribute('data-list', '');

    await page.evaluate(() => {
      (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast.dismiss(undefined, { immediate: true });
    });
    await expect(slots).toHaveCount(0, { timeout: 1500 });

    // 2. queue: quick toast waits until held error is dismissed
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.configure({ held: 'queue' });
      t.error('First held error');
      t.success('Queued success');
    });

    await expect(slots).toHaveCount(1);
    await expect(slots.first()).toContainText('First held error');

    // Close the held error via its close button
    await expect(page.locator('[data-toast-viewport] [data-phase]')).toHaveAttribute('data-phase', 'open', {
      timeout: 3000,
    });
    const dismissBtn = page.getByRole('button', { name: 'Dismiss notification' });
    await expect(dismissBtn).toBeVisible();
    // Let the pill finish expanding before clicking the trailing dismiss button in WebKit.
    await page.waitForTimeout(300);
    await dismissBtn.click();

    await expect(slots).toHaveCount(1, { timeout: 4000 });
    await expect(slots.first()).toContainText('Queued success', { timeout: 4000 });

    await page.evaluate(() => {
      (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast.dismiss(undefined, { immediate: true });
    });
    await expect(slots).toHaveCount(0, { timeout: 1500 });

    // 3. replace: always one toast, even replacing a held error
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.configure({ held: 'replace' });
      t.error('Held error');
      t.success('Replaced inline');
    });

    await expect(slots).toHaveCount(1);
    await expect(slots.first()).toContainText('Replaced inline');
  });

  test('keyboard shortcuts: Alt+T focuses toast, Esc dismisses (except inside input)', async ({ page }) => {
    await openToastFixture(page);

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.error('Action required', { description: 'Verify token' });
    });

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveAttribute('data-phase', 'open', { timeout: 2000 });

    // Focus input: Escape should NOT dismiss the toast
    const input = page.getByLabel('Busy field');
    await input.focus();
    await page.keyboard.press('Escape');
    await expect(pill).toHaveCount(1);

    // Alt+T moves focus into the toast's dismiss button
    await page.keyboard.press('Alt+t');
    const closeBtn = page.getByRole('button', { name: 'Dismiss notification' });
    await expect(closeBtn).toBeFocused();

    // Escape now dismisses the focused toast and restores focus to prior element
    await page.keyboard.press('Escape');
    await expect(pill).toHaveCount(0, { timeout: 2000 });
    await expect(input).toBeFocused();
  });

  test('reduced motion, Mercury materials, and backwards-compatible useToast().add()', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openToastFixture(page);

    await page.getByRole('button', { name: 'Legacy Accent' }).click();
    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveAttribute('data-type', 'success');
    await expect(pill).toContainText('Legacy accent');

    // Material + filled attributes apply cleanly
    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.info('Butter pill', { material: 'butter' });
    });
    await expect(pill).toHaveAttribute('data-material', 'butter');
    await expect(pill).toContainText('Butter pill');
  });

  test('playground Feedback section Morphing Toast Studio works at 320px without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#components/feedback/sec-fb-toast`);

    await expect(page.getByRole('heading', { name: 'Morphing Toast' })).toBeVisible();
    await page.getByRole('button', { name: 'Undo morph' }).click();

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveAttribute('data-phase', 'open', { timeout: 2000 });
    await expect(pill).toContainText('Message deleted');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    await pill.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(pill).toContainText('Message restored');
  });

  test('Gallery Exhibit 05 Morphing Toast Studio & Signature toast triggers work interactively', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(`${PLAYGROUND_URL}#gallery/exp-toast-studio`);

    const galleryExhibit = page.locator('#exp-toast-studio');
    await expect(galleryExhibit.getByRole('heading', { name: 'One pill that morphs in place.' })).toBeVisible();

    await galleryExhibit.getByRole('button', { name: 'Avatar + dual actions' }).click();
    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveAttribute('data-phase', 'open', { timeout: 2000 });
    await expect(pill).toContainText('Alex Rivera');

    await pill.getByRole('button', { name: 'Accept' }).click();
    await expect(pill).toContainText('Invite accepted');

    // Switch viewport position to Bottom Right
    await galleryExhibit.getByRole('button', { name: 'Bottom Right' }).click();
    await expect(page.locator('[data-toast-viewport]')).toHaveAttribute('data-position', 'bottom-right');

    // Components -> Signature quick morph triggers
    await page.goto(`${PLAYGROUND_URL}#components/signature/sec-sig-toasts`);
    const sigSection = page.locator('#sec-sig-toasts');
    await sigSection.getByRole('button', { name: 'Butter undo' }).click();
    await expect(pill).toHaveAttribute('data-material', 'butter');
    await expect(pill).toContainText('Draft deleted');
  });

  test('pointer swipe toward viewport edge flings and dismisses toast', async ({ page }) => {
    await openToastFixture(page);

    await page.evaluate(() => {
      const t = (window as unknown as { __toast: typeof import('@mercuryui/ui').toast }).__toast;
      t.error('Swipe me away');
    });

    const pill = page.locator('[data-toast-viewport] [data-phase]');
    await expect(pill).toHaveAttribute('data-phase', 'open', { timeout: 2000 });

    const box = (await pill.boundingBox())!;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;

    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx + 120, cy - 60, { steps: 6 });
    await page.mouse.up();

    await expect(pill).toHaveCount(0, { timeout: 2000 });
  });
});
