import { IconoEstrella } from "@/components/ui/Iconos";
import { tonoAvatar, inicialesAutor, fechaLegible } from "@/content/reviews";
import estilos from "./Resenia.module.css";

/**
 * Una reseña de Google.
 *
 * Sobre la foto de perfil del autor: no se muestra, y es a propósito.
 *
 * Esas fotos viven en los servidores de Google y son propiedad de cada
 * persona, no de la escuela. Republicarlas en un sitio propio significa
 * usar la imagen personal de alguien sin su permiso, y además las URLs de
 * Google cambian sin aviso, así que tarde o temprano quedarían rotas.
 *
 * En su lugar va la inicial sobre un color derivado del nombre —siempre
 * el mismo para la misma persona—, que es exactamente lo que hace Google
 * cuando alguien no tiene foto de perfil, y lo que hacen Gmail o Slack.
 * Se ve prolijo, es consistente y no depende de nadie.
 */
export default function Resenia({ resenia }) {
  const tono = tonoAvatar(resenia.autor);
  const fecha = fechaLegible(resenia.fecha);

  return (
    <article className={estilos.tarjeta}>
      <header className={estilos.cabecera}>
        <span
          className={estilos.avatar}
          style={{ backgroundColor: tono.fondo, color: tono.texto }}
          aria-hidden="true"
        >
          {inicialesAutor(resenia.autor)}
        </span>

        <span className={estilos.identidad}>
          <span className={estilos.autor}>{resenia.autor}</span>
          {fecha && <span className={estilos.fecha}>{fecha}</span>}
        </span>
      </header>

      <span
        className={estilos.estrellas}
        role="img"
        aria-label={`${resenia.puntuacion} de 5 estrellas`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <IconoEstrella
            key={i}
            size={15}
            className={i < resenia.puntuacion ? estilos.llena : estilos.vacia}
          />
        ))}
      </span>

      <blockquote className={estilos.texto}>{resenia.texto}</blockquote>
    </article>
  );
}
