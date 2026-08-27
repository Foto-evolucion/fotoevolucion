/**
 * Interruptor de indexación.
 *
 * Mientras el sitio esté en una URL de vista previa —la de Vercel, o
 * cualquier despliegue que no sea el definitivo— no debe entrar en
 * Google. Si el buscador llegara a indexar el MVP con las fotos todavía
 * en placeholder, quedarían dos versiones del sitio compitiendo entre sí
 * y la primera impresión sería de un sitio a medio hacer.
 *
 * Por eso la indexación está APAGADA por defecto y hay que encenderla a
 * propósito. El día del lanzamiento se carga en Vercel:
 *
 *   NEXT_PUBLIC_INDEXAR=true
 *
 * Cualquier otro valor, o su ausencia, mantiene el sitio fuera de Google.
 */
export const permitirIndexacion = process.env.NEXT_PUBLIC_INDEXAR === "true";

/** Metadata de robots según el interruptor. */
export const robotsSegunEntorno = permitirIndexacion
  ? { index: true, follow: true }
  : { index: false, follow: false, nocache: true };
