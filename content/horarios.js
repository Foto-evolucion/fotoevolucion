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
 *
 * Ejemplo de uso del mensaje libre:
 *   { dia: "Martes", desde: "19:00", hasta: "22:00",
 *     estado: "pocos-lugares", mensaje: "Quedan 8 cupos" }
 */

/* Los tres textos son los del diseño, que dice "Últimos cupos" y "Cupos
   completos" donde antes decíamos "Últimos lugares" y "Sin cupos". */
export const ETIQUETAS = {
  disponible: "Cupos disponibles",
  "pocos-lugares": "Últimos cupos",
  "sin-cupos": "Cupos completos",
};

export const horarios = {
  /* Datos provistos por la escuela. */
  inicial: [
    { dia: "Martes", desde: "09:00", hasta: "12:00", estado: "disponible" },
    { dia: "Martes", desde: "15:30", hasta: "18:30", estado: "disponible" },
    { dia: "Martes", desde: "19:00", hasta: "22:00", estado: "disponible" },
    { dia: "Miércoles", desde: "19:00", hasta: "22:00", estado: "sin-cupos" },
  ],

  /* PENDIENTE_CLIENTE: días y horarios del Curso Profesional.
     Mientras esté vacío, la sección no se muestra en su página. */
  profesional: [],
};

/** Filtra los ocultos. Si no queda ninguno, la sección no se muestra. */
export function horariosVisibles(slug) {
  return (horarios[slug] ?? []).filter((fila) => fila.estado !== "oculto");
}
