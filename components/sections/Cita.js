import estilos from "./Cita.module.css";

/**
 * Franja oscura con una cita a cuerpo grande.
 * Es el respiro del scroll de la Home, tomado del boceto.
 *
 * Va a todo el ancho, así que no lleva bordes redondeados.
 */
export default function Cita({ texto, autor }) {
  return (
    <section className={`${estilos.franja} ancho-total`} data-tono="oscuro">
      <div className="contenedor">
        <figure className={estilos.figura}>
          <blockquote className={estilos.cita}>{texto}</blockquote>
          {autor && <figcaption className={estilos.autor}>{autor}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
