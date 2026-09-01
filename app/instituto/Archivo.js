"use client";

import Reveal from "@/components/ui/Reveal";
import FotoAmpliable from "@/components/media/FotoAmpliable";
import { useVisor } from "@/components/media/Visor";
import estilos from "./instituto.module.css";

const CLAVES = ["institutoArchivo1", "institutoArchivo2"];

/**
 * Las dos fotos del archivo histórico, ampliables.
 *
 * Vive aparte de la página porque necesita estado: el visor es del
 * navegador, y la página es de servidor. El desfase de la segunda foto es
 * el que traía el boceto.
 */
export default function Archivo() {
  const { fotos, abrir, visor } = useVisor(CLAVES);

  return (
    <div className={estilos.archivo}>
      {fotos.map((foto, indice) => (
        <Reveal
          key={foto.clave}
          demora={indice * 90}
          className={indice === 1 ? estilos.archivoDesfase : undefined}
        >
          <FotoAmpliable
            foto={foto}
            abrir={abrir}
            zoom
            sizes="(max-width: 48rem) 100vw, 30vw"
          />
        </Reveal>
      ))}

      {visor}
    </div>
  );
}
