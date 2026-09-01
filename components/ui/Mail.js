"use client";

import { useEffect, useState } from "react";
import estilos from "./Mail.module.css";

/**
 * Dirección de correo que no queda escrita en la página.
 *
 * Los cosechadores de direcciones leen el código fuente y buscan el
 * patrón `algo@algo.algo`. Acá ese patrón no existe en ningún lado:
 *
 *   - El usuario y el dominio llegan como dos props separadas. Nunca se
 *     juntan en el servidor, porque cualquier prop de un componente
 *     cliente termina copiada en el payload que Next incrusta en el
 *     HTML: pasar la dirección entera la filtraría igual.
 *   - La arroba la dibuja el CSS, así que entre las dos partes no hay
 *     nada que un patrón pueda enganchar.
 *   - El `mailto:` se arma recién en el navegador, después de montar.
 *     Un bot que no ejecuta JavaScript —que son casi todos— recibe una
 *     página sin enlace y sin dirección.
 *
 * Sin JavaScript la dirección igual se lee y se puede anotar a mano: se
 * ve completa, solo que no es un enlace. Es el modo degradado correcto,
 * porque la alternativa sería no mostrar el contacto.
 */
export default function Mail({ usuario, dominio, className = "", children }) {
  /* Arranca en false también en el navegador, así el primer dibujo
     coincide con el del servidor y la hidratación no se queja. */
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  const direccion = (
    <span className={estilos.direccion}>
      <span>{usuario}</span>
      <span className={estilos.dominio}>{dominio}</span>
    </span>
  );

  if (!montado) {
    return (
      <span className={className}>
        {children}
        {direccion}
      </span>
    );
  }

  return (
    <a className={className} href={`mailto:${usuario}@${dominio}`}>
      {children}
      {direccion}
    </a>
  );
}
