/**
 * Disponibilidad de días y horarios por curso.
 *
 * NO hay ningún contador automático de cupos, ni nada que se decremente
 * solo. Es una herramienta de comunicación comercial: la escuela decide
 * qué mostrar y lo edita acá.
 *
 * Estados:
 *   "disponible"     → fila normal
 *   "pocos-lugares"  → fila normal, etiqueta enfatizada
 *   "sin-cupos"      → fila atenuada
 *   "oculto"         → no se renderiza
 *
 * `mensaje` es opcional y pisa la etiqueta por defecto del estado.
 * Sirve para textos como "QUEDAN 8 CUPOS" o "APURATE, QUEDAN POCOS".
 */

export const ETIQUETAS = {
  disponible: "Disponible",
  "pocos-lugares": "Últimos lugares",
  "sin-cupos": "Sin cupos",
};

/* PENDIENTE_CLIENTE: días y horarios reales de cada curso.
   Los de abajo vienen del boceto de Curso Inicial. */
export const horarios = {
  inicial: [
    { dia: "Lunes", desde: "09:00", hasta: "12:00", estado: "disponible" },
    { dia: "Lunes", desde: "15:30", hasta: "18:30", estado: "sin-cupos" },
    {
      dia: "Lunes",
      desde: "19:00",
      hasta: "22:00",
      estado: "pocos-lugares",
      mensaje: "",
    },
  ],
  profesional: [],
};

/** Filtra los ocultos. Si no queda ninguno, la sección no se muestra. */
export function horariosVisibles(slug) {
  return (horarios[slug] ?? []).filter((fila) => fila.estado !== "oculto");
}

/**
 * Nota de la cursada, confirmada en los Términos y Condiciones:
 * el inicio puede posponerse si no se completa el cupo mínimo.
 */
export const notaCupoMinimo =
  "El inicio de cada comisión puede posponerse si no se completa el cupo mínimo. En ese caso podés cambiarte a otro día y horario disponible.";
