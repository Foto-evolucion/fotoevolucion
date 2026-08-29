"use client";

import { useEffect, useState } from "react";
import { IconoFlecha } from "@/components/ui/Iconos";
import estilos from "./VolverArriba.module.css";

/**
 * Botón para volver al principio de la página.
 *
 * Se ubica justo encima del de WhatsApp, en la misma esquina, para que se
 * lean como un par. No comparte su color: si los dos fueran celestes
 * competirían, y el de WhatsApp es el que tiene que ganar.
 *
 * Aparece recién después de bajar una pantalla completa, que es cuando
 * volver arriba empieza a tener sentido. Antes de eso solo taparía
 * contenido sin resolver nada.
 *
 * Si el sistema pide menos movimiento, el salto es instantáneo: un scroll
 * animado de varias pantallas es justo lo que molesta a quien activó esa
 * preferencia.
 */
export default function VolverArriba() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alScrollear = () => {
      setVisible(window.scrollY > window.innerHeight);
    };

    alScrollear();
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  const subir = () => {
    const reducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({ top: 0, behavior: reducido ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`${estilos.boton} ${visible ? estilos.visible : ""}`}
      onClick={subir}
      aria-label="Volver al principio de la página"
      title="Volver arriba"
      /* `inert` en vez de tabIndex + aria-hidden.

         Al tocar el botón la página sube, el botón se oculta y le
         poníamos aria-hidden mientras todavía tenía el foco. El
         navegador avisa por consola, y con razón: esconder de las
         tecnologías de asistencia un elemento enfocado deja a la
         persona sin saber dónde quedó parada.

         `inert` lo saca del árbol de accesibilidad, impide el foco y
         además suelta el que ya tenía, todo junto. El foco vuelve al
         documento, que es lo que uno espera después de saltar al
         principio de la página. */
      inert={!visible}
    >
      <IconoFlecha className={estilos.flecha} />
    </button>
  );
}
