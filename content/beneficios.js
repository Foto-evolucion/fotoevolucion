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
    icono: "apuntes",
    titulo: "Apuntes propios",
    texto:
      "Material didáctico desarrollado por la escuela para acompañar cada módulo del programa.",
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
  {
    icono: "certificado",
    titulo: "Certificación",
    /*
      Se destaca por tratamiento y no por ancho: dos tarjetas dobles en una
      grilla de tres no cierran la fila. Va sobre fondo oscuro, que además
      la separa bien de las otras cuatro: esas son lo que la escuela da
      durante la cursada, y esta es lo que el alumno se lleva al terminar.
    */
    invertido: true,
    texto:
      "Al terminar el Curso Inicial podés solicitar tu Certificado de Aprobación, y al completar el Profesional, el Diploma de Fotógrafo o Fotógrafa Profesional.",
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
