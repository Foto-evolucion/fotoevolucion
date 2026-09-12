"use client";

import Figura from "@/components/ui/Figura";
import { imagen } from "@/content/imagenes";
import estilos from "./FotoAmpliable.module.css";

/**
 * Una foto que se amplía al hacer clic, para las grillas que no usan
 * `Galeria`.
 *
 * `Galeria` dibuja su propio disparador porque además le impone la
 * proporción 4:5 a todas las fotos. Acá no: la figura conserva la suya,
 * que es lo que necesitan el mosaico de los cursos y el collage de
 * instituto, donde las formas distintas son parte del diseño.
 *
 * Una foto que todavía no llegó se dibuja sin botón: no habría nada que
 * ampliar, y un botón que no hace nada confunde a quien navega con
 * teclado.
 */
export default function FotoAmpliable({
  foto,
  abrir,
  className = "",
  ...propsFigura
}) {
  /* Sin foto no hay boton, asi que la clase de quien llama tiene que ir
     igual a algun lado: se la queda la figura, que pasa a ser el elemento
     de la grilla. Importa donde la grilla posiciona a sus hijos. */
  if (foto.pendiente) {
    return <Figura clave={foto.clave} className={className} {...propsFigura} />;
  }

  /* El titulo no viaja en `foto`: quien llama pasa lo que necesita para
     ampliar, asi que se busca por clave en el registro. */
  const titulo = imagen(foto.clave).titulo;

  return (
    <button
      type="button"
      className={`${estilos.disparador} ${className}`.trim()}
      onClick={() => abrir(foto)}
      aria-label={`Ampliar: ${foto.alt}`}
    >
      <Figura clave={foto.clave} {...propsFigura} />

      {/* Mismo trato que la galería: velo al pasar por encima y, si la
          foto tiene nombre, el nombre. El ícono de expandir de la esquina
          se fue: lo reemplazó el cursor del sitio, que ya dice "Ver". */}
      {titulo && (
        <span className={estilos.rotulo} aria-hidden="true">
          {titulo}
        </span>
      )}
    </button>
  );
}
