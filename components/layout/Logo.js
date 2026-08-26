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
};

export default function Logo({
  variante = "horizontal",
  enlace = true,
  alto = 40,
  prioritaria = false,
}) {
  const archivo = ARCHIVOS[variante] ?? ARCHIVOS.horizontal;
  const esHorizontal = variante === "horizontal";

  /* Ancho real en pantalla. Sin esto Next armaba el srcset a partir del
     ancho intrínseco del PNG y llegaba a servir 1920px para un logo que
     se ve a menos de 200. */
  const anchoMostrado = Math.round(alto * archivo.proporcionVisible);

  const imagen = (
    <span
      className={`${estilos.marco} ${esHorizontal ? estilos.horizontal : estilos.letras}`}
      style={{ "--alto-logo": `${alto}px` }}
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
