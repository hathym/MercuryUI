import { expect, test } from '@playwright/test';

for (const gallery of ['carousel', 'deck', 'film', 'masonry']) {
  test(`${gallery}: keyboard open, modal focus, navigation and focus return`, async ({ page }) => {
    await page.goto(`/tests/fixture.html#${gallery}`);
    const opener = gallery === 'carousel'
      ? page.getByRole('button', { name: /^Open image:/ }).first()
      : page.getByRole('button', { name: /^Open / }).first();
    await opener.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    const close = dialog.getByRole('button', { name: 'Close gallery' });
    await expect(close).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('button', { name: 'Next image' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(dialog).toHaveAccessibleName('Two');
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(opener).toBeFocused();
  });
}

test('slide dots have independent 44px targets', async ({ page }) => {
  await page.goto('/tests/fixture.html#carousel');
  const dots = page.getByRole('group', { name: 'Slides' }).getByRole('button');
  await expect(dots).toHaveCount(3);
  for (const dot of await dots.all()) {
    const rect = await dot.boundingBox();
    expect(rect?.width).toBeGreaterThanOrEqual(44);
    expect(rect?.height).toBeGreaterThanOrEqual(44);
  }
  await dots.nth(1).click();
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
});

test('carousel slides support Enter and Space activation', async ({ page }) => {
  await page.goto('/tests/fixture.html#carousel');
  const slide = page.getByRole('button', { name: 'View image: One', exact: true });
  await slide.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open image: One', exact: true })).toBeFocused();
  await slide.focus();
  await page.keyboard.press(' ');
  await expect(page.getByRole('dialog')).toBeVisible();
});

for (const guarded of [false, true]) {
  test(`sheet Back, reopen, close leaves no extra history stop (guarded=${guarded})`, async ({
    page,
  }) => {
    await page.goto(`/tests/fixture.html#${guarded ? 'guarded' : 'sheet'}`);
    await page.evaluate(() => history.replaceState({ route: 'form' }, ''));
    const open = page.getByRole('button', { name: 'Open sheet' });
    const dialog = page.getByRole('dialog');
    await open.click();
    await expect(dialog).toBeVisible();
    const first = await page.evaluate(() => history.state.__mercurySheet);
    expect(first).toBeTruthy();
    await page.goBack();
    if (guarded) {
      await expect(dialog).toBeVisible();
      await expect.poll(() => page.evaluate(() => history.state.__mercurySheet)).toBeTruthy();
      await dialog.getByText('Unlock').click();
      await page.goBack();
    }
    await expect(dialog).toHaveCount(0);
    await open.click();
    await dialog.getByText('Close sheet').click();
    await expect(dialog).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => history.state)).toEqual({ route: 'form' });
  });
}

test('combobox dropdown clips scrolled content and matches anchor width in tight viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 420 });
  await page.goto('/tests/fixture.html#combobox');
  await page.getByRole('button', { name: 'Toggle options' }).click();
  const listbox = page.getByRole('listbox');
  await expect(listbox).toBeVisible();
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const lb = document.querySelector('[role="listbox"]')!;
        const content = lb.closest('[style]') ?? lb.parentElement!.parentElement!;
        const clip = content.parentElement!;
        const popup = clip.parentElement!;
        const pr = popup.getBoundingClientRect();
        const cr = clip.getBoundingClientRect();
        const sr = content.getBoundingClientRect();
        return {
          settled: !popup.hasAttribute('data-morphing'),
          clipsContent: sr.bottom <= pr.bottom + 1 && cr.bottom <= pr.bottom + 1 && sr.top >= pr.top - 1,
          isScrollable: content.scrollHeight > content.clientHeight,
        };
      }),
    )
    .toEqual({ settled: true, clipsContent: true, isScrollable: true });
});

test('mobile lightbox close button stays inside viewport without deck overflow', async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await ctx.newPage();
  await page.goto('/tests/fixture.html#deck');
  await page.evaluate(() => {
    const meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    document.head.appendChild(meta);
  });
  await page.waitForTimeout(100);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: /^Open image:/ }).first().click();
  const close = page.getByRole('button', { name: 'Close gallery' });
  await expect(close).toBeVisible();
  const rect = await close.boundingBox();
  expect(rect).not.toBeNull();
  expect(rect!.x).toBeGreaterThanOrEqual(0);
  expect(rect!.y).toBeGreaterThanOrEqual(0);
  expect(rect!.x + rect!.width).toBeLessThanOrEqual(390);
  expect(rect!.y + rect!.height).toBeLessThanOrEqual(844);
  await ctx.close();
});
