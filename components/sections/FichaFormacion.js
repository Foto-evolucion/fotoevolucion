"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import estilos from "./FichaFormacion.module.css";

/**
 * La tarjeta de una formación en /cursos: las fotos a un lado y el
 * texto al otro, dentro de un panel redondeado.
 *
 * Las fotos se cruzan solas cada cuatro segundos. Los puntitos de abajo
 * dicen en cuál va y permiten saltar a una; al tocar uno, la cuenta
 * vuelve a empezar para que no cambie justo después.
 *
 * Con una sola foto no hay nada que pasar: no se dibujan los puntitos
 * ni se arranca ningún temporizador.
 *
 * `invertida` pone el texto a la izquierda y las fotos a la derecha,
 * que es como alterna el diseño.
 */

/** Cada cuánto cambia la foto. */
const PAUSA = 4000;

export default function FichaFormacion({
  eyebrow,
  duracion,
  titulo,
  texto,
  puntos,
  fotos,
  enlace,
  etiquetaEnlace,
  invertida = false,
  id,
}) {
  const [actual, setActual] = useState(0);
  /* Se reinicia el temporizador cambiando esto: el efecto depende de
     ello, así que vuelve a arrancar la cuenta desde cero. */
  const [reinicio, setReinicio] = useState(0);
  const total = fotos.length;

  useEffect(() => {
    if (total < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reloj = setInterval(() => {
      setActual((i) => (i + 1) % total);
    }, PAUSA);
    return () => clearInterval(reloj);
  }, [total, reinicio]);

  return (
    <section className={estilos.seccion} id={id}>
      <div className={`${estilos.panel} ${invertida ? estilos.invertida : ""}`}>
        <div className={estilos.fotos}>
          <div className={estilos.marco}>
            {fotos.map((foto, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                className={i === actual ? estilos.visible : undefined}
                loading={i === 0 ? undefined : "lazy"}
              />
            ))}
          </div>

          {total > 1 && (
            <div className={estilos.puntos} role="group" aria-label="Fotos del curso">
              {fotos.map((foto, i) => (
                <button
                  key={foto.src}
                  type="button"
                  aria-label={`Foto ${i + 1}`}
                  aria-current={i === actual ? "true" : undefined}
                  onClick={() => {
                    setActual(i);
                    setReinicio((n) => n + 1);
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className={estilos.texto}>
          <p className={estilos.nivel}>
            <span>{eyebrow}</span> · <b>{duracion}</b>
          </p>
          <h2>{titulo}</h2>
          <p className={estilos.resumen}>{texto}</p>
          <ul className={estilos.puntosLista}>
            {puntos.map((punto) => (
              <li key={punto}>{punto}</li>
            ))}
          </ul>
          <Link className={estilos.boton} href={enlace}>
            {etiquetaEnlace}
          </Link>
        </div>
      </div>
    </section>
  );
}
