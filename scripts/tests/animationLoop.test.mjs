// node --test scripts/tests/animationLoop.test.mjs
import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createAnimationLoop, whenNearViewport, afterPageIdle, lacksGpu, detectMissingGpu } from "../../lib/animationLoop.js";

let frames, observers;

beforeEach(() => {
  frames = new Map();
  observers = [];
  let id = 0;
  globalThis.requestAnimationFrame = (fn) => (frames.set(++id, fn), id);
  globalThis.cancelAnimationFrame = (handle) => frames.delete(handle);
  globalThis.IntersectionObserver = class {
    constructor(callback, options) {
      this.options = options;
      this.connected = false;
      this.emit = (isIntersecting) => this.connected && callback([{ isIntersecting }]);
      observers.push(this);
    }
    observe() {
      this.connected = true;
    }
    disconnect() {
      this.connected = false;
    }
  };
});

// Entrega un frame del navegador en el instante `now` (ms).
function step(now) {
  const pending = [...frames.values()];
  frames.clear();
  pending.forEach((fn) => fn(now));
}

function run(count, interval, start = 1000) {
  for (let i = 0; i < count; i++) step(start + i * interval);
}

test("no pide frames hasta que el elemento está en pantalla", () => {
  createAnimationLoop({ element: {}, onFrame: () => {} });
  assert.equal(frames.size, 0);
  observers[0].emit(true);
  assert.equal(frames.size, 1);
});

test("deja de pedir frames al salir de pantalla y retoma al volver", () => {
  let calls = 0;
  createAnimationLoop({ element: {}, onFrame: () => calls++ });
  observers[0].emit(true);
  run(3, 16);
  observers[0].emit(false);
  assert.equal(frames.size, 0);
  observers[0].emit(true);
  step(5000);
  step(5016);
  assert.equal(calls, 5);
});

test("entrega el tiempo transcurrido en segundos, con tope tras una pausa", () => {
  const deltas = [];
  createAnimationLoop({ element: {}, onFrame: (dt) => deltas.push(dt) });
  observers[0].emit(true);
  step(1000);
  step(1020);
  step(9000);
  assert.deepEqual(deltas, [0, 0.02, 0.05]);
});

test("limita los frames a la tasa pedida", () => {
  let calls = 0;
  createAnimationLoop({ element: {}, fps: 30, onFrame: () => calls++ });
  observers[0].emit(true);
  run(60, 1000 / 60);
  assert.equal(calls, 30);
});

test("si el equipo no da la talla, se detiene y avisa una vez", () => {
  let slow = 0;
  createAnimationLoop({ element: {}, onFrame: () => {}, onSlow: () => slow++ });
  observers[0].emit(true);
  run(40, 90);
  assert.equal(slow, 1);
  assert.equal(frames.size, 0);
  observers[0].emit(true);
  assert.equal(frames.size, 0);
});

test("unos pocos tirones sueltos no detienen la animación", () => {
  let slow = 0;
  createAnimationLoop({ element: {}, onFrame: () => {}, onSlow: () => slow++ });
  observers[0].emit(true);
  let now = 1000;
  for (let i = 0; i < 40; i++) step((now += i % 8 === 0 ? 200 : 16));
  assert.equal(slow, 0);
  assert.equal(frames.size, 1);
});

test("al detenerla cancela el frame pendiente y el observador", () => {
  const stop = createAnimationLoop({ element: {}, onFrame: () => {} });
  observers[0].emit(true);
  stop();
  assert.equal(frames.size, 0);
  assert.equal(observers[0].connected, false);
});

test("whenNearViewport ejecuta una sola vez, al acercarse", () => {
  let calls = 0;
  whenNearViewport({}, () => calls++);
  observers[0].emit(false);
  assert.equal(calls, 0);
  observers[0].emit(true);
  observers[0].emit(true);
  assert.equal(calls, 1);
  assert.equal(observers[0].options.rootMargin, "300px");
});

test("afterPageIdle espera a load y a un momento libre; se puede cancelar", () => {
  let onLoad, onIdle;
  globalThis.document = { readyState: "loading" };
  globalThis.window = {
    addEventListener: (_, fn) => (onLoad = fn),
    removeEventListener: () => (onLoad = undefined),
    requestIdleCallback: (fn) => ((onIdle = fn), 1),
    cancelIdleCallback: () => (onIdle = undefined),
  };
  let calls = 0;
  afterPageIdle(() => calls++);
  assert.equal(onIdle, undefined);
  onLoad();
  onIdle();
  assert.equal(calls, 1);

  document.readyState = "complete";
  const cancel = afterPageIdle(() => calls++);
  cancel();
  assert.equal(onIdle, undefined);
  assert.equal(calls, 1);
});

test("lacksGpu es verdadero solo si el navegador rechaza un contexto rápido", () => {
  const canvas = (context) => () => ({ getContext: (_, options) => (options.failIfMajorPerformanceCaveat ? context : {}) });
  assert.equal(lacksGpu(canvas(null)), true);
  assert.equal(lacksGpu(canvas({ getExtension: () => null, getParameter: () => "WebKit WebGL" })), false);
});

test("lacksGpu reconoce un motor por software aunque el navegador entregue el contexto", () => {
  const canvas = (renderer) => () => ({
    getContext: () => ({
      RENDERER: "RENDERER",
      getParameter: (name) => (name === "UNMASKED" ? renderer : "WebKit WebGL"),
      getExtension: (name) => (name === "WEBGL_debug_renderer_info" ? { UNMASKED_RENDERER_WEBGL: "UNMASKED" } : null),
    }),
  });
  assert.equal(lacksGpu(canvas("ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)")), true);
  assert.equal(lacksGpu(canvas("llvmpipe (LLVM 15.0.7, 256 bits)")), true);
  assert.equal(lacksGpu(canvas("ANGLE (Microsoft, Microsoft Basic Render Driver Direct3D11)")), true);
  assert.equal(lacksGpu(canvas("ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11)")), false);
  assert.equal(lacksGpu(canvas("Apple M2")), false);
});

test("detectMissingGpu devuelve lo que responde el worker y lo cierra", async () => {
  let terminated = 0;
  const worker = { terminate: () => terminated++ };
  const result = detectMissingGpu(() => worker);
  worker.onmessage({ data: true });
  assert.equal(await result, true);
  assert.equal(terminated, 1);
});

test("detectMissingGpu comprueba en el hilo principal si no puede usar un worker", async () => {
  globalThis.document = {
    createElement: () => ({ getContext: () => null }),
  };
  const noWorker = () => {
    throw new Error("sin workers");
  };
  assert.equal(await detectMissingGpu(noWorker), true);

  const worker = { terminate: () => {} };
  const result = detectMissingGpu(() => worker);
  worker.onerror();
  assert.equal(await result, true);
});
