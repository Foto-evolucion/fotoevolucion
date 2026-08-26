/**
 * Reseñas de Google.
 *
 * ─────────────────────────────────────────────────────────────────
 *  HAY DOS LISTAS: las reales y las de boceto.
 *
 *  `reseñas`        → vacío. Acá van las definitivas, aprobadas por la
 *                     escuela. Es lo único que debería salir publicado.
 *
 *  `reseñasBoceto`  → transcripción provisoria de tres opiniones, hecha
 *                     desde una captura del sitio actual, solo para poder
 *                     ver cómo queda el carrusel. NO están validadas.
 *
 *  El interruptor de abajo decide cuál se usa. Antes de publicar hay que
 *  cargar las reales y ponerlo en false.
 * ─────────────────────────────────────────────────────────────────
 *
 * Las reseñas se transcriben literalmente, sin corregir ortografía ni
 * acortar. No se inventa ninguna: el testimonio de "Martín López" que
 * traía el boceto de la Home era ficticio y no se migró.
 *
 * Se eligió transcribir en vez de consumir la Places API porque esta
 * devuelve como máximo cinco reseñas, no permite elegir cuáles, requiere
 * una key facturable y consume cuota en cada carga.
 */

/**
 * Poner en false cuando estén cargadas las reseñas definitivas.
 * Mientras esté en true, el carrusel muestra un aviso de vista previa.
 */
export const USAR_BOCETO = true;

/**
 * Reseñas definitivas.
 *
 * Formato de cada una:
 * {
 *   autor: "Nombre tal como figura en Google",
 *   puntuacion: 5,
 *   texto: "Transcripción literal, sin editar.",
 *   fecha: "2023-02-06",   // ISO, para poder ordenarlas
 * }
 */
export const reseñas = [];

/**
 * PROVISORIAS — no publicar.
 * Transcritas de una captura del sitio actual para probar el diseño.
 */
export const reseñasBoceto = [
  {
    autor: "Nombre Apellido",
    puntuacion: 5,
    texto:
      "Texto de ejemplo para ver cómo se acomoda una reseña de largo medio dentro de la tarjeta, con dos o tres renglones de contenido.",
    fecha: "2025-03-10",
  },
  {
    autor: "Otra Persona",
    puntuacion: 5,
    texto: "Reseña corta, para ver el contraste de alturas en el carrusel.",
    fecha: "2025-01-22",
  },
  {
    autor: "Tercer Ejemplo",
    puntuacion: 4,
    texto:
      "Reseña más larga, para comprobar que la tarjeta crece sin romper la grilla y que el texto sigue siendo cómodo de leer cuando alguien se explaya bastante sobre su experiencia en la escuela.",
    fecha: "2024-11-05",
  },
];

/** Lo que efectivamente se muestra. */
export const reseñasVisibles = USAR_BOCETO ? reseñasBoceto : reseñas;

export const hayReseñas = reseñasVisibles.length > 0;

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

/**
 * Color de fondo del avatar, derivado del nombre.
 *
 * Siempre el mismo color para la misma persona, y siempre dentro de la
 * paleta: son variaciones de tono sobre el celeste y el negro de la
 * identidad, no colores nuevos.
 */
const TONOS = [
  { fondo: "#262b30", texto: "#47aee9" },
  { fondo: "#47aee9", texto: "#262b30" },
  { fondo: "#31373d", texto: "#e8ecee" },
  { fondo: "#2f9ad9", texto: "#e8ecee" },
  { fondo: "#7a848d", texto: "#e8ecee" },
];

export function tonoAvatar(nombre) {
  let suma = 0;
  for (const caracter of nombre) suma += caracter.codePointAt(0);
  return TONOS[suma % TONOS.length];
}

export function inicialesAutor(nombre) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

/** "marzo de 2025" a partir del ISO. */
export function fechaLegible(iso) {
  if (!iso) return null;
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
  });
}
