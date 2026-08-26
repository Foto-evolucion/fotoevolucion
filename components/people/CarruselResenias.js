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
 */
export default function CarruselResenias({ reseñas }) {
  const pistaRef = useRef(null);
  const [alInicio, setAlInicio] = useState(true);
  const [alFinal, setAlFinal] = useState(false);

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

      <ul
        ref={pistaRef}
        className={estilos.pista}
        onScroll={revisarBordes}
        tabIndex={0}
        aria-label="Reseñas de alumnos"
      >
        {reseñas.map((resenia) => (
          <li key={`${resenia.autor}-${resenia.fecha}`} className={estilos.item}>
            <Resenia resenia={resenia} />
          </li>
        ))}
      </ul>

      <div className={estilos.pie}>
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
    </div>
  );
}
