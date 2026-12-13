// Aparte del resto: lo usan la página y el worker, y el worker no puede importar el archivo que lo crea.

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/** Verdadero si el navegador solo puede dibujar WebGL por software (sin aceleración gráfica). */
export function lacksGpu(createCanvas = () => document.createElement("canvas")) {
  const options = { failIfMajorPerformanceCaveat: true };
  const canvas = createCanvas();
  const context = canvas.getContext("webgl2", options) || canvas.getContext("webgl", options);
  if (!context) return true;
  // Algunos navegadores entregan el contexto aunque dibujen en la CPU: el nombre del motor lo delata.
  const info = context.getExtension("WEBGL_debug_renderer_info");
  const name = context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER);
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return SOFTWARE_RENDERER.test(name);
}
