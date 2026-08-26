/**
 * Reseñas de Google.
 *
 * Van transcritas literalmente desde la ficha de Google Business, con el
 * enlace a la reseña original. No se inventa ninguna: el testimonio de
 * "Martín López" que traía el boceto de Home era ficticio y no se migró.
 *
 * Se eligió transcribir en vez de consumir la Places API porque esta
 * devuelve como máximo cinco reseñas, no permite elegir cuáles, requiere
 * una key facturable y consume cuota en cada carga.
 *
 * Mientras el array esté vacío, la sección no se renderiza.
 */

/**
 * Formato de cada reseña:
 * {
 *   autor: "Nombre tal como figura en Google",
 *   puntuacion: 5,
 *   texto: "Transcripción literal, sin editar.",
 *   fecha: "2025-03",        // opcional
 *   url: "https://..."       // enlace a la reseña original
 * }
 */
export const reseñas = [];

/** Datos de la ficha de Google Business, provistos por la escuela. */
export const resumenGoogle = {
  puntuacion: 4.9,
  cantidad: 153,
  /* PENDIENTE_CLIENTE: enlace directo a la ficha, para que desde el sitio
     se pueda ir a leer todas las opiniones. */
  url: "",
};

export const hayResumen =
  resumenGoogle.puntuacion !== null && resumenGoogle.cantidad !== null;

export const hayReseñas = reseñas.length > 0;
