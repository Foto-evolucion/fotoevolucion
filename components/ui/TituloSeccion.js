import estilos from "./TituloSeccion.module.css";

/**
 * Eyebrow celeste + título + bajada.
 *
 * Es el patrón más repetido del proyecto: aparece 14 veces entre los
 * cinco bocetos, y la guía de estilo del cliente lo muestra igual
 * (SUBTITULO en celeste arriba del TITULO).
 *
 * nivel: qué etiqueta usar. Por defecto h2, porque el h1 lo pone la
 * página. Nunca elegir por tamaño: el tamaño lo da `tamano`.
 */
export default function TituloSeccion({
  eyebrow,
  titulo,
  bajada,
  nivel: Etiqueta = "h2",
  tamano = "normal",
  alineado = "izquierda",
  className = "",
}) {
  const clases = [
    estilos.bloque,
    alineado === "centro" ? estilos.centro : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={clases}>
      {eyebrow && <p className={estilos.eyebrow}>{eyebrow}</p>}
      <Etiqueta
        className={`${estilos.titulo} ${tamano === "grande" ? estilos.grande : ""}`}
      >
        {titulo}
      </Etiqueta>
      {bajada && <p className={estilos.bajada}>{bajada}</p>}
    </div>
  );
}
