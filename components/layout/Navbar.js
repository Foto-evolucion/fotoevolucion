"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navegacion, esRutaActiva } from "@/content/navigation";
import { linkWhatsApp, mensajes, mensajeDesde } from "@/lib/whatsapp";
import { IconoWhatsApp } from "@/components/ui/Iconos";
import Logo from "./Logo";
import MenuMobile from "./MenuMobile";
import estilos from "./Navbar.module.css";

export default function Navbar() {
  const ruta = usePathname();
  const [scrolleado, setScrolleado] = useState(false);

  /* El estado del menú vive acá y no dentro de MenuMobile porque la barra
     también necesita saberlo: con el panel abierto se aparta, en vez de
     quedar debajo de la capa oscura viéndose sucia. */
  const [menuAbierto, setMenuAbierto] = useState(false);

  // La barra pasa a fondo sólido apenas se scrollea, para que el texto
  // siga legible sobre el hero con imagen.
  useEffect(() => {
    const alScrollear = () => setScrolleado(window.scrollY > 24);
    alScrollear();
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  return (
    <header
      className={[
        estilos.header,
        scrolleado ? estilos.compacto : "",
        menuAbierto ? estilos.oculto : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className={estilos.barra} aria-label="Navegación principal">
        <Logo alto={34} prioritaria />

        <ul className={estilos.enlaces}>
          {navegacion.map(({ href, etiqueta }) => {
            const activo = esRutaActiva(href, ruta);
            return (
              <li key={href}>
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

        <div className={estilos.acciones}>
          {/* Dice solo "WhatsApp": el ícono ya explica de qué se trata, y
              "Consultar por WhatsApp" ocupaba 110px de más en una barra
              donde el espacio es lo que escasea. El texto completo queda
              en el hero y en las franjas, donde sí hay lugar. */}
          <a
            className={estilos.cta}
            href={linkWhatsApp(mensajeDesde(ruta, "barra"))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar por WhatsApp"
          >
            <IconoWhatsApp size={17} />
            <span className={estilos.ctaTexto}>WhatsApp</span>
          </a>
          <MenuMobile
            ruta={ruta}
            abierto={menuAbierto}
            setAbierto={setMenuAbierto}
          />
        </div>
      </nav>
    </header>
  );
}
