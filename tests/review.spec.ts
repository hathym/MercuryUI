import { expect, test } from '@playwright/test';

test('a declined drag dismissal restores the sheet until the parent accepts', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/tests/fixture.html#guarded-fluid');
  const trigger = page.getByRole('button', { name: 'Open fluid sheet' });
  await trigger.press('Enter');
  const sheet = page.getByRole('dialog');
  await expect(sheet).toHaveCSS('height', '336px');
  const dragDown = async () => {
    const box = (await sheet.boundingBox())!;
    const x = box.x + box.width / 2;
    await page.mouse.move(x, box.y + 10);
    await page.mouse.down();
    await page.mouse.move(x, box.y + 285, { steps: 10 });
    await page.mouse.up();
  };
  await dragDown();
  await expect(sheet).toContainText('Close declined');
  await expect(sheet).toHaveCSS('height', '336px');
  await dragDown();
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('selection pill tracks selection and resizing without ResizeObserver', async ({ page }) => {
  await page.addInitScript(() => { Reflect.deleteProperty(window, 'ResizeObserver'); });
  await page.goto('/tests/fixture.html#radiogroups');
  const group = page.getByRole('radiogroup', { name: 'Range' });
  const pill = group.locator('> span').first();
  await group.getByRole('radio', { name: 'Day' }).press('End');
  const month = group.getByRole('radio', { name: 'Month' });
  await expect(month).toBeChecked();
  const alignmentError = () => group.evaluate(el => {
    const active = el.querySelector('[aria-checked="true"]')!.getBoundingClientRect();
    const indicator = el.querySelector(':scope > span')!.getBoundingClientRect();
    return Math.max(Math.abs(active.left - indicator.left), Math.abs(active.right - indicator.right));
  });
  await expect(pill).toBeVisible();
  await expect.poll(alignmentError).toBeLessThan(1.5);
  await month.evaluate(el => { el.style.minWidth = '160px'; });
  await page.setViewportSize({ width: 600, height: 800 });
  await expect.poll(alignmentError).toBeLessThan(1.5);
});

test('closing before the first morph frame releases the portal', async ({ page }) => {
  await page.goto('/tests/fixture.html#morph');
  await page.getByRole('button', { name: 'Open and immediately close' }).click();
  await expect(page.getByRole('button', { name: 'Open details' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByTestId('popup')).toHaveCount(0);
  await expect(page.locator('[data-morphing]')).toHaveCount(0);
});

test('a closing morph can reopen in place and then return keyboard focus', async ({ page }) => {
  await page.goto('/tests/fixture.html#morph');
  const trigger = page.getByRole('button', { name: 'Open details' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const popup = page.getByTestId('popup');
  await expect(popup).toBeVisible();
  await expect.poll(() => popup.evaluate(el => el.style.transform)).toBe('');
  // Reopen while closing, after at least one frame has moved the popup.
  const reversed = await popup.evaluate(async el => {
    const trigger = document.querySelector<HTMLButtonElement>('[aria-expanded="true"]')!;
    el.setAttribute('data-instance', 'reversing');
    el.querySelector('button')!.click();
    const frame = () => new Promise(requestAnimationFrame);
    await frame(); await frame();
    const moving = el.isConnected && !!el.style.transform && trigger.getAttribute('aria-expanded') === 'false';
    trigger.click();
    return moving;
  });
  expect(reversed).toBe(true);
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(() => popup.evaluate(el => el.style.transform)).toBe('');
  await expect(popup).toHaveAttribute('data-instance', 'reversing');
  await page.keyboard.press('Escape');
  await expect(popup).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('reduced-motion keyboard dismiss unmounts without a spatial morph', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/tests/fixture.html#morph');
  const trigger = page.getByRole('button', { name: 'Open details' });
  await trigger.press('Enter');
  const popup = page.getByTestId('popup');
  await expect(popup).toHaveAttribute('data-motion', 'reduced');
  await expect(popup).toHaveCSS('transform', 'none');
  await page.keyboard.press('Escape');
  await expect(popup).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('password fields participate in native validation, autofill and submission', async ({ page }) => {
  await page.goto('/tests/fixture.html#controls');
  const current = page.getByLabel('Current password');
  const next = page.getByLabel('New password');
  await expect(current).toHaveAttribute('autocomplete', 'current-password');
  await expect(next).toHaveAttribute('autocomplete', 'new-password');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(current).toBeFocused();
  expect(await current.evaluate(el => (el as HTMLInputElement).validity.valueMissing)).toBe(true);
  await current.fill('example');
  await next.fill('replacement');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByTestId('submitted')).toHaveText('true');
});

test('removable chips honor disabled and expose distinct accessible names', async ({ page }) => {
  await page.goto('/tests/fixture.html#controls');
  const locked = page.getByRole('button', { name: 'Remove Locked' });
  await expect(locked).toBeDisabled();
  await locked.evaluate(el => (el as HTMLButtonElement).click());
  await expect(page.getByTestId('removed')).toHaveText('none');
  await page.getByRole('button', { name: 'Remove design tag' }).press('Enter');
  await expect(page.getByTestId('removed')).toHaveText('design');
  const combo = page.getByRole('button', { name: 'Combo', exact: true });
  await expect(combo).toHaveAttribute('aria-pressed', 'false');
  await combo.click();
  await expect(combo).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('combo-selected')).toHaveText('true');
  await page.getByRole('button', { name: 'Remove Combo' }).click();
  await expect(page.getByTestId('removed')).toHaveText('combo');
});

test('signed charts draw negatives below zero, positives above, and zero bars flat', async ({ page }) => {
  await page.goto('/tests/fixture.html#charts');
  const bars = page.getByRole('img', { name: 'Bar chart' }).locator('rect[rx]');
  await expect(bars).toHaveCount(3);
  const [negative, zero, positive] = await bars.evaluateAll(els => els.map(el => ({
    y: Number(el.getAttribute('y')), h: Number(el.getAttribute('height')),
  })));
  expect(zero.h).toBe(0);
  expect(negative.y).toBe(zero.y);
  expect(negative.h).toBeGreaterThan(0);
  expect(positive.y + positive.h).toBeCloseTo(zero.y);
  expect(positive.h).toBeCloseTo(negative.h);
  const chart = page.getByRole('img', { name: 'Line chart' });
  const [start, end] = await chart.locator('path[style*="stroke:"]').evaluate(el => {
    const path = el as SVGPathElement;
    return [path.getPointAtLength(0).y, path.getPointAtLength(path.getTotalLength()).y];
  });
  expect(start).toBeCloseTo(negative.y + negative.h);
  expect(end).toBeCloseTo(positive.y);
  const area = await chart.locator('path[fill]').getAttribute('d');
  expect(area).toMatch(new RegExp(` ${zero.y.toFixed(1)} Z$`));
});

test('chart marks and gradient stops resolve theme colors', async ({ page }) => {
  // Disable .barRect's 160ms fill transition so theme token swaps settle synchronously.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/tests/fixture.html#charts');
  const chart = page.getByRole('img', { name: 'Line chart' });
  const bars = page.getByRole('img', { name: 'Bar chart' }).locator('rect[rx]');
  const colors = async (theme: string) => {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    return {
      bar: await bars.first().evaluate(el => getComputedStyle(el).fill),
      line: await chart.locator('path[style*="stroke:"]').evaluate(el => getComputedStyle(el).stroke),
      stop: await chart.locator('stop').first().evaluate(el => getComputedStyle(el).stopColor),
    };
  };
  const dark = await colors('dark');
  const light = await colors('light');
  for (const mark of ['bar', 'line', 'stop'] as const) {
    expect(dark[mark]).not.toBe(light[mark]);
  }
  expect(dark.line).toBe(dark.stop);
  expect(light.line).toBe(light.stop);
});

test('donut segments support keyboard activation', async ({ page }) => {
  await page.goto('/tests/fixture.html#charts');
  const segment = page.getByRole('button', { name: 'One: 2 (40%)' });
  await segment.focus();
  await page.keyboard.press('Enter');
  await expect(segment).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press(' ');
  await expect(segment).toHaveAttribute('aria-pressed', 'false');
  const legendOne = page.getByRole('group', { name: 'Chart legend' }).getByRole('button', { name: /One/ });
  await legendOne.click();
  await expect(legendOne).toHaveAttribute('aria-pressed', 'true');
  await expect(segment).toHaveAttribute('aria-pressed', 'true');
});

test('charts handle duplicate labels, custom value formatting and zero totals', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  await page.goto('/tests/fixture.html#chart-edges');
  const bar = page.getByRole('img', { name: 'Bar chart' });
  await expect(bar.locator('rect[rx]')).toHaveCount(2);
  const lineGroup = page.getByRole('group', { name: /Uneven line chart/ });
  const line = page.getByRole('img', { name: 'Uneven line chart' });
  const texts = await line.locator('text').allTextContents();
  expect(texts.filter(text => text.endsWith('%')).length).toBeGreaterThan(0);
  await lineGroup.focus();
  await page.keyboard.press('ArrowRight');
  await expect(lineGroup.getByRole('status')).toContainText('X');
  await expect(lineGroup.getByRole('status')).toContainText('1%');
  await expect(page.locator('svg circle[role="button"]')).toHaveCount(0);
  await expect(page.getByRole('group', { name: 'Chart legend' }).getByRole('button')).toHaveCount(2);
  expect(errors.filter(text => /unique "key"|same key/i.test(text))).toEqual([]);
});

test('segmented control and dock expose radiogroup semantics and keyboard navigation', async ({ page }) => {
  await page.goto('/tests/fixture.html#radiogroups');
  const segmented = page.getByRole('radiogroup', { name: 'Range' });
  const segmentRadios = segmented.getByRole('radio');
  await expect(segmentRadios).toHaveCount(3);
  await expect(segmentRadios.nth(0)).toHaveAttribute('aria-checked', 'true');
  await expect(segmentRadios.nth(0)).toHaveAttribute('tabindex', '0');
  await expect(segmentRadios.nth(1)).toHaveAttribute('tabindex', '-1');
  const segmentWidth = await segmented.evaluate(el => getComputedStyle(el).getPropertyValue('--active-tab-width'));
  expect(parseFloat(segmentWidth)).toBeGreaterThan(0);
  await segmentRadios.nth(0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(segmentRadios.nth(1)).toBeFocused();
  await expect(segmentRadios.nth(1)).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('segment')).toHaveText('week');
  await page.keyboard.press('End');
  await expect(segmentRadios.nth(2)).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('segment')).toHaveText('month');
  await page.keyboard.press('ArrowRight');
  await expect(segmentRadios.nth(0)).toBeFocused();
  await expect(segmentRadios.nth(0)).toHaveAttribute('aria-checked', 'true');

  const dock = page.getByRole('radiogroup', { name: 'Sections' });
  const dockRadios = dock.getByRole('radio');
  await expect(dockRadios).toHaveCount(3);
  await expect(dockRadios.nth(0)).toHaveAttribute('aria-checked', 'true');
  await expect(dockRadios.nth(1)).toBeDisabled();
  await dockRadios.nth(0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(dockRadios.nth(2)).toBeFocused();
  await expect(dockRadios.nth(2)).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('dock')).toHaveText('three');
  await page.keyboard.press('ArrowLeft');
  await expect(dockRadios.nth(0)).toBeFocused();
  await expect(dockRadios.nth(0)).toHaveAttribute('aria-checked', 'true');
  const dockWidth = await dock.evaluate(el => getComputedStyle(el).getPropertyValue('--active-tab-width'));
  expect(parseFloat(dockWidth)).toBeGreaterThan(0);

  const fallbackDock = page.getByRole('radiogroup', { name: 'Fallback dock' });
  await expect(fallbackDock.getByRole('radio', { name: 'First' })).toHaveAttribute('tabindex', '0');
  await expect(fallbackDock.getByRole('radio', { name: 'Disabled Active' })).toHaveAttribute('tabindex', '-1');
});

test('motion mode reacts to OS preference changes while mounted', async ({ page }) => {
  await page.goto('/tests/fixture.html#motion');
  const thumb = page.getByRole('switch', { name: 'Motion switch' }).locator('[data-motion]');
  await expect(thumb).toHaveAttribute('data-motion', 'liquid');
  const reducedIndicator = page.getByRole('radiogroup', { name: 'Reduced range' }).locator('[data-motion]');
  await expect(reducedIndicator).toHaveAttribute('data-motion', 'reduced');
  const nestedThumb = page.getByRole('switch', { name: 'Nested system switch' }).locator('[data-motion]');
  await expect(nestedThumb).toHaveAttribute('data-motion', 'liquid');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(thumb).toHaveAttribute('data-motion', 'reduced');
  await expect(nestedThumb).toHaveAttribute('data-motion', 'reduced');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(thumb).toHaveAttribute('data-motion', 'liquid');
  await expect(nestedThumb).toHaveAttribute('data-motion', 'liquid');
});

test('theme restores a stored preference after mount without hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));
  await page.addInitScript(() => localStorage.setItem('mx-theme', 'light'));
  await page.goto('/tests/fixture.html#theme');
  await expect(page.getByTestId('theme-state')).toHaveText('light:light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.getByTestId('theme-state')).toHaveText('dark:dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => localStorage.getItem('mx-theme'))).toBe('dark');
  expect(errors.filter(text => /hydration/i.test(text))).toEqual([]);
});

test('system theme follows prefers-color-scheme changes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/tests/fixture.html#theme');
  await expect(page.getByTestId('theme-state')).toHaveText('system:light');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.getByTestId('theme-state')).toHaveText('system:dark');
});

