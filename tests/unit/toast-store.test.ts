import assert from 'node:assert/strict';
import test from 'node:test';
import { createToaster } from '../../packages/ui/src/toast/store';

test('createToaster adds, updates, and dismisses toasts', () => {
  const t = createToaster();
  let notifications = 0;
  const unsub = t.subscribe(() => { notifications += 1; });

  const id = t.success('Saved', { description: 'All changes synced', duration: 0 });
  assert.equal(t.getState().toasts.length, 1);
  assert.equal(t.getState().toasts[0].title, 'Saved');
  assert.equal(t.getState().toasts[0].type, 'success');
  assert.ok(notifications >= 1);

  t.update(id, { title: 'Saved v2', type: 'info' });
  assert.equal(t.getState().toasts[0].title, 'Saved v2');
  assert.equal(t.getState().toasts[0].type, 'info');

  t.dismiss(id);
  const afterDismiss = t.getState().toasts.find((item) => item.id === id);
  assert.ok(!afterDismiss || afterDismiss.phase === 'closing' || afterDismiss.phase === 'exit');

  unsub();
});

test('createToaster holds errors until dismissed and handles promise resolution', async () => {
  const t = createToaster();
  const errId = t.error('Network failed');
  assert.equal(t.getState().toasts.find((item) => item.id === errId)?.type, 'error');

  const result = await t.promise(Promise.resolve('ok'), {
    loading: 'Saving...',
    success: (val) => `Done: ${val}`,
    error: 'Failed',
  });
  assert.equal(result, 'ok');
  const resolved = t.getState().toasts.find((item) => item.title === 'Done: ok');
  assert.ok(resolved);
  assert.equal(resolved?.type, 'success');
  t.dismiss();
});

test('createToaster maps legacy toast types via add()', () => {
  const t = createToaster();
  const a = t.add({ title: 'Accent note', type: 'accent' });
  assert.equal(t.getState().toasts.find((item) => item.id === a)?.type, 'success');
  t.dismiss();

  const d = t.add({ title: 'Danger note', type: 'danger' });
  assert.equal(t.getState().toasts.find((item) => item.id === d)?.type, 'error');
  t.dismiss();
});
