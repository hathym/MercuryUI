import { expect, test } from '@playwright/test';

test('Calendar implements APG grid semantics, roving tabIndex, arrow navigation, and overflow month shift', async ({
  page,
}) => {
  await page.goto('/tests/fixture.html#a11y');
  const grid = page.getByRole('grid', { name: 'January 2027' });
  await expect(grid).toBeVisible();
  await expect(grid.getByRole('columnheader', { name: 'Sunday' })).toBeVisible();
  await expect(grid.getByRole('row')).toHaveCount(7); // 1 header + 6 weeks

  // Exactly one day button is a tab stop (roving tabindex).
  await expect(grid.locator('button[tabindex="0"]')).toHaveCount(1);
  await expect(grid.locator('button[tabindex="-1"]')).toHaveCount(41);

  const jan15 = page.getByRole('button', { name: /January 15, 2027/ });
  await expect(jan15).toHaveAttribute('tabindex', '0');
  await expect(jan15.locator('xpath=ancestor::*[@role="gridcell"]')).toHaveAttribute('aria-selected', 'true');
  await jan15.focus();

  // Arrow navigation within month
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('button', { name: /January 16, 2027/ })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('button', { name: /January 23, 2027/ })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(page.getByRole('button', { name: /January 17, 2027/ })).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.getByRole('button', { name: /January 23, 2027/ })).toBeFocused();

  // PageDown shifts month and keeps focus on the matching day.
  await page.keyboard.press('PageDown');
  await expect(page.getByRole('grid', { name: 'February 2027' })).toBeVisible();
  await expect(page.getByRole('button', { name: /February 23, 2027/ })).toBeFocused();

  // Shift+PageDown shifts year.
  await page.keyboard.press('Shift+PageDown');
  await expect(page.getByRole('grid', { name: 'February 2028' })).toBeVisible();
  await expect(page.getByRole('button', { name: /February 23, 2028/ })).toBeFocused();

  // PageUp returns to January 2028.
  await page.keyboard.press('PageUp');
  await expect(page.getByRole('grid', { name: 'January 2028' })).toBeVisible();

  // Clicking an outside-month overflow date shifts the displayed month and selects it.
  await page.getByRole('button', { name: /February 1, 2028/ }).click();
  await expect(page.getByRole('grid', { name: 'February 2028' })).toBeVisible();
  await expect(page.getByTestId('cal-value')).toHaveText('2028-2-1');
});

