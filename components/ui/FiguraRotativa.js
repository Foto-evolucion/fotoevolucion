"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import estilos from "./FiguraRotativa.module.css";

/**
 * Figura que alterna entre varias fotos con un fundido.
 *
 * Se usa en los bloques de formación, para mostrar trabajos reales de la
 * cursada en lugar de una única foto de contexto.
 *
 * Decisiones que importan:
 *
 * - Cada bloque arranca con un desfase distinto (`demoraInicio`). Si
 *   todos cambiaran a la vez, la página entera parpadearía; escalonados,
 *   el movimiento se percibe como algo vivo y no como un defecto.
 *
 * - En el DOM viven solo tres fotos: la visible, la anterior y la
 *   siguiente. `loading="lazy"` no alcanzaba: como todas se apilan en el
 *   mismo lugar y ese lugar está a la vista, el navegador las considera
 *   visibles y las descarga todas de entrada, sin importar cuántas sean.
 *   Montando una ventana de tres, el costo no crece aunque el conjunto
 *   tenga doce fotos, y la siguiente siempre está lista antes de que le
 *   toque.
 *
 * - La rotación se detiene al pasar el mouse, cuando la pestaña deja de
 *   estar visible, y cuando el sistema pide menos movimiento.
 *
 * - Los puntos para navegar están SIEMPRE visibles, no en hover: son la
 *   única señal de que hay más de una foto, y en un celular el hover no
 *   existe. Van como hermanos del marco de la imagen y no adentro,
 *   porque ese marco recorta con `overflow` y se los comería.
 */
export default function FiguraRotativa({
  fotos,
  segundos = 3.5,
  demoraInicio = 0,
  proporcion = "4 / 5",
  sizes = "(max-width: 64rem) 100vw, 45vw",
  /* Solo para el encabezado de una página, donde la primera foto suele
     ser el elemento más grande que se pinta y conviene adelantarla. */
  prioritaria = false,
}) {
  const disponibles = fotos.filter((foto) => foto.src);
  const rota = disponibles.length > 1;

  const [activa, setActiva] = useState(0);
  const [pausado, setPausado] = useState(false);
  const temporizador = useRef(null);
  const arranque = useRef(null);

  useEffect(() => {
    if (!rota || pausado) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const avanzar = () =>
      setActiva((previo) => (previo + 1) % disponibles.length);

    const iniciar = () => {
      temporizador.current = setInterval(avanzar, segundos * 1000);
    };

    // El desfase evita que todos los bloques cambien en el mismo instante.
    arranque.current = setTimeout(iniciar, demoraInicio);

    const alCambiarVisibilidad = () => {
      clearInterval(temporizador.current);
      if (!document.hidden) iniciar();
    };

    document.addEventListener("visibilitychange", alCambiarVisibilidad);

    return () => {
      clearTimeout(arranque.current);
      clearInterval(temporizador.current);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
  }, [rota, pausado, segundos, demoraInicio, disponibles.length]);

  if (!disponibles.length) return null;

  /* Ventana de tres: la anterior sigue montada mientras dura el fundido
     de salida, y la siguiente ya está descargada para cuando entre. */
  const total = disponibles.length;
  const aMontar = [...new Set([(activa - 1 + total) % total, activa, (activa + 1) % total])];

  const pausar = () => setPausado(true);
  const reanudar = () => setPausado(false);

  return (
    <div className={estilos.contenedor}>
    <div
      className={estilos.marco}
      style={{ aspectRatio: proporcion }}
      onMouseEnter={pausar}
      onMouseLeave={reanudar}
    >
      {aMontar.map((indice) => {
        const foto = disponibles[indice];
        const esVisible = indice === activa;

        return (
          <Image
            key={foto.clave}
            src={foto.src}
            /* Solo la visible se anuncia: las demás son la misma idea
               repetida y saturarían a un lector de pantalla. */
            alt={esVisible ? foto.alt : ""}
            aria-hidden={esVisible ? undefined : "true"}
            width={foto.ancho}
            height={foto.alto}
            sizes={sizes}
            priority={prioritaria && indice === 0}
            className={`${estilos.imagen} ${esVisible ? estilos.activa : ""}`}
          />
        );
      })}
    </div>

      {rota && (
        <div
          className={estilos.puntos}
          onMouseEnter={pausar}
          onMouseLeave={reanudar}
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
    </div>
  );
}
