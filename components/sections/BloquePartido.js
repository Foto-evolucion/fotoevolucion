import Figura from "@/components/ui/Figura";
import FiguraRotativa from "@/components/ui/FiguraRotativa";
import { imagen, SEGUNDOS_FORMACION } from "@/content/imagenes";
import Boton from "@/components/ui/Boton";
import Reveal from "@/components/ui/Reveal";
import estilos from "./BloquePartido.module.css";

/**
 * Bloque de imagen y texto que alterna lado.
 *
 * Es la estructura de las "Formaciones" de la Home y de las fichas de
 * curso del boceto de Cursos: en total seis apariciones entre los dos
 * archivos, con el mismo esqueleto y distinto contenido.
 *
 * En mobile la imagen siempre va arriba, sin importar el lado que tenga
 * asignado en desktop.
 *
 * Acepta una imagen suelta (`imagen`) o un conjunto que rota
 * (`imagenes`). Lo segundo se usa en las formaciones, donde en vez de una
 * foto de contexto se muestran trabajos reales de esa cursada.
 */
export default function BloquePartido({
  eyebrow,
  titulo,
  duracion,
  descripcion,
  puntos = [],
  imagen: claveImagen,
  imagenes: clavesImagenes,
  cta,
  invertido = false,
  demora = 0,
  /* En la portada estos bloques cuelgan de un h2 de sección, así que su
     título es h3. En /cursos son el primer nivel bajo el h1, y ahí tienen
     que ser h2: saltar de h1 a h3 deja un nivel colgado, que un lector de
     pantalla anuncia como estructura rota. */
  nivelTitulo: Titulo = "h3",
  /* Posición del bloque dentro de la página. Solo se usa para escalonar
     el arranque del carrusel; no tiene que ver con la animación de
     entrada, que va por `demora`. */
  orden = 0,
}) {
  const rotativas = (clavesImagenes ?? [])
    .map((clave) => imagen(clave))
    .filter((foto) => foto.src);
  return (
    <Reveal
      as="article"
      demora={demora}
      className={`${estilos.bloque} ${invertido ? estilos.invertido : ""}`}
    >
      <div className={estilos.medio}>
        {rotativas.length > 0 ? (
          <FiguraRotativa
            fotos={rotativas}
            segundos={SEGUNDOS_FORMACION}
            /* Un tercio del intervalo entre bloque y bloque: así las
               fotos nunca cambian todas en el mismo instante, que se
               leería como un parpadeo de la página entera. */
            demoraInicio={orden * ((SEGUNDOS_FORMACION * 1000) / 3)}
          />
        ) : (
          <Figura
            clave={claveImagen}
            zoom
            sizes="(max-width: 64rem) 100vw, 45vw"
          />
        )}
      </div>

      <div className={estilos.texto}>
        {/* El nivel va en celeste y la duración en el color de texto de
            la sección, así que se arman por separado y no como un solo
            string: de otro modo no se pueden pintar distinto. */}
        {(eyebrow || duracion) && (
          <p className={estilos.eyebrow}>
            {eyebrow && <span className={estilos.nivel}>{eyebrow}</span>}
            {eyebrow && duracion && (
              <span className={estilos.separador} aria-hidden="true">
                {" · "}
              </span>
            )}
            {duracion && (
              <span className={estilos.duracion}>{duracion}</span>
            )}
          </p>
        )}

        <Titulo className={estilos.titulo}>{titulo}</Titulo>

        {descripcion && <p className={estilos.descripcion}>{descripcion}</p>}

        {puntos.length > 0 && (
          <ul className={estilos.puntos}>
            {puntos.map((punto) => (
              <li key={punto}>{punto}</li>
            ))}
          </ul>
        )}

        {cta && (
          <div className={estilos.accion}>
            <Boton href={cta.href} variante="contorno">
              {cta.etiqueta}
            </Boton>
          </div>
        )}
      </div>
    </Reveal>
  );
}
