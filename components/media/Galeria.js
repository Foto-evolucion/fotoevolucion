"use client";

import Image from "next/image";
import Placeholder from "@/components/ui/Placeholder";
import { useVisor } from "./Visor";
import estilos from "./Galeria.module.css";

/*
  La grilla base ya son dos columnas en celular y tres desde 48rem. Cada
  variante decide unicamente que pasa de 64rem para arriba.
*/
const CLASES_VARIANTE = {
  /* La portada se queda en tres, con el desfase alternado. */
  portada: "escalonada",
  /* La obra del director tambien se queda en tres, sin desfase: son seis
     fotos y de a cuatro quedarian dos sueltas en la segunda fila. */
  obra: null,
};

/**
 * Grilla de fotos que se amplían al hacer clic.
 *
 * La vista ampliada la pone `useVisor`, que es compartida con las demás
 * galerías del sitio. Acá vive solo la grilla.
 *
 * `variante="portada"` alterna el desfase vertical de las fotos, que es
 * el aire editorial que tenía la galería de la Home.
 *
 * `variante="obra"` es la de /director: tres columnas fijas, sin desfase.
 */
export default function Galeria({ items, variante }) {
  /* `completa` sube a cuatro y es lo que se usa cuando no se pide nada. */
  const nombre =
    variante in CLASES_VARIANTE ? CLASES_VARIANTE[variante] : "completa";
  const claseVariante = nombre ? estilos[nombre] : "";

  const { fotos, abrir, visor } = useVisor(items.map((item) => item.clave));

  return (
    <>
      <ul className={`${estilos.grilla} ${claseVariante}`}>
        {fotos.map((foto, indice) => {
          if (foto.pendiente) {
            return (
              <li key={foto.clave} className={estilos.item}>
                <div className={estilos.pendiente}>
                  <Placeholder
                    descripcion={foto.alt}
                    clave={foto.clave}
                    ancho={foto.ancho}
                    alto={foto.alto}
                    nota={foto.nota}
                  />
                </div>
              </li>
            );
          }

          return (
            <li key={foto.clave} className={estilos.item}>
              <button
                type="button"
                className={estilos.disparador}
                onClick={() => abrir(foto)}
                aria-label={`Ampliar: ${foto.alt}`}
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  width={foto.ancho}
                  height={foto.alto}
                  sizes="(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"
                  className={estilos.imagen}
                  loading={indice < 3 ? undefined : "lazy"}
                  priority={indice < 3}
                />

                {/* El nombre de la foto, sobre el velo que aparece al pasar
                    por encima. Reemplazó al ícono de expandir de la esquina:
                    dice qué es la foto además de que se amplía, que es más
                    útil en una galería de trabajos.

                    Decorativo para lectores de pantalla: el botón ya se
                    anuncia con "Ampliar: " y el texto alternativo. */}
                {foto.titulo && (
                  <span className={estilos.rotulo} aria-hidden="true">
                    {foto.titulo}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {visor}
    </>
  );
}
