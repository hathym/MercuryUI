import { expect, test, type Page } from '@playwright/test';

async function deck(page: Page) {
  await page.goto('/tests/playground.html#gallery/exp-card-stack');
  const region = page.locator('#exp-card-stack');
  const card = region.locator('[data-top="true"]');
  await expect(card).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  const box = (await card.boundingBox())!;
  const title = await card.locator('h3').innerText();
  return {
    region,
    card,
    title,
    x: box.x + box.width / 2,
    y: box.y + box.height * 0.25,
    bottomY: box.y + box.height * 0.75,
  };
}

test('grab height reverses tilt, holds lose momentum and cancellation never commits', async ({ page }) => {
  const { card, title, x, y, bottomY } = await deck(page);
  const pose = () => card.evaluate((el) => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return { x: m.e, tilt: m.b };
  });
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 65, y, { steps: 3 });
  await expect.poll(async () => (await pose()).tilt).toBeGreaterThan(0);
  await page.waitForTimeout(140);
  await page.mouse.up();
  await expect.poll(async () => Math.abs((await pose()).x)).toBeLessThan(0.1);
  await expect(card.locator('h3')).toHaveText(title);
  await page.mouse.move(x, bottomY);
  await page.mouse.down();
  await page.mouse.move(x + 150, bottomY);
  await expect.poll(async () => (await pose()).tilt).toBeLessThan(0);
  await card.dispatchEvent('pointercancel', { pointerId: 1 });
  await page.mouse.up();
  await expect.poll(async () => Math.abs((await pose()).x)).toBeLessThan(0.1);
  await expect(card.locator('h3')).toHaveText(title);
});

test('rewind cancels a throw and reduced motion advances immediately', async ({ page }) => {
  const { region, card, title } = await deck(page);
  const stage = region.getByRole('region', { name: /Swipeable/ });
  await stage.press('ArrowRight');
  await stage.press('r');
  await page.waitForTimeout(450);
  await expect(card.locator('h3')).toHaveText(title);
  await expect(region.getByText('Kept Collection (0)')).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await stage.press('ArrowLeft');
  await expect(card.locator('h3')).not.toHaveText(title);
});

