"use client";

import FotoAmpliable from "@/components/media/FotoAmpliable";
import { useVisor } from "@/components/media/Visor";
import estilos from "./page.module.css";

/**
 * Las dos obras que asoman en las esquinas del retrato de Omar.
 *
 * Son las dos primeras de la selección que /director muestra entera, así
 * que la portada adelanta un par. Se amplían al hacer clic, igual que
 * allá: son fotos de su trabajo, no ilustración.
 *
 * Vive aparte de la página porque el visor necesita estado.
 */
export default function ObrasDelDirector({ claves }) {
  const { fotos, abrir, visor } = useVisor(claves);

  return (
    <>
      {fotos.map((foto, indice) => (
        <FotoAmpliable
          key={foto.clave}
          foto={foto}
          abrir={abrir}
          zoom
          radio="normal"
          sizes="(max-width: 64rem) 1px, 18vw"
          className={`${estilos.obra} ${
            indice === 0 ? estilos.obraArriba : estilos.obraAbajo
          }`}
        />
      ))}

      {visor}
    </>
  );
}
