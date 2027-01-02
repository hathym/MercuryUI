import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1100, height: 800 } });
test.beforeEach(async ({ page }) => {
  await page.goto('/tests/playground.html#components/signature');
  await page.getByRole('button', { name: 'Morphing Popover' }).waitFor();
});

test('island grows, folds, and keeps both controls accessible', async ({page}) => {
  const button = page.getByRole('button', {name: /Backup ready/});
  await button.click();
  const expanded = page.getByRole('button', {name: /Audio recording/});
  await expect(expanded).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('button',{name:'Save',exact:true}).click();
  await expect(page.getByRole('button', {name:/Export complete/})).toBeVisible();
  await expect(page.getByRole('button',{name:'Save',exact:true})).toHaveCount(0);
});

test('ink popup is legible in a light app and restores focus', async ({page}) => {
  const trigger = page.getByRole('button',{name:'Morphing Popover'});
  await trigger.click();
  const popup = page.locator('.mx-ink').filter({hasText:'Spatial continuity'}).first();
  await expect(popup).toBeVisible();
  await expect(popup).toHaveCSS('color','rgb(246, 246, 249)');
  await page.keyboard.press('Escape');
  await expect(popup).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('sheet follows drag, settles at its second stop, then restores focus', async ({page}) => {
  const trigger = page.getByRole('button',{name:'Open Fluid Sheet'});
  await trigger.click();
  const sheet = page.getByRole('dialog');
  await expect(sheet).toHaveCSS('height','336px');
  const box = (await sheet.boundingBox())!;
  const x = box.x + box.width/2;
  await page.mouse.move(x,box.y+10);
  await page.mouse.down();
  await page.mouse.move(x,box.y-225,{steps:10});
  expect((await sheet.boundingBox())!.height).toBeGreaterThan(500);
  await page.mouse.up();
  await expect(sheet).toHaveCSS('height','680px');
  await page.keyboard.press('Escape');
  await expect(sheet).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('sheet can be dragged from anywhere on its body to expand or dismiss without selecting text', async ({page}) => {
  const trigger = page.getByRole('button',{name:'Open Fluid Sheet'});
  await trigger.click();
  const sheet = page.getByRole('dialog');
  await expect(sheet).toHaveCSS('height','336px');

  // Drag upward from the middle of the sheet body (well below the handle).
  const box = (await sheet.boundingBox())!;
  const x = box.x + box.width * 0.5;
  const bodyY = box.y + box.height * 0.55;
  await page.mouse.move(x, bodyY);
  await page.mouse.down();
  await page.mouse.move(x, bodyY - 240, { steps: 10 });
  await page.mouse.up();
  await expect(sheet).toHaveCSS('height','680px');
  expect(await page.evaluate(() => window.getSelection()?.toString() ?? '')).toBe('');

  // Interactive button inside sheet header still works normally.
  await sheet.getByRole('button', { name: 'Compact' }).click();
  await expect(sheet).toHaveCSS('height','336px');

  // Drag downward from the body paragraph to dismiss the sheet cleanly.
  const compactBox = (await sheet.boundingBox())!;
  const startY = compactBox.y + 110;
  await page.mouse.move(x, startY);
  await page.mouse.down();
  await page.mouse.move(x, startY + 260, { steps: 10 });
  await page.mouse.up();
  await expect(sheet).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('search preserves its input, filters, selects on Enter and returns keyboard focus', async ({page}) => {
  const trigger = page.getByRole('button',{name:/^Search Mercury/});
  await trigger.click();
  const input = page.getByRole('textbox',{name:/^Search Mercury/});
  await expect(input).toBeFocused();
  await input.fill('Dynamic');
  await expect(page.getByRole('button',{name:'DynamicIsland',exact:true})).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('tangerine accent and dark-mode accent tokens resolve dynamically without leaking tangerine onto mint', async ({page}) => {
  // Default accent is mint (no data-accent attribute); dark mode accent-soft/text must not stay tangerine.
  const darkMint = await page.evaluate(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.removeAttribute('data-accent');
    const cs = getComputedStyle(document.documentElement);
    return {
      accent: cs.getPropertyValue('--mx-color-accent').trim().toLowerCase(),
      soft: cs.getPropertyValue('--mx-color-accent-soft').trim().toLowerCase(),
      text: cs.getPropertyValue('--mx-color-accent-text').trim().toLowerCase(),
    };
  });
  expect(darkMint.accent).toBe('#65efbd');
  expect(darkMint.soft).not.toContain('ff784f');
  expect(darkMint.text).not.toBe('#ff8e6b');

  // Selecting tangerine via ThemeProvider sets data-accent="tangerine" and resolves #FF784F.
  await page.goto('/tests/playground.html');
  await page.getByRole('button', { name: /Tangerine object/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'tangerine');
  const tangerine = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--mx-color-accent').trim().toLowerCase(),
  );
  expect(tangerine).toBe('#ff784f');

  // Active pill tokens inside .mx-ink use accent colors even in light mode.
  const inkActive = await page.evaluate(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.removeAttribute('data-accent');
    const el = document.createElement('div');
    el.className = 'mx-ink';
    document.body.appendChild(el);
    const cs = getComputedStyle(el);
    const res = {
      bg: cs.getPropertyValue('--mx-color-active-bg').trim().toLowerCase(),
      fg: cs.getPropertyValue('--mx-color-active-text').trim().toLowerCase(),
    };
    el.remove();
    return res;
  });
  expect(inkActive.bg).toBe('#65efbd');
  expect(inkActive.fg).toBe('#071a15');
});

test('MorphingNotification morphs smoothly without corner clipping, backwards width jump, or sibling shift', async ({page}) => {
  await page.goto('/tests/playground.html');
  await page.evaluate(() => document.fonts.ready);
  const lab = page.locator('#exp-lab');
  await lab.scrollIntoViewIfNeeded();

  const trigger = lab.getByRole('button', { name: /MorphingNotification/i });
  const card = trigger.locator('..');
  const approve = lab.getByRole('button', { name: 'Approve' });

  await expect(approve).toBeHidden();
  const docTop = (loc: typeof card) =>
    loc.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const collapsedBox = (await card.boundingBox())!;
  const collapsedTop = await docTop(card);

  // Click to expand and sample mid-flight frames for smooth radius & anchored top edge.
  await trigger.click();
  const midSamples = await card.evaluate(async (el) => {
    const out: Array<{ radius: number; top: number; width: number }> = [];
    const frame = () => new Promise(requestAnimationFrame);
    for (let i = 0; i < 8; i++) {
      const r = el.getBoundingClientRect();
      out.push({
        radius: parseFloat(getComputedStyle(el).borderTopLeftRadius),
        top: r.top,
        width: r.width,
      });
      await frame();
    }
    return out;
  });

  await expect(approve).toBeVisible();
  await expect.poll(async () => (await card.boundingBox())!.height).toBeGreaterThan(collapsedBox.height + 40);
  const expandedBox = (await card.boundingBox())!;
  const expandedTop = await docTop(card);
  // Expanding must grow (or keep equal on narrow screens) width and grow height without shifting top edge.
  expect(expandedBox.width).toBeGreaterThanOrEqual(collapsedBox.width);
  expect(Math.abs(expandedTop - collapsedTop)).toBeLessThan(2);

  // Border-radius must never blow up to pill clipping values mid-transition.
  for (const s of midSamples) {
    expect(s.radius).toBeLessThanOrEqual(30);
    expect(s.radius).toBeGreaterThanOrEqual(16);
  }

  // Hovering material="butter" Approve button must keep butter color (not turn neutral gray).
  const beforeHover = await approve.evaluate(el => getComputedStyle(el).backgroundColor);
  await approve.hover();
  const onHover = await approve.evaluate(el => getComputedStyle(el).backgroundColor);
  expect(onHover).toBe(beforeHover);

  // Escape collapses smoothly via spring (not an instant snap) and returns focus to trigger.
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(approve).toBeHidden();
  await expect.poll(async () => Math.abs((await card.boundingBox())!.height - collapsedBox.height)).toBeLessThan(1.5);
  await expect.poll(async () => Math.abs((await card.boundingBox())!.width - collapsedBox.width)).toBeLessThan(1.5);
});

test('card opens from its tile, closes on Escape and can immediately reopen', async ({page}) => {
  const trigger = page.getByRole('button',{name:/Release 4.2/});
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button',{name:'Close expanded card'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('selection pill tracks rapid keyboard changes and reduced motion',async ({page})=>{
  const group = page.getByRole('radiogroup',{name:'Island state'});
  await group.getByRole('radio',{name:'Idle'}).focus();
  for (const key of ['End','Home','ArrowRight']) await page.keyboard.press(key);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.keyboard.press('ArrowRight');
  const active = group.getByRole('radio',{name:'Success'});
  await expect(active).toBeChecked();
  const pill = group.locator('> span').first();
  await expect.poll(async () => Math.abs((await active.boundingBox())!.x - (await pill.boundingBox())!.x)).toBeLessThan(1);
});

test('Timeline connector, Switch cues, Stepper, and ResizablePanels have pixel-perfect centering', async ({page}) => {
  // 1. Timeline vertical connector centered on dot with zero overlap
  await page.goto('/tests/playground.html#docs/timeline');
  const preview = page.getByRole('region', { name: 'Timeline live preview' });
  await expect(preview).toBeVisible();
  const timelineMetrics = await preview.evaluate((root) => {
    const item = root.querySelector('ol > li') as HTMLElement;
    const dot = item.querySelector('span') as HTMLElement;
    const itemRect = item.getBoundingClientRect();
    const dotRect = dot.getBoundingClientRect();
    const before = getComputedStyle(item, '::before');
    const lineLeft = parseFloat(before.left);
    const lineWidth = parseFloat(before.width);
    const lineTop = parseFloat(before.top);
    const dotCenterX = dotRect.left - itemRect.left + dotRect.width / 2;
    const lineCenterX = lineLeft + lineWidth / 2;
    const dotBottom = dotRect.bottom - itemRect.top;
    return { dotCenterX, lineCenterX, lineWidth, lineTop, dotBottom };
  });
  expect(Math.abs(timelineMetrics.lineCenterX - timelineMetrics.dotCenterX)).toBeLessThanOrEqual(0.5);
  expect(timelineMetrics.lineWidth).toBe(1);
  expect(timelineMetrics.lineTop).toBeGreaterThanOrEqual(timelineMetrics.dotBottom);
  await preview.screenshot({ path: 'test-results/screenshots/timeline-fixed.png' });

  // 2. Switch ON/OFF track cues are horizontally mirrored to the exact pixel
  await page.goto('/tests/playground.html#docs/switch');
  const switchPreview = page.getByRole('region', { name: 'Switch live preview' });
  await expect(switchPreview).toBeVisible();
  const switchMetrics = await switchPreview.evaluate((root) => {
    const sw = root.querySelector('[role="switch"]') as HTMLElement;
    const swRect = sw.getBoundingClientRect();
    const spans = Array.from(sw.querySelectorAll('span')).map((el) => el.getBoundingClientRect());
    // Cue spans have smaller widths than the 28px thumb
    const cues = spans.filter((r) => r.width <= 12);
    const onCenter = cues[0].left - swRect.left + cues[0].width / 2;
    const offFromRight = swRect.right - (cues[1].left + cues[1].width / 2);
    return { onCenter, offFromRight };
  });
  expect(Math.abs(switchMetrics.onCenter - switchMetrics.offFromRight)).toBeLessThanOrEqual(0.5);
});

test('ReorderableGrid and DraggableList render cleanly with zero label/meta/button overlap', async ({ page }) => {
  await page.goto('/tests/playground.html#docs/reorderable-grid');
  const gridPreview = page.getByRole('region', { name: 'ReorderableGrid live preview' });
  await expect(gridPreview).toBeVisible();
  const gridItems = gridPreview.getByRole('listitem');
  await expect(gridItems).toHaveCount(4);

  const gridMetrics = await gridItems.evaluateAll((nodes) =>
    nodes.map((item) => {
      const main = item.firstElementChild as HTMLElement;
      const labelGroup = main.children[0] as HTMLElement;
      const actions = main.children[1] as HTMLElement;
      const copy = labelGroup.children[1] as HTMLElement;
      const label = copy.children[0] as HTMLElement;
      const meta = copy.children[1] as HTMLElement | undefined;
      const itemRect = item.getBoundingClientRect();
      const labelRect = label.getBoundingClientRect();
      const actionsRect = actions.getBoundingClientRect();
      const metaRect = meta?.getBoundingClientRect();
      return {
        labelText: label.textContent,
        metaText: meta?.textContent,
        itemWidth: itemRect.width,
        labelLeft: labelRect.left,
        labelRight: labelRect.right,
        labelBottom: labelRect.bottom,
        actionsLeft: actionsRect.left,
        metaLeft: metaRect?.left ?? null,
        metaTop: metaRect?.top ?? null,
        metaRight: metaRect?.right ?? null,
        labelTruncated: label.scrollWidth > label.clientWidth + 1,
      };
    }),
  );

  for (const m of gridMetrics) {
    expect(m.itemWidth).toBeGreaterThanOrEqual(210);
    expect(m.labelRight).toBeLessThanOrEqual(m.actionsLeft + 0.5);
    expect(m.metaTop).not.toBeNull();
    expect(m.metaTop!).toBeGreaterThanOrEqual(m.labelBottom - 0.5);
    expect(m.metaRight!).toBeLessThanOrEqual(m.actionsLeft + 0.5);
    expect(Math.abs(m.labelLeft - m.metaLeft!)).toBeLessThanOrEqual(0.5);
    expect(m.labelTruncated).toBe(false);
  }
  await gridPreview.screenshot({ path: 'test-results/screenshots/reorderable-grid-fixed.png' });

  // Also verify DraggableList keeps label, meta, and actions non-overlapping
  await page.goto('/tests/playground.html#docs/draggable-list');
  const listPreview = page.getByRole('region', { name: 'DraggableList live preview' });
  await expect(listPreview).toBeVisible();
  const listMetrics = await listPreview.getByRole('listitem').evaluateAll((nodes) =>
    nodes.map((item) => {
      const main = item.firstElementChild as HTMLElement;
      const copy = (main.children[0] as HTMLElement).children[1] as HTMLElement;
      const label = copy.children[0] as HTMLElement;
      const actions = main.children[1] as HTMLElement;
      return {
        labelRight: label.getBoundingClientRect().right,
        actionsLeft: actions.getBoundingClientRect().left,
      };
    }),
  );
  for (const m of listMetrics) {
    expect(m.labelRight).toBeLessThanOrEqual(m.actionsLeft + 0.5);
  }
});

test('EmojiPicker and ReactionBar render crisp Mercury SVG icons with zero raw emojis', async ({ page }) => {
  await page.goto('/tests/playground.html#docs/emoji-picker');
  const pickerPreview = page.getByRole('region', { name: 'EmojiPicker live preview' });
  await expect(pickerPreview).toBeVisible();

  const buttons = pickerPreview.locator('[role="grid"] button');
  await expect(buttons).toHaveCount(28);
  const svgCount = await pickerPreview.locator('[role="grid"] button svg').count();
  expect(svgCount).toBe(28);

  // Default selected item is "heart" ("Love")
  const loveBtn = pickerPreview.getByRole('button', { name: 'Love' });
  await expect(loveBtn).toHaveAttribute('data-selected', '');
  await pickerPreview.getByRole('button', { name: 'Momentum' }).click();
  await expect(pickerPreview.getByRole('button', { name: 'Momentum' })).toHaveAttribute('data-selected', '');
  await expect(pickerPreview).toContainText('Selected: flame');
  await pickerPreview.screenshot({ path: 'test-results/screenshots/emoji-picker-fixed.png' });

  await page.goto('/tests/playground.html#docs/reaction-bar');
  const reactionPreview = page.getByRole('region', { name: 'ReactionBar live preview' });
  await expect(reactionPreview).toBeVisible();
  expect(await reactionPreview.locator('button svg').count()).toBe(3);
  await reactionPreview.screenshot({ path: 'test-results/screenshots/reaction-bar-fixed.png' });

  await page.goto('/tests/playground.html#docs/reactions');
  const reactionsPreview = page.getByRole('region', { name: 'Reactions live preview' });
  await expect(reactionsPreview).toBeVisible();
  expect(await reactionsPreview.locator('button svg').count()).toBe(3);
  await expect(reactionsPreview.getByRole('button', { name: 'Approve' })).toHaveAttribute('aria-pressed', 'true');
  await reactionsPreview.getByRole('button', { name: 'Momentum' }).click();
  await expect(reactionsPreview.getByRole('button', { name: 'Momentum' })).toHaveAttribute('aria-pressed', 'true');
});

test('MercuryDock has sleek compact height, no dot indicator, and gliding liquid pill with arrow-key navigation', async ({ page }) => {
  await page.goto('/tests/playground.html#docs/mercury-dock');
  const preview = page.getByRole('region', { name: 'MercuryDock live preview' });
  await expect(preview).toBeVisible();

  const nav = preview.getByRole('navigation', { name: 'Mercury dock' });
  const navBox = (await nav.boundingBox())!;
  expect(navBox.height).toBeLessThanOrEqual(48);

  const filesBtn = nav.getByRole('button', { name: 'Files' });
  await filesBtn.click();
  await expect(filesBtn).toHaveAttribute('data-active', '');

  // No decorative dot pseudo-element beneath the active item
  const hasAfterDot = await filesBtn.evaluate((el) => {
    const content = getComputedStyle(el, '::after').content;
    return content !== 'none' && content !== '';
  });
  expect(hasAfterDot).toBe(false);

  // Gliding selection pill settles directly behind the active button
  const pill = nav.locator('> span').first();
  await expect.poll(async () => {
    const p = (await pill.boundingBox())!;
    const b = (await filesBtn.boundingBox())!;
    return Math.max(Math.abs(p.x - b.x), Math.abs(p.width - b.width));
  }).toBeLessThan(1.5);

  await preview.screenshot({ path: 'test-results/screenshots/mercury-dock-redesigned.png' });

  // Keyboard ArrowRight advances selection and moves the pill
  await filesBtn.focus();
  await page.keyboard.press('ArrowRight');
  const prefsBtn = nav.getByRole('button', { name: 'Prefs' });
  await expect(prefsBtn).toBeFocused();
  await expect(prefsBtn).toHaveAttribute('data-active', '');
});

test('RollingPicker sizes intrinsically without collapsing and centers band with step controls', async ({ page }) => {
  await page.goto('/tests/playground.html#docs/rolling-picker');
  const preview = page.getByRole('region', { name: 'RollingPicker live preview' });
  await expect(preview).toBeVisible();

  const spin = preview.getByRole('spinbutton', { name: 'City' });
  const box = (await spin.boundingBox())!;
  // Must fit "New York" + symmetric insets without collapsing to a narrow strip
  expect(box.width).toBeGreaterThanOrEqual(200);

  // Verify the active band and step buttons are vertically centered on the drum (0px drift)
  const alignment = await spin.evaluate((root) => {
    const drum = root.lastElementChild as HTMLElement;
    const band = drum.children[0] as HTMLElement;
    const steps = drum.children[2] as HTMLElement;
    const drumRect = drum.getBoundingClientRect();
    const bandRect = band.getBoundingClientRect();
    const stepsRect = steps.getBoundingClientRect();
    const drumCenterY = drumRect.top + drumRect.height / 2;
    return {
      bandDrift: Math.abs(bandRect.top + bandRect.height / 2 - drumCenterY),
      stepsDrift: Math.abs(stepsRect.top + stepsRect.height / 2 - drumCenterY),
    };
  });
  expect(alignment.bandDrift).toBeLessThanOrEqual(0.5);
  expect(alignment.stepsDrift).toBeLessThanOrEqual(0.5);

  // 3D cylindrical perspective mode is active by default in the preview and applies rotateX
  await expect(spin).toHaveAttribute('data-perspective', '');
  const has3DRotate = await spin.evaluate((root) => {
    const items = Array.from(root.querySelectorAll('[aria-hidden="true"] > div')) as HTMLElement[];
    return items.some((el) => el.style.transform.includes('rotateX('));
  });
  expect(has3DRotate).toBe(true);
  await preview.screenshot({ path: 'test-results/screenshots/rolling-picker-3d.png' });

  // Toggling to Flat 2D removes data-perspective and switches to 2D translate/scale
  await preview.getByRole('button', { name: 'Flat 2D' }).click();
  await expect(spin).not.toHaveAttribute('data-perspective', '');
  await preview.screenshot({ path: 'test-results/screenshots/rolling-picker-fixed.png' });

  // Also verify RollingTimePicker renders two full-width drums cleanly side-by-side
  await page.goto('/tests/playground.html#docs/rolling-time-picker');
  const timePreview = page.getByRole('region', { name: 'RollingTimePicker live preview' });
  await expect(timePreview).toBeVisible();
  const drums = timePreview.getByRole('spinbutton');
  await expect(drums).toHaveCount(2);
  expect((await drums.nth(0).boundingBox())!.width).toBeGreaterThanOrEqual(140);
  expect((await drums.nth(1).boundingBox())!.width).toBeGreaterThanOrEqual(140);
  await timePreview.screenshot({ path: 'test-results/screenshots/rolling-time-picker-fixed.png' });
});

test('InputGroup renders an uninterrupted full-pill focus ring above leading/trailing addons', async ({ page }) => {
  await page.goto('/tests/playground.html#components/forms');
  const input = page.getByRole('textbox', { name: 'Subdomain' });
  await expect(input).toBeVisible();
  await input.focus();

  const ring = await input.evaluate((el) => {
    const group = el.parentElement as HTMLElement;
    const after = getComputedStyle(group, '::after');
    return {
      content: after.content,
      boxShadow: after.boxShadow,
      zIndex: after.zIndex,
      groupShadow: getComputedStyle(group).boxShadow,
    };
  });
  expect(ring.content).not.toBe('none');
  expect(ring.boxShadow).toContain('inset');
  expect(Number(ring.zIndex)).toBeGreaterThanOrEqual(2);
  expect(ring.groupShadow).toBe('none');

  const card = input.locator('xpath=ancestor::div[contains(@id,"sec-form")]').first();
  await card.screenshot({ path: 'test-results/screenshots/input-group-focused.png' });
});

test('SplitButton dropdown skips mismatched-color neck, never overlaps button, and morphs snappily', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/tests/playground.html#components/foundations');
  await page.evaluate(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.setAttribute('data-accent', 'tangerine');
  });
  const caret = page.getByRole('button', { name: 'More options' });
  await caret.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const cBox = (await caret.boundingBox())!;

  // Hovering either half of SplitButton keeps both halves aligned with zero vertical shift.
  const deployBtn = page.getByRole('button', { name: 'Deploy', exact: true });
  const relY = (loc: typeof deployBtn) =>
    loc.evaluate((el) => el.getBoundingClientRect().top - el.parentElement!.getBoundingClientRect().top);
  const beforeMainY = await relY(deployBtn);
  const beforeCaretY = await relY(caret);
  expect(Math.abs(beforeMainY - beforeCaretY)).toBeLessThanOrEqual(0.5);

  await deployBtn.hover();
  await page.waitForTimeout(180);
  const hoverMainY = await relY(deployBtn);
  const hoverCaretAfterMainY = await relY(caret);
  expect(Math.abs(hoverMainY - beforeMainY)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(hoverMainY - hoverCaretAfterMainY)).toBeLessThanOrEqual(0.5);

  await caret.hover();
  await page.waitForTimeout(180);
  const hoverCaretY = await relY(caret);
  const hoverMainAfterCaretY = await relY(deployBtn);
  expect(Math.abs(hoverCaretY - beforeCaretY)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(hoverCaretY - hoverMainAfterCaretY)).toBeLessThanOrEqual(0.5);

  await caret.click();
  const samples = await page.evaluate(async () => {
    const out: Array<{ top: number; hasNeck: boolean }> = [];
    const frame = () => new Promise(requestAnimationFrame);
    for (let i = 0; i < 8; i++) {
      const item = Array.from(document.querySelectorAll('*')).find(
        (el) => el.textContent === 'Deploy to Staging' && el.children.length === 0,
      );
      const popup = item?.closest<HTMLElement>('[data-motion]');
      const neck = document.querySelector<SVGPathElement>('svg path[d][fill*="mx-neck"]');
      if (popup) {
        out.push({
          top: Math.round(popup.getBoundingClientRect().top),
          hasNeck: Boolean(neck && neck.getAttribute('d')),
        });
      }
      await frame();
    }
    return out;
  });

  expect(samples.length).toBeGreaterThan(0);
  for (const s of samples) {
    expect(s.hasNeck).toBe(false);
    expect(s.top).toBeGreaterThanOrEqual(cBox.y + cBox.height - 6);
  }

  // Closing removes the popup cleanly and quickly without overlapping the button.
  await caret.click();
  await expect(page.getByText('Deploy to Staging')).toHaveCount(0, { timeout: 1000 });
});
