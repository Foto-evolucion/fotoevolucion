import { linkWhatsApp, hayWhatsApp, mensajes } from "@/lib/whatsapp";
import { IconoWhatsApp } from "@/components/ui/Iconos";
import estilos from "./WhatsAppFlotante.module.css";

/**
 * Botón flotante permanente, pedido en el punto 9 del brief.
 * No estaba en ninguno de los bocetos.
 *
 * Si todavía no está cargado el número en el entorno, no se renderiza:
 * es preferible que no aparezca a que aparezca y no lleve a ningún lado.
 */
export default function WhatsAppFlotante() {
  if (!hayWhatsApp) return null;

  return (
    <a
      className={estilos.boton}
      href={linkWhatsApp(mensajes.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <IconoWhatsApp size={26} />
      <span className={estilos.etiqueta}>Consultar</span>
    </a>
  );
}
