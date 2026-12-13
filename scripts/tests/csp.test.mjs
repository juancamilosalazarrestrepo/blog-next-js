// node --test scripts/tests/csp.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import nextConfig from "../../next.config.js";

const [{ headers }] = await nextConfig.headers();
const csp = headers.find((h) => h.key.startsWith("Content-Security-Policy")).value;
const directives = Object.fromEntries(csp.split("; ").map((d) => [d.split(" ")[0], d.split(" ").slice(1)]));

function allows(directive, url) {
  const { protocol, hostname } = new URL(url);
  return directives[directive].some((source) => {
    if (source === "https:") return protocol === "https:";
    if (!source.startsWith("https://")) return false;
    const host = source.slice("https://".length);
    return host.startsWith("*.") ? hostname.endsWith(host.slice(1)) : hostname === host;
  });
}

// Lo que el navegador denunció en producción con AdSense y Analytics (diciembre 2026).
const observed = [
  ["script-src", "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"],
  ["script-src", "https://ep2.adtrafficquality.google/sodar/sodar2.js"],
  ["script-src", "https://www.googletagmanager.com/gtag/js"],
  ["frame-src", "https://googleads.g.doubleclick.net/"],
  ["frame-src", "https://ep2.adtrafficquality.google/"],
  ["frame-src", "https://www.google.com/"],
  ["frame-src", "https://awesome-lalande-09ef8d.netlify.app/"],
  ["img-src", "https://pagead2.googlesyndication.com/pagead/gen_204"],
  ["img-src", "https://ep1.adtrafficquality.google/pagead/sodar"],
  ["img-src", "https://www.google.com.co/ads/ga-audiences"],
  ["connect-src", "https://ep1.adtrafficquality.google/getconfig/sodar"],
  ["connect-src", "https://analytics.google.com/g/collect"],
  ["connect-src", "https://stats.g.doubleclick.net/g/collect"],
];

for (const [directive, url] of observed) {
  test(`${directive} permite ${new URL(url).hostname}`, () => assert.ok(allows(directive, url)));
}

test("los scripts y marcos siguen limitados a una lista", () => {
  for (const directive of ["script-src", "frame-src", "connect-src"]) {
    assert.ok(!directives[directive].includes("https:") && !directives[directive].includes("*"), directive);
    assert.equal(allows(directive, "https://ejemplo-ajeno.com/x"), false, directive);
  }
});