for (const view of ['carousel', 'film']) {
  test(`${view} loops through all items and wraps around`, async ({ page }) => {
    await page.goto(`/tests/fixture.html#${view}-loop`);
    const opener = page.getByRole('button', { name: /^Open image:/ });
    if (view === 'carousel') {
      const next = page.getByRole('button', { name: 'Next slide' });
      await next.click();
      await expect(opener).toHaveAttribute('aria-label', 'Open image: Two');
      await next.click();
      await expect(opener).toHaveAttribute('aria-label', 'Open image: Three');
      await next.click();
      await expect(opener).toHaveAttribute('aria-label', 'Open image: One');
      await page.getByRole('button', { name: 'Previous slide' }).click();
      await expect(opener).toHaveAttribute('aria-label', 'Open image: Three');
    } else {
      const stage = page.getByRole('region', { name: 'Filmstrip gallery' });
      await stage.focus();
      await page.keyboard.press('ArrowRight');
      await expect(opener).toHaveAttribute('aria-label', 'Open image: Two');
      await page.keyboard.press('ArrowRight');
      await expect(opener).toHaveAttribute('aria-label', 'Open image: Three');
      await page.keyboard.press('ArrowRight');
      await expect(opener).toHaveAttribute('aria-label', 'Open image: One');
      await page.keyboard.press('ArrowLeft');
      await expect(opener).toHaveAttribute('aria-label', 'Open image: Three');
    }
  });
}

