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
 * El relevo se detiene cuando alguien toca un puntito: a partir de ahí
 * manda la persona, no el reloj. Volver a arrancarlo solo sería pelearle
 * a quien está mirando una foto.
 */

/* Cuánto dura cada foto en pantalla. */
const RELEVO = 5000;

export default function FotosCurso({
  claves,
  promo,
  sombra = false,
  prioritaria = false,
}) {
  const [actual, setActual] = useState(0);
  const [automatico, setAutomatico] = useState(true);
  const reloj = useRef(null);

  const fotos = claves.map((clave) => imagen(clave));
  const total = fotos.length;

  const elegir = useCallback((i) => {
    setActual(i);
    setAutomatico(false);
  }, []);

  useEffect(() => {
    if (!automatico || total < 2) return;
    reloj.current = setInterval(
      () => setActual((i) => (i + 1) % total),
      RELEVO
    );
    return () => clearInterval(reloj.current);
  }, [automatico, total]);

  /* Con una sola foto no hay nada que relevar: va sola, sin puntitos. */
  const hayRelevo = total > 1;

  return (
    <div className={`${estilos.marco} ${sombra ? estilos.conSombra : ""}`}>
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
            sizes="(max-width: 60rem) 100vw, 34vw"
            priority={prioritaria && i === 0}
          />
        )
      )}

      {promo && <b className={estilos.promo}>{promo}</b>}

      {hayRelevo && (
        <div className={estilos.puntos}>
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
      )}
    </div>
  );
}
