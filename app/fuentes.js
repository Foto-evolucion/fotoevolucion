import localFont from "next/font/local";

/**
 * Archivo (Omnibus-Type, SIL Open Font License 1.1), auto-hospedada.
 *
 * Son dos archivos variables — recto e itálica — que cubren todo el
 * rango de pesos. Con eso alcanzan los cuatro estilos que pide la
 * identidad (Black 900, Bold 700, Light 300, Light Italic 300) en
 * 51 KB totales, en vez de cuatro archivos estáticos sueltos.
 *
 * Subconjunto latino únicamente: alcanza para el español, incluidas
 * ñ, tildes y signos de apertura.
 */
export const archivo = localFont({
  src: [
    {
      path: "../public/fonts/archivo-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/fonts/archivo-latin-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--fuente-archivo",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
  // Ajustan la métrica del fallback a la de Archivo para que el swap
  // no produzca salto de layout (CLS).
  adjustFontFallback: "Arial",
});
