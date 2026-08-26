"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import estilos from "./FondoHero.module.css";

/**
 * Fondo del hero: una imagen fija, o varias que rotan con fundido.
 *
 * Es el único trozo interactivo del hero. El titular, la bajada y los
 * botones quedan en el servidor como HTML estático, así que el texto se
 * pinta enseguida y no depende de que cargue este componente.
 *
 * Decisiones que importan:
 *
 * - Solo la primera imagen lleva `priority`: es el LCP de la página. Si
 *   todas compitieran por ancho de banda al inicio, la primera tardaría
 *   más en aparecer y el LCP empeoraría. Las demás cargan en diferido,
 *   cuando ya no molestan.
 *
 * - El fundido es sobre `opacity`, que el navegador resuelve en el
 *   compositor sin recalcular layout. Es la transición más barata que hay.
 *
 * - La rotación se detiene si la pestaña deja de estar visible, para no
 *   gastar batería animando algo que nadie está mirando.
 *
 * - Con `prefers-reduced-motion` no rota: se queda en la primera imagen.
 *   Los indicadores siguen funcionando para cambiarla a mano.
 *
 * - Los indicadores se renderizan FUERA del div de fondo. Ese div tiene
 *   z-index 0 y crea un contexto de apilamiento propio, así que el bloque
 *   de texto del hero —que tiene z-index 1 y ocupa todo el ancho— quedaba
 *   por encima de ellos y se comía los clics. Como hermanos, con un
 *   z-index mayor, quedan realmente arriba.
 */
export default function FondoHero({ fotos, segundos = 6 }) {
  const disponibles = fotos.filter((foto) => foto.src);
  const rota = disponibles.length > 1;

  const [activa, setActiva] = useState(0);
  const [pausado, setPausado] = useState(false);
  const temporizador = useRef(null);

  useEffect(() => {
    if (!rota || pausado) return;

    const reducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducido) return;

    const avanzar = () => {
      setActiva((previo) => (previo + 1) % disponibles.length);
    };

    temporizador.current = setInterval(avanzar, segundos * 1000);

    // Si la pestaña pasa a segundo plano, no tiene sentido seguir rotando.
    const alCambiarVisibilidad = () => {
      if (document.hidden) {
        clearInterval(temporizador.current);
      } else {
        clearInterval(temporizador.current);
        temporizador.current = setInterval(avanzar, segundos * 1000);
      }
    };

    document.addEventListener("visibilitychange", alCambiarVisibilidad);

    return () => {
      clearInterval(temporizador.current);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
  }, [rota, pausado, segundos, disponibles.length]);

  // Sin fotos cargadas todavía: el degradado sostiene el hero solo.
  if (disponibles.length === 0) {
    return (
      <div className={estilos.fondo}>
        <div className={estilos.sinFoto} aria-hidden="true">
          <span className={estilos.marca}>heroHome</span>
        </div>
        <div className={estilos.velo} aria-hidden="true" />
      </div>
    );
  }

  return (
    <>
      <div className={estilos.fondo}>
        {/* Decorativo: el contenido lo aporta el titular, no la foto.
            Por eso alt vacío y aria-hidden en todo el bloque. */}
        <div className={estilos.capas} aria-hidden="true">
          {disponibles.map((foto, indice) => (
            <div
              key={foto.clave}
              className={`${estilos.capa} ${indice === activa ? estilos.activa : ""}`}
            >
              <Image
                src={foto.src}
                alt=""
                fill
                quality={82}
                sizes="100vw"
                priority={indice === 0}
                loading={indice === 0 ? undefined : "lazy"}
                className={estilos.imagen}
              />
            </div>
          ))}
        </div>

        <div className={estilos.velo} aria-hidden="true" />
      </div>

      {rota && (
        <div
          className={estilos.indicadores}
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          {disponibles.map((foto, indice) => (
            <button
              key={foto.clave}
              type="button"
              className={`${estilos.punto} ${indice === activa ? estilos.puntoActivo : ""}`}
              onClick={() => setActiva(indice)}
              aria-label={`Ver imagen ${indice + 1} de ${disponibles.length}`}
              aria-current={indice === activa ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </>
  );
}
