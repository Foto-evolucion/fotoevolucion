import Image from "next/image";
import estilos from "./FichaOpinion.module.css";

/**
 * Una opinión de Google, como la muestra el diseño: el círculo con la
 * inicial, el nombre, las estrellas, la fecha, el texto y, si subió
 * alguna, sus fotos.
 *
 * Se usa en dos lugares con la misma pinta: la tarjeta del carrusel,
 * que recorta el texto a cuatro renglones y ofrece "Leer más", y la
 * ventana que lo muestra entero. La diferencia la hace `completa`.
 *
 * `posicion` es dónde está la tarjeta respecto de la del centro: 0 es
 * la del frente, -1 y 1 las de los costados, y -2 o 2 las que ya no se
 * ven. El CSS hace el resto.
 */

/* Lo que Google muestra como fecha es cuánto pasó, no el día. Acá se
   publica el mes y el año, que es lo que se transcribió. */
const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

function mesYAnio(iso) {
  if (!iso) return null;
  const [anio, mes] = iso.split("-");
  const nombre = MESES[Number(mes) - 1];
  return nombre ? `${nombre} de ${anio}` : null;
}

/** Cuántas fotos entran en la tarjeta antes de resumir el resto. */
const FOTOS_EN_TARJETA = 3;

export default function FichaOpinion({
  opinion,
  posicion = 0,
  completa = false,
  onElegir,
  onAbrir,
  onAmpliar,
}) {
  const fecha = mesYAnio(opinion.fecha);
  const fotos = opinion.fotos ?? [];
  const aMostrar = completa ? fotos : fotos.slice(0, FOTOS_EN_TARJETA);
  const deMas = completa ? 0 : fotos.length - aMostrar.length;
  const alFrente = posicion === 0;

  return (
    <article
      className={`${estilos.ficha} ${completa ? estilos.completa : ""}`}
      data-posicion={completa ? undefined : posicion}
      aria-hidden={!completa && !alFrente ? "true" : undefined}
      onClick={!completa && !alFrente ? onElegir : undefined}
    >
      {/* Lo de adentro queda fuera del tabulador cuando la tarjeta no
          está al frente: se ve, pero no se navega con el teclado. */}
      <div className={estilos.adentro} inert={!completa && !alFrente}>
        <header>
          <span
            className={estilos.inicial}
            style={{ backgroundColor: opinion.inicial ?? "#6b7683" }}
            aria-hidden="true"
          >
            {opinion.autor[0].toUpperCase()}
            {opinion.guiaLocal && (
              <i className={estilos.guiaLocal} title="Local Guide" />
            )}
          </span>
          <div>
            <b>{opinion.autor}</b>
            {opinion.detalle && <small>{opinion.detalle}</small>}
          </div>
        </header>

        <div className={estilos.puntuacion}>
          <span
            className={estilos.estrellas}
            aria-label={`${opinion.puntuacion} estrellas`}
          >
            {"★".repeat(opinion.puntuacion)}
          </span>
          {fecha && <time dateTime={opinion.fecha}>{fecha}</time>}
        </div>

        <p className={estilos.texto}>{opinion.texto}</p>

        {aMostrar.length > 0 && (
          <div className={estilos.fotos}>
            {aMostrar.map((foto, i) => (
              <button
                key={foto.archivo}
                type="button"
                aria-label="Ampliar foto"
                onClick={(evento) => {
                  evento.stopPropagation();
                  onAmpliar?.(foto);
                }}
              >
                {/* La miniatura mide 84 px y hay que decirlo: sin eso el
                    navegador bajaba el archivo entero —hasta 118 KB de
                    1100 px de ancho— para dibujarlo en un cuadradito. */}
                <Image
                  src={`/images/opiniones/${foto.archivo}`}
                  alt={foto.alt}
                  fill
                  sizes="84px"
                  style={{ objectPosition: foto.encuadre }}
                />
                {i === aMostrar.length - 1 && deMas > 0 && <em>+{deMas}</em>}
              </button>
            ))}
          </div>
        )}

        {!completa && (
          <button
            type="button"
            className={estilos.leerMas}
            onClick={(evento) => {
              evento.stopPropagation();
              onAbrir?.();
            }}
          >
            Leer más
          </button>
        )}
      </div>
    </article>
  );
}
