"use client";

import { usePathname } from "next/navigation";
import { linkWhatsApp, hayWhatsApp, mensajeDesde } from "@/lib/whatsapp";
import { IconoWhatsApp } from "@/components/ui/Iconos";
import estilos from "./WhatsAppFlotante.module.css";

/**
 * Botón flotante permanente, pedido en el punto 9 del brief.
 * No estaba en ninguno de los bocetos.
 *
 * Si todavía no está cargado el número en el entorno, no se renderiza:
 * es preferible que no aparezca a que aparezca y no lleve a ningún lado.
 *
 * Es de cliente solo para leer la ruta: el mensaje prellenado dice
 * desde qué página escribe la persona, así la escuela sabe qué estuvo
 * mirando antes de consultar.
 */
export default function WhatsAppFlotante() {
  const ruta = usePathname();

  if (!hayWhatsApp) return null;

  return (
    <a
      className={estilos.boton}
      href={linkWhatsApp(mensajeDesde(ruta, "flotante"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <IconoWhatsApp size={26} />
      <span className={estilos.etiqueta}>Consultar</span>
    </a>
  );
}
