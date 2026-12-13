import { lacksGpu } from "./lacksGpu.js";

// Sin OffscreenCanvas esto lanza, y la página hace la comprobación por su cuenta.
self.postMessage(lacksGpu(() => new OffscreenCanvas(1, 1)));
