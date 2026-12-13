/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config')

const nextConfig = {
  reactStrictMode: true,
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    // CSP en modo Report-Only: reporta violaciones en la consola del navegador sin bloquear.
    // Cuando se valide que no rompe nada, cambiar la clave a 'Content-Security-Policy'.
    // Dominios que usan AdSense y Analytics. Google los cambia de vez en cuando: si la consola vuelve a
    // denunciar uno, se añade aquí.
    const google = [
      'https://*.googlesyndication.com',
      'https://*.doubleclick.net',
      'https://*.adtrafficquality.google',
      'https://www.google.com',
      'https://fundingchoicesmessages.google.com',
    ].join(' ')
    const csp = [
      "default-src 'self'",
      // 'unsafe-inline' es necesario por los scripts inline de Next.js y gtag.
      `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://va.vercel-scripts.com ${google}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      // Los píxeles de anuncios usan el dominio de Google de cada país, que no se puede enumerar.
      "img-src 'self' data: blob: https:",
      `connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://vitals.vercel-insights.com https://va.vercel-scripts.com ${google}`,
      `frame-src https://awesome-lalande-09ef8d.netlify.app ${google}`,
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy-Report-Only', value: csp },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
