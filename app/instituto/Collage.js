"use client";

import FotoAmpliable from "@/components/media/FotoAmpliable";
import { useVisor } from "@/components/media/Visor";
import estilos from "./instituto.module.css";

const CLAVES = ["equipo1", "equipo2", "equipo3", "equipo4"];

/**
 * El collage del equipamiento, ampliable.
 *
 * Dos columnas de dos fotos, la segunda corrida hacia abajo. Va aparte de
 * la página por la misma razón que Archivo: el visor necesita estado.
 */
export default function Collage() {
  const { fotos, abrir, visor } = useVisor(CLAVES);
  const columnas = [fotos.slice(0, 2), fotos.slice(2)];

  return (
    <div className={estilos.collage}>
      {columnas.map((columna, indice) => (
        <div
          key={indice}
          className={`${estilos.collageColumna} ${
            indice === 1 ? estilos.collageDesfase : ""
          }`}
        >
          {columna.map((foto) => (
            <FotoAmpliable
              key={foto.clave}
              foto={foto}
              abrir={abrir}
              sizes="(max-width: 64rem) 50vw, 22vw"
            />
          ))}
        </div>
      ))}

      {visor}
    </div>
  );
}
