interface FrameScheduler {
  request: (callback: FrameRequestCallback) => number;
  cancel: (id: number) => void;
}

/** An idle-aware loop capped at 60 updates/sec, including on high refresh displays. */
export function createAnimationLoop(
  render: () => boolean | void,
  scheduler: FrameScheduler = {
    request: (callback) => window.requestAnimationFrame(callback),
    cancel: (id) => window.cancelAnimationFrame(id),
  }
) {
  let pending: number | null = null;
  let running = false;
  let lastTime: number | null = null;
  const interval = 1000 / 60;
  const frame: FrameRequestCallback = (time) => {
    pending = null;
    if (!running) return;
    const elapsed = lastTime === null ? interval : time - lastTime;
    if (elapsed + 0.1 >= interval) {
      lastTime = time - Math.max(0, (elapsed + 0.1) % interval - 0.1);
      if (render() === false) {
        running = false;
        lastTime = null;
        return;
      }
    }
    pending = scheduler.request(frame);
  };
  return {
    start() {
      if (running) return;
      running = true;
      lastTime = null;
      pending = scheduler.request(frame);
    },
    stop() {
      running = false;
      if (pending !== null) scheduler.cancel(pending);
      pending = null;
      lastTime = null;
    },
  };
}
