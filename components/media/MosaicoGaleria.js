"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import estilos from "./MosaicoGaleria.module.css";

/**
 * El mosaico de la galería, tal como lo arma el diseño.
 *
 * Las fotos van de a ocho, en tres filas de proporciones fijas: tres
 * arriba, tres en el medio y dos abajo, más altas. Esos números no son
 * anchos sino pesos de reparto —cada pieza se lleva su parte del ancho
 * de la fila—, así que el mosaico se adapta a cualquier pantalla sin
 * perder la forma.
 *
 * Arranca mostrando el primer bloque de ocho y "ver más" va sumando los
 * que siguen, de a uno.
 *
 * Al tocar una foto se abre a pantalla completa, con flechas para pasar
 * de una a otra y el número de cuál se está mirando.
 */

/* El reparto de cada fila, en el orden del diseño. La tercera va más
   alta: son dos fotos grandes que cierran el bloque. */
const FILAS = [
  { pesos: [489, 286, 493] },
  { pesos: [489, 489, 286] },
  { pesos: [722, 562], alta: true },
];

const POR_BLOQUE = FILAS.reduce((n, fila) => n + fila.pesos.length, 0);

/** Parte la lista en bloques de ocho, y cada bloque en sus tres filas. */
function enBloques(fotos) {
  const bloques = [];
  for (let i = 0; i < fotos.length; i += POR_BLOQUE) {
    const tanda = fotos.slice(i, i + POR_BLOQUE);
    let desde = 0;
    bloques.push(
      FILAS.map((fila) => {
        const piezas = fila.pesos
          .map((peso, j) => {
            const foto = tanda[desde + j];
            return foto ? { foto, peso, indice: i + desde + j } : null;
          })
          .filter(Boolean);
        desde += fila.pesos.length;
        return { ...fila, piezas };
      }).filter((fila) => fila.piezas.length > 0)
    );
  }
  return bloques;
}

export default function MosaicoGaleria({ fotos }) {
  const bloques = enBloques(fotos);
  const [visibles, setVisibles] = useState(1);
  const [abierta, setAbierta] = useState(null);

  const quedan = bloques.length - visibles;

  const mover = useCallback(
    (paso) =>
      setAbierta((i) =>
        i === null ? i : (i + paso + fotos.length) % fotos.length
      ),
    [fotos.length]
  );

  /* Flechas y Escape mientras la foto está abierta. */
  useEffect(() => {
    if (abierta === null) return;
    const alTeclear = (evento) => {
      if (evento.key === "Escape") setAbierta(null);
      if (evento.key === "ArrowLeft") mover(-1);
      if (evento.key === "ArrowRight") mover(1);
    };
    window.addEventListener("keydown", alTeclear);
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", alTeclear);
      document.body.style.overflow = overflowPrevio;
    };
  }, [abierta, mover]);

  const foto = abierta === null ? null : fotos[abierta];

  return (
    <>
      <div className={estilos.mosaico}>
        {bloques.slice(0, visibles).map((filas, b) => (
          <div key={b} className={b === 0 ? undefined : estilos.sumado}>
            {filas.map((fila, f) => (
              <div
                key={f}
                className={`${estilos.fila} ${fila.alta ? estilos.alta : ""}`}
              >
                {fila.piezas.map(({ foto, peso, indice }) => (
                  <button
                    key={foto.src}
                    type="button"
                    className={estilos.pieza}
                    style={{ "--reparto": peso }}
                    aria-label={`Ampliar ${foto.titulo}`}
                    onClick={() => setAbierta(indice)}
                  >
                    {/* La pieza recorta, así que la foto va a llenarla:
                        `fill` y `cover`. El `sizes` cuenta cuánto del
                        ancho ocupa la celda más grande del mosaico. */}
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes="(max-width: 60rem) 50vw, 40vw"
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {quedan > 0 && (
        <button
          type="button"
          className={estilos.verMas}
          onClick={() => setVisibles((v) => v + 1)}
        >
          ver más
        </button>
      )}

      {foto && (
        <div
          className={estilos.lupa}
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={(evento) => {
            if (evento.target === evento.currentTarget) setAbierta(null);
          }}
        >
          <div className={estilos.marco}>
            <Image
              src={foto.src}
              alt={foto.alt}
              width={foto.ancho}
              height={foto.alto}
              sizes="(max-width: 60rem) 94vw, min(82vw, 1100px)"
            />
          </div>

          <button
            type="button"
            className={estilos.cerrar}
            onClick={() => setAbierta(null)}
            aria-label="Cerrar"
            autoFocus
          >
            ✕
          </button>
          <button
            type="button"
            className={estilos.anterior}
            onClick={() => mover(-1)}
            aria-label="Foto anterior"
          >
            ←
          </button>
          <button
            type="button"
            className={estilos.siguiente}
            onClick={() => mover(1)}
            aria-label="Foto siguiente"
          >
            →
          </button>
          <span className={estilos.cuenta}>
            {abierta + 1} / {fotos.length}
          </span>
        </div>
      )}
    </>
  );
}
