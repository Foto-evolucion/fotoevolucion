import { IconoEstrella } from "@/components/ui/Iconos";
import { resumenGoogle, hayResumen } from "@/content/reviews";
import estilos from "./Calificacion.module.css";

/**
 * Calificación de la ficha de Google.
 *
 * Se muestra sola, sin depender de que estén cargadas las reseñas
 * individuales: la puntuación y la cantidad ya son un dato real y fuerte.
 * Si más adelante se carga el enlace a la ficha, el bloque se vuelve
 * clicable para ir a leer todas las opiniones.
 */
export default function Calificacion({ compacto = false }) {
  if (!hayResumen) return null;

  const { puntuacion, cantidad, url } = resumenGoogle;
  const llenas = Math.round(puntuacion);

  const contenido = (
    <>
      <span className={estilos.estrellas} aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <IconoEstrella
            key={i}
            size={compacto ? 14 : 18}
            className={i < llenas ? estilos.llena : estilos.vacia}
          />
        ))}
      </span>

      <span className={estilos.datos}>
        <strong className={estilos.puntuacion}>
          {puntuacion.toLocaleString("es-AR", { minimumFractionDigits: 1 })}
        </strong>
        <span className={estilos.cantidad}>
          {cantidad} opiniones en Google
        </span>
      </span>
    </>
  );

  const etiqueta = `${puntuacion} de 5 estrellas, según ${cantidad} opiniones en Google`;

  if (url) {
    return (
      <a
        className={`${estilos.bloque} ${compacto ? estilos.compacto : ""}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${etiqueta}. Ver todas las opiniones`}
      >
        {contenido}
      </a>
    );
  }

  return (
    <p
      className={`${estilos.bloque} ${compacto ? estilos.compacto : ""}`}
      aria-label={etiqueta}
    >
      {contenido}
    </p>
  );
}
