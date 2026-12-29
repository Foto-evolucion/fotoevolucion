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
 *
 * Solo para produccion: el Fast Refresh de `next dev` ejecuta su propio
 * bundle con `eval()`, y sin 'unsafe-eval' el navegador lo bloquea en
 * silencio. Ahi nunca hidrata React, asi que todo lo que depende de JS
 * para mostrarse -como Reveal, que arranca en opacity:0- queda invisible
 * para siempre. La build de produccion no usa eval, asi que ahi no hace
 * falta relajar nada.
 */
const esProduccion = process.env.NODE_ENV === "production";

const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  /* Lo único de afuera que el sitio enmarca es el mapa de Google, en
     el pie —que está en todas las páginas— y en /contacto.

     'self' permite enmarcar páginas del propio sitio: lo usa el banco
     de medición en desarrollo, y también el caso 7 de /prueba-mapa.

     TEMPORAL: OpenStreetMap está acá solo por el caso 6 de esa misma
     página, que es el que dice si el mapa se achica por ser de Google
     o por ser un marco de otro dominio. Las dos cosas —el permiso y la
     página— se van en cuanto el mapa esté resuelto. */
  "frame-src https://www.google.com https://www.openstreetmap.org 'self'",
  /* `data:` y `blob:` los usa el propio optimizador de imágenes de Next
     para el borroneado que se ve mientras carga la foto.

     El mapa es un iframe de Google: las imágenes las pide él, adentro
     de su propio marco, así que no hacen falta permisos acá. */
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${esProduccion ? "" : " 'unsafe-eval'"}`,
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
    /* La escala de anchos de Next, con 1280 agregado. Es el ancho máximo
       de la foto ampliada, y sin ese escalón el navegador tenía que
       saltar al siguiente —1920— y bajar un 50% de más para las
       panorámicas, que son las que llegan a ese tope. */
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1920, 2048, 3840],
    /* A partir de Next 16 hay que declarar las calidades que se usan.
       75 es el valor por defecto de Next y 82 el del hero. Los dos de
       arriba son de la galería: es una escuela de fotografía y ahí las
       fotos son la obra, no la decoración. 92 para la foto ampliada,
       que es donde se la mira de verdad; 85 para el mosaico. */
    qualities: [75, 82, 85, 92],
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
            /* Activo. Estuvo en modo informe desde el 01/09 y se confirmó
               por dos vías: los 368 recursos que piden las 18 páginas
               entran todos en la lista, y la consola del navegador quedó
               limpia en el sitio publicado.

               Si algún día hay que agregar un servicio externo —una
               analítica, un chat, un video incrustado— hay que sumar su
               dominio a la directiva que corresponda o el navegador lo va
               a rechazar en silencio. */
            key: "Content-Security-Policy",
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
