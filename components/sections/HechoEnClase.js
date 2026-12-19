import { hechoEnClaseArriba, hechoEnClaseAbajo } from "@/content/hecho-en-clase";
import estilos from "./HechoEnClase.module.css";

/**
 * "Hecho en clase": dos cintas de trabajos que desfilan en sentidos
 * opuestos, de borde a borde de la pantalla.
 *
 * Cada cinta lleva sus fotos dos veces seguidas y se desplaza la mitad
 * de su ancho: cuando termina, la segunda tanda está exactamente donde
 * estaba la primera, así que el salto al volver a empezar no se ve. La
 * copia va marcada como oculta para los lectores de pantalla, para que
 * no lea catorce epígrafes repetidos.
 *
 * Se frena al pasar el mouse por encima, para poder mirar una.
 */
function Cinta({ fotos, haciaLaDerecha = false }) {
  return (
    <div className={estilos.cinta}>
      <div
        className={`${estilos.riel} ${haciaLaDerecha ? estilos.derecha : ""}`}
      >
        {[0, 1].map((tanda) =>
          fotos.map((foto) => (
            <figure
              key={`${tanda}-${foto.archivo}`}
              className={estilos.pieza}
              aria-hidden={tanda === 1 ? "true" : undefined}
            >
              {/* Sin next/image y sin carga diferida: son veintiocho
                  imágenes en movimiento continuo, todas al mismo tamaño
                  y recortadas en cuadrado. Diferirlas deja casillas
                  vacías que se llenan de golpe cuando ya entraron en
                  pantalla, que es justo lo que se ve. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/hecho-en-clase/${foto.archivo}`}
                alt={tanda === 0 ? foto.alt : ""}
                style={{ objectPosition: foto.encuadre }}
                decoding="async"
              />
              <figcaption>{foto.rotulo}</figcaption>
            </figure>
          ))
        )}
      </div>
    </div>
  );
}

export default function HechoEnClase() {
  return (
    <section className={estilos.seccion} id="galeria">
      <div className="contenedor">
        <small className={estilos.eyebrow}>Galería</small>
        <h2 className={estilos.titulo}>Hecho en clase</h2>
      </div>

      <div className={estilos.cintas}>
        <Cinta fotos={hechoEnClaseArriba} />
        <Cinta fotos={hechoEnClaseAbajo} haciaLaDerecha />
      </div>
    </section>
  );
}
