"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navegacion, esRutaActiva } from "@/content/navigation";
import Logo from "./Logo";
import MenuMobile from "./MenuMobile";
import usarBarraClara from "./usarBarraClara";
import estilos from "./Navbar.module.css";

export default function Navbar() {
  const ruta = usePathname();

  /* La barra no elige su tono por la ruta sino por lo que tiene debajo
     en ese momento: hay páginas que alternan franjas oscuras y claras, y
     a mitad de scroll el vidrio oscuro deja de leerse. El hook mide el
     brillo del fondo; la ruta solo le da el valor de arranque. */
  const [claro, cabecera] = usarBarraClara(ruta);

  /* El estado del menú vive acá y no dentro de MenuMobile porque la barra
     también necesita saberlo: con el panel abierto se aparta, en vez de
     quedar debajo de la capa oscura viéndose sucia. */
  const [menuAbierto, setMenuAbierto] = useState(false);

  /* El último ítem —Contacto— va siempre en celeste y en negrita, esté o
     no activo: es el llamado a la acción de la barra. */
  const ultimo = navegacion.length - 1;

  return (
    <header
      ref={cabecera}
      className={[
        estilos.header,
        /* La portada lleva su propia píldora: ver Navbar.module.css. */
        ruta === "/" ? estilos.portada : "",
        claro ? estilos.claro : "",
        menuAbierto ? estilos.oculto : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className={estilos.barra} aria-label="Navegación principal">
        <Logo variante="horizontalClaro" alto={40} fluido prioritaria />

        <ul className={estilos.enlaces}>
          {navegacion.map(({ href, etiqueta }, i) => {
            const activo = esRutaActiva(href, ruta);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={[
                    estilos.enlace,
                    activo ? estilos.activo : "",
                    i === ultimo ? estilos.destacado : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={activo ? "page" : undefined}
                  /* El ítem activo se pone en negrita, y en negrita ocupa
                     más. Sin esto, la barra entera se corre un par de
                     píxeles al cambiar de página. El pseudoelemento repite
                     la etiqueta en el peso más grueso, invisible y sin
                     altura, y así reserva de antemano el ancho mayor. */
                  data-etiqueta={etiqueta}
                >
                  {etiqueta}
                </Link>
              </li>
            );
          })}
        </ul>

        <MenuMobile
          ruta={ruta}
          abierto={menuAbierto}
          setAbierto={setMenuAbierto}
          claro={claro}
        />
      </nav>
    </header>
  );
}
