/**
 * Datos institucionales. Todo lo que el cliente puede querer cambiar
 * sin tocar una sola línea de componente vive acá.
 *
 * PENDIENTE_CLIENTE marca los datos que todavía no nos pasaron.
 */

/**
 * Año desde el que Omar enseña fotografía. Es el único número que hay que
 * tocar: todos los "X años" del sitio salen de acá y se recalculan solos
 * cada 1 de enero, así que nadie tiene que acordarse de revisarlos.
 */
export const ENSENANDO_DESDE = 1990;

/**
 * Mes del aniversario, del 1 al 12.
 *
 * En null la cuenta va por año calendario, que es lo habitual cuando una
 * institución comunica su trayectoria. Si algún día quieren precisión —que
 * el número suba recién en el mes exacto y no el 1 de enero— alcanza con
 * poner el mes acá.
 */
export const MES_ANIVERSARIO = null;

export const aniosTrayectoria = () => {
  const hoy = new Date();
  const anios = hoy.getFullYear() - ENSENANDO_DESDE;

  if (MES_ANIVERSARIO && hoy.getMonth() + 1 < MES_ANIVERSARIO) {
    return anios - 1;
  }

  return anios;
};

/**
 * Año de fundación de la escuela, para los datos estructurados.
 *
 * PENDIENTE_CLIENTE: hoy coincide con ENSENANDO_DESDE. Si la escuela se
 * fundó después de que Omar empezara a enseñar, son dos datos distintos y
 * este hay que corregirlo: el número de años que se comunica sale del
 * otro, no de este.
 */
export const ANIO_FUNDACION = ENSENANDO_DESDE;

export const site = {
  nombre: "Foto Evolución",
  nombreLargo: "Foto Evolución — Escuela de Fotografía",
  /* Se usa como description de la portada, en Open Graph y en los datos
     estructurados. Bajo los 160 caracteres, que es lo que Google llega a
     mostrar antes de cortar. */
  descripcion:
    "Escuela de fotografía en Castelar, zona oeste del Gran Buenos Aires. Curso Inicial, Profesional y Carrera, con clases prácticas y grupos reducidos.",

  // PENDIENTE_CLIENTE: dominio definitivo
  url: process.env.NEXT_PUBLIC_SITIO || "https://www.fotoevolucion.com.ar",

  direccion: {
    calle: "Gdor. Inocencio Arias 3148",
    localidad: "Castelar",
    partido: "Morón",
    provincia: "Buenos Aires",
    pais: "Argentina",
    codigoPostal: "B1712CDT",
    /* Coordenadas exactas del local, tomadas de la ficha de Google.
       Centran el mapa en la puerta y no en el centro del barrio. */
    lat: -34.6494384,
    lng: -58.6528533,
    /** Dato de accesibilidad: se comunica en Contacto y junto al mapa. */
    accesibilidad: "El instituto está en un primer piso, con acceso por escalera.",
  },

  // PENDIENTE_CLIENTE: email institucional real
  email: "PENDIENTE_CLIENTE",

  /** Confirmado en los Términos y Condiciones. */
  atencion: {
    dias: "Lunes a jueves",
    horario: "16:30 a 20:30",
    nota: "También durante el horario de cada curso.",
  },

  redes: {
    instagram: "https://www.instagram.com/fotoevolucion/",
    facebook: "https://www.facebook.com/Fotoevolucion",
    /* No tienen canal de YouTube. Si algún día abren uno, con cargar la
       URL acá aparece el ícono, que ya está hecho. */
    youtube: "",
  },

  /** Ficha de Google Business. El enlace vive en content/reviews.js. */
  fichaGoogle:
    "https://www.google.com/maps/place/Foto+Evoluci%C3%B3n+-+Escuela+de+Fotograf%C3%ADa/@-34.6494384,-58.6528533,17z/data=!4m7!3m6!1s0x95bcbf51388fe651:0x42632d05429719c!8m2!3d-34.6494384!4d-58.6528533!9m1!1b1",
};

/**
 * El número vive en variable de entorno, nunca en el código.
 * Si falta, los botones de WhatsApp caen a /contacto en vez de romperse.
 */
export const whatsappNumero = process.env.NEXT_PUBLIC_WHATSAPP || "";
