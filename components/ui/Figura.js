import Image from "next/image";
import { imagen } from "@/content/imagenes";
import Placeholder from "./Placeholder";
import estilos from "./Figura.module.css";

/**
 * Imagen del sitio con marco redondeado.
 *
 * Mientras la foto real no esté cargada en content/imagenes.js, dibuja
 * un placeholder que dice qué imagen falta y con qué proporción. Así el
 * hueco se ve en pantalla en vez de pasar desapercibido, y el layout ya
 * ocupa el espacio definitivo.
 *
 * zoom: acerca la imagen suavemente al pasar el mouse.
 *
 * Los bocetos mostraban las fotos en blanco y negro y les devolvían el
 * color en hover. No se conservó: este es el sitio de una escuela de
 * fotografía, y desaturar el trabajo de los alumnos arruina justamente
 * lo que se está mostrando. El zoom da la misma señal de "esto responde"
 * sin tocar la imagen.
 */
export default function Figura({
  clave,
  prioritaria = false,
  zoom = false,
  radio = "grande",
  sizes = "(max-width: 64rem) 100vw, 50vw",
  className = "",
}) {
  const foto = imagen(clave);
  const proporcion = `${foto.ancho} / ${foto.alto}`;

  const clases = [
    estilos.marco,
    /* "ninguno" para cuando la figura va pegada al borde de una tarjeta
       que ya recorta: dos radios distintos superpuestos se ven mal. */
    radio === "grande"
      ? estilos.radioGrande
      : radio === "ninguno"
        ? ""
        : estilos.radioNormal,
    zoom ? estilos.zoom : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (foto.pendiente) {
    return (
      <div className={clases} style={{ aspectRatio: proporcion }}>
        <Placeholder
          descripcion={foto.alt}
          clave={foto.clave}
          ancho={foto.ancho}
          alto={foto.alto}
          nota={foto.nota}
        />
      </div>
    );
  }

  return (
    <div className={clases} style={{ aspectRatio: proporcion }}>
      <Image
        src={foto.src}
        alt={foto.alt}
        width={foto.ancho}
        height={foto.alto}
        sizes={sizes}
        priority={prioritaria}
        loading={prioritaria ? undefined : "lazy"}
        className={estilos.imagen}
      />
    </div>
  );
}
