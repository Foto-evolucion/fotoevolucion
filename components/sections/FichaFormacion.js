import Link from "next/link";
import FotosCurso from "@/components/courses/FotosCurso";
import estilos from "./FichaFormacion.module.css";

/**
 * La tarjeta de una formación en /cursos: las fotos a un lado y el
 * texto al otro, dentro de un panel redondeado.
 *
 * Las fotos que se turnan las pone `FotosCurso`, el mismo componente
 * que usan las fichas de curso y /carrera: es el único pedazo que
 * necesita correr en el navegador, así que todo lo demás de esta
 * tarjeta se arma en el servidor.
 *
 * `invertida` pone el texto a la izquierda y las fotos a la derecha,
 * que es como alterna el diseño.
 */
export default function FichaFormacion({
  eyebrow,
  duracion,
  titulo,
  texto,
  puntos,
  claves,
  enlace,
  etiquetaEnlace,
  invertida = false,
  id,
}) {
  return (
    <section className={estilos.seccion} id={id}>
      <div className={`${estilos.panel} ${invertida ? estilos.invertida : ""}`}>
        <div className={estilos.fotos}>
          <FotosCurso
            claves={claves}
            className={estilos.marco}
            clasePuntos={estilos.puntos}
            sizes="(max-width: 60rem) 100vw, 27vw"
            puntosFuera
            prioritaria
          />
        </div>

        <div className={estilos.texto}>
          <p className={estilos.nivel}>
            <span>{eyebrow}</span> · <b>{duracion}</b>
          </p>
          <h2>{titulo}</h2>
          <p className={estilos.resumen}>{texto}</p>
          <ul className={estilos.puntosLista}>
            {puntos.map((punto) => (
              <li key={punto}>{punto}</li>
            ))}
          </ul>
          <Link className={estilos.boton} href={enlace}>
            {etiquetaEnlace}
          </Link>
        </div>
      </div>
    </section>
  );
}