test('a short fast flick carries through a curved exit and advances exactly once', async ({ page }) => {
  const { card, region, title, x, y } = await deck(page);
  await page.mouse.move(x, y);
  await page.mouse.down();
  const observedCurve = card.evaluate((el) => new Promise<boolean>((resolve) => {
    let curved = false;
    const end = performance.now() + 450;
    const sample = () => {
      if (!el.isConnected || performance.now() > end) return resolve(curved);
      const m = new DOMMatrix(getComputedStyle(el).transform);
      if (Math.abs(m.f) > 5) curved = true;
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  }));
  await card.evaluate((el, { x, y }) => {
    const samples = [['pointermove', 20, 12], ['pointermove', 60, 32], ['pointerup', 60, 34]] as const;
    const start = performance.now();
    for (const [type, dx, ms] of samples) {
      const event = new PointerEvent(type, { bubbles: true, pointerId: 1, clientX: x + dx, clientY: y });
      Object.defineProperty(event, 'timeStamp', { value: start + ms });
      el.dispatchEvent(event);
    }
  }, { x, y });
  await page.mouse.up();
  expect(await observedCurve).toBe(true);
  await expect(region.getByText('Kept Collection (1)')).toBeVisible();
  await expect(card.locator('h3')).not.toHaveText(title);
});

test('reversal fling across origin commits in the flick direction', async ({ page }) => {
  const { card, region, title, x, y } = await deck(page);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await card.evaluate((el, { x, y }) => {
    const samples = [
      ['pointermove', 60, 16],
      ['pointermove', 36, 32],
      ['pointermove', 4, 48],
      ['pointerup', 4, 50],
    ] as const;
    const start = performance.now();
    for (const [type, dx, ms] of samples) {
      const event = new PointerEvent(type, { bubbles: true, pointerId: 1, clientX: x + dx, clientY: y });
      Object.defineProperty(event, 'timeStamp', { value: start + ms });
      el.dispatchEvent(event);
    }
  }, { x, y });
  await page.mouse.up();
  await expect(card.locator('h3')).not.toHaveText(title);
  await expect(region.getByText('Kept Collection (0)')).toBeVisible();
});

test('swipeable wallet commits same-tick fast flicks and resets on lost pointer capture', async ({ page }) => {
  await page.goto('/tests/playground.html#gallery/exp-lab');
  const wallet = page.locator('#exp-lab').getByRole('region', { name: 'Card wallet' });
  await expect(wallet).toBeVisible();
  await wallet.scrollIntoViewIfNeeded();
  const frontCard = async () => {
    const labels = await wallet.getByRole('button').evaluateAll((els) =>
      els
        .map((el) => ({ label: el.getAttribute('aria-label') ?? '', z: Number(getComputedStyle(el).zIndex) || 0 }))
        .sort((a, b) => b.z - a.z),
    );
    return labels[0]!.label;
  };

  const initial = await frontCard();
  const btn = wallet.getByRole('button', { name: initial });
  const box = (await btn.boundingBox())!;
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;

  // Lost pointer capture mid-drag never commits and cleanly resets drag state.
  await btn.evaluate((el, { cx, cy }) => {
    const start = performance.now();
    for (const [type, dx, ms] of [
      ['pointerdown', 0, 0],
      ['pointermove', -140, 16],
      ['lostpointercapture', -140, 20],
    ] as const) {
      const event = new PointerEvent(type, { bubbles: true, button: 0, pointerId: 7, clientX: cx + dx, clientY: cy });
      Object.defineProperty(event, 'timeStamp', { value: start + ms });
      el.dispatchEvent(event);
    }
  }, { cx, cy });
  expect(await frontCard()).toBe(initial);

  // Same-tick fast flick commits without waiting for React to re-render dragX.
  await btn.evaluate((el, { cx, cy }) => {
    const start = performance.now();
    for (const [type, dx, ms] of [
      ['pointerdown', 0, 0],
      ['pointermove', -30, 12],
      ['pointermove', -95, 28],
      ['pointerup', -95, 30],
    ] as const) {
      const event = new PointerEvent(type, { bubbles: true, button: 0, pointerId: 8, clientX: cx + dx, clientY: cy });
      Object.defineProperty(event, 'timeStamp', { value: start + ms });
      el.dispatchEvent(event);
    }
  }, { cx, cy });
  await expect.poll(frontCard).not.toBe(initial);
});

test('velocity is consistent across input rates and expires during a hold', async ({ page }) => {
  await page.goto('/tests/fixture.html');
  const speeds = await page.evaluate(async () => {
    const path = '/packages/ui/src/motion/physics.ts';
    const { createVelocityTracker } = await import(/* @vite-ignore */ path);
    return [60, 120, 240].map((hz) => {
      const tracker = createVelocityTracker();
      tracker.reset(0, 0);
      for (let i = 1; i <= hz / 10; i++) {
        const ms = (i * 1000) / hz;
        tracker.push(ms, ms);
      }
      return [tracker.getVelocity(100), tracker.getVelocity(220)];
    });
  });
  for (const [speed, held] of speeds) {
    expect(speed).toBeCloseTo(1000, 0);
    expect(held).toBe(0);
  }
});

test('world clock keeps constant card height and zero overflow while scrubbing on mobile', async ({ page }) => {
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/tests/playground.html#gallery/exp-world-clock');
    const clock = page.locator('#exp-world-clock');
    const arc = clock.getByRole('slider', { name: /Scrub solar time/i });
    await expect(arc).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await arc.scrollIntoViewIfNeeded();

    const hero = arc.locator('xpath=ancestor::div[2]');
    const initialHeight = (await hero.boundingBox())!.height;
    const arcBox = (await arc.boundingBox())!;
    const y = arcBox.y + arcBox.height / 2;

    await page.mouse.move(arcBox.x + arcBox.width * 0.5, y);
    await page.mouse.down();
    for (const frac of [0, 0.04, 0.12, 0.25, 0.42, 0.58, 0.78, 0.92, 1, 0]) {
      await page.mouse.move(arcBox.x + arcBox.width * frac, y);
      await page.waitForTimeout(30);
      const h = (await hero.boundingBox())!.height;
      expect(Math.abs(h - initialHeight)).toBeLessThanOrEqual(0.5);
    }
    await page.mouse.up();

    // Toggling 12H/24H mode must also preserve hero height without wrapping.
    const modeBtn = clock.getByRole('button', { name: /^(24H|12H)$/ });
    await modeBtn.click();
    expect(Math.abs((await hero.boundingBox())!.height - initialHeight)).toBeLessThanOrEqual(0.5);
    await modeBtn.click();
    expect(Math.abs((await hero.boundingBox())!.height - initialHeight)).toBeLessThanOrEqual(0.5);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
});
