import { lacksGpu } from "./lacksGpu.js";

export { lacksGpu };

// Control común de las animaciones del sitio: solo corren cuando se ven, a la tasa que se pida,
// y se rinden si el equipo no puede moverlas con fluidez.

const MAX_DELTA = 0.05;
const SLOW_SAMPLES = 20;
const SLOW_FRAME_MS = 40; // menos de 25 fps
const PAUSE_GAP_MS = 1000; // un hueco así es una pestaña oculta, no un equipo lento

/**
 * Llama a `onFrame(delta, now)` mientras `element` esté en pantalla. Devuelve la función que lo detiene.
 * - fps: tope de frames por segundo (sin tope por defecto).
 * - onSlow: si se pasa y el equipo no llega a ~25 fps, el bucle se detiene para siempre y lo llama.
 */
export function createAnimationLoop({ element, onFrame, fps, onSlow }) {
  const minInterval = fps ? 1000 / fps - 4 : 0;
  let handle = 0;
  let previousTick = null;
  let previousDraw = null;
  let samples = onSlow ? [] : null;
  let stopped = false;

  function tick(now) {
    handle = requestAnimationFrame(tick);

    if (samples && previousTick !== null && now - previousTick < PAUSE_GAP_MS) {
      samples.push(now - previousTick);
      if (samples.length === SLOW_SAMPLES) {
        const median = samples.sort((a, b) => a - b)[SLOW_SAMPLES / 2];
        samples = null;
        if (median > SLOW_FRAME_MS) {
          stop();
          onSlow();
          return;
        }
      }
    }
    previousTick = now;

    if (previousDraw !== null && now - previousDraw < minInterval) return;
    const delta = previousDraw === null ? 0 : Math.min((now - previousDraw) / 1000, MAX_DELTA);
    previousDraw = now;
    onFrame(delta, now);
  }

  function pause() {
    cancelAnimationFrame(handle);
    handle = 0;
    previousTick = null;
    previousDraw = null;
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (stopped) return;
    if (!entry.isIntersecting) pause();
    else if (!handle) handle = requestAnimationFrame(tick);
  });
  observer.observe(element);

  function stop() {
    stopped = true;
    pause();
    observer.disconnect();
  }

  return stop;
}

/** Ejecuta `callback` una vez, cuando `element` esté a menos de `rootMargin` de la pantalla. */
export function whenNearViewport(element, callback, rootMargin = "300px") {
  let done = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (done || !entry.isIntersecting) return;
      done = true;
      observer.disconnect();
      callback();
    },
    { rootMargin }
  );
  observer.observe(element);
  return () => observer.disconnect();
}

/** Ejecuta `callback` cuando la página ya cargó y el navegador tiene un momento libre. */
export function afterPageIdle(callback) {
  let handle;
  const hasIdle = typeof window.requestIdleCallback === "function";
  const schedule = () => {
    handle = hasIdle ? window.requestIdleCallback(callback, { timeout: 2000 }) : setTimeout(callback, 200);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    if (handle === undefined) return;
    if (hasIdle) window.cancelIdleCallback(handle);
    else clearTimeout(handle);
  };
}

const startGpuWorker = () => new Worker(new URL("./gpuProbe.worker.js", import.meta.url), { type: "module" });

/**
 * Igual que `lacksGpu`, pero en un worker: crear el primer contexto WebGL en un equipo sin GPU
 * bloquea cientos de milisegundos, y ahí no debe ser el hilo de la página.
 */
export function detectMissingGpu(startWorker = startGpuWorker) {
  return new Promise((resolve) => {
    let worker;
    try {
      worker = startWorker();
    } catch {
      resolve(lacksGpu());
      return;
    }
    const finish = (value) => {
      worker.terminate();
      resolve(value);
    };
    worker.onmessage = ({ data }) => finish(data);
    worker.onerror = () => finish(lacksGpu());
  });
}
