import estilos from "./Marquee.module.css";

/**
 * Cinta horizontal infinita en texto de contorno, tomada del boceto de
 * Home. Separa el hero del resto de la página.
 *
 * El contenido se duplica para que el bucle no tenga costura, y la copia
 * queda oculta a los lectores de pantalla para que el texto no se lea
 * dos veces. Con prefers-reduced-motion la cinta se queda quieta.
 */
export default function Marquee({
  texto = "Foto Evolución · Castelar · Aprendé a ver",
  repeticiones = 4,
}) {
  const piezas = Array.from({ length: repeticiones });

  return (
    <div className={estilos.cinta}>
      <div className={estilos.pista}>
        <span className={estilos.grupo}>
          {piezas.map((_, i) => (
            <span key={i} className={estilos.texto}>
              {texto}
            </span>
          ))}
        </span>
        <span className={estilos.grupo} aria-hidden="true">
          {piezas.map((_, i) => (
            <span key={i} className={estilos.texto}>
              {texto}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
