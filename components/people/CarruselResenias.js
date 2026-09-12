"use client";

import { useRef, useState } from "react";
import Resenia from "./Resenia";
import Calificacion from "./Calificacion";
import { IconoFlecha } from "@/components/ui/Iconos";
import { USAR_BOCETO } from "@/content/reviews";
import estilos from "./CarruselResenias.module.css";

/**
 * Carrusel de reseñas.
 *
 * Usa scroll-snap nativo en vez de una librería: el arrastre táctil, la
 * rueda del mouse y el teclado ya funcionan solos, y no suma los ~25 KB
 * que costaría un Swiper o un Embla para hacer lo mismo.
 *
 * Las flechas desplazan de a una tarjeta. En mobile la tira ya se arrastra
 * con el dedo, así que ahí las flechas se ocultan.
 *
 * La barra con la calificación y las flechas va ARRIBA de las tarjetas, no
 * abajo. El 4,9 sobre 153 opiniones es el dato más fuerte de la sección y
 * tiene que leerse antes que los testimonios, que son su desarrollo. De
 * paso ordena el recorrido: primero el respaldo, después las voces.
 *
 * Va primero en el marcado y no movida con `order` en el CSS: así el
 * teclado y los lectores de pantalla recorren lo mismo que se ve, y las
 * flechas quedan al alcance sin tabular antes por las seis tarjetas.
 *
 * Cuál reseña está desplegada se lleva acá y no dentro de cada tarjeta:
 * es lo que permite que abrir una cierre la anterior. Con el estado
 * repartido en las tarjetas cada una solo sabe de sí misma, y se podían
 * terminar abriendo las seis a la vez.
 */
export default function CarruselResenias({ reseñas }) {
  const pistaRef = useRef(null);
  const [alInicio, setAlInicio] = useState(true);
  const [alFinal, setAlFinal] = useState(false);

  /* La reseña desplegada, por id. En null no hay ninguna abierta. */
  const [abierta, setAbierta] = useState(null);

  const revisarBordes = () => {
    const pista = pistaRef.current;
    if (!pista) return;
    const margen = 8;
    setAlInicio(pista.scrollLeft <= margen);
    setAlFinal(
      pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - margen
    );
  };

  const mover = (direccion) => {
    const pista = pistaRef.current;
    if (!pista) return;
    const tarjeta = pista.querySelector("li");
    const paso = tarjeta ? tarjeta.offsetWidth + 20 : pista.clientWidth * 0.8;
    pista.scrollBy({ left: paso * direccion, behavior: "smooth" });
  };

  return (
    <div className={estilos.bloque}>
      {/* Aviso de vista previa. Desaparece solo al poner USAR_BOCETO en
          false, cuando estén cargadas las reseñas definitivas. */}
      {USAR_BOCETO && (
        <p className={estilos.avisoBoceto}>
          Vista previa — estas reseñas son de ejemplo, todavía no son las
          reales de Google
        </p>
      )}

      <div className={estilos.barra}>
        <Calificacion />

        <div className={estilos.controles}>
          <button
            type="button"
            className={estilos.flecha}
            onClick={() => mover(-1)}
            disabled={alInicio}
            aria-label="Reseñas anteriores"
          >
            <IconoFlecha className={estilos.izquierda} />
          </button>
          <button
            type="button"
            className={estilos.flecha}
            onClick={() => mover(1)}
            disabled={alFinal}
            aria-label="Reseñas siguientes"
          >
            <IconoFlecha />
          </button>
        </div>
      </div>

      <ul
        ref={pistaRef}
        className={estilos.pista}
        onScroll={revisarBordes}
        tabIndex={0}
        aria-label="Reseñas de alumnos"
      >
        {reseñas.map((resenia) => {
          const id = `${resenia.autor}-${resenia.fecha}`;

          return (
            <li key={id} className={estilos.item}>
              <Resenia
                resenia={resenia}
                abierta={abierta === id}
                onAlternar={() =>
                  setAbierta((previa) => (previa === id ? null : id))
                }
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
