import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import estilos from "./Logo.module.css";

/**
 * Logo de marca.
 *
 * Los PNG originales del cliente están intactos en /public; acá se usan
 * copias con nombre limpio desde /public/brand. Traen aire alrededor del
 * dibujo, así que el recorte se hace por CSS (escala + overflow) en vez
 * de tocar el archivo. Cuando llegue el SVG, se cambia solo el src.
 *
 * variante: "horizontal" (isotipo + letras) | "letras"
 */
export default function Logo({ variante = "horizontal", enlace = true, alto = 40 }) {
  const esHorizontal = variante === "horizontal";

  const imagen = (
    <span
      className={`${estilos.marco} ${esHorizontal ? estilos.horizontal : estilos.letras}`}
      style={{ "--alto-logo": `${alto}px` }}
    >
      <Image
        src={esHorizontal ? "/brand/logo-horizontal.png" : "/brand/logo-letras.png"}
        alt={site.nombre}
        width={esHorizontal ? 1551 : 934}
        height={esHorizontal ? 453 : 310}
        priority
        className={estilos.imagen}
      />
    </span>
  );

  if (!enlace) return imagen;

  return (
    <Link href="/" className={estilos.enlace} aria-label={`${site.nombre} — Inicio`}>
      {imagen}
    </Link>
  );
}
