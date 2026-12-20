"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Placeholder from "@/components/ui/Placeholder";
import { imagen } from "@/content/imagenes";
import estilos from "./FotosCurso.module.css";

/**
 * Las fotos que encabezan la ficha de un curso.
 *
 * Se turnan solas, con un fundido, y abajo quedan los puntitos para
 * elegir una. El que está en pantalla se estira, así se ve cuál es sin
 * tener que contarlos.
 *
 * Al tocar un puntito el relevo vuelve a empezar, que es lo que hace el
 * diseño: la foto elegida se queda el turno entero en vez de heredar lo
 * que quedaba del anterior.
 */

/* Cuánto dura cada foto en pantalla. Es el del diseño. */
const RELEVO = 4000;

export default function FotosCurso({
  claves,
  promo,
  prioritaria = false,
  /* Las medidas del marco las pone quien lo usa: el encabezado de una
     ficha, la tarjeta de un año de la carrera y el panel de /cursos lo
     quieren de distinto alto y con distinto radio. */
  className = "",
  sizes = "(max-width: 60rem) 100vw, 34vw",
  /* Qué dice un lector de pantalla del grupo de puntitos. */
  etiqueta = "Fotos del curso",
  /* Dónde van los puntitos. Encima de la foto en las fichas de curso;
     debajo, como una fila aparte, en /cursos y en /carrera. Es como lo
     resuelve el diseño en cada lugar. */
  puntosFuera = false,
  /* Los puntitos no miden lo mismo en todas partes: en las tarjetas de
     /carrera son más chicos y llevan sombra. */
  clasePuntos = "",
}) {
  const [actual, setActual] = useState(0);
  /* Cuándo arrancó el turno actual. Cambiarlo reinicia el relevo. */
  const [desde, setDesde] = useState(0);
  const reloj = useRef(null);

  const fotos = claves.map((clave) => imagen(clave));
  const total = fotos.length;

  /* Al elegir una foto el relevo vuelve a empezar, como en el diseño:
     así la elegida se queda los cuatro segundos enteros y no el resto
     de un turno que ya estaba corriendo. */
  const elegir = useCallback((i) => {
    setActual(i);
    setDesde(Date.now());
  }, []);

  useEffect(() => {
    if (total < 2) return;
    reloj.current = setInterval(
      () => setActual((i) => (i + 1) % total),
      RELEVO
    );
    return () => clearInterval(reloj.current);
  }, [desde, total]);

  /* Con una sola foto no hay nada que relevar: va sola, sin puntitos. */
  const hayRelevo = total > 1;

  const puntitos = (
    <div
      className={`${estilos.puntos} ${clasePuntos}`}
      role="group"
      aria-label={etiqueta}
    >
      {fotos.map((foto, i) => (
        <button
          key={foto.clave}
          type="button"
          onClick={() => elegir(i)}
          aria-current={i === actual ? "true" : undefined}
          aria-label={`Foto ${i + 1}`}
        />
      ))}
    </div>
  );

  const marco = (
    <div className={`${estilos.marco} ${className}`}>
      {fotos.map((foto, i) =>
        foto.pendiente ? (
          <div
            key={foto.clave}
            className={`${estilos.hueco} ${i === actual ? estilos.visible : ""}`}
          >
            <Placeholder
              descripcion={foto.alt}
              clave={foto.clave}
              ancho={foto.ancho}
              alto={foto.alto}
              nota={foto.nota}
            />
          </div>
        ) : (
          <Image
            key={foto.clave}
            className={i === actual ? estilos.visible : ""}
            src={foto.src}
            alt={foto.alt}
            width={foto.ancho}
            height={foto.alto}
            sizes={sizes}
            priority={prioritaria && i === 0}
          />
        )
      )}

      {promo && <b className={estilos.promo}>{promo}</b>}

      {hayRelevo && !puntosFuera && puntitos}
    </div>
  );

  if (!puntosFuera) return marco;

  return (
    <>
      {marco}
      {hayRelevo && puntitos}
    </>
  );
}
