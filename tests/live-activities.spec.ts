import { expect, test } from '@playwright/test';

test('live activities support drag, reversal, timer controls and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 660 });
  await page.goto('/tests/playground.html');
  const studio = page.getByRole('region', { name: 'Live activities' });
  const trigger = studio.locator('button[aria-expanded]');
  const check = (open: boolean) => expect(trigger).toHaveAttribute('aria-expanded', String(open));
  const drag = async (dy: number) => {
    await trigger.scrollIntoViewIfNeeded();
    const box = (await trigger.boundingBox())!;
    const x = box.x + 40, y = box.y + 20;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + dy, { steps: 10 });
    await page.mouse.up();
  };

  await trigger.click();
  await check(true);
  await studio.getByLabel('Pause').click();
  await check(true);
  await page.keyboard.press('Escape');
  await check(false);
  await expect(trigger).toHaveCSS('height', '48px');
  await drag(105);
  await check(true);
  await expect(trigger).toHaveCSS('height', '68px');
  await drag(-95);
  await check(false);
  await studio.getByLabel('Remove timer').click();
  await expect(studio.getByLabel('Remove timer')).toHaveCount(0);
  await studio.getByText('Add timer').click();
  await expect(studio.getByLabel('Remove timer')).toBeVisible();

  await trigger.press('Enter');
  await expect.poll(async () => {
    const height = (await trigger.boundingBox())!.height;
    return height > 48 && height < 68;
  }, { intervals: [16] }).toBe(true);
  await trigger.press('Enter');
  await check(false);
  await expect(trigger).toHaveCSS('height', '48px');
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await trigger.press('Enter');
  await check(true);
  await trigger.press('Space');
  await check(false);
});
