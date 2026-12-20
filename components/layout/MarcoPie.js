"use client";

import { usePathname } from "next/navigation";
import { tienePieClaro } from "@/lib/tono";
import estilos from "./Footer.module.css";

/**
 * El `<footer>`, con el tono que le toca a la página.
 *
 * Existe solo para eso. El pie en sí no tiene nada interactivo, y si la
 * ruta se leyera adentro de `Footer` el pie entero —el mapa, los diez
 * enlaces, los datos de contacto— tendría que hidratarse en el
 * navegador para decidir el color de un fondo. Así el contenido se arma
 * en el servidor y llega acá como `children`: lo único que corre en el
 * navegador es esta decisión.
 *
 * Qué páginas lo llevan claro y por qué, en `tienePieClaro`.
 */
export default function MarcoPie({ children }) {
  const claro = tienePieClaro(usePathname());

  return (
    <footer className={`${estilos.footer} ${claro ? estilos.claro : ""}`}>
      {children}
    </footer>
  );
}
