"use client";

import { useEffect, useRef, useState } from "react";
import estilos from "./Reveal.module.css";

/**
 * Aparición suave al entrar en pantalla.
 *
 * Un IntersectionObserver por instancia, que se desconecta apenas
 * dispara: no queda nada escuchando el scroll. Reemplaza a las
 * librerías de animación, que habrían sumado ~40 KB para hacer esto.
 *
 * Con prefers-reduced-motion el contenido aparece directamente visible;
 * el CSS anula la transición y el elemento nunca se oculta.
 */
export default function Reveal({
  children,
  demora = 0,
  as: Etiqueta = "div",
  className = "",
  /* Todo lo demás baja al elemento. Sin esto, atributos como data-*
     se perdían en silencio: el CSS que dependía de ellos nunca aplicaba
     y el layout colapsaba sin ningún error visible. */
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [sinAnimacion, setSinAnimacion] = useState(false);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;

    // Si el navegador no lo soporta, se muestra sin animar.
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    /* Si adentro está el destino del enlace con el que llegaron, aparece
       ya puesto, sin animar.

       Animarlo lo corre unos píxeles hacia abajo justo mientras el
       navegador calcula dónde frenar, así que el ancla terminaba más
       arriba de lo debido: la barra fija le quedaba casi encima. Cuánto,
       dependía de la demora de cada pieza, así que el error cambiaba de
       una a otra. */
    const buscado = decodeURIComponent(window.location.hash.slice(1));
    const destino = buscado && document.getElementById(buscado);
    if (destino && (nodo === destino || nodo.contains(destino))) {
      setVisible(true);
      setSinAnimacion(true);
      return;
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  return (
    <Etiqueta
      ref={ref}
      className={`${estilos.reveal} ${visible ? estilos.visible : ""} ${
        sinAnimacion ? estilos.sinAnimacion : ""
      } ${className}`}
      style={demora ? { transitionDelay: `${demora}ms` } : undefined}
      {...props}
    >
      {children}
    </Etiqueta>
  );
}
