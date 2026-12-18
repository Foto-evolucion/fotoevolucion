"use client";

import { useEffect, useRef } from "react";
import estilos from "./Contador.module.css";

/**
 * La cifra sube como el rodillo de un contador mecánico.
 *
 * No es un número que se incrementa con un temporizador: es una columna
 * con todos los valores, uno debajo del otro, dentro de una ventana de
 * un renglón de alto. La animación mueve la columna de una sola vez y el
 * navegador la resuelve en el compositor, así que no hay un repintado
 * por cuadro ni la cifra tiembla mientras cuenta.
 *
 * Arranca cuando la cifra entra en pantalla y una sola vez. Si la
 * persona pidió menos movimiento, aparece directamente en su valor
 * final.
 *
 * hasta  el número que se muestra al final
 * desde  dónde empieza el rodillo (0 por defecto)
 * paso   de cuánto en cuánto van los valores intermedios
 * prefijo  texto fijo delante, que no se anima ("+ ")
 */
export default function Contador({ hasta, desde = 0, paso = 1, prefijo = "" }) {
  const columnaRef = useRef(null);
  const ventanaRef = useRef(null);

  const valores = [];
  for (let v = desde; v <= hasta; v += paso) valores.push(v);
  /* El último tiene que ser exactamente `hasta`, aunque el paso no
     divida justo: si no, el rodillo frena en otro número. */
  if (valores[valores.length - 1] !== hasta) valores.push(hasta);

  useEffect(() => {
    const columna = columnaRef.current;
    const ventana = ventanaRef.current;
    if (!columna || !ventana) return;

    /* El desplazamiento se mide en la misma unidad que la altura de cada
       renglón, así que no depende del tamaño de letra que termine
       teniendo la cifra. */
    const final = `translateY(${-(valores.length - 1) * 1.08}em)`;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      columna.style.transition = "none";
      columna.style.transform = final;
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          /* Un respiro antes de arrancar: si sube apenas asoma, la
             persona se pierde el movimiento. */
          setTimeout(() => {
            columna.style.transform = final;
          }, 300);
          observador.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    /* Se observa la VENTANA, no la columna.
       La columna es la tira entera de números: con treinta y pico de
       valores mide varios miles de píxeles de alto, así que nunca llega
       a tener el 40% dentro de la pantalla y la animación no arrancaba
       jamás. La ventana, en cambio, mide un renglón: que esté a la
       vista es exactamente lo que queremos saber. */
    observador.observe(ventana);
    return () => observador.disconnect();
  }, [valores.length]);

  return (
    <b className={estilos.cifra}>
      {/* El valor final, para lectores de pantalla: el rodillo entero
          leído en voz alta sería una ristra de números sin sentido. */}
      <span className="solo-lectores">
        {prefijo}
        {hasta}
      </span>

      {/* El prefijo va dentro de cada renglón del rodillo y no en una
          caja aparte al lado: dos cajas separadas se parten en dos
          líneas apenas el contenedor aprieta, y el signo termina
          flotando encima del número. Como es texto fijo, mientras el
          rodillo gira se ve quieto igual. */}
      <span
        className={estilos.ventana}
        ref={ventanaRef}
        aria-hidden="true"
        style={{ width: `${prefijo.length + String(hasta).length}ch` }}
      >
        <span className={estilos.columna} ref={columnaRef}>
          {valores.map((v) => (
            <em key={v}>
              {prefijo}
              {v}
            </em>
          ))}
        </span>
      </span>
    </b>
  );
}
