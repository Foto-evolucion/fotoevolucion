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
 * - Solo la primera foto se carga de entrada; las demás quedan en lazy.
 *   Son bloques que están más abajo del hero y no vale la pena que
 *   compitan por ancho de banda al abrir la página.
 *
 * - La rotación se detiene al pasar el mouse, cuando la pestaña deja de
 *   estar visible, y cuando el sistema pide menos movimiento.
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

  return (
    <div
      className={estilos.marco}
      style={{ aspectRatio: proporcion }}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      {disponibles.map((foto, indice) => (
        <Image
          key={foto.clave}
          src={foto.src}
          /* Solo la visible se anuncia: las demás son la misma idea
             repetida y saturarían a un lector de pantalla. */
          alt={indice === 0 ? foto.alt : ""}
          aria-hidden={indice === 0 ? undefined : "true"}
          width={foto.ancho}
          height={foto.alto}
          sizes={sizes}
          priority={prioritaria && indice === 0}
          loading={indice === 0 ? undefined : "lazy"}
          className={`${estilos.imagen} ${indice === activa ? estilos.activa : ""}`}
        />
      ))}
    </div>
  );
}