test('deck loop exposes only the active copy and keeps it interactive', async ({ page }) => {
  await page.goto('/tests/fixture.html#deck-loop');
  // Let Swiper's initial ResizeObserver pass settle before interacting.
  await page.evaluate(() => new Promise<void>(resolve => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  const next = page.getByRole('button', { name: 'Next card' });
  const counter = page.locator('[aria-live="polite"]');
  await next.click();
  await expect(counter).toHaveText('2 / 3');
  await next.click();
  await expect(counter).toHaveText('3 / 3');
  await next.click();
  await expect(counter).toHaveText('1 / 3');
  const activeSlide = page.locator('.swiper-slide-active');
  await expect(activeSlide).not.toHaveAttribute('aria-hidden', 'true');
  await expect(activeSlide.locator('img')).toHaveAttribute('alt', 'One');
  await expect(page.locator('.swiper-slide img:not([alt=""])')).toHaveCount(1);
  await activeSlide.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleName('One');
});

test('lightbox horizontal swipe navigates and vertical drag dismisses without stale inline styles', async ({ page }) => {
  await page.goto('/tests/fixture.html#carousel');
  await page.getByRole('button', { name: /^Open image:/ }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const stage = dialog.locator('[class*="lightboxStage"]');
  await expect(stage).not.toHaveAttribute('style', /transition/);

  let box = (await dialog.locator('.swiper-slide-active img').boundingBox())!;
  let cx = box.x + box.width / 2;
  let cy = box.y + box.height / 2;
  // Drag >50% of the 390px viewport so navigation passes both short-swipe and longSwipesRatio thresholds under CI load.
  await page.mouse.move(cx + 120, cy);
  await page.mouse.down();
  await page.mouse.move(cx - 120, cy + 16, { steps: 8 });
  await page.mouse.up();
  await expect(dialog).toHaveAccessibleName('Two');
  await expect(dialog).toBeVisible();
  expect(await stage.getAttribute('style')).toBeNull();

  box = (await dialog.locator('.swiper-slide-active img').boundingBox())!;
  cx = box.x + box.width / 2;
  cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(cx, cy + i * 20);
  await page.mouse.up();
  await expect(dialog).toHaveCount(0);
});

test('filmstrip thumbnail navigation and active stage click', async ({ page }) => {
  await page.goto('/tests/fixture.html#film');
  const stage = page.getByRole('region', { name: 'Filmstrip gallery' });
  const secondSlide = stage.locator('.swiper-slide').nth(1);
  await secondSlide.evaluate(el => (el as HTMLElement).click());
  await expect(page.getByRole('button', { name: 'Two', exact: true })).toHaveAttribute('aria-current', 'true');
  const activeSlide = stage.locator('.swiper-slide-active');
  await expect(activeSlide.locator('img')).toHaveAttribute('alt', 'Two');
  await activeSlide.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Two');
});

test('textarea grows, slider exposes range labels and list rows forward button props', async ({ page }) => {
  await page.goto('/tests/fixture.html#forms');
  const notes = page.getByLabel('Notes');
  const initialHeight = (await notes.boundingBox())!.height;
  await notes.fill('one\ntwo\nthree\nfour\nfive\nsix');
  await expect.poll(async () => (await notes.boundingBox())!.height).toBeGreaterThan(initialHeight);
  await expect(page.getByRole('slider', { name: 'Minimum' })).toHaveCount(1);
  await expect(page.getByRole('slider', { name: 'Maximum' })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Locked row' })).toBeDisabled();
  await page.getByRole('button', { name: 'Settings row' }).click();
  await expect(page.getByTestId('row-clicked')).toHaveText('true');
  await expect(page.getByRole('heading', { level: 2, name: 'Nothing here' })).toBeVisible();
});

test('empty galleries show empty states without invalid navigation', async ({ page }) => {
  await page.goto('/tests/fixture.html#empty-galleries');
  await expect(page.getByText('No images')).toHaveCount(4);
  await expect(page.getByRole('heading', { name: 'No images' })).toHaveCount(4);
  await expect(page.getByRole('button', { name: 'Previous card' })).toHaveCount(0);
});

for (const view of ['carousel', 'film']) {
  test(`${view} reaches the last item synchronously with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 160, height: 600 });
    await page.goto(`/tests/fixture.html#${view}`);
    const marker = page.getByRole('button', { name: view === 'film' ? 'Three' : 'Slide 3: Three', exact: true });
    await marker.click();
    await expect(marker).toHaveAttribute('aria-current', 'true');
    const wrapper = page.locator('.swiper-wrapper').first();
    const { activeIndex, transitionDuration } = await wrapper.evaluate((el) => {
      const slides = Array.from(el.querySelectorAll('.swiper-slide'));
      return {
        activeIndex: slides.findIndex((s) => s.classList.contains('swiper-slide-active')),
        transitionDuration: getComputedStyle(el).transitionDuration,
      };
    });
    expect(activeIndex).toBe(2);
    expect(['0s', '0ms']).toContain(transitionDuration);
  });
}
test.describe('Playground review fixes', () => {
  const playground = '/tests/playground.html';

  test('category tabs support keyboard navigation and browser history', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(playground);
    await page.getByRole('button', { name: 'Components', exact: true }).click();
    const categories = page.getByRole('tablist', { name: 'Component categories' });
    await categories.getByRole('tab', { name: 'Signature' }).focus();
    await page.keyboard.press('ArrowRight');
    const foundations = categories.getByRole('tab', { name: 'Foundations' });
    await expect(foundations).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(foundations).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel', { name: 'Foundations', exact: true })).toBeVisible();
    await expect(page).toHaveURL(/#components\/foundations$/);
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'Signature', exact: true })).toBeVisible();
  });

  test('search opens the Popover deep link and focuses its heading', async ({ page }) => {
    await page.goto(playground);
    await page.getByRole('button', { name: 'Open command palette' }).click();
    await page.getByRole('dialog', { name: 'Command palette' }).getByRole('combobox').fill('Popover');
    await page.keyboard.press('Enter');
    const heading = page.getByRole('heading', { name: 'Popover', exact: true });
    await expect(heading).toBeFocused();
    await expect(page).toHaveURL(/#components\/popups\/demo-popover$/);
    await page.keyboard.press('Tab');
    const actions = page.getByRole('button', { name: 'Actions', exact: true }).first();
    await expect(actions).toBeFocused();
    await actions.press('Enter');
    await expect(page.getByText('Field notes', { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(actions).toBeFocused();
    await page.reload();
    await expect(heading).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('heading', { name: 'Hold the interface.' })).toBeVisible();
  });

  test('phone category picker shows Forms directly and Signature has all expression choices', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(`${playground}#components/forms`);
    const picker = page.getByRole('combobox', { name: 'Component category' });
    await expect(picker).toHaveValue('forms');
    await expect(page.getByRole('tablist', { name: 'Component categories' })).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Selection controls' })).toBeInViewport();
    const themeButton = await page.getByRole('button', { name: 'Switch to dark theme' }).boundingBox();
    expect(themeButton!.x + themeButton!.width).toBeLessThanOrEqual(320);
    const canvas = page.getByRole('region', { name: 'Five component tactile canvas' });
    await expect(canvas).toHaveCount(0);
    await picker.selectOption('signature');
    const expression = canvas.getByRole('combobox', { name: 'Expression level' });
    await expression.selectOption('experimental');
    await expect(expression).toHaveValue('experimental');
  });

  test('reduced motion keeps glyphs still and the timer only announces milestones', async ({ page }) => {
    await page.clock.install();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(playground);
    const glyph = page.locator('h1 span[aria-hidden="true"]').first();
    const variation = await glyph.evaluate((el) => getComputedStyle(el).fontVariationSettings);
    await glyph.hover();
    await expect(glyph).toHaveCSS('transform', 'none');
    await expect(glyph).toHaveCSS('font-variation-settings', variation);
    await page.getByRole('button', { name: 'Apps', exact: true }).click();
    await page.getByRole('button', { name: 'Start Focus' }).click();
    const status = page.getByRole('status').filter({ hasText: 'Focus session' });
    await expect(status).toHaveText('Focus session started');
    await page.clock.fastForward(1100);
    await expect(page.getByRole('timer', { name: 'Focus time remaining' })).toHaveText('24:59');
    await expect(status).toHaveText('Focus session started');
    await page.getByRole('button', { name: 'Pause Session' }).click();
    await expect(status).toHaveText('Focus session paused');
    const dial = page.getByRole('slider', { name: 'Duration' });
    for (let step = 0; step < 7; step++) await dial.press('ArrowLeft');
    await expect(dial).toHaveAttribute('aria-valuenow', '5');
    await page.getByRole('button', { name: 'Start Focus' }).click();
    await page.clock.runFor(300_000);
    await expect(page.getByRole('timer', { name: 'Focus time remaining' })).toHaveText('00:00');
    await expect(status).toHaveText('Focus session complete');
  });

  test('catalog demos offer copyable JSX and workspace setup', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (value: string) => { document.body.dataset.clipboard = value; } },
      });
    });
    await page.goto(playground);
    await page.getByRole('button', { name: 'Browse components' }).click();
    const demo = page.locator('#demo-popover');
    await demo.getByText('View JSX', { exact: true }).click();
    await expect(demo.getByRole('link', { name: 'Link to Popover demo' })).toHaveAttribute('href', '#components/popups/demo-popover');
    await expect(demo.locator('pre')).toContainText('export default function Example()');
    await demo.getByRole('button', { name: 'Copy JSX' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-clipboard', /import \{ Button, Popover \} from '@mercuryui\/ui';/);
    await page.getByText('Workspace setup', { exact: true }).click();
    await expect(page.getByText('"@mercuryui/ui": "*"', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Copy app setup' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-clipboard', /import '@mercuryui\/ui\/tokens.css';/);
  });
});
