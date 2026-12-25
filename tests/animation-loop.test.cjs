const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createAnimationLoop } = require('../src/utils/animationLoop.ts');

function scheduler() {
  const callbacks = new Map();
  let id = 0;
  return {
    request: (callback) => { callbacks.set(id, callback); return id++; },
    cancel: (key) => callbacks.delete(key),
    pending: () => callbacks.size,
    step: (time) => {
      const frame = [...callbacks.values()];
      callbacks.clear();
      for (const callback of frame) callback(time);
    },
  };
}

test('idle particle effects schedule no frames and restart on demand', () => {
  const clock = scheduler();
  let particles = 0;
  let draws = 0;
  const loop = createAnimationLoop(() => { draws++; particles--; return particles > 0; }, clock);
  assert.equal(clock.pending(), 0);
  particles = 2;
  loop.start();
  loop.start();
  assert.equal(clock.pending(), 1);
  clock.step(0);
  clock.step(17);
  assert.equal(draws, 2);
  assert.equal(clock.pending(), 0);
  particles = 1;
  loop.start();
  clock.step(1000);
  assert.equal(draws, 3);
  assert.equal(clock.pending(), 0);
});

test('stopping cancels the pending frame including request ID zero', () => {
  const clock = scheduler();
  const loop = createAnimationLoop(() => assert.fail('stopped loop rendered'), clock);
  loop.start();
  loop.stop();
  assert.equal(clock.pending(), 0);
  clock.step(0);
});

test('high refresh displays do not multiply decorative rendering work', () => {
  const clock = scheduler();
  let draws = 0;
  const loop = createAnimationLoop(() => { draws++; }, clock);
  loop.start();
  for (let i = 0; i < 144; i++) clock.step(i * 1000 / 144);
  assert.ok(draws >= 59 && draws <= 61, `expected about 60 draws, got ${draws}`);
  loop.stop();
});
