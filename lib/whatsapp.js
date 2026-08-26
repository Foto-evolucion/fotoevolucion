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
};

export const hayWhatsApp = Boolean(whatsappNumero);
