import Link from "next/link";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { iniciales, ctaDirector, usuarioInstagram } from "@/content/personas";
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

  /* La foto lleva al perfil, salvo la del director: su ficha ya apunta a
     /director y tener la imagen yendo a otro lado sería confuso. */
  const fotoEnlazada = Boolean(persona.instagram) && !persona.enlace;

  const retrato = (
    <>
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

      {fotoEnlazada && (
        <span className={estilos.marca} aria-hidden="true">
          <IconoInstagram size={18} />
        </span>
      )}
    </>
  );

  return (
    <article
      className={`${estilos.persona} ${destacada ? estilos.destacada : ""}`}
    >
      {fotoEnlazada ? (
        /* Va fuera del recorrido con teclado y oculto para lectores de
           pantalla: el enlace con el usuario, debajo, lleva al mismo lugar
           y anunciar dos veces el mismo destino solo entorpece. Con el
           mouse, en cambio, tocar la foto es lo natural. */
        <a
          className={`${estilos.marco} ${estilos.marcoEnlace}`}
          href={persona.instagram}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          {retrato}
        </a>
      ) : (
        <div className={estilos.marco}>{retrato}</div>
      )}

      <div className={estilos.datos}>
        <h3 className={estilos.nombre}>{persona.nombre}</h3>
        <p className={estilos.especialidad}>{persona.especialidad}</p>

        {/* En su propia línea y con el usuario a la vista. Al lado del
            nombre la posición dependía de cuánto ocupara: con nombres
            cortos quedaba al costado y con largos caía abajo, así que
            entre una ficha y otra no coincidía. */}
        {persona.instagram && (
          <a
            className={estilos.instagram}
            href={persona.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver el Instagram de ${persona.nombre}`}
          >
            <IconoInstagram size={16} />
            {usuarioInstagram(persona.instagram)}
          </a>
        )}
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
