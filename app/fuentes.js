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
 *
 * Los tres `override` de abajo no son un ajuste estético: corrigen una
 * diferencia real contra el diseño. La Archivo que la maqueta pide a
 * Google Fonts declara, sobre un cuerpo de 15,43 px, una línea de 22 px
 * con la base a 17; los archivos de acá declaran una línea de 17 con la
 * base a 14. Misma tipografía, mismo dibujo, otras métricas —el
 * subconjunto quedó con las medidas tipográficas en vez de las de
 * ventana—.
 *
 * Eso mueve todo lo que dependa del interlineado: dos cajas del mismo
 * alto terminan con la letra a distinta altura, y lo que se cuelga del
 * pie de la caja —el subrayado del menú, por ejemplo— queda más lejos
 * del texto que en el diseño.
 *
 * Los porcentajes salen de medir la maqueta a cuatro anchos de ventana
 * y despejar el único par que reproduce los cuatro, redondeos de Chrome
 * incluidos. Con esto, `line-height: normal` da acá lo mismo que allá y
 * no hacen falta parches pieza por pieza.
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
  // Las métricas de la Archivo de Google, que es con la que se armó el
  // diseño. Ver la explicación de arriba.
  declarations: [
    { prop: "ascent-override", value: "110.4%" },
    { prop: "descent-override", value: "30.5%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});
