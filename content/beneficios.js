/**
 * Beneficios de cursar en Foto Evolución.
 *
 * Aparecían tres veces entre los bocetos (Home, Curso Inicial e
 * Instituto) con textos levemente distintos. Acá quedan unificados.
 */

export const beneficios = [
  {
    icono: "certificado",
    titulo: "Certificación",
    nota: "Al finalizar",
    /*
      Es la principal: ocupa el doble de ancho en la grilla y resuelve
      que cinco tarjetas dejen coja la última fila (1 doble + 2 + 2, sin
      huecos). El acento propio (fondo celeste tenue y borde celeste) ya
      la distinguía antes de ser doble; la nota bajo el título explica
      por qué está separada del resto: las otras son lo que la escuela
      pone durante la cursada, esta es lo que el alumno se lleva al
      terminar.
    */
    destacado: true,
    acento: true,
    /* "Podés solicitar" y no "vas a recibir": las condiciones de cursada
       piden 80% de asistencia, los trabajos aprobados y el curso al día.
       Prometerla sin condiciones genera el mismo reclamo que buscábamos
       evitar en los apuntes. El detalle completo está en las preguntas
       frecuentes. */
    texto: "Al terminar tu curso podés solicitar tu certificación.",
  },
  {
    icono: "camara",
    titulo: "Préstamo de equipos",
    texto:
      "Cámaras, lentes y todo lo necesario para la práctica a disposición durante las clases. Si todavía no tenés equipo propio, podés cursar hasta saber qué necesitás de verdad.",
  },
  {
    /* Sin ícono propio en Iconos.js para "estudio": reusa el de cámara,
       que es el más cercano de los disponibles. */
    icono: "camara",
    titulo: "Estudio equipado",
    texto:
      "Tenemos todos los accesorios y equipos necesarios para que pongas en práctica todo lo que aprendés en producciones dinámicas y divertidas, armando de esta forma tu portfolio fotográfico.",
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
    titulo: "Acompañamiento docente",
    texto:
      "Feedback constructivo, orientado a que encuentres tu estilo propio.",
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
