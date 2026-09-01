"use client";

import Figura from "@/components/ui/Figura";
import { IconoExpandir } from "@/components/ui/Iconos";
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

  return (
    <button
      type="button"
      className={`${estilos.disparador} ${className}`.trim()}
      onClick={() => abrir(foto)}
      aria-label={`Ampliar: ${foto.alt}`}
    >
      <Figura clave={foto.clave} {...propsFigura} />

      {/* Indicador propio en vez del cursor de lupa del sistema, que
          cambia de aspecto según la máquina y suele verse tosco. */}
      <span className={estilos.ampliar} aria-hidden="true">
        <IconoExpandir width={20} height={20} />
      </span>
    </button>
  );
}
