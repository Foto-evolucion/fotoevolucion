/*
 * Política de seguridad de contenido.
 *
 * Escrita contra lo que el sitio carga de verdad, no contra una lista
 * genérica: lo único externo es el iframe del mapa de Google. Las
 * tipografías son locales, no hay analíticas ni scripts de terceros.
 *
 * `script-src` lleva 'unsafe-inline' y es la parte floja. Next inyecta en
 * cada página un script en línea con los datos de la vista, y la
 * alternativa —firmarlo con un nonce desde un middleware— obliga a
 * renderizar las páginas en cada visita en lugar de servirlas ya armadas
 * desde el CDN. Para un sitio de 18 páginas fijas, sin contenido cargado
 * por usuarios y sin nada que se muestre sin escapar, ese cambio cuesta
 * bastante y cubre un agujero que hoy no existe.
 *
 * Lo que sí cierra, y son puertas reales: no se puede cargar un script de
 * otro dominio, ni enviar un formulario a otro lado, ni meter la página
 * en un iframe ajeno, ni inyectar una etiqueta <base> que redirija cada
 * enlace relativo.
 */
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  /* El mapa de la página de contacto y del pie. */
  "frame-src https://www.google.com",
  /* `data:` y `blob:` los usa el propio optimizador de imágenes de Next
     para el borroneado que se ve mientras carga la foto. */
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  "connect-src 'self'",
  "form-action 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Permite compilar en un directorio aparte para verificar el build sin
     pisar el .next que está usando `next dev`. Ambos procesos escriben en
     la misma carpeta y se corrompen entre sí.
     Uso: NEXT_DIST_DIR=.next-verify npx next build            */
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    /* A partir de Next 16 hay que declarar las calidades que se usan.
       82 es el valor del hero; 75 es el que Next aplica por defecto. */
    qualities: [75, 82],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            /* Todavía en modo informe: avisa en la consola del navegador lo
               que bloquearía, sin bloquear nada. Cuando confirmemos que no
               rompe nada, la clave pasa a "Content-Security-Policy". */
            key: "Content-Security-Policy-Report-Only",
            value: CSP,
          },
          {
            /* Obliga a HTTPS durante un año. Sin `preload`: eso inscribe al
               dominio en una lista que traen los navegadores de fábrica y
               sacarse de ahí lleva meses. Se agrega cuando el dominio esté
               firme, no antes. */
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
