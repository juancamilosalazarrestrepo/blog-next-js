import localFont from "next/font/local";

// Fuentes (subconjunto latino, licencia OFL) guardadas en src/fonts: así compilar no depende de
// descargarlas de Google. Ninguna se precarga: el primer pantallazo usa la fuente del sistema.
const kanit = localFont({
  preload: false,
  src: [
    { path: "../fonts/kanit-300.woff2", weight: "300" },
    { path: "../fonts/kanit-400.woff2", weight: "400" },
    { path: "../fonts/kanit-500.woff2", weight: "500" },
    { path: "../fonts/kanit-600.woff2", weight: "600" },
    { path: "../fonts/kanit-700.woff2", weight: "700" },
  ],
});
const parkinsans = localFont({ preload: false, src: "../fonts/parkinsans.woff2", weight: "300 800" });
const roboto = localFont({ preload: false, src: "../fonts/roboto.woff2", weight: "400 700" });
const teko = localFont({ preload: false, src: "../fonts/teko.woff2", weight: "300 700" });

/** Variables CSS con las que las hojas de estilo nombran cada fuente. */
export const fontVariables = `:root{--font-kanit:${kanit.style.fontFamily};--font-parkinsans:${parkinsans.style.fontFamily};--font-roboto:${roboto.style.fontFamily};--font-teko:${teko.style.fontFamily}}`;
