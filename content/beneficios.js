/**
 * Beneficios de cursar en Foto Evolución.
 *
 * Aparecían tres veces entre los bocetos (Home, Curso Inicial e
 * Instituto) con textos levemente distintos. Acá quedan unificados.
 */

export const beneficios = [
  {
    icono: "camara",
    titulo: "Préstamo de equipos",
    /*
      Ocupa el doble de ancho en la grilla. Es el beneficio que la escuela
      más destaca —tienen bastante más equipo que la competencia— y además
      resuelve que cinco tarjetas dejen coja la última fila.
    */
    destacado: true,
    texto:
      "Cámaras, lentes, flashes, fondos y modificadores a disposición durante las clases. Si todavía no tenés equipo propio, podés cursar sin invertir un peso hasta saber qué necesitás de verdad.",
  },
  {
    icono: "certificado",
    titulo: "Certificación",
    nota: "Al finalizar",
    /*
      Segunda tarjeta y con acento propio. No puede ser doble —dos dobles
      en una grilla de tres dejan de cerrar la fila— así que se distingue
      por color: fondo celeste tenue y borde celeste. La nota bajo el
      título explica por qué está separada, que es lo que el color solo
      insinúa: las otras
      son lo que la escuela pone durante la cursada, esta es lo que el
      alumno se lleva al terminar.
    */
    acento: true,
    /* "Podés solicitar" y no "vas a recibir": las condiciones de cursada
       piden 80% de asistencia, los trabajos aprobados y el curso al día.
       Prometerla sin condiciones genera el mismo reclamo que buscábamos
       evitar en los apuntes. El detalle completo está en las preguntas
       frecuentes. */
    texto: "Al terminar tu curso podés solicitar tu certificación.",
  },
  {
    icono: "apuntes",
    titulo: "Apuntes propios",
    /* Sin "cada módulo del programa": prometía apuntes en todos, y si en
       alguno no los hay queda como incumplimiento. */
    texto: "Material didáctico desarrollado por la escuela.",
  },
  {
    icono: "seguimiento",
    titulo: "Seguimiento docente",
    texto:
      "Correcciones individuales de tus trabajos, clase a clase, para que veas tu progreso.",
  },
  {
    icono: "idea",
    titulo: "Devoluciones para mejorar",
    texto:
      "Feedback constructivo y constante, orientado a que encuentres tu estilo propio.",
  },
];

/**
 * Metodología. Es una secuencia real de cómo se estructura la cursada,
 * por eso va numerada.
 */
export const metodologia = [
  {
    titulo: "Aprender haciendo",
    texto:
      "La teoría se explica mientras se practica. Cada concepto se aplica enseguida en ejercicios reales, dentro o fuera del estudio.",
  },
  {
    titulo: "Grupos reducidos",
    texto:
      "Limitamos la cantidad de alumnos por clase para que cada uno reciba el tiempo y la atención del docente.",
  },
  {
    titulo: "Estudio equipado",
    texto:
      "Flashes profesionales, fondos y modificadores a disposición de los alumnos durante la cursada.",
  },
];
