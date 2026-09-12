import { whatsappNumero } from "@/content/site";

/**
 * Arma el enlace a WhatsApp con un mensaje contextual según desde
 * dónde se consulta. Si todavía no cargaron el número en el entorno,
 * devuelve /contacto para que ningún botón quede roto en producción.
 */
export function linkWhatsApp(mensaje) {
  if (!whatsappNumero) return "/contacto";

  const base = `https://wa.me/${whatsappNumero}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

/**
 * Qué estaba mirando la persona, según la ruta.
 *
 * Sirve para que la escuela sepa de dónde viene cada consulta y pueda
 * responder con contexto. Los botones que viven en todas las páginas
 * —la navbar, el menú, el pie y el flotante— no pueden saberlo con un
 * texto fijo, así que leen la ruta actual.
 */
const dondeEstaba = {
  "/": "en la página principal",
  "/cursos": "mirando los cursos",
  "/cursos/inicial": "mirando el Curso Inicial",
  "/cursos/profesional": "mirando el Curso Profesional",
  "/carrera": "mirando la Carrera de Fotografía",
  "/workshops": "mirando los workshops",
  "/galeria": "mirando la galería de trabajos",
  "/staff": "mirando el staff",
  "/instituto": "mirando la página del instituto",
  "/director": "mirando la página del director",
  "/preguntas-frecuentes": "leyendo las preguntas frecuentes",
  "/contacto": "en la página de contacto",
};

/**
 * Mensaje para los botones que aparecen en todas las páginas.
 *
 * Una sola oración a propósito: WhatsApp muestra el texto prellenado en
 * una caja chica, y si es largo la persona lo borra entero antes de
 * escribir. Ahí se perdería justamente el dato que buscábamos.
 */
export function mensajeDesde(ruta) {
  const lugar = dondeEstaba[ruta];
  return lugar
    ? `Hola Foto Evolución! Estaba ${lugar} de la web y quería hacerles una consulta.`
    : mensajes.general;
}

/** Mensajes prearmados por contexto. */
export const mensajes = {
  general: "Hola! Quisiera recibir información sobre los cursos de fotografía.",
  curso: (nombre) =>
    `Hola! Quisiera recibir información sobre el ${nombre}.`,
  inscripcion: (nombre) =>
    `Hola! Quiero inscribirme en el ${nombre}. ¿Me pasan los pasos?`,
  carrera:
    "Hola! Quisiera recibir información sobre la Carrera de Fotografía.",
  workshop: (nombre) => `Hola! Quisiera consultar fechas del workshop "${nombre}".`,

  /* Cierres de página. Cada uno dice desde dónde escribe, para que la
     escuela sepa qué estuvo leyendo la persona. */
  cierrePortada:
    "Hola Foto Evolución! Vi la web y quería consultar por los cursos de fotografía.",
  cierreCursos:
    "Hola Foto Evolución! Estuve viendo los cursos en la web y quería hacerles una consulta.",
  cierreFaq:
    "Hola Foto Evolución, tengo una consulta sobre los cursos que vi en la sección de preguntas frecuentes de la web.",
  cierreGaleria:
    "Hola Foto Evolución! Vi la galería de trabajos en la web y quería consultar por los cursos.",
  cierreStaff:
    "Hola Foto Evolución! Estuve viendo el staff en la web y quería consultar por los cursos.",
  cierreInstituto:
    "Hola Foto Evolución! Estuve leyendo sobre la escuela en la web y quería consultar por los cursos.",
  cierreDirector:
    "Hola Foto Evolución! Vi la página del director en la web y quería consultar por los cursos.",
  cierreWorkshops:
    "Hola Foto Evolución! Estuve viendo los workshops en la web y quería consultar fechas.",
};

export const hayWhatsApp = Boolean(whatsappNumero);

/**
 * El número escrito para leer, no para marcar.
 *
 * En el entorno vive como dígitos pegados con el código de país, que es
 * la forma que pide wa.me. Separarlo no se puede deducir del largo solo:
 * un celular argentino es 54 + 9 + área + abonado, y el área va de dos a
 * cuatro dígitos según la ciudad.
 *
 * Se resuelve el caso del AMBA, que es el de la escuela: área 11 y ocho
 * dígitos. Cualquier otra forma sale con el + adelante y nada más, que es
 * preferible a partirla en el lugar equivocado.
 */
export function whatsappLegible() {
  const amba = whatsappNumero.match(/^549(11)(\d{4})(\d{4})$/);
  if (amba) {
    const [, area, primera, segunda] = amba;
    return `+54 9 ${area} ${primera}-${segunda}`;
  }

  return whatsappNumero ? `+${whatsappNumero}` : "";
}
