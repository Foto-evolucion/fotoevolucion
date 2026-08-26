import Figura from "@/components/ui/Figura";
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
 */
export default function BloquePartido({
  eyebrow,
  titulo,
  duracion,
  descripcion,
  puntos = [],
  imagen: claveImagen,
  cta,
  invertido = false,
  demora = 0,
}) {
  return (
    <Reveal
      as="article"
      demora={demora}
      className={`${estilos.bloque} ${invertido ? estilos.invertido : ""}`}
    >
      <div className={estilos.medio}>
        <Figura
          clave={claveImagen}
          gris
          sizes="(max-width: 64rem) 100vw, 45vw"
        />
      </div>

      <div className={estilos.texto}>
        {eyebrow && <p className={estilos.eyebrow}>{eyebrow}</p>}

        <h3 className={estilos.titulo}>
          {titulo}
          {duracion && <span className={estilos.duracion}>{duracion}</span>}
        </h3>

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
