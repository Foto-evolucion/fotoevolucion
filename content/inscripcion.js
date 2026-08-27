import { horariosVisibles } from "./horarios";

/**
 * Variantes de inscripción.
 *
 * Cada una tiene su propio enlace, que la escuela envía por WhatsApp
 * después de confirmar el interés. No se llega desde la navegación: son
 * páginas privadas, sin indexar.
 *
 *   /inscripcion/inicial
 *   /inscripcion/inicial-avanzado
 *   /inscripcion/profesional
 *
 * "Inicial Avanzado" no es un curso público —es la variante de arranque a
 * mitad de mes del Curso Inicial— pero tiene sus propios Términos y
 * Condiciones, así que necesita su propio enlace.
 */

export const variantes = [
  {
    slug: "inicial",
    nombre: "Curso Inicial",
    /* Documento de content/terminos/ que hay que aceptar. */
    terminos: "curso-inicial",
    /* De dónde salen los días y horarios que se ofrecen. */
    horariosDe: "inicial",
  },
  {
    slug: "inicial-avanzado",
    nombre: "Curso Inicial Avanzado",
    terminos: "curso-inicial-avanzado",
    horariosDe: "inicial",
    nota: "Ingreso al Curso Inicial con el ciclo ya comenzado.",
  },
  {
    slug: "profesional",
    nombre: "Curso Profesional",
    terminos: "curso-profesional",
    horariosDe: "profesional",
  },
];

export function variantePorSlug(slug) {
  return variantes.find((v) => v.slug === slug);
}

/**
 * Opciones de día y horario para el desplegable del formulario.
 * Salen de los mismos datos que muestra la página del curso, filtrando
 * las comisiones sin cupo.
 */
export function opcionesDeCursada(variante) {
  return horariosVisibles(variante.horariosDe)
    .filter((fila) => fila.estado !== "sin-cupos")
    .map((fila) => ({
      valor: `${fila.dia} ${fila.desde} a ${fila.hasta}`,
      etiqueta: `${fila.dia} de ${fila.desde} a ${fila.hasta}`,
    }));
}
