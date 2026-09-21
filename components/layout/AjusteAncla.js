"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Deja la página parada en el lugar correcto cuando se llega a algo por
 * su enlace con almohadilla.
 *
 * Entrando de cero el salto lo resuelve el navegador y respeta el tope de
 * anclaje que cada destino declara en su CSS —el que lo despega de la
 * barra fija—. Pero navegando dentro del sitio lo resuelve el router, que
 * hace su propia cuenta: medido, dejaba la ficha 76px más arriba de lo
 * debido, con la barra encima del borde superior.
 *
 * Esto rehace el salto una vez, ya con todo acomodado. `scrollIntoView`
 * sí respeta el tope declarado, así que no hay ningún número acá: el
 * cuánto lo sigue diciendo el CSS del destino.
 *
 * Los dos cuadros de espera son porque el primero corre antes de que el
 * navegador dibuje: medir ahí sería medir la página a medio armar.
 *
 * Vive en el armazón del sitio, que no se vuelve a montar al cambiar de
 * página; por eso mira la ruta: cada vez que cambia, vuelve a revisar si
 * se llegó a un destino con almohadilla.
 */
export default function AjusteAncla() {
  const ruta = usePathname();

  useEffect(() => {
    const buscado = decodeURIComponent(window.location.hash.slice(1));
    if (!buscado) return;

    const destino = document.getElementById(buscado);
    if (!destino) return;

    let segundo;
    const primero = requestAnimationFrame(() => {
      segundo = requestAnimationFrame(() => {
        destino.scrollIntoView({ block: "start", behavior: "auto" });
      });
    });

    return () => {
      cancelAnimationFrame(primero);
      cancelAnimationFrame(segundo);
    };
  }, [ruta]);

  return null;
}
