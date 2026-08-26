import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { IconoCamara } from "./Iconos";
import estilos from "./Figura.module.css";

/**
 * Imagen del sitio con marco redondeado.
 *
 * Mientras la foto real no esté cargada en content/imagenes.js, dibuja
 * un placeholder que dice qué imagen falta y con qué proporción. Así el
 * hueco se ve en pantalla en vez de pasar desapercibido, y el layout ya
 * ocupa el espacio definitivo.
 *
 * gris: aplica el viraje a escala de grises que recupera color al pasar
 * el mouse, tal como en los bocetos.
 */
export default function Figura({
  clave,
  prioritaria = false,
  gris = false,
  radio = "grande",
  sizes = "(max-width: 64rem) 100vw, 50vw",
  className = "",
}) {
  const foto = imagen(clave);
  const proporcion = `${foto.ancho} / ${foto.alto}`;

  const clases = [
    estilos.marco,
    radio === "grande" ? estilos.radioGrande : estilos.radioNormal,
    gris ? estilos.gris : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (foto.pendiente) {
    return (
      <div className={clases} style={{ aspectRatio: proporcion }}>
        <div className={estilos.pendiente}>
          <IconoCamara />
          <span className={estilos.clave}>{foto.clave}</span>
          <span className={estilos.nota}>{foto.nota}</span>
          <span className={estilos.medida}>
            {foto.ancho}×{foto.alto}
          </span>
        </div>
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
