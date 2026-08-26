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
