import estilos from "./Marquee.module.css";

/* Las frases van sueltas, no como una oración ya armada. */
const FRASES = ["Foto Evolución", "Castelar", "Aprendé a ver"];

/**
 * Cinta horizontal infinita en texto de contorno, tomada del boceto de
 * Home. Separa el hero del resto de la página.
 *
 * La cinta entera queda oculta a los lectores de pantalla: es una franja
 * gráfica, y lo que dice ya está en el hero, en el pie y en los datos de
 * la página, así que no se pierde información. Antes solo se ocultaba la
 * copia duplicada, y quien navega con lector escuchaba "Foto Evolución,
 * Castelar, Aprendé a ver" cuatro veces antes de entrar a la página.
 *
 * Se puede ocultar sin culpa porque acá no hay nada que reciba foco: son
 * todos `span`, ningún enlace ni botón.
 *
 * El contenido se duplica para que el bucle no tenga costura. Con
 * prefers-reduced-motion la cinta se queda quieta.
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
        <span>{frase}</span>
        <span className={estilos.separador}>·</span>
      </span>
    ))
  );

  return (
    <div className={estilos.cinta} aria-hidden="true">
      <div className={estilos.pista}>
        <span className={estilos.grupo}>{piezas}</span>
        <span className={estilos.grupo}>{piezas}</span>
      </div>
    </div>
  );
}
