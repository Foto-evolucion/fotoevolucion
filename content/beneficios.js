/**
 * Beneficios de cursar en Foto Evolución.
 *
 * Aparecían tres veces entre los bocetos (Home, Curso Inicial e
 * Instituto) con textos levemente distintos. Acá quedan unificados.
 *
 * Campos que usa la rueda de la portada:
 *   nota   el momento de la cursada al que corresponde. Va arriba del
 *          título, en celeste.
 *   fondo  la clave de la foto que se ve detrás, en blanco y negro y
 *          muy tenue, mientras ese beneficio está elegido.
 *
 * PENDIENTE_CLIENTE (18/12/2026): el diseño de diciembre trae otros
 * textos para "Apuntes propios" y otro nombre para el quinto —
 * "Acompañante docente"—, y los ordena distinto. Pero la escuela
 * corrigió esos textos y fijó este orden en septiembre, así que hasta
 * que contesten queda lo suyo, que es posterior. Ver PENDIENTES.md.
 */

export const beneficios = [
  {
    icono: "certificado",
    titulo: "Certificación",
    nota: "Al finalizar",
    fondo: "beneficioCertificacion",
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
    nota: "Para practicar",
    fondo: "beneficioPrestamo",
    texto:
      "Cámaras, lentes y todo lo necesario para la práctica a disposición durante las clases. Si todavía no tenés equipo propio, podés cursar hasta saber qué necesitás de verdad.",
  },
  {
    icono: "apuntes",
    titulo: "Apuntes propios",
    nota: "Para estudiar",
    fondo: "beneficioApuntes",
    /* Dice qué es el material, no cuánto hay ni cuándo se entrega: los
       alumnos después piden los apuntes de todo, siempre. Por eso no dice
       "cada módulo del programa", que prometía apuntes en todos, ni
       "siempre a mano" ni "lo que ves en clase". "Apoyo teórico de las
       clases" deja claro que el material acompaña, no reemplaza. */
    texto:
      "Material didáctico desarrollado por la escuela a partir de la experiencia de sus docentes, como apoyo teórico de las clases.",
  },
  {
    icono: "estudio",
    titulo: "Estudio equipado",
    nota: "En cada clase",
    fondo: "beneficioEstudio",
    texto:
      "Tenemos todos los accesorios y equipos necesarios para que pongas en práctica lo que aprendés en producciones dinámicas y divertidas, armando así tu portfolio fotográfico.",
  },
  {
    icono: "seguimiento",
    titulo: "Acompañamiento docente",
    nota: "En todo el curso",
    fondo: "beneficioAcompanamiento",
    /* "En las clases" y no "en cada clase": la misma cautela que los
       apuntes, no prometer lo que no se puede garantizar siempre. */
    texto:
      "Feedback constructivo, orientado a que encuentres tu estilo propio. Te acompañamos en las clases para que avances con seguridad.",
  },
];
