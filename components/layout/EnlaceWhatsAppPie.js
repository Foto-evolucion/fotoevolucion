"use client";

import { usePathname } from "next/navigation";
import { linkWhatsApp, mensajeDesde, whatsappLegible } from "@/lib/whatsapp";
import { IconoTelefono } from "@/components/ui/Iconos";

/**
 * El enlace de WhatsApp del pie de página.
 *
 * Existe como componente aparte solo porque el pie es de servidor y
 * esto necesita leer la ruta actual: el mensaje prellenado dice desde
 * qué página escribe la persona, para que la escuela sepa qué estuvo
 * mirando. Convertir el pie entero a cliente por un enlace sería caro.
 *
 * Muestra el número y no "Consultar por WhatsApp". En esa columna del pie
 * los otros dos ítems son el dato en sí —la dirección de correo, la calle
 * con su altura—, así que una invitación en el medio desentonaba; y quien
 * busca el teléfono ahí quiere verlo, no necesariamente abrir la app.
 *
 * Sigue abriendo WhatsApp con el mensaje prellenado: el `aria-label` lo
 * aclara para quien no ve el ícono.
 */
export default function EnlaceWhatsAppPie({ className }) {
  const ruta = usePathname();
  const numero = whatsappLegible();

  return (
    <a
      className={className}
      href={linkWhatsApp(mensajeDesde(ruta, "pie"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp al ${numero}`}
    >
      <IconoTelefono width={17} height={17} />
      {numero}
    </a>
  );
}