test('DataTable exposes grid semantics, roving tabIndex, arrow navigation, and nested button isolation', async ({
  page,
}) => {
  await page.goto('/tests/fixture.html#a11y');
  const grid = page.getByRole('grid').nth(1);
  const rows = grid.locator('tbody tr');

  await expect(grid.getByRole('columnheader')).toHaveCount(2);
  await expect(grid.getByRole('gridcell')).toHaveCount(6);
  await expect(rows.nth(0)).toHaveAttribute('role', 'row');
  await expect(rows.nth(0)).toHaveAttribute('aria-selected', 'true');
  await expect(rows.nth(1)).toHaveAttribute('aria-selected', 'false');

  // Exactly one cell is a tab stop (roving tabindex).
  await expect(grid.locator('tbody td[tabindex="0"]')).toHaveCount(1);
  await expect(grid.locator('tbody td[tabindex="-1"]')).toHaveCount(5);

  const cell = (row: number, col: number) => rows.nth(row).getByRole('gridcell').nth(col);
  await cell(0, 0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(cell(0, 1)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(cell(1, 1)).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(cell(1, 0)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('table-selected')).toHaveText('b');
  await expect(rows.nth(1)).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('Control+End');
  await expect(cell(2, 1)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('table-selected')).toHaveText('c');
  await expect(rows.nth(2)).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('Home');
  await expect(cell(2, 0)).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(cell(1, 0)).toBeFocused();
  await page.keyboard.press('Control+Home');
  await expect(cell(0, 0)).toBeFocused();
  await page.keyboard.press('End');
  await expect(cell(0, 1)).toBeFocused();

  // Pressing Enter or clicking a nested button activates the button, not the row handler.
  await rows.nth(0).getByRole('button', { name: 'Inspect Alpha' }).press('Enter');
  await expect(page.getByTestId('table-nested')).toHaveText('1');
  await expect(page.getByTestId('table-selected')).toHaveText('c');

  await rows.nth(0).getByRole('button', { name: 'Inspect Alpha' }).click();
  await expect(page.getByTestId('table-nested')).toHaveText('2');
  await expect(page.getByTestId('table-selected')).toHaveText('c');

  // Selected row keeps its selected background when a cell inside it has focus.
  await cell(2, 0).click();
  const rowColors = await grid.evaluate((el) => {
    const selected = el.querySelector('tbody tr[data-selected]')!;
    const unselected = el.querySelector('tbody tr:not([data-selected])')!;
    return {
      selectedBg: getComputedStyle(selected).backgroundColor,
      unselectedBg: getComputedStyle(unselected).backgroundColor,
    };
  });
  expect(rowColors.selectedBg).not.toBe(rowColors.unselectedBg);
});

test('TreeView implements roving tabindex and full arrow-key navigation', async ({ page }) => {
  await page.goto('/tests/fixture.html#a11y');
  const tree = page.getByRole('tree');
  await expect(tree.locator('[role="treeitem"][tabindex="0"]')).toHaveCount(1);

  const design = tree.getByRole('treeitem', { name: 'Design' });
  await design.focus();
  await page.keyboard.press('ArrowRight'); // expands Design
  await expect(tree.getByRole('treeitem', { name: 'Tokens' })).toBeVisible();
  const layout = await page.evaluate(() => {
    const parent = document.querySelector('[role="treeitem"][aria-label="Design"] > div')!;
    const child = document.querySelector('[role="treeitem"][aria-label="Tokens"] > div')!;
    return { parentBottom: parent.getBoundingClientRect().bottom, childTop: child.getBoundingClientRect().top };
  });
  expect(layout.childTop).toBeGreaterThanOrEqual(layout.parentBottom - 1);
  await page.keyboard.press('ArrowRight'); // moves into first child
  await expect(tree.getByRole('treeitem', { name: 'Tokens' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(tree.getByRole('treeitem', { name: 'Motion' })).toBeFocused();
  await page.keyboard.press('End');
  await expect(tree.getByRole('treeitem', { name: 'Docs' })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(design).toBeFocused();
  await page.keyboard.press('ArrowLeft'); // collapses Design
  await expect(tree.getByRole('treeitem', { name: 'Tokens' })).toHaveCount(0);
});

test('ImageZoom toggles zoom with keyboard using center origin and resets on Escape', async ({ page }) => {
  await page.goto('/tests/fixture.html#a11y');
  const zoomIn = page.getByRole('button', { name: 'Zoom in Sample preview' });
  await zoomIn.focus();
  await page.keyboard.press('Enter');

  const zoomOut = page.getByRole('button', { name: 'Zoom out Sample preview' });
  await expect(zoomOut).toHaveAttribute('aria-pressed', 'true');
  const img = zoomOut.locator('img');
  expect(await img.evaluate((el) => el.style.transformOrigin)).toBe('50% 50%');

  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Zoom in Sample preview' })).toHaveAttribute('aria-pressed', 'false');
});

test('sound preference, custom accent, and init script helper persist and restore cleanly', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('mx-sound', '1');
    localStorage.setItem('mx-custom-accent', '#123456');
  });
  await page.goto('/tests/fixture.html#persistence');
  await expect(page.getByTestId('persist-sound')).toHaveText('true');
  await expect(page.getByTestId('persist-custom-accent')).toHaveText('#123456');
  expect(await page.evaluate(() => document.documentElement.style.getPropertyValue('--mx-color-accent'))).toBe('#123456');
  expect(await page.evaluate(() => document.documentElement.style.getPropertyValue('--mx-color-accent-hover'))).toContain('#123456');
  expect(await page.evaluate(() => document.documentElement.style.getPropertyValue('--mx-color-accent-contrast'))).not.toBe('');

  // Switching to a preset clears persisted custom accent.
  await page.getByRole('button', { name: 'Use butter preset' }).click();
  await expect(page.getByTestId('persist-custom-accent')).toHaveText('none');
  expect(await page.evaluate(() => localStorage.getItem('mx-custom-accent'))).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('mx-accent'))).toBe('butter');

  // Execute the real exported pre-paint script against stored preferences and assert DOM state.
  const applied = await page.evaluate(() => {
    const code = document.querySelector('[data-testid="init-script-source"]')?.textContent ?? '';
    const r = document.documentElement;
    r.removeAttribute('data-theme');
    r.removeAttribute('data-accent');
    r.removeAttribute('data-density');
    r.removeAttribute('data-expression');
    r.style.removeProperty('--mx-color-accent');
    localStorage.setItem('mx-theme', 'dark');
    localStorage.setItem('mx-accent', 'sky');
    localStorage.setItem('mx-custom-accent', '#abcdef');
    localStorage.setItem('mx-density', 'compact');
    localStorage.setItem('mx-expression', 'experimental');
    new Function(code)();
    return {
      theme: r.getAttribute('data-theme'),
      accent: r.getAttribute('data-accent'),
      customAccent: r.style.getPropertyValue('--mx-color-accent'),
      density: r.getAttribute('data-density'),
      expression: r.getAttribute('data-expression'),
    };
  });
  expect(applied).toEqual({
    theme: 'dark',
    accent: 'sky',
    customAccent: '#abcdef',
    density: 'compact',
    expression: 'experimental',
  });

  // Malformed custom accents are rejected pre-paint and dark rgb()/8-digit hex get light contrast text.
  const accentChecks = await page.evaluate(() => {
    const code = document.querySelector('[data-testid="init-script-source"]')?.textContent ?? '';
    const r = document.documentElement;
    const run = (val: string) => {
      r.style.removeProperty('--mx-color-accent');
      r.style.removeProperty('--mx-color-accent-hover');
      r.style.removeProperty('--mx-color-accent-contrast');
      localStorage.setItem('mx-custom-accent', val);
      new Function(code)();
      return {
        accent: r.style.getPropertyValue('--mx-color-accent'),
        contrast: r.style.getPropertyValue('--mx-color-accent-contrast'),
      };
    };
    return {
      invalid: run('#zzzzzz'),
      hex8Dark: run('#112233ff'),
      rgbDark: run('rgb(10, 20, 30)'),
    };
  });
  expect(accentChecks.invalid).toEqual({ accent: '', contrast: '' });
  expect(accentChecks.hex8Dark.contrast).toBe('#F6F6F9');
  expect(accentChecks.rgbDark.contrast).toBe('#F6F6F9');
});
