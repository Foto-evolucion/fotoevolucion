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
    equipamiento: 2,
    texto:
      "Cámaras, lentes y todo lo necesario para la práctica a disposición durante las clases. Si todavía no tenés equipo propio, podés cursar hasta saber qué necesitás de verdad.",
    textoBreve:
      "Cámaras y lentes a disposición durante las clases. Podés cursar sin tener equipo propio.",
  },
  {
    icono: "apuntes",
    titulo: "Apuntes propios",
    nota: "Para estudiar",
    fondo: "beneficioApuntes",
    equipamiento: 1,
    /* Dice qué es el material, no cuánto hay ni cuándo se entrega: los
       alumnos después piden los apuntes de todo, siempre. Por eso no dice
       "cada módulo del programa", que prometía apuntes en todos, ni
       "siempre a mano" ni "lo que ves en clase". "Apoyo teórico de las
       clases" deja claro que el material acompaña, no reemplaza. */
    texto:
      "Material didáctico desarrollado por la escuela a partir de la experiencia de sus docentes, como apoyo teórico de las clases.",
    /* En /instituto va primero y ocupa la fila entera, y está elegida
       para eso por ser la más corta: ahí sigue la versión breve. */
    textoBreve: "Material didáctico desarrollado por la escuela.",
  },
  {
    icono: "estudio",
    titulo: "Estudio equipado",
    nota: "En cada clase",
    fondo: "beneficioEstudio",
    equipamiento: 3,
    texto:
      "Tenemos todos los accesorios y equipos necesarios para que pongas en práctica lo que aprendés en producciones dinámicas y divertidas, armando así tu portfolio fotográfico.",
    textoBreve:
      "Todos los accesorios y equipos para producir en estudio y armar tu portfolio.",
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

/**
 * Los que hablan de con qué se cursa, para la sección de equipamiento de
 * /instituto, que va al lado del collage de lentes, luces y edición.
 *
 * Se marcan uno por uno con `equipamiento: true` y no se toman los tres
 * primeros de la lista, como se hacía antes. Aquello dependía del orden:
 * al reordenar las tarjetas de la portada cambiaba, sin que nadie lo
 * notara, qué se veía en /instituto. Así quedó ahí "Certificación", que
 * habla del final del curso y no del equipamiento, y encima es la
 * destacada, que ocupa la fila entera.
 *
 * Ahora el orden se puede cambiar libremente y esta seccion no se mueve.
 *
 * El numero dice en que orden van ALLA, que no es el de la portada.
 * "Apuntes propios" va primero porque es el de texto mas corto, y la
 * primera tarjeta es la que ocupa la fila entera: ahi su texto entra en un
 * renglon. En una tarjeta angosta, al lado de "Estudio equipado" —que
 * tiene varias veces mas texto—, quedaba media tarjeta vacia.
 */
export const beneficiosEquipamiento = beneficios
  .filter((beneficio) => beneficio.equipamiento)
  .sort((a, b) => a.equipamiento - b.equipamiento)
  /* Con `textoBreve`, ahi va esa version en lugar de la larga. En
     /instituto las tarjetas comparten la fila con el collage, asi que
     entran en una columna angosta: los textos de la portada, largos
     para ese ancho, se leian como un choclo. La version larga sigue
     intacta para el resto del sitio. */
  .map(({ textoBreve, ...beneficio }) =>
    textoBreve ? { ...beneficio, texto: textoBreve } : beneficio
  );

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
