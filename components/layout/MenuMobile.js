"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { navegacion, esRutaActiva } from "@/content/navigation";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import { IconoMenu, IconoCerrar, IconoWhatsApp } from "@/components/ui/Iconos";
import estilos from "./MenuMobile.module.css";

/**
 * Menú mobile. No existía en ninguno de los bocetos: por debajo de
 * 1024px la navegación simplemente desaparecía.
 *
 * Incluye lo que un panel modal necesita para ser accesible: foco
 * atrapado dentro del panel, cierre con Escape, bloqueo del scroll de
 * fondo y devolución del foco al botón que lo abrió.
 */
export default function MenuMobile({ ruta, abierto, setAbierto }) {
  const panelRef = useRef(null);
  const botonRef = useRef(null);

  // Se cierra solo al navegar a otra ruta.
  useEffect(() => {
    setAbierto(false);
  }, [ruta, setAbierto]);

  useEffect(() => {
    if (!abierto) return;

    const anchoBarra = window.innerWidth - document.documentElement.clientWidth;
    const overflowPrevio = document.body.style.overflow;
    const paddingPrevio = document.body.style.paddingRight;

    // Compensa la barra de scroll para que el layout no salte al abrir.
    document.body.style.overflow = "hidden";
    if (anchoBarra > 0) document.body.style.paddingRight = `${anchoBarra}px`;

    const primerEnlace = panelRef.current?.querySelector("a, button");
    primerEnlace?.focus();

    const alTeclear = (evento) => {
      if (evento.key === "Escape") {
        setAbierto(false);
        return;
      }

      if (evento.key !== "Tab") return;

      // Ciclo de foco: el tabulador no se escapa del panel.
      const focusables = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusables?.length) return;

      const primero = focusables[0];
      const ultimo = focusables[focusables.length - 1];

      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener("keydown", alTeclear);

    return () => {
      document.removeEventListener("keydown", alTeclear);
      document.body.style.overflow = overflowPrevio;
      document.body.style.paddingRight = paddingPrevio;
      botonRef.current?.focus();
    };
  }, [abierto, setAbierto]);

  return (
    <>
      <button
        ref={botonRef}
        type="button"
        className={estilos.disparador}
        onClick={() => setAbierto(true)}
        aria-expanded={abierto}
        aria-controls="menu-mobile"
        aria-label="Abrir menú de navegación"
      >
        <IconoMenu />
      </button>

      <div
        className={`${estilos.capa} ${abierto ? estilos.visible : ""}`}
        onClick={() => setAbierto(false)}
        aria-hidden="true"
      />

      {/* Con el panel cerrado, `inert` lo saca del foco y de los lectores
          de pantalla. En React 19 es un booleano real, no una cadena. */}
      <div
        id="menu-mobile"
        ref={panelRef}
        className={`${estilos.panel} ${abierto ? estilos.visible : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navegación"
        inert={!abierto}
      >
        <div className={estilos.cabecera}>
          <span className={estilos.titulo}>Navegación</span>
          <button
            type="button"
            className={estilos.cerrar}
            onClick={() => setAbierto(false)}
            aria-label="Cerrar menú"
          >
            <IconoCerrar />
          </button>
        </div>

        <nav>
          <ul className={estilos.lista}>
            {navegacion.map(({ href, etiqueta }, indice) => {
              const activo = esRutaActiva(href, ruta);
              return (
                <li key={href} style={{ "--orden": indice }}>
                  <Link
                    href={href}
                    className={`${estilos.enlace} ${activo ? estilos.activo : ""}`}
                    aria-current={activo ? "page" : undefined}
                  >
                    {etiqueta}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          className={estilos.cta}
          href={linkWhatsApp(mensajes.general)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconoWhatsApp size={18} />
          Consultar por WhatsApp
        </a>
      </div>
    </>
  );
}
