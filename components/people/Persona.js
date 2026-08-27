import Link from "next/link";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { iniciales, ctaDirector } from "@/content/personas";
import { IconoInstagram, IconoFlecha } from "@/components/ui/Iconos";
import estilos from "./Persona.module.css";

/**
 * Retrato de un integrante del equipo.
 *
 * La tarjeta NO es un enlace envolvente, aunque lo fue en su momento.
 * Ahora puede tener dos destinos distintos —el perfil de Instagram junto
 * al nombre y la página del director debajo— y un enlace dentro de otro es
 * HTML inválido: el navegador lo repara como puede y el resultado es
 * impredecible, sobre todo con teclado y lectores de pantalla.
 *
 * Con dos enlaces separados, además, cada uno anuncia su propio destino
 * en lugar de que la tarjeta entera signifique una cosa sola.
 *
 * El marco es cuadrado para todos. Las fotos llegan en proporciones
 * dispares y object-fit las recorta: en cuadrado el recorte máximo es de
 * un tercio, mientras que forzarlas a 3:4 llegaba al 55%.
 */
export default function Persona({ persona, destacada = false }) {
  const foto = imagen(persona.imagen);

  return (
    <article
      className={`${estilos.persona} ${destacada ? estilos.destacada : ""}`}
    >
      <div className={estilos.marco}>
        {foto.src ? (
          <Image
            src={foto.src}
            alt={`${persona.nombre}, ${persona.especialidad}`}
            width={foto.ancho}
            height={foto.alto}
            sizes="(max-width: 48rem) 50vw, (max-width: 64rem) 33vw, 25vw"
            className={estilos.imagen}
            style={foto.encuadre ? { objectPosition: foto.encuadre } : undefined}
          />
        ) : (
          /* Mientras no haya foto van las iniciales sobre fondo oscuro, en
             vez del recuadro punteado que usa el resto del sitio: un cartel
             de "falta imagen" sobre la cara de una persona real queda mal. */
          <div className={estilos.iniciales} aria-hidden="true">
            <span>{iniciales(persona.nombre)}</span>
          </div>
        )}

      </div>

      <div className={estilos.datos}>
        <div className={estilos.cabecera}>
          <h3 className={estilos.nombre}>{persona.nombre}</h3>

          {/* Al lado del nombre y no sobre la foto: ahí solo aparecía al
              pasar el mouse, así que en la práctica casi nadie lo
              encontraba, y en celular no hay hover. */}
          {persona.instagram && (
            <a
              className={estilos.instagram}
              href={persona.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver el Instagram de ${persona.nombre}`}
              title={`Instagram de ${persona.nombre}`}
            >
              <IconoInstagram size={17} />
            </a>
          )}
        </div>
        <p className={estilos.especialidad}>{persona.especialidad}</p>
        {persona.bio && <p className={estilos.bio}>{persona.bio}</p>}

        {persona.enlace && (
          <Link className={estilos.enlace} href={persona.enlace}>
            {ctaDirector}
            <IconoFlecha width={16} height={16} />
          </Link>
        )}
      </div>
    </article>
  );
}
