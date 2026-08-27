import Link from "next/link";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { iniciales, ctaDirector } from "@/content/personas";
import estilos from "./Persona.module.css";

/**
 * Retrato de un integrante del equipo.
 *
 * El marco toma la proporción del registro de imágenes, hoy cuadrada.
 *
 * Mientras no haya foto, en vez del recuadro punteado de Figura muestra
 * las iniciales sobre fondo oscuro. Es una decisión deliberada: esta
 * página va a estar publicada con retratos faltantes durante un tiempo, y
 * un marcador de "falta imagen" en la cara de una persona real queda mal.
 * Con las iniciales la grilla se ve terminada.
 */
export default function Persona({ persona, destacada = false }) {
  const foto = imagen(persona.imagen);

  const contenido = (
    <>
      <div className={estilos.marco}>
        {foto.src ? (
          <Image
            src={foto.src}
            alt={`${persona.nombre}, ${persona.especialidad}`}
            width={foto.ancho}
            height={foto.alto}
            sizes="(max-width: 48rem) 50vw, (max-width: 64rem) 33vw, 25vw"
            className={estilos.imagen}
            /* Ajusta qué parte se conserva al recortar, para las fotos
               que quedan descentradas en el marco cuadrado. */
            style={foto.encuadre ? { objectPosition: foto.encuadre } : undefined}
          />
        ) : (
          <div className={estilos.iniciales} aria-hidden="true">
            <span>{iniciales(persona.nombre)}</span>
          </div>
        )}
      </div>

      <div className={estilos.datos}>
        <h3 className={estilos.nombre}>{persona.nombre}</h3>
        <p className={estilos.especialidad}>{persona.especialidad}</p>
        {persona.bio && <p className={estilos.bio}>{persona.bio}</p>}
        {persona.enlace && (
          <span className={estilos.enlace}>{ctaDirector} →</span>
        )}
      </div>
    </>
  );

  const clases = `${estilos.persona} ${destacada ? estilos.destacada : ""}`;

  if (persona.enlace) {
    return (
      <Link href={persona.enlace} className={clases}>
        {contenido}
      </Link>
    );
  }

  return <article className={clases}>{contenido}</article>;
}
