import assert from 'node:assert/strict';
import test from 'node:test';
import { MOTION_SPRINGS, rubberBand, stepSpring } from '../../packages/ui/src/motion/spring';

test('stepSpring converges smoothly to target and settles at rest', () => {
  const state = { value: 0, velocity: 0, target: 100 };
  let settled = false;
  for (let i = 0; i < 180; i++) {
    if (stepSpring(state, MOTION_SPRINGS.snappy, 1 / 60)) {
      settled = true;
      break;
    }
  }
  assert.equal(settled, true);
  assert.equal(state.value, 100);
  assert.equal(state.velocity, 0);
});

test('stepSpring preserves momentum when retargeted mid-flight', () => {
  const state = { value: 0, velocity: 0, target: 100 };
  for (let i = 0; i < 4; i++) stepSpring(state, MOTION_SPRINGS.tactile, 1 / 60);
  const velocityBefore = state.velocity;
  assert.ok(velocityBefore > 0);
  state.target = 25;
  assert.equal(state.velocity, velocityBefore);
  stepSpring(state, MOTION_SPRINGS.tactile, 1 / 60);
  assert.ok(Number.isFinite(state.value) && Number.isFinite(state.velocity));
});

test('stepSpring critically damped preset does not overshoot', () => {
  const state = { value: 0, velocity: 0, target: 1 };
  let maxVal = 0;
  for (let i = 0; i < 120; i++) {
    stepSpring(state, { response: 0.3, dampingRatio: 1 }, 1 / 60);
    if (state.value > maxVal) maxVal = state.value;
  }
  assert.ok(maxVal <= 1 + 1e-6);
});

test('rubberBand returns 0 at origin and stays bounded by dimension', () => {
  assert.equal(rubberBand(0, 100), 0);
  assert.equal(rubberBand(50, 0), 0);
  const pos = rubberBand(10_000, 120);
  const neg = rubberBand(-10_000, 120);
  assert.ok(pos > 0 && pos < 120);
  assert.ok(neg < 0 && neg > -120);
  assert.equal(pos, -neg);
});
