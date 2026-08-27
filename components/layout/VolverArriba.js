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
      /* Con el botón oculto no debe recibir foco al tabular. */
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : "true"}
    >
      <IconoFlecha className={estilos.flecha} />
    </button>
  );
}
