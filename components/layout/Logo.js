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
 * variante: "horizontal" (isotipo + letras) | "horizontalClaro" |
 *   "letras" | "letrasClaras"
 *   Las dos "claras" son las del diseño de 2026, enteras en celeste,
 *   para fondos oscuros; llegan ya recortadas al dibujo, así que no
 *   necesitan la corrección de margen que sí piden las otras dos.
 * alto: en píxeles. Con `fluido`, pasa a ser el máximo.
 * fluido: el logo encoge con la ventana, como el resto del diseño.
 *   `piso` y `vw` son el mínimo y el ritmo con que encoge; los que
 *   vienen por defecto son los de la barra de navegación.
 * prioritaria: solo para el de la barra de navegación, que es visible al
 *   cargar. El del pie no la lleva: precargarlo hacía que el navegador
 *   descargara con urgencia una imagen que está al final de la página.
 */

/* Proporciones del contenido dentro de cada archivo, ya recortado el
   aire transparente. Sirven para pedirle a Next el tamaño que realmente
   se va a mostrar en vez del tamaño intrínseco del PNG. */
const ARCHIVOS = {
  horizontal: {
    src: "/brand/logo-horizontal.png",
    ancho: 1551,
    alto: 453,
    proporcionVisible: 1551 / 267,
  },
  letras: {
    src: "/brand/logo-letras.png",
    ancho: 934,
    alto: 310,
    proporcionVisible: 934 / 202,
  },
  horizontalClaro: {
    src: "/brand/logo-horizontal-claro.png",
    ancho: 968,
    alto: 240,
    proporcionVisible: 968 / 240,
  },
  letrasClaras: {
    src: "/brand/logo-letras-claras.png",
    ancho: 717,
    alto: 200,
    proporcionVisible: 717 / 200,
  },
};

export default function Logo({
  variante = "horizontal",
  enlace = true,
  alto = 40,
  fluido = false,
  piso = 29,
  vw = 2.1,
  prioritaria = false,
}) {
  const archivo = ARCHIVOS[variante] ?? ARCHIVOS.horizontal;
  const CLASES = {
    horizontal: estilos.horizontal,
    letras: estilos.letras,
    horizontalClaro: estilos.horizontalClaro,
    letrasClaras: estilos.letrasClaras,
  };
  const clase = CLASES[variante] ?? estilos.horizontal;

  /* Ancho real en pantalla. Sin esto Next armaba el srcset a partir del
     ancho intrínseco del PNG y llegaba a servir 1920px para un logo que
     se ve a menos de 200. */
  const anchoMostrado = Math.round(alto * archivo.proporcionVisible);

  /* `alto` es siempre el máximo. Con `fluido`, el logo encoge con la
     ventana igual que el resto del diseño y `alto` queda como tope; sin
     él, mide eso y nada más. El srcset se calcula sobre el máximo en los
     dos casos, que es el tamaño más grande que se va a mostrar. */
  const altoCss = fluido ? `clamp(${piso}px, ${vw}vw, ${alto}px)` : `${alto}px`;

  const imagen = (
    <span
      className={`${estilos.marco} ${clase}`}
      style={{ "--alto-logo": altoCss }}
    >
      <Image
        src={archivo.src}
        alt={site.nombre}
        width={archivo.ancho}
        height={archivo.alto}
        sizes={`${anchoMostrado}px`}
        priority={prioritaria}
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
