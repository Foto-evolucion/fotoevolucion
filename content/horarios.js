/**
 * Disponibilidad de días y horarios por curso.
 *
 * NO hay ningún contador automático de cupos, ni nada que se decremente
 * solo. Es una herramienta de comunicación comercial: la escuela decide
 * qué mostrar y lo edita acá.
 *
 * Estados. Lo que cambia es el color del punto que va al lado del texto,
 * y el texto mismo. La fila no se atenúa ni se resalta: eso decía este
 * comentario hasta el 30/12/2026 y era falso, los colores están en
 * `app/cursos/[slug]/curso.module.css`.
 *
 *   "disponible"     → punto verde   (#3ecf5a)
 *   "pocos-lugares"  → punto amarillo (#f0b90b)
 *   "sin-cupos"      → punto rojo    (#ff6b6b)
 *   "oculto"         → no se renderiza
 *
 * `sin-cupos` hace además otra cosa, y conviene tenerla presente: saca
 * ese turno del desplegable del formulario de inscripción. Ver
 * `opcionesDeCursada` en `inscripcion.js`. Es a propósito —no tiene
 * sentido anotarse a una comisión llena— pero significa que el estado no
 * es solo decorativo.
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
  /* Los días y horarios los pasó la escuela.

     PENDIENTE_CLIENTE: **el estado de cupo de cada turno es de muestra**,
     puesto para ver los tres colores. Lo confirmó el usuario el
     26/12/2026: el cliente los va a ajustar él mismo cuando el sitio
     esté publicado. Hasta entonces, lo que se ve no es la
     disponibilidad real. */
  inicial: [
    { dia: "Martes", desde: "09:00", hasta: "12:00", estado: "disponible" },
    { dia: "Martes", desde: "15:30", hasta: "18:30", estado: "disponible" },
    { dia: "Martes", desde: "19:00", hasta: "22:00", estado: "disponible" },
    { dia: "Miércoles", desde: "19:00", hasta: "22:00", estado: "sin-cupos" },
  ],

  /*
    El Curso Profesional va vacío a propósito, y no es un pendiente.

    Lo confirmó el usuario el 30/12/2026: ese curso **no tiene turnos
    fijos**, se arreglan por consulta con la escuela. Estuvo anotado un
    tiempo como dato que faltaba pedir; no falta.

    Vacío, pasan dos cosas, las dos correctas: la página del curso no
    dibuja la tabla de horarios, y el formulario de inscripción cambia el
    desplegable por un casillero de texto para que el alumno escriba el
    día y horario que acordó. Ver `opcionesDeCursada` en
    `inscripcion.js` y el campo `cursada` en `FlujoInscripcion`.
  */
  profesional: [],
};

/** Filtra los ocultos. Si no queda ninguno, la sección no se muestra. */
export function horariosVisibles(slug) {
  return (horarios[slug] ?? []).filter((fila) => fila.estado !== "oculto");
}
