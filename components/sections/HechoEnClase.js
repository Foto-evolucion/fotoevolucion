import Image from "next/image";
import {
  hechoEnClaseArriba,
  hechoEnClaseAbajo,
} from "@/content/hecho-en-clase";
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
              {/* Sin carga diferida, y a propósito: son veintiocho
                  imágenes en movimiento continuo. Diferirlas deja
                  casillas vacías que se llenan de golpe cuando ya
                  entraron en pantalla, que es justo lo que se ve.

                  Lo que sí hace falta es decir cuánto miden: la pieza es
                  un cuadrado de `clamp(130px, 17vw, 480px)` y antes se
                  bajaba el archivo entero —hasta 149 KB de 1000 px— para
                  dibujarlo a 130 en un teléfono.

                  Y `fetchPriority="low"`, que no es decoración.

                  React 19 precarga solo cada imagen que se renderiza en
                  el servidor sin diferir: emite un `<link rel="preload">`
                  por cada una. Con las catorce de las dos cintas, la
                  portada arrancaba pidiendo 383 KB de fotos que están
                  bien abajo —medido a 640 px de ancho— y los pedía con la
                  misma prioridad que la foto del encabezado, que pesa 70.
                  O sea cinco veces el peso de lo único que importa en la
                  primera pantalla, compitiéndole el ancho de banda.

                  `fetchPriority="low"` es la única salida que no obliga a
                  elegir: React saltea el preload cuando lo ve —está en
                  su propia condición, junto a `loading="lazy"`— pero las
                  imágenes se siguen pidiendo igual, sin diferir, así que
                  las casillas no quedan vacías. El visor de la galería ya
                  usaba este mismo par en `MosaicoGaleria`. */}
              <Image
                src={`/images/hecho-en-clase/${foto.archivo}`}
                alt={tanda === 0 ? foto.alt : ""}
                fill
                sizes="clamp(130px, 17vw, 480px)"
                fetchPriority="low"
                loading="eager"
                style={{ objectPosition: foto.encuadre }}
              />
              <figcaption>{foto.rotulo}</figcaption>
            </figure>
          )),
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
