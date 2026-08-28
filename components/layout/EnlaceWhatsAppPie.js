"use client";

import { usePathname } from "next/navigation";
import { linkWhatsApp, mensajeDesde } from "@/lib/whatsapp";
import { IconoWhatsApp } from "@/components/ui/Iconos";

/**
 * El enlace de WhatsApp del pie de página.
 *
 * Existe como componente aparte solo porque el pie es de servidor y
 * esto necesita leer la ruta actual: el mensaje prellenado dice desde
 * qué página escribe la persona, para que la escuela sepa qué estuvo
 * mirando. Convertir el pie entero a cliente por un enlace sería caro.
 */
export default function EnlaceWhatsAppPie({ className }) {
  const ruta = usePathname();

  return (
    <a
      className={className}
      href={linkWhatsApp(mensajeDesde(ruta))}
      target="_blank"
      rel="noopener noreferrer"
    >
      <IconoWhatsApp size={17} />
      Consultar por WhatsApp
    </a>
  );
}
