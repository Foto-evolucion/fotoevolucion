import { ETIQUETAS, notaCupoMinimo } from "@/content/horarios";
import estilos from "./TablaHorarios.module.css";

/**
 * Días y horarios con su estado de disponibilidad.
 *
 * El estado se distingue por peso tipográfico y opacidad además de por
 * color, para que siga leyéndose sin depender de la visión del color.
 * Los bocetos usaban verde y rojo de Tailwind, que quedaban fuera de la
 * paleta de la identidad.
 */
export default function TablaHorarios({ filas }) {
  if (!filas.length) return null;

  return (
    <div className={estilos.bloque}>
      <ul className={estilos.lista}>
        {filas.map((fila, indice) => {
          const etiqueta = fila.mensaje || ETIQUETAS[fila.estado];

          return (
            <li
              key={`${fila.dia}-${fila.desde}-${indice}`}
              className={estilos.fila}
              data-estado={fila.estado}
            >
              <div className={estilos.cuando}>
                <span className={estilos.dia}>{fila.dia}</span>
                <span className={estilos.hora}>
                  {fila.desde} a {fila.hasta}
                </span>
              </div>
              <span className={estilos.estado}>{etiqueta}</span>
            </li>
          );
        })}
      </ul>

      <p className={estilos.nota}>{notaCupoMinimo}</p>
    </div>
  );
}
