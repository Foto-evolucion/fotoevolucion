/**
 * Datos institucionales. Todo lo que el cliente puede querer cambiar
 * sin tocar una sola línea de componente vive acá.
 *
 * PENDIENTE_CLIENTE marca los datos que todavía no nos pasaron.
 */

export const ANIO_FUNDACION = 1992;

/** Se calcula sola: no hay que editar "34 años" nunca más. */
export const aniosTrayectoria = () =>
  new Date().getFullYear() - ANIO_FUNDACION;

export const site = {
  nombre: "Foto Evolución",
  nombreLargo: "Foto Evolución — Escuela de Fotografía",
  descripcion:
    "Escuela de fotografía en Castelar, zona oeste del Gran Buenos Aires. Curso Inicial, Curso Profesional y Carrera de Fotografía con formación práctica y grupos reducidos.",

  // PENDIENTE_CLIENTE: dominio definitivo
  url: process.env.NEXT_PUBLIC_SITIO || "https://www.fotoevolucion.com.ar",

  direccion: {
    // PENDIENTE_CLIENTE: calle, altura y código postal
    calle: "PENDIENTE_CLIENTE",
    localidad: "Castelar",
    partido: "Morón",
    provincia: "Buenos Aires",
    pais: "Argentina",
    codigoPostal: "PENDIENTE_CLIENTE",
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
    // PENDIENTE_CLIENTE: URLs reales de cada perfil
    instagram: "",
    facebook: "",
    youtube: "",
  },

  /** PENDIENTE_CLIENTE: enlace a la ficha de Google Business. */
  fichaGoogle: "",
};

/**
 * El número vive en variable de entorno, nunca en el código.
 * Si falta, los botones de WhatsApp caen a /contacto en vez de romperse.
 */
export const whatsappNumero = process.env.NEXT_PUBLIC_WHATSAPP || "";
