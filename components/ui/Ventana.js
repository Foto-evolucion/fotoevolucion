"use client";

import { useEffect, useRef } from "react";
import estilos from "./Ventana.module.css";

/**
 * Una ventana que se abre encima de todo: la foto ampliada de una
 * reseña, o la reseña entera.
 *
 * Usa el `<dialog>` del navegador en lugar de armarla a mano. El
 * elemento ya trae el foco atrapado adentro, el cierre con Escape y la
 * capa de fondo, así que no hace falta reimplementar nada de eso ni
 * sumar una dependencia.
 */
export default function Ventana({ etiqueta, alCerrar, children }) {
  const dialogoRef = useRef(null);

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;

    dialogo.showModal();

    /* El `<dialog>` cierra solo con Escape; esto le avisa a quien lo
       abrió para que deje de pedir que esté abierto. */
    const alCancelar = (evento) => {
      evento.preventDefault();
      alCerrar();
    };
    dialogo.addEventListener("cancel", alCancelar);

    /* Mientras está abierta, la página de atrás no se desplaza. */
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      dialogo.removeEventListener("cancel", alCancelar);
      document.body.style.overflow = overflowPrevio;
    };
  }, [alCerrar]);

  return (
    <dialog
      ref={dialogoRef}
      className={estilos.ventana}
      aria-label={etiqueta}
      /* Tocar la capa de fondo cierra. El contenido va adentro de un
         envoltorio propio, así que un clic sobre él no llega acá. */
      onClick={(evento) => {
        if (evento.target === dialogoRef.current) alCerrar();
      }}
    >
      <button
        type="button"
        className={estilos.cerrar}
        onClick={alCerrar}
        aria-label="Cerrar"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className={estilos.contenido}>{children}</div>
    </dialog>
  );
}
