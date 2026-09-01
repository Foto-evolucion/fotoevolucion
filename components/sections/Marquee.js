import { site } from "@/content/site";
import estilos from "./Marquee.module.css";

/* Las frases van sueltas, no como una oración ya armada. */
const FRASES = ["Foto Evolución", "Castelar", "Aprendé a ver"];

/**
 * Cinta horizontal infinita en texto de contorno, tomada del boceto de
 * Home. Separa el hero del resto de la página.
 *
 * El contenido se duplica para que el bucle no tenga costura, y la copia
 * queda oculta a los lectores de pantalla para que el texto no se lea
 * dos veces. Con prefers-reduced-motion la cinta se queda quieta.
 *
 * El separador se dibuja después de cada frase, incluida la última. Antes
 * la cinta repetía una frase con los puntos adentro, así que entre el
 * final de una vuelta y el principio de la siguiente no había punto y el
 * bucle se cortaba a la vista. Y el hueco de esa costura medía el triple
 * que el de los puntos de adentro, porque uno era relleno de la pieza y
 * los otros un espacio de texto. Ahora todos los huecos son el mismo.
 */
export default function Marquee({ frases = FRASES, repeticiones = 4 }) {
  const piezas = Array.from({ length: repeticiones }).flatMap((_, vuelta) =>
    frases.map((frase) => (
      <span key={`${vuelta}-${frase}`} className={estilos.pieza}>
        {/* El nombre de la escuela va relleno, no en contorno. Se compara
            contra site.nombre y no contra la primera posición: si mañana
            se reordenan las frases, el destaque sigue al nombre. */}
        <span className={frase === site.nombre ? estilos.marca : undefined}>
          {frase}
        </span>
        <span className={estilos.separador} aria-hidden="true">
          ·
        </span>
      </span>
    ))
  );

  return (
    <div className={estilos.cinta}>
      <div className={estilos.pista}>
        <span className={estilos.grupo}>{piezas}</span>
        <span className={estilos.grupo} aria-hidden="true">
          {piezas}
        </span>
      </div>
    </div>
  );
}
